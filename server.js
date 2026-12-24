// Zero-dependency local HTTP server for Animated ASCII Scene.
// Serves static files and automatically detects the image placed in assets/.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const ROOT = __dirname;
const ASSETS_DIR = path.join(ROOT, "assets");
const PORT = Number(process.env.PORT) || 3000;
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif"]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function findAssetImage() {
  if (!fs.existsSync(ASSETS_DIR)) return null;
  const files = fs.readdirSync(ASSETS_DIR).sort();
  const match = files.find((name) => IMAGE_EXTS.has(path.extname(name).toLowerCase()));
  return match ? `assets/${encodeURIComponent(match)}` : null;
}

function handleRequest(req, res) {
  const reqPath = (req.url || "/").split("?")[0];

  if (reqPath === "/api/asset") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify({ src: findAssetImage() }));
    return;
  }

  let relative;
  try {
    relative = reqPath === "/" ? "index.html" : decodeURIComponent(reqPath.replace(/^\/+/, ""));
  } catch (_) {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }
  const filePath = path.resolve(ROOT, relative);

  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  server.listen(PORT, "127.0.0.1", () => {
    const url = `http://127.0.0.1:${PORT}`;
    console.log(`Animated ASCII Scene running at ${url}`);
    console.log(`Loaded asset: ${findAssetImage() || "(no image found in assets/)"}`);
    if (process.env.NO_OPEN !== "1" && process.platform === "darwin") {
      exec(`open "${url}"`);
    }
  });
}

module.exports = { findAssetImage, handleRequest, server };
