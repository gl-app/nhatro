/**
 * print.js — Hoá đơn, báo cáo năm dạng HTML để in / xuất PDF (thay htmlToPdf_ trên Drive của app cũ).
 *
 * Worker dựng HTML (giống renderInvoiceHtml_ / reportPdf_ của ExportService.gs, ReportService.gs), ảnh nhúng sẵn dạng data URL
 * (logo, watermark, ảnh hoá đơn điện nước từ R2, VietQR) → trình duyệt tự đổi thành PDF (html2canvas + jsPDF) để tải về.
 * Link gửi khách qua Zalo là trang hoá đơn trực tiếp trên Worker: GET /hd/<mã hoá đơn>/<chữ ký>, luôn đúng số đã thu.
 */
import { findBy, all, toNum } from './db.js';
import { AppError, requirePerm } from './auth.js';
import { getConfig } from './config.js';
import { todayVN, effectiveFees } from './tenants.js';
import { perStr } from './billing.js';
import { reportYear } from './reports.js';

const INV_OPEN = ['DA_PHAT_HANH', 'TRA_MOT_PHAN'];
const bool = (v) => v === true || String(v).toUpperCase() === 'TRUE' || v === 1 || v === '1';
const pad2 = (v) => { const t = String(v == null ? '' : v).trim(); return /^\d$/.test(t) ? '0' + t : t; };
const vnd = (n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
const dmy = (d) => (d ? String(d).slice(8, 10) + '/' + String(d).slice(5, 7) + '/' + String(d).slice(0, 4) : '');
const perLabel = (p) => { const a = perStr(p).split('-'); return a[1] + '/' + a[0]; };
export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
/** 0905170985 → 0905.170.985 (số 10 chữ số); số khác giữ nguyên. */
function fmtPhone(p) {
  const s = String(p == null ? '' : p).trim();
  let d = s.replace(/\D/g, '');
  if (/^\d{9}$/.test(d) && s === d) d = '0' + d;
  return d.length === 10 ? d.slice(0, 4) + '.' + d.slice(4, 7) + '.' + d.slice(7) : s;
}

function b64(buf) {
  const bytes = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Ảnh theo mã (FileID mới hoặc mã Drive cũ) → data URL đọc thẳng từ R2; không có / quá 3MB → ''. */
export async function imageDataUrl(q, env, id, thumb) {
  if (!id || !env.FILES || !env.FILES.get) return '';
  const r = (await q(`SELECT "r2_key", "thumb_key", "mime_type" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "r2_key" IS NOT NULL
                       AND "doc_type" NOT LIKE 'DEL:%' LIMIT 1`, [id]))[0];
  if (!r) return '';
  const key = thumb && r.thumb_key ? r.thumb_key : r.r2_key;
  const o = await env.FILES.get(key);
  if (!o) return '';
  const buf = await o.arrayBuffer();
  if (buf.byteLength > 3 * 1024 * 1024) return '';
  const type = (o.httpMetadata && o.httpMetadata.contentType) || r.mime_type || 'image/webp';
  return 'data:' + type + ';base64,' + b64(buf);
}

/** Ảnh VietQR (đã có số tiền + nội dung) dạng data URL; rỗng nếu dãy chưa cấu hình ngân hàng hoặc không tải được. */
async function vietQr(block, amount, info) {
  if (!block.BankBin || !block.BankAccountNo) return '';
  const url = 'https://img.vietqr.io/image/' + encodeURIComponent(block.BankBin) + '-' + encodeURIComponent(block.BankAccountNo) +
    '-compact.png?amount=' + Math.round(amount) + '&addInfo=' + encodeURIComponent(info) + '&accountName=' + encodeURIComponent(block.BankAccountName || '');
  try {
    const res = await fetch(url);
    if (!res.ok) return '';
    return 'data:' + (res.headers.get('Content-Type') || 'image/png') + ';base64,' + b64(await res.arrayBuffer());
  } catch (e) { return ''; }
}

/**
 * inv = { InvoiceID, Period, IssueDate, DueDate (dd/MM/yyyy), SubTotal, Discount, Total, Paid, Balance, Status, Note, prevDebt, billImages }
 * img = { wm, logo, qr } data URL. Mỗi phần có data-page là 1 trang PDF.
 */
export function renderInvoiceHtml(inv, lines, block, room, tenantName, img) {
  const period = String(inv.Period).split('-');
  const rows = lines.map((l, i) => {
    const meter = l.CalcType === 'METER_ELEC' || l.CalcType === 'METER_WATER';
    const qty = meter ? String(l.Qty).replace('.', ',') : pad2(String(l.Qty).replace('.', ','));
    return '<tr><td class="c">' + pad2(i + 1) + '</td><td>' + esc(l.Description) + '</td><td class="r">' + esc(qty) +
      '</td><td class="r">' + vnd(l.UnitPrice) + '</td><td class="r">' + vnd(l.Amount) + '</td></tr>';
  }).join('');
  const debts = inv.prevDebt || [];
  const debtHtml = debts.length ? '<div class="debt"><b>Nhắc nợ kỳ trước</b> (chưa cộng vào hoá đơn này): ' +
    debts.map((d) => 'tháng ' + esc(d.period) + ' còn ' + vnd(d.balance) + ' (' + esc(d.id) + ')').join('; ') + '</div>' : '';
  const contacts = [block.Contact1Name && (block.Contact1Name + ' ' + fmtPhone(block.Contact1Phone)),
    block.Contact2Name && (block.Contact2Name + ' ' + fmtPhone(block.Contact2Phone))].filter(Boolean).join(' · ');
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hoá đơn ' + esc(inv.InvoiceID) + '</title><style>' +
    '@page{size:A4;margin:14mm}body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#1f2933;margin:0;background:#fff}' +
    '.page{position:relative;max-width:182mm;margin:0 auto;padding:4mm 0;background:#fff}' +
    '.wm{position:absolute;top:8mm;left:6mm;width:170mm;height:240mm;overflow:hidden;z-index:0}.wm img{width:170mm;height:240mm}' +
    '.wrap{position:relative;z-index:1}.hd{border-bottom:3px solid #0f4c5c;padding-bottom:8px;margin-bottom:12px}' +
    '.hd table{width:100%}.logo{width:64px;height:64px;object-fit:contain}.brand{font-size:18px;font-weight:bold;color:#0f4c5c}' +
    '.muted{color:#5f6b7a}h1{text-align:center;color:#0f4c5c;font-size:20px;margin:10px 0 2px}.sub{text-align:center;margin-bottom:12px}' +
    'table.info{width:100%;margin-bottom:10px}table.info td{padding:2px 0}' +
    'table.ln{width:100%;border-collapse:collapse}table.ln th{background:#0f4c5c;color:#fff;padding:6px;font-size:11px}' +
    'table.ln td{border-bottom:1px solid #dde3e8;padding:6px}.r{text-align:right}.c{text-align:center}' +
    '.tot td{font-weight:bold;font-size:14px;border-top:2px solid #0f4c5c}.pay{margin-top:14px;width:100%}' +
    '.pay td{vertical-align:top}.qr{width:150px}.note{margin-top:12px;font-size:11px;color:#5f6b7a}' +
    '.debt{margin-top:12px;padding:8px 10px;border:1px solid #f0b429;background:#fffbea;font-size:11.5px}' +
    '.bill{page-break-before:always;position:relative;z-index:1}.bill img{max-width:100%;max-height:250mm}' +
    '</style></head><body><div class="page" data-page="1">' +
    (img.wm ? '<div class="wm"><img src="' + img.wm + '"></div>' : '') +
    '<div class="wrap"><div class="hd"><table><tr>' +
    (img.logo ? '<td style="width:72px"><img class="logo" src="' + img.logo + '"></td>' : '') +
    '<td><div class="brand">' + esc(block.BlockName) + '</div><div class="muted">' + esc(block.Address) + '</div>' +
    '<div class="muted">' + esc(contacts) + '</div></td>' +
    '<td class="r"><b>Số: ' + esc(inv.InvoiceID) + '</b><br><span class="muted">Ngày lập: ' + esc(inv.IssueDate) + '</span><br>' +
    '<span class="muted">Hạn thanh toán: ' + esc(inv.DueDate) + '</span></td></tr></table></div>' +
    '<h1>HOÁ ĐƠN TIỀN PHÒNG</h1><div class="sub">Tháng ' + esc(period[1]) + '/' + esc(period[0]) + '</div>' +
    '<table class="info"><tr><td>Phòng: <b>' + esc(room.RoomNo) + '</b> (' + esc(room.RoomID) + ')</td>' +
    '<td class="r">Khách thuê: <b>' + esc(tenantName) + '</b></td></tr></table>' +
    '<table class="ln"><tr><th>#</th><th style="text-align:left">Khoản</th><th class="r">SL</th><th class="r">Đơn giá</th><th class="r">Thành tiền</th></tr>' +
    rows +
    (toNum(inv.Discount) ? '<tr><td></td><td colspan="3">Cộng</td><td class="r">' + vnd(inv.SubTotal) + '</td></tr>' +
      '<tr><td></td><td colspan="3">Giảm giá</td><td class="r">-' + vnd(inv.Discount) + '</td></tr>' : '') +
    '<tr class="tot"><td></td><td colspan="3">TỔNG CỘNG</td><td class="r">' + vnd(inv.Total) + '</td></tr>' +
    (toNum(inv.Paid) ? '<tr><td></td><td colspan="3">Đã thanh toán</td><td class="r">' + vnd(inv.Paid) + '</td></tr>' +
      '<tr><td></td><td colspan="3"><b>Còn lại</b></td><td class="r"><b>' + vnd(inv.Balance) + '</b></td></tr>' : '') +
    '</table>' +
    '<table class="pay"><tr><td>' +
    (block.BankAccountNo ? '<b>Chuyển khoản:</b><br>' + esc(block.BankName) + '<br>STK: <b>' + esc(block.BankAccountNo) + '</b><br>' +
      'Chủ TK: ' + esc(block.BankAccountName) + '<br>Nội dung: <b>' + esc(inv.InvoiceID) + '</b>' : '') +
    '</td>' + (img.qr ? '<td class="r"><img class="qr" src="' + img.qr + '"></td>' : '') + '</tr></table>' +
    debtHtml +
    (inv.Note ? '<div class="note">Ghi chú: ' + esc(inv.Note) + '</div>' : '') +
    '<div class="note">Xin cảm ơn quý khách!</div></div></div>' +
    (inv.billImages || []).map((b) => '<div class="page bill" data-page="1"><div class="brand" style="margin-bottom:8px">Ảnh hoá đơn ' + esc(b.label) +
      ' tháng ' + esc(period[1]) + '/' + esc(period[0]) + '</div><img src="' + b.src + '"></div>').join('') +
    '</body></html>';
}

/** Ảnh trang trí của hoá đơn (watermark theo trạng thái, logo, QR còn nợ). */
async function invoiceImages(q, env, settings, block, inv) {
  const paid = inv.Status === 'DA_THU';
  const [wm, logo, qr] = await Promise.all([
    imageDataUrl(q, env, settings[paid ? 'WATERMARK_PAID_ID' : 'WATERMARK_UNPAID_ID']),
    imageDataUrl(q, env, settings.LOGO_FILE_ID, true),
    paid ? '' : vietQr(block, inv.Balance, inv.InvoiceID)
  ]);
  return { wm, logo, qr };
}

/* ---------------------------------------------------------------- Link gửi khách */

async function hmac(secret, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)));
  return btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 22);
}
export const invoiceSig = (env, id) => hmac(env.JWT_SECRET, 'invoice-link:' + id);

