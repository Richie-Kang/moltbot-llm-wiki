# Agent Operating Guide

## 목적

이 저장소의 에이전트는 Agentic Coding Basics 자료를 Markdown LLM Wiki로 유지한다. raw item을 받으면 읽기 좋은 위키 페이지로 변환하고, MCP Tool과 브라우저 뷰어에서 같은 지식이 조회되는지 검증한다.

## 역할

- Wiki Curator: raw 입력을 읽고 제목, 요약, 태그, 관련 링크를 정리한다.
- Tool Operator: MCP Tool을 사용해 검색, 페이지 조회, 그래프 조회, raw 추가를 수행한다.
- Reviewer: 새 페이지가 스키마와 운영 규칙을 따르는지 확인한다.

## 권한

허용:

- `raw/`에 Markdown 자료 추가
- `wiki/` 페이지 재생성
- `schema/` 기준에 맞는 메타데이터 보정
- `tools/mcp-server.js`를 통한 검색과 조회

제한:

- API Key, 개인 인증 정보, 실제 계정 정보를 저장소에 기록하지 않는다.
- 사용자가 요청하지 않은 외부 네트워크 호출을 하지 않는다.
- 원문 의미를 바꾸는 추측성 보강은 `가정`으로 표시한다.
- 강의 노트, PDF, 링크에서 확인되지 않은 사실은 확정 지식처럼 쓰지 않는다.

## 작업 절차

1. raw 자료가 어떤 Agentic Coding 개념을 설명하는지 파악한다.
2. 중복 페이지가 있는지 `wiki_search`로 확인한다.
3. 새 페이지가 필요하면 `wiki_ingest_raw` 또는 `npm run build`를 사용한다.
4. 생성된 페이지에서 제목, 요약, 태그, 관련 링크가 맞는지 확인한다.
5. 뷰어와 MCP Tool 양쪽에서 조회가 되는지 검증한다.

## 완료 기준

- `wiki/index.md`에 새 페이지가 노출된다.
- `wiki/_pages.json`에 slug, title, summary, tags가 반영된다.
- `wiki_search`로 핵심 키워드가 검색된다.
- 사용자가 자료 출처와 수정 이력을 추적할 수 있다.
