/**
 * Sinh giao diện app mới (cf/web/) từ giao diện app cũ (src/Index.html + Stylesheet + JavaScript).
 * Dùng chung 1 nguồn giao diện; chỉ vá vài chỗ khác nhau giữa 2 máy chủ, mỗi chỗ vá đều kiểm tra là đã áp dụng
 * (nếu src/ đổi làm chỗ vá không khớp, build báo lỗi chứ không lặng lẽ bỏ qua).
 *
 * Cloudflare Pages: Build output directory = cf/web, không cần build command.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import esbuild from 'esbuild';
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

// In hợp đồng: Worker trả file Word; chọn PDF thì trình duyệt tự đổi file Word thành PDF.
js = patch(js, "  function b64ToBlob(b64, type) {", `  /** Hợp đồng: Worker trả file Word đã điền; bản PDF dựng trên máy (docx-preview vẽ trang Word → html2canvas → jsPDF). */
  var DOCX_LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', 'https://cdn.jsdelivr.net/npm/docx-preview@0.3.5/dist/docx-preview.min.js'];
  function docxToPdfBlob(b64) {
    var box;
    return Promise.all(PDF_LIBS.map(loadScript)).then(function () { return loadScript(DOCX_LIBS[0]); }).then(function () { return loadScript(DOCX_LIBS[1]); }).then(function () {
      box = document.createElement('div');
      box.setAttribute('aria-hidden', 'true');
      box.style.cssText = 'position:absolute;left:0;top:0;z-index:-1;background:#fff;pointer-events:none';
      document.body.appendChild(box);
      return window.docx.renderAsync(b64ToBlob(b64, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'), box, null, {
        inWrapper: false, ignoreHeight: true, breakPages: true, ignoreLastRenderedPageBreak: true, renderHeaders: false, renderFooters: false,
        renderFootnotes: false, renderEndnotes: false, useBase64URL: true, experimental: true });
    }).then(function () { return document.fonts && document.fonts.ready; }).then(function () {
      var secs = Array.prototype.slice.call(box.querySelectorAll('section.docx'));
      if (!secs.length) throw new Error('Không đọc được file Word để tạo PDF. Hãy tải bản Word.');
      var MM = 25.4 / 96, pdf = null, chain = Promise.resolve();
      secs.forEach(function (sec) {
        chain = chain.then(function () {
          var cs = getComputedStyle(sec), padT = parseFloat(cs.paddingTop) || 0, padB = parseFloat(cs.paddingBottom) || 0;
          var W = sec.offsetWidth * MM, land = W > 250, H = land ? 210 : 297;
          sec.style.paddingTop = '0px'; sec.style.paddingBottom = '0px'; sec.style.minHeight = '0'; sec.style.marginBottom = '0';
          var top = sec.getBoundingClientRect().top, total = sec.offsetHeight, pageH = H / MM - padT - padB, cuts = [];
          // chỉ cắt trang ở cuối 1 dòng chữ / 1 hàng bảng, không cắt ngang chữ
          Array.prototype.forEach.call(sec.querySelectorAll('p, tr, li, img, table'), function (el) {
            if (el.tagName === 'P' && el.closest('td')) return;
            cuts.push(el.getBoundingClientRect().bottom - top);
          });
          var starts = [0], s = 0;
          while (total - s > pageH + 1) {
            var best = 0;
            cuts.forEach(function (y) { if (y > s + 40 && y <= s + pageH && y > best) best = y; });
            s = best || (s + pageH);
            starts.push(s);
          }
          return window.html2canvas(sec, { scale: 2, backgroundColor: '#ffffff', logging: false, scrollX: 0, scrollY: -window.scrollY }).then(function (cv) {
            var k = cv.height / total;
            starts.forEach(function (y0, i) {
              var y1 = i + 1 < starts.length ? starts[i + 1] : total, h = Math.max(1, Math.round((y1 - y0) * k)), c = document.createElement('canvas');
              c.width = cv.width; c.height = h;
              c.getContext('2d').drawImage(cv, 0, Math.round(y0 * k), cv.width, h, 0, 0, cv.width, h);
              if (!pdf) pdf = new window.jspdf.jsPDF({ orientation: land ? 'l' : 'p', unit: 'mm', format: 'a4' });
              else pdf.addPage('a4', land ? 'l' : 'p');
              pdf.addImage(c.toDataURL('image/jpeg', 0.88), 'JPEG', 0, padT * MM, W, (y1 - y0) * MM);
            });
          });
        });
      });
      return chain.then(function () { return pdf.output('blob'); });
    }).then(function (b) { if (box) box.remove(); return b; }, function (e) { if (box) box.remove(); throw e; });
  }
  function cloudDocx(r) {
    if (!r || !r.toPdf) return r;
    return docxToPdfBlob(r.base64).then(function (blob) {
      return new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok(String(fr.result).split(',')[1]); }; fr.readAsDataURL(blob); });
    }).then(function (b64) { r.base64 = b64; r.mimeType = 'application/pdf'; r.name = r.pdfName; return r; });
  }
  function b64ToBlob(b64, type) {`, 'PDF hợp đồng từ file Word');
js = patch(js, "call('invoices.pdf', { InvoiceID: v.InvoiceID }).then(function (r) {", "call('invoices.pdf', { InvoiceID: v.InvoiceID }).then(cloudPdf).then(function (r) {", 'PDF hoá đơn');
js = patch(js, "call('reports.pdf', { year: RPT.year, blockId: RPT.block }).then(function (r) {", "call('reports.pdf', { year: RPT.year, blockId: RPT.block }).then(cloudPdf).then(function (r) {", 'PDF báo cáo');
js = patch(js, "call('invoice.demoPdf', readForm(form)).then(function (r) {", "call('invoice.demoPdf', readForm(form)).then(cloudPdf).then(function (r) {", 'PDF hoá đơn làm thử');
js = patch(js, `<i class="bi bi-box-arrow-up-right"></i> Mở trên Drive</a>`, `<i class="bi bi-box-arrow-up-right"></i> ' + (CLOUD ? 'Mở trang hoá đơn' : 'Mở trên Drive') + '</a>`, 'nút mở hoá đơn');
js = patch(js, `'<a class="btn btn-outline-primary btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i class="bi bi-google"></i> Mở trên Drive</a></div>'`,
  `(r.url ? '<a class="btn btn-outline-primary btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i class="bi bi-google"></i> Mở trên Drive</a>' : '') + '</div>'`, 'ẩn nút Drive khi làm thử');
js = patch(js, "Link PDF ai có link đều xem được.", "' + (CLOUD ? 'Link hoá đơn ai có link đều xem được, luôn cập nhật số đã thu.' : 'Link PDF ai có link đều xem được.') + '", 'ghi chú link hoá đơn');

// In hợp đồng / mẫu hợp đồng: mẫu là file Word trong app (R2), không còn Google Docs.
js = patch(js, "TemplateKey: $('#pc-tpl', root).value }).then(function (r) {", "TemplateKey: $('#pc-tpl', root).value }).then(cloudDocx).then(function (r) {", 'PDF hợp đồng');
js = patch(js, `'<a class="btn btn-outline-secondary btn-sm" target="_blank" rel="noopener" href="' + esc(r.docUrl) + '"><i class="bi bi-pencil-square"></i> Sửa bản này trên Google Docs</a></div>' +`,
  `(r.docUrl ? '<a class="btn btn-outline-secondary btn-sm" target="_blank" rel="noopener" href="' + esc(r.docUrl) + '"><i class="bi bi-pencil-square"></i> Sửa bản này trên Google Docs</a>' : '') + '</div>' +`, 'ẩn link Google Docs');
js = patch(js, `'<div class="small text-muted mt-2">File đã lưu vào Drive (03_HopDong). Sau khi khách ký, chụp hợp đồng đã ký ở tab Giấy tờ.</div>'`,
  `'<div class="small text-muted mt-2">' + (CLOUD ? (fmt === 'pdf' ? 'PDF được tạo ngay trên máy từ file Word. Nếu thấy chữ hơi lệch so với Word, bấm Xuất Word rồi in từ Word. ' : 'Mở file bằng Word (hoặc Google Docs) để sửa thêm trước khi in. ') : 'File đã lưu vào Drive (03_HopDong). ') + 'Sau khi khách ký, chụp hợp đồng đã ký ở tab Giấy tờ.</div>'`, 'ghi chú in hợp đồng');
js = patch(js, "call('contracts.photosPdf', { ContractID: c.ContractID }).then(function (r) {", "call('contracts.photosPdf', { ContractID: c.ContractID }).then(cloudPdf).then(function (r) {", 'PDF ảnh nhận phòng');

js = patch(js, `'<a class="btn btn-outline-primary btn-sm" target="_blank" rel="noopener" href="' + esc(t.url) + '"><i class="bi bi-pencil-square"></i> Sửa trên Google Docs</a> ' +`,
  `(CLOUD ? (t.legacy ? '<span class="badge text-bg-warning me-1" title="Mẫu Google Docs của app cũ: bấm Thay file Word">Cần tải lại file Word</span> ' :
      '<a class="btn btn-outline-primary btn-sm" href="' + esc(t.url) + '" download><i class="bi bi-file-earmark-word"></i> Tải file Word</a> ') +
      '<label class="btn btn-outline-primary btn-sm mb-0"><i class="bi bi-arrow-repeat"></i> Thay file Word<input type="file" class="d-none" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" data-trep="' + esc(t.TemplateKey) + '" data-tname="' + esc(t.Name) + '"></label> ' :
    '<a class="btn btn-outline-primary btn-sm" target="_blank" rel="noopener" href="' + esc(t.url) + '"><i class="bi bi-pencil-square"></i> Sửa trên Google Docs</a> ') +`, 'nút mẫu Word');
js = patch(js, `Bấm "Tạo mẫu chuẩn" để có ngay 1 mẫu đầy đủ trường, rồi sửa lời văn trên Google Docs.`,
  `Bấm "Tạo mẫu chuẩn" để có ngay 1 mẫu đầy đủ trường, rồi ' + (CLOUD ? 'tải file Word về sửa lời văn.' : 'sửa lời văn trên Google Docs.') + '`, 'chưa có mẫu');
js = patch(js, `'<button class="btn btn-outline-primary btn-sm" id="tpl-link"><i class="bi bi-link-45deg"></i> Dán link Google Docs</button></div>' +`,
  `(CLOUD ? '' : '<button class="btn btn-outline-primary btn-sm" id="tpl-link"><i class="bi bi-link-45deg"></i> Dán link Google Docs</button>') + '</div>' +`, 'bỏ dán link Google Docs');
js = patch(js, `'<div class="small text-muted mt-2">File Word được đổi sang Google Docs để app điền được. Mẫu lưu trong thư mục 00_HeThong/Templates.</div></div></div>' +`,
  `'<div class="small text-muted mt-2">' + (CLOUD ? 'Mẫu là file Word (.docx) lưu trong app. Muốn sửa lời văn: bấm "Tải file Word", sửa trong Word, lưu lại, rồi bấm "Thay file Word" và chọn file vừa sửa (dãy, phòng đang dùng mẫu giữ nguyên).' :
    'File Word được đổi sang Google Docs để app điền được. Mẫu lưu trong thư mục 00_HeThong/Templates.') + '</div></div></div>' +`, 'ghi chú mẫu');
js = patch(js, `Mở mẫu trên Google Docs (hoặc Word trước khi tải lên), gõ đúng mã`, `' + (CLOUD ? 'Mở file Word của mẫu' : 'Mở mẫu trên Google Docs (hoặc Word trước khi tải lên)') + ', gõ đúng mã`, 'hướng dẫn trường trộn');
js = patch(js, "toast('Đang tạo mẫu trên Google Docs…');", "toast(CLOUD ? 'Đang tạo mẫu…' : 'Đang tạo mẫu trên Google Docs…');", 'toast tạo mẫu');
js = patch(js, `'Đã tạo mẫu. Bấm "Sửa trên Google Docs" để chỉnh lời văn.'`, `CLOUD ? 'Đã tạo mẫu. Bấm "Tải file Word" để chỉnh lời văn.' : 'Đã tạo mẫu. Bấm "Sửa trên Google Docs" để chỉnh lời văn.'`, 'đã tạo mẫu');
js = patch(js, "$('#tpl-link', el).onclick = function () {", "if ($('#tpl-link', el)) $('#tpl-link', el).onclick = function () {", 'nút link có thể không có');
js = patch(js, "toast('Đang tải lên và đổi sang Google Docs…');", "toast(CLOUD ? 'Đang tải file Word lên…' : 'Đang tải lên và đổi sang Google Docs…');", 'toast tải mẫu');
js = patch(js, "if (!confirm('Bỏ mẫu này khỏi app? File Google Docs vẫn còn trong Drive.')) return;", "if (!confirm(CLOUD ? 'Xoá mẫu này khỏi app?' : 'Bỏ mẫu này khỏi app? File Google Docs vẫn còn trong Drive.')) return;", 'xác nhận xoá mẫu');
js = patch(js, "    $$('[data-tdel]', el).forEach(function (b) {", `    $$('[data-trep]', el).forEach(function (inp) {
      inp.onchange = function () {
        var f = this.files[0]; this.value = ''; if (!f) return;
        if (f.size > 8 * 1024 * 1024) return toast('File Word tối đa 8MB.', 'err');
        if (!/[.]docx$/i.test(f.name)) return toast('Chọn file Word dạng .docx.', 'err');
        var rd = new FileReader();
        rd.onload = function () {
          toast('Đang tải file Word lên…');
          after(call('templates.save', { TemplateKey: inp.getAttribute('data-trep'), Name: inp.getAttribute('data-tname'), base64: rd.result }), 'Đã thay file Word của mẫu.');
        };
        rd.readAsDataURL(f);
      };
    });
    $$('[data-tdel]', el).forEach(function (b) {`, 'thay file Word của mẫu');


// Cấu hình → Nhắc việc: tự xoá giấy tờ tuỳ thân (chỉ app mới).
js = patch(js, "toast('Đã lưu cấu hình nhắc việc.', 'ok'); }).catch(fail);\n    };\n  };",
  `toast('Đã lưu cấu hình nhắc việc.', 'ok'); }).catch(fail);
    };
    if (CLOUD) idDocCard(el);
  };
  /** Số ngày hồ sơ đăng ký qua link được chờ duyệt (mặc định 7; '0' = không tự từ chối). */
  function ikDays() { var v = S.boot.settings.INTAKE_PENDING_DAYS; return v == null || String(v).trim() === '' ? '7' : String(v); }
  /** Tự xoá ảnh giấy tờ tuỳ thân của khách đã rời đi, chạy 1 ngày cố định mỗi tháng lúc 2 giờ sáng. */
  function idDocCard(el) {
    var s = S.boot.settings, m0 = String(s.ID_DOC_RETENTION_MONTHS || '0'), d0 = String(s.ID_DOC_PURGE_DAY || '1'), k0 = ikDays();
    var kdays = [0, 3, 7, 14, 30];
    if (kdays.indexOf(+k0) < 0) kdays.push(+k0);
    var months = [0, 3, 6, 12, 24, 36];
    if (months.indexOf(+m0) < 0) months.push(+m0);
    var box = document.createElement('div'); box.className = 'row g-3 mt-1';
    box.innerHTML = '<div class="col-12 col-xl-8"><div class="card"><div class="card-header"><i class="bi bi-shield-lock"></i> Tự xoá giấy tờ tuỳ thân</div><div class="card-body">' +
      '<div class="small text-muted mb-3">Áp dụng cho ảnh CCCD, giấy kết hôn, khai sinh, giấy tờ khác của khách <b>không còn hợp đồng đặt cọc / đang thuê</b>, tính từ ngày khách rời đi. ' +
      'Ảnh phòng, ảnh bàn giao nhận / trả phòng, hợp đồng đã ký, tạm trú, hoá đơn điện nước, chứng từ chi phí <b>luôn được giữ</b>.</div>' +
      '<div class="row g-2"><div class="col-12 col-md-6"><label class="form-label small mb-1" for="pg-months">Giữ giấy tờ sau ngày khách rời đi</label><select class="form-select" id="pg-months">' +
      months.map(function (n) { return '<option value="' + n + '"' + (String(n) === m0 ? ' selected' : '') + '>' + (n ? n + ' tháng rồi xoá' : 'Không tự xoá') + '</option>'; }).join('') + '</select></div>' +
      '<div class="col-12 col-md-6"><label class="form-label small mb-1" for="pg-day">Ngày chạy xoá mỗi tháng (lúc 2 giờ sáng)</label><select class="form-select" id="pg-day">' +
      Array.apply(null, Array(28)).map(function (_, i) { return '<option value="' + (i + 1) + '"' + (String(i + 1) === d0 ? ' selected' : '') + '>Ngày ' + (i + 1) + '</option>'; }).join('') + '</select></div>' +
      '<div class="col-12"><label class="form-label small mb-1" for="pg-ik">Hồ sơ khách tự đăng ký qua link mà không duyệt</label><select class="form-select" id="pg-ik">' +
      kdays.map(function (n) { return '<option value="' + n + '"' + (String(n) === k0 ? ' selected' : '') + '>' + (n ? 'Chờ quá ' + n + ' ngày thì tự từ chối, xoá ảnh' : 'Không tự từ chối (giữ đến khi bạn duyệt / từ chối)') + '</option>'; }).join('') + '</select>' +
      '<div class="form-text">Ảnh giấy tờ của hồ sơ bị từ chối, link bị khoá hoặc hết hạn được xoá hẳn lúc 2 giờ sáng hôm sau.</div></div></div>' +
      '<div id="pg-preview" class="mt-3 small"></div></div><div class="card-footer bg-white text-end"><button class="btn btn-primary" id="pg-save">Lưu</button></div></div></div>';
    el.appendChild(box);
    var val = function () { return { months: $('#pg-months', box).value, day: $('#pg-day', box).value, ik: $('#pg-ik', box).value }; };
    var preview = function () {
      var out = $('#pg-preview', box), v = val();
      if (v.months === '0') { out.innerHTML = '<div class="text-muted">Tự xoá giấy tờ khách đã rời đi đang tắt: giấy tờ chỉ bị xoá khi bạn bấm xoá trong app.</div>' +
        (v.ik !== k0 ? '<div class="text-warning mt-1">Chưa lưu: bấm Lưu để áp dụng.</div>' : ''); return; }
      out.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Đang tính…';
      call('idDocs.preview', v, { silent: true }).then(function (r) {
        out.innerHTML = '<div class="mb-2">Lần xoá tới: <b>' + dmy(r.nextRun) + '</b> lúc 2 giờ sáng. ' +
          (r.tenants.length ? 'Theo số đang chọn sẽ xoá <b>' + r.files + ' ảnh</b> của <b>' + r.tenants.length + ' khách</b>:' : 'Theo số đang chọn chưa có khách nào đến hạn xoá.') + '</div>' +
          (r.tenants.length ? '<div class="table-wrap"><table class="table table-sm mb-0"><thead><tr><th>Khách</th><th>Rời đi</th><th>Đến hạn xoá</th><th class="text-end">Số ảnh</th></tr></thead><tbody>' +
            r.tenants.map(function (t) { return '<tr><td>' + esc(t.FullName) + '</td><td>' + esc(t.leftDate) + '</td><td>' + esc(t.dueDate) + '</td><td class="text-end">' + t.files + '</td></tr>'; }).join('') +
            '</tbody></table></div>' : '') +
          '<div class="text-muted mt-2">Ảnh đã xoá không khôi phục được. Muốn giữ của ai, hãy tải ảnh về trước ngày xoá. Mỗi lần xoá đều ghi vào nhật ký.</div>' +
          (val().months !== m0 || val().day !== d0 || val().ik !== k0 ? '<div class="text-warning mt-1">Chưa lưu: bấm Lưu để áp dụng.</div>' : '');
      }).catch(function (e) { out.innerHTML = '<div class="text-danger">' + esc(e.message) + '</div>'; });
    };
    $('#pg-months', box).onchange = preview; $('#pg-day', box).onchange = preview; $('#pg-ik', box).onchange = preview;
    $('#pg-save', box).onclick = function () {
      var v = val();
      call('settings.save', { ID_DOC_RETENTION_MONTHS: v.months, ID_DOC_PURGE_DAY: v.day, INTAKE_PENDING_DAYS: v.ik }).then(function (st) {
        S.boot.settings = st; m0 = v.months; d0 = v.day; k0 = v.ik;
        toast((v.months === '0' ? 'Đã tắt tự xoá giấy tờ khách đã rời đi.' : 'Đã lưu: tự xoá sau ' + v.months + ' tháng, chạy ngày ' + v.day + ' hằng tháng.') +
          (v.ik === '0' ? ' Hồ sơ đăng ký chờ duyệt: không tự từ chối.' : ' Hồ sơ đăng ký chờ quá ' + v.ik + ' ngày tự từ chối.'), 'ok'); preview();
      }).catch(fail);
    };
    preview();
  }`, 'tự xoá giấy tờ tuỳ thân');


// Tải file lên: báo đúng lý do lỗi (trước đây chỉ hiện "Đã tải lên 0/1 file.").
js = patch(js, `  function putR2(url, blob, type) {
    return fetch(url, { method: 'PUT', headers: { 'Content-Type': type }, body: blob }).then(function (r) {
      if (!r.ok) throw new Error('Tải ảnh lên kho lưu trữ lỗi ' + r.status + '.');
    });
  }`, `  function putR2(url, blob, type) {
    return fetch(url, { method: 'PUT', headers: { 'Content-Type': type }, body: blob }).then(function (r) {
      if (r.ok) return;
      return r.text().catch(function () { return ''; }).then(function (t) {
        var code = (/<Code>([^<]+)<\\/Code>/.exec(t) || [])[1] || '';
        throw new Error('Kho ảnh R2 từ chối (lỗi ' + r.status + (code ? ' ' + code : '') + ').' +
          (r.status === 403 ? ' Kiểm tra khoá R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY của Worker.' : r.status === 404 ? ' Kiểm tra tên bucket nhatro-files.' : ''));
      });
    }, function () {
      throw new Error(navigator.onLine === false ? 'Mất mạng, chưa gửi được ảnh.' :
        'Trình duyệt bị chặn khi gửi ảnh lên kho R2. Thường do bucket nhatro-files chưa cài CORS cho ' + location.origin + ' (cho phép PUT, GET và header Content-Type).');
    });
  }
  /** Câu báo kết quả tải lên, kèm lý do lỗi đầu tiên nếu có file hỏng. */
  function upMsg(res, total, noun) {
    var n = res.filter(Boolean).length;
    if (n === total) return 'Đã tải lên ' + n + '/' + total + ' ' + noun + '.';
    return 'Chỉ tải lên được ' + n + '/' + total + ' ' + noun + '. Lý do: ' + ((res.errors || [])[0] || 'không rõ') ;
  }`, 'putR2 báo lỗi rõ');
js = patch(js, `    var results = [];
    function worker() {`, `    var results = []; results.errors = [];
    function worker() {`, 'uploadFiles gom lỗi');
js = patch(js, `function (e) { results[job.i] = null; onEach && onEach(job.i, 'lỗi: ' + e.message); })`,
  `function (e) { results[job.i] = null; results.errors.push(e.message); onEach && onEach(job.i, 'lỗi: ' + e.message); })`, 'uploadFiles ghi lỗi');
js = patch(js, `toast('Đã tải lên ' + ok + '/' + files2.length + ' ảnh.', ok === files2.length ? 'ok' : 'err');`,
  `toast(upMsg(res, files2.length, 'ảnh'), ok === files2.length ? 'ok' : 'err');`, 'toast ảnh phòng');
js = patch(js, `            toast('Đã tải lên ' + n + '/' + list.length + ' file.', n === list.length ? 'ok' : 'err');
            filesBox(box, entityType, entityId, docTypes, canEdit);`,
  `            toast(upMsg(res, list.length, 'file'), n === list.length ? 'ok' : 'err', n === list.length ? 0 : 15000);
            // không file nào lên được: giữ nguyên dòng lỗi từng file để người dùng đọc
            if (n) filesBox(box, entityType, entityId, docTypes, canEdit); else up.classList.add('text-danger');`, 'toast file đính kèm');
js = patch(js, "toast('Đã thay ảnh, ảnh cũ vào thùng rác Drive.', 'ok');", "toast(CLOUD ? 'Đã thay ảnh. Ảnh cũ vào thùng rác của app.' : 'Đã thay ảnh, ảnh cũ vào thùng rác Drive.', 'ok');", 'toast thay ảnh');
js = patch(js, "if (!res[0]) return toast('Tải logo thất bại.', 'err');", "if (!res[0]) return toast('Tải logo thất bại. ' + (res.errors[0] || ''), 'err', 15000);", 'toast logo');
// Form khách: ảnh chọn trước khi bấm Lưu → trước đây lỗi bị nuốt, chỉ thấy "Đã lưu khách".
js = patch(js, `          var docs = Object.keys(queued);
          return docs.reduce(function (p, doc) {
            return p.then(function () { return uploadFiles(queued[doc], { entityType: 'TENANT', entityId: res.tenant.TenantID, docType: doc }, function () {}); });
          }, Promise.resolve()).then(function () { return res; });
        }).then(function (res) {
          toast('Đã lưu khách ' + res.tenant.FullName + '.', 'ok'); redrawView();`, `          var docs = Object.keys(queued), bad = 0, total = 0, why = '';
          return docs.reduce(function (p, doc) {
            return p.then(function () { return uploadFiles(queued[doc], { entityType: 'TENANT', entityId: res.tenant.TenantID, docType: doc }, function () {}).then(function (r) {
              total += r.length; bad += r.length - r.filter(Boolean).length; why = why || r.errors[0] || '';
            }); });
          }, Promise.resolve()).then(function () { res.upBad = bad; res.upTotal = total; res.upWhy = why; return res; });
        }).then(function (res) {
          if (res.upBad) toast('Đã lưu khách ' + res.tenant.FullName + ' nhưng ' + res.upBad + '/' + res.upTotal + ' ảnh giấy tờ CHƯA tải lên được. Lý do: ' + res.upWhy, 'err', 20000);
          else toast('Đã lưu khách ' + res.tenant.FullName + (res.upTotal ? ', đã tải lên ' + res.upTotal + ' ảnh giấy tờ.' : '.'), 'ok'); redrawView();`, 'form khách báo lỗi ảnh');
js = patch(js, `        return p.then(function () { return uploadFiles(u.files, { entityType: 'TENANT', entityId: u.tid, docType: u.doc }, function () {}); });
      }, Promise.resolve()).then(function () { return out; });`, `        return p.then(function () { return uploadFiles(u.files, { entityType: 'TENANT', entityId: u.tid, docType: u.doc }, function () {}).then(function (r) {
          var b = r.length - r.filter(Boolean).length; if (b) toast(b + ' ảnh giấy tờ chưa tải lên được. Lý do: ' + r.errors[0] + ' Mở lại hồ sơ khách để thêm ảnh.', 'err', 20000);
        }); });
      }, Promise.resolve()).then(function () { return out; });`, 'người ở cùng báo lỗi ảnh');
js = patch(js, "if (r[0]) delete P3.files[j.room + '|' + j.doc]; else toast('Tải ảnh hoá đơn phòng ' + j.room + ' lỗi.', 'err');",
  "if (r[0]) delete P3.files[j.room + '|' + j.doc]; else toast('Tải ảnh hoá đơn phòng ' + j.room + ' lỗi: ' + (r.errors[0] || ''), 'err', 15000);", 'toast ảnh hoá đơn');
js = patch(js, "var n = res.filter(Boolean).length; if (n < picked.length) toast('Tải ảnh: ' + n + '/' + picked.length + ' thành công.', 'err');",
  "var n = res.filter(Boolean).length; if (n < picked.length) toast(upMsg(res, picked.length, 'ảnh chứng từ'), 'err', 15000);", 'toast chứng từ');
js = patch(js, `  function toast(msg, kind) {
    var el = document.createElement('div');
    el.className = 'toast-msg ' + (kind || '');
    el.textContent = msg;
    $('#toast-wrap').appendChild(el);
    setTimeout(function () { el.remove(); }, kind === 'err' ? 6000 : 3000);`, `  function toast(msg, kind, ms) {
    var el = document.createElement('div');
    el.className = 'toast-msg ' + (kind || '');
    el.textContent = msg; el.title = 'Bấm để đóng'; el.onclick = function () { el.remove(); };
    $('#toast-wrap').appendChild(el);
    setTimeout(function () { el.remove(); }, ms || (kind === 'err' ? 6000 : 3000));`, 'toast giữ lâu hơn khi lỗi');

// Ô tiền hoá đơn + nút ảnh: máy chữ to thì nút xuống dòng dưới ô tiền thay vì ép ô tiền quá hẹp.
js = patch(js, `'<div class="d-flex gap-2 align-items-center"><div class="input-group input-group-sm"><input class="form-control money-input text-end"`,
  `'<div class="d-flex flex-wrap gap-2 align-items-center"><div class="input-group input-group-sm" style="flex:1 1 9rem;width:auto"><input class="form-control money-input text-end"`, 'ô tiền hoá đơn co giãn');

// Đăng ký qua link: nói rõ ảnh của hồ sơ không duyệt bị xoá khi nào.
js = patch(js, "'Link tự khoá khi khách bấm Gửi hoặc hết hạn. Hồ sơ khách gửi chờ anh/chị duyệt rồi mới vào danh bạ khách.</div>' +",
  "'Link tự khoá khi khách bấm Gửi hoặc hết hạn. Hồ sơ khách gửi chờ anh/chị duyệt rồi mới vào danh bạ khách.' +\n" +
  "      (CLOUD ? ' Ảnh giấy tờ của link hết hạn, bị khoá hoặc bị từ chối được xoá hẳn lúc 2 giờ sáng hôm sau; ' + (ikDays() === '0' ? 'hồ sơ chờ duyệt được giữ đến khi anh/chị xử lý.' : 'hồ sơ chờ quá ' + ikDays() + ' ngày không duyệt sẽ tự từ chối') + ' (đổi ở Cấu hình → Nhắc việc).' : '') + '</div>' +", 'ghi chú xoá ảnh link đăng ký');
js = patch(js, "Ảnh khách gửi sẽ vào thùng rác Drive.", "' + (CLOUD ? 'Ảnh khách gửi sẽ bị xoá hẳn lúc 2 giờ sáng.' : 'Ảnh khách gửi sẽ vào thùng rác Drive.') + '", 'từ chối: xoá ảnh');

// Điện thoại không thấy thanh bên → hiện phiên bản dưới "Đăng xuất" trong menu tài khoản và trong trang Tài khoản.
js = patch(js, `li('#account', 'person', 'Tài khoản', ' data-nav="account"') + li('#', 'box-arrow-right', 'Đăng xuất', ' data-act="logout"');`,
  `li('#account', 'person', 'Tài khoản', ' data-nav="account"') + li('#', 'box-arrow-right', 'Đăng xuất', ' data-act="logout"') +
      '<li><div class="dropdown-item-text small text-muted" id="menu-ver">' + verHtml(b) + '</div></li>';`, 'phiên bản trong menu tài khoản');
js = patch(js, `    var same = b.version === UI_VERSION;
    $('#app-ver').innerHTML = same ? 'Phiên bản ' + esc(UI_VERSION) :
      '<span class="ver-warn" title="Giao diện và Apps Script khác phiên bản">Giao diện v' + esc(UI_VERSION) + ' · Máy chủ v' + esc(b.version || '?') + '</span>';`,
  `    $('#app-ver').innerHTML = verHtml(b);`, 'phiên bản dùng chung');
js = patch(js, `  VIEWS.account = function (el) {`, `  /** Dòng phiên bản: khớp → "Phiên bản x"; lệch → cảnh báo giao diện / máy chủ khác nhau. */
  function verHtml(b) {
    return b.version === UI_VERSION ? 'Phiên bản ' + esc(UI_VERSION) :
      '<span class="ver-warn" title="Giao diện và máy chủ khác phiên bản">Giao diện v' + esc(UI_VERSION) + ' · Máy chủ v' + esc(b.version || '?') + '</span>';
  }
  VIEWS.account = function (el) {`, 'hàm verHtml');
js = patch(js, `      '<button class="btn btn-outline-danger btn-sm mt-3" data-act="logout"><i class="bi bi-box-arrow-right"></i> Đăng xuất</button></div></div></div>' +`,
  `      '<button class="btn btn-outline-danger btn-sm mt-3" data-act="logout"><i class="bi bi-box-arrow-right"></i> Đăng xuất</button>' +
      '<div class="small text-muted mt-3 acc-ver"><i class="bi bi-info-circle"></i> ' + verHtml(S.boot) + '</div></div></div></div>' +`, 'phiên bản trong trang tài khoản');

// Watermark: logo trên R2 là địa chỉ khác trang → vẽ thẳng lên canvas làm canvas "bẩn", toDataURL báo lỗi SecurityError
// sau khi đã bật thanh tải → thanh vàng nháy mãi. Tải logo bằng fetch (CORS bucket cho GET) thành blob rồi mới vẽ; mọi lỗi đều tắt thanh tải.
js = patch(js, `    var text = (S.boot.settings.WATERMARK_TEXT || S.boot.settings.APP_NAME || '').toUpperCase();`,
  `    var text = wmText(S.boot.settings.WATERMARK_TEXT), wmNote = '';`, 'watermark: ghi chú logo');
js = patch(js, `      var img = new Image(); img.onload = function () { resolve(img); }; img.onerror = function () { resolve(null); }; img.src = S.boot.logo;
    });`, `      var img = new Image(), url = '';
      img.onload = function () { resolve(img); }; img.onerror = function () { wmNote = wmNote || 'file logo không mở được'; resolve(null); };
      if (!CLOUD || /^data:/.test(S.boot.logo)) { img.src = S.boot.logo; return; }
      // link logo lúc mở app chỉ sống 5 phút → xin link mới rồi tải về máy (không làm bẩn canvas)
      var lid = S.boot.settings.LOGO_FILE_ID;
      (lid ? call('files.url', { fileId: lid }, { silent: true }).then(function (r) { return r.url; }, function () { return S.boot.logo; }) : Promise.resolve(S.boot.logo))
        .then(function (u) { return fetch(u); })
        .then(function (r) { if (!r.ok) throw new Error('lỗi ' + r.status); return r.blob(); })
        .then(function (bl) { url = URL.createObjectURL(bl); img.src = url; }, function (e) { wmNote = 'không tải được logo (' + e.message + ')'; resolve(null); });
    });`, 'watermark: tải logo không làm bẩn canvas');
js = patch(js, `      busy(true);
      return uploadOne({ entityType: 'SYSTEM', entityId: 'WATERMARK', docType: 'WATERMARK', base64: canvas.toDataURL('image/png'), mimeType: 'image/png', seq: 1 }, { silent: true })`,
  `      var png;
      try { png = canvas.toDataURL('image/png'); } catch (e) {
        // phòng hờ: không lấy được ảnh có logo thì vẽ lại chỉ có chữ
        canvas = drawWatermark(text, null); png = canvas.toDataURL('image/png');
        toast('Không đọc được logo, watermark tạm chỉ có chữ.', 'err');
      }
      busy(true);
      return Promise.resolve().then(function () { return uploadOne({ entityType: 'SYSTEM', entityId: 'WATERMARK', docType: 'WATERMARK', base64: png, mimeType: 'image/png', seq: 1 }, { silent: true }); })`, 'watermark: tắt thanh tải khi lỗi');
js = patch(js, "App vẽ ảnh watermark mờ từ logo và chữ ở trên, lưu vào Drive để in chìm lên PDF hoá đơn.",
  "App vẽ ảnh watermark mờ từ logo và chữ ở trên, ' + (CLOUD ? 'lưu trong kho ảnh của app' : 'lưu vào Drive') + ' để in chìm lên PDF hoá đơn.", 'watermark: chữ Drive');
js = patch(js, "App nhớ tạm cấu hình (dãy, phòng, bảng giá) để chạy nhanh. Sửa tay trên Google Sheets xong thì bấm nút này để app đọc lại ngay.",
  "' + (CLOUD ? 'Nếu thấy dãy, phòng, bảng giá chưa cập nhật (ví dụ vừa sửa trên máy khác), bấm nút này để tải lại.' : 'App nhớ tạm cấu hình (dãy, phòng, bảng giá) để chạy nhanh. Sửa tay trên Google Sheets xong thì bấm nút này để app đọc lại ngay.') + '", 'dữ liệu: chữ Sheets');
js = patch(js, `<i class="bi bi-arrow-repeat"></i> Đọc lại dữ liệu từ Sheet</button>`, `<i class="bi bi-arrow-repeat"></i> ' + (CLOUD ? 'Tải lại cấu hình' : 'Đọc lại dữ liệu từ Sheet') + '</button>`, 'dữ liệu: nút');

// Watermark: sau khi tạo, trang vẽ lại làm ô xem trước trống trơn (tưởng lỗi). Ô xem trước giờ hiện đúng ảnh watermark đang lưu;
// watermark chép từ app cũ (còn trên Drive, chưa có trong kho R2) thì báo "cần tạo lại".
js = patch(js, `<span class="badge ' + (s.WATERMARK_PAID_ID ? 'text-bg-success">Watermark: đã có' : 'text-bg-secondary">Watermark: chưa có') + '</span>`,
  `<span id="wm-badge" class="badge ' + (s.WATERMARK_PAID_ID ? 'text-bg-success">Watermark: đã có' : 'text-bg-secondary">Watermark: chưa có') + '</span>`, 'watermark: id huy hiệu');
js = patch(js, `'<canvas id="wm-preview" class="d-block mt-2 border rounded" style="width:120px"></canvas></div></div>' +`,
  `'<img id="wm-img" class="d-none mt-2 border rounded" style="width:120px;background:#fff" alt="Watermark đang dùng">' +
      '<canvas id="wm-preview" class="d-none mt-2 border rounded" style="width:120px"></canvas></div></div>' +`, 'watermark: ảnh xem trước');
js = patch(js, `    $('#wm-make').onclick = function () { makeWatermarks().then(function () { CFG.system(el); }).catch(fail); };`,
  `    $('#wm-make').onclick = function () { makeWatermarks().then(function () { CFG.system(el); }).catch(fail); };
    (function (id) {
      if (!CLOUD || !id) return;
      delete S.thumbs[id];   // link xem 5 phút: lấy mới mỗi lần mở
      loadThumbs([id]).then(function () {
        var u = S.thumbs[id], im = $('#wm-img', el), bd = $('#wm-badge', el);
        if (u && im) { im.src = u; im.classList.remove('d-none'); im.classList.add('d-block'); }
        else if (bd) { bd.className = 'badge text-bg-warning'; bd.textContent = 'Watermark: bản cũ trên Drive, cần bấm Tạo lại'; }
      });
    })(s.WATERMARK_PAID_ID);`, 'watermark: hiện ảnh đang lưu');
js = patch(js, `var prev = $('#wm-preview'); if (prev) { prev.width = 248; prev.height = 351; prev.getContext('2d').drawImage(canvas, 0, 0, 248, 351); }`,
  `var prev = $('#wm-preview'); if (prev) { prev.width = 248; prev.height = 351; prev.getContext('2d').drawImage(canvas, 0, 0, 248, 351); prev.classList.remove('d-none'); prev.classList.add('d-block'); var oi = $('#wm-img'); if (oi) oi.classList.add('d-none'); }`, 'watermark: xem trước khi đang tạo');

// Watermark: báo rõ đã dùng chữ gì, có logo hay không (và vì sao không).
js = patch(js, "toast('Đã tạo watermark.', 'ok'); }, function (e) { busy(false); throw e; });",
  "toast('Đã tạo watermark: ' + (text ? 'chữ \"' + text + '\"' : 'chỉ logo, ở giữa') + (logo ? (text ? ' + logo.' : '.') : wmNote ? ', KHÔNG có logo: ' + wmNote + '.' : S.boot.logo ? ', KHÔNG có logo (không đọc được ảnh logo).' : ', chưa có logo.'), logo || !S.boot.logo ? 'ok' : 'err', 12000); }, function (e) { busy(false); throw e; });", 'watermark: báo kết quả');

// Logo: lưu 1 bản trong máy (data URL, theo đường dẫn file trên R2) → hiện ngay, không hết hạn sau 5 phút,
// vẽ watermark được như app cũ. Đổi logo thì đường dẫn đổi → tự tải lại.
js = patch(js, `    if (b.logo) {
      ['#side-logo', '#login-logo'].forEach(function (s) { $(s).innerHTML = '<img src="' + b.logo + '" alt="">'; });`,
  `    if (CLOUD && b.logo && !/^data:/.test(b.logo)) {
      var lk = b.logo.split('?')[0], lc = null;
      try { lc = JSON.parse(store.get('bh_logo') || 'null'); } catch (e) { lc = null; }
      if (lc && lc.k === lk && lc.d) b.logo = lc.d;
      else {
        var lsrc = b.logo;
        fetch(lsrc).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(readAsDataUrl).then(function (d) {
          store.set('bh_logo', JSON.stringify({ k: lk, d: d }));
          if (S.boot && S.boot.logo === lsrc) { S.boot.logo = d; ['#side-logo', '#login-logo'].forEach(function (x) { var im = $(x + ' img'); if (im) im.src = d; }); }
        }).catch(function () { /* giữ link tạm */ });
      }
    }
    if (b.logo) {
      ['#side-logo', '#login-logo'].forEach(function (s) { $(s).innerHTML = '<img src="' + b.logo + '" alt="">'; });`, 'logo lưu trong máy');
js = patch(js, `  function showLogin() {`, `  function showLogin() {
    if (CLOUD) { try { var lc0 = JSON.parse(store.get('bh_logo') || 'null'); if (lc0 && lc0.d && !$('#login-logo img')) $('#login-logo').innerHTML = '<img src="' + lc0.d + '" alt="">'; } catch (e) { /* bỏ qua */ } }`, 'logo màn đăng nhập');
// Watermark: mẫu xem trước vẽ ngay khi mở trang và đổi theo chữ đang gõ (logo lấy từ bản lưu trong máy).
js = patch(js, `    (function (id) {
      if (!CLOUD || !id) return;`, `    var wmSample = function () {
      var cv = $('#wm-preview', el), inp = $('#f-WATERMARK_TEXT', el); if (!cv) return;
      var t = wmText(inp ? inp.value : S.boot.settings.WATERMARK_TEXT);
      var draw = function (logo) {
        var c = drawWatermark(t, logo); cv.width = 248; cv.height = 351;
        var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 248, 351); g.drawImage(c, 0, 0, 248, 351);
        cv.classList.remove('d-none'); cv.classList.add('d-block');
        var tt = t || (logo ? '' : wmText(S.boot.settings.APP_NAME));
        if (tt !== t) { c = drawWatermark(tt, null); g.clearRect(0, 0, 248, 351); g.fillRect(0, 0, 248, 351); g.drawImage(c, 0, 0, 248, 351); }
        var cap = $('#wm-cap', el); if (cap) cap.textContent = 'Mẫu: ' + (tt ? '"' + tt + '"' + (logo ? ' + logo' : '') : 'chỉ logo, ở giữa') + (logo ? '' : S.boot.logo ? ' (đang tải logo…)' : ' (chưa có logo)');
      };
      if (S.boot.logo && /^data:/.test(S.boot.logo)) { var li = new Image(); li.onload = function () { draw(li); }; li.onerror = function () { draw(null); }; li.src = S.boot.logo; }
      else draw(null);
    };
    if (CLOUD) {
      wmSample();
      ['#f-WATERMARK_TEXT', '#f-WATERMARK_ANGLE', '#f-WATERMARK_OPACITY'].forEach(function (x) { var wi = $(x, el); if (wi) wi.addEventListener('input', wmSample); });
    }
    (function (id) {
      if (!CLOUD || !id) return;`, 'watermark: mẫu xem trước trực tiếp');
js = patch(js, `        if (u && im) { im.src = u; im.classList.remove('d-none'); im.classList.add('d-block'); }`,
  `        if (u && im) { im.src = u; }   // ảnh đã lưu: chỉ để kiểm tra còn trong kho, ô hiện là mẫu trực tiếp`, 'watermark: ảnh lưu không che mẫu');
js = patch(js, `'<canvas id="wm-preview" class="d-none mt-2 border rounded" style="width:120px"></canvas></div></div>' +`,
  `'<canvas id="wm-preview" class="d-none mt-2 border rounded" style="width:120px;background:#fff"></canvas><div class="small text-muted mt-1" id="wm-cap"></div></div></div>' +`, 'watermark: chú thích mẫu');

// Chữ watermark để trống → chỉ in logo, to, nghiêng, ở giữa (không lấy tên hệ thống thay chữ). Không có cả logo lẫn chữ thì mới dùng tên hệ thống.
js = patch(js, `  function drawWatermark(text, logoImg) {`, `  function wmText(v) { return String(v == null ? '' : v).trim().toUpperCase(); }
  function drawWatermark(text, logoImg) {
    if (!text && logoImg) {
      var c0 = document.createElement('canvas'); c0.width = 1240; c0.height = 1754;
      var g0 = c0.getContext('2d'); var o0 = wmOpt(); g0.translate(c0.width / 2, c0.height / 2); g0.rotate(-o0.angle * Math.PI / 180); g0.globalAlpha = o0.alpha;   // logo nghiêng như chữ, chính giữa trang
      var w0 = 820, h0 = w0 * logoImg.height / logoImg.width; if (h0 > 820) { w0 = w0 * 820 / h0; h0 = 820; }
      g0.drawImage(logoImg, -w0 / 2, -h0 / 2, w0, h0);
      return c0;
    }`, 'watermark: chỉ logo khi để trống chữ');
js = patch(js, `      var canvas = drawWatermark(text, logo);
      var prev`, `      if (!text && !logo) text = wmText(S.boot.settings.APP_NAME);
      var canvas = drawWatermark(text, logo);
      var prev`, 'watermark: không logo không chữ');
js = patch(js, `help: 'Sau khi đổi, bấm "Tạo lại watermark" bên dưới.' }`, `help: (CLOUD ? 'Để trống: chỉ in logo ở giữa. ' : '') + 'Sau khi đổi, bấm Lưu rồi "Tạo lại watermark" bên dưới.' }`, 'watermark: gợi ý để trống');

// Watermark: chỉnh độ nghiêng (0–90°, mặc định 30) và độ đậm nhạt (2–40%, mặc định 7%) ngay ở Cấu hình → Hệ thống.
js = patch(js, `    g.translate(c.width / 2, c.height / 2);
    g.rotate(-Math.PI / 6);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.globalAlpha = 0.07;`, `    var o = wmOpt();
    g.translate(c.width / 2, c.height / 2);
    g.rotate(-o.angle * Math.PI / 180);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.globalAlpha = o.alpha;`, 'watermark: nghiêng và độ mờ theo cài đặt');
js = patch(js, `var size = 150; while (g.measureText(text).width > 1500 && size > 60)`,
  `var maxW = 1100 + 450 * Math.sin(o.angle * Math.PI / 180); var size = 150; while (g.measureText(text).width > maxW && size > 40)`, 'watermark: chữ vừa trang theo góc');
js = patch(js, `  function wmText(v) {`, `  /** Góc nghiêng và độ đậm: lấy theo ô đang chỉnh (nếu đang mở Cấu hình) hoặc cài đặt đã lưu. */
  function wmOpt() {
    var st = (S.boot && S.boot.settings) || {}, ai = $('#f-WATERMARK_ANGLE'), oi = $('#f-WATERMARK_OPACITY');
    var a = parseFloat(ai ? ai.value : st.WATERMARK_ANGLE), op = parseFloat(oi ? oi.value : st.WATERMARK_OPACITY);
    if (!isFinite(a)) a = 30; if (!isFinite(op)) op = 7;
    return { angle: Math.max(0, Math.min(90, a)), alpha: Math.max(2, Math.min(40, op)) / 100 };
  }
  function wmText(v) {`, 'watermark: hàm đọc góc / độ đậm');
js = patch(js, `help: (CLOUD ? 'Để trống: chỉ in logo ở giữa. ' : '') + 'Sau khi đổi, bấm Lưu rồi "Tạo lại watermark" bên dưới.' }
    ];`, `help: (CLOUD ? 'Để trống: chỉ in logo ở giữa. ' : '') + 'Sau khi đổi, bấm Lưu rồi "Tạo lại watermark" bên dưới.' }
    ].concat(CLOUD ? [
      { name: 'WATERMARK_ANGLE', label: 'Độ nghiêng watermark (độ, 0 = nằm ngang)', type: 'number', col: 6, def: '30', attrs: 'min="0" max="90" step="5"' },
      { name: 'WATERMARK_OPACITY', label: 'Độ đậm watermark (%, càng nhỏ càng mờ)', type: 'number', col: 6, def: '7', attrs: 'min="2" max="40" step="1"' }
    ] : []);`, 'watermark: ô góc + độ đậm');

// b2.20: sắp xếp dãy theo tên (A→Z, số tự nhiên) ở mọi nơi; phòng theo thứ tự dãy rồi số phòng.
js = patch(js, `  function blockName(id) {`, `  function sortBoot() {
    var cmp = function (a, b) { return String(a).localeCompare(String(b), 'vi', { numeric: true, sensitivity: 'base' }); };
    S.boot.blocks.sort(function (a, b) { return cmp(a.BlockName || a.BlockID, b.BlockName || b.BlockID) || cmp(a.BlockID, b.BlockID); });
    var pos = {}; S.boot.blocks.forEach(function (b, i) { pos[b.BlockID] = i; });
    S.boot.rooms.sort(function (a, b) { return ((pos[a.BlockID] == null ? 1e9 : pos[a.BlockID]) - (pos[b.BlockID] == null ? 1e9 : pos[b.BlockID])) || cmp(a.RoomNo, b.RoomNo); });
  }
  function blockName(id) {`, 'sắp xếp: hàm sortBoot');
js = patch(js, `      S.boot = b;
      renderShell();`, `      S.boot = b; sortBoot();
      renderShell();`, 'sắp xếp: khi tải dữ liệu');
js = patch(js, `          if (i >= 0) S.boot.blocks[i] = saved; else S.boot.blocks.push(saved);
          toast('Đã lưu dãy.', 'ok');`, `          if (i >= 0) S.boot.blocks[i] = saved; else S.boot.blocks.push(saved);
          sortBoot(); toast('Đã lưu dãy.', 'ok');`, 'sắp xếp: sau khi lưu dãy');
js = patch(js, `    list.innerHTML = Object.keys(byBlock).map(function (bid) {`, `    var bpos = {}; S.boot.blocks.forEach(function (b, i) { bpos[b.BlockID] = i; });
    list.innerHTML = Object.keys(byBlock).sort(function (a, b) { return (bpos[a] == null ? 1e9 : bpos[a]) - (bpos[b] == null ? 1e9 : bpos[b]); }).map(function (bid) {`, 'sắp xếp: sơ đồ phòng theo dãy');
js = patch(js, `          if (i >= 0) S.boot.rooms[i] = saved; else S.boot.rooms.push(saved);`, `          if (i >= 0) S.boot.rooms[i] = saved; else S.boot.rooms.push(saved);
          sortBoot();`, 'sắp xếp: sau khi thêm phòng');

// b2.21: màn hình còn hiện bản nháp cũ (đã phát hành/huỷ ở tab hoặc máy khác) → tải lại danh sách, mở lại hoá đơn đúng trạng thái.
js = patch(js, `  function invById(id) {`, `  function invStale(id, issuing) {
    return function (e) {
      if (!/^Chỉ (sửa|xoá) được hoá đơn nháp/.test(String(e && e.message))) return fail(e);
      return loadInvoices().then(function () {
        drawInvoices();
        var v = invById(id), done = issuing && v && v.Status !== 'NHAP' && v.Status !== 'HUY';
        toast(done ? 'Hoá đơn này đã được phát hành trước đó. Danh sách đã tải lại.' : e.message + ' Danh sách đã tải lại.', done ? 'ok' : 'err');
        if (v) nextModal(function () { invoiceDetail(id); });
      });
    };
  }
  function invById(id) {`, 'hoá đơn: xử lý bản nháp cũ');
js = patch(js, `return call('invoices.deleteDraft', { InvoiceID: id, listBlock: P3.block }).then(function (d) { setInv(d); toast('Đã xoá nháp.', 'ok'); }).catch(fail);`,
  `return call('invoices.deleteDraft', { InvoiceID: id, listBlock: P3.block }).then(function (d) { setInv(d); toast('Đã xoá nháp.', 'ok'); }).catch(invStale(id));`, 'hoá đơn: xoá nháp cũ');
js = patch(js, `return save(root).then(function () { toast('Đã lưu nháp.', 'ok'); }).catch(fail);`,
  `return save(root).then(function () { toast('Đã lưu nháp.', 'ok'); }).catch(invStale(id));`, 'hoá đơn: lưu nháp cũ');
js = patch(js, `.then(function (r) { setInv(r); toast('Đã phát hành.', 'ok'); nextModal(function () { invoiceDetail(id); }); }).catch(fail);`,
  `.then(function (r) { setInv(r); toast('Đã phát hành.', 'ok'); nextModal(function () { invoiceDetail(id); }); }).catch(invStale(id, true));`, 'hoá đơn: phát hành nháp cũ');

// b2.24: tải nhầm loại giấy tờ (vd CCCD mặt trước ↔ Giấy khai sinh) → nút "Đổi loại" trên từng ảnh, không phải chụp lại.
js = patch(js, `(canEdit ? '<div class="actions">' + REP_BTN('data-frep', f.FileID) + '<button`,
  `(canEdit ? '<div class="actions">' + (CLOUD && docTypes.length > 1 ? '<button type="button" class="btn btn-light btn-sm" title="Đổi loại giấy tờ" data-ftype="' + esc(f.FileID) + '"><i class="bi bi-tag"></i></button>' : '') + REP_BTN('data-frep', f.FileID) + '<button`, 'file: nút đổi loại');
js = patch(js, `      $$('[data-fdel]', box).forEach(function (bt) {`, `      $$('[data-ftype]', box).forEach(function (bt) {
        bt.onclick = function () {
          var f = files.filter(function (x) { return x.FileID === bt.getAttribute('data-ftype'); })[0];
          var others = docTypes.filter(function (t) { return t !== f.DocType; });
          var ph = bt.closest('.photo'), open = $('select.ftype', ph);
          if (open) { ph.removeChild(open); return; }
          // chọn ngay trên ảnh (ảnh đang nằm trong hộp thoại hồ sơ khách nên không mở hộp thoại mới)
          var sel = document.createElement('select');
          sel.className = 'form-select form-select-sm ftype';
          sel.style.cssText = 'position:absolute;left:4px;right:4px;top:4px;z-index:3;font-size:12px;width:auto';
          sel.innerHTML = '<option value="">Đổi thành…</option>' + others.map(function (t) { return '<option value="' + t + '">' + esc(label(t)) + '</option>'; }).join('');
          ph.appendChild(sel); sel.focus();
          sel.onchange = function () {
            var to = sel.value; if (!to) return; sel.disabled = true;
            call('files.setDocType', { fileId: f.FileID, docType: to }).then(function () {
              toast('Đã chuyển sang ' + label(to) + '.', 'ok');
              filesBox(box, entityType, entityId, docTypes, canEdit);
            }).catch(function (e) { sel.disabled = false; fail(e); });
          };
        };
      });
      $$('[data-fdel]', box).forEach(function (bt) {`, 'file: đổi loại giấy tờ');

// b2.25: tải hết ảnh về một lần: ảnh phòng (đăng tin) và ảnh giấy tờ người ở. Ảnh đổi sang JPG để đăng Facebook / Zalo.
// Điện thoại: mở bảng Chia sẻ (Lưu ảnh / gửi Zalo); máy tính: 1 file .zip.
js = patch(js, `      if (!canEdit) return;
      $('#room-file').onchange = function () {`, `      if (CLOUD && files.length) addDownloadAll(box, files, String(r.RoomNo || r.RoomID), 'anh-phong-' + (r.RoomNo || r.RoomID), function () { return ''; });
      if (!canEdit) return;
      $('#room-file').onchange = function () {`, 'ảnh phòng: nút tải tất cả');
js = patch(js, `      $$('[data-doc]', box).forEach(function (inp) {`, `      if (CLOUD && files.length > 1) {
        var who = entityType === 'TENANT' && S.p2 ? (S.p2.tenants.filter(function (x) { return x.TenantID === entityId; })[0] || {}).FullName : '';
        addDownloadAll(box, files, who || entityId, (entityType === 'TENANT' ? 'giay-to-' : 'file-') + (who || entityId), function (f) { return label(f.DocType); });
      }
      $$('[data-doc]', box).forEach(function (inp) {`, 'giấy tờ: nút tải tất cả');
js = patch(js, `  function roomPhotos(r) {`, `  function slugVi(s) { return String(s || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\\w.-]+/g, '-').replace(/^-+|-+$/g, ''); }
  /** Thêm nút "Tải tất cả N file" vào cuối hộp ảnh. kindOf(f) = tên loại để đặt tên file (vd CCCD mặt trước). */
  function addDownloadAll(box, files, title, zipName, kindOf) {
    var dl = document.createElement('div');
    dl.className = 'd-flex flex-wrap gap-2 align-items-center mt-2';
    dl.innerHTML = '<button type="button" class="btn btn-outline-primary btn-sm dl-all"><i class="bi bi-download"></i> Tải tất cả ' + files.length + ' ' + (files.every(function (f) { return /^image\\//.test(f.MimeType || 'image/'); }) ? 'ảnh' : 'file') + '</button><span class="small text-muted dl-st"></span>';
    box.appendChild(dl);
    $('.dl-all', dl).onclick = function () { downloadAll(files, title, zipName, kindOf, this, $('.dl-st', dl)); };
  }
  /** Lấy file gốc từ R2 (ảnh đổi sang JPG); điện thoại có Chia sẻ file thì mở bảng chia sẻ, không thì gói .zip. */
  function downloadAll(files, title, zipName, kindOf, btn, st) {
    var say = function (t) { if (st) st.textContent = t; };
    var toJpg = function (blob) {
      return new Promise(function (ok, bad) {
        var u = URL.createObjectURL(blob), im = new Image();
        im.onload = function () {
          var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
          var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0);
          URL.revokeObjectURL(u); c.toBlob(function (b) { b ? ok(b) : bad(new Error('Không đổi được ảnh sang JPG.')); }, 'image/jpeg', 0.92);
        };
        im.onerror = function () { URL.revokeObjectURL(u); bad(new Error('Ảnh hỏng hoặc không đọc được.')); };
        im.src = u;
      });
    };
    var out = [], n = 0, seen = {};
    var fname = function (f, i, ext) {
      var k = slugVi(kindOf(f)), base = slugVi(title) + (k ? '-' + k : '');
      seen[base] = (seen[base] || 0) + 1;
      return base + (k && seen[base] === 1 ? '' : '-' + String(k ? seen[base] : i + 1).padStart(2, '0')) + ext;
    };
    btn.disabled = true; busy(true);
    return files.reduce(function (p, f, i) {
      return p.then(function () {
        say('Đang tải ' + (i + 1) + '/' + files.length + '…');
        return call('files.url', { fileId: f.FileID }, { silent: true })
          .then(function (x) { return fetch(x.url); })
          .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.blob(); })
          .then(function (b) {
            if (/^image\\//.test(b.type || f.MimeType || '')) return toJpg(b).then(function (j) { return new File([j], fname(f, i, '.jpg'), { type: 'image/jpeg' }); });
            var ext = (/\\.[a-z0-9]{2,5}$/i.exec(f.FileName || '') || ['.pdf'])[0];
            return new File([b], fname(f, i, ext), { type: b.type || f.MimeType || 'application/octet-stream' });
          })
          .then(function (file) { out.push(file); n++; })
          .catch(function (e) { console.warn('tải file', f.FileID, e); });
      });
    }, Promise.resolve()).then(function () {
      if (!out.length) throw new Error('Không tải được file nào. Kiểm tra mạng hoặc cấu hình CORS của R2.');
      var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
      if (touch && navigator.canShare && navigator.canShare({ files: out })) {
        say('');
        return navigator.share({ files: out, title: title })
          .then(function () { return 'share'; }, function (e) { if (e && e.name === 'AbortError') return 'cancel'; throw e; });
      }
      say('Đang nén .zip…');
      return loadScript(DOCX_LIBS[0]).then(function () {
        var zip = new window.JSZip();
        out.forEach(function (f) { zip.file(f.name, f); });
        return zip.generateAsync({ type: 'blob' });
      }).then(function (z) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(z); a.download = slugVi(zipName) + '.zip';
        document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
        return 'zip';
      });
    }).then(function (how) {
      say('');
      if (how === 'cancel') return;
      toast((how === 'zip' ? 'Đã tải file .zip gồm ' : 'Đã chuẩn bị ') + n + '/' + files.length + ' file' + (n < files.length ? ' (một số file lỗi, thử lại sau).' : '.'), n === files.length ? 'ok' : 'err');
    }).catch(function (e) { say(''); toast(e.message, 'err'); })
      .then(function () { btn.disabled = false; busy(false); });
  }
  function roomPhotos(r) {`, 'tải tất cả: hàm chung');

// b2.26: hợp đồng → tab Người ở: tải tất cả ảnh của cả phòng (giấy tờ mọi người ở + ảnh hợp đồng / nhận, trả phòng) trong 1 lần.
js = patch(js, `      '<div data-pane="people" class="d-none">' + membersOf(c.ContractID, true).map(function (m) {`,
  `      '<div data-pane="people" class="d-none">' + (CLOUD && has('ID_DOC_VIEW') ? '<div class="d-flex flex-wrap gap-2 align-items-center mb-2"><button type="button" class="btn btn-outline-primary btn-sm" id="cd-dl"><i class="bi bi-download"></i> Tải tất cả ảnh của phòng</button><span class="small text-muted" id="cd-dl-st"></span></div>' : '') + membersOf(c.ContractID, true).map(function (m) {`, 'hợp đồng: nút tải ảnh cả phòng');
js = patch(js, `    if ($('#cd-add-m', root)) $('#cd-add-m', root).onclick = function () { modal.hide(); nextModal(function () { addMemberForm(c); }); };`,
  `    if ($('#cd-add-m', root)) $('#cd-add-m', root).onclick = function () { modal.hide(); nextModal(function () { addMemberForm(c); }); };
    if ($('#cd-dl', root)) $('#cd-dl', root).onclick = function () {
      var btn = this, st = $('#cd-dl-st', root), people = membersOf(c.ContractID, true);
      st.textContent = 'Đang lấy danh sách ảnh…';
      Promise.all(people.map(function (m) {
        return call('files.list', { entityType: 'TENANT', entityId: m.TenantID }, { silent: true }).then(function (fs) {
          var who = tenantOf(m.TenantID).FullName;
          return fs.filter(function (f) { return TENANT_DOCS.indexOf(f.DocType) >= 0; }).map(function (f) { return Object.assign({ _who: who }, f); });
        });
      }).concat([call('files.list', { entityType: 'CONTRACT', entityId: c.ContractID }, { silent: true }).then(function (fs) {
        return fs.filter(function (f) { return ['HOPDONG-KY', 'PHULUC-KY', 'NHANPHONG', 'TRAPHONG'].indexOf(f.DocType) >= 0; });
      })])).then(function (lists) {
        var all = [].concat.apply([], lists);
        st.textContent = '';
        if (!all.length) return toast('Phòng này chưa có ảnh nào.', 'err');
        var rn = String((findRoom(c.RoomID) || {}).RoomNo || c.RoomID);
        return downloadAll(all, rn, 'anh-' + rn, function (f) { return (f._who ? f._who + ' ' : '') + docLabel(f.DocType); }, btn, st);
      }).catch(function (e) { st.textContent = ''; fail(e); });
    };`, 'hợp đồng: tải ảnh cả phòng');

// b2.27: bảng Báo cáo trên điện thoại: chữ không xuống dòng, cuộn ngang/dọc trong khung, cố định dòng tiêu đề và cột đầu; tháng ghi gọn "01/2026".
js = patch(js, `return '<tr' + (empty ? ' class="text-muted"' : '') + '><td>' + monthText(m.period) + '</td>`,
  `return '<tr' + (empty ? ' class="text-muted"' : '') + '><td>' + (CLOUD ? perLabel(m.period) : monthText(m.period)) + '</td>`, 'báo cáo: tháng ghi gọn');
js = patch(js, `    box.innerHTML = html;
    drawRevChart($('#rp-chart', box), d.months);`, `    box.innerHTML = html;
    if (CLOUD) $$('.table-responsive', box).forEach(function (w) { if ($('.rp-table', w)) w.classList.add('rp-scroll'); });
    drawRevChart($('#rp-chart', box), d.months);`, 'báo cáo: khung cuộn cố định tiêu đề');

// Thu gọn mã giao diện (bỏ chú thích, khoảng trắng, đổi tên biến cục bộ) để tải trang nhanh hơn. Bản đọc được vẫn ở src/.
{
  const m = /^<script>([\s\S]*)<\/script>\s*$/.exec(js.trim());
  if (!m) throw new Error('JavaScript.html không đúng dạng <script>…</script>');
  const min = esbuild.transformSync(m[1], { minify: true, target: 'es2017', charset: 'utf8', legalComments: 'none' }).code;
  js = '<script data-app>' + min.replace(/<\/script/gi, '<\\/script') + '</script>';
}
let index = read('Index.html').replace(/<\?!= include\('(\w+)'\); \?>/g, (_, n) => (n === 'JavaScript' ? js : read(n + '.html')));

// Nút "Ảnh … | Chụp" trên điện thoại: không cho co lại hay xuống dòng (chữ Chụp từng rớt xuống dưới icon).
index = patch(index, '.cam-pair:has(> label.d-none) { display: none !important; }',
  '.cam-pair:has(> label.d-none) { display: none !important; }\n.rp-scroll { max-height: 70vh; overflow: auto; }\n.rp-scroll .rp-table { min-width: 100%; width: max-content; }\n.rp-scroll .rp-table th, .rp-scroll .rp-table td { white-space: nowrap; padding: .45rem .7rem; }\n.rp-scroll .rp-table thead th { position: sticky; top: 0; z-index: 2; background: var(--bs-tertiary-bg, #f4f6f8); }\n.rp-scroll .rp-table tfoot td { position: sticky; bottom: 0; z-index: 2; background: var(--bs-tertiary-bg, #f4f6f8); }\n.rp-scroll .rp-table th:first-child, .rp-scroll .rp-table td:first-child { position: sticky; left: 0; z-index: 1; background: var(--bs-body-bg, #fff); box-shadow: 1px 0 0 var(--border, #dee2e6); }\n.rp-scroll .rp-table thead th:first-child, .rp-scroll .rp-table tfoot td:first-child { z-index: 3; background: var(--bs-tertiary-bg, #f4f6f8); }\n.dropdown-item-text .ver-warn, .acc-ver .ver-warn { color: #b54708; }\n.cam-pair { flex: 0 0 auto; flex-wrap: nowrap; max-width: 100%; }\n.cam-pair > .btn { white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: .3rem; }', 'nút Chụp không xuống dòng');
const APP_NAME = 'Quản lý phòng trọ';
const CONFIG_LOADER = `<script>document.write('<script src="config.js?t=' + Date.now() + '"><\\/script>');</script>`;
index = index
  .replace(/<\?= appName \?>/g, APP_NAME)
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '  <title>' + APP_NAME + '</title>\n' +
    '  <link rel="icon" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/icons/house-door-fill.svg">\n' +
    '  <!-- Tự sinh bởi cf/scripts/build-web.js từ src/ — đừng sửa trực tiếp -->')
  .replace('<script data-app>', CONFIG_LOADER + '\n<script>');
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
