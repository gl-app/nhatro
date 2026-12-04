import { test, before } from 'node:test';
import { APP_VERSION } from '../worker/src/version.js';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql } from '../db/gen-sql.js';
import { splitDdl } from '../migrate/sheets-to-neon.js';
import worker, { handleApi } from '../worker/src/index.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';

let pg, env, objects;

/** R2 giả: lưu {size, contentType} theo khoá. */
const fakeR2 = () => ({
  async head(k) { return objects[k] ? { size: objects[k].size, httpMetadata: { contentType: objects[k].type } } : null; },
  async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); }
});

async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message, code: e.code }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  objects = {};
  env = {
    SQL: (text, params) => pg.query(text, params).then((r) => r.rows),
    JWT_SECRET: 'x'.repeat(40), R2_ACCOUNT_ID: 'acc123', R2_ACCESS_KEY_ID: 'AKID', R2_SECRET_ACCESS_KEY: 'secret', R2_BUCKET: 'nhatro-files',
    FILES: fakeR2(), ALLOWED_ORIGINS: 'https://hanibin.pages.dev'
  };
  const users = [['admin', 'ADMIN', '*', true], ['ql_a', 'MANAGER', 'A', true], ['xem', 'VIEWER', '*', true], ['nghi', 'MANAGER', '*', false]];
  for (const [u, role, scope, active] of users) {
    await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,$7)',
      [u, await legacyHash('salt-' + u, 'matkhau'), 'salt-' + u, 'Tên ' + u, role, scope, active]);
  }
  const perms = [['ROOM_VIEW', 1, 1, 1, 1], ['ROOM_EDIT', 1, 1, 0, 0], ['TENANT_VIEW', 1, 1, 1, 0], ['TENANT_EDIT', 1, 1, 0, 0],
    ['ID_DOC_VIEW', 1, 1, 0, 0], ['CONFIG_EDIT', 1, 0, 0, 0], ['RESIDENCE_EDIT', 1, 1, 0, 0]];
  for (const [p, a, m, c, v] of perms) await pg.query('INSERT INTO permissions (permission, admin, manager, accountant, viewer) VALUES ($1,$2,$3,$4,$5)', [p, !!a, !!m, !!c, !!v]);
  await pg.exec(`INSERT INTO rooms (room_id, block_id, room_no, active) VALUES ('A101','A','101',true), ('B201','B','201',true);
    INSERT INTO tenants (tenant_id, full_name, id_no) VALUES ('T00001','Nguyễn Văn A','079095000001'), ('T00002','Trần B','079095000002');
    INSERT INTO contracts (contract_id, room_id, block_id, main_tenant_id, status) VALUES ('HD00001','A101','A','T00001','DANG_THUE'), ('HD00002','B201','B','T00002','DANG_THUE');
    INSERT INTO contract_members (contract_id, tenant_id) VALUES ('HD00001','T00001'), ('HD00002','T00002');`);
  clearPermCache();
});

const tokens = {};
async function tok(u) { if (!tokens[u]) tokens[u] = ok(await call('auth.login', { username: u, password: 'matkhau' })).token; return tokens[u]; }

test('đăng nhập bằng mật khẩu cũ của Apps Script, rồi được băm lại PBKDF2', async () => {
  const d = ok(await call('auth.login', { username: 'Admin ', password: 'matkhau' }));
  assert.equal(d.user.role, 'ADMIN');
  const row = (await pg.query("SELECT password_hash, salt, last_login FROM users WHERE username='admin'")).rows[0];
  assert.match(row.password_hash, /^pbkdf2\$100000\$/);
  assert.equal(row.salt, '');
  assert.ok(row.last_login);
  ok(await call('auth.login', { username: 'admin', password: 'matkhau' }));       // lần 2: kiểm bằng PBKDF2
  assert.equal((await call('auth.login', { username: 'admin', password: 'sai' })).ok, false);
});

test('sai 5 lần thì khoá 15 phút; tài khoản ngừng dùng không đăng nhập được', async () => {
  for (let i = 0; i < 5; i++) await call('auth.login', { username: 'xem', password: 'sai' });
  const r = await call('auth.login', { username: 'xem', password: 'matkhau' });
  assert.match(r.error, /15 phút/);
  await pg.query("DELETE FROM login_fails WHERE username='xem'");
  assert.equal((await call('auth.login', { username: 'nghi', password: 'matkhau' })).ok, false);
});

