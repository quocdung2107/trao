// Cho phép `node` chạy trực tiếp file .ts của repo (Node 22 tự bỏ kiểu): thêm đuôi .ts cho import tương đối
// không ghi đuôi. Không cần cài thêm gói. Dùng: node --import ./scripts/ts-resolve.mjs <file.ts>
import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  if ((spec.startsWith("./") || spec.startsWith("../")) && !/\\.[cm]?[jt]sx?$/.test(spec)) {
    try { return await next(spec + ".ts", ctx); } catch {}
  }
  return next(spec, ctx);
}`),
  import.meta.url,
);
