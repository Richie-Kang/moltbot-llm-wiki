---
name: wiki-curator
description: Maintain this repository's Agentic Coding Markdown LLM Wiki by converting raw knowledge items into schema-aligned wiki pages and validating search/viewer output.
---

# Wiki Curator Skill

Use this skill when adding, reviewing, or reorganizing Agentic Coding LLM Wiki knowledge.

## Steps

1. Read `AGENTS.md` and `RULES.md`.
2. Add the source material to `raw/` as a Markdown file.
3. Run `npm run build`.
4. Inspect `wiki/index.md`, `wiki/_pages.json`, and the generated page.
5. Use the MCP Tool or viewer search to verify that the new page is discoverable.

## Page Checklist

- The title is specific enough to identify the workflow.
- The summary states the purpose of the page.
- The body distinguishes facts, rules, assumptions, and open questions.
- Links use `[[...]]` where another wiki page is relevant.
- No API keys, passwords, account identifiers, or private data are included.

## Output

When reporting work, include:

- raw file path
- generated wiki page path
- primary search keyword tested
- any unresolved assumptions
