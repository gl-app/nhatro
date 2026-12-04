import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql, splitDdl } from '../shared/sql.js';
import { handleApi } from '../worker/src/index.js';
import { APP_VERSION } from '../worker/src/version.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';

let pg, env, admin, ql;
const PERMS = ['CONFIG_EDIT', 'USER_EDIT', 'ROOM_VIEW', 'ROOM_EDIT', 'TENANT_VIEW', 'TENANT_EDIT', 'ID_DOC_VIEW'];

async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message, code: e.code }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };
const err = (r) => { assert.equal(r.ok, false, 'phải báo lỗi'); return r.error; };

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = { SQL: (t, p) => pg.query(t, p).then((r) => r.rows), JWT_SECRET: 'y'.repeat(40) };
  for (const [u, role, scope] of [['admin', 'ADMIN', '*'], ['ql_a', 'MANAGER', 'A1']]) {
    await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
      [u, await legacyHash('s', 'matkhau1'), 's', u, role, scope]);
  }
  for (const p of PERMS) {
    await pg.query('INSERT INTO permissions (permission, admin, manager) VALUES ($1, true, $2)', [p, !['CONFIG_EDIT', 'USER_EDIT'].includes(p)]);
  }
  await pg.exec(`INSERT INTO settings (key, value) VALUES ('APP_NAME','Nhà trọ'), ('WATERMARK_TEXT','HANI'), ('EVN_VAT','8')`);
  clearPermCache();
  admin = ok(await call('auth.login', { username: 'admin', password: 'matkhau1' })).token;
  ql = ok(await call('auth.login', { username: 'ql_a', password: 'matkhau1', withBoot: true })).token;
});

test('phiên bản trong code khớp package.json', () => {
  assert.equal(JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version, APP_VERSION);
});

test('dãy: kiểm mã, tạo mới, trùng mã, kỳ thu tuỳ chỉnh', async () => {
  assert.match(err(await call('blocks.save', { BlockID: 'a', BlockName: 'X' }, admin)), /2–10 ký tự/);
  assert.match(err(await call('blocks.save', { BlockID: 'A1', BlockName: 'X', PayCycle: 'TUY_CHINH', PayDay: 30 }, admin)), /1 đến 28/);
  const b = ok(await call('blocks.save', { BlockID: 'a1', BlockName: 'Dãy A', BankBin: '970-436', BankAccountName: 'nguyen van a',
    DepositDefault: '3.000.000', PayCycle: 'TUY_CHINH', PayDay: 10, _isNew: true }, admin));
  assert.equal(b.BlockID, 'A1');
  assert.equal(b.BankBin, '970436');
  assert.equal(b.BankAccountName, 'NGUYEN VAN A');
  assert.equal(b.DepositDefault, 3000000);
  assert.equal(b.PayDay, 10);
  assert.match(err(await call('blocks.save', { BlockID: 'A1', BlockName: 'Y', _isNew: true }, admin)), /đã tồn tại/);
  ok(await call('blocks.save', { BlockID: 'B2', BlockName: 'Dãy B', _isNew: true }, admin));
  assert.match(err(await call('blocks.save', { BlockID: 'B2', BlockName: 'Y' }, ql)), /CONFIG_EDIT/);
});

test('bảng giá dãy + phòng: giá riêng chỉ lưu khi khác giá dãy', async () => {
  const dien = ok(await call('fees.save', { Scope: 'BLOCK', ScopeID: 'A1', FeeName: 'Điện', CalcType: 'METER_ELEC', UnitPrice: '3.500', Order: 1 }, admin));
  assert.equal(dien.FeeID, 'FEE001');
  ok(await call('fees.save', { Scope: 'BLOCK', ScopeID: 'A1', FeeName: 'Rác', CalcType: 'PER_ROOM', UnitPrice: 20000, Order: 2 }, admin));
  assert.match(err(await call('fees.save', { Scope: 'BLOCK', ScopeID: 'A1', FeeName: 'X', CalcType: 'SAI' }, admin)), /Cách tính/);

  const r = ok(await call('rooms.save', { BlockID: 'A1', RoomNo: ' 101 ', BaseRent: '3,500,000', AreaM2: '20,5',
    fees: [{ FeeName: 'Điện', CalcType: 'METER_ELEC', UnitPrice: 3500 }, { FeeName: 'Rác', CalcType: 'PER_ROOM', UnitPrice: 30000 }] }, ql));
  assert.equal(r.room.RoomID, 'A1-101');
  assert.equal(r.room.Status, 'TRONG');
  assert.equal(r.room.AreaM2, 20.5);
  assert.equal(r.room.DepositDefault, 3000000, 'tiền cọc lấy theo dãy');
  assert.equal(r.room.PayCycle, 'TUY_CHINH', 'kỳ thu lấy theo dãy');
  assert.deepEqual(r.fees.map((f) => [f.FeeName, f.UnitPrice]), [['Rác', 30000]], 'Điện trùng giá dãy nên không lưu riêng');
  // khôi phục theo bảng giá dãy → xoá dòng riêng
  const r2 = ok(await call('rooms.save', { RoomID: 'A1-101', BlockID: 'A1', RoomNo: '101', BaseRent: 3500000, fees: [{ FeeName: 'Rác', CalcType: 'PER_ROOM', UnitPrice: 20000 }] }, ql));
  assert.deepEqual(r2.fees, []);
  assert.match(err(await call('rooms.save', { BlockID: 'A1', RoomNo: '101' }, ql)), /đã tồn tại/);
  assert.match(err(await call('rooms.save', { BlockID: 'B2', RoomNo: '201' }, ql)), /dãy B2/);
  // phòng đang thuê: không đổi tay trạng thái
  await pg.query("UPDATE rooms SET status='DANG_THUE' WHERE room_id='A1-101'");
  const r3 = ok(await call('rooms.save', { RoomID: 'A1-101', BlockID: 'A1', RoomNo: '101', Status: 'TRONG' }, ql));
  assert.equal(r3.room.Status, 'DANG_THUE');
  ok(await call('fees.delete', { FeeID: 'FEE001' }, admin));
  assert.match(err(await call('fees.delete', { FeeID: 'FEE001' }, admin)), /Không tìm thấy/);
});

