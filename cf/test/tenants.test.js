/**
 * Nhóm B2.2 trên Worker (PGlite + R2 giả): khách thuê, hợp đồng, người ở cùng, tạm trú, gia hạn, đăng ký qua link.
 */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql, splitDdl } from '../shared/sql.js';
import worker, { handleApi } from '../worker/src/index.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';

let pg, env, admin, ql, xem;
const objects = {};
const PERMS = ['CONFIG_EDIT', 'USER_EDIT', 'ROOM_VIEW', 'ROOM_EDIT', 'TENANT_VIEW', 'TENANT_EDIT', 'ID_DOC_VIEW', 'RESIDENCE_EDIT'];

async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message, code: e.code }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };
const err = (r) => { assert.equal(r.ok, false, 'phải báo lỗi'); return r.error; };
const row = async (sql, p) => (await pg.query(sql, p)).rows[0];

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = {
    SQL: (t, p) => pg.query(t, p).then((r) => r.rows), JWT_SECRET: 'x'.repeat(40),
    R2_ACCOUNT_ID: 'acc', R2_ACCESS_KEY_ID: 'AK', R2_SECRET_ACCESS_KEY: 'SK',
    FILES: {
      async head(k) { return objects[k] || null; },
      async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); }
    }
  };
  for (const [u, role, scope] of [['admin', 'ADMIN', '*'], ['ql_a', 'MANAGER', 'A1'], ['xem', 'VIEWER', '*']]) {
    await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
      [u, await legacyHash('s', 'matkhau1'), 's', u, role, scope]);
  }
  for (const p of PERMS) {
    await pg.query('INSERT INTO permissions (permission, admin, manager, viewer) VALUES ($1, true, $2, $3)',
      [p, !['CONFIG_EDIT', 'USER_EDIT', 'ID_DOC_VIEW'].includes(p), ['TENANT_VIEW', 'ROOM_VIEW'].includes(p)]);
  }
  await pg.exec(`INSERT INTO blocks (block_id, block_name, active) VALUES ('A1', 'Dãy A', true), ('B2', 'Dãy B', true);
    INSERT INTO rooms (room_id, block_id, room_no, base_rent, status, active, max_people) VALUES
      ('A1-101', 'A1', '101', 3000000, 'TRONG', true, 3), ('A1-102', 'A1', '102', 3200000, 'TRONG', true, 2), ('B2-201', 'B2', '201', 2500000, 'TRONG', true, 2);
    INSERT INTO fees (fee_id, scope, scope_id, fee_name, calc_type, unit_price, active, "order") VALUES
      ('FEE001', 'BLOCK', 'A1', 'Điện', 'METER_ELEC', 3500, true, 1), ('FEE002', 'BLOCK', 'A1', 'Rác', 'PER_ROOM', 20000, true, 2);
    INSERT INTO settings (key, value) VALUES ('APP_NAME', 'Nhà Hani');`);
  clearPermCache();
  admin = ok(await call('auth.login', { username: 'admin', password: 'matkhau1' })).token;
  ql = ok(await call('auth.login', { username: 'ql_a', password: 'matkhau1' })).token;
  xem = ok(await call('auth.login', { username: 'xem', password: 'matkhau1' })).token;
});

let T1, T2, T3, HD;

