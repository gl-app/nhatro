/**
 * Giao diện app mới (cf/web/index.html) chạy trên Chromium, gọi Worker thật (PGlite) và R2 giả:
 * đăng nhập bằng mật khẩu cũ → tạo dãy, phòng qua giao diện → tải ảnh phòng (nén WebP, PUT thẳng lên R2) → ảnh bìa.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { PGlite } from '@electric-sql/pglite';
import { schemaSql, splitDdl } from '../shared/sql.js';
import worker, { handleApi } from '../worker/src/index.js';
import { APP_VERSION } from '../worker/src/version.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';

let chromium = null;
try { chromium = createRequire(import.meta.url)('playwright').chromium; } catch (e) { /* không có Playwright */ }
const NM = new URL('../../node_modules/', import.meta.url).pathname;
let hasBootstrap = false;
try { readFileSync(NM + 'bootstrap/dist/css/bootstrap.min.css'); hasBootstrap = true; } catch (e) { /* chưa cài */ }
const SKIP = !chromium ? 'không có Playwright' : !hasBootstrap ? 'chạy npm i ở thư mục gốc để có bootstrap' : false;

let pg, env;
const objects = {};
const SHOTS = new URL('./shots/', import.meta.url).pathname;

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = {
    SQL: (t, p) => pg.query(t, p).then((r) => r.rows), JWT_SECRET: 'z'.repeat(40),
    R2_ACCOUNT_ID: 'acc', R2_ACCESS_KEY_ID: 'AK', R2_SECRET_ACCESS_KEY: 'SK', R2_BUCKET: 'nhatro-files', ALLOWED_ORIGINS: 'http://app.test',
    FILES: {
      async head(k) { return objects[k] ? { size: objects[k].body.length, httpMetadata: { contentType: objects[k].type } } : null; },
      async get(k) { const o = objects[k]; return o ? { httpMetadata: { contentType: o.type }, arrayBuffer: async () => new Uint8Array(o.body).buffer } : null; },
      async put(k, bytes, o) { objects[k] = { body: Buffer.from(bytes), type: ((o || {}).httpMetadata || {}).contentType }; },
      async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); }
    }
  };
  await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
    ['admin', await legacyHash('muoi', 'matkhau-cu'), 'muoi', 'Chủ nhà', 'ADMIN', '*']);
  const perms = ['CONFIG_EDIT', 'USER_EDIT', 'ROOM_VIEW', 'ROOM_EDIT', 'TENANT_VIEW', 'TENANT_EDIT', 'ID_DOC_VIEW', 'REPORT_VIEW', 'INVOICE_EDIT', 'METER_EDIT'];
  for (const p of perms) await pg.query('INSERT INTO permissions (permission, label, admin) VALUES ($1, $1, true)', [p]);
  await pg.exec(`INSERT INTO settings (key, value) VALUES ('APP_NAME', 'Nhà trọ Hani');
    INSERT INTO lists (list_name, value, label, "order") VALUES ('RoomStatus','TRONG','Trống',1), ('RoomStatus','DANG_THUE','Đang thuê',3),
      ('CalcType','METER_ELEC','Điện theo chỉ số (kWh)',1), ('CalcType','PER_ROOM','Cố định theo phòng',4),
      ('PayCycle','DAU_THANG','Đầu tháng (trả trước)',1), ('PayCycle','CUOI_THANG','Cuối tháng (trả sau)',2), ('PayCycle','TUY_CHINH','Tuỳ chỉnh ngày',3);`);
  clearPermCache();
  mkdirSync(SHOTS, { recursive: true });
});

