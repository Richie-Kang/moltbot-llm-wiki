---
slug: agentic-coding-basics
title: "Agentic Coding Basics"
source: raw/agentic_coding_basics.md
tags: ["agent", "llm", "loop", "mcp", "validation", "wiki"]
updatedAt: 2026-06-14
---

# Agentic Coding Basics

## 요약

Agentic Coding은 LLM에게 단순 코드 작성을 맡기는 방식이 아니라, 목표, 제약, 검증 기준, 작업 루프를 명시해 에이전트가 반복적으로 구현하고 점검하게 만드는 개발 방식이다. 이 위키는 Agentic Coding Basics 자료를 작은 Markdown 페이지로 나누고, 에이전트가 MCP Tool로 검색할 수 있게 제공한다.

## 핵심 개념

- 작업 목표를 자연어 요구사항이 아니라 검증 가능한 Goal로 바꾼다.
- 에이전트가 읽어야 할 운영 규칙을 `AGENTS.md`와 `RULES.md`로 고정한다.
- raw 자료는 보존하고, wiki 페이지는 빌드 산출물로 관리한다.
- 구현 후에는 화면, 파일, 테스트, 검색 결과를 검증한다.

## 왜 필요한가

LLM은 맥락이 흐려지면 이미 결정한 규칙을 잊거나, 존재하지 않는 파일과 기능을 가정할 수 있다. Agentic Coding에서는 지식을 위키화하고, 도구 호출 결과를 검증 루프에 넣어 작업 품질을 유지한다.

## 관련 페이지

- LLM Wiki Pattern
- Spec-Driven Development
- MCP Tool 운영
- Maintenance Loop

## Wiki Metadata

- Source: `raw/agentic_coding_basics.md`
- Tags: `agent`, `llm`, `loop`, `mcp`, `validation`, `wiki`
- Updated: 2026-06-14
- Related: [LLM Wiki Pattern](llm-wiki-pattern.md), [Spec-Driven Development](spec-driven-development.md), [MCP Tool 운영](mcp-tool-operation.md), [Maintenance Loop](maintenance-loop.md)
