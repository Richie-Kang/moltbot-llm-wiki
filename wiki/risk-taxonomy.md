---
slug: risk-taxonomy
title: "리스크 분류 기준"
source: raw/risk_taxonomy.md
tags: ["agent", "auction", "automation", "bidding", "mcp", "pricing", "risk", "vehicle"]
updatedAt: 2026-06-13
---

# 리스크 분류 기준

## 요약

중고차 경매 자동화의 리스크는 가격, 차량 상태, 절차, 시스템 네 가지로 분류한다. Agent는 리스크 분류를 바탕으로 자동 입찰 가능 여부를 판단하지만, 고위험 항목은 반드시 사람 승인으로 넘긴다.

## 리스크 유형

| 유형 | 예시 | 기본 처리 |
| --- | --- | --- |
| 가격 리스크 | 시세 근거 부족, 수리비 과소 추정 | 검토 필요 |
| 차량 상태 리스크 | 사고, 침수, 주행거리 이상 | 보류 또는 제외 |
| 절차 리스크 | 서류 미비, 정산 조건 불명확 | 사람 승인 |
| 시스템 리스크 | 데이터 지연, 중복 후보, 크롤링 실패 | 재시도 또는 보류 |

## 운영 규칙

- 고위험 항목 하나가 발견되면 자동 입찰은 중단한다.
- 시스템 오류는 가격 판단과 분리해서 기록한다.
- 보류된 차량은 담당자, 사유, 다음 확인 시간을 함께 남긴다.

## 관련 페이지

- 입찰 의사결정 흐름
- MCP Wiki Tool 운영

## Wiki Metadata

- Source: `raw/risk_taxonomy.md`
- Tags: `agent`, `auction`, `automation`, `bidding`, `mcp`, `pricing`, `risk`, `vehicle`
- Updated: 2026-06-13
- Related: [입찰 의사결정 흐름](bidding-decision-flow.md), [MCP Wiki Tool 운영](mcp-wiki-tool-operation.md)
