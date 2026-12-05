// Tiny static file server for the browser tests: serves the repo root, plus
// optional aliases (e.g. a different skyfolk.js for the baseline
// tool). No dependencies.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The ports above 1023 that Chromium refuses to load (its kRestrictedPorts);
// the system can hand any of them out as a free port.
export const UNSAFE_PORTS = new Set([1719, 1720, 1723, 2049, 3659, 4045, 4190, 5060, 5061, 6000, 6566, 6665, 6666, 6667, 6668, 6669, 6679, 6697, 10080]);

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const TYPES = { ".js": "text/javascript", ".mjs": "text/javascript", ".html": "text/html", ".json": "application/json", ".css": "text/css" };

// aliases: { "/__alt/skyfolk.js": "/abs/path/file.js" }
export function serve(aliases = {}) {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const url = decodeURIComponent(req.url.split("?")[0]);
      const file = aliases[url] || path.join(ROOT, path.normalize(url).replace(/^([/\\])+/, ""));
      if (!aliases[url] && !file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      fs.readFile(file, (err, buf) => {
        if (err) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
        res.end(buf);
      });
    });
    // a free port, but not one the browser refuses to load (net::ERR_UNSAFE_PORT)
    const listen = () => srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      if (UNSAFE_PORTS.has(port)) return srv.close(listen);
      resolve({ url: `http://127.0.0.1:${port}`, close: () => new Promise((r) => srv.close(r)) });
    });
    listen();
  });
}
