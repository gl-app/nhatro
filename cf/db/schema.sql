-- SINH TỰ ĐỘNG từ cf/shared/schema.js (npm run schema). Không sửa tay.

CREATE TABLE IF NOT EXISTS "settings" (
  "key" text NOT NULL,
  "value" text,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("key")
);

CREATE TABLE IF NOT EXISTS "users" (
  "username" text NOT NULL,
  "password_hash" text,
  "salt" text,
  "full_name" text,
  "phone" text,
  "role" text,
  "block_scope" text,
  "active" boolean NOT NULL DEFAULT false,
  "last_login" timestamptz,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("username")
);

CREATE TABLE IF NOT EXISTS "permissions" (
  "permission" text NOT NULL,
  "label" text,
  "admin" boolean NOT NULL DEFAULT false,
  "manager" boolean NOT NULL DEFAULT false,
  "accountant" boolean NOT NULL DEFAULT false,
  "viewer" boolean NOT NULL DEFAULT false,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("permission")
);

CREATE TABLE IF NOT EXISTS "blocks" (
  "block_id" text NOT NULL,
  "block_name" text,
  "address" text,
  "contact1_name" text,
  "contact1_phone" text,
  "contact2_name" text,
  "contact2_phone" text,
  "bank_name" text,
  "bank_bin" text,
  "bank_account_no" text,
  "bank_account_name" text,
  "water_mode" text,
  "note" text,
  "active" boolean NOT NULL DEFAULT false,
  "deposit_default" numeric,
  "pay_cycle" text,
  "pay_day" integer,
  "contract_template" text,
  "owner_profile" text,
  "deposit_refund_days" integer,
  "extra_person_fee" numeric,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("block_id")
);

CREATE TABLE IF NOT EXISTS "rooms" (
  "room_id" text NOT NULL,
  "block_id" text,
  "room_no" text,
  "floor" text,
  "area_m2" numeric,
  "max_people" integer,
  "base_rent" numeric,
  "deposit_default" numeric,
  "wifi_ssid" text,
  "wifi_password" text,
  "amenities" text,
  "description" text,
  "status" text,
  "cover_file_id" text,
  "active" boolean NOT NULL DEFAULT false,
  "pay_cycle" text,
  "pay_day" integer,
  "contract_template" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("room_id")
);
CREATE INDEX IF NOT EXISTS "rooms_block_id_idx" ON "rooms" ("block_id");

CREATE TABLE IF NOT EXISTS "fees" (
  "fee_id" text NOT NULL,
  "scope" text,
  "scope_id" text,
  "fee_name" text,
  "calc_type" text,
  "unit_price" numeric,
  "unit" text,
  "effective_from" date,
  "active" boolean NOT NULL DEFAULT false,
  "free" boolean NOT NULL DEFAULT false,
  "order" numeric,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("fee_id")
);
CREATE INDEX IF NOT EXISTS "fees_scope_idx" ON "fees" ("scope");
CREATE INDEX IF NOT EXISTS "fees_scope_id_idx" ON "fees" ("scope_id");

CREATE TABLE IF NOT EXISTS "lists" (
  "list_name" text NOT NULL,
  "value" text NOT NULL,
  "label" text,
  "order" numeric,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("list_name", "value")
);

CREATE TABLE IF NOT EXISTS "templates" (
  "template_key" text NOT NULL,
  "doc_id" text,
  "name" text,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("template_key")
);

CREATE TABLE IF NOT EXISTS "tenants" (
  "tenant_id" text NOT NULL,
  "full_name" text,
  "dob" date,
  "gender" text,
  "id_no" text,
  "id_issue_date" date,
  "id_issue_place" text,
  "permanent_address" text,
  "phone" text,
  "zalo" text,
  "job" text,
  "vehicle_plate" text,
  "emergency_contact" text,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("tenant_id")
);
CREATE INDEX IF NOT EXISTS "tenants_id_no_idx" ON "tenants" ("id_no");
CREATE INDEX IF NOT EXISTS "tenants_phone_idx" ON "tenants" ("phone");

