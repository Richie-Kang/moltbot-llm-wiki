import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const rawDir = path.join(rootDir, "raw");
const wikiDir = path.join(rootDir, "wiki");

const tagRules = [
  ["LLM", "llm"],
  ["위키", "wiki"],
  ["Wiki", "wiki"],
  ["Agent", "agent"],
  ["에이전트", "agent"],
  ["MCP", "mcp"],
  ["SDD", "sdd"],
  ["스펙", "spec"],
  ["Loop", "loop"],
  ["루프", "loop"],
  ["검증", "validation"],
  ["하네스", "harness"],
  ["Hook", "hook"],
  ["Skill", "skill"]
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
  return `page-${hash.toString(36)}`;
}

function titleFromMarkdown(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function summaryFromMarkdown(markdown) {
  const summarySection = markdown.match(/##\s+요약\s*\n+([\s\S]*?)(?:\n##\s+|\n#\s+|$)/);
  const source = summarySection ? summarySection[1] : markdown.replace(/^#.*$/m, "");
  const paragraph = source
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .find((part) => part && !part.startsWith("|") && !part.startsWith("-"));
  return paragraph ? paragraph.replace(/\s+/g, " ").slice(0, 240) : "요약이 필요한 위키 페이지입니다.";
}

function tagsFromMarkdown(markdown) {
  const tags = new Set();
  const explicitTags = markdown.match(/^(?:태그|tags):\s*(.+)$/im);
  if (explicitTags) {
    explicitTags[1]
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean)
      .forEach((tag) => tags.add(tag));
  }
  for (const [needle, tag] of tagRules) {
    if (markdown.includes(needle)) tags.add(tag);
  }
  if (tags.size === 0) tags.add("knowledge");
  return [...tags].sort();
}

function linksFromMarkdown(markdown) {
  return [...markdown.matchAll(/\[\[([^\]]+)\]\]/g)].map((match) => match[1].trim());
}

function stripWikiLinks(markdown) {
  return markdown.replace(/\[\[([^\]]+)\]\]/g, "$1");
}

function frontmatter(page) {
  return [
    "---",
    `slug: ${page.slug}`,
    `title: ${JSON.stringify(page.title)}`,
    `source: ${page.source}`,
    `tags: [${page.tags.map((tag) => JSON.stringify(tag)).join(", ")}]`,
    `updatedAt: ${page.updatedAt}`,
    "---",
    ""
  ].join("\n");
}

async function readRawFiles() {
  await fs.mkdir(rawDir, { recursive: true });
  const entries = await fs.readdir(rawDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();
}

async function build() {
  await fs.mkdir(wikiDir, { recursive: true });
  const existing = await fs.readdir(wikiDir, { withFileTypes: true });
  await Promise.all(
    existing
      .filter((entry) => entry.isFile() && (entry.name.endsWith(".md") || entry.name.endsWith(".json")))
      .map((entry) => fs.unlink(path.join(wikiDir, entry.name)))
  );
  const rawFiles = await readRawFiles();
  const pages = [];
  const titleToSlug = new Map();

  for (const fileName of rawFiles) {
    const sourcePath = path.join(rawDir, fileName);
    const markdown = await fs.readFile(sourcePath, "utf8");
    const fallbackTitle = fileName.replace(/\.md$/, "").replace(/[-_]+/g, " ");
    const title = titleFromMarkdown(markdown, fallbackTitle);
    const baseSlug = slugify(fileName.replace(/\.md$/, ""));
    let slug = baseSlug;
    let suffix = 2;
    while (pages.some((page) => page.slug === slug)) {
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    const page = {
      slug,
      title,
      summary: summaryFromMarkdown(markdown),
      tags: tagsFromMarkdown(markdown),
      source: `raw/${fileName}`,
      links: linksFromMarkdown(markdown),
      updatedAt: new Date().toISOString().slice(0, 10),
      markdown: stripWikiLinks(markdown)
    };
    pages.push(page);
    titleToSlug.set(title, slug);
  }

  for (const page of pages) {
    const related = page.links
      .map((title) => ({ title, slug: titleToSlug.get(title) }))
      .filter((link) => link.slug);
    const body = [
      frontmatter(page),
      page.markdown.trim(),
      "",
      "## Wiki Metadata",
      "",
      `- Source: \`${page.source}\``,
      `- Tags: ${page.tags.map((tag) => `\`${tag}\``).join(", ")}`,
      `- Updated: ${page.updatedAt}`,
      related.length > 0 ? `- Related: ${related.map((link) => `[${link.title}](${link.slug}.md)`).join(", ")}` : "- Related: 없음",
      ""
    ].join("\n");
    await fs.writeFile(path.join(wikiDir, `${page.slug}.md`), body, "utf8");
  }

  const pageIndex = pages.map(({ markdown, ...page }) => page);
  const graph = {
    nodes: pageIndex.map((page) => ({ id: page.slug, title: page.title, tags: page.tags })),
    edges: pageIndex.flatMap((page) =>
      page.links
        .map((title) => titleToSlug.get(title))
        .filter(Boolean)
        .map((target) => ({ source: page.slug, target }))
    )
  };

  const indexMarkdown = [
    "# Agentic LLM Wiki Index",
    "",
    "이 파일은 `npm run build`로 생성된다.",
    "",
    ...pageIndex.map((page) => [
      `## [${page.title}](${page.slug}.md)`,
      "",
      page.summary,
      "",
      `Tags: ${page.tags.map((tag) => `\`${tag}\``).join(", ")}`,
      ""
    ].join("\n"))
  ].join("\n");

  await fs.writeFile(path.join(wikiDir, "index.md"), indexMarkdown, "utf8");
  await fs.writeFile(path.join(wikiDir, "_pages.json"), JSON.stringify(pageIndex, null, 2), "utf8");
  await fs.writeFile(path.join(wikiDir, "_graph.json"), JSON.stringify(graph, null, 2), "utf8");
  return pageIndex;
}

build()
  .then((pages) => {
    console.log(`Built ${pages.length} wiki pages.`);
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
