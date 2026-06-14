import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const viewerDir = path.join(rootDir, "viewer");
const wikiDir = path.join(rootDir, "wiki");
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

async function sendFile(res, filePath) {
  try {
    const data = await fs.readFile(filePath);
    res.writeHead(200, {
      "content-type": mimeTypes[path.extname(filePath)] || "application/octet-stream"
    });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

async function sendJson(res, payload) {
  res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${port}`);

  if (url.pathname === "/" || url.pathname === "/index.html") {
    await sendFile(res, path.join(viewerDir, "index.html"));
    return;
  }

  if (url.pathname === "/api/pages") {
    await sendFile(res, path.join(wikiDir, "_pages.json"));
    return;
  }

  if (url.pathname === "/api/graph") {
    await sendFile(res, path.join(wikiDir, "_graph.json"));
    return;
  }

  if (url.pathname.startsWith("/api/page/")) {
    const slug = path.basename(decodeURIComponent(url.pathname.replace("/api/page/", "")));
    const markdownPath = path.join(wikiDir, `${slug}.md`);
    try {
      const markdown = await fs.readFile(markdownPath, "utf8");
      await sendJson(res, { slug, markdown });
    } catch {
      res.writeHead(404, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Page not found" }));
    }
    return;
  }

  if (url.pathname.startsWith("/viewer/")) {
    const relativePath = url.pathname.replace("/viewer/", "");
    await sendFile(res, path.join(viewerDir, relativePath));
    return;
  }

  res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(port, () => {
  console.log(`Agentic LLM Wiki viewer: http://localhost:${port}`);
});
