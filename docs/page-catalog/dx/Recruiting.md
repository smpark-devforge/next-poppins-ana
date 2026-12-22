# 採用ファネル分析 — DxRecruiting

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/recruiting` |
| 화면 파일 | `pages/dx/Recruiting.tsx` (`DxRecruiting`) |
| 포함 파일 | 화면·컴포넌트 2개, 437줄 |

## 화면 개요

나니 채용을 응모부터 데뷔·3/6개월·1년 계속까지 8단계 퍼널로 보고, 채널별·면접관별 성과와 진행 중 응모자를 분석하는 화면(HubSpot 연동 표기). '숫자만이 아니라 반년 후 계속률'로 채용의 질을 잰다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「累計応募数」「デビュー数」「6ヶ月継続」「目標6ヶ月継続率」 | `useRecruitingFunnel` → [`recruitingFunnel`](../../data-catalog/11-datasets.md) (`Record<FunnelStage, number>`: applied, debuted, retained_6m) | 집계: 응모 수, 데뷔 수와 응모→데뷔율, 6개월 계속 수와 데뷔→6개월 계속률, 목표 70%와의 갭(pt)을 계산한다. |
| 탭 「ファネル」 퍼널 시각화 「ファネル可視化」 | [`FUNNEL_STAGES`](../../data-catalog/11-datasets.md) (id, label, color) × [`recruitingFunnel`](../../data-catalog/11-datasets.md) 단계별 인원 | 집계: 단계별 인원, 응모 대비 비율(막대 폭), 직전 단계 대비 전환율을 계산하고, 1년 계속 비율과 데뷔→3개월 이탈률을 안내 문구로 계산해 보여 준다. |
| 탭 「ファネル」 월차 추이 「月次推移（直近6ヶ月）」 | `useRecruitingMonthlyTrend` → [`MonthlyTrend.month`](../../data-catalog/02-nanny.md#monthlytrend), `applied`, `debuted`, `retained6m` | 표시: 응모·데뷔·6개월 계속 3선 그래프. |
| 탭 「チャネル別」 「採用チャネル別パフォーマンス」 | `useChannelStats` → [`ChannelStats.channel`](../../data-catalog/02-nanny.md#channelstats), `applied`, `debuted`, `debutRate`, `retention6mRate`, `avgRating`, `costPerHire` | 집계: 채널별 지표를 표로 보여 주고, 데뷔율 30%·6개월 계속률 50%·평균 평가 20% 가중 점수로 종합 등급 A~D를 계산한다. |
| 탭 「面接官別」 「面接官別パフォーマンス」 | `useInterviewers` → [`Interviewer.name`](../../data-catalog/02-nanny.md#interviewer), `role`, `totalInterviewed`, `debuted`, `retained3m`, `retained6m`, `avgRatingOfHires` | 집계: 채용률(debuted/totalInterviewed), 3·6개월 계속률(retained/debuted)을 계산하고, 6개월 계속률 70% 이상인 면접관을 ⭐로 표시한다. |
| 탭 「進行中」 「進行中の応募者」 | `useActiveApplicants` → [`Applicant.name`](../../data-catalog/02-nanny.md#applicant), `channel`, `appliedAt`, `currentStage` ([`FunnelStage`](../../data-catalog/01-member.md#funnelstage)), `interviewerName` | 표시: 진행 중 응모자의 이름·채널·응모일·현재 단계(단계 색 배지)·담당 면접관을 나열한다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 탭 「ファネル」「チャネル別」「面接官別」「進行中」 | 로컬 상태 `tab` 전환. 데이터 변경 없음 |

## 목업 특이사항

- 모든 데이터는 `lib/mock-data-recruiting.ts`의 상수([`recruitingFunnel`](../../data-catalog/11-datasets.md), [`monthlyTrend`](../../data-catalog/11-datasets.md), [`channelStats`](../../data-catalog/11-datasets.md), [`interviewers`](../../data-catalog/11-datasets.md), [`activeApplicants`](../../data-catalog/11-datasets.md))를 hook으로 감싼 것이다. 화면의 「HubSpot 連携」「最終同期: 2026/05/05 09:30」은 고정 표기로, 실제로는 HubSpot 등 채용 관리 시스템 동기화가 필요하다(추정).
- 채널 종합 등급의 가중치(0.3/0.5/0.2)와 등급 임계값(65/55/45), 목표 6개월 계속률 70%는 화면 하드코딩이다.
- 「チャネル別」「面接官別」 탭의 인사이트 문구(紹介 78.6%, 山田 真理 72% 등)는 데이터와 연동되지 않는 고정 문장이다.
- 퍼널 8단계 [`FunnelStage`](../../data-catalog/01-member.md#funnelstage)는 응모자 화면(`/dx/applicants`)의 17단계 스테이지와 별개의 체계다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 5개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useActiveApplicants` | `hooks/data/useActiveApplicants.ts` | 화면 본체 |
| `useChannelStats` | `hooks/data/useChannelStats.ts` | 화면 본체 |
| `useInterviewers` | `hooks/data/useInterviewers.ts` | 화면 본체 |
| `useRecruitingFunnel` | `hooks/data/useRecruitingFunnel.ts` | 화면 본체 |
| `useRecruitingMonthlyTrend` | `hooks/data/useRecruitingMonthlyTrend.ts` | 화면 본체 |

### 엔티티·타입 1개

[`FunnelStage`](../../data-catalog/01-member.md#funnelstage)

### 목업 레코드 데이터 4개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `activeApplicants` | 7 | [`Applicant`](../../data-catalog/02-nanny.md#applicant) | lib | `lib/mock-data-recruiting.ts` |
| `channelStats` | 5 | [`ChannelStats`](../../data-catalog/02-nanny.md#channelstats) | lib | `lib/mock-data-recruiting.ts` |
| `interviewers` | 4 | [`Interviewer`](../../data-catalog/02-nanny.md#interviewer) | lib | `lib/mock-data-recruiting.ts` |
| `monthlyTrend` | 6 | [`MonthlyTrend`](../../data-catalog/02-nanny.md#monthlytrend) | lib | `lib/mock-data-recruiting.ts` |

### 코드값 1개

[`FunnelStage`](../../code-catalog/02-nanny.md#funnelstage)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 2개, 라벨·표시용 상수 0개</summary>

**마스터·설정 상수**: `FUNNEL_STAGES`, `recruitingFunnel`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>1개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/mock-data-recruiting.ts` | `FUNNEL_STAGES`, `FunnelStage` | 화면 본체 |

</details>

### 포함 파일

<details><summary>2개</summary>

- `pages/dx/Recruiting.tsx`
- `components/dashboard/LiveIndicator.tsx`

</details>