async function mockRoutes(page) {
  const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
  const cfg = readFileSync(new URL('../web/config.js', import.meta.url), 'utf8').replace(/https:\/\/nhatro-api[^']+/, 'https://api.test/api');
  await page.route(/^http:\/\/app\.test\/(\?.*)?$/, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
  await page.route(/http:\/\/app\.test\/config\.js/, (r) => r.fulfill({ contentType: 'application/javascript', body: cfg }));
  await page.route('https://api.test/api', async (r) => {
    const req = r.request();
    const res = await worker.fetch(new Request('https://api.test/api', { method: req.method(), headers: { Origin: 'http://app.test' }, body: req.postData() }), env);
    const body = await res.text();
    r.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body });
  });
  // R2 giả: nhận PUT có chữ ký, trả GET
  await page.route(/acc\.r2\.cloudflarestorage\.com/, async (r) => {
    const req = r.request();
    const u = new URL(req.url());
    const key = decodeURIComponent(u.pathname.replace('/nhatro-files/', ''));
    const cors = { 'Access-Control-Allow-Origin': 'http://app.test', 'Access-Control-Allow-Methods': 'PUT, GET', 'Access-Control-Allow-Headers': 'Content-Type' };
    if (req.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    if (!u.searchParams.get('X-Amz-Signature')) return r.fulfill({ status: 403, headers: cors });
    if (req.method() === 'PUT') {
      const signed = u.searchParams.get('X-Amz-SignedHeaders') || '';
      if (!signed.includes('content-type')) return r.fulfill({ status: 403, headers: cors });
      objects[key] = { body: req.postDataBuffer(), type: req.headers()['content-type'] };
      return r.fulfill({ status: 200, headers: cors });
    }
    const o = objects[key];
    return o ? r.fulfill({ status: 200, headers: Object.assign({ 'Content-Type': o.type }, cors), body: o.body }) : r.fulfill({ status: 404, headers: cors });
  });
  await page.route(/cdnjs\.cloudflare\.com/, (route) => {
    const u = route.request().url();
    let f = null;
    if (u.includes('bootstrap.min.css') && !u.includes('icons')) f = NM + 'bootstrap/dist/css/bootstrap.min.css';
    else if (u.includes('bootstrap.bundle.min.js')) f = NM + 'bootstrap/dist/js/bootstrap.bundle.min.js';
    else if (u.includes('bootstrap-icons.min.css')) f = NM + 'bootstrap-icons/font/bootstrap-icons.min.css';
    else if (/fonts\/bootstrap-icons\.woff2/.test(u)) f = NM + 'bootstrap-icons/font/fonts/bootstrap-icons.woff2';
    else if (u.includes('html2canvas.min.js')) f = NM + 'html2canvas/dist/html2canvas.min.js';
    else if (u.includes('jspdf.umd.min.js')) f = NM + 'jspdf/dist/jspdf.umd.min.js';
    else if (u.includes('jszip.min.js')) f = NM + 'jszip/dist/jszip.min.js';
    if (f) return route.fulfill({ path: f });
    return route.abort();
  });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.route(/cdn\.jsdelivr\.net\/npm\/docx-preview@0\.3\.5\/dist\/docx-preview\.min\.js/, (r) => r.fulfill({ path: NM + 'docx-preview/dist/docx-preview.min.js' }));

}

test('giao diện app mới: đăng nhập, tạo dãy + phòng, tải ảnh phòng lên R2', { skip: SKIP, timeout: 120000 }, async () => {
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (q) => /fonts\.googleapis/.test(q.url()) || errors.push('requestfailed ' + q.url().slice(0, 80) + ' ' + (q.failure() || {}).errorText));
    page.on('response', (r) => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 80)); });
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await mockRoutes(page);

    await page.goto('http://app.test/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#lg-user');
    assert.match(await page.textContent('#login-ver'), new RegExp(APP_VERSION.replace(/\./g, '\\.')));
    await page.screenshot({ path: SHOTS + 'web-login.png' });
    await page.fill('#lg-user', 'admin'); await page.fill('#lg-pass', 'matkhau-cu'); await page.click('#lg-btn');
    await page.waitForSelector('#app-view:not(.d-none)');
    assert.equal((await page.textContent('#app-ver')).trim(), 'Phiên bản ' + APP_VERSION);

    // tạo dãy
    await page.evaluate(() => { location.hash = '#config'; });
    await page.click('[data-cfg="blocks"]');
    await page.click('#blk-add');
    await page.fill('#f-BlockID', 'HANI'); await page.fill('#f-BlockName', "Hani's house");
    await page.fill('#f-Address', '12 Nguyễn Trãi'); await page.fill('#f-Contact1Name', 'Chị Hà'); await page.fill('#f-Contact1Phone', '0901234567');
    await page.click('#modal-foot .btn-primary');
    await page.waitForSelector('#cfg-pane tr[data-id="HANI"]');
    await page.waitForTimeout(400);
    // tạo phòng
    await page.evaluate(() => { location.hash = '#rooms'; });
    await page.click('#btn-add-room');
    await page.fill('#f-RoomNo', '101'); await page.fill('#f-Floor', '1'); await page.fill('#f-BaseRent', '3.000.000'); await page.fill('#f-AreaM2', '20');
    await page.click('#modal-foot .btn-primary');
    await page.waitForSelector('.room-card[data-id="HANI-101"]');
    await page.waitForTimeout(400);
    const room = (await pg.query("SELECT base_rent, status FROM rooms WHERE room_id='HANI-101'")).rows[0];
    assert.equal(Number(room.base_rent), 3000000);
    assert.equal(room.status, 'TRONG');

    // ảnh phòng: tạo ảnh 2000x1200 trong trình duyệt rồi chọn file
    const png = Buffer.from(await page.evaluate(() => {
      const c = document.createElement('canvas'); c.width = 2000; c.height = 1200;
      const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 2000, 1200);
      g.addColorStop(0, '#0f4c5c'); g.addColorStop(1, '#f9c74f'); x.fillStyle = g; x.fillRect(0, 0, 2000, 1200);
      return c.toDataURL('image/png').split(',')[1];
    }), 'base64');
    await page.click('.room-card[data-id="HANI-101"]');
    await page.click('[data-tab="photos"]');
    await page.waitForSelector('#room-file', { state: 'attached' });
    await page.setInputFiles('#room-file', { name: 'phong.png', mimeType: 'image/png', buffer: png });
    await page.waitForSelector('#room-photos .photo img', { timeout: 20000 });
    await page.waitForSelector('#room-photos .badge-cover');
    await page.screenshot({ path: SHOTS + 'web-room-photo.png' });

    const f = (await pg.query("SELECT * FROM files WHERE entity_id='HANI-101'")).rows[0];
    assert.equal(f.status, 'READY');
    assert.equal(f.mime_type, 'image/webp');
    assert.match(f.r2_key, /^rooms\/HANI\/HANI-101\/photos\/F000001_lg\.webp$/);
    assert.equal(objects[f.r2_key].type, 'image/webp');
    assert.ok(objects[f.thumb_key], 'có ảnh nhỏ');
    assert.ok(objects[f.r2_key].body.length < 300 * 1024, 'ảnh đã nén');
    assert.equal(f.width, 1600, 'thu về cạnh dài 1600px');
    assert.equal((await pg.query("SELECT cover_file_id FROM rooms WHERE room_id='HANI-101'")).rows[0].cover_file_id, 'F000001');
    assert.match(await page.getAttribute('#room-photos .photo img', 'src'), /_sm\.webp\?.*X-Amz-Signature/);

    // báo cáo năm → PDF tạo ngay trên trình duyệt
    await page.keyboard.press('Escape');
    await page.evaluate(() => { location.hash = '#reports'; });
    await page.waitForSelector('#rp-pdf');
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.click('#rp-pdf')]);
    assert.match(dl.suggestedFilename(), /^BaoCao_\d{4}.*\.pdf$/);
    const pdf = readFileSync(await dl.path());
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.ok(pdf.length > 5000, 'PDF có nội dung');

    // bảng báo cáo trên điện thoại: cuộn trong khung, tiêu đề + cột Tháng cố định, tháng ghi gọn
    await page.setViewportSize({ width: 390, height: 800 });
    await page.waitForSelector('.rp-scroll');
    const rp = await page.evaluate(() => {
      const w = document.querySelector('.rp-scroll'), th = w.querySelector('thead th'), td = w.querySelector('tbody td');
      w.scrollTop = 200; w.scrollLeft = 200;
      const wr = w.getBoundingClientRect(), hr = th.getBoundingClientRect();
      return { pos: getComputedStyle(th).position, first: td.textContent, headTop: Math.round(hr.top - wr.top), wrap: getComputedStyle(td).whiteSpace,
        scrollX: w.scrollWidth > w.clientWidth, colLeft: Math.round(w.querySelector('tbody td').getBoundingClientRect().left - wr.left) };
    });
    assert.equal(rp.pos, 'sticky');
    assert.match(rp.first, /^\d{2}\/\d{4}$/);
    assert.equal(rp.wrap, 'nowrap');
    assert.ok(rp.scrollX, 'bảng rộng hơn màn hình → cuộn ngang');
    assert.ok(Math.abs(rp.headTop) <= 1, 'tiêu đề vẫn ở trên cùng khi cuộn: ' + rp.headTop);
    assert.ok(Math.abs(rp.colLeft) <= 1, 'cột Tháng vẫn ở bên trái khi cuộn ngang: ' + rp.colLeft);
    await page.evaluate(() => { const w = document.querySelector('.rp-scroll'); w.scrollTop = 120; w.scrollLeft = 150; const r = w.closest('.card').getBoundingClientRect(); window.scrollBy(0, r.top - 70); });
    await page.waitForTimeout(300);
    await page.screenshot({ path: SHOTS + 'web-bao-cao-mobile.png' });
  } catch (e) {
    const pages = browser.contexts().flatMap((c) => c.pages());
    if (pages[0]) await pages[0].screenshot({ path: SHOTS + 'web-fail.png' });
    const fr = (await pg.query('SELECT file_id, status, r2_key, thumb_key, mime_type FROM files')).rows;
    throw new Error(e.message + ' | lỗi trang: ' + errors.join(' ; ') + ' | files: ' + JSON.stringify(fr) + ' | r2: ' + Object.keys(objects).join(','));
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
});

