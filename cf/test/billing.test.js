/**
 * Nhóm B2.3 trên Worker (PGlite + R2 giả): chốt điện nước, hoá đơn nháp → phát hành → thu tiền, đổi giá giữa tháng, ảnh hoá đơn điện.
 */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql, splitDdl } from '../shared/sql.js';
import worker, { handleApi } from '../worker/src/index.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';

let pg, env, admin, kt;
const objects = {};
const PERMS = ['ROOM_VIEW', 'ROOM_EDIT', 'TENANT_VIEW', 'TENANT_EDIT', 'METER_EDIT', 'INVOICE_EDIT', 'RECORD_DELETE', 'EXPENSE_ADD', 'EXPENSE_DELETE', 'REPORT_VIEW'];

async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message, code: e.code }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };
const err = (r) => { assert.equal(r.ok, false, 'phải báo lỗi'); return r.error; };
const lineTexts = (list, id) => list.lines.filter((l) => l.InvoiceID === id).map((l) => [l.Description, l.Amount]);

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = {
    SQL: (t, p) => pg.query(t, p).then((r) => r.rows), JWT_SECRET: 'b'.repeat(40),
    R2_ACCOUNT_ID: 'acc', R2_ACCESS_KEY_ID: 'AK', R2_SECRET_ACCESS_KEY: 'SK',
    FILES: { async head(k) { return objects[k] || null; },
      async get(k) { const o = objects[k]; return o && o.bytes ? { httpMetadata: o.httpMetadata, arrayBuffer: async () => o.bytes.buffer } : null; }, async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); } }
  };
  for (const [u, role] of [['admin', 'ADMIN'], ['kt', 'ACCOUNTANT']]) {
    await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
      [u, await legacyHash('s', 'matkhau1'), 's', u, role, '*']);
  }
  for (const p of PERMS) await pg.query('INSERT INTO permissions (permission, admin, accountant) VALUES ($1, true, $2)', [p, !['RECORD_DELETE', 'EXPENSE_DELETE'].includes(p)]);
  await pg.exec(`INSERT INTO lists (list_name, value, label, "order") VALUES ('ExpenseCategory', 'DIEN', 'Tiền điện EVN', 1), ('ExpenseCategory', 'SUACHUA', 'Sửa chữa', 2)`);
  await pg.exec(`INSERT INTO blocks (block_id, block_name, active) VALUES ('A1', 'Dãy A', true);
    INSERT INTO rooms (room_id, block_id, room_no, base_rent, status, active) VALUES ('A1-101', 'A1', '101', 3000000, 'TRONG', true);
    INSERT INTO fees (fee_id, scope, scope_id, fee_name, calc_type, unit_price, unit, active, free, "order") VALUES
      ('FEE001', 'BLOCK', 'A1', 'Tiền điện', 'METER_ELEC', 3500, 'kWh', true, false, 1),
      ('FEE002', 'BLOCK', 'A1', 'Tiền nước', 'METER_WATER', 20000, 'm3', true, false, 2),
      ('FEE003', 'BLOCK', 'A1', 'Rác', 'PER_ROOM', 20000, '', true, false, 3),
      ('FEE004', 'BLOCK', 'A1', 'Internet', 'PER_PERSON', 50000, '', true, false, 4),
      ('FEE005', 'BLOCK', 'A1', 'Gửi xe', 'OPTIONAL', 100000, 'xe', true, false, 5),
      ('FEE006', 'BLOCK', 'A1', 'Wifi', 'PER_ROOM', 0, '', true, true, 6),
      ('FEE007', 'ROOM', 'A1-101', 'Rác', 'PER_ROOM', 30000, '', true, false, 3);`);
  clearPermCache();
  admin = ok(await call('auth.login', { username: 'admin', password: 'matkhau1' })).token;
  kt = ok(await call('auth.login', { username: 'kt', password: 'matkhau1' })).token;
});

let HD, INV;

