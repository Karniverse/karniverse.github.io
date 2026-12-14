import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");

const portArg = process.argv.find((a) => a.startsWith("--port="));
const baseArg = process.argv.find((a) => a.startsWith("--base="));
const PORT = Number(portArg?.split("=")[1] || process.env.PORT || 4173);
const RAW_BASE = baseArg?.split("=")[1] || process.env.CHAMELEON_BASE || "/";
const BASE = RAW_BASE === "/" ? "/" : `/${RAW_BASE.replace(/^\/+|\/+$/g, "")}/`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".ico": "image/x-icon"
};

function resolveFile(urlPath) {
  const cleanUrl = decodeURIComponent(urlPath.split("?")[0]);
  if (!cleanUrl.startsWith(BASE)) {
    return null;
  }
  const rel = cleanUrl.slice(BASE.length);
  const safeRel = normalize(rel).replace(/^(\.\.(\/|\\|$))+/, "");
  let target = join(DIST, safeRel);

  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, "index.html");
  } else if (!existsSync(target) && !extname(target)) {
    const htmlCandidate = `${target}.html`;
    const indexCandidate = join(target, "index.html");
    if (existsSync(indexCandidate)) target = indexCandidate;
    else if (existsSync(htmlCandidate)) target = htmlCandidate;
  }

  if (existsSync(target) && statSync(target).isFile()) {
    return target;
  }
  return join(DIST, "404.html");
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || "/";
  if (BASE !== "/" && urlPath === "/") {
    res.writeHead(302, { Location: BASE });
    res.end();
    return;
  }
  const filePath = resolveFile(urlPath);
  if (!filePath || !existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }
  const is404 = filePath.endsWith("404.html") && !urlPath.endsWith("404.html");
  const type = MIME[extname(filePath).toLowerCase()] || "application/octet-stream";
  res.writeHead(is404 ? 404 : 200, {
    "Content-Type": type,
    "Cache-Control": "no-store"
  });
  createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[preview] Serving ${DIST}`);
  console.log(`[preview] URL: http://127.0.0.1:${PORT}${BASE}`);
});
