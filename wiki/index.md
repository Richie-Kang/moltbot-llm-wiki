# Agentic LLM Wiki Index

이 파일은 `npm run build`로 생성된다.

## [Agentic Coding Basics](agentic-coding-basics.md)

Agentic Coding은 LLM에게 단순 코드 작성을 맡기는 방식이 아니라, 목표, 제약, 검증 기준, 작업 루프를 명시해 에이전트가 반복적으로 구현하고 점검하게 만드는 개발 방식이다. 이 위키는 Agentic Coding Basics 자료를 작은 Markdown 페이지로 나누고, 에이전트가 MCP Tool로 검색할 수 있게 제공한다.

Tags: `agent`, `llm`, `loop`, `mcp`, `validation`, `wiki`

## [LLM Wiki Pattern](llm-wiki-pattern.md)

LLM Wiki Pattern은 LLM이 장기 작업에서 참고할 수 있는 Markdown 기반 지식베이스를 만드는 방식이다. raw 자료를 그대로 두고, 개념별 wiki 페이지, 스키마, 인덱스, 링크 그래프를 생성해 사람이 읽기 쉽고 에이전트가 검색하기 쉬운 구조를 만든다.

Tags: `agent`, `llm`, `loop`, `mcp`, `wiki`

## [Maintenance Loop](maintenance-loop.md)

Maintenance Loop는 raw 자료 추가, wiki 빌드, 검색 검증, 화면 검증, 규칙 보정으로 이어지는 반복 관리 절차다. Agentic Coding에서는 구현이 끝난 뒤에도 지식베이스가 검색 가능하고 검증 가능한 상태인지 확인해야 한다.

Tags: `agent`, `llm`, `loop`, `mcp`, `validation`, `wiki`

## [MCP Tool 운영](mcp-tool-operation.md)

MCP Tool은 에이전트가 파일 시스템과 지식베이스를 정해진 인터페이스로 다루게 하는 연결 계층이다. 이 프로젝트에서는 위키 검색, 페이지 조회, 그래프 조회, raw 자료 추가 기능을 MCP 서버로 제공한다.

Tags: `agent`, `llm`, `loop`, `mcp`, `wiki`

## [Spec-Driven Development](spec-driven-development.md)

Spec-Driven Development는 구현 전에 목표, 범위, 입출력, 완료 기준을 명시하고, 그 사양을 기준으로 에이전트 작업을 검증하는 방식이다. Agentic Coding에서 스펙은 에이전트에게 작업 방향을 주는 동시에 사람이 결과를 평가하는 기준이 된다.

Tags: `agent`, `loop`, `spec`, `validation`
