---
slug: maintenance-loop
title: "Maintenance Loop"
source: raw/maintenance_loop.md
tags: ["agent", "llm", "loop", "mcp", "validation", "wiki"]
updatedAt: 2026-06-14
---

# Maintenance Loop

## 요약

Maintenance Loop는 raw 자료 추가, wiki 빌드, 검색 검증, 화면 검증, 규칙 보정으로 이어지는 반복 관리 절차다. Agentic Coding에서는 구현이 끝난 뒤에도 지식베이스가 검색 가능하고 검증 가능한 상태인지 확인해야 한다.

## 루프 단계

1. raw item을 추가한다.
2. `npm run build`로 wiki 페이지를 재생성한다.
3. `wiki_search`로 핵심 키워드가 검색되는지 확인한다.
4. 뷰어에서 목록, 본문, 그래프가 정상 표시되는지 확인한다.
5. 누락된 규칙은 `RULES.md`나 `AGENTS.md`에 반영한다.

## 완료 기준

- 새 페이지가 `wiki/index.md`에 보인다.
- `wiki/_pages.json`에 title, summary, tags가 반영된다.
- MCP Tool에서 검색과 조회가 된다.
- 화면 캡처로 실제 렌더링을 증명할 수 있다.

## 관련 페이지

- Agentic Coding Basics
- LLM Wiki Pattern
- MCP Tool 운영

## Wiki Metadata

- Source: `raw/maintenance_loop.md`
- Tags: `agent`, `llm`, `loop`, `mcp`, `validation`, `wiki`
- Updated: 2026-06-14
- Related: [Agentic Coding Basics](agentic-coding-basics.md), [LLM Wiki Pattern](llm-wiki-pattern.md), [MCP Tool 운영](mcp-tool-operation.md)