CREATE TABLE IF NOT EXISTS "contracts" (
  "contract_id" text NOT NULL,
  "room_id" text,
  "block_id" text,
  "main_tenant_id" text,
  "deposit_date" date,
  "deposit_amount" numeric,
  "start_date" date,
  "end_date" date,
  "move_out_date" date,
  "rent_price" numeric,
  "people" integer,
  "optional_fees" text,
  "status" text,
  "deposit_refund" numeric,
  "deposit_refund_date" date,
  "note" text,
  "deposit_refund_days" integer,
  "extra_person_fee" numeric,
  "fee_prices" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("contract_id")
);
CREATE INDEX IF NOT EXISTS "contracts_room_id_idx" ON "contracts" ("room_id");
CREATE INDEX IF NOT EXISTS "contracts_block_id_idx" ON "contracts" ("block_id");
CREATE INDEX IF NOT EXISTS "contracts_main_tenant_id_idx" ON "contracts" ("main_tenant_id");
CREATE INDEX IF NOT EXISTS "contracts_status_idx" ON "contracts" ("status");

CREATE TABLE IF NOT EXISTS "contract_versions" (
  "version_id" text NOT NULL,
  "contract_id" text,
  "version_no" integer,
  "type" text,
  "sign_date" date,
  "effective_from" date,
  "start_date" date,
  "end_date" date,
  "rent_price" numeric,
  "deposit_amount" numeric,
  "optional_fees" text,
  "fee_prices" text,
  "extra_person_fee" numeric,
  "deposit_refund_days" integer,
  "fees_snapshot" text,
  "note" text,
  "doc_file_id" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("version_id")
);
CREATE INDEX IF NOT EXISTS "contract_versions_contract_id_idx" ON "contract_versions" ("contract_id");

CREATE TABLE IF NOT EXISTS "contract_members" (
  "contract_id" text NOT NULL,
  "tenant_id" text NOT NULL,
  "relation" text,
  "join_date" date,
  "leave_date" date,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("contract_id", "tenant_id")
);
CREATE INDEX IF NOT EXISTS "contract_members_tenant_id_idx" ON "contract_members" ("tenant_id");

CREATE TABLE IF NOT EXISTS "residence" (
  "res_id" text NOT NULL,
  "contract_id" text,
  "tenant_id" text,
  "type" text,
  "status" text,
  "submit_date" date,
  "approve_date" date,
  "expiry_date" date,
  "missing_docs" text,
  "note" text,
  "done" boolean NOT NULL DEFAULT false,
  "done_by" text,
  "done_at" timestamptz,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("res_id")
);
CREATE INDEX IF NOT EXISTS "residence_contract_id_idx" ON "residence" ("contract_id");
CREATE INDEX IF NOT EXISTS "residence_tenant_id_idx" ON "residence" ("tenant_id");

CREATE TABLE IF NOT EXISTS "handover" (
  "handover_id" text NOT NULL,
  "contract_id" text,
  "type" text,
  "date" date,
  "elec_index" numeric,
  "water_index" numeric,
  "checklist" text,
  "damage" text,
  "deduct_amount" numeric,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("handover_id")
);
CREATE INDEX IF NOT EXISTS "handover_contract_id_idx" ON "handover" ("contract_id");

CREATE TABLE IF NOT EXISTS "meters" (
  "period" text NOT NULL,
  "room_id" text NOT NULL,
  "elec_old" numeric,
  "elec_new" numeric,
  "water_old" numeric,
  "water_new" numeric,
  "read_date" date,
  "note" text,
  "elec_mode" text,
  "elec_amount" numeric,
  "elec_bill_file_id" text,
  "water_amount" numeric,
  "water_bill_file_id" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("period", "room_id")
);
CREATE INDEX IF NOT EXISTS "meters_room_id_idx" ON "meters" ("room_id");

CREATE TABLE IF NOT EXISTS "invoices" (
  "invoice_id" text NOT NULL,
  "period" text,
  "contract_id" text,
  "room_id" text,
  "block_id" text,
  "issue_date" date,
  "due_date" date,
  "sub_total" numeric,
  "discount" numeric,
  "prev_debt" numeric,
  "total" numeric,
  "paid" numeric,
  "balance" numeric,
  "status" text,
  "pdf_file_id" text,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("invoice_id")
);
CREATE INDEX IF NOT EXISTS "invoices_period_idx" ON "invoices" ("period");
CREATE INDEX IF NOT EXISTS "invoices_contract_id_idx" ON "invoices" ("contract_id");
CREATE INDEX IF NOT EXISTS "invoices_room_id_idx" ON "invoices" ("room_id");
CREATE INDEX IF NOT EXISTS "invoices_block_id_idx" ON "invoices" ("block_id");
CREATE INDEX IF NOT EXISTS "invoices_status_idx" ON "invoices" ("status");

