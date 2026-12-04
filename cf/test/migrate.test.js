import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as XLSXns from 'xlsx';
const XLSX = XLSXns.default || XLSXns; // Node đọc bản CommonJS, trình duyệt đọc bản ES module
import { PGlite } from '@electric-sql/pglite';
import { SCHEMA_SHEETS } from './fixtures.js';
import { convert, transform, reconcile } from '../migrate/transform.js';
import { buildStatements, splitDdl } from '../migrate/sheets-to-neon.js';
import { TABLES } from '../shared/schema.js';

/** Tạo workbook giống file .xlsx tải từ Google Sheets (ô ngày là số serial). */
function book(sheets) {
  const wb = XLSX.utils.book_new();
  for (const [name, rows] of Object.entries(sheets)) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), name);
  return XLSX.read(XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }), { cellDates: false });
}

test('convert: số điện thoại mất số 0 đầu được thêm lại', () => {
  assert.equal(convert('text', 912345678, 'Phone').value, '0912345678');
  assert.equal(convert('text', '0912345678', 'Phone').value, '0912345678');
  assert.equal(convert('text', 912345678, 'BankAccountNo').value, '912345678');
});

test('convert: tiền dạng chữ 1.500.000 và số thường', () => {
  assert.equal(convert('num', '1.500.000', 'Amount').value, 1500000);
  assert.equal(convert('num', '1,500,000 đ', 'Amount').value, 1500000);
  assert.equal(convert('num', '25,5', 'AreaM2').value, 25.5);
  assert.equal(convert('num', 3500000, 'Amount').value, 3500000);
  assert.ok(convert('num', 'abc', 'Amount').warn);
});

test('convert: ngày từ số serial, dd/mm/yyyy và ISO, không lệch múi giờ', () => {
  // 45992 = 01/12/2025
  assert.equal(convert('date', 45992, 'StartDate').value, '2025-12-01');
  assert.equal(convert('date', '05/01/2026', 'StartDate').value, '2026-01-05');
  assert.equal(convert('date', '2026-01-05', 'StartDate').value, '2026-01-05');
  assert.equal(convert('ts', 45992.5, 'LastLogin').value, '2025-12-01 12:00:00+07');
  assert.ok(convert('date', '31/13/2026', 'StartDate').warn);
});

test('convert: ô tick', () => {
  assert.equal(convert('bool', true).value, true);
  assert.equal(convert('bool', 'FALSE').value, false);
  assert.equal(convert('bool', '').value, false);
});

test('transform: bỏ dòng trống, báo cột lạ và trùng khoá', () => {
  const { CONFIG, DATA } = SCHEMA_SHEETS();
  DATA.Tenants.push(['', '', '']);              // dòng trống
  DATA.Tenants.push(DATA.Tenants[1].slice());   // trùng TenantID
  DATA.Tenants[0].push('CotLa');
  const r = transform({ CONFIG: book(CONFIG), DATA: book(DATA) });
  assert.equal(r.counts.tenants, 2);
  assert.ok(r.warnings.some((w) => w.includes('CotLa')));
  assert.ok(r.warnings.some((w) => w.includes('trùng khoá')));
  assert.equal(r.tables.tenants[0].phone, '0912345678');
});

test('nạp vào Postgres: đủ bảng, đủ dòng, đúng kiểu, bộ đếm mã đặt đúng, chạy lại được', async () => {
  const { CONFIG, DATA } = SCHEMA_SHEETS();
  const r = transform({ CONFIG: book(CONFIG), DATA: book(DATA) });
  const stmts = buildStatements(r.tables);
  const db = new PGlite();
  for (let round = 0; round < 2; round++) {              // chạy 2 lần: lần sau phải thay thế, không nhân đôi
    for (const s of splitDdl(stmts[0])) await db.exec(s);
    await db.exec('BEGIN;\n' + stmts.slice(1).join('\n') + '\nCOMMIT;');
  }
  for (const t of TABLES) {
    const { rows } = await db.query(`SELECT count(*)::int AS n FROM "${t.table}"`);
    assert.equal(rows[0].n, r.counts[t.table], t.table);
  }
  const c = (await db.query(`SELECT * FROM contracts WHERE contract_id = 'HD00002'`)).rows[0];
  assert.equal(c.start_date.toISOString().slice(0, 10), '2025-12-01');
  assert.equal(Number(c.rent_price), 3500000);
  assert.equal(c.optional_fees, '[{"FeeID":"FEE003","Qty":2}]');
  const seq = Object.fromEntries((await db.query('SELECT prefix, last FROM id_seq')).rows.map((x) => [x.prefix, x.last]));
  assert.equal(seq.T, 2);
  assert.equal(seq.HD, 2);
  assert.equal(seq.FEE, 3);
  assert.equal(seq.HDM, 0);
  const rec = reconcile(r.tables);
  assert.equal(rec.invoices_total, 4200000);
  assert.equal(rec.contracts_active, 1);
});
