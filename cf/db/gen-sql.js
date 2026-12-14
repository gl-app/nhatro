/**
 * Sinh db/schema.sql từ shared/schema.js. Chạy: npm run schema
 * Không sửa schema.sql bằng tay; sửa shared/schema.js rồi chạy lại.
 */
import { writeFileSync } from 'node:fs';
import { TABLES } from '../shared/schema.js';
import { schemaSql } from '../shared/sql.js';

export { schemaSql };

if (import.meta.url === 'file://' + process.argv[1]) {
  writeFileSync(new URL('./schema.sql', import.meta.url), schemaSql());
  console.log('Đã ghi db/schema.sql (' + TABLES.length + ' bảng).');
}