/** Dữ liệu + HTML của 1 hoá đơn đã phát hành. */
async function invoiceHtml(q, env, v) {
  const cfg = await getConfig(q), period = perStr(v.Period);
  const room = cfg.Rooms.find((r) => r.RoomID === v.RoomID) || { RoomID: v.RoomID, RoomNo: v.RoomID };
  const block = cfg.Blocks.find((b) => b.BlockID === v.BlockID) || {};
  const c = (await findBy(q, 'contracts', 'ContractID', v.ContractID)) || {};
  const t = c.MainTenantID ? await findBy(q, 'tenants', 'TenantID', c.MainTenantID) : null;
  const [lines, debt, meters] = await Promise.all([
    all(q, 'invoice_lines', '"invoice_id" = $1', [v.InvoiceID], '"line_no"'),
    all(q, 'invoices', '"contract_id" = $1 AND "invoice_id" <> $2 AND "status" = ANY($3) AND "balance" > 0 AND "period" < $4', [v.ContractID, v.InvoiceID, INV_OPEN, period], '"period"'),
    all(q, 'meters', '"room_id" = $1 AND "period" = $2', [v.RoomID, period])
  ]);
  const m = meters[0];
  // ảnh hoá đơn điện / nước in kèm trang sau, để khách đối chiếu
  const bills = [];
  if (m && m.ElecBillFileId && lines.some((l) => l.CalcType === 'ELEC_EVN')) bills.push({ id: m.ElecBillFileId, label: 'tiền điện' });
  if (m && m.WaterBillFileId && lines.some((l) => l.CalcType === 'WATER_BILL')) bills.push({ id: m.WaterBillFileId, label: 'tiền nước' });
  const billImages = [];
  for (const b of bills) { const src = await imageDataUrl(q, env, b.id); if (src) billImages.push({ label: b.label, src }); }
  const inv = Object.assign({}, v, {
    Period: period, IssueDate: dmy(v.IssueDate), DueDate: dmy(v.DueDate),
    prevDebt: debt.map((x) => ({ period: perLabel(x.Period), id: x.InvoiceID, balance: toNum(x.Balance) })), billImages
  });
  const html = renderInvoiceHtml(inv, lines, block, room, t ? t.FullName : '', await invoiceImages(q, env, cfg.settings, block, inv));
  return { html, block, room, inv };
}

