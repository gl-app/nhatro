/**
 * Worker nhatro-api — API của app quản lý phòng trọ bản Cloudflare.
 *
 * Giữ ĐÚNG kiểu gọi của app cũ (doPost trên Apps Script) để giao diện dùng lại được:
 *   POST /api   body (text/plain hoặc JSON): { action, token, payload }
 *   → { ok: true, data } | { ok: false, error, code? }   (code 'AUTH' = phải đăng nhập lại)
 * GET /health → kiểm tra cấu hình (không lộ giá trị bí mật).
 */
import { db } from './db.js';
import { login, logout, requireAuth, AppError } from './auth.js';
import * as files from './files.js';
import * as config from './config.js';
import * as tn from './tenants.js';
import * as intake from './intake.js';
import { templatesData } from './templates.js';
import * as bill from './billing.js';
import * as rep from './reports.js';
import { alerts } from './alerts.js';
import * as print from './print.js';
import * as ct from './contracts.js';
import { purgePreview, purgeIdDocs } from './purge.js';

/** Mở app kèm cảnh báo Tổng quan (1 lượt gọi như app cũ); cảnh báo lỗi thì bỏ qua. */
async function boot(q, env, user, withAlerts) {
  const b = await config.bootstrap(q, env, user);
  if (withAlerts) { try { b.alerts = await alerts(q, user, {}); } catch (e) { console.warn('alerts', e); b.alerts = null; } }
  return b;
}
import { APP_VERSION } from './version.js';
import { importPage, handleImport } from './importer.js';

export { APP_VERSION };