CREATE TABLE IF NOT EXISTS "invoice_lines" (
  "invoice_id" text NOT NULL,
  "line_no" integer NOT NULL,
  "fee_id" text,
  "calc_type" text,
  "description" text,
  "qty" numeric,
  "unit_price" numeric,
  "amount" numeric,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("invoice_id", "line_no")
);

CREATE TABLE IF NOT EXISTS "payments" (
  "payment_id" text NOT NULL,
  "invoice_id" text,
  "contract_id" text,
  "pay_date" date,
  "amount" numeric,
  "method" text,
  "ref_no" text,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("payment_id")
);
CREATE INDEX IF NOT EXISTS "payments_invoice_id_idx" ON "payments" ("invoice_id");
CREATE INDEX IF NOT EXISTS "payments_contract_id_idx" ON "payments" ("contract_id");

CREATE TABLE IF NOT EXISTS "expenses" (
  "expense_id" text NOT NULL,
  "period" text,
  "block_id" text,
  "category" text,
  "amount" numeric,
  "pay_date" date,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("expense_id")
);
CREATE INDEX IF NOT EXISTS "expenses_period_idx" ON "expenses" ("period");
CREATE INDEX IF NOT EXISTS "expenses_block_id_idx" ON "expenses" ("block_id");

CREATE TABLE IF NOT EXISTS "files" (
  "file_id" text NOT NULL,
  "entity_type" text,
  "entity_id" text,
  "doc_type" text,
  "drive_file_id" text,
  "file_name" text,
  "mime_type" text,
  "size_kb" integer,
  "r2_key" text,
  "thumb_key" text,
  "width" integer,
  "height" integer,
  "sha256" text,
  "status" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("file_id")
);
CREATE INDEX IF NOT EXISTS "files_entity_type_idx" ON "files" ("entity_type");
CREATE INDEX IF NOT EXISTS "files_entity_id_idx" ON "files" ("entity_id");

CREATE TABLE IF NOT EXISTS "intake" (
  "intake_id" text NOT NULL,
  "token" text,
  "room_id" text,
  "block_id" text,
  "label" text,
  "status" text,
  "expires_at" timestamptz,
  "created_by" text,
  "submitted_at" timestamptz,
  "full_name" text,
  "phone" text,
  "data" text,
  "tenant_id" text,
  "reviewed_by" text,
  "reviewed_at" timestamptz,
  "note" text,
  "updated_at" timestamptz DEFAULT now(),
  "updated_by" text,
  PRIMARY KEY ("intake_id")
);
CREATE INDEX IF NOT EXISTS "intake_token_idx" ON "intake" ("token");
CREATE INDEX IF NOT EXISTS "intake_status_idx" ON "intake" ("status");

CREATE TABLE IF NOT EXISTS "audit_log" (
  "id" bigserial PRIMARY KEY,
  "time" timestamptz DEFAULT now(),
  "user" text,
  "action" text,
  "entity" text,
  "entity_id" text,
  "detail" text
);
CREATE INDEX IF NOT EXISTS "audit_log_time_idx" ON "audit_log" ("time");
CREATE INDEX IF NOT EXISTS "audit_log_entity_idx" ON "audit_log" ("entity");
CREATE INDEX IF NOT EXISTS "audit_log_entity_id_idx" ON "audit_log" ("entity_id");

-- Bộ đếm mã (T00012, HD00003…), thay cho SEQ_* trong Script Properties.
CREATE TABLE IF NOT EXISTS "id_seq" (
  "prefix" text PRIMARY KEY,
  "pad" integer NOT NULL,
  "last" integer NOT NULL DEFAULT 0
);
INSERT INTO "id_seq" ("prefix", "pad") VALUES ('F', 6), ('T', 5), ('HD', 5), ('BG', 5), ('TT', 5), ('PT', 5), ('CP', 5), ('DK', 5), ('FEE', 3), ('HDM', 2) ON CONFLICT DO NOTHING;

-- Phiên đăng nhập bị thu hồi trước hạn (đăng xuất, khoá tài khoản).
CREATE TABLE IF NOT EXISTS "revoked_sessions" (
  "jti" text PRIMARY KEY,
  "expires_at" timestamptz NOT NULL
);

-- Đếm số lần đăng nhập sai (khoá 15 phút sau 5 lần, giống app cũ).
CREATE TABLE IF NOT EXISTS "login_fails" (
  "username" text PRIMARY KEY,
  "count" integer NOT NULL DEFAULT 0,
  "locked_until" timestamptz
);
