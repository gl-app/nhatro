#!/usr/bin/env node
/**
 * Chuyển dữ liệu từ Google Sheets sang Neon.
 *
 * Chuẩn bị: trên Google Sheets mở file CONFIG và DATA → Tệp → Tải xuống → Microsoft Excel (.xlsx).
 *
 *   node migrate/sheets-to-neon.js --config CONFIG.xlsx --data DATA.xlsx
 *       → chỉ kiểm tra: in số dòng, cảnh báo, số đối chiếu; ghi migrate.sql để xem
 *   DATABASE_URL=postgres://... node migrate/sheets-to-neon.js --config ... --data ... --apply
 *       → XOÁ SẠCH dữ liệu cũ trong Neon rồi nạp lại, tất cả trong 1 transaction (lỗi thì không ghi gì)
 *
 * Chạy lại bao nhiêu lần cũng được (dùng cho chạy thử B3 và lần cuối lúc go-live).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import XLSX from 'xlsx';
import { TABLES, ID_SEQUENCES } from '../shared/schema.js';
import { schemaSql } from '../db/gen-sql.js';
import { transform, reconcile, seqStarts } from './transform.js';

const BATCH = 200;

export function lit(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'number') return String(v);
  return "'" + String(v).replace(/'/g, "''") + "'";
}
const q = (s) => '"' + s + '"';

/** Danh sách câu lệnh SQL: tạo bảng (nếu chưa có), xoá dữ liệu cũ, nạp lại, đặt bộ đếm mã. */
export function buildStatements(tables) {
  const stmts = [];
  stmts.push(schemaSql());
  stmts.push('TRUNCATE ' + TABLES.map((t) => q(t.table)).join(', ') + ' RESTART IDENTITY;');
  for (const t of TABLES) {
    const rows = tables[t.table];
    const cols = t.cols.map((c) => c.col);
    for (let i = 0; i < rows.length; i += BATCH) {
      const values = rows.slice(i, i + BATCH).map((r) => '(' + cols.map((c) => lit(r[c])).join(', ') + ')');
      stmts.push('INSERT INTO ' + q(t.table) + ' (' + cols.map(q).join(', ') + ') VALUES\n' + values.join(',\n') + ';');
    }
  }
  const starts = seqStarts(tables, ID_SEQUENCES);
  for (const [prefix, n] of Object.entries(starts)) {
    stmts.push(`UPDATE "id_seq" SET "last" = ${n} WHERE "prefix" = ${lit(prefix)};`);
  }
  return stmts;
}

function arg(name) {
  const i = process.argv.indexOf('--' + name);
  return i > 0 ? process.argv[i + 1] : null;
}

async function main() {
  const configPath = arg('config'), dataPath = arg('data');
  if (!configPath || !dataPath) {
    console.error('Cách dùng: node migrate/sheets-to-neon.js --config CONFIG.xlsx --data DATA.xlsx [--apply]');
    process.exit(1);
  }
  const wb = (p) => XLSX.read(readFileSync(p), { cellDates: false });
  const { tables, warnings, counts } = transform({ CONFIG: wb(configPath), DATA: wb(dataPath) });

  console.log('Số dòng theo bảng:');
  for (const [k, v] of Object.entries(counts)) console.log('  ' + k.padEnd(18) + v);
  console.log('\nSố đối chiếu (so với màn Báo cáo của app cũ):');
  for (const [k, v] of Object.entries(reconcile(tables))) console.log('  ' + k.padEnd(18) + v.toLocaleString('vi-VN'));
  if (warnings.length) {
    console.log('\nCảnh báo (' + warnings.length + '):');
    warnings.slice(0, 200).forEach((w) => console.log('  - ' + w));
    if (warnings.length > 200) console.log('  … và ' + (warnings.length - 200) + ' cảnh báo khác');
  }

  const stmts = buildStatements(tables);
  const out = arg('out') || 'migrate.sql';
  writeFileSync(out, 'BEGIN;\n' + stmts.join('\n') + '\nCOMMIT;\n');
  console.log('\nĐã ghi ' + out + ' (' + stmts.length + ' câu lệnh).');

  if (process.argv.includes('--apply')) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('Thiếu biến môi trường DATABASE_URL (chuỗi kết nối Neon).');
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(url);
    // Tạo bảng trước (DDL), rồi nạp dữ liệu trong 1 transaction.
    await sql.transaction(stmts.slice(0, 1).flatMap(splitDdl).map((s) => sql.query(s)));
    await sql.transaction(stmts.slice(1).map((s) => sql.query(s)));
    const check = await sql.query('SELECT ' + TABLES.map((t) => `(SELECT count(*) FROM ${q(t.table)})::int AS ${q(t.table)}`).join(', '));
    const got = check[0] || check.rows?.[0];
    const bad = Object.entries(counts).filter(([k, v]) => got[k] !== v);
    if (bad.length) throw new Error('Số dòng trong Neon không khớp: ' + JSON.stringify(bad));
    console.log('Đã nạp vào Neon, số dòng khớp ở cả ' + TABLES.length + ' bảng.');
  }
}

/** Tách khối DDL thành từng câu lệnh (driver HTTP chạy 1 câu mỗi lần). */
export function splitDdl(sqlText) {
  return sqlText.split(/;\s*\n/).map((s) => s.replace(/^\s*--.*$/gm, '').trim()).filter(Boolean);
}

if (import.meta.url === 'file://' + process.argv[1]) {
  main().catch((e) => { console.error('LỖI: ' + e.message); process.exit(1); });
}
