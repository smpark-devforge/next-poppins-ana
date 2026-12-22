# 離職予兆ダッシュボード — DxRetention

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/retention` |
| 화면 파일 | `pages/dx/Retention.tsx` (`DxRetention`) |
| 포함 파일 | 화면·컴포넌트 4개, 582줄 |

## 화면 개요

방문 수·평가·Thanks 수신·연수 진척에서 산출한 나니별 이직 리스크 스코어(0~100)를 레벨별로 보고, 개인별 요인·추이·추천 액션을 확인해 조기 개입을 돕는 화면(AI 예조 검지 표기).

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 리스크 레벨 카드 「緊急」「高」「中」「低」「安定」 ([`RISK_LEVEL_CONFIG.label`](../../data-catalog/11-datasets.md)) | `useNannyRetentionRisks` → [`NannyRetentionRisk.riskLevel`](../../data-catalog/02-nanny.md#nannyretentionrisk) ([`RetentionRiskLevel`](../../code-catalog/02-nanny.md#retentionrisklevel): critical/high/medium/low/safe), `getRiskSummary(risks).byLevel` | 집계·필터: 레벨별 인원과 스코어 구간(80+/60-79/40-59/20-39/0-19)을 보여 주고, 카드를 클릭하면 표를 그 레벨로 거른다(다시 클릭하면 해제). |
| 긴급 배너 「要介入」 | `getRiskSummary(...).needsAttention` (critical + high), `byLevel.critical`, `byLevel.high` | 표시: 개입 필요 인원이 있을 때만 표시하고 「緊急対応リストを見る →」로 critical 필터를 건다. |
| 나니별 리스크 스코어 표 「ナニー別リスクスコア」 | [`NannyRetentionRisk.nannyName`](../../data-catalog/02-nanny.md#nannyretentionrisk), `yearsOfService`, `tier`, `riskLevel`, `riskScore`, `factors` (factor, description, severity), `daysSinceLastVisit`, `thanksTrend` | 표시: riskScore 내림차순으로 정렬해 이름·근속·계층·레벨·스코어 막대·severity 최대 요인·마지막 방문 경과일(14일 초과 강조)·Thanks 추세(↑↓→)를 보여 준다. 행 클릭으로 상세 패널을 연다. |
| AI 인사이트 「AI インサイト」 | critical 레벨 첫 나니의 `nannyName` + 고정 문장 | 표시: 긴급 나니 이름만 데이터에서 넣고 나머지 인사이트 3줄은 고정 문구다. |
| 상세 사이드 패널 「離職予兆詳細: <ナニー名>」 헤더·「同僚・現場からの情報」 | [`NannyRetentionRisk.riskLevel`](../../data-catalog/02-nanny.md#nannyretentionrisk), `riskScore`, `yearsOfService`, `tier`, `selfReportedConcern` | 표시: 레벨·스코어·근속·계층과, 있으면 동료·현장에서 받은 정보를 보여 준다. |
| 상세 「直近6ヶ月の推移」 | [`NannyRetentionRisk.visitTrend`](../../data-catalog/02-nanny.md#nannyretentionrisk) (month, count), `ratingTrend` (rating) | 표시: 월별 방문 수 막대와 평가 선을 겹친 차트(인덱스로 두 배열을 결합). |
| 상세 「リスク要因の内訳」·「推奨アクション」 | [`NannyRetentionRisk.factors`](../../data-catalog/02-nanny.md#nannyretentionrisk) (factor, description, severity, weight), `recommendedActions` | 표시: 요인을 severity 내림차순으로 severity(/10)·설명·가중치(%)와 함께 보여 주고, 추천 액션 목록을 나열한다. |

## 검색·필터 조건

- 리스크 레벨 카드 클릭 / 「緊急対応リストを見る →」 — [`NannyRetentionRisk.riskLevel`](../../data-catalog/02-nanny.md#nannyretentionrisk). 화면 로컬 상태, URL 쿼리 없음. 정렬은 `riskScore` 내림차순 고정

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 행 클릭 | 로컬 상태 `selected`에 넣어 상세 사이드 패널을 연다 |
| 1on1 ヒアリング設定 / Thanks を送る | 핸들러 없음(목업 버튼). 실제로는 면담 일정 등록·Thanks 메시지 발송(추정) |

## 목업 특이사항

- 리스크 스코어·레벨·요인·추천 액션은 `lib/mock-data-retention.ts`의 [`nannyRetentionRisks`](../../data-catalog/11-datasets.md)(7명)에 미리 들어 있는 값이다. 화면 설명대로라면 실제로는 방문 실적·평가·Thanks·연수 진척에서 스코어를 산출하는 배치/모델이 필요하다(산출식은 목업에 없음, 레벨 판정 `getRiskLevel`만 있음).
- 헤더의 「最終更新: 2026/05/05 09:30」은 하드코딩이다. 스코어 갱신 시각을 저장해야 한다.
- AI 인사이트 중 '근속 1~2년 평균 55점', '5년 이상 전원 safe'는 데이터로 계산하지 않은 고정 문구다.
- 경영 대시보드(`/dx/executive`)·홈의 이직 리스크 인원(12명)과 이 화면 데이터(7명)는 연동되지 않는다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useNannyRetentionRisks` | `hooks/data/useNannyRetentionRisks.ts` | 화면 본체 |

### 엔티티·타입 1개

[`NannyRetentionRisk`](../../data-catalog/02-nanny.md#nannyretentionrisk)

### 목업 레코드 데이터 1개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `nannyRetentionRisks` | 7 | [`NannyRetentionRisk`](../../data-catalog/02-nanny.md#nannyretentionrisk) | lib | `lib/mock-data-retention.ts` |

### 코드값 1개

[`RetentionRiskLevel`](../../code-catalog/02-nanny.md#retentionrisklevel)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 0개</summary>

**마스터·설정 상수**: `RISK_LEVEL_CONFIG`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>2개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-data-retention.ts` | `NannyRetentionRisk`, `RISK_LEVEL_CONFIG`, `RetentionRiskLevel`, `getRiskSummary` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/dx/Retention.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/SidePanel.tsx`
- `components/common/DialogSurface.tsx`

</details>
