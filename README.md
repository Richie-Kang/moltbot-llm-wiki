# Agentic LLM Wiki

Agentic LLM Wiki는 Agentic Coding Basics 자료를 `raw/` 원문에서 `wiki/` Markdown 페이지로 정리하고, 로컬 뷰어와 MCP Tool로 검색·조회·추가할 수 있게 만든 실행 가능한 위키 도구입니다. 외부 API Key가 없어도 동작하며, 처음 보는 사용자가 자기 자료 1건을 넣고 30분 안에 위키 페이지를 확인하는 것을 목표로 합니다.

## 포함 구성

- 하네스: `AGENTS.md`, `RULES.md`, `.codex/skills/wiki-curator/SKILL.md`
- LLM Wiki: `raw/`, `wiki/`, `schema/wiki-page.schema.json`
- 시각화 도구: `viewer/` 브라우저 앱, `scripts/viewer.js`
- MCP 서버: `tools/mcp-server.js`
- 데모: `demo/` 화면 캡처 저장 위치

## 빠른 실행

```bash
npm run build
npm run serve
```

브라우저에서 `http://localhost:4173`을 열면 위키 뷰어가 표시됩니다. 다른 포트를 쓰고 싶으면 다음처럼 실행합니다.

```bash
PORT=4300 npm run serve
```

## 자기 자료 1건으로 위키 만들기

1. `raw/` 폴더에 Markdown 파일을 하나 추가합니다.
2. 첫 줄은 `# 페이지 제목` 형식으로 작성합니다.
3. 아래 명령으로 위키를 갱신합니다.

```bash
npm run build
```

4. `npm run serve` 실행 후 화면에서 새 페이지가 목록에 보이는지 확인합니다.

예시:

```markdown
# 코드 리뷰 루프

## 요약

Agent가 구현한 변경을 diff, 테스트, 화면 확인 순서로 검증한다.

## 절차

- 변경 파일을 확인한다.
- 테스트나 빌드를 실행한다.
- 실패 항목은 다음 작업 루프로 넘긴다.
```

## MCP Tool 목록

MCP 서버는 표준 입력/출력 JSON-RPC 방식으로 동작합니다.

```bash
npm run mcp
```

제공 Tool:

- `wiki_search`: 위키 페이지 제목, 요약, 본문에서 질의어를 검색합니다.
- `wiki_get_page`: slug로 특정 위키 페이지 Markdown을 반환합니다.
- `wiki_graph`: 페이지와 링크 관계를 JSON으로 반환합니다.
- `wiki_ingest_raw`: 에이전트가 raw 지식 항목을 추가하고 위키를 재빌드합니다.

에이전트는 MCP 서버를 통해 위키를 직접 읽고, 새 자료를 넣고, 현재 지식 그래프를 확인할 수 있습니다. API Key를 코드에 넣지 않고 로컬 파일과 subprocess 기반 실행만 사용합니다.

## 자료 투입에서 통합 요청까지

자료 투입은 `raw/`에 Markdown을 넣는 방식이 기본입니다. 에이전트에게 맡길 때는 다음 요청 형식을 사용합니다.

```text
raw item:
제목: ...
본문: ...
태그: ...

요청:
wiki_ingest_raw로 raw 항목을 추가하고, wiki_search로 새 페이지가 검색되는지 확인해줘.
```

에이전트는 `RULES.md`의 편집 규칙과 `.codex/skills/wiki-curator/SKILL.md`의 유지보수 절차를 따라야 합니다.

## 검증 방법

```bash
npm run build
node --check scripts/build_wiki.js
node --check scripts/viewer.js
node --check tools/mcp-server.js
```

MCP 서버 수동 확인 예:

```json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"wiki_search","arguments":{"query":"MCP","limit":3}}}
```

뷰어 확인은 `npm run serve` 후 `http://localhost:4173`에서 검색창에 `SDD`, `MCP`, `Loop`를 입력해 수행합니다.

## 프로젝트 범위

이 저장소의 기본 지식 도메인은 Agentic Coding Basics입니다. LLM Wiki Pattern, Spec-Driven Development, MCP Tool 운영, Maintenance Loop를 작은 위키 페이지로 나누고, 에이전트가 이 문서를 읽어 작업 판단과 검증을 보조하는 흐름을 대상으로 합니다.
