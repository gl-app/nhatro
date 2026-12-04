/**
 * B2.6: mẫu hợp đồng Word (.docx) trên R2, in hợp đồng (trộn ngay trong Worker), PDF ảnh nhận phòng.
 */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';
import { schemaSql, splitDdl } from '../shared/sql.js';
import { handleApi } from '../worker/src/index.js';
import { legacyHash, clearPermCache } from '../worker/src/auth.js';
import { mergeDocx } from '../worker/src/docx.js';
import { numToWordsVi } from '../worker/src/contracts.js';

let pg, env, admin, ql, HD;
const objects = {};
const PERMS = ['ROOM_VIEW', 'ROOM_EDIT', 'TENANT_VIEW', 'TENANT_EDIT', 'ID_DOC_VIEW', 'CONFIG_EDIT'];

async function call(action, payload, token) {
  try { return { ok: true, data: await handleApi(env, { action, payload, token }) }; } catch (e) { return { ok: false, error: e.message, code: e.code }; }
}
const ok = (r) => { assert.equal(r.ok, true, r.error); return r.data; };
const err = (r) => { assert.equal(r.ok, false, 'phải báo lỗi'); return r.error; };
const docXml = (b64) => strFromU8(unzipSync(new Uint8Array(Buffer.from(b64, 'base64')))['word/document.xml']);
const plain = (xml) => xml.replace(/<w:tab\/>/g, ' ').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '');

/** File Word tối giản: mỗi phần tử là 1 đoạn văn, mỗi đoạn là các run [chữ, đậm?]. */
function makeDocx(paras) {
  const body = paras.map((runs) => '<w:p>' + runs.map(([t, b]) => '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/>' + (b ? '<w:b/>' : '') +
    '<w:sz w:val="26"/></w:rPr><w:t xml:space="preserve">' + t + '</w:t></w:r>').join('') + '</w:p>').join('');
  return zipSync({
    '[Content_Types].xml': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    '_rels/.rels': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'),
    'word/document.xml': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>')
  });
}

before(async () => {
  pg = new PGlite();
  for (const s of splitDdl(schemaSql())) await pg.exec(s);
  env = {
    SQL: (t, p) => pg.query(t, p).then((r) => r.rows), JWT_SECRET: 'c'.repeat(40),
    R2_ACCOUNT_ID: 'acc', R2_ACCESS_KEY_ID: 'AK', R2_SECRET_ACCESS_KEY: 'SK',
    FILES: {
      async head(k) { return objects[k] || null; },
      async put(k, bytes, o) { objects[k] = { bytes: new Uint8Array(bytes), httpMetadata: (o || {}).httpMetadata }; },
      async get(k) { const o = objects[k]; return o && o.bytes ? { httpMetadata: o.httpMetadata, arrayBuffer: async () => o.bytes.slice().buffer } : null; },
      async delete(keys) { [].concat(keys).forEach((k) => delete objects[k]); }
    }
  };
  for (const [u, role] of [['admin', 'ADMIN'], ['ql', 'MANAGER']]) {
    await pg.query('INSERT INTO users (username, password_hash, salt, full_name, role, block_scope, active) VALUES ($1,$2,$3,$4,$5,$6,true)',
      [u, await legacyHash('s', 'matkhau1'), 's', u, role, '*']);
  }
  for (const p of PERMS) await pg.query('INSERT INTO permissions (permission, admin, manager) VALUES ($1, true, $2)', [p, p !== 'CONFIG_EDIT']);
  await pg.exec(`INSERT INTO blocks (block_id, block_name, address, active, bank_name, bank_account_no, owner_profile) VALUES ('A1', 'Dãy A', '12 Lê Lợi', true, 'VCB', '0123', '1');
    INSERT INTO rooms (room_id, block_id, room_no, base_rent, status, active, max_people, amenities) VALUES ('A1-101', 'A1', '101', 3000000, 'TRONG', true, 3, 'Giường, Tủ lạnh');
    INSERT INTO fees (fee_id, scope, scope_id, fee_name, calc_type, unit_price, unit, active, free, "order") VALUES
      ('FEE001', 'BLOCK', 'A1', 'Tiền điện', 'METER_ELEC', 3500, 'kWh', true, false, 1), ('FEE002', 'BLOCK', 'A1', 'Rác', 'PER_ROOM', 20000, '', true, false, 2);
    INSERT INTO lists (list_name, value, label, "order") VALUES ('PayCycle', 'DAU_THANG', 'Đầu tháng', 1), ('CalcType', 'METER_ELEC', 'Theo chỉ số điện', 1);
    INSERT INTO settings (key, value) VALUES ('OWNER_NAME', 'Nguyễn Chủ Trọ');`);
  clearPermCache();
  admin = ok(await call('auth.login', { username: 'admin', password: 'matkhau1' })).token;
  ql = ok(await call('auth.login', { username: 'ql', password: 'matkhau1' })).token;
  const t1 = ok(await call('tenants.save', { FullName: 'Trần Thị Bé', Phone: '0905170985', IdNo: '049200001234' }, admin)).tenant.TenantID;
  HD = ok(await call('contracts.create', { RoomID: 'A1-101', MainTenantID: t1, moveIn: true, StartDate: '2026-11-10', EndDate: '2027-05-10',
    Date: '2026-11-10', RentPrice: 3000000, DepositAmount: 3500000, ElecIndex: 100, WaterIndex: 10 }, admin)).contract.ContractID;
});