/** Bảng API. perm: quyền bắt buộc (kiểm thêm theo dãy bên trong từng hàm). */
const ROUTES = {
  'auth.me':        { fn: async (c) => ({ username: c.user.username, fullName: c.user.fullName, role: c.user.role, scope: c.user.scope, perms: c.user.perms }) },
  'auth.logout':    { fn: async (c) => { await logout(c.q, c.user); return true; } },
  'auth.changePassword': { fn: (c, p) => config.changePassword(c.q, c.user, p) },
  'bootstrap':      { fn: (c, p) => boot(c.q, c.env, c.user, p.withAlerts) },
  'dashboard.alerts': { fn: (c, p) => alerts(c.q, c.user, p) },

  // B2.1 cấu hình, dãy, phòng, bảng giá, người dùng
  'settings.save':  { perm: 'CONFIG_EDIT', fn: (c, p) => config.saveSettings(c.q, c.user, p) },
  'config.reload':  { perm: 'CONFIG_EDIT', fn: async (c) => { const g = await config.getConfig(c.q); return { blocks: g.Blocks.length, rooms: g.Rooms.length }; } },
  'blocks.save':    { perm: 'CONFIG_EDIT', fn: (c, p) => config.saveBlock(c.q, c.user, p) },
  'rooms.save':     { perm: 'ROOM_EDIT',   fn: (c, p) => config.saveRoom(c.q, c.user, p) },
  'fees.save':      { perm: 'CONFIG_EDIT', fn: (c, p) => config.saveFee(c.q, c.user, p) },
  'fees.delete':    { perm: 'CONFIG_EDIT', fn: (c, p) => config.deleteFee(c.q, c.user, p) },
  'users.list':     { perm: 'USER_EDIT',   fn: (c) => config.listUsers(c.q) },
  'users.unlock':   { perm: 'USER_EDIT',   fn: (c, p) => config.unlockUser(c.q, c.user, p) },
  'users.save':     { perm: 'USER_EDIT',   fn: (c, p) => config.saveUser(c.q, c.user, p) },
  'perms.save':     { perm: 'USER_EDIT',   fn: (c, p) => config.savePermissions(c.q, c.user, p) },

  'files.presign':  { fn: (c, p) => files.presign(c.q, c.env, c.user, p) },
  'files.complete': { fn: (c, p) => files.complete(c.q, c.env, c.user, p) },
  'files.list':     { fn: (c, p) => files.list(c.q, c.env, c.user, p) },
  'files.url':      { fn: (c, p) => files.url(c.q, c.env, c.user, p) },
  'files.thumbs':   { fn: (c, p) => files.thumbs(c.q, c.env, c.user, p) },
  'files.delete':   { fn: (c, p) => files.remove(c.q, c.user, p) },
  'files.setDocType': { fn: (c, p) => files.setDocType(c.q, c.user, p) },

  // B2.2 khách thuê, hợp đồng, người ở cùng, tạm trú, gia hạn, đăng ký qua link
  'p2.data':            { fn: (c) => tn.phase2Data(c.q, c.user) },
  'templates.data':     { fn: (c) => templatesData(c.q, c.env) },
  'tenants.save':       { perm: 'TENANT_EDIT', fn: (c, p) => tn.saveTenant(c.q, c.user, p) },
  'contracts.create':   { perm: 'TENANT_EDIT', fn: (c, p) => tn.createContract(c.q, c.user, p) },
  'contracts.update':   { perm: 'TENANT_EDIT', fn: (c, p) => tn.updateContract(c.q, c.user, p) },
  'contracts.amend':    { perm: 'TENANT_EDIT', fn: (c, p) => tn.amendContract(c.q, c.user, p) },
  'contracts.checkin':  { perm: 'TENANT_EDIT', fn: (c, p) => tn.checkinContract(c.q, c.user, p) },
  'contracts.checkout': { perm: 'TENANT_EDIT', fn: (c, p) => tn.checkoutContract(c.q, c.user, p) },
  'contracts.cancel':   { perm: 'TENANT_EDIT', fn: (c, p) => tn.cancelContract(c.q, c.user, p) },
  'members.add':        { perm: 'TENANT_EDIT', fn: (c, p) => tn.addMember(c.q, c.user, p) },
  'members.leave':      { perm: 'TENANT_EDIT', fn: (c, p) => tn.leaveMember(c.q, c.user, p) },
  'residence.save':     { perm: 'RESIDENCE_EDIT', fn: (c, p) => tn.saveResidence(c.q, c.user, p) },
  'intake.list':        { perm: 'TENANT_EDIT', fn: async (c) => { await intake.sweepIntake(c.q, c.user); return intake.intakeList(c.q, c.user); } },
  'intake.create':      { perm: 'TENANT_EDIT', fn: (c, p) => intake.createIntake(c.q, c.user, p) },
  'intake.lock':        { perm: 'TENANT_EDIT', fn: (c, p) => intake.lockIntake(c.q, c.user, p) },
  'intake.reject':      { perm: 'TENANT_EDIT', fn: (c, p) => intake.rejectIntake(c.q, c.user, p) },
  'intake.approve':     { perm: 'TENANT_EDIT', fn: (c, p) => intake.approveIntake(c.q, c.user, p) },

  // B2.3 điện nước, hoá đơn, thu tiền
  'meters.sheet':         { perm: 'METER_EDIT',   fn: (c, p) => bill.meterSheet(c.q, c.user, p) },
  'meters.save':          { perm: 'METER_EDIT',   fn: (c, p) => bill.saveMeters(c.q, c.user, p) },
  'invoices.list':        { perm: 'INVOICE_EDIT', fn: (c, p) => bill.invoiceList(c.q, c.user, p) },
  'invoices.generate':    { perm: 'INVOICE_EDIT', fn: (c, p) => bill.generateInvoices(c.q, c.user, p) },
  'invoices.update':      { perm: 'INVOICE_EDIT', fn: (c, p) => bill.updateInvoice(c.q, c.user, p) },
  'invoices.issue':       { perm: 'INVOICE_EDIT', fn: (c, p) => bill.issueInvoices(c.q, c.user, p) },
  'invoices.deleteDraft': { perm: 'INVOICE_EDIT', fn: (c, p) => bill.deleteDraft(c.q, c.user, p) },
  'invoices.cancel':      { perm: 'INVOICE_EDIT', fn: (c, p) => bill.cancelInvoice(c.q, c.user, p) },
  'payments.add':         { perm: 'INVOICE_EDIT', fn: (c, p) => bill.addPayment(c.q, c.user, p) },
  'payments.delete':      { perm: 'INVOICE_EDIT', fn: (c, p) => bill.deletePayment(c.q, c.user, p) },

  // B2.4 chi phí, báo cáo năm
  'expenses.list':        { fn: (c, p) => rep.expenseList(c.q, c.user, p) },
  'expenses.save':        { perm: 'EXPENSE_ADD',    fn: (c, p) => rep.saveExpense(c.q, c.user, p) },
  'expenses.delete':      { perm: 'EXPENSE_DELETE', fn: (c, p) => rep.deleteExpense(c.q, c.user, p) },
  'reports.year':         { perm: 'REPORT_VIEW',    fn: (c, p) => rep.reportYear(c.q, c.user, p) },
  'reports.pdf':          { perm: 'REPORT_VIEW',    fn: (c, p) => print.reportPdf(c.q, c.user, p) },
  'invoices.pdf':         { perm: 'INVOICE_EDIT',   fn: (c, p) => print.invoicePdf(c.q, c.env, c.user, p, c.origin) },
  'invoice.demoPdf':      { perm: 'INVOICE_EDIT',   fn: (c, p) => print.demoInvoicePdf(c.q, c.env, c.user, p) },

  // B2.6 in hợp đồng từ mẫu Word (.docx), mẫu hợp đồng
  'templates.save':       { perm: 'CONFIG_EDIT', fn: (c, p) => ct.saveTemplate(c.q, c.env, c.user, p) },
  'templates.delete':     { perm: 'CONFIG_EDIT', fn: (c, p) => ct.deleteTemplate(c.q, c.env, c.user, p) },
  'contracts.export':     { perm: 'TENANT_VIEW', fn: (c, p) => ct.exportContract(c.q, c.env, c.user, p) },
  'contracts.photosPdf':  { perm: 'TENANT_VIEW', fn: (c, p) => ct.handoverPhotosPdf(c.q, c.env, c.user, p) },
  'idDocs.preview':       { perm: 'CONFIG_EDIT', fn: async (c, p) => purgePreview(c.q, (await config.getConfig(c.q)).settings, p) }
};