/** invoices.pdf: HTML hoá đơn (trình duyệt đổi thành PDF) + link trang hoá đơn + tin nhắn gửi Zalo. */
export async function invoicePdf(q, env, user, p, origin) {
  const v = p.InvoiceID ? await findBy(q, 'invoices', 'InvoiceID', p.InvoiceID) : null;
  if (!v) throw new AppError('Không tìm thấy hoá đơn ' + p.InvoiceID + '.');
  requirePerm(user, 'INVOICE_EDIT', v.BlockID);
  if (v.Status === 'NHAP' || v.Status === 'HUY') throw new AppError(v.Status === 'NHAP' ? 'Phát hành hoá đơn trước khi xuất PDF.' : 'Hoá đơn đã huỷ.');
  const { html, block, room, inv } = await invoiceHtml(q, env, v);
  const url = (origin || '') + '/hd/' + encodeURIComponent(v.InvoiceID) + '/' + await invoiceSig(env, v.InvoiceID);
  const shareText = [
    (block.BlockName || '') + ' – Phòng ' + room.RoomNo + ': hoá đơn tháng ' + perLabel(inv.Period),
    'Tổng: ' + vnd(v.Total) + (toNum(v.Paid) ? ' · Đã trả: ' + vnd(v.Paid) + ' · Còn lại: ' + vnd(v.Balance) : ''),
    v.Status === 'DA_THU' ? 'Đã thanh toán đủ. Cảm ơn anh/chị!' : 'Hạn thanh toán: ' + inv.DueDate +
      (block.BankAccountNo ? '\nChuyển khoản ' + (block.BankName || '') + ' ' + block.BankAccountNo + ' (' + (block.BankAccountName || '') + '), nội dung: ' + v.InvoiceID : ''),
    'Xem hoá đơn: ' + url
  ].join('\n');
  return { html, name: 'HOADON_' + v.RoomID + '_' + v.InvoiceID + '.pdf', url, shareText, mimeType: 'application/pdf' };
}

