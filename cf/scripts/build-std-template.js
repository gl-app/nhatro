/**
 * Nhúng mẫu hợp đồng chuẩn (docs/Hop-dong-thue-phong-tro-MAU.docx) vào Worker dạng base64,
 * để nút "Tạo mẫu chuẩn" chạy được khi Worker chỉ là 1 file dán vào Cloudflare.
 */
import { readFileSync, writeFileSync } from 'node:fs';
const src = new URL('../../docs/Hop-dong-thue-phong-tro-MAU.docx', import.meta.url);
const out = new URL('../worker/src/std-template.gen.js', import.meta.url);
const b64 = readFileSync(src).toString('base64');
writeFileSync(out, '// Tự sinh bởi scripts/build-std-template.js từ docs/Hop-dong-thue-phong-tro-MAU.docx — đừng sửa tay.\n' +
  'export const STD_TEMPLATE_B64 = ' + JSON.stringify(b64) + ';\n');