test('chốt điện nước: chỉ số cũ lấy từ biên bản nhận phòng, kiểm số mới < số cũ', async () => {
  const t1 = ok(await call('tenants.save', { FullName: 'Khách A' }, admin)).tenant.TenantID;
  const t2 = ok(await call('tenants.save', { FullName: 'Khách B' }, admin)).tenant.TenantID;
  HD = ok(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: t1, members: [{ TenantID: t2 }], moveIn: true, StartDate: '2026-11-10',
    Date: '2026-11-10', RentPrice: 3000000, DepositAmount: 3000000, OptionalFees: { 'Gửi xe': 2 }, ElecIndex: 100, WaterIndex: 10 }, admin)).contract.ContractID;
  assert.match(err(await call('meters.sheet', { blockId: 'A1', period: '2026-13' }, kt)), /kỳ/);
  const sh = ok(await call('meters.sheet', { blockId: 'A1', period: '2026-11' }, kt));
  assert.equal(sh.rows.length, 1);
  assert.deepEqual([sh.rows[0].ElecOld, sh.rows[0].WaterOld, sh.rows[0].elecMode, sh.rows[0].waterMode, sh.rows[0].tenant], [100, 10, 'KWH', 'M3', 'Khách A']);
  assert.match(err(await call('meters.save', { blockId: 'A1', period: '2026-11', rows: [{ RoomID: 'A1-101', ElecOld: 100, ElecNew: 90 }] }, kt)), /số điện mới nhỏ hơn/);
  const s = ok(await call('meters.save', { blockId: 'A1', period: '2026-11', ReadDate: '2026-11-30',
    rows: [{ RoomID: 'A1-101', ElecOld: 100, ElecNew: '150', WaterOld: 10, WaterNew: 15 }] }, kt));
  assert.equal(s.saved, 1);
  assert.equal(s.sheet.rows[0].saved, true);
  assert.equal(s.sheet.rows[0].ReadDate, '2026-11-30');
});

test('hoá đơn: tiền phòng theo ngày, điện nước, theo người, đăng ký thêm, bỏ khoản miễn phí, giá riêng phòng', async () => {
  const g = ok(await call('invoices.generate', { blockId: 'A1', period: '2026-11' }, kt));
  assert.equal(g.created, 1);
  assert.deepEqual(g.skipped, []);
  INV = g.list.invoices[0].InvoiceID;
  assert.equal(INV, 'INV2611-A1-101');
  assert.deepEqual(lineTexts(g.list, INV), [
    ['Tiền phòng tháng 11/2026 (10/11–30/11: 21/30 ngày)', 2100000],
    ['Tiền điện (100 → 150 kWh)', 175000],
    ['Tiền nước (10 → 15 m3)', 100000],
    ['Rác', 30000],
    ['Internet (02 người)', 100000],
    ['Gửi xe (02 xe)', 200000]
  ]);
  const v = g.list.invoices[0];
  assert.deepEqual([v.Status, v.Total, v.Balance, v.TenantName, v.RoomNo], ['NHAP', 2705000, 2705000, 'Khách A', '101']);
  assert.ok(v.DueDate >= v.IssueDate);
  assert.equal(ok(await call('invoices.generate', { blockId: 'A1', period: '2026-11' }, kt)).existed, 1);

  // sửa nháp: thêm dòng tay + giảm giá; sửa chỉ số sau đó tính lại nhưng giữ dòng tay và giảm giá
  const lines = g.list.lines.filter((l) => l.InvoiceID === INV).map((l) => ({ Description: l.Description, Qty: l.Qty, UnitPrice: l.UnitPrice, FeeID: l.FeeID, CalcType: l.CalcType }));
  assert.match(err(await call('invoices.update', { InvoiceID: INV, lines, Discount: 99999999 }, kt)), /Giảm giá/);
  ok(await call('invoices.update', { InvoiceID: INV, lines: lines.concat([{ Description: 'Sửa vòi nước', Qty: 1, UnitPrice: '150.000' }]), Discount: 5000, Note: 'giảm lẻ' }, kt));
  const s = ok(await call('meters.save', { blockId: 'A1', period: '2026-11', rows: [{ RoomID: 'A1-101', ElecOld: 100, ElecNew: 160, WaterOld: 10, WaterNew: 15 }] }, kt));
  assert.deepEqual(s.redone, [INV]);
  const l = ok(await call('invoices.list', { blockId: 'A1', period: '2026-11' }, kt));
  const inv = l.invoices.find((x) => x.InvoiceID === INV);
  assert.deepEqual(lineTexts(l, INV).slice(1, 2), [['Tiền điện (100 → 160 kWh)', 210000]]);
  assert.deepEqual(lineTexts(l, INV).slice(-1), [['Sửa vòi nước', 150000]]);
  assert.deepEqual([inv.Discount, inv.Note, inv.Total], [5000, 'giảm lẻ', 2740000 + 150000 - 5000]);
});

