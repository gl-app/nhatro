/**
 * Sinh giao diện app mới (cf/web/) từ giao diện app cũ (src/Index.html + Stylesheet + JavaScript).
 * Dùng chung 1 nguồn giao diện; chỉ vá vài chỗ khác nhau giữa 2 máy chủ, mỗi chỗ vá đều kiểm tra là đã áp dụng
 * (nếu src/ đổi làm chỗ vá không khớp, build báo lỗi chứ không lặng lẽ bỏ qua).
 *
 * Cloudflare Pages: Build output directory = cf/web, không cần build command.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { APP_VERSION } from '../worker/src/version.js';

const SRC = new URL('../../src/', import.meta.url);
const OUT = new URL('../web/', import.meta.url);
const read = (f) => readFileSync(new URL(f, SRC), 'utf8');

/** Thay đúng 1 lần, không thấy thì dừng build. */
function patch(text, find, repl, name) {
  const n = text.split(find).length - 1;
  if (n !== 1) throw new Error(`Vá "${name}": tìm thấy ${n} chỗ (cần đúng 1). Giao diện src/ đã đổi, cần sửa scripts/build-web.js.`);
  return text.replace(find, () => repl);
}

let js = read('JavaScript.html');

js = patch(js, "var UI_VERSION = '", "var UI_VERSION = '" + APP_VERSION + "'; var UI_VERSION_OLD = '", 'số phiên bản');

js = patch(js, "var API_READY = IN_GAS || /^https:\\/\\/script\\.google(usercontent)?\\.com\\//.test(API_URL);",
  "var API_READY = IN_GAS || /^https:\\/\\/script\\.google(usercontent)?\\.com\\//.test(API_URL);\n" +
  "  var CLOUD = CFG.BACKEND === 'cloudflare';\n  if (CLOUD) API_READY = /^https:\\/\\//.test(API_URL);", 'máy chủ Cloudflare');

// Nén ảnh: WebP (Safari không xuất được WebP → JPEG) + ảnh nhỏ 400px cho danh sách.
js = patch(js, "resolve({ dataUrl: c.toDataURL(png ? 'image/png' : 'image/jpeg', quality), mimeType: png ? 'image/png' : 'image/jpeg' });",
  `if (CLOUD && !png) {
          var w = c.toDataURL('image/webp', quality), webp = w.indexOf('data:image/webp') === 0;
          var big = webp ? { dataUrl: w, mimeType: 'image/webp' } : { dataUrl: c.toDataURL('image/jpeg', quality), mimeType: 'image/jpeg' };
          var ts = Math.min(1, 400 / Math.max(c.width, c.height)), t = document.createElement('canvas');
          t.width = Math.round(c.width * ts); t.height = Math.round(c.height * ts);
          t.getContext('2d').drawImage(c, 0, 0, t.width, t.height);
          big.thumb = webp ? t.toDataURL('image/webp', 0.7) : t.toDataURL('image/jpeg', 0.7);
          big.thumbMimeType = webp ? 'image/webp' : 'image/jpeg';
          big.width = c.width; big.height = c.height;
          return resolve(big);
        }
        resolve({ dataUrl: c.toDataURL(png ? 'image/png' : 'image/jpeg', quality), mimeType: png ? 'image/png' : 'image/jpeg' });`, 'nén WebP');

// Upload: xin URL ký sẵn → PUT thẳng lên R2 → xác nhận. Trả kết quả cùng dạng files.upload của app cũ.
js = patch(js, "  /** Upload nhiều file, tối đa 3 file song song.",
  `  function dataUrlBlob(d) { return fetch(d).then(function (r) { return r.blob(); }); }
  function putR2(url, blob, type) {
    return fetch(url, { method: 'PUT', headers: { 'Content-Type': type }, body: blob }).then(function (r) {
      if (!r.ok) throw new Error('Tải ảnh lên kho lưu trữ lỗi ' + r.status + '.');
    });
  }
  function uploadOne(payload) {
    if (!CLOUD) return call('files.upload', payload, { silent: true });
    return dataUrlBlob(payload.base64).then(function (blob) {
      var req = { entityType: payload.entityType, entityId: payload.entityId, docType: payload.docType, mimeType: payload.mimeType,
        size: blob.size, width: payload.width, height: payload.height, replaceFileId: payload.replaceFileId, thumbMimeType: payload.thumbMimeType };
      return call('files.presign', req, { silent: true }).then(function (ps) {
        var jobs = [putR2(ps.uploadUrl, blob, ps.contentType)];
        if (ps.thumbUploadUrl && payload.thumb) jobs.push(dataUrlBlob(payload.thumb).then(function (tb) { return putR2(ps.thumbUploadUrl, tb, ps.thumbContentType); }));
        return Promise.all(jobs).then(function () {
          return call('files.complete', { fileId: ps.fileId, replaceFileId: payload.replaceFileId }, { silent: true });
        });
      });
    }).then(function (res) { if (res.thumbUrl) S.thumbs[res.driveFileId] = res.thumbUrl; return res; });
  }
  /** Upload nhiều file, tối đa 3 file song song.`, 'hàm upload R2');