test('số tiền bằng chữ', () => {
  assert.equal(numToWordsVi(3500000), 'Ba triệu năm trăm nghìn đồng');
  assert.equal(numToWordsVi(1021000), 'Một triệu không trăm hai mươi mốt nghìn đồng');
  assert.equal(numToWordsVi(0), 'Không đồng');
});

test('trộn file Word: trường bị cắt nhiều run, trường lạ, bảng đứng 1 dòng, ký tự đặc biệt', () => {
  const src = makeDocx([[['Bên B: {{KH', true], ['ACH_', false], ['TEN}} – {{LA_LUNG}} {{PHI_KHONG_CO}}', false]],
    [['{{', false], ['BANG_GIA}}', false]], [['Giữa câu: {{BANG_GIA}}.', false]]]);
  const out = mergeDocx(src, { data: { KHACH_TEN: 'A & <B>' }, tables: { BANG_GIA: [['Khoản', 'Đơn giá'], ['Rác', '20.000 đ']] }, inline: { BANG_GIA: 'Rác – 20.000 đ' } });
  const xml = strFromU8(unzipSync(out.bytes)['word/document.xml']);
  assert.deepEqual(out.unknown, ['LA_LUNG']);
  assert.match(xml, /<w:b\/><w:sz w:val="26"\/><\/w:rPr><w:t xml:space="preserve">Bên B: A &amp; &lt;B&gt;<\/w:t>/);   // giữ định dạng run đầu
  assert.equal((xml.match(/<w:tbl>/g) || []).length, 1);
  assert.match(xml, /<w:rFonts w:ascii="Arial" w:hAnsi="Arial"\/><w:b\/><w:bCs\/><w:sz w:val="26"\/>/);           // tiêu đề bảng đậm, phông theo dòng
  assert.match(plain(xml), /Giữa câu: Rác – 20\.000 đ\./);
  assert.doesNotMatch(xml, /\{\{|\}\}/);
  assert.match(xml, /<\/w:tbl><w:p>/);
});

