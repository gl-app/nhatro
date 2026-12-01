/**
 * Sinh db/schema.sql từ shared/schema.js. Chạy: npm run schema
 * Không sửa schema.sql bằng tay; sửa shared/schema.js rồi chạy lại.
 */
import { writeFileSync } from 'node:fs';
import { TABLES, ID_SEQUENCES } from '../shared/schema.js';

const PG = { text: 'text', int: 'integer', num: 'numeric', date: 'date', ts: 'timestamptz', bool: 'boolean', json: 'text' };
const q = (s) => '"' + s + '"';

/** Chỉ mục cho các cột hay lọc/nối bảng. */
const INDEXES = {
  rooms: ['BlockID'], fees: ['Scope', 'ScopeID'], contracts: ['RoomID', 'BlockID', 'MainTenantID', 'Status'],
  contract_versions: ['ContractID'], contract_members: ['TenantID'], residence: ['ContractID', 'TenantID'],
  handover: ['ContractID'], meters: ['RoomID'], invoices: ['Period', 'ContractID', 'RoomID', 'BlockID', 'Status'],
  payments: ['InvoiceID', 'ContractID'], expenses: ['Period', 'BlockID'], files: ['EntityType', 'EntityID'],
  intake: ['Token', 'Status'], audit_log: ['Time', 'Entity', 'EntityID'], tenants: ['IdNo', 'Phone']
};

export function schemaSql() {
  const out = ['-- SINH TỰ ĐỘNG từ cf/shared/schema.js (npm run schema). Không sửa tay.', ''];
  for (const t of TABLES) {
    const lines = [];
    if (!t.pk) lines.push('  "id" bigserial PRIMARY KEY');
    for (const c of t.cols) {
      let def = '  ' + q(c.col) + ' ' + PG[c.type];
      if (c.type === 'bool') def += ' NOT NULL DEFAULT false';
      if (t.pk && t.pk.includes(c.name)) def += ' NOT NULL';
      if (c.name === 'UpdatedAt' || c.name === 'Time') def += ' DEFAULT now()';
      lines.push(def);
    }
    if (t.pk) lines.push('  PRIMARY KEY (' + t.pk.map((n) => q(t.cols.find((c) => c.name === n).col)).join(', ') + ')');
    out.push('CREATE TABLE IF NOT EXISTS ' + q(t.table) + ' (\n' + lines.join(',\n') + '\n);');
    for (const n of INDEXES[t.table] || []) {
      const c = t.cols.find((x) => x.name === n).col;
      out.push('CREATE INDEX IF NOT EXISTS ' + q(t.table + '_' + c + '_idx') + ' ON ' + q(t.table) + ' (' + q(c) + ');');
    }
    out.push('');
  }
  out.push('-- Bộ đếm mã (T00012, HD00003…), thay cho SEQ_* trong Script Properties.');
  out.push('CREATE TABLE IF NOT EXISTS "id_seq" (\n  "prefix" text PRIMARY KEY,\n  "pad" integer NOT NULL,\n  "last" integer NOT NULL DEFAULT 0\n);');
  out.push('INSERT INTO "id_seq" ("prefix", "pad") VALUES ' +
    Object.entries(ID_SEQUENCES).map(([p, [, , pad]]) => "('" + p + "', " + pad + ')').join(', ') + ' ON CONFLICT DO NOTHING;');
  out.push('');
  out.push('-- Phiên đăng nhập bị thu hồi trước hạn (đăng xuất, khoá tài khoản).');
  out.push('CREATE TABLE IF NOT EXISTS "revoked_sessions" (\n  "jti" text PRIMARY KEY,\n  "expires_at" timestamptz NOT NULL\n);');
  out.push('');
  out.push('-- Đếm số lần đăng nhập sai (khoá 15 phút sau 5 lần, giống app cũ).');
  out.push('CREATE TABLE IF NOT EXISTS "login_fails" (\n  "username" text PRIMARY KEY,\n  "count" integer NOT NULL DEFAULT 0,\n  "locked_until" timestamptz\n);');
  out.push('');
  return out.join('\n');
}

if (import.meta.url === 'file://' + process.argv[1]) {
  writeFileSync(new URL('./schema.sql', import.meta.url), schemaSql());
  console.log('Đã ghi db/schema.sql (' + TABLES.length + ' bảng).');
}

