---
slug: mcp-tool-operation
title: "MCP Tool 운영"
source: raw/mcp_tool_operation.md
tags: ["agent", "llm", "loop", "mcp", "wiki"]
updatedAt: 2026-06-14
---

# MCP Tool 운영

## 요약

MCP Tool은 에이전트가 파일 시스템과 지식베이스를 정해진 인터페이스로 다루게 하는 연결 계층이다. 이 프로젝트에서는 위키 검색, 페이지 조회, 그래프 조회, raw 자료 추가 기능을 MCP 서버로 제공한다.

## Tool 목록

| Tool | 목적 | 대표 입력 |
| --- | --- | --- |
| wiki_search | 관련 위키 페이지 검색 | query, limit |
| wiki_get_page | 특정 페이지 조회 | slug |
| wiki_graph | 페이지 관계 그래프 조회 | 없음 |
| wiki_ingest_raw | raw 항목 추가 후 재빌드 | title, body, tags |

## Agent 사용 흐름

1. 사용자 요청에서 핵심 키워드를 뽑는다.
2. `wiki_search`로 기존 페이지를 찾는다.
3. 페이지가 있으면 `wiki_get_page`로 근거를 읽는다.
4. 새 지식이면 `wiki_ingest_raw`로 raw 자료를 추가한다.
5. `wiki_graph`로 연결되지 않은 페이지를 확인한다.

## 관련 페이지

- LLM Wiki Pattern
- Maintenance Loop

## Wiki Metadata

- Source: `raw/mcp_tool_operation.md`
- Tags: `agent`, `llm`, `loop`, `mcp`, `wiki`
- Updated: 2026-06-14
- Related: [LLM Wiki Pattern](llm-wiki-pattern.md), [Maintenance Loop](maintenance-loop.md)