test('phát hành → thu một phần → thu đủ → xoá lần thu; khoá sửa chỉ số khi đã phát hành; huỷ', async () => {
  assert.match(err(await call('payments.add', { InvoiceID: INV }, kt)), /Phát hành/);
  const is = ok(await call('invoices.issue', { ids: [INV], period: '2026-11' }, kt));
  assert.equal(is.issued, 1);
  assert.match(err(await call('invoices.issue', { ids: [INV] }, kt)), /Không có hoá đơn nháp/);
  assert.match(err(await call('meters.save', { blockId: 'A1', period: '2026-11', rows: [{ RoomID: 'A1-101', ElecOld: 100, ElecNew: 170 }] }, kt)), /đã phát hành hoá đơn INV2611-A1-101/);
  assert.match(err(await call('invoices.update', { InvoiceID: INV, lines: [{ Description: 'x', Qty: 1, UnitPrice: 1 }] }, kt)), /Chỉ sửa được hoá đơn nháp/);
  assert.match(err(await call('payments.add', { InvoiceID: INV, Amount: '99.000.000' }, kt)), /lớn hơn số còn nợ \(2\.885\.000 đ\)/);
  const p1 = ok(await call('payments.add', { InvoiceID: INV, Amount: '1.000.000', Method: 'TM', PayDate: '2026-12-02' }, kt));
  assert.deepEqual([p1.invoice.Status, p1.invoice.Paid, p1.invoice.Balance], ['TRA_MOT_PHAN', 1000000, 1885000]);
  const p2 = ok(await call('payments.add', { InvoiceID: INV, RefNo: 'FT123' }, kt));
  assert.deepEqual([p2.invoice.Status, p2.invoice.Balance], ['DA_THU', 0]);
  assert.equal(p2.list.payments.length, 2);
  assert.match(err(await call('payments.delete', { PaymentID: p2.list.payments[1].PaymentID }, kt)), /RECORD_DELETE/);
  const d = ok(await call('payments.delete', { PaymentID: p2.list.payments[1].PaymentID }, admin));
  assert.equal(d.invoices.find((x) => x.InvoiceID === INV).Status, 'TRA_MOT_PHAN');
  assert.match(err(await call('invoices.cancel', { InvoiceID: INV }, kt)), /đã thu 1\.000\.000 đ/);
  ok(await call('payments.delete', { PaymentID: d.payments[0].PaymentID }, admin));
  const c = ok(await call('invoices.cancel', { InvoiceID: INV, reason: 'tính sai' }, kt));
  const v = c.invoices.find((x) => x.InvoiceID === INV);
  assert.deepEqual([v.Status, v.Balance, v.Note], ['HUY', 0, 'giảm lẻ | Huỷ ' + new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10).split('-').reverse().join('/') + ': tính sai']);
  assert.match(err(await call('invoices.cancel', { InvoiceID: INV }, kt)), /đã huỷ/);
});

test('đổi giá giữa tháng: chia tiền phòng theo từng mức giá; tạo lại sau khi huỷ thêm hậu tố -2', async () => {
  ok(await call('contracts.amend', { ContractID: HD, EffectiveFrom: '2026-12-16', RentPrice: 3300000 }, admin));
  ok(await call('meters.save', { blockId: 'A1', period: '2026-12', rows: [{ RoomID: 'A1-101', ElecOld: 160, ElecNew: 200, WaterOld: 15, WaterNew: 18 }] }, kt));
  const g = ok(await call('invoices.generate', { blockId: 'A1', period: '2026-12' }, kt));
  const id = g.list.invoices.find((x) => x.Period === '2026-12').InvoiceID;
  assert.deepEqual(lineTexts(g.list, id).slice(0, 2), [
    ['Tiền phòng tháng 12/2026 (01/12–15/12: 15/31 ngày, giá 3.000.000)', Math.round(3000000 * 15 / 31)],
    ['Tiền phòng tháng 12/2026 (16/12–31/12: 16/31 ngày, giá 3.300.000)', Math.round(3300000 * 16 / 31)]
  ]);
  const g11 = ok(await call('invoices.generate', { blockId: 'A1', period: '2026-11' }, kt));
  assert.equal(g11.created, 1);
  assert.ok(g11.list.invoices.some((x) => x.InvoiceID === 'INV2611-A1-101-2'));
});