test('phiên: thiếu/sai token → AUTH; đăng xuất thì token hết dùng được; khoá tài khoản có hiệu lực ngay', async () => {
  assert.equal((await call('auth.me', {}, 'abc')).code, 'AUTH');
  const t = ok(await call('auth.login', { username: 'ql_a', password: 'matkhau' })).token;
  const me = ok(await call('auth.me', {}, t));
  assert.equal(me.scope, 'A');
  assert.ok(me.perms.ID_DOC_VIEW);
  const forged = t.slice(0, -3) + (t.slice(-3) === 'aaa' ? 'bbb' : 'aaa');
  assert.equal((await call('auth.me', {}, forged)).code, 'AUTH');
  ok(await call('auth.logout', {}, t));
  assert.equal((await call('auth.me', {}, t)).code, 'AUTH');
  const t2 = ok(await call('auth.login', { username: 'ql_a', password: 'matkhau' })).token;
  await pg.query("UPDATE users SET active=false WHERE username='ql_a'");
  assert.equal((await call('auth.me', {}, t2)).code, 'AUTH');
  await pg.query("UPDATE users SET active=true WHERE username='ql_a'");
});

test('tải ảnh CCCD: khoá R2 chỉ có mã, URL ký sẵn, xác nhận, xem có ghi nhật ký', async () => {
  const t = await tok('admin');
  const p = ok(await call('files.presign', { entityType: 'TENANT', entityId: 'T00001', docType: 'CCCD-TRUOC', mimeType: 'image/webp', size: 200000, width: 1600, height: 1000 }, t));
  assert.equal(p.fileId, 'F000001');
  const u = new URL(p.uploadUrl);
  assert.equal(u.host, 'acc123.r2.cloudflarestorage.com');
  assert.equal(u.pathname, '/nhatro-files/tenants/T00001/id/CCCD-TRUOC/F000001_lg.webp');
  assert.ok(u.searchParams.get('X-Amz-Signature'));
  assert.equal(u.searchParams.get('X-Amz-Expires'), '300');
  assert.equal(u.searchParams.get('X-Amz-SignedHeaders'), 'content-type;host', 'loại file bị ký cố định');
  assert.ok(!/Nguyen|079095/.test(p.uploadUrl));
  // trước khi file lên R2 thì chưa xác nhận được
  assert.match((await call('files.complete', { fileId: p.fileId }, t)).error, /chưa lên tới/);
  objects['tenants/T00001/id/CCCD-TRUOC/F000001_lg.webp'] = { size: 200000, type: 'image/webp' };
  objects['tenants/T00001/id/CCCD-TRUOC/F000001_sm.webp'] = { size: 20000, type: 'image/webp' };
  const c = ok(await call('files.complete', { fileId: p.fileId }, t));
  assert.equal(c.file.Status, 'READY');
  const list = ok(await call('files.list', { entityType: 'TENANT', entityId: 'T00001' }, t));
  assert.equal(list.length, 1);
  assert.match(list[0].thumbUrl, /F000001_sm\.webp\?/);
  const full = ok(await call('files.url', { fileId: 'F000001' }, t));
  assert.match(full.url, /F000001_lg\.webp\?/);
  const logs = (await pg.query("SELECT action FROM audit_log WHERE entity='TENANT' ORDER BY id")).rows.map((r) => r.action);
  assert.deepEqual(logs, ['VIEW_ID_DOCS', 'VIEW_ID_DOC']);
});

test('quyền: VIEWER không xem được CCCD, quản lý dãy A không xem được khách dãy B', async () => {
  assert.match((await call('files.list', { entityType: 'TENANT', entityId: 'T00001' }, await tok('xem'))).error, /ID_DOC_VIEW/);
  assert.match((await call('files.list', { entityType: 'TENANT', entityId: 'T00002' }, await tok('ql_a'))).error, /dãy bạn không quản lý/);
  assert.match((await call('files.presign', { entityType: 'ROOM', entityId: 'B201', mimeType: 'image/webp', size: 1000 }, await tok('ql_a'))).error, /dãy B/);
  assert.equal((await call('files.list', { entityType: 'TENANT', entityId: 'T00001' }, await tok('ql_a'))).ok, true);
});

test('chặn file sai loại, quá lớn, hoặc nội dung lên R2 khác loại đã khai', async () => {
  const t = await tok('admin');
  assert.match((await call('files.presign', { entityType: 'TENANT', entityId: 'T00001', docType: 'CCCD-SAU', mimeType: 'text/html', size: 10 }, t)).error, /Chỉ nhận/);
  assert.match((await call('files.presign', { entityType: 'TENANT', entityId: 'T00001', docType: 'CCCD-SAU', mimeType: 'image/webp', size: 6e6 }, t)).error, /quá lớn/);
  assert.match((await call('files.presign', { entityType: 'TENANT', entityId: 'T00001', docType: 'PHONG', mimeType: 'image/webp', size: 10 }, t)).error, /không hợp lệ/);
  const p = ok(await call('files.presign', { entityType: 'CONTRACT', entityId: 'HD00001', docType: 'HOPDONG-KY', mimeType: 'application/pdf', size: 50000 }, t));
  const key = new URL(p.uploadUrl).pathname.replace('/nhatro-files/', '');
  assert.match(key, /^contracts\/HD00001\/HOPDONG-KY\/F\d+\.pdf$/);
  assert.equal(p.thumbUploadUrl, null);
  objects[key] = { size: 50000, type: 'text/html' };
  assert.match((await call('files.complete', { fileId: p.fileId }, t)).error, /không hợp lệ/);
  assert.equal(objects[key], undefined);
});

