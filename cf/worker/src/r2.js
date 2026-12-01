/**
 * r2.js — Presigned URL cho bucket R2 private (chuẩn S3 SigV4, ký bằng aws4fetch).
 * Trình duyệt PUT/GET thẳng lên R2, Worker không phải chuyển nội dung file.
 */
import { AwsClient } from 'aws4fetch';

export const PUT_TTL = 300;   // 5 phút để tải lên
export const GET_TTL = 300;   // link xem hết hạn sau 5 phút

function client(env) {
  if (!env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY || !env.R2_ACCOUNT_ID) {
    throw new Error('Chưa cấu hình khoá R2 (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY).');
  }
  return new AwsClient({ accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto' });
}

function objectUrl(env, key, ttl) {
  const bucket = env.R2_BUCKET || 'nhatro-files';
  const path = key.split('/').map(encodeURIComponent).join('/');
  return `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${bucket}/${path}?X-Amz-Expires=${ttl}`;
}

/** URL để trình duyệt PUT file. Content-Type bị ký cố định: gửi sai loại file thì R2 từ chối. */
export async function presignPut(env, key, contentType) {
  const signed = await client(env).sign(objectUrl(env, key, PUT_TTL), {
    method: 'PUT', headers: { 'Content-Type': contentType }, aws: { signQuery: true, allHeaders: true }
  });
  return signed.url;
}

export async function presignGet(env, key, downloadName) {
  let url = objectUrl(env, key, GET_TTL);
  if (downloadName) url += '&response-content-disposition=' + encodeURIComponent('inline; filename="' + downloadName.replace(/[^\w.-]/g, '_') + '"');
  const signed = await client(env).sign(url, { method: 'GET', aws: { signQuery: true } });
  return signed.url;
}
