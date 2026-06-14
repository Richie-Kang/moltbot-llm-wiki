---
slug: llm-wiki-pattern
title: "LLM Wiki Pattern"
source: raw/llm_wiki_pattern.md
tags: ["agent", "llm", "loop", "mcp", "wiki"]
updatedAt: 2026-06-14
---

# LLM Wiki Pattern

## 요약

LLM Wiki Pattern은 LLM이 장기 작업에서 참고할 수 있는 Markdown 기반 지식베이스를 만드는 방식이다. raw 자료를 그대로 두고, 개념별 wiki 페이지, 스키마, 인덱스, 링크 그래프를 생성해 사람이 읽기 쉽고 에이전트가 검색하기 쉬운 구조를 만든다.

## 구성 요소

- `raw/`: 강의 자료, 메모, 링크 요약 같은 원문 자료
- `wiki/`: 빌드된 Markdown 페이지
- `schema/`: 페이지 메타데이터 기준
- `AGENTS.md`: 에이전트 역할과 권한
- `RULES.md`: 편집 규칙과 품질 기준
- `tools/`: 에이전트가 호출할 MCP 서버

## 운영 원칙

한 페이지는 하나의 개념이나 절차만 다룬다. 페이지가 커지면 세부 페이지로 분리하고, 관련 페이지는 `페이지 제목` 링크로 연결한다. 에이전트가 추론한 내용은 사실처럼 쓰지 않고 `가정` 또는 `검토 필요`로 표시한다.

## 관련 페이지

- Agentic Coding Basics
- MCP Tool 운영
- Maintenance Loop

## Wiki Metadata

- Source: `raw/llm_wiki_pattern.md`
- Tags: `agent`, `llm`, `loop`, `mcp`, `wiki`
- Updated: 2026-06-14
- Related: [Agentic Coding Basics](agentic-coding-basics.md), [MCP Tool 운영](mcp-tool-operation.md), [Maintenance Loop](maintenance-loop.md)