test('ảnh hoá đơn tiền điện gắn vào dòng chốt; chụp lại thì ảnh cũ bị xoá', async () => {
  async function up() {
    const ps = ok(await call('files.presign', { entityType: 'METER', entityId: '2027-01_A1-101', docType: 'HOADON-DIEN', mimeType: 'image/webp', size: 1000 }, kt));
    const f = (await pg.query('SELECT r2_key, thumb_key FROM files WHERE file_id=$1', [ps.fileId])).rows[0];
    objects[f.r2_key] = { size: 1000, httpMetadata: { contentType: 'image/webp' } };
    objects[f.thumb_key] = { size: 100, httpMetadata: { contentType: 'image/webp' } };
    return ok(await call('files.complete', { fileId: ps.fileId }, kt)).fileId;
  }
  const a = await up();
  let m = (await pg.query("SELECT elec_bill_file_id, elec_mode FROM meters WHERE period='2027-01' AND room_id='A1-101'")).rows[0];
  assert.deepEqual([m.elec_bill_file_id, m.elec_mode], [a, 'BILL']);
  const b = await up();
  m = (await pg.query("SELECT elec_bill_file_id FROM meters WHERE period='2027-01' AND room_id='A1-101'")).rows[0];
  assert.equal(m.elec_bill_file_id, b);
  assert.match((await pg.query('SELECT doc_type FROM files WHERE file_id=$1', [a])).rows[0].doc_type, /^DEL:/);
});

test('chi phí theo tháng: thêm, sửa, xoá (cần quyền xoá), số đã thu và tiền điện theo hoá đơn', async () => {
  const dec = ok(await call('invoices.list', { blockId: 'A1', period: '2026-12' }, kt)).invoices.find((x) => x.Period === '2026-12');
  ok(await call('invoices.issue', { ids: [dec.InvoiceID] }, kt));
  ok(await call('payments.add', { InvoiceID: dec.InvoiceID, Amount: 2000000, PayDate: '2026-12-20' }, kt));
  assert.match(err(await call('expenses.save', { BlockID: 'A1', Category: 'XXX', Amount: 1, PayDate: '2026-12-05' }, kt)), /loại chi phí/);
  assert.match(err(await call('expenses.save', { BlockID: 'A1', Category: 'DIEN', Amount: 0, PayDate: '2026-12-05' }, kt)), /số tiền/);
  const a = ok(await call('expenses.save', { BlockID: 'A1', Category: 'DIEN', Amount: '1.200.000', PayDate: '2026-12-05', Note: 'EVN T11' }, kt));
  assert.equal(a.id, 'CP00001');
  assert.equal(a.list.expenses[0].Period, '2026-12');
  assert.equal(a.list.income, 2000000);
  ok(await call('expenses.save', { ExpenseID: 'CP00001', BlockID: 'A1', Category: 'DIEN', Amount: 1300000, PayDate: '2026-12-05', Period: '2026-11' }, kt));
  const b = ok(await call('expenses.save', { BlockID: 'A1', Category: 'SUACHUA', Amount: 500000, PayDate: '2026-12-10' }, kt));
  assert.deepEqual(b.list.expenses.map((e) => e.ExpenseID), ['CP00002']);
  assert.equal(b.list.canDelete, false);
  assert.match(err(await call('expenses.delete', { ExpenseID: 'CP00002' }, kt)), /EXPENSE_DELETE/);
  ok(await call('expenses.save', { BlockID: 'A1', Category: 'SUACHUA', Amount: 700000, PayDate: '2026-12-11' }, kt));
  const d = ok(await call('expenses.delete', { ExpenseID: 'CP00002', listPeriod: '2026-12' }, admin));
  assert.deepEqual(d.expenses.map((e) => e.ExpenseID), ['CP00003']);
});