test('trang khách đăng ký qua link: điền thông tin, chụp CCCD 2 mặt (PUT lên R2), gửi', { skip: SKIP, timeout: 120000 }, async () => {
  const token = (await handleApi(env, { action: 'auth.login', payload: { username: 'admin', password: 'matkhau-cu' } })).token;
  const ik = (await handleApi(env, { action: 'intake.create', token, payload: { RoomID: 'HANI-101', Hours: 48 } })).intake;
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await mockRoutes(page);
    await page.goto('http://app.test/?dk=' + ik.Token, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.ik-person[data-person="p1"] [name="FullName"]');
    assert.match(await page.textContent('.ik-head'), /Phòng 101/);
    const box = '.ik-person[data-person="p1"] ';
    await page.fill(box + '[name="FullName"]', 'Phạm Văn D');
    await page.fill(box + '[name="DOB"]', '1990-01-02');
    await page.fill(box + '[name="Phone"]', '0912345678');
    await page.fill(box + '[name="IdNo"]', '079123456780');
    await page.fill(box + '[name="IdIssueDate"]', '2021-05-06');
    await page.fill(box + '[name="PermanentAddress"]', '12 Lê Lợi, HCM');
    const jpg = Buffer.from(await page.evaluate(() => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 800;
      const x = c.getContext('2d'); x.fillStyle = '#336'; x.fillRect(0, 0, 1200, 800); x.fillStyle = '#fff'; x.fillText('CCCD', 100, 100);
      return c.toDataURL('image/jpeg').split(',')[1];
    }), 'base64');
    for (const doc of ['CCCD-TRUOC', 'CCCD-SAU']) {
      await page.setInputFiles(box + 'input[data-up="' + doc + '"]', { name: doc + '.jpg', mimeType: 'image/jpeg', buffer: jpg });
      await page.waitForFunction((d) => !!document.querySelector('.ik-doc[data-doc="' + d + '"] img'), doc, { timeout: 20000 });
    }
    await page.screenshot({ path: SHOTS + 'web-intake.png' });
    await page.click('#ik-send');
    await page.waitForSelector('text=Đã gửi thông tin 1 người', { timeout: 20000 });
    const r = (await pg.query('SELECT status, full_name FROM intake WHERE intake_id = $1', [ik.IntakeID])).rows[0];
    assert.deepEqual([r.status, r.full_name], ['CHO_DUYET', 'Phạm Văn D']);
    const fs = (await pg.query("SELECT r2_key, status, mime_type FROM files WHERE entity_type='INTAKE' ORDER BY file_id")).rows;
    assert.equal(fs.length, 2);
    for (const f of fs) {
      assert.equal(f.status, 'READY');
      assert.match(f.r2_key, new RegExp('^intake/' + ik.IntakeID + '/p1/CCCD-(TRUOC|SAU)/F\\d+_lg\\.webp$'));
      assert.ok(objects[f.r2_key], 'ảnh đã lên R2');
    }
  } catch (e) {
    const pages = browser.contexts().flatMap((c) => c.pages());
    if (pages[0]) await pages[0].screenshot({ path: SHOTS + 'web-intake-fail.png' });
    throw new Error(e.message + ' | lỗi trang: ' + errors.join(' ; '));
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
});

