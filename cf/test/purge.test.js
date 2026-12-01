/**
 * Tự xoá giấy tờ tuỳ thân: cấu hình số tháng + ngày chạy, xem trước, việc chạy đêm chỉ xoá đúng ngày và đúng khách đã rời đi.
 */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql, splitDdl } from '../shared/sql.js';
import worker, { handleApi } from '../worker/src/index.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';
import { purgeIdDocs, addMonths, nextRunDate } from '../worker/src/purge.js';
import { getConfig } from '../worker/src/config.js';

let pg, env, admin;
const objects = {};
const q = (t, p) => pg.query(t, p || []).then((r) => r.rows);
async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };
const err = (r) => { assert.equal(r.ok, false, 'phải báo lỗi'); return r.error; };

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = {
    SQL: q, JWT_SECRET: 'p'.repeat(40), R2_ACCOUNT_ID: 'acc', R2_ACCESS_KEY_ID: 'AK', R2_SECRET_ACCESS_KEY: 'SK',
    FILES: { async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); }, async head(k) { return objects[k] || null; } }
  };
  await q('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
    ['admin', await legacyHash('s', 'mk123456'), 's', 'A', 'ADMIN', '*']);
  for (const p of ['CONFIG_EDIT', 'TENANT_VIEW']) await q('INSERT INTO permissions (permission, admin) VALUES ($1, true)', [p]);
  await pg.exec(`
    INSERT INTO tenants (tenant_id, full_name) VALUES ('T1', 'Đã đi lâu'), ('T2', 'Đang ở'), ('T3', 'Ở cùng đã rời'), ('T4', 'Mới đi');
    INSERT INTO contracts (contract_id, room_id, block_id, main_tenant_id, start_date, end_date, move_out_date, status) VALUES
      ('HD1', 'R1', 'A', 'T1', '2024-01-01', '2025-01-01', '2025-01-10', 'DA_TRA'),
      ('HD2', 'R2', 'A', 'T2', '2025-02-01', '2026-02-01', NULL, 'DANG_THUE'),
      ('HD3', 'R3', 'A', 'T4', '2025-06-01', '2026-06-01', '2026-10-05', 'DA_TRA');
    INSERT INTO contract_members (contract_id, tenant_id, relation, join_date, leave_date) VALUES
      ('HD1', 'T1', '', '2024-01-01', NULL), ('HD2', 'T2', '', '2025-02-01', NULL), ('HD2', 'T3', 'Bạn', '2025-02-01', '2025-03-15'), ('HD3', 'T4', '', '2025-06-01', NULL);`);
  const files = [['F1', 'TENANT', 'T1', 'CCCD-TRUOC'], ['F2', 'TENANT', 'T1', 'CCCD-SAU'], ['F3', 'TENANT', 'T2', 'CCCD-TRUOC'],
    ['F4', 'TENANT', 'T3', 'KHAISINH'], ['F5', 'TENANT', 'T4', 'CCCD-TRUOC'], ['F6', 'CONTRACT', 'HD1', 'NHANPHONG'], ['F7', 'ROOM', 'R1', 'PHONG']];
  for (const [id, et, eid, dt] of files) {
    objects['k/' + id] = { body: 1 }; objects['k/' + id + '_sm'] = { body: 1 };
    await q(`INSERT INTO files (file_id, entity_type, entity_id, doc_type, mime_type, r2_key, thumb_key, status) VALUES ($1,$2,$3,$4,'image/webp',$5,$6,'READY')`,
      [id, et, eid, dt, 'k/' + id, 'k/' + id + '_sm']);
  }
  clearPermCache();
  admin = ok(await call('auth.login', { username: 'admin', password: 'mk123456' })).token;
});

test('cộng tháng, ngày chạy kế tiếp', () => {
  assert.equal(addMonths('2025-01-31', 1), '2025-02-28');
  assert.equal(addMonths('2025-03-15', 12), '2026-03-15');
  assert.equal(nextRunDate('2026-12-01', 1), '2026-12-01');
  assert.equal(nextRunDate('2026-12-02', 1), '2027-01-01');
  assert.equal(nextRunDate('2026-12-02', 15), '2026-12-15');
});

test('lưu cấu hình: kiểm số tháng và ngày chạy; mặc định không tự xoá', async () => {
  const s0 = (await getConfig(q)).settings;
  assert.deepEqual(await purgeIdDocs(q, env, s0, '2026-12-01'), { ran: false });
  assert.match(err(await call('settings.save', { ID_DOC_PURGE_DAY: '31' }, admin)), /1 đến 28/);
  assert.match(err(await call('settings.save', { ID_DOC_RETENTION_MONTHS: '-1' }, admin)), /0 \(không tự xoá\)/);
  const st = ok(await call('settings.save', { ID_DOC_RETENTION_MONTHS: '12', ID_DOC_PURGE_DAY: '5' }, admin));
  assert.deepEqual([st.ID_DOC_RETENTION_MONTHS, st.ID_DOC_PURGE_DAY], ['12', '5']);
});

test('xem trước theo số tháng đang chọn', async () => {
  const p = ok(await call('idDocs.preview', { months: '12', day: '5' }, admin));
  assert.equal(p.months, 12);
  assert.match(p.nextRun, /^\d{4}-\d{2}-05$/);
  // T1 rời 10/01/2025, T3 rời 15/03/2025 → quá 12 tháng; T2 đang ở; T4 mới đi 05/10/2026
  assert.deepEqual(p.tenants.map((t) => [t.TenantID, t.leftDate, t.files]), [['T1', '10/01/2025', 2], ['T3', '15/03/2025', 1]]);
  assert.equal(p.files, 3);
  assert.equal(ok(await call('idDocs.preview', { months: '0' }, admin)).tenants.length, 0);
  assert.deepEqual(ok(await call('idDocs.preview', { months: '1', day: '5' }, admin)).tenants.map((t) => t.TenantID), ['T1', 'T3', 'T4']);
});

test('việc chạy đêm: chỉ xoá đúng ngày cấu hình, chỉ giấy tờ tuỳ thân của khách đã rời đi', async () => {
  const st = (await getConfig(q)).settings;
  assert.deepEqual(await purgeIdDocs(q, env, st, '2026-12-04'), { ran: false });
  assert.deepEqual(await purgeIdDocs(q, env, st, '2026-12-05'), { ran: true, tenants: 2, files: 3 });
  for (const id of ['F1', 'F2', 'F4']) { assert.ok(!objects['k/' + id] && !objects['k/' + id + '_sm'], id + ' phải bị xoá'); }
  for (const id of ['F3', 'F5', 'F6', 'F7']) assert.ok(objects['k/' + id], id + ' phải còn');
  const f1 = (await q(`SELECT doc_type, r2_key, status FROM files WHERE file_id = 'F1'`))[0];
  assert.deepEqual([f1.doc_type, f1.r2_key, f1.status], ['DEL:CCCD-TRUOC', null, 'PURGED']);
  assert.equal((await q(`SELECT count(*)::int n FROM audit_log WHERE action = 'PURGE'`))[0].n, 2);
  assert.deepEqual(await purgeIdDocs(q, env, st, '2027-01-05'), { ran: true, tenants: 0, files: 0 });
});

test('cron 2 giờ sáng gọi được cả dọn file lẫn tự xoá', async () => {
  const waits = [];
  await worker.scheduled({}, env, { waitUntil: (p) => waits.push(p) });
  await Promise.all(waits);
});
