# Moltbot LLM Wiki Index

이 파일은 `npm run build`로 생성된다.

## [입찰 의사결정 흐름](bidding-decision-flow.md)

입찰 의사결정은 후보 등록, 리스크 판정, 목표가 계산, 자동화 가능 여부 판단, 승인 또는 보류의 5단계로 구성된다. 이 흐름은 Moltbot Agent가 반복 업무를 도와도 최종 책임 지점을 사람이 추적할 수 있도록 설계된다.

Tags: `agent`, `auction`, `automation`, `bidding`, `risk`, `vehicle`

## [MCP Wiki Tool 운영](mcp-wiki-tool-operation.md)

MCP Wiki Tool은 Agent가 위키 지식을 직접 검색하고, 특정 페이지를 읽고, raw 지식 항목을 추가하고, 페이지 관계 그래프를 확인하도록 연결하는 로컬 도구다. API Key를 직접 코드에 넣지 않고 파일 기반 지식베이스와 subprocess 실행 흐름을 사용한다.

Tags: `agent`, `auction`, `automation`, `mcp`, `risk`

## [Moltbot 기반 중고차 경매 자동화 서비스](moltbot-auction-automation.md)

Moltbot은 중고차 경매 업무에서 차량 후보 수집, 리스크 필터링, 목표가 산정, 입찰 실행 보조, 낙찰 후 업무 체크리스트를 하나의 에이전트형 위키와 도구로 연결하는 서비스다. 핵심 목표는 사람이 반복적으로 확인하던 경매 판단 근거를 구조화하고, Agent가 MCP Tool을 통해 필요한 정보를 조회하도록 만드는 것이다.

Tags: `agent`, `auction`, `automation`, `bidding`, `mcp`, `pricing`, `risk`, `vehicle`

## [낙찰 후 운송 체크](raw-isdzie.md)

낙찰 후 운송사는 비용, 인수 가능 시간, 차량 상태 확인 가능 여부를 기준으로 선택한다.

Tags: `operation`, `vehicle`

## [리스크 분류 기준](risk-taxonomy.md)

중고차 경매 자동화의 리스크는 가격, 차량 상태, 절차, 시스템 네 가지로 분류한다. Agent는 리스크 분류를 바탕으로 자동 입찰 가능 여부를 판단하지만, 고위험 항목은 반드시 사람 승인으로 넘긴다.

Tags: `agent`, `auction`, `automation`, `bidding`, `mcp`, `pricing`, `risk`, `vehicle`