test('mẫu chuẩn, in hợp đồng Word / PDF, mẫu Google Docs cũ, thay file giữ mã, xoá mẫu', async () => {
  assert.match(err(await call('templates.save', { Name: 'X', std: true }, ql)), /quyền/);
  assert.match(err(await call('contracts.export', { ContractID: HD, format: 'docx' }, admin)), /Chưa có hợp đồng mẫu/);
  assert.match(err(await call('templates.save', { Name: 'G', link: 'https://docs.google.com/document/d/abc/edit' }, admin)), /Tải xuống/);
  assert.match(err(await call('templates.save', { Name: 'Hỏng', base64: Buffer.from('không phải zip').toString('base64') }, admin)), /không phải Word/);
  const d = ok(await call('templates.save', { Name: 'Hợp đồng chuẩn', std: true }, admin));
  assert.equal(d.templates.length, 1);
  const T = d.templates[0];
  assert.equal(T.TemplateKey, 'HDM01');
  assert.match(T.DocId, /^r2:system\/templates\/HDM01-\d{8}-\d{6}\.docx$/);
  assert.equal(T.legacy, false);
  assert.match(T.url, /^https:\/\/acc\.r2\.cloudflarestorage\.com\/.+X-Amz-Signature=/);
  assert.ok(d.saved.fields.includes('BANG_GIA'));
  assert.ok(objects[T.DocId.slice(3)]);

  const r = ok(await call('contracts.export', { ContractID: HD, format: 'docx' }, ql));
  assert.equal(r.name, 'HOPDONG_A1-101_' + HD + '_TranThiBe.docx');
  assert.equal(r.toPdf, false);
  assert.deepEqual(r.unknown, []);
  const text = plain(docXml(r.base64));
  for (const s of ['Trần Thị Bé', '0905.170.985', '049200001234', 'Nguyễn Chủ Trọ', '3.000.000 đ', 'Ba triệu năm trăm nghìn đồng', '10/11/2026', '10/05/2027', '06 tháng', 'Giường', 'Người đứng tên']) {
    assert.ok(text.includes(s), 'thiếu ' + s);
  }
  assert.doesNotMatch(text, /\{\{/);
  assert.equal((docXml(r.base64).match(/<w:tbl>/g) || []).length, 2 + 3);   // mẫu chuẩn có sẵn 2 bảng (khung ký) + 3 bảng trộn
  assert.equal(ok(await call('contracts.export', { ContractID: HD, format: 'pdf' }, ql)).toPdf, true);

  // mẫu chuyển từ app cũ (mã Google Docs) → báo tải lại file Word
  await pg.exec(`INSERT INTO templates (template_key, doc_id, name) VALUES ('HDM02', '1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789', 'Mẫu cũ')`);
  const d2 = ok(await call('templates.data', {}, ql));
  assert.deepEqual(d2.templates.map((t) => [t.TemplateKey, t.legacy, !!t.url]), [['HDM01', false, true], ['HDM02', true, false]]);
  assert.match(err(await call('contracts.export', { ContractID: HD, format: 'pdf', TemplateKey: 'HDM02' }, ql)), /còn là Google Docs.*Thay file Word/);
  await pg.exec(`UPDATE blocks SET contract_template = 'HDM02' WHERE block_id = 'A1'`);
  assert.match(err(await call('contracts.export', { ContractID: HD, format: 'pdf' }, ql)), /Mẫu cũ/);
  // thay file Word cho mẫu cũ: giữ mã HDM02 nên dãy không phải gán lại
  const own = makeDocx([[['Phụ lục {{SO_HOP_DONG}} – {{NOI_DUNG_THAY_DOI}}', false]]]);
  const d3 = ok(await call('templates.save', { TemplateKey: 'HDM02', Name: 'Mẫu riêng', base64: 'data:application/octet-stream;base64,' + Buffer.from(own).toString('base64') }, admin));
  assert.deepEqual(d3.saved, { TemplateKey: 'HDM02', fields: ['SO_HOP_DONG', 'NOI_DUNG_THAY_DOI'] });
  const r2 = ok(await call('contracts.export', { ContractID: HD, format: 'docx' }, ql));
  assert.equal(r2.template, 'Mẫu riêng');
  assert.match(plain(docXml(r2.base64)), new RegExp('Phụ lục ' + HD + ' – …'));
  // thay file lần nữa → file cũ trên R2 bị xoá
  const k1 = d3.templates.find((t) => t.TemplateKey === 'HDM02').DocId.slice(3);
  await new Promise((s) => setTimeout(s, 1100));
  const d4 = ok(await call('templates.save', { TemplateKey: 'HDM02', Name: 'Mẫu riêng', base64: Buffer.from(own).toString('base64') }, admin));
  assert.ok(!objects[k1]);
  assert.match(err(await call('templates.delete', { TemplateKey: 'HDM02' }, admin)), /đang được gán cho: Dãy A/);
  await pg.exec(`UPDATE blocks SET contract_template = '' WHERE block_id = 'A1'`);
  const k2 = d4.templates.find((t) => t.TemplateKey === 'HDM02').DocId.slice(3);
  assert.deepEqual(ok(await call('templates.delete', { TemplateKey: 'HDM02' }, admin)).templates.map((t) => t.TemplateKey), ['HDM01']);
  assert.ok(!objects[k2]);
});

test('in lần ký gia hạn: ngày ký phụ lục, giá cũ → mới, nội dung thay đổi', async () => {
  ok(await call('contracts.amend', { ContractID: HD, renew: true, SignDate: '2027-05-01', EffectiveFrom: '2027-05-11', EndDate: '2027-11-10', RentPrice: 3300000 }, admin));
  const own = makeDocx([[['{{LOAI_VAN_BAN}} lần {{LAN_KY}} ngày {{NGAY_KY}}: {{NOI_DUNG_THAY_DOI}}. Giá cũ {{GIA_THUE_CU}}', false]]]);
  const d = ok(await call('templates.save', { Name: 'Phụ lục', base64: Buffer.from(own).toString('base64') }, admin));
  const key = d.saved.TemplateKey;
  const t2 = plain(docXml(ok(await call('contracts.export', { ContractID: HD, format: 'docx', TemplateKey: key }, ql)).base64));
  assert.match(t2, /Gia hạn \+ điều chỉnh giá lần 02 ngày 01\/05\/2027: Gia hạn đến 10\/11\/2027 \(trước: 10\/05\/2027\); Giá thuê 3\.000\.000 đ → 3\.300\.000 đ\/tháng\. Giá cũ 3\.000\.000 đ/);
  const t1 = plain(docXml(ok(await call('contracts.export', { ContractID: HD, format: 'docx', TemplateKey: key, VersionNo: 1 }, ql)).base64));
  assert.match(t1, /Hợp đồng gốc lần 01/);
  assert.match(err(await call('contracts.export', { ContractID: HD, format: 'docx', TemplateKey: key, VersionNo: 9 }, ql)), /lần ký 9/);
});

test('PDF ảnh nhận phòng: HTML 4 ảnh / trang từ R2', async () => {
  assert.match(err(await call('contracts.photosPdf', { ContractID: HD }, ql)), /chưa có ảnh nhận phòng/);
  for (let i = 1; i <= 5; i++) {
    const key = 'handover/' + HD + '/NHANPHONG/' + i + '.webp';
    objects[key] = { bytes: new Uint8Array([82, 73, 70, 70, i]), httpMetadata: { contentType: 'image/webp' } };
    await pg.query(`INSERT INTO files (file_id, entity_type, entity_id, doc_type, mime_type, r2_key, status) VALUES ($1, 'CONTRACT', $2, $3, 'image/webp', $4, 'OK')`,
      ['F00000' + i, HD, i === 5 ? 'DEL:NHANPHONG' : 'NHANPHONG', key]);
  }
  const r = ok(await call('contracts.photosPdf', { ContractID: HD }, ql));
  assert.equal(r.count, 4);
  assert.equal(r.name, 'ANH_NHAN_PHONG_A1-101_' + HD + '_TranThiBe.pdf');
  assert.equal((r.html.match(/<section data-page>/g) || []).length, 1);
  assert.equal((r.html.match(/src="data:image\/webp;base64,/g) || []).length, 4);
  assert.match(r.html, /Chỉ số điện:<\/b> 100 kWh/);
});