test('khách thuê: kiểm CCCD, SĐT, trùng CCCD, ẩn giấy tờ với người không có ID_DOC_VIEW', async () => {
  assert.match(err(await call('tenants.save', { FullName: ' ' }, ql)), /họ tên/);
  assert.match(err(await call('tenants.save', { FullName: 'A', IdNo: '123' }, ql)), /12 hoặc 9/);
  assert.match(err(await call('tenants.save', { FullName: 'A', Phone: '12345' }, ql)), /Số điện thoại/);
  const a = ok(await call('tenants.save', { FullName: '  nguyễn   văn a ', IdNo: '079 123 456 789', Phone: '0901-234-567', DOB: '1995-03-02', VehiclePlate: '59x1-123.45' }, ql));
  T1 = a.tenant.TenantID;
  assert.equal(T1, 'T00001');
  assert.equal(a.tenant.FullName, 'nguyễn văn a');
  assert.equal(a.tenant.IdNo, '079123456789');
  assert.equal(a.tenant.Phone, '0901234567');
  assert.equal(a.tenant.DOB, '1995-03-02');
  assert.equal(a.tenant.VehiclePlate, '59X1-123.45');
  assert.match(err(await call('tenants.save', { FullName: 'B', IdNo: '079123456789' }, ql)), /đã có: nguyễn văn a \(T00001\)/);
  T2 = ok(await call('tenants.save', { FullName: 'Trần Thị B' }, ql)).tenant.TenantID;
  T3 = ok(await call('tenants.save', { FullName: 'Lê C', IdNo: '079000000003' }, admin)).tenant.TenantID;
  // quản lý không có quyền xem giấy tờ: sửa tên không xoá mất CCCD
  ok(await call('tenants.save', { TenantID: T1, FullName: 'Nguyễn Văn A' }, ql));
  assert.equal((await row("SELECT id_no FROM tenants WHERE tenant_id=$1", [T1])).id_no, '079123456789');
  const d = ok(await call('p2.data', {}, ql));
  assert.equal(d.tenants.find((t) => t.TenantID === T1).IdNo, undefined, 'ẩn số CCCD');
  assert.equal(ok(await call('p2.data', {}, admin)).tenants.find((t) => t.TenantID === T1).IdNo, '079123456789');
  assert.match(err(await call('tenants.save', { FullName: 'X' }, xem)), /TENANT_EDIT/);
});

test('hợp đồng: nhận cọc → nhận phòng → thêm/bớt người → trả phòng', async () => {
  assert.match(err(await call('contracts.create', { RoomID: 'B2-201', MainTenantID: T1, StartDate: '2026-12-01', RentPrice: 1 }, ql)), /dãy B2/);
  assert.match(err(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: T1, StartDate: '2026-12-01' }, ql)), /giá thuê/);
  assert.match(err(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: T1, StartDate: '2026-12-01', EndDate: '2026-11-01', RentPrice: 1 }, ql)), /hết hạn phải sau/);
  const r = ok(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: T1, members: [{ TenantID: T2, Relation: 'Vợ' }, { TenantID: T1 }],
    DepositDate: '2026-11-25', DepositAmount: '3.000.000', StartDate: '2026-12-01', EndDate: '2027-12-01', RentPrice: '3,000,000',
    OptionalFees: { 'Gửi xe máy': '2', 'Gửi xe đạp': 0 } }, ql));
  HD = r.contract.ContractID;
  assert.equal(HD, 'HD00001');
  assert.equal(r.contract.Status, 'DA_COC');
  assert.equal(r.contract.People, 2);
  assert.equal(r.contract.OptionalFees, '{"Gửi xe máy":2}');
  assert.equal(r.room.Status, 'DA_COC');
  assert.deepEqual(r.data.members.map((m) => [m.TenantID, m.Relation, m.JoinDate]), [[T1, 'Chủ hợp đồng', '2026-12-01'], [T2, 'Vợ', '2026-12-01']]);
  assert.match(err(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: T3, StartDate: '2026-12-01', RentPrice: 1 }, ql)), /đang có hợp đồng HD00001/);
  assert.match(err(await call('contracts.create', { RoomID: 'A1-102', MainTenantID: T2, StartDate: '2026-12-01', RentPrice: 1 }, ql)), /Trần Thị B đang ở hợp đồng HD00001/);
  assert.match(err(await call('contracts.checkout', { ContractID: HD, MoveOutDate: '2026-12-02' }, ql)), /đang thuê/);

  const ci = ok(await call('contracts.checkin', { ContractID: HD, ElecIndex: '1.234', WaterIndex: 56, Checklist: '[{"n":"Giường"}]' }, ql));
  assert.equal(ci.room.Status, 'DANG_THUE');
  assert.equal(ci.data.handover.length, 1);
  assert.equal(ci.data.handover[0].ElecIndex, 1234);
  assert.deepEqual(ci.data.residence.map((x) => [x.TenantID, x.Status, x.Type]), [[T1, 'CHUA_NOP', 'TAM_TRU'], [T2, 'CHUA_NOP', 'TAM_TRU']]);

  const m = ok(await call('members.add', { ContractID: HD, TenantID: T3, Relation: 'Bạn', JoinDate: '2026-12-10' }, ql));
  assert.equal(m.data.contracts[0].People, 3);
  assert.equal(m.data.residence.length, 3);
  assert.match(err(await call('members.leave', { ContractID: HD, TenantID: T1 }, ql)), /đứng tên/);
  const l = ok(await call('members.leave', { ContractID: HD, TenantID: T3, LeaveDate: '2026-12-20' }, ql));
  assert.equal(l.data.contracts[0].People, 2);
  assert.equal(l.data.residence.find((x) => x.TenantID === T3).Status, 'CAN_XOA');
  // quay lại cùng hợp đồng: mở lại dòng cũ
  ok(await call('members.add', { ContractID: HD, TenantID: T3, Relation: 'Bạn', JoinDate: '2027-01-05' }, ql));
  const back = await row('SELECT join_date, leave_date FROM contract_members WHERE contract_id=$1 AND tenant_id=$2', [HD, T3]);
  assert.equal(back.leave_date, null);
  ok(await call('members.leave', { ContractID: HD, TenantID: T3, LeaveDate: '2027-01-10' }, ql));

  const res = ok(await call('residence.save', { ResID: ci.data.residence[0].ResID, Status: 'DA_DUYET', ExpiryDate: '2028-12-01', Done: true }, ql));
  const rs = res.data.residence.find((x) => x.TenantID === T1);
  assert.equal(rs.Done, true);
  assert.equal(rs.DoneBy, 'ql_a');
  assert.equal(rs.ExpiryDate, '2028-12-01');

  const co = ok(await call('contracts.checkout', { ContractID: HD, MoveOutDate: '2027-06-30', DeductAmount: '500.000', Damage: 'Vỡ kính' }, ql));
  assert.equal(co.room.Status, 'TRONG');
  const c = co.data.contracts.find((x) => x.ContractID === HD);
  assert.equal(c.Status, 'DA_TRA');
  assert.equal(c.DepositRefund, 2500000);
  assert.equal(c.DepositRefundDate, '2027-06-30');
  assert.ok(co.data.members.every((x) => x.LeaveDate));
  assert.equal(co.data.residence.find((x) => x.TenantID === T1).Status, 'CAN_XOA');
  assert.equal(co.data.residence.find((x) => x.TenantID === T1).Done, false, 'mở lại để xoá đăng ký');
  assert.equal(co.data.handover.find((h) => h.Type === 'TRA').DeductAmount, 500000);
  assert.match(err(await call('contracts.update', { ContractID: HD, StartDate: '2026-12-01', RentPrice: 1 }, ql)), /đã kết thúc/);
});

