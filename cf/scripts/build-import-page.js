/**
 * Đóng gói trang /admin/import (HTML + JS đã gộp SheetJS) thành worker/src/import-page.gen.js.
 * Chạy: npm run page (npm run bundle và npm test tự chạy trước).
 */
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';

const js = (await build({
  entryPoints: [new URL('../migrate/browser.js', import.meta.url).pathname],
  bundle: true, minify: true, format: 'iife', platform: 'browser', target: 'es2019', write: false, legalComments: 'none'
})).outputFiles[0].text;

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nạp dữ liệu từ Google Sheets</title>
<style>
:root{--brand:#0f4c5c;--bg:#f4f6f8;--card:#fff;--text:#1f2933;--muted:#6b7280;--line:#e5e7eb}
@media (prefers-color-scheme:dark){:root{--bg:#111827;--card:#1f2937;--text:#f3f4f6;--muted:#9ca3af;--line:#374151}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:760px;margin:0 auto;padding:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px}
h1{font-size:20px;color:var(--brand);margin:8px 0 4px}h2{font-size:16px;margin:0 0 8px}h3{font-size:15px;margin:16px 0 6px}
label{display:block;font-weight:600;margin:10px 0 4px}input[type=file],input[type=password]{width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;background:transparent;color:inherit}
button{background:var(--brand);color:#fff;border:0;border-radius:8px;padding:10px 16px;font-weight:600;margin-top:12px;cursor:pointer}
button:disabled{opacity:.5}.hint{color:var(--muted);font-size:13px;margin:4px 0}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{border-bottom:1px solid var(--line);padding:4px 6px;text-align:left}td:nth-child(n+2),th:nth-child(n+2){text-align:right}
.msg{padding:10px;border-radius:8px;margin-top:12px}.msg:empty{display:none}.ok{background:#e5f4e4;color:#14532d}.err{background:#fbebeb;color:#7f1d1d}
.good{color:#15803d}.bad{color:#b91c1c;font-weight:700}.warn{font-size:13px;max-height:260px;overflow:auto;padding-left:18px}
.progress{height:8px;background:var(--line);border-radius:4px;overflow:hidden;margin-top:12px}#bar{height:100%;width:0;background:var(--brand);transition:width .2s}
.agree{display:flex;gap:8px;align-items:flex-start;font-weight:400}
</style></head><body><main>
<h1>Nạp dữ liệu từ Google Sheets sang Neon</h1>
<p class="hint">Trang dành cho chủ nhà. Dữ liệu trong Neon sẽ bị <b>xoá sạch và nạp lại</b> từ 2 file bạn chọn. App cũ trên Google không bị ảnh hưởng.</p>
<div class="card"><h2>Bước 1. Chọn file</h2>
<p class="hint">Trên Google Sheets: mở từng file → Tệp → Tải xuống → Microsoft Excel (.xlsx).</p>
<label for="f-config">File CONFIG (.xlsx)</label><input id="f-config" type="file" accept=".xlsx">
<label for="f-data">File DATA (.xlsx)</label><input id="f-data" type="file" accept=".xlsx">
<button id="btn-check" type="button">Kiểm tra</button>
<div id="result"></div></div>
<div class="card" id="step2" hidden><h2>Bước 2. Nạp vào Neon</h2>
<label for="secret">Mã nhập dữ liệu (IMPORT_SECRET)</label><input id="secret" type="password" autocomplete="off">
<label class="agree"><input id="agree" type="checkbox"> Tôi hiểu dữ liệu hiện có trong Neon sẽ bị xoá và thay bằng dữ liệu từ 2 file trên.</label>
<button id="btn-apply" type="button">Nạp vào Neon</button>
<div class="progress"><div id="bar"></div></div></div>
<div id="msg" class="msg"></div>
</main><script>${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;

writeFileSync(new URL('../worker/src/import-page.gen.js', import.meta.url),
  '// SINH TỰ ĐỘNG bởi scripts/build-import-page.js (npm run page). Không sửa tay.\nexport const IMPORT_PAGE = ' + JSON.stringify(html) + ';\n');
console.log('Đã ghi worker/src/import-page.gen.js (' + Math.round(html.length / 1024) + ' KB)');