test('bootstrap: lọc theo dãy được giao, ẩn cài đặt với người không có CONFIG_EDIT', async () => {
  ok(await call('rooms.save', { BlockID: 'B2', RoomNo: '201', BaseRent: 1 }, admin));
  const b = ok(await call('bootstrap', {}, ql));
  assert.deepEqual(b.blocks.map((x) => x.BlockID), ['A1']);
  assert.deepEqual(b.rooms.map((x) => x.RoomID), ['A1-101']);
  assert.deepEqual(Object.keys(b.settings).sort(), ['APP_NAME', 'WATERMARK_TEXT']);
  assert.deepEqual(b.permissions, []);
  assert.equal(b.version, APP_VERSION);
  const a = ok(await call('bootstrap', {}, admin));
  assert.equal(a.blocks.length, 2);
  assert.equal(a.settings.EVN_VAT, '8');
  assert.equal(a.permissions.length, PERMS.length);
  // đăng nhập kèm dữ liệu mở app (1 lượt gọi)
  const lg = ok(await call('auth.login', { username: 'ql_a', password: 'matkhau1', withBoot: true }));
  assert.deepEqual(lg.boot.blocks.map((x) => x.BlockID), ['A1']);
});

test('cài đặt: chuẩn hoá bậc giá điện, chặn VAT sai, bỏ qua khoá lạ', async () => {
  assert.match(err(await call('settings.save', { EVN_VAT: 25 }, admin)), /0–20%/);
  assert.match(err(await call('settings.save', { EVN_TIERS: '50:1984,0:2050,100:3000' }, admin)), /bậc cuối/);
  assert.match(err(await call('settings.save', { PAYDAY_DAU_THANG: '30' }, admin)), /1 đến 28/);
  const s = ok(await call('settings.save', { EVN_TIERS: '50 : 1.984 ; 100:2050', APP_NAME: ' Nhà Hani ', DATA_SHEET_ID: 'hack', REMIND_PAY_AFTER: '3' }, admin));
  assert.equal(s.EVN_TIERS, '50:1984,0:2050');
  assert.equal(s.APP_NAME, 'Nhà Hani');
  assert.equal(s.REMIND_PAY_AFTER, '3');
  assert.equal(s.DATA_SHEET_ID, undefined);
});

test('người dùng: tạo, đổi mật khẩu, mở khoá, không tự hạ quyền mình, ma trận quyền', async () => {
  assert.match(err(await call('users.save', { Username: 'Nv', Role: 'VIEWER', Password: '12345678' }, admin)), /3–30 ký tự/);
  assert.match(err(await call('users.save', { Username: 'nv1', Role: 'VIEWER', Password: '123' }, admin)), /8 ký tự/);
  const u = ok(await call('users.save', { Username: 'nv1', FullName: 'NV', Role: 'MANAGER', BlockScope: 'a1, b2', Active: true, Password: 'matkhau2' }, admin));
  assert.equal(u.BlockScope, 'A1,B2');
  assert.equal(u.PasswordHash, undefined);
  const t = ok(await call('auth.login', { username: 'nv1', password: 'matkhau2' })).token;
  assert.match(err(await call('auth.changePassword', { oldPassword: 'sai', newPassword: 'matkhau3' }, t)), /cũ không đúng/);
  ok(await call('auth.changePassword', { oldPassword: 'matkhau2', newPassword: 'matkhau3' }, t));
  ok(await call('auth.login', { username: 'nv1', password: 'matkhau3' }));
  for (let i = 0; i < 5; i++) await call('auth.login', { username: 'nv1', password: 'x' });
  assert.equal((ok(await call('users.list', {}, admin))).find((x) => x.Username === 'nv1').Locked, true);
  ok(await call('users.unlock', { Username: 'nv1' }, admin));
  assert.equal((ok(await call('users.list', {}, admin))).find((x) => x.Username === 'nv1').Locked, false);
  assert.match(err(await call('users.save', { Username: 'admin', Role: 'MANAGER', Active: true }, admin)), /tự khoá hoặc hạ quyền/);
  assert.match(err(await call('users.list', {}, ql)), /USER_EDIT/);

  const res = ok(await call('perms.save', { matrix: { ROOM_EDIT: { ADMIN: false, MANAGER: false } } }, admin));
  assert.equal(res.changed, 1);
  const row = res.permissions.find((p) => p.Permission === 'ROOM_EDIT');
  assert.equal(row.ADMIN, true, 'cột ADMIN luôn đủ quyền');
  assert.equal(row.MANAGER, false);
  assert.match(err(await call('rooms.save', { RoomID: 'A1-101', BlockID: 'A1', RoomNo: '101' }, ql)), /ROOM_EDIT/, 'đổi quyền có hiệu lực ngay');
});