test('huỷ cọc, nhận phòng luôn, gia hạn + đổi giá, sửa đồng bộ lần ký mới nhất', async () => {
  const r = ok(await call('contracts.create', { RoomID: 'A1-102', MainTenantID: T2, StartDate: '2027-07-01', RentPrice: 3200000, DepositAmount: 3000000 }, ql));
  const cc = ok(await call('contracts.cancel', { ContractID: r.contract.ContractID, DepositRefund: '1.000.000', Note: 'đổi ý', Date: '2027-06-20' }, ql));
  assert.equal(cc.room.Status, 'TRONG');
  const c0 = cc.data.contracts.find((x) => x.ContractID === r.contract.ContractID);
  assert.equal(c0.Status, 'HUY');
  assert.equal(c0.Note, 'Huỷ: đổi ý');

  const mv = ok(await call('contracts.create', { RoomID: 'A1-102', MainTenantID: T2, members: [{ TenantID: T3, Relation: 'Bạn' }], moveIn: true,
    StartDate: '2027-07-01', EndDate: '2028-07-01', RentPrice: 3200000, DepositAmount: 3000000, ElecIndex: 10 }, ql));
  const id = mv.contract.ContractID;
  assert.equal(mv.contract.Status, 'DANG_THUE');
  assert.equal(mv.data.handover.filter((h) => h.ContractID === id).length, 1);
  assert.equal(mv.data.residence.filter((x) => x.ContractID === id).length, 2);

  assert.match(err(await call('contracts.amend', { ContractID: id, EffectiveFrom: '2027-07-01', RentPrice: 3500000 }, ql)), /sau ngày bắt đầu/);
  assert.match(err(await call('contracts.amend', { ContractID: id, EffectiveFrom: '2027-10-01' }, ql)), /Chưa có thay đổi/);
  const a = ok(await call('contracts.amend', { ContractID: id, EffectiveFrom: '2027-10-01', RentPrice: '3.500.000', FeePrices: { 'Điện': '4000', 'Rác': '' } }, ql));
  assert.equal(a.version.VersionNo, 2);
  assert.equal(a.version.Type, 'DOI_GIA');
  const vs = a.data.versions.filter((v) => v.ContractID === id);
  assert.deepEqual(vs.map((v) => [v.VersionID, v.Type, v.RentPrice]), [[id + '-1', 'GOC', 3200000], [id + '-2', 'DOI_GIA', 3500000]]);
  const snap = JSON.parse(vs[1].FeesSnapshot);
  assert.deepEqual(snap.map((f) => [f.FeeName, f.UnitPrice]), [['Điện', 4000], ['Rác', 20000]]);
  assert.equal(a.data.contracts.find((x) => x.ContractID === id).RentPrice, 3500000);

  assert.match(err(await call('contracts.amend', { ContractID: id, renew: true, EffectiveFrom: '2027-09-01', EndDate: '2029-07-01' }, ql)), /sau lần ký trước \(01\/10\/2027\)/);
  assert.match(err(await call('contracts.amend', { ContractID: id, renew: true, EffectiveFrom: '2028-07-01', EndDate: '2028-06-01' }, ql)), /hết hạn mới phải sau 01\/07\/2028/);
  const g = ok(await call('contracts.amend', { ContractID: id, renew: true, EffectiveFrom: '2028-07-01', EndDate: '2029-07-01' }, ql));
  assert.equal(g.version.Type, 'GIA_HAN');
  assert.equal(g.version.StartDate, '2028-07-01');

  // Sửa sai sót: lần ký mới nhất nhận giá mới
  ok(await call('contracts.update', { ContractID: id, StartDate: '2027-07-01', EndDate: '2029-07-01', RentPrice: 3600000, DepositAmount: 3000000 }, ql));
  assert.equal(Number((await row('SELECT rent_price FROM contract_versions WHERE version_id=$1', [id + '-3'])).rent_price), 3600000);
  assert.equal(Number((await row('SELECT rent_price FROM contract_versions WHERE version_id=$1', [id + '-2'])).rent_price), 3500000);
});

