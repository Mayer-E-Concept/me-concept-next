import { readFileSync } from "node:fs";
import { join } from "node:path";

const PASS_HTML = readFileSync(
  join(process.cwd(), "public", "pass", "index.html"),
  "utf8",
);

const HEADERS: HeadersInit = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function GET() {
  return new Response(PASS_HTML, { status: 200, headers: HEADERS });
}

export async function HEAD() {
  return new Response(null, { status: 200, headers: HEADERS });
}