test('báo cáo năm: doanh thu theo hoá đơn đã phát hành, đã thu theo ngày trả, chi phí, công nợ', async () => {
  const r = ok(await call('reports.year', { year: 2026, blockId: 'A1' }, kt));
  const dec = r.months[11], nov = r.months[10];
  assert.ok(dec.revenue > 0 && dec.invoices === 1);
  assert.equal(dec.collected, 2000000);
  assert.equal(dec.expense, 700000);
  assert.equal(nov.expense, 1300000);
  assert.equal(nov.revenue, 0, 'hoá đơn huỷ / nháp không tính');
  assert.deepEqual(r.items.map((x) => x.key).slice(0, 3), ['Tiền phòng', 'Tiền điện', 'Tiền nước']);
  assert.deepEqual(r.categories.map((x) => x.key).sort(), ['DIEN', 'SUACHUA']);
  assert.equal(r.debts.length, 1);
  assert.equal(r.debts[0].balance, dec.revenue - 2000000);
  assert.equal(r.totals.net, r.totals.revenue - r.totals.expense);
  assert.ok(r.years.includes(2026));
});

test('cảnh báo Tổng quan: quá hạn thu tiền, nháp chưa phát hành, mở app kèm cảnh báo', async () => {
  const a = ok(await call('dashboard.alerts', { today: '2027-02-20' }, kt));
  const titles = a.map((x) => x.title);
  assert.ok(titles.includes('Quá hạn thu tiền'), titles.join(', '));
  assert.ok(titles.includes('Hoá đơn nháp chưa phát hành'));
  assert.ok(titles.includes('Quá hạn chốt điện nước'), 'tháng 02/2027 chưa chốt');
  assert.match(a.find((x) => x.title === 'Quá hạn thu tiền').items[0], /^Tổng: /);
  const lg = ok(await call('auth.login', { username: 'kt', password: 'matkhau1', withBoot: true }));
  assert.ok(Array.isArray(lg.boot.alerts));
});