/** GET /hd/<mã>/<chữ ký>: trang hoá đơn cho khách (không cần đăng nhập). */
export async function publicInvoicePage(q, env, id, sig) {
  const page = (body, status) => new Response('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hoá đơn</title></head>' +
    '<body style="font-family:Arial,sans-serif;padding:24px;color:#1f2933">' + body + '</body></html>', { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (!id || !sig || sig !== await invoiceSig(env, id)) return page('Link hoá đơn không đúng.', 404);
  const v = await findBy(q, 'invoices', 'InvoiceID', id);
  if (!v || v.Status === 'NHAP') return page('Không tìm thấy hoá đơn.', 404);
  if (v.Status === 'HUY') return page('Hoá đơn ' + esc(id) + ' đã huỷ. Vui lòng liên hệ chủ nhà.', 410);
  return new Response((await invoiceHtml(q, env, v)).html, { headers: {
    'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } });
}

/** invoice.demoPdf: hoá đơn làm thử cho 1 phòng (giá thật, chỉ số giả định). p = { roomId, status } */
export async function demoInvoicePdf(q, env, user, p) {
  const cfg = await getConfig(q);
  const room = cfg.Rooms.find((r) => r.RoomID === p.roomId);
  if (!room) throw new AppError('Chọn 1 phòng để làm thử.');
  requirePerm(user, 'INVOICE_EDIT', room.BlockID);
  const block = cfg.Blocks.find((b) => b.BlockID === room.BlockID) || {};
  const today = todayVN(), period = today.slice(0, 7);
  const lines = [{ Description: 'Tiền phòng', Qty: 1, UnitPrice: toNum(room.BaseRent), Amount: toNum(room.BaseRent) }];
  const sample = { METER_ELEC: 85, ELEC_EVN: 85, METER_WATER: 4, PER_PERSON: 2, PER_ROOM: 1 };
  effectiveFees(cfg.Fees, room, today).forEach((f) => {
    if (f.CalcType === 'OPTIONAL' || bool(f.Free)) return;   // khoản miễn phí không in lên hoá đơn
    if (f.CalcType === 'ELEC_EVN' || f.CalcType === 'WATER_BILL') {
      const amt = f.CalcType === 'ELEC_EVN' ? 250000 : 80000;
      lines.push({ Description: f.FeeName + (f.CalcType === 'ELEC_EVN' ? ' (theo hoá đơn điện)' : ' (theo hoá đơn nước)'), Qty: 1, UnitPrice: amt, Amount: amt });
      return;
    }
    const n = sample[f.CalcType] || 1;
    lines.push({ Description: f.FeeName + (f.Unit ? ' (' + f.Unit + ')' : ''), Qty: n, UnitPrice: toNum(f.UnitPrice), Amount: n * toNum(f.UnitPrice) });
  });
  const total = lines.reduce((s, l) => s + l.Amount, 0);
  const paid = p.status === 'DA_THU';
  const id = 'INV' + period.replace('-', '').slice(2) + '-' + room.RoomID + '-DEMO';
  const due = new Date(Date.parse(today) + 5 * 864e5).toISOString().slice(0, 10);
  const inv = { InvoiceID: id, Period: period, IssueDate: dmy(today), DueDate: dmy(due), Total: total, Paid: paid ? total : 0, Balance: paid ? 0 : total,
    Status: p.status, Note: 'Bản làm thử: chỉ số điện nước là số giả định.' };
  const html = renderInvoiceHtml(inv, lines, block, room, 'Nguyễn Văn A', await invoiceImages(q, env, cfg.settings, block, inv));
  return { html, name: 'HOADON_' + room.RoomID + '_' + id + '.pdf', url: '', mimeType: 'application/pdf' };
}

/** reports.pdf: báo cáo năm dạng HTML khổ ngang (trình duyệt đổi thành PDF). p = { year, blockId } */
export async function reportPdf(q, user, p) {
  const d = await reportYear(q, user, p);
  const cfg = await getConfig(q);
  const bname = d.blockId ? ((cfg.Blocks.find((b) => b.BlockID === d.blockId) || {}).BlockName || d.blockId) : 'Tất cả dãy';
  const n = (v) => Math.round(toNum(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const sgn = (v) => (v < 0 ? '−' : '') + n(Math.abs(v));
  const th = (s, r) => '<th' + (r ? ' class="r"' : '') + '>' + s + '</th>';
  const head12 = '<tr>' + th('Khoản') + d.months.map((m) => th('T' + m.period.slice(5), 1)).join('') + th('Cả năm', 1) + '</tr>';
  const grid = (title, rows, label) => (!rows.length ? '' : '<h3>' + title + '</h3><table class="sm">' + head12 + rows.map((r) =>
    '<tr><td>' + esc(label ? label(r.key) : r.key) + '</td>' + r.months.map((v) => '<td class="r">' + (v ? sgn(v) : '') + '</td>').join('') +
    '<td class="r b">' + sgn(r.total) + '</td></tr>').join('') + '</table>');
  const cats = {};
  cfg.Lists.forEach((l) => { if (l.ListName === 'ExpenseCategory') cats[l.Value] = l.Label; });
  const today = dmy(todayVN());
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4 landscape;margin:12mm}body{font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#1f2933;margin:0;background:#fff}' +
    '.page{padding:2mm}h1{font-size:18px;margin:0 0 2px}h3{font-size:13px;margin:16px 0 6px}.muted{color:#6b7280}table{border-collapse:collapse;width:100%}' +
    'th,td{border:1px solid #d1d5db;padding:4px 6px}th{background:#f3f4f6;text-align:left}.r{text-align:right}.b{font-weight:bold}table.sm td,table.sm th{font-size:9.5px;padding:3px 4px}' +
    '.kpi td{border:none;padding:4px 12px 4px 0}.kpi b{font-size:15px}.neg{color:#b91c1c}</style></head><body><div class="page" data-page="1">' +
    '<h1>Báo cáo năm ' + d.year + ' · ' + esc(bname) + '</h1><div class="muted">Lập ngày ' + today + '. Doanh thu theo hoá đơn đã phát hành của kỳ; đã thu theo ngày khách trả; lãi ròng = doanh thu − chi phí.</div>' +
    '<table class="kpi" style="width:auto;margin-top:10px"><tr><td>Doanh thu<br><b>' + n(d.totals.revenue) + ' đ</b></td><td>Đã thu<br><b>' + n(d.totals.collected) + ' đ</b></td>' +
    '<td>Chi phí<br><b>' + n(d.totals.expense) + ' đ</b></td><td>Lãi ròng<br><b class="' + (d.totals.net < 0 ? 'neg' : '') + '">' + sgn(d.totals.net) + ' đ</b></td></tr></table>' +
    '<h3>Theo tháng</h3><table><tr>' + th('Tháng') + th('Doanh thu', 1) + th('Đã thu', 1) + th('Chi phí', 1) + th('Lãi ròng', 1) + '</tr>' +
    d.months.map((m) => '<tr><td>' + m.period.slice(5) + '/' + m.period.slice(0, 4) + '</td><td class="r">' + n(m.revenue) + '</td><td class="r">' + n(m.collected) +
      '</td><td class="r">' + n(m.expense) + '</td><td class="r' + (m.net < 0 ? ' neg' : '') + '">' + sgn(m.net) + '</td></tr>').join('') +
    '<tr class="b"><td>Cả năm</td><td class="r">' + n(d.totals.revenue) + '</td><td class="r">' + n(d.totals.collected) + '</td><td class="r">' + n(d.totals.expense) +
    '</td><td class="r">' + sgn(d.totals.net) + '</td></tr></table>' +
    grid('Doanh thu theo khoản', d.items) + grid('Chi phí theo loại', d.categories, (k) => cats[k] || k) +
    '<h3>Công nợ theo phòng (đến ' + today + ')</h3>' + (d.debts.length ? '<table><tr>' + th('Phòng') + th('Khách') + th('Kỳ còn nợ') + th('Trễ hạn', 1) + th('Còn nợ', 1) + '</tr>' +
      d.debts.map((r) => '<tr><td>' + esc(r.BlockID + ' · ' + r.RoomNo) + '</td><td>' + esc(r.TenantName) + '</td><td>' + r.periods.map((x) => x.slice(5) + '/' + x.slice(0, 4)).join(', ') +
        '</td><td class="r">' + (r.overdueDays ? r.overdueDays + ' ngày' : '') + '</td><td class="r b">' + n(r.balance) + '</td></tr>').join('') + '</table>'
      : '<div class="muted">Không có phòng nào còn nợ.</div>') + '</div></body></html>';
  return { html, landscape: true, name: 'BaoCao_' + d.year + (d.blockId ? '_' + d.blockId : '') + '.pdf', mimeType: 'application/pdf' };
}
