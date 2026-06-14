import { promises as fs } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const wikiDir = path.join(rootDir, "wiki");
const rawDir = path.join(rootDir, "raw");

const tools = [
  {
    name: "wiki_search",
    description: "Search Agentic LLM Wiki pages by title, summary, tags, and Markdown body.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        limit: { type: "number", default: 5 }
      },
      required: ["query"]
    }
  },
  {
    name: "wiki_get_page",
    description: "Read a wiki page by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" }
      },
      required: ["slug"]
    }
  },
  {
    name: "wiki_graph",
    description: "Return the wiki page relationship graph.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "wiki_ingest_raw",
    description: "Create a raw Markdown item and rebuild wiki pages.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        body: { type: "string" },
        tags: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["title", "body"]
    }
  }
];

function slugify(input) {
  const ascii = input
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/-+/g, "-");
  if (ascii) return ascii;
  const hash = [...input].reduce((value, char) => ((value << 5) - value + char.codePointAt(0)) >>> 0, 0);
  return `raw-${hash.toString(36)}`;
}

async function readPages() {
  const payload = await fs.readFile(path.join(wikiDir, "_pages.json"), "utf8");
  return JSON.parse(payload);
}

async function callTool(name, args = {}) {
  if (name === "wiki_search") {
    const query = String(args.query || "").trim().toLowerCase();
    const limit = Number(args.limit || 5);
    const pages = await readPages();
    const results = [];
    for (const page of pages) {
      const markdownPath = path.join(wikiDir, `${page.slug}.md`);
      const markdown = await fs.readFile(markdownPath, "utf8");
      const haystack = [page.title, page.summary, page.tags.join(" "), markdown].join("\n").toLowerCase();
      if (haystack.includes(query)) {
        results.push({
          slug: page.slug,
          title: page.title,
          summary: page.summary,
          tags: page.tags
        });
      }
    }
    return results.slice(0, limit);
  }

  if (name === "wiki_get_page") {
    const slug = path.basename(String(args.slug || ""));
    return {
      slug,
      markdown: await fs.readFile(path.join(wikiDir, `${slug}.md`), "utf8")
    };
  }

  if (name === "wiki_graph") {
    return JSON.parse(await fs.readFile(path.join(wikiDir, "_graph.json"), "utf8"));
  }

  if (name === "wiki_ingest_raw") {
    await fs.mkdir(rawDir, { recursive: true });
    const slug = slugify(args.title);
    const tagLine = Array.isArray(args.tags) && args.tags.length > 0 ? `\n\n태그: ${args.tags.join(", ")}\n` : "";
    const filePath = path.join(rawDir, `${slug}.md`);
    const markdown = `# ${args.title}\n\n## 요약\n\n${args.body.trim()}${tagLine}\n`;
    await fs.writeFile(filePath, markdown, "utf8");
    const result = spawnSync(process.execPath, [path.join(rootDir, "scripts/build_wiki.js")], {
      cwd: rootDir,
      encoding: "utf8"
    });
    if (result.status !== 0) {
      throw new Error(result.stderr || "Wiki rebuild failed");
    }
    return { source: path.relative(rootDir, filePath), rebuild: result.stdout.trim() };
  }

  throw new Error(`Unknown tool: ${name}`);
}

function ok(id, result) {
  return JSON.stringify({ jsonrpc: "2.0", id, result });
}

function fail(id, error) {
  return JSON.stringify({
    jsonrpc: "2.0",
    id,
    error: {
      code: -32000,
      message: error instanceof Error ? error.message : String(error)
    }
  });
}

async function handle(message) {
  if (message.method === "initialize") {
    return ok(message.id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "agentic-llm-wiki", version: "1.0.0" }
    });
  }

  if (message.method === "notifications/initialized") {
    return undefined;
  }

  if (message.method === "tools/list") {
    return ok(message.id, { tools });
  }

  if (message.method === "tools/call") {
    const { name, arguments: args } = message.params || {};
    const payload = await callTool(name, args);
    return ok(message.id, {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }]
    });
  }

  return fail(message.id, `Unsupported method: ${message.method}`);
}

let buffer = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", async (chunk) => {
  buffer += chunk;
  const lines = buffer.split(/\r?\n/);
  buffer = lines.pop() || "";
  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const response = await handle(JSON.parse(line));
      if (response) process.stdout.write(`${response}\n`);
    } catch (error) {
      let id = null;
      try {
        id = JSON.parse(line).id;
      } catch {
        id = null;
      }
      process.stdout.write(`${fail(id, error)}\n`);
    }
  }
});
