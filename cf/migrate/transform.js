/**
 * transform.js — Đọc 2 file .xlsx tải từ Google Sheets (CONFIG, DATA) và chuẩn hoá thành bản ghi cho Neon.
 * Thuần tuý (không mạng), để test được. Dùng bởi migrate/sheets-to-neon.js.
 */
import * as XLSXns from 'xlsx';
const XLSX = XLSXns.default || XLSXns; // Node đọc bản CommonJS, trình duyệt đọc bản ES module
import { TABLES } from '../shared/schema.js';

/** Cột số điện thoại: Sheets đôi khi làm mất số 0 đầu (912345678 → 0912345678). Giống PHONE_COLS ở Apps Script. */
const PHONE_COLS = new Set(['Phone', 'Contact1Phone', 'Contact2Phone', 'Zalo']);
const pad = (n, w = 2) => String(n).padStart(w, '0');

/** Số serial ngày của Excel/Sheets → {y,m,d,H,M,S}, không phụ thuộc múi giờ máy chạy script. */
function serialParts(v) {
  const p = XLSX.SSF.parse_date_code(v);
  return p ? { y: p.y, m: p.m, d: p.d, H: p.H, M: p.M, S: Math.round(p.S) } : null;
}

/** Chuỗi ngày người nhập: dd/mm/yyyy [HH:mm[:ss]] hoặc yyyy-mm-dd[ HH:mm:ss] */
function stringParts(s) {
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (m) return { y: +m[3], m: +m[2], d: +m[1], H: +(m[4] || 0), M: +(m[5] || 0), S: +(m[6] || 0) };
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) return { y: +m[1], m: +m[2], d: +m[3], H: +(m[4] || 0), M: +(m[5] || 0), S: +(m[6] || 0) };
  return null;
}

function validParts(p) {
  return p && p.y > 1900 && p.y < 2200 && p.m >= 1 && p.m <= 12 && p.d >= 1 && p.d <= 31;
}

/**
 * Chuyển 1 ô theo kiểu cột. Trả { value } hoặc { value: null, warn } khi không đọc được.
 * Giờ trong Sheets là giờ Việt Nam (múi giờ file Sheets) → ghi kèm +07.
 */
export function convert(type, raw, colName) {
  if (raw === undefined || raw === null || raw === '') return { value: type === 'bool' ? false : null };
  switch (type) {
    case 'text': {
      let s = typeof raw === 'number' ? String(raw) : String(raw).trim();
      if (PHONE_COLS.has(colName) && /^[1-9]\d{8}$/.test(s)) s = '0' + s;
      return { value: s === '' ? null : s };
    }
    case 'json':
      return { value: String(raw) };
    case 'bool': {
      if (typeof raw === 'boolean') return { value: raw };
      const s = String(raw).trim().toLowerCase();
      return { value: s === 'true' || s === '1' || s === 'x' || s === 'có' };
    }
    case 'int':
    case 'num': {
      let n;
      if (typeof raw === 'number') n = raw;
      else {
        const s = String(raw).trim().replace(/\s|đ|₫|vnđ/gi, '');
        // 1.500.000 hoặc 1,500,000 (phân cách hàng nghìn) → 1500000
        const t = /^-?\d{1,3}([.,]\d{3})+$/.test(s) ? s.replace(/[.,]/g, '') : s.replace(',', '.');
        n = Number(t);
      }
      if (!isFinite(n)) return { value: null, warn: 'không phải số: "' + raw + '"' };
      return { value: type === 'int' ? Math.round(n) : n };
    }
    case 'date':
    case 'ts': {
      let p = null;
      if (typeof raw === 'number') p = serialParts(raw);
      else if (raw instanceof Date) p = { y: raw.getFullYear(), m: raw.getMonth() + 1, d: raw.getDate(), H: raw.getHours(), M: raw.getMinutes(), S: raw.getSeconds() };
      else p = stringParts(String(raw).trim());
      if (!validParts(p)) return { value: null, warn: 'không phải ngày: "' + raw + '"' };
      const d = p.y + '-' + pad(p.m) + '-' + pad(p.d);
      return { value: type === 'date' ? d : d + ' ' + pad(p.H) + ':' + pad(p.M) + ':' + pad(p.S) + '+07' };
    }
    default:
      throw new Error('Kiểu không hỗ trợ: ' + type);
  }
}

