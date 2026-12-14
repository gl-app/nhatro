/**
 * docx.js — Trộn dữ liệu vào file Word (.docx) mẫu, chạy ngay trong Worker (không cần Google Docs).
 *
 * - {{TRUONG}} bị Word cắt thành nhiều đoạn chữ (run) vẫn nhận ra: ghép chữ của cả đoạn văn, thay, rồi trả chữ về run đầu tiên
 *   (giữ phông / cỡ / đậm của chỗ đặt trường).
 * - Trường bảng ({{BANG_GIA}}, {{DS_NGUOI_O}}, {{DS_TRANG_THIET_BI}}) đứng 1 mình 1 dòng ở thân văn bản → thay cả dòng bằng bảng
 *   (phông, cỡ chữ theo dòng đó; hàng tiêu đề đậm; độ rộng cột như app cũ). Nằm giữa câu → thành chữ.
 * - Trường app không biết → để dấu chấm (……) và báo lại; trường PHI_… không có trong bảng giá phòng → để chấm, không báo.
 */
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';

export const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
export const BLANK = '……………………';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const unesc = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ENT[e] != null ? ENT[e] : m;
});
const xesc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Bỏ ký tự XML không cho phép; xuống dòng → "; " (Word bỏ qua \n trong chữ). */
const clean = (s) => String(s == null ? '' : s).replace(/\r?\n+/g, '; ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');

const PH = /\{\{\s*(\w+)\s*\}\}/g;

/** Độ rộng cột (pt) như app cũ; khổ A4 lề 2cm/1,5cm còn ~496pt. */
export const TABLE_WIDTHS = {
  DS_NGUOI_O: [32, 128, 78, 70, 118, 70],
  BANG_GIA: [150, 140, 206],
  DS_TRANG_THIET_BI: [32, 180, 170, 114]
};

/** Các đoạn văn cấp thân (không nằm trong bảng / khung chữ): [{ start, end }]. */
function topParagraphs(xml) {
  const re = /<(\/?)w:(p|tbl|txbxContent)(?=[\s>/])[^>]*?(\/?)>/g, stack = [], out = [];
  let m;
  while ((m = re.exec(xml))) {
    const [tag, close, name, self] = m;
    if (self) continue;
    if (!close) { stack.push({ name, start: m.index }); continue; }
    const top = stack.pop();
    if (name === 'p' && top && !stack.length) out.push({ start: top.start, end: m.index + tag.length });
  }
  return out;
}

const textOf = (px) => { let s = ''; px.replace(/<w:t(?=[\s>])[^>]*>([^<]*)<\/w:t>/g, (_, t) => { s += unesc(t); return _; }); return s; };

/** rPr của run đầu tiên trong đoạn: lấy phông + cỡ chữ (bỏ đậm / nghiêng / gạch). */
function baseRunProps(px) {
  const r = /<w:r[\s>][\s\S]*?<w:rPr>([\s\S]*?)<\/w:rPr>/.exec(px);
  const inner = r ? r[1] : '';
  const pick = (name) => { const m = new RegExp('<w:' + name + '(?=[\\s/>])[^>]*/>').exec(inner); return m ? m[0] : ''; };
  return { fonts: pick('rFonts'), sz: pick('sz'), szCs: pick('szCs') };
}