test('ảnh phòng: ảnh đầu tiên thành ảnh bìa, thay ảnh bìa thì bìa chuyển sang ảnh mới', async () => {
  const t = await tok('admin');
  const up = async (extra) => {
    const p = ok(await call('files.presign', Object.assign({ entityType: 'ROOM', entityId: 'A101', mimeType: 'image/webp', size: 1000 }, extra), t));
    objects[new URL(p.uploadUrl).pathname.replace('/nhatro-files/', '')] = { size: 1000, type: 'image/webp' };
    return ok(await call('files.complete', Object.assign({ fileId: p.fileId }, extra), t));
  };
  const a = await up({});
  assert.equal(a.cover, true);
  assert.equal(a.thumbUrl, null);                      // không gửi ảnh nhỏ → bỏ ThumbKey
  assert.match(a.file.R2Key, /^rooms\/A\/A101\/photos\//);
  const b = await up({ replaceFileId: a.file.FileID });
  assert.equal(b.replaced, a.file.FileID);
  const room = (await pg.query("SELECT cover_file_id FROM rooms WHERE room_id='A101'")).rows[0];
  assert.equal(room.cover_file_id, b.file.FileID);
  const list = ok(await call('files.list', { entityType: 'ROOM', entityId: 'A101' }, t));
  assert.deepEqual(list.map((f) => f.FileID), [b.file.FileID]);
});

test('đổi loại giấy tờ tải nhầm: CCCD mặt trước → Giấy khai sinh, chỉ trong cùng nhóm', async () => {
  const t = await tok('admin');
  const r = ok(await call('files.setDocType', { fileId: 'F000001', docType: 'KHAISINH' }, t));
  assert.equal(r.DocType, 'KHAISINH');
  const l = ok(await call('files.list', { entityType: 'TENANT', entityId: 'T00001' }, t));
  assert.equal(l.find((f) => f.FileID === 'F000001').DocType, 'KHAISINH');
  assert.match((await call('files.setDocType', { fileId: 'F000001', docType: 'LOGO' }, t)).error, /Không đổi được/);
  ok(await call('files.setDocType', { fileId: 'F000001', docType: 'CCCD-TRUOC' }, t));
});

test('cron dọn file tải dở quá 24 giờ và file đã xoá quá 30 ngày', async () => {
  const t = await tok('admin');
  const p = ok(await call('files.presign', { entityType: 'TENANT', entityId: 'T00002', docType: 'KHAISINH', mimeType: 'image/webp', size: 1000 }, t));
  await pg.query("UPDATE files SET updated_at = now() - interval '2 days' WHERE file_id=$1", [p.fileId]);
  ok(await call('files.delete', { fileId: 'F000001' }, t));
  await pg.query("UPDATE files SET updated_at = now() - interval '31 days' WHERE file_id='F000001'");
  let ran;
  await worker.scheduled({}, env, { waitUntil: (pr) => { ran = pr; } });
  assert.deepEqual(await ran, { stale: 1, purged: 1 });
  assert.equal(objects['tenants/T00001/id/CCCD-TRUOC/F000001_lg.webp'], undefined);
  assert.equal((await pg.query('SELECT count(*)::int n FROM files WHERE file_id=$1', [p.fileId])).rows[0].n, 0);
});

test('HTTP: CORS chỉ cho domain của app, /health không lộ bí mật', async () => {
  const pre = await worker.fetch(new Request('https://api.test/api', { method: 'OPTIONS', headers: { Origin: 'https://hanibin.pages.dev' } }), env);
  assert.equal(pre.headers.get('Access-Control-Allow-Origin'), 'https://hanibin.pages.dev');
  const evil = await worker.fetch(new Request('https://api.test/api', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), env);
  assert.equal(evil.headers.get('Access-Control-Allow-Origin'), null);
  const res = await worker.fetch(new Request('https://api.test/api', { method: 'POST', body: JSON.stringify({ action: 'auth.login', payload: { username: 'admin', password: 'matkhau' } }) }), env);
  const body = await res.json();
  assert.equal(body.ok, true);
  const h = await (await worker.fetch(new Request('https://api.test/health'), env)).json();
  assert.deepEqual(h, { version: APP_VERSION, missingSecrets: ['DATABASE_URL'], database: true, bucket: true, importEnabled: false });
  assert.ok(!JSON.stringify(h).includes('secret'));
});