test('in hợp đồng: tạo mẫu chuẩn trên giao diện, xuất Word và PDF (PDF dựng trên trình duyệt từ file Word)', { skip: SKIP, timeout: 180000 }, async () => {
  await pg.exec(`INSERT INTO blocks (block_id, block_name, address, active) VALUES ('HD1', 'Dãy Hợp Đồng', '5 Trần Phú', true);
    INSERT INTO rooms (room_id, block_id, room_no, base_rent, status, active, amenities) VALUES ('HD1-201', 'HD1', '201', 3200000, 'TRONG', true, 'Giường, Tủ, Máy lạnh');
    INSERT INTO fees (fee_id, scope, scope_id, fee_name, calc_type, unit_price, unit, active, free, "order") VALUES ('FHD1', 'BLOCK', 'HD1', 'Tiền điện', 'METER_ELEC', 3500, 'kWh', true, false, 1);`);
  const token = (await handleApi(env, { action: 'auth.login', payload: { username: 'admin', password: 'matkhau-cu' } })).token;
  const t = (await handleApi(env, { action: 'tenants.save', token, payload: { FullName: 'Lê Văn Hợp', Phone: '0909123456', IdNo: '079200009999' } })).tenant;
  const hd = (await handleApi(env, { action: 'contracts.create', token, payload: { RoomID: 'HD1-201', MainTenantID: t.TenantID, moveIn: true, StartDate: '2026-12-01',
    EndDate: '2027-12-01', Date: '2026-12-01', RentPrice: 3200000, DepositAmount: 3200000, ElecIndex: 10, WaterIndex: 1 } })).contract.ContractID;
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, acceptDownloads: true });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    page.on('dialog', (d) => d.accept(d.type() === 'prompt' ? 'Hợp đồng chuẩn' : undefined));
    await mockRoutes(page);
    await page.goto('http://app.test/', { waitUntil: 'domcontentloaded' });
    await page.fill('#lg-user', 'admin'); await page.fill('#lg-pass', 'matkhau-cu'); await page.click('#lg-btn');
    await page.waitForSelector('#app-view:not(.d-none)');
    await page.evaluate(() => { location.hash = '#config'; });
    await page.click('[data-cfg="contract"]');
    await page.waitForSelector('#tpl-std');
    assert.equal(await page.$('#tpl-link'), null, 'không còn nút dán link Google Docs');
    await page.click('#tpl-std');
    await page.waitForSelector('text=Tải file Word', { timeout: 20000 });
    await page.screenshot({ path: SHOTS + 'web-templates.png' });

    // Cấu hình → Nhắc việc: tự xoá giấy tờ tuỳ thân
    await page.click('[data-cfg="remind"]');
    await page.waitForSelector('#pg-months');
    assert.match(await page.textContent('#pg-preview'), /đang tắt/);
    await page.selectOption('#pg-months', '12');
    await page.selectOption('#pg-day', '3');
    assert.equal(await page.inputValue('#pg-ik'), '7', 'mặc định 7 ngày');
    await page.selectOption('#pg-ik', '14');
    await page.waitForSelector('#pg-preview >> text=Lần xoá tới');
    await page.click('#pg-save');
    await page.waitForSelector('text=Đã lưu: tự xoá sau 12 tháng');
    assert.equal((await pg.query("SELECT value FROM settings WHERE key = 'INTAKE_PENDING_DAYS'")).rows[0].value, '14');
    // phiên bản: dưới Đăng xuất trong menu tài khoản và trong trang Tài khoản
    assert.match(await page.textContent('#menu-ver'), new RegExp('Phiên bản ' + APP_VERSION.replace(/\./g, '\\.')));
    await page.evaluate(() => { location.hash = '#account'; });
    await page.waitForSelector('.acc-ver');
    assert.match(await page.textContent('.acc-ver'), /Phiên bản 2\.0\.0/);
    await page.evaluate(() => { location.hash = '#config'; });
    await page.click('[data-cfg="remind"]');
    await page.waitForSelector('#pg-ik');
    assert.equal(await page.inputValue('#pg-ik'), '14');
    const st = (await pg.query("SELECT key, value FROM settings WHERE key LIKE 'ID_DOC_%' ORDER BY key")).rows.map((r) => r.value);
    assert.deepEqual(st, ['3', '12']);
    await page.screenshot({ path: SHOTS + 'web-purge.png' });

    await page.evaluate(() => { location.hash = '#tenants'; });
    await page.click('[data-c="' + hd + '"]');
    // tab Người ở: tải tất cả ảnh của cả phòng (CCCD người ở + ảnh hợp đồng) về 1 file .zip
    const jpg = Buffer.from(await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 40; c.height = 30; return Array.from(atob(c.toDataURL('image/png').split(',')[1]), (x) => x.charCodeAt(0)); }));
    for (const [id, ent, eid, doc] of [['FZ0001', 'TENANT', t.TenantID, 'CCCD-TRUOC'], ['FZ0002', 'CONTRACT', hd, 'HOPDONG-KY']]) {
      await pg.query("INSERT INTO files (file_id, entity_type, entity_id, doc_type, file_name, mime_type, size_kb, r2_key, status) VALUES ($1,$2,$3,$4,'a.png','image/png',1,$5,'READY')", [id, ent, eid, doc, 'z/' + id + '.png']);
      objects['z/' + id + '.png'] = { body: jpg, type: 'image/png' };
    }
    await page.click('#modal [data-tab="people"]');
    const [dz] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.click('#cd-dl')]);
    assert.equal(dz.suggestedFilename(), 'anh-201.zip');
    const JSZip2 = createRequire(import.meta.url)(NM + 'jszip');
    const z2 = await JSZip2.loadAsync(readFileSync(await dz.path()));
    assert.deepEqual(Object.keys(z2.files).sort(), ['201-Hop-dong-da-ky.jpg', '201-Le-Van-Hop-CCCD-mat-truoc.jpg']);
    await page.click('#modal-foot >> text=In hợp đồng');
    await page.waitForSelector('[data-fmt="docx"]');
    const [dw] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.click('[data-fmt="docx"]')]);
    assert.equal(dw.suggestedFilename(), 'HOPDONG_HD1-201_' + hd + '_LeVanHop.docx');
    assert.equal(readFileSync(await dw.path()).subarray(0, 2).toString(), 'PK');
    assert.doesNotMatch(await page.textContent('#pc-out'), /Sửa bản này|Drive/);
    const [dp] = await Promise.all([page.waitForEvent('download', { timeout: 90000 }), page.click('[data-fmt="pdf"]')]);
    assert.equal(dp.suggestedFilename(), 'HOPDONG_HD1-201_' + hd + '_LeVanHop.pdf');
    const pdf = readFileSync(await dp.path());
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    assert.ok(pages >= 4 && pages <= 8, 'số trang hợp lý: ' + pages);
    await dp.saveAs(SHOTS + 'hop-dong.pdf');
    await page.screenshot({ path: SHOTS + 'web-print-contract.png' });
  } catch (e) {
    const pages = browser.contexts().flatMap((c) => c.pages());
    if (pages[0]) await pages[0].screenshot({ path: SHOTS + 'web-contract-fail.png' });
    throw new Error(e.message + ' | lỗi trang: ' + errors.join(' ; '));
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
});