/**
 * workbooks = { CONFIG: <XLSX workbook>, DATA: <XLSX workbook> }
 * Trả { tables: { tên_bảng: [ {cột_pg: giá_trị} ] }, warnings: [chuỗi], counts }
 */
export function transform(workbooks) {
  const tables = {};
  const warnings = [];
  for (const t of TABLES) {
    const wb = workbooks[t.book];
    const ws = wb && wb.Sheets[t.sheet];
    tables[t.table] = [];
    if (!ws) { warnings.push(`[${t.book}/${t.sheet}] không có tab này, bỏ qua.`); continue; }
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
    const header = (rows.shift() || []).map((h) => String(h).trim());
    const known = new Set(t.cols.map((c) => c.name));
    header.filter((h) => h && !known.has(h)).forEach((h) => warnings.push(`[${t.sheet}] cột "${h}" không có trong schema, bỏ qua.`));
    const idx = Object.fromEntries(header.map((h, i) => [h, i]));
    const firstCol = t.cols[0].name;
    const seen = new Set();
    rows.forEach((r, i) => {
      const line = i + 2; // số dòng trên Sheets
      // Dòng trống = cột đầu (mã) trống, giống cách Apps Script đếm dòng.
      if (r[idx[firstCol]] === '' || r[idx[firstCol]] === undefined) return;
      const rec = {};
      for (const c of t.cols) {
        const raw = idx[c.name] === undefined ? '' : r[idx[c.name]];
        const { value, warn } = convert(c.type, raw, c.name);
        if (warn) warnings.push(`[${t.sheet} dòng ${line}] ${c.name}: ${warn}`);
        rec[c.col] = value;
      }
      if (t.pk) {
        const key = t.pk.map((n) => rec[t.cols.find((c) => c.name === n).col]).join('|');
        if (seen.has(key)) { warnings.push(`[${t.sheet} dòng ${line}] trùng khoá ${key}, bỏ dòng này.`); return; }
        seen.add(key);
      }
      tables[t.table].push(rec);
    });
  }
  const counts = Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length]));
  return { tables, warnings, counts };
}

/** Số liệu đối chiếu với app cũ sau khi chuyển: số dòng + tổng tiền quan trọng. */
export function reconcile(tables) {
  const sum = (rows, col) => rows.reduce((s, r) => s + (Number(r[col]) || 0), 0);
  const inv = tables.invoices || [];
  return {
    invoices_total: sum(inv, 'total'),
    invoices_paid: sum(inv, 'paid'),
    invoices_balance: sum(inv, 'balance'),
    payments_amount: sum(tables.payments || [], 'amount'),
    expenses_amount: sum(tables.expenses || [], 'amount'),
    contracts_active: (tables.contracts || []).filter((c) => c.status === 'DANG_THUE').length,
    rooms_active: (tables.rooms || []).filter((r) => r.active).length
  };
}

/** Giá trị bắt đầu cho bộ đếm mã = số lớn nhất đang có (T00012 → 12). */
export function seqStarts(tables, sequences) {
  const out = {};
  for (const [prefix, [table, colName]] of Object.entries(sequences)) {
    const t = TABLES.find((x) => x.table === table);
    const c = t.cols.find((x) => x.name === colName).col;
    const re = new RegExp('^' + prefix + '(\\d+)$');
    out[prefix] = (tables[table] || []).reduce((m, r) => {
      const hit = String(r[c] || '').match(re);
      return hit ? Math.max(m, Number(hit[1])) : m;
    }, 0);
  }
  return out;
}