function corsHeaders(env, req) {
  const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.get('Origin') || '';
  const h = { 'Vary': 'Origin' };
  if (origin && allowed.includes(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}

const json = (body, status, extra) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra)
});

/** origin: địa chỉ Worker (để dựng link hoá đơn gửi khách). */
export async function handleApi(env, body, origin, q0) {
  const q = q0 || db(env);
  try { return await runApi(env, body, origin, q); } finally { if (!q0) await q.end(); }
}

async function runApi(env, body, origin, q) {
  const action = String(body.action || '');
  const payload = body.payload || {};
  if (action === 'auth.login') {
    const r = await login(q, env, payload.username, payload.password);
    // withBoot: trả luôn dữ liệu mở app để trình duyệt khỏi gọi thêm 1 lượt (giống app cũ)
    if (payload.withBoot) {
      try { r.boot = await boot(q, env, await requireAuth(q, env, r.token), true); } catch (e) { /* trình duyệt tự gọi bootstrap */ }
    }
    return Object.assign(r, { version: APP_VERSION });
  }
  // trang đăng ký của khách: không cần đăng nhập, chỉ cần mã trong link
  const pub = intake.PUBLIC_ROUTES[action];
  if (pub) return pub(q, env, payload);
  const route = ROUTES[action];
  if (!route) throw new AppError('Không rõ thao tác: ' + action);
  const user = await requireAuth(q, env, body.token);
  if (route.perm && !user.perms[route.perm]) throw new AppError('Bạn không có quyền thực hiện thao tác này (' + route.perm + ').');
  return route.fn({ q, env, user, origin: origin || '' }, payload);
}

export default {
  async fetch(req, env, ctx) {
    // đóng kết nối Neon sau khi trả lời (test không có ctx thì đóng luôn)
    const wait = (p) => (ctx && ctx.waitUntil ? ctx.waitUntil(p) : p);
    const url = new URL(req.url);
    const cors = corsHeaders(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    if (req.method === 'GET' && url.pathname === '/health') {
      const need = ['DATABASE_URL', 'JWT_SECRET', 'R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY'];
      const missing = need.filter((k) => !env[k]);
      let dbOk = false;
      const q = db(env);
      try { await q('SELECT 1'); dbOk = true; } catch (e) { /* báo bên dưới */ } finally { wait(q.end()); }
      return json({ version: APP_VERSION, missingSecrets: missing, database: dbOk, bucket: !!env.FILES, importEnabled: !!env.IMPORT_SECRET }, 200, cors);
    }

    // Nạp dữ liệu từ Sheets (chỉ chủ nhà, cần IMPORT_SECRET). Trang do Worker phục vụ nên chỉ gọi cùng địa chỉ, không cần CORS.
    if (url.pathname === '/admin/import') {
      if (req.method === 'GET') return importPage(env);
      if (req.method === 'POST') {
        try {
          const q = db(env);
          try {
            const r = await handleImport(q, env, req);
            return json(r.body, r.status);
          } finally { wait(q.end()); }
        } catch (e) {
          console.error('import', e);
          return json({ ok: false, error: e.message }, 500);
        }
      }
    }

    // Trang hoá đơn gửi khách qua Zalo (không cần đăng nhập, chỉ cần chữ ký trong link)
    const hd = /^\/hd\/([^/]+)\/([\w-]+)$/.exec(url.pathname);
    if (req.method === 'GET' && hd) {
      const q = db(env);
      try { return await print.publicInvoicePage(q, env, decodeURIComponent(hd[1]), hd[2]); } finally { wait(q.end()); }
    }

    if (req.method === 'POST' && url.pathname === '/api') {
      let body;
      try { body = JSON.parse(await req.text()); } catch (e) { return json({ ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' }, 400, cors); }
      try {
        const q = db(env);
        try { return json({ ok: true, data: await handleApi(env, body, url.origin, q) }, 200, cors); } finally { wait(q.end()); }
      } catch (e) {
        if (!(e instanceof AppError)) console.error(body.action, e);
        return json({ ok: false, error: e instanceof AppError ? e.message : 'Lỗi hệ thống: ' + e.message, code: e.code }, 200, cors);
      }
    }
    return json({ ok: false, error: 'Không tìm thấy.' }, 404, cors);
  },

  async scheduled(_event, env, ctx) {
    const q = db(env);
    // 2 giờ sáng: dọn file tải dở / đã xoá; đúng ngày cấu hình thì tự xoá giấy tờ tuỳ thân quá hạn giữ
    ctx.waitUntil((async () => {
      try {
        await intake.sweepIntake(q, { username: 'tu-dong' });   // link hết hạn, hồ sơ quá hạn chờ duyệt → bỏ ảnh vào thùng rác
        const r = await files.cleanup(q, env);
        const pr = await purgeIdDocs(q, env, (await config.getConfig(q)).settings);
        if (pr.ran) console.log('purge', JSON.stringify(pr));
        return r;
      } finally { await q.end(); }
    })());
  }
};