js = patch(js, "var payload = Object.assign({}, base, { base64: p.dataUrl, mimeType: p.mimeType, seq: job.i + 1 }); delete payload.prep;",
  "var payload = Object.assign({}, base, { base64: p.dataUrl, mimeType: p.mimeType, seq: job.i + 1, thumb: p.thumb, thumbMimeType: p.thumbMimeType, width: p.width, height: p.height }); delete payload.prep;",
  'gửi kèm ảnh nhỏ');
js = patch(js, "        return call('files.upload', payload, { silent: true });\n      }).then(function (res) { results[job.i] = res;",
  "        return uploadOne(payload);\n      }).then(function (res) { results[job.i] = res;", 'uploadFiles dùng R2');
js = patch(js, "return call('files.upload', { entityType: 'SYSTEM', entityId: 'WATERMARK'", "return uploadOne({ entityType: 'SYSTEM', entityId: 'WATERMARK'", 'watermark dùng R2');

// Trang khách đăng ký qua link: ảnh PUT thẳng lên R2 (public.intake.presign → PUT → public.intake.complete).
js = patch(js, "return call('public.intake.upload', { token: dk, person: key, docType: doc, base64: pp.dataUrl, mimeType: pp.mimeType, seq: st.files.length + 1, replaceFileId: repId }, { silent: true })",
  `return (CLOUD ? dataUrlBlob(pp.dataUrl).then(function (blob) {
            return call('public.intake.presign', { token: dk, person: key, docType: doc, mimeType: pp.mimeType, size: blob.size, thumbMimeType: pp.thumbMimeType,
              width: pp.width, height: pp.height, replaceFileId: repId }, { silent: true }).then(function (ps) {
              var jobs = [putR2(ps.uploadUrl, blob, ps.contentType)];
              if (ps.thumbUploadUrl && pp.thumb) jobs.push(dataUrlBlob(pp.thumb).then(function (tb) { return putR2(ps.thumbUploadUrl, tb, ps.thumbContentType); }));
              return Promise.all(jobs).then(function () { return call('public.intake.complete', { token: dk, fileId: ps.fileId, replaceFileId: repId }, { silent: true }); });
            });
          }) : call('public.intake.upload', { token: dk, person: key, docType: doc, base64: pp.dataUrl, mimeType: pp.mimeType, seq: st.files.length + 1, replaceFileId: repId }, { silent: true }))`,
  'ảnh khách đăng ký lên R2');

// PDF hoá đơn / báo cáo: Worker trả HTML, trình duyệt đổi thành PDF (html2canvas + jsPDF, tải khi cần).
js = patch(js, "  function b64ToBlob(b64, type) {", `  var PDF_LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
  var _libs = {};
  function loadScript(src) {
    return _libs[src] || (_libs[src] = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = src; s.onload = ok;
      s.onerror = function () { delete _libs[src]; no(new Error('Không tải được thư viện tạo PDF, kiểm tra mạng rồi thử lại.')); };
      document.head.appendChild(s);
    }));
  }
  /** HTML (mỗi phần data-page = 1 trang, dài quá thì cắt thêm trang) → Blob PDF khổ A4. */
  function htmlToPdfBlob(html, landscape) {
    var W = landscape ? 297 : 210, H = landscape ? 210 : 297, M = 10, px = landscape ? 1080 : 760, frame;
    return Promise.all(PDF_LIBS.map(loadScript)).then(function () {
      return new Promise(function (ok) {
        frame = document.createElement('iframe');
        frame.setAttribute('aria-hidden', 'true');
        frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:' + px + 'px;height:1200px;border:0';
        frame.onload = function () { ok(); };
        frame.srcdoc = html;
        document.body.appendChild(frame);
      });
    }).then(function () {
      var doc = frame.contentDocument;
      return Promise.all(Array.prototype.slice.call(doc.images).map(function (im) {
        return im.complete ? 0 : new Promise(function (ok) { im.onload = im.onerror = ok; });
      })).then(function () { return doc; });
    }).then(function (doc) {
      var pdf = new window.jspdf.jsPDF({ orientation: landscape ? 'l' : 'p', unit: 'mm', format: 'a4' });
      var parts = Array.prototype.slice.call(doc.querySelectorAll('[data-page]'));
      if (!parts.length) parts = [doc.body];
      var first = true, chain = Promise.resolve();
      parts.forEach(function (el) {
        chain = chain.then(function () { return window.html2canvas(el, { scale: 2, backgroundColor: '#ffffff', logging: false, windowWidth: px }); }).then(function (cv) {
          var w = W - 2 * M, mmPerPx = w / cv.width, sliceH = Math.floor((H - 2 * M) / mmPerPx);
          for (var y = 0; y < cv.height; y += sliceH) {
            var h = Math.min(sliceH, cv.height - y), c = document.createElement('canvas');
            c.width = cv.width; c.height = h;
            c.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h);
            if (!first) pdf.addPage();
            first = false;
            pdf.addImage(c.toDataURL('image/jpeg', 0.9), 'JPEG', M, M, w, h * mmPerPx);
          }
        });
      });
      return chain.then(function () { return pdf.output('blob'); });
    }).then(function (b) { if (frame) frame.remove(); return b; }, function (e) { if (frame) frame.remove(); throw e; });
  }
  /** Kết quả có html (app mới) → thêm base64 PDF như kết quả của app cũ. */
  function cloudPdf(r) {
    if (!r || !r.html) return r;
    return htmlToPdfBlob(r.html, r.landscape).then(function (blob) {
      return new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok(String(fr.result).split(',')[1]); }; fr.readAsDataURL(blob); });
    }).then(function (b64) { r.base64 = b64; r.mimeType = 'application/pdf'; delete r.html; return r; });
  }
  function b64ToBlob(b64, type) {`, 'tạo PDF trên trình duyệt');
