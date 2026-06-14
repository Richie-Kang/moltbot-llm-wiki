---
slug: spec-driven-development
title: "Spec-Driven Development"
source: raw/spec_driven_development.md
tags: ["agent", "loop", "spec", "validation"]
updatedAt: 2026-06-14
---

# Spec-Driven Development

## 요약

Spec-Driven Development는 구현 전에 목표, 범위, 입출력, 완료 기준을 명시하고, 그 사양을 기준으로 에이전트 작업을 검증하는 방식이다. Agentic Coding에서 스펙은 에이전트에게 작업 방향을 주는 동시에 사람이 결과를 평가하는 기준이 된다.

## 절차

1. 사용자의 요청을 목표와 제약으로 분리한다.
2. 완료 기준을 파일, 화면, 테스트, 도구 호출 결과로 표현한다.
3. 구현 범위를 작게 나누고 각 단계의 산출물을 정한다.
4. 에이전트가 구현한 뒤 스펙 기준으로 검증한다.
5. 검증 실패 항목은 다음 루프의 입력으로 넘긴다.

## 산출물 예시

- PRD 또는 Goal 사양서
- User Story와 Acceptance Criteria
- DFD, ERD, UI 흐름 같은 설계 자료
- 검증 명령과 기대 결과

## 관련 페이지

- Agentic Coding Basics
- Maintenance Loop

## Wiki Metadata

- Source: `raw/spec_driven_development.md`
- Tags: `agent`, `loop`, `spec`, `validation`
- Updated: 2026-06-14
- Related: [Agentic Coding Basics](agentic-coding-basics.md), [Maintenance Loop](maintenance-loop.md)