function tableXml(rows, widthsPt, rp) {
  const n = rows[0] ? rows[0].length : 1;
  const tw = (widthsPt && widthsPt.length >= n ? widthsPt.slice(0, n) : Array(n).fill(496 / n)).map((w) => Math.round(w * 20));
  const total = tw.reduce((a, b) => a + b, 0);
  const b = (s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`;
  const cell = (txt, i, head) => `<w:tc><w:tcPr><w:tcW w:w="${tw[i]}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20" w:line="240" w:lineRule="auto"/>` +
    `${head ? '<w:jc w:val="center"/>' : ''}</w:pPr><w:r><w:rPr>${rp.fonts}${head ? '<w:b/><w:bCs/>' : ''}${rp.sz}${rp.szCs}</w:rPr>` +
    `<w:t xml:space="preserve">${xesc(clean(txt))}</w:t></w:r></w:p></w:tc>`;
  return '<w:tbl><w:tblPr><w:tblW w:w="' + total + '" w:type="dxa"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b).join('') +
    '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar>' +
    '<w:tblLook w:val="0000"/></w:tblPr><w:tblGrid>' + tw.map((w) => `<w:gridCol w:w="${w}"/>`).join('') + '</w:tblGrid>' +
    rows.map((r, ri) => '<w:tr>' + (ri === 0 ? '<w:trPr><w:tblHeader/></w:trPr>' : '') +
      Array.from({ length: n }, (_, i) => cell(r[i] == null ? '' : r[i], i, ri === 0)).join('') + '</w:tr>').join('') + '</w:tbl>';
}

/** Thay trường bảng đứng 1 mình 1 dòng bằng bảng thật. */
function insertTables(xml, tables) {
  const pars = topParagraphs(xml).reverse();
  for (const p of pars) {
    const px = xml.slice(p.start, p.end);
    if (px.indexOf('{{') < 0 && px.indexOf('{') < 0) continue;
    const m = /^\s*\{\{\s*(\w+)\s*\}\}\s*$/.exec(textOf(px));
    if (!m || !tables[m[1]]) continue;
    let t = tableXml(tables[m[1]], TABLE_WIDTHS[m[1]], baseRunProps(px));
    // Word cần 1 đoạn văn giữa 2 bảng liền nhau và trước sectPr cuối thân văn bản
    if (/^\s*<w:(tbl|sectPr)[\s>]|^\s*<\/w:body>/.test(xml.slice(p.end, p.end + 200))) t += '<w:p/>';
    xml = xml.slice(0, p.start) + t + xml.slice(p.end);
  }
  return xml;
}

/** Thay mọi {{TRUONG}} trong chữ (kể cả bị cắt nhiều run). values: { KEY: chuỗi }. Trả về xml mới, ghi trường lạ vào unknown. */
function replaceText(xml, values, unknown) {
  const re = /<w:t(?=[\s>])([^>]*)>([^<]*)<\/w:t>|<\/?w:p(?=[\s>/])[^>]*>/g;
  const groups = [];
  let cur = [], m;
  while ((m = re.exec(xml))) {
    if (m[0].startsWith('<w:t')) cur.push({ start: m.index, end: m.index + m[0].length, text: unesc(m[2]), orig: m[2] });
    else { if (cur.length) groups.push(cur); cur = []; }
  }
  if (cur.length) groups.push(cur);
  const edits = [];
  for (const g of groups) {
    const full = g.map((n) => n.text).join('');
    if (full.indexOf('{{') < 0) continue;
    const found = [...full.matchAll(PH)];
    if (!found.length) continue;
    for (let i = found.length - 1; i >= 0; i--) {
      const f = found[i], key = f[1];
      let val;
      if (Object.prototype.hasOwnProperty.call(values, key)) val = values[key];
      else { val = BLANK; if (!key.startsWith('PHI_')) unknown.add(key); }
      // vị trí bắt đầu / kết thúc trong các run (tính lại theo chữ hiện tại, đi từ cuối lên nên không lệch)
      let pos = 0, si = -1, so = 0, ei = -1, eo = 0;
      const a = f.index, z = f.index + f[0].length;
      for (let k = 0; k < g.length; k++) {
        const len = g[k].text.length;
        if (si < 0 && a < pos + len) { si = k; so = a - pos; }
        if (ei < 0 && z <= pos + len) { ei = k; eo = z - pos; }
        pos += len;
      }
      if (si < 0 || ei < 0) continue;
      if (si === ei) g[si].text = g[si].text.slice(0, so) + clean(val) + g[si].text.slice(eo);
      else {
        g[si].text = g[si].text.slice(0, so) + clean(val);
        for (let k = si + 1; k < ei; k++) g[k].text = '';
        g[ei].text = g[ei].text.slice(eo);
      }
      g.forEach((n) => { n.dirty = true; });
    }
    g.forEach((n) => { if (n.dirty) edits.push([n.start, n.end, '<w:t xml:space="preserve">' + xesc(n.text) + '</w:t>']); });
  }
  edits.sort((x, y) => y[0] - x[0]);
  for (const [s, e, r] of edits) xml = xml.slice(0, s) + r + xml.slice(e);
  return xml;
}

/** Kiểm tra file là .docx đọc được; trả về các phần đã giải nén. */
export function openDocx(bytes) {
  let files;
  try { files = unzipSync(bytes); } catch (e) { throw new Error('File không phải Word (.docx) hoặc bị hỏng.'); }
  if (!files['word/document.xml']) throw new Error('File không phải Word (.docx). File .doc cũ: mở bằng Word rồi Lưu thành .docx.');
  return files;
}

/** Các trường {{…}} có trong mẫu (để kiểm tra khi tải mẫu lên). */
export function fieldsInDocx(bytes) {
  const files = openDocx(bytes), keys = new Set();
  for (const name of Object.keys(files)) {
    if (!/^word\/(document|header\d*|footer\d*)\.xml$/.test(name)) continue;
    const xml = strFromU8(files[name]);
    const re = /<w:t(?=[\s>])[^>]*>([^<]*)<\/w:t>|<\/?w:p(?=[\s>/])[^>]*>/g;
    let s = '', m;
    const flush = () => { for (const f of s.matchAll(PH)) keys.add(f[1]); s = ''; };
    while ((m = re.exec(xml))) { if (m[0].startsWith('<w:t')) s += unesc(m[1]); else flush(); }
    flush();
  }
  return [...keys];
}

/**
 * bytes: file mẫu .docx. merged = { data: {KEY: chuỗi}, tables: {KEY: [[ô…]…]}, inline: {KEY: chuỗi khi trường bảng nằm giữa câu} }.
 * → { bytes: Uint8Array .docx đã điền, unknown: [trường lạ] }
 */
export function mergeDocx(bytes, merged) {
  const files = openDocx(bytes), unknown = new Set();
  const values = Object.assign({}, merged.inline || {}, merged.data);
  for (const name of Object.keys(files)) {
    const isBody = name === 'word/document.xml';
    if (!isBody && !/^word\/(header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(name)) continue;
    let xml = strFromU8(files[name]);
    if (xml.indexOf('{') < 0) continue;
    if (isBody) xml = insertTables(xml, merged.tables || {});
    xml = replaceText(xml, values, unknown);
    files[name] = strToU8(xml);
  }
  return { bytes: zipSync(files, { level: 6 }), unknown: [...unknown] };
}