js = patch(js, "call('invoices.pdf', { InvoiceID: v.InvoiceID }).then(function (r) {", "call('invoices.pdf', { InvoiceID: v.InvoiceID }).then(cloudPdf).then(function (r) {", 'PDF hoá đơn');
js = patch(js, "call('reports.pdf', { year: RPT.year, blockId: RPT.block }).then(function (r) {", "call('reports.pdf', { year: RPT.year, blockId: RPT.block }).then(cloudPdf).then(function (r) {", 'PDF báo cáo');
js = patch(js, "call('invoice.demoPdf', readForm(form)).then(function (r) {", "call('invoice.demoPdf', readForm(form)).then(cloudPdf).then(function (r) {", 'PDF hoá đơn làm thử');
js = patch(js, `<i class="bi bi-box-arrow-up-right"></i> Mở trên Drive</a>`, `<i class="bi bi-box-arrow-up-right"></i> ' + (CLOUD ? 'Mở trang hoá đơn' : 'Mở trên Drive') + '</a>`, 'nút mở hoá đơn');
js = patch(js, `'<a class="btn btn-outline-primary btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i class="bi bi-google"></i> Mở trên Drive</a></div>'`,
  `(r.url ? '<a class="btn btn-outline-primary btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i class="bi bi-google"></i> Mở trên Drive</a>' : '') + '</div>'`, 'ẩn nút Drive khi làm thử');
js = patch(js, "Link PDF ai có link đều xem được.", "' + (CLOUD ? 'Link hoá đơn ai có link đều xem được, luôn cập nhật số đã thu.' : 'Link PDF ai có link đều xem được.') + '", 'ghi chú link hoá đơn');

let index = read('Index.html').replace(/<\?!= include\('(\w+)'\); \?>/g, (_, n) => (n === 'JavaScript' ? js : read(n + '.html')));
const APP_NAME = 'Quản lý phòng trọ';
const CONFIG_LOADER = `<script>document.write('<script src="config.js?t=' + Date.now() + '"><\\/script>');</script>`;
index = index
  .replace(/<\?= appName \?>/g, APP_NAME)
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '  <title>' + APP_NAME + '</title>\n' +
    '  <link rel="icon" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/icons/house-door-fill.svg">\n' +
    '  <!-- Tự sinh bởi cf/scripts/build-web.js từ src/ — đừng sửa trực tiếp -->')
  .replace('<script>\n/* =====', CONFIG_LOADER + '\n<script>\n/* =====');
if (/<\?|include\(/.test(index)) throw new Error('index.html còn thẻ template Apps Script');
if (!index.includes(CONFIG_LOADER)) throw new Error('Không chèn được config.js');

mkdirSync(OUT, { recursive: true });
writeFileSync(new URL('index.html', OUT), index);
writeFileSync(new URL('config.js', OUT), `/**
 * config.js — Cấu hình giao diện app mới (Cloudflare Pages: https://hanibin.pages.dev).
 *  API_URL: địa chỉ Worker + /api
 */
window.NHATRO_CONFIG = {
  BACKEND: 'cloudflare',
  API_URL: 'https://nhatro-api.johnnylinhanh.workers.dev/api',
  REQUEST_TIMEOUT_MS: 60000
};
`);
// Pages: không cho trình duyệt giữ bản cũ của index.html/config.js
writeFileSync(new URL('_headers', OUT), '/*\n  Cache-Control: no-cache\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n');
console.log('cf/web/: index.html, config.js, _headers (v' + APP_VERSION + ')');
