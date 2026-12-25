// Local preview: rebuilds on every change under src/ or public/ and reloads the browser.
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, statSync, watch } from "node:fs";
import { readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const port = Number(process.env.PORT) || 4321;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".json": "application/json", ".ico": "image/x-icon", ".webp": "image/webp", ".mp3": "audio/mpeg",
};
const RELOAD = '<script>new EventSource("/__reload").onmessage = () => location.reload();</script>';
const clients = new Set();

const build = () => {
  const r = spawnSync(process.execPath, ["build.mjs"], { cwd: root, stdio: "inherit" });
  if (r.status === 0) for (const res of clients) res.write("data: reload\n\n");
};
build();

let timer;
for (const dir of ["src", "public"]) {
  watch(path.join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 150);
  });
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/__reload") {
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" });
      clients.add(res);
      req.on("close", () => clients.delete(res));
      return;
    }
    let file = path.join(dist, decodeURIComponent(url.pathname));
    if (!file.startsWith(dist)) return res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
    let status = 200;
    if (!existsSync(file)) [file, status] = [path.join(dist, "404.html"), 404];
    const type = TYPES[path.extname(file)] || "application/octet-stream";
    res.writeHead(status, { "content-type": type, "cache-control": "no-store" });
    if (type.startsWith("text/html")) res.end((await readFile(file, "utf8")).replace("</body>", `${RELOAD}</body>`));
    else createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`Kurdish Tech site: http://localhost:${port}`));