test('mẫu hợp đồng: danh sách trường trộn + giá từng khoản', async () => {
  const d = ok(await call('templates.data', {}, ql));
  assert.ok(d.fields.find((f) => f.key === 'SO_HOP_DONG'));
  assert.ok(d.fields.find((f) => f.key === 'PHI_DIEN'));
});

test('đăng ký qua link: tạo link → khách tải ảnh lên R2 → gửi → duyệt thành khách thuê', async () => {
  assert.match(err(await call('intake.create', { RoomID: 'A1-101', Hours: 5 }, ql)), /Thời hạn/);
  const c = ok(await call('intake.create', { RoomID: 'A1-101', Hours: 48, Label: 'Anh D' }, ql));
  const tk = c.intake.Token;
  assert.match(tk, /^[0-9a-f]{64}$/);
  assert.equal(c.intake.Status, 'MO');

  const info = ok(await call('public.intake.get', { token: tk }));
  assert.equal(info.roomNo, '101');
  assert.equal(info.blockName, 'Dãy A');
  assert.deepEqual(info.files, []);
  assert.match(err(await call('public.intake.get', { token: 'abc' })), /không đúng/);

  async function upload(person, docType, replaceFileId) {
    const ps = ok(await call('public.intake.presign', { token: tk, person, docType, mimeType: 'image/webp', size: 1000, thumbMimeType: 'image/webp', replaceFileId }));
    assert.match(ps.uploadUrl, /X-Amz-Signature/);
    const f = (await row('SELECT r2_key, thumb_key FROM files WHERE file_id=$1', [ps.fileId]));
    assert.match(f.r2_key, new RegExp('^intake/DK00001/' + person + '/' + docType + '/F\\d+_lg\\.webp$'));
    objects[f.r2_key] = { size: 1000, httpMetadata: { contentType: 'image/webp' } };
    objects[f.thumb_key] = { size: 100, httpMetadata: { contentType: 'image/webp' } };
    return ok(await call('public.intake.complete', { token: tk, fileId: ps.fileId, replaceFileId }));
  }
  assert.match(err(await call('public.intake.presign', { token: tk, person: 'p1', docType: 'XXX', mimeType: 'image/webp', size: 1 })), /Loại giấy tờ/);
  assert.match(err(await call('public.intake.presign', { token: tk, person: 'p1', docType: 'KHAISINH', mimeType: 'text/html', size: 1 })), /Chỉ nhận ảnh/);
  assert.match(err(await call('public.intake.presign', { token: tk, person: 'P 1', docType: 'KHAISINH', mimeType: 'image/webp', size: 1 })), /không hợp lệ/);
  const f1 = await upload('p1', 'CCCD-TRUOC');
  const f1b = await upload('p1', 'CCCD-TRUOC', f1.fileId);
  assert.equal(f1b.replaced, f1.fileId);
  // chưa đủ mặt sau → báo thiếu
  const people = [
    { key: 'p1', FullName: 'Phạm Văn D', DOB: '1990-01-02', IdNo: '079123456789', IdIssueDate: '2021-05-06', IdIssuePlace: 'Cục CS', PermanentAddress: 'HCM', Phone: '0912345678' },
    { key: 'p2', Relation: 'Con', FullName: 'Bé E', DOB: '2020-02-03', IdIssuePlace: 'Cục CS' }
  ];
  assert.match(err(await call('public.intake.submit', { token: tk, people })), /CCCD mặt sau/);
  await upload('p1', 'CCCD-SAU');
  assert.match(err(await call('public.intake.submit', { token: tk, people })), /giấy khai sinh .*người ở cùng thứ 1: Bé E/);
  const ks = await upload('p2', 'KHAISINH');
  const extra = await upload('p2', 'GIAYTO-KHAC');
  ok(await call('public.intake.removeFile', { token: tk, fileId: extra.fileId }));
  assert.equal(ok(await call('public.intake.get', { token: tk })).files.length, 3);
  const s = ok(await call('public.intake.submit', { token: tk, people }));
  assert.equal(s.people, 2);
  assert.equal(err(await call('public.intake.get', { token: tk })), 'Bạn đã gửi thông tin rồi. Link đã khoá, cảm ơn bạn!');
  assert.match(err(await call('public.intake.submit', { token: tk, people })), /đã gửi/);

  // quản lý không có quyền xem giấy tờ: thấy hồ sơ nhưng không thấy CCCD, không được duyệt
  const lq = ok(await call('intake.list', {}, ql));
  assert.equal(lq.list[0].Status, 'CHO_DUYET');
  assert.equal(lq.list[0].Token, '');
  assert.equal(lq.list[0].data.people[0].IdNo, undefined);
  assert.match(err(await call('intake.approve', { IntakeID: 'DK00001' }, ql)), /ID_DOC_VIEW/);

  // CCCD trùng khách T1 → gộp vào T1
  const ap = ok(await call('intake.approve', { IntakeID: 'DK00001', people: [{ key: 'p2', FullName: 'Bé Em' }] }, admin));
  assert.equal(ap.merged, 1);
  assert.equal(ap.people[0].TenantID, T1);
  assert.equal(ap.people[1].FullName, 'Bé Em');
  assert.equal(ap.people[1].Relation, 'Con');
  const moved = (await pg.query(`SELECT entity_type, entity_id, doc_type FROM files WHERE file_id = ANY($1) ORDER BY file_id`, [[f1b.fileId, ks.fileId]])).rows;
  assert.deepEqual(moved.map((x) => [x.entity_type, x.entity_id, x.doc_type]), [['TENANT', T1, 'CCCD-TRUOC'], ['TENANT', ap.people[1].TenantID, 'KHAISINH']]);
  assert.equal(ap.list[0].Status, 'DA_DUYET');
  assert.equal((await row('SELECT full_name FROM tenants WHERE tenant_id=$1', [T1])).full_name, 'Phạm Văn D');

  // link hết hạn: tự dọn ảnh khi mở danh sách
  const c2 = ok(await call('intake.create', { RoomID: 'A1-102', Hours: 24 }, ql));
  const ps = ok(await call('public.intake.presign', { token: c2.intake.Token, person: 'p1', docType: 'CCCD-TRUOC', mimeType: 'image/jpeg', size: 10 }));
  await pg.query(`UPDATE intake SET expires_at = now() - interval '1 hour' WHERE intake_id = $1`, [c2.intake.IntakeID]);
  assert.match(err(await call('public.intake.get', { token: c2.intake.Token })), /hết hạn/);
  const l2 = ok(await call('intake.list', {}, ql));
  assert.equal(l2.list.find((x) => x.IntakeID === c2.intake.IntakeID).Status, 'HET_HAN');
  assert.match((await row('SELECT doc_type FROM files WHERE file_id=$1', [ps.fileId])).doc_type, /^DEL:/);
  const c3 = ok(await call('intake.create', { RoomID: 'A1-102', Hours: 24 }, ql));
  ok(await call('intake.lock', { IntakeID: c3.intake.IntakeID }, ql));
  assert.match(err(await call('intake.lock', { IntakeID: c3.intake.IntakeID }, ql)), /đã đóng/);
  ok(await call('intake.reject', { IntakeID: c3.intake.IntakeID, Note: 'nhầm' }, ql));
});