test('PDF hoá đơn: HTML có ảnh hoá đơn điện từ R2, link gửi khách mở được, sai chữ ký thì không', async () => {
  // hoá đơn tháng 01/2027 có tiền điện theo hoá đơn EVN + ảnh đã tải ở bài trước
  await pg.exec(`UPDATE fees SET calc_type = 'ELEC_EVN' WHERE fee_id = 'FEE001'; UPDATE meters SET elec_amount = 450000, water_old = 18, water_new = 20 WHERE period = '2027-01'`);
  const bill = (await pg.query("SELECT f.r2_key FROM meters m JOIN files f ON f.file_id = m.elec_bill_file_id WHERE m.period = '2027-01'")).rows[0];
  objects[bill.r2_key].bytes = new Uint8Array([82, 73, 70, 70]);
  const g = ok(await call('invoices.generate', { blockId: 'A1', period: '2027-01' }, kt));
  assert.deepEqual(g.skipped, []);
  const id = g.list.invoices.find((x) => x.Period === '2027-01').InvoiceID;
  assert.match(err(await call('invoices.pdf', { InvoiceID: id }, kt)), /Phát hành/);
  ok(await call('invoices.issue', { ids: [id] }, kt));
  const r = (await handleApi(env, { action: 'invoices.pdf', payload: { InvoiceID: id }, token: kt }, 'https://api.test'));
  assert.match(r.html, /HOÁ ĐƠN TIỀN PHÒNG/);
  assert.match(r.html, /theo hoá đơn điện/);
  assert.match(r.html, /Ảnh hoá đơn tiền điện tháng 01\/2027/);
  assert.match(r.html, /data:image\/webp;base64,UklGRg==/);
  assert.match(r.html, /Nhắc nợ kỳ trước/);
  assert.equal(r.name, 'HOADON_A1-101_' + id + '.pdf');
  assert.match(r.url, new RegExp('^https://api\\.test/hd/' + id + '/[\\w-]{22}$'));
  assert.match(r.shareText, /Xem hoá đơn: https:\/\/api\.test\/hd\//);
  const page = await worker.fetch(new Request(r.url), env);
  assert.equal(page.status, 200);
  assert.match(await page.text(), new RegExp('Số: ' + id));
  const bad = await worker.fetch(new Request(r.url.slice(0, -3) + 'abc'), env);
  assert.equal(bad.status, 404);

  const rp = ok(await call('reports.pdf', { year: 2026, blockId: 'A1' }, kt));
  assert.equal(rp.landscape, true);
  assert.match(rp.html, /Báo cáo năm 2026 · Dãy A/);
  const demo = ok(await call('invoice.demoPdf', { roomId: 'A1-101', status: 'DA_THU' }, kt));
  assert.match(demo.html, /Bản làm thử/);
});

test('huỷ 2 lần rồi tạo lại (-3) vẫn sửa + phát hành được; bản nháp cũ ở tab khác báo rõ trạng thái', async () => {
  const P = '2027-02';
  ok(await call('meters.save', { blockId: 'A1', period: P, rows: [{ RoomID: 'A1-101', ElecOld: 300, ElecNew: 310, WaterOld: 30, WaterNew: 31, ElecAmount: 500000, WaterAmount: 100000 }] }, kt));
  for (let i = 1; i <= 3; i++) {
    const g = ok(await call('invoices.generate', { blockId: 'A1', period: P }, kt));
    const v = g.list.invoices.find((x) => x.Period === P && x.Status === 'NHAP');
    assert.equal(v.InvoiceID, 'INV2702-A1-101' + (i > 1 ? '-' + i : ''));
    const lines = g.list.lines.filter((l) => l.InvoiceID === v.InvoiceID);
    ok(await call('invoices.update', { InvoiceID: v.InvoiceID, lines, Discount: 0, Note: '' }, kt));
    ok(await call('invoices.issue', { ids: [v.InvoiceID] }, kt));
    if (i < 3) { ok(await call('invoices.cancel', { InvoiceID: v.InvoiceID, reason: 'x' }, kt)); continue; }
    // tab khác vẫn hiện bản nháp và bấm Lưu / Xoá
    const e = err(await call('invoices.update', { InvoiceID: v.InvoiceID, lines, Discount: 0, Note: '' }, kt));
    assert.match(e, /^Chỉ sửa được hoá đơn nháp\. Hoá đơn INV2702-A1-101-3 đã được phát hành ngày \d\d\/\d\d\/\d{4} \(có thể ở tab hoặc máy khác\)/);
    assert.match(err(await call('invoices.deleteDraft', { InvoiceID: v.InvoiceID }, kt)), /^Chỉ xoá được hoá đơn nháp\. Hoá đơn INV2702-A1-101-3 đã được phát hành/);
  }
});

test('cảnh báo: đã phát hành thì hết nhắc gửi hoá đơn; thu đủ thì hết nhắc thu tiền', async () => {
  const P = '2027-03', T = { today: '2027-03-28' };
  const has = (a, title) => (a.find((x) => x.title === title) || { items: [] }).items.some((s) => /P\.101 · Khách A tháng 03\/2027/.test(s));
  ok(await call('meters.save', { blockId: 'A1', period: P, rows: [{ RoomID: 'A1-101', ElecOld: 310, ElecNew: 320, WaterOld: 31, WaterNew: 32, ElecAmount: 400000, WaterAmount: 50000 }] }, kt));
  let a = ok(await call('dashboard.alerts', T, kt));
  assert.ok(has(a, 'Quá hạn gửi hoá đơn'), 'chưa có hoá đơn thì phải nhắc');
  const g = ok(await call('invoices.generate', { blockId: 'A1', period: P }, kt));
  const v = g.list.invoices.find((x) => x.Period === P && x.Status === 'NHAP');
  a = ok(await call('dashboard.alerts', T, kt));
  assert.ok(has(a, 'Quá hạn gửi hoá đơn'), 'nháp chưa phát hành vẫn nhắc');
  ok(await call('invoices.issue', { ids: [v.InvoiceID] }, kt));
  a = ok(await call('dashboard.alerts', T, kt));
  assert.ok(!has(a, 'Quá hạn gửi hoá đơn') && !has(a, 'Sắp đến hạn gửi hoá đơn'), 'đã phát hành thì hết nhắc gửi');
  assert.ok(has(a, 'Quá hạn thu tiền') || has(a, 'Sắp đến hạn thu tiền'), 'đã phát hành, chưa thu thì nhắc thu');
  ok(await call('payments.add', { InvoiceID: v.InvoiceID, PayDate: '2027-03-20' }, kt));
  a = ok(await call('dashboard.alerts', T, kt));
  assert.ok(!has(a, 'Quá hạn thu tiền') && !has(a, 'Sắp đến hạn thu tiền'), 'thu đủ thì hết nhắc thu');
  assert.ok(!has(a, 'Quá hạn gửi hoá đơn'));
});