after(() => {});

test('ảnh CCCD của khách: tải lên được; khi kho R2 chặn (chưa cài CORS) thì báo rõ lý do, không âm thầm', { skip: SKIP, timeout: 120000 }, async () => {
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    page.on('pageerror', (e) => errors.push(e.message));
    await mockRoutes(page);
    await page.goto('http://app.test/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#lg-user');
    await page.fill('#lg-user', 'admin'); await page.fill('#lg-pass', 'matkhau-cu'); await page.click('#lg-btn');
    await page.waitForSelector('#app-view:not(.d-none)');
    const png = Buffer.from(await page.evaluate(() => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 760; const x = c.getContext('2d');
      x.fillStyle = '#2a6f97'; x.fillRect(0, 0, 1200, 760); return c.toDataURL('image/png').split(',')[1];
    }), 'base64');

    // logo + watermark: logo nằm trên R2 (khác địa chỉ trang) mà vẫn tạo được watermark, thanh tải phải tắt
    await page.evaluate(() => { location.hash = '#config'; });
    await page.click('[data-cfg="system"]');
    await page.setInputFiles('#logo-file', { name: 'logo.png', mimeType: 'image/png', buffer: png });
    await page.waitForSelector('.toast-msg.ok:has-text("Đã cập nhật logo")', { timeout: 20000 });
    await page.waitForFunction(() => /^data:image|X-Amz-Signature/.test((document.querySelector('#side-logo img') || {}).src || ''));
    await page.click('#wm-make');
    await page.waitForSelector('.toast-msg.ok:has-text("Đã tạo watermark")', { timeout: 20000 });
    // chữ watermark để trống → chỉ logo ở giữa (không lấy tên hệ thống)
    assert.match(await page.textContent('.toast-msg.ok:has-text("Đã tạo watermark")'), /chỉ logo, ở giữa/);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#busy')).display), 'none', 'thanh tải đã tắt');
    const wm = (await pg.query("SELECT value FROM settings WHERE key = 'WATERMARK_PAID_ID'")).rows[0].value;
    assert.ok(wm, 'đã lưu watermark');
    // sau khi tạo, ô xem trước hiện đúng ảnh watermark đang lưu (không trống)
    await page.waitForFunction(() => /system\/WATERMARK.*X-Amz-Signature/.test(document.querySelector('#wm-img').src), null, { timeout: 20000 });
    assert.match(await page.textContent('#wm-badge'), /đã có/);
    // mẫu xem trước trực tiếp có logo (logo đã lưu trong máy), đổi theo chữ đang gõ
    await page.waitForSelector('#wm-cap:has-text("chỉ logo")', { timeout: 20000 });
    await (await page.$('#wm-preview')).scrollIntoViewIfNeeded();
    await page.screenshot({ path: SHOTS + 'web-watermark-logo.png' });
    await page.fill('#f-WATERMARK_TEXT', "Hanibin's House");
    assert.match(await page.textContent('#wm-cap'), /"HANIBIN'S HOUSE" \+ logo/);
    // chỉnh độ nghiêng + độ đậm: mẫu đổi ngay, bấm Lưu thì lưu vào cài đặt
    assert.equal(await page.inputValue('#f-WATERMARK_ANGLE'), '30');
    const before = await page.evaluate(() => document.querySelector('#wm-preview').toDataURL());
    await page.fill('#f-WATERMARK_ANGLE', '0'); await page.fill('#f-WATERMARK_OPACITY', '20');
    assert.notEqual(await page.evaluate(() => document.querySelector('#wm-preview').toDataURL()), before, 'mẫu vẽ lại theo góc / độ đậm');
    await (await page.$('#wm-preview')).scrollIntoViewIfNeeded();
    await page.screenshot({ path: SHOTS + 'web-watermark-goc.png' });
    await page.click('#set-save');
    await page.waitForSelector('.toast-msg.ok:has-text("Đã lưu cấu hình")');
    const wo = (await pg.query("SELECT key, value FROM settings WHERE key IN ('WATERMARK_ANGLE', 'WATERMARK_OPACITY') ORDER BY key")).rows.map((r) => r.value);
    assert.deepEqual(wo, ['0', '20']);
    assert.ok(await page.evaluate(() => /^data:image/.test(JSON.parse(localStorage.getItem('bh_logo')).d)), 'logo lưu trong máy');
    await (await page.$('#wm-preview')).scrollIntoViewIfNeeded();
    await page.screenshot({ path: SHOTS + 'web-watermark.png' });
    // watermark chép từ app cũ (mã Drive, chưa có trong kho) → báo cần tạo lại
    await pg.query("UPDATE settings SET value = 'drive-cu-123' WHERE key IN ('WATERMARK_PAID_ID', 'WATERMARK_UNPAID_ID')");
    await page.click('#cfg-reload');
    await page.waitForSelector('#wm-badge:has-text("cần bấm Tạo lại")', { timeout: 20000 });

    // khách mới: chọn ảnh CCCD trước khi Lưu → tải lên sau khi lưu, báo số ảnh
    await page.evaluate(() => { location.hash = '#tenants'; });
    await page.click('[data-tn="people"]');
    await page.click('#tn-add');
    await page.fill('#f-FullName', 'Nguyễn Thị Thu Huyền');
    await page.setInputFiles('[data-nf="CCCD-TRUOC"]', { name: 'cccd.png', mimeType: 'image/png', buffer: png });
    await page.click('#modal-foot .btn-primary');
    await page.waitForSelector('.toast-msg.ok:has-text("đã tải lên 1 ảnh giấy tờ")', { timeout: 20000 });
    const t = (await pg.query("SELECT tenant_id FROM tenants WHERE full_name='Nguyễn Thị Thu Huyền'")).rows[0];
    let fr = (await pg.query("SELECT doc_type, status, r2_key FROM files WHERE entity_type='TENANT' AND entity_id=$1", [t.tenant_id])).rows;
    assert.deepEqual(fr.map((f) => [f.doc_type, f.status]), [['CCCD-TRUOC', 'READY']]);
    assert.ok(objects[fr[0].r2_key], 'ảnh đã nằm trên R2');

    // mở lại hồ sơ khách: thấy ảnh, thêm mặt sau qua ô giấy tờ
    await page.waitForSelector('#tf-files .photo img', { timeout: 20000 });
    await page.setInputFiles('#tf-files [data-doc="CCCD-SAU"]', { name: 'sau.png', mimeType: 'image/png', buffer: png });
    await page.waitForFunction(() => document.querySelectorAll('#tf-files .photo img').length === 2, null, { timeout: 20000 });

    // tải nhầm loại: CCCD mặt trước → đổi thành Giấy khai sinh ngay trên ảnh
    await page.click('#tf-files .photo [data-ftype]');
    await page.waitForSelector('#tf-files select.ftype');
    await page.screenshot({ path: SHOTS + 'web-doi-loai-giay-to.png' });
    await page.selectOption('#tf-files select.ftype', 'KHAISINH');
    assert.match(await (await page.waitForSelector('.toast-msg.ok >> text=Giấy khai sinh', { timeout: 20000 })).textContent(), /Đã chuyển sang Giấy khai sinh/);
    await page.waitForFunction(() => /Giấy khai sinh/.test(document.querySelector('#tf-files').textContent) && document.querySelectorAll('#tf-files .photo img').length === 2, null, { timeout: 20000 });
    let ft = (await pg.query("SELECT doc_type FROM files WHERE entity_type='TENANT' AND entity_id=$1 ORDER BY file_id", [t.tenant_id])).rows;
    assert.deepEqual(ft.map((f) => f.doc_type), ['KHAISINH', 'CCCD-SAU']);
    await page.screenshot({ path: SHOTS + 'web-doi-loai-giay-to-xong.png' });

    // tải tất cả giấy tờ của khách về 1 file .zip (máy tính), ảnh đổi sang JPG, tên file theo loại giấy tờ
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.click('#tf-files .dl-all')]);
    assert.match(dl.suggestedFilename(), /^giay-to-Nguyen-Thi-Thu-Huyen\.zip$/);
    const JSZip = createRequire(import.meta.url)(NM + 'jszip');
    const zip = await JSZip.loadAsync(readFileSync(await dl.path()));
    assert.deepEqual(Object.keys(zip.files).sort(), ['Nguyen-Thi-Thu-Huyen-CCCD-mat-sau.jpg', 'Nguyen-Thi-Thu-Huyen-Giay-khai-sinh.jpg']);
    const head = await zip.file('Nguyen-Thi-Thu-Huyen-CCCD-mat-sau.jpg').async('uint8array');
    assert.deepEqual([head[0], head[1]], [0xff, 0xd8], 'phải là JPG');

    // kho R2 chặn trình duyệt (bucket chưa cài CORS) → hiện lý do, không chỉ "0/1"
    await page.route(/acc\.r2\.cloudflarestorage\.com/, (r) => (r.request().method() === 'GET' ? r.fallback() : r.abort('failed')));
    await page.setInputFiles('#tf-files [data-doc="GIAYTO-KHAC"]', { name: 'khac.png', mimeType: 'image/png', buffer: png });
    const msg = await (await page.waitForSelector('.toast-msg.err', { timeout: 20000 })).textContent();
    assert.match(msg, /Chỉ tải lên được 0\/1 file\. Lý do: .*CORS/);
    assert.match(await page.textContent('#tf-files .fb-up'), /khac\.png: lỗi: .*CORS/);
    await page.screenshot({ path: SHOTS + 'web-cccd-loi-cors.png' });
    fr = (await pg.query("SELECT doc_type, status FROM files WHERE entity_type='TENANT' AND entity_id=$1 ORDER BY file_id", [t.tenant_id])).rows;
    assert.deepEqual(fr.map((f) => f.doc_type + ':' + f.status), ['KHAISINH:READY', 'CCCD-SAU:READY', 'GIAYTO-KHAC:PENDING']);
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
});
