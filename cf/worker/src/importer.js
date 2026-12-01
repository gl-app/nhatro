/**
 * importer.js — Nạp dữ liệu từ Google Sheets vào Neon qua trình duyệt (không cần cài Node).
 *
 * Trang GET /admin/import: chọn 2 file .xlsx (CONFIG, DATA) tải từ Sheets → trình duyệt đọc và chuẩn hoá
 * (cùng code migrate/transform.js đã test) → gửi lên POST /admin/import theo từng bước:
 *   begin  : tạo bảng còn thiếu + XOÁ SẠCH dữ liệu các bảng nghiệp vụ
 *   rows   : nạp 1 lô (≤ 500 dòng) vào 1 bảng
 *   finish : đặt bộ đếm mã, đếm lại số dòng trong Neon, trả số đối chiếu
 * Bảo vệ bằng bí mật IMPORT_SECRET (đặt trong Variables and Secrets). Không đặt → trang bị tắt.
 * Sau go-live: xoá IMPORT_SECRET để không ai nạp đè được nữa.
 */
import { TABLES, byTable } from '../../shared/schema.js';
import { schemaSql, splitDdl } from '../../shared/sql.js';
import { IMPORT_PAGE } from './import-page.gen.js';

const MAX_ROWS = 500;
const q = (s) => '"' + s + '"';

function sameSecret(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function importPage(env) {
  if (!env.IMPORT_SECRET) {
    return new Response('Trang nhập dữ liệu đang tắt (chưa đặt IMPORT_SECRET).', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  return new Response(IMPORT_PAGE, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' }
  });
}

export async function handleImport(q_, env, req) {
  if (!env.IMPORT_SECRET) return { status: 404, body: { ok: false, error: 'Trang nhập dữ liệu đang tắt.' } };
  if (!sameSecret(req.headers.get('X-Import-Secret'), env.IMPORT_SECRET)) {
    return { status: 403, body: { ok: false, error: 'Mã nhập dữ liệu không đúng.' } };
  }
  const body = await req.json();
  switch (body.step) {
    case 'begin': {
      for (const s of splitDdl(schemaSql())) await q_(s);
      await q_('TRUNCATE ' + TABLES.map((t) => q(t.table)).join(', ') + ' RESTART IDENTITY');
      await q_('DELETE FROM "login_fails"');
      await q_('DELETE FROM "revoked_sessions"');
      return { status: 200, body: { ok: true } };
    }
    case 'rows': {
      const t = byTable[body.table];
      if (!t) return { status: 400, body: { ok: false, error: 'Bảng không hợp lệ: ' + body.table } };
      const rows = Array.isArray(body.rows) ? body.rows : [];
      if (rows.length > MAX_ROWS) return { status: 400, body: { ok: false, error: 'Tối đa ' + MAX_ROWS + ' dòng mỗi lô.' } };
      if (!rows.length) return { status: 200, body: { ok: true, inserted: 0 } };
      const cols = t.cols.map((c) => c.col);
      const params = [];
      const tuples = rows.map((r) => '(' + t.cols.map((c) => {
        let v = r[c.col];
        if (v === undefined) v = c.type === 'bool' ? false : null;
        params.push(v);
        return '$' + params.length;
      }).join(', ') + ')');
      await q_(`INSERT INTO ${q(t.table)} (${cols.map(q).join(', ')}) VALUES ${tuples.join(', ')}`, params);
      return { status: 200, body: { ok: true, inserted: rows.length } };
    }
    case 'finish': {
      for (const [prefix, n] of Object.entries(body.seq || {})) {
        await q_('UPDATE "id_seq" SET "last" = $1 WHERE "prefix" = $2', [Number(n) || 0, prefix]);
      }
      const counts = {};
      const cnt = (await q_('SELECT ' + TABLES.map((t, i) => `(SELECT count(*)::int FROM ${q(t.table)}) AS c${i}`).join(', ')))[0];
      TABLES.forEach((t, i) => { counts[t.table] = cnt['c' + i]; });
      const sums = (await q_(`SELECT
          (SELECT coalesce(sum("total"), 0) FROM "invoices")::float8 AS invoices_total,
          (SELECT coalesce(sum("paid"), 0) FROM "invoices")::float8 AS invoices_paid,
          (SELECT coalesce(sum("balance"), 0) FROM "invoices")::float8 AS invoices_balance,
          (SELECT coalesce(sum("amount"), 0) FROM "payments")::float8 AS payments_amount,
          (SELECT coalesce(sum("amount"), 0) FROM "expenses")::float8 AS expenses_amount,
          (SELECT count(*) FROM "contracts" WHERE "status" = 'DANG_THUE')::int AS contracts_active,
          (SELECT count(*) FROM "rooms" WHERE "active")::int AS rooms_active`))[0];
      const expected = body.counts || {};
      const mismatch = Object.keys(expected).filter((k) => expected[k] !== counts[k]);
      return { status: 200, body: { ok: mismatch.length === 0, counts, sums, mismatch, error: mismatch.length ? 'Số dòng không khớp: ' + mismatch.join(', ') : undefined } };
    }
    default:
      return { status: 400, body: { ok: false, error: 'Bước không hợp lệ.' } };
  }
}
