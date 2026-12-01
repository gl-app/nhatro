/**
 * browser.js — Code chạy trong trang /admin/import (đóng gói vào Worker bằng npm run page).
 * Dùng lại đúng transform.js của script Node, nên kết quả hai cách giống hệt nhau.
 */
import * as XLSXns from 'xlsx';
const XLSX = XLSXns.default || XLSXns; // Node đọc bản CommonJS, trình duyệt đọc bản ES module
import { transform, reconcile, seqStarts } from './transform.js';
import { TABLES, ID_SEQUENCES } from '../shared/schema.js';

const BATCH = 200;
const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n || 0).toLocaleString('vi-VN');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let parsed = null;

function readBook(file) {
  return file.arrayBuffer().then((buf) => XLSX.read(new Uint8Array(buf), { cellDates: false }));
}

function msg(html, kind) {
  $('msg').className = 'msg ' + (kind || '');
  $('msg').innerHTML = html;
}

async function check() {
  const c = $('f-config').files[0], d = $('f-data').files[0];
  if (!c || !d) return msg('Chọn đủ 2 file: CONFIG và DATA.', 'err');
  msg('Đang đọc file…');
  try {
    const [cb, db] = await Promise.all([readBook(c), readBook(d)]);
    if (!cb.Sheets.Users || !db.Sheets.Tenants) {
      return msg('File không đúng: file CONFIG phải có tab Users, file DATA phải có tab Tenants. Có thể bạn chọn nhầm 2 file cho nhau.', 'err');
    }
    parsed = transform({ CONFIG: cb, DATA: db });
  } catch (e) {
    return msg('Không đọc được file: ' + esc(e.message), 'err');
  }
  const rec = reconcile(parsed.tables);
  let html = '<h3>Số dòng sẽ nạp</h3><table><tr><th>Bảng</th><th>Số dòng</th><th>Trong Neon sau khi nạp</th></tr>' +
    TABLES.map((t) => `<tr><td>${t.sheet}</td><td>${fmt(parsed.counts[t.table])}</td><td id="n-${t.table}">–</td></tr>`).join('') + '</table>';
  html += '<h3>Số đối chiếu (so với màn Báo cáo của app cũ)</h3><table>' +
    [['Tổng tiền hoá đơn', rec.invoices_total], ['Đã thu theo hoá đơn', rec.invoices_paid], ['Còn nợ', rec.invoices_balance],
      ['Tổng phiếu thu', rec.payments_amount], ['Tổng chi phí', rec.expenses_amount],
      ['Hợp đồng đang thuê', rec.contracts_active], ['Phòng đang dùng', rec.rooms_active]]
      .map(([k, v]) => `<tr><td>${k}</td><td>${fmt(v)}</td></tr>`).join('') + '</table>';
  if (parsed.warnings.length) {
    html += `<h3>Cảnh báo (${parsed.warnings.length})</h3><p class="hint">Dòng có cảnh báo vẫn được nạp, ô lỗi để trống. Nên sửa trên Sheets rồi chạy lại.</p><ul class="warn">` +
      parsed.warnings.slice(0, 300).map((w) => '<li>' + esc(w) + '</li>').join('') + '</ul>';
  }
  $('result').innerHTML = html;
  $('step2').hidden = false;
  msg('Đã đọc xong. Kiểm tra số liệu bên dưới rồi bấm Nạp vào Neon.', 'ok');
}

async function post(body) {
  const res = await fetch('/admin/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Import-Secret': $('secret').value.trim() },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({ ok: false, error: 'Máy chủ trả lỗi ' + res.status }));
  if (!data.ok && body.step !== 'finish') throw new Error(data.error || 'Lỗi ' + res.status);
  return data;
}

async function apply() {
  if (!parsed) return;
  if (!$('secret').value.trim()) return msg('Nhập mã nhập dữ liệu (IMPORT_SECRET).', 'err');
  if (!$('agree').checked) return msg('Tick ô xác nhận trước khi nạp.', 'err');
  $('btn-apply').disabled = true;
  const total = TABLES.reduce((s, t) => s + parsed.counts[t.table], 0);
  let done = 0;
  const bar = $('bar');
  try {
    msg('Đang tạo bảng và xoá dữ liệu cũ trong Neon…');
    await post({ step: 'begin' });
    for (const t of TABLES) {
      const rows = parsed.tables[t.table];
      for (let i = 0; i < rows.length; i += BATCH) {
        await post({ step: 'rows', table: t.table, rows: rows.slice(i, i + BATCH) });
        done += Math.min(BATCH, rows.length - i);
        bar.style.width = Math.round((done / Math.max(total, 1)) * 100) + '%';
        msg(`Đang nạp ${t.sheet}… (${fmt(done)}/${fmt(total)} dòng)`);
      }
    }
    const fin = await post({ step: 'finish', seq: seqStarts(parsed.tables, ID_SEQUENCES), counts: parsed.counts });
    for (const t of TABLES) {
      const cell = $('n-' + t.table);
      const same = fin.counts[t.table] === parsed.counts[t.table];
      cell.textContent = fmt(fin.counts[t.table]) + (same ? ' ✓' : ' ✗');
      cell.className = same ? 'good' : 'bad';
    }
    bar.style.width = '100%';
    if (fin.ok) msg('Xong. Số dòng trong Neon khớp ở cả ' + TABLES.length + ' bảng.', 'ok');
    else msg('Đã nạp nhưng có bảng lệch số dòng: ' + esc(fin.mismatch.join(', ')) + '. Gửi ảnh màn hình này cho Claude.', 'err');
  } catch (e) {
    msg('Lỗi: ' + esc(e.message) + '. Dữ liệu trong Neon có thể chưa đủ, hãy bấm Nạp lại.', 'err');
  } finally {
    $('btn-apply').disabled = false;
  }
}

$('btn-check').addEventListener('click', check);
$('btn-apply').addEventListener('click', apply);
