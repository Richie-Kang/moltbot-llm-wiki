# Moltbot LLM Wiki

Moltbot LLM Wiki는 중고차 경매 자동화 서비스 지식을 `raw/` 원문에서 `wiki/` Markdown 페이지로 정리하고, 로컬 뷰어와 MCP Tool로 검색·조회·수정할 수 있게 만든 작은 실행 제품입니다. 외부 API Key가 없어도 동작하며, 처음 보는 사용자가 자기 자료 1건을 넣고 30분 안에 위키 페이지를 확인하는 것을 목표로 합니다.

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
# 입찰 실패 대응 규칙

## 요약
입찰 실패 원인을 시간 초과, 금액 제한, 차량 리스크 초과로 구분한다.

## 운영 규칙
- 시간 초과는 재시도 1회까지만 허용한다.
- 차량 리스크 초과는 즉시 보류한다.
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
node tools/mcp-server.js
```

MCP 서버 수동 확인 예:

```json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"wiki_search","arguments":{"query":"입찰","limit":3}}}
```

뷰어 확인은 `npm run serve` 후 `http://localhost:4173`에서 검색창에 `입찰` 또는 `MCP`를 입력해 수행합니다.

## 프로젝트 범위

이 저장소의 기본 지식 도메인은 Moltbot 기반 중고차 경매 자동화입니다. 차량 수집, 가격 산정, 입찰 정책, 리스크 관리, 낙찰 후 업무를 작은 위키 페이지로 나누고, 에이전트가 이 문서를 읽어 운영 판단을 보조하는 흐름을 대상으로 합니다.
