/**
 * Trang /admin/import chạy thật trong Chromium: chọn 2 file .xlsx → Kiểm tra → Nạp vào Neon (PGlite).
 * Bỏ qua nếu máy không có Playwright.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import * as XLSXns from 'xlsx';
import { PGlite } from '@electric-sql/pglite';
import worker from '../worker/src/index.js';
import { SCHEMA_SHEETS } from './fixtures.js';

const XLSX = XLSXns.default || XLSXns;
let chromium = null;
try { chromium = createRequire(import.meta.url)('playwright').chromium; } catch (e) { /* không có Playwright */ }

let pg, server, base, dir;
const env = {};

function writeBook(path, sheets) {
  const wb = XLSX.utils.book_new();
  for (const [name, rows] of Object.entries(sheets)) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), name);
  writeFileSync(path, XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }));
}

before(async () => {
  pg = new PGlite();
  Object.assign(env, { SQL: (t, p) => pg.query(t, p).then((r) => r.rows), IMPORT_SECRET: 'ma-nhap-du-lieu-thu-0123456789', JWT_SECRET: 'x'.repeat(40) });
  server = createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const r = await worker.fetch(new Request('http://local' + req.url, {
      method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks)
    }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  });
  await new Promise((ok) => server.listen(0, ok));
  base = 'http://127.0.0.1:' + server.address().port;
  dir = mkdtempSync(join(tmpdir(), 'nhatro-import-'));
  const s = SCHEMA_SHEETS();
  writeBook(join(dir, 'CONFIG.xlsx'), s.CONFIG);
  writeBook(join(dir, 'DATA.xlsx'), s.DATA);
});
after(() => server && server.close());

test('API: sai mã bị chặn, không đặt IMPORT_SECRET thì trang tắt', async () => {
  const r = await fetch(base + '/admin/import', { method: 'POST', headers: { 'X-Import-Secret': 'sai' }, body: '{"step":"begin"}' });
  assert.equal(r.status, 403);
  const saved = env.IMPORT_SECRET;
  delete env.IMPORT_SECRET;
  assert.equal((await fetch(base + '/admin/import')).status, 404);
  assert.equal((await fetch(base + '/admin/import', { method: 'POST', body: '{}' })).status, 404);
  env.IMPORT_SECRET = saved;
  const bad = await fetch(base + '/admin/import', { method: 'POST', headers: { 'X-Import-Secret': saved }, body: JSON.stringify({ step: 'rows', table: 'pg_user', rows: [{}] }) });
  assert.equal(bad.status, 400);
});

test('trang nhập dữ liệu: chọn file, kiểm tra, nạp, số dòng khớp', { skip: !chromium && 'không có Playwright' }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(base + '/admin/import');
    // chọn nhầm 2 file cho nhau → báo lỗi
    await page.setInputFiles('#f-config', join(dir, 'DATA.xlsx'));
    await page.setInputFiles('#f-data', join(dir, 'CONFIG.xlsx'));
    await page.click('#btn-check');
    await page.waitForSelector('.msg.err');
    assert.match(await page.textContent('#msg'), /chọn nhầm/);

    await page.setInputFiles('#f-config', join(dir, 'CONFIG.xlsx'));
    await page.setInputFiles('#f-data', join(dir, 'DATA.xlsx'));
    await page.click('#btn-check');
    await page.waitForSelector('#step2:not([hidden])');
    assert.match(await page.textContent('#result'), /4\.200\.000/);

    await page.click('#btn-apply');                       // chưa nhập mã
    assert.match(await page.textContent('#msg'), /IMPORT_SECRET/);
    await page.fill('#secret', env.IMPORT_SECRET);
    await page.check('#agree');
    for (let round = 0; round < 2; round++) {             // nạp 2 lần: lần sau thay thế, không nhân đôi
      await page.click('#btn-apply');
      await page.waitForFunction(() => /^Xong|lệch|Lỗi/.test(document.getElementById('msg').textContent), null, { timeout: 30000 });
      assert.match(await page.textContent('#msg'), /^Xong\. Số dòng trong Neon khớp ở cả 22 bảng/);
    }
    assert.equal(await page.textContent('#n-tenants'), '2 ✓');
    await page.screenshot({ path: join(dir, 'import.png'), fullPage: true });
  } finally {
    await browser.close();
  }
  const n = (await pg.query('SELECT count(*)::int n FROM tenants')).rows[0].n;
  assert.equal(n, 2);
  const seq = (await pg.query("SELECT last FROM id_seq WHERE prefix='T'")).rows[0].last;
  assert.equal(seq, 2);
});