test('đăng ký qua link: hồ sơ gửi mà quá 7 ngày không duyệt thì đêm tự từ chối; ảnh link từ chối / hết hạn bị xoá hẳn khỏi R2 ngay đêm đó', async () => {
  const c = ok(await call('intake.create', { RoomID: 'A1-102', Hours: 24 }, ql));
  const ps = ok(await call('public.intake.presign', { token: c.intake.Token, person: 'p1', docType: 'CCCD-TRUOC', mimeType: 'image/webp', size: 1000, thumbMimeType: 'image/webp' }));
  const f = await row('SELECT r2_key, thumb_key FROM files WHERE file_id=$1', [ps.fileId]);
  objects[f.r2_key] = { size: 1000 }; objects[f.thumb_key] = { size: 100 };
  ok(await call('public.intake.complete', { token: c.intake.Token, fileId: ps.fileId }));
  // khách đã bấm Gửi 8 ngày trước, chủ trọ chưa duyệt
  await pg.query(`UPDATE intake SET status = 'CHO_DUYET', submitted_at = now() - interval '8 days' WHERE intake_id = $1`, [c.intake.IntakeID]);
  // hồ sơ chờ mới 2 ngày: giữ nguyên
  const c2 = ok(await call('intake.create', { RoomID: 'A1-102', Hours: 24 }, ql));
  await pg.query(`UPDATE intake SET status = 'CHO_DUYET', submitted_at = now() - interval '2 days' WHERE intake_id = $1`, [c2.intake.IntakeID]);
  // link đã từ chối từ trước (ảnh đang trong thùng rác) cũng phải xoá hẳn
  const before = (await pg.query(`SELECT r2_key FROM files WHERE entity_type = 'INTAKE' AND doc_type LIKE 'DEL:%' AND r2_key IS NOT NULL`)).rows.map((x) => x.r2_key);

  const waits = [];
  await worker.scheduled({}, env, { waitUntil: (p) => waits.push(p) });
  await Promise.all(waits);

  const st = async (id) => (await row('SELECT status, note FROM intake WHERE intake_id=$1', [id]));
  assert.equal((await st(c.intake.IntakeID)).status, 'TU_CHOI');
  assert.match((await st(c.intake.IntakeID)).note, /quá 7 ngày/);
  assert.equal((await st(c2.intake.IntakeID)).status, 'CHO_DUYET');
  const g = await row('SELECT doc_type, r2_key FROM files WHERE file_id=$1', [ps.fileId]);
  assert.deepEqual([g.doc_type, g.r2_key], ['DEL:CCCD-TRUOC', null]);
  assert.ok(!objects[f.r2_key] && !objects[f.thumb_key], 'ảnh CCCD đã xoá khỏi R2');
  for (const k of before) assert.ok(!objects[k], k + ' phải bị xoá');
  assert.equal((await row(`SELECT count(*)::int n FROM files WHERE entity_type = 'INTAKE' AND doc_type LIKE 'DEL:%' AND r2_key IS NOT NULL`)).n, 0);

  // cấu hình: 0 = không tự từ chối; 1 ngày → hồ sơ 2 ngày bị từ chối
  assert.match(err(await call('settings.save', { INTAKE_PENDING_DAYS: '-2' }, admin)), /0 \(không tự từ chối\)/);
  ok(await call('settings.save', { INTAKE_PENDING_DAYS: '0' }, admin));
  await worker.scheduled({}, env, { waitUntil: (p) => waits.push(p) }); await Promise.all(waits);
  assert.equal((await st(c2.intake.IntakeID)).status, 'CHO_DUYET');
  ok(await call('settings.save', { INTAKE_PENDING_DAYS: '1' }, admin));
  await worker.scheduled({}, env, { waitUntil: (p) => waits.push(p) }); await Promise.all(waits);
  assert.match((await st(c2.intake.IntakeID)).note, /quá 1 ngày/);
});
