---
slug: bidding-decision-flow
title: "입찰 의사결정 흐름"
source: raw/bidding_decision_flow.md
tags: ["agent", "auction", "automation", "bidding", "risk", "vehicle"]
updatedAt: 2026-06-13
---

# 입찰 의사결정 흐름

## 요약

입찰 의사결정은 후보 등록, 리스크 판정, 목표가 계산, 자동화 가능 여부 판단, 승인 또는 보류의 5단계로 구성된다. 이 흐름은 Moltbot Agent가 반복 업무를 도와도 최종 책임 지점을 사람이 추적할 수 있도록 설계된다.

## 단계

1. 후보 등록: 차량명, 연식, 주행거리, 경매 마감 시간, 현재가를 기록한다.
2. 리스크 판정: 사고, 침수, 성능기록 누락, 비정상 주행거리 패턴을 확인한다.
3. 목표가 계산: 예상 판매가에서 수리비, 운송비, 수수료, 목표 마진을 차감한다.
4. 자동화 가능 여부 판단: 위험 점수와 근거 수가 기준을 만족하는지 확인한다.
5. 실행: 자동 입찰, 사람 승인 요청, 보류 중 하나로 처리한다.

## 승인 기준

| 조건 | 처리 |
| --- | --- |
| 리스크 낮음, 근거 충분, 현재가가 상한 이하 | 자동 입찰 가능 |
| 리스크 중간 또는 근거 부족 | 사람 승인 |
| 침수, 중대 사고, 차대번호 불일치 | 입찰 제외 |

## 관련 페이지

- Moltbot 기반 중고차 경매 자동화 서비스
- 리스크 분류 기준

## Wiki Metadata

- Source: `raw/bidding_decision_flow.md`
- Tags: `agent`, `auction`, `automation`, `bidding`, `risk`, `vehicle`
- Updated: 2026-06-13
- Related: [Moltbot 기반 중고차 경매 자동화 서비스](moltbot-auction-automation.md), [리스크 분류 기준](risk-taxonomy.md)
