---
slug: mcp-wiki-tool-operation
title: "MCP Wiki Tool 운영"
source: raw/mcp_wiki_tool_operation.md
tags: ["agent", "auction", "automation", "mcp", "risk"]
updatedAt: 2026-06-13
---

# MCP Wiki Tool 운영

## 요약

MCP Wiki Tool은 Agent가 위키 지식을 직접 검색하고, 특정 페이지를 읽고, raw 지식 항목을 추가하고, 페이지 관계 그래프를 확인하도록 연결하는 로컬 도구다. API Key를 직접 코드에 넣지 않고 파일 기반 지식베이스와 subprocess 실행 흐름을 사용한다.

## Tool 구성

| Tool | 목적 | 대표 입력 |
| --- | --- | --- |
| wiki_search | 관련 지식 검색 | query, limit |
| wiki_get_page | 특정 페이지 조회 | slug |
| wiki_graph | 페이지 링크 그래프 조회 | 없음 |
| wiki_ingest_raw | raw 항목 추가 후 재빌드 | title, body, tags |

## Agent 사용 흐름

1. 사용자 요청에서 핵심 키워드를 뽑는다.
2. `wiki_search`로 기존 페이지를 찾는다.
3. 페이지가 있으면 `wiki_get_page`로 근거를 읽는다.
4. 새 지식이면 `wiki_ingest_raw`로 raw 자료를 추가한다.
5. `wiki_graph`로 연결되지 않은 페이지를 확인한다.

## 관련 페이지

- Moltbot 기반 중고차 경매 자동화 서비스
- 리스크 분류 기준

## Wiki Metadata

- Source: `raw/mcp_wiki_tool_operation.md`
- Tags: `agent`, `auction`, `automation`, `mcp`, `risk`
- Updated: 2026-06-13
- Related: [Moltbot 기반 중고차 경매 자동화 서비스](moltbot-auction-automation.md), [리스크 분류 기준](risk-taxonomy.md)
