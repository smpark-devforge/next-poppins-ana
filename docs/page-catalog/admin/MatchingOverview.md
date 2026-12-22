# マッチングダッシュボード — AdminMatchingOverview

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/matching-overview` |
| 화면 파일 | `pages/admin/MatchingOverview.tsx` (`AdminMatchingOverview`) |
| 포함 파일 | 화면·컴포넌트 12개, 1,622줄 |

## 화면 개요

매칭 성립률 KPI·주간 추이·불성립 사유·성공 사례·지역별/스킬별 수급·AI 기여도를 한 화면에서 보는 분석 대시보드. 조회 전용이며 데이터를 변경하지 않는다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 기간 필터 「DateFilter」 + KPI 카드 | `useMatchingOverviewData(period)` → [`KpiDataSet.kpis`](../../data-catalog/02-nanny.md#kpidataset) ([`KpiData`](../../data-catalog/02-nanny.md#kpidata)), 원천은 `mockDataByPeriod[period]` | 표시: 선택한 기간([`DateFilterPeriod`](../../code-catalog/02-nanny.md#datefilterperiod))별 KPI 카드 4장을 표시한다. 기간을 바꾸면 쿼리 키 `['matchingOverviewData', period]`로 다시 불러온다. |
| 수요 예측 「需要予測」 | `DemandForecast` 컴포넌트 내부 하드코딩 배열 `forecasts` (`ForecastItem`) | 표시: 향후 수요 예측 카드를 표시한다. 기간 필터와 연동되지 않는다. |
| 주간 성립률 차트 「一次マッチング成立率 推移（週次）」 | [`KpiDataSet.weeklyChart`](../../data-catalog/02-nanny.md#kpidataset) (`ChartDataPoint[]`) | 집계: 주별 1차 매칭 성립률을 막대 차트로 표시하고 목표선 80%를 함께 그린다. |
| 불성립 사유 도넛 「不成立理由の内訳」 | [`KpiDataSet.donutData`](../../data-catalog/02-nanny.md#kpidataset) (`DonutSegment[]`) | 집계: 매칭 불성립 사유별 비율을 도넛 차트로 표시한다. |
| 성공 사례 목록 「直近の特筆マッチング案件（成功事例）」 | 화면 내 상수 `HIGHLIGHTS` (id, client, nanny, nannyCode, matchType, skills, rating, effect, matchedAt) | 표시: 최근 특기할 매칭 건의 고객×나니, 매칭 유형(「AI推奨」「通常指名」 등), 스킬, 평점, 효과 문구를 나열한다. |
| 지역별 매칭 표 「エリア別マッチング状況」 | [`AREA_WEEK_STATS`](../../data-catalog/11-datasets.md) ([`AreaWeekStat.area`](../../data-catalog/03-order.md#areaweekstat), `weekOffset`, `requests`, `matched`), `aggregateAreaStats`, `resolvePeriod`, `MOCK_TODAY` | 집계: 선택 기간에 해당하는 주 데이터를 구(区)별로 합산해 「依頼」「成立」「成立率」을 표시하고 의뢰 수 내림차순으로 정렬한다. |
| 스킬별 수급 「スキル別マッチング状況（需給バランス）」 | 화면 내 상수 `SKILL_MATCHING` (skill, demand, supply, successRate, avgRating) | 집계: 스킬별 수요·공급 나니 수·성립률·평균 평가를 표시하고, 공급/수요 비율을 계산해 「供給不足」 배지를 붙인다. |
| AI 기여도 「AIマッチングの貢献度」 | 화면 내 상수 `AI_CONTRIBUTION` (totalMatches, aiSuggested, aiAccepted, aiAcceptanceRate, manualAvgTime, aiAvgTime, aiRepeatRate, manualRepeatRate) | 표시: 이번 기 매칭 수, AI 제안 수·수락률, 수동 vs AI 처리 시간, 고객 리피트율을 비교 표시한다. |
| 요대응 알림 「要対応アラート（マッチング起因）」 | [`KpiDataSet.alerts`](../../data-catalog/02-nanny.md#kpidataset) (`Alert[]`) | 표시: 매칭 기인 알림 목록을 `AlertPanel`로 표시한다. |
| AI 인사이트 「AiInsight」 | `useMatchingInsights()` → `Insight[]` (원천 [`mockInsights`](../../data-catalog/11-datasets.md)) | 표시: AI가 생성한 개선 제안 인사이트를 표시한다. |

## 검색·필터 조건

- 헤더 기간 필터 [`DateFilterPeriod`](../../code-catalog/02-nanny.md#datefilterperiod) (기본 `this-week`) — KPI·주간 차트·도넛·알림에 적용
- 지역별 표 기간 프리셋 「今週」「先週」「今月」「先月」 ([`AreaPeriodPreset`](../../code-catalog/03-order.md#areaperiodpreset)) — [`AREA_WEEK_STATS.weekOffset`](../../data-catalog/11-datasets.md)을 `MOCK_TODAY` 기준 날짜로 환산해 필터
- 지역별 표 「期間指定」 시작일~종료일(date 입력) — `validateRange`로 검증, 오류 시 직전 유효 기간 유지

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 기간 필터 선택 (DateFilter) | 화면 상태 `period`만 바뀌고 `useMatchingOverviewData`가 재조회된다. 데이터 변경 없음 |
| 「今週」「先週」「今月」「先月」 / 期間指定 | 지역별 표의 집계 기간(로컬 상태)만 바뀐다. 데이터 변경 없음 |

## 목업 특이사항

- `HIGHLIGHTS`·`SKILL_MATCHING`·`AI_CONTRIBUTION`과 `DemandForecast`의 예측값은 화면/컴포넌트 안에 하드코딩되어 있고 기간 필터와 연동되지 않는다. 실제 구현 시 매칭·의뢰 실적 집계 API가 필요하다.
- 「AI 提案 平均成立件数/日」은 `aiAccepted / 30`으로 화면에서 계산하며, 처리 시간 비교 막대 폭(100% vs 12%)과 「1/8」「+16 pt」 문구는 고정값이다.
- 지역별 성립률은 `Math.round(matched / requests * 100)`, 의뢰 0건이면 「—」로 표시한다. 기준일은 실제 오늘이 아니라 `MOCK_TODAY`.
- `useMatchingOverviewData`/`useMatchingInsights`는 300ms 지연 후 목업 데이터를 반환하는 react-query 훅으로, API 호출 지점이 될 자리다(추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useMatchingInsights` | `hooks/data/useMatchingInsights.ts` | 화면 본체 |
| `useMatchingOverviewData` | `hooks/data/useMatchingOverviewData.ts` | 화면 본체 |

### 엔티티·타입 6개

[`Alert`](../../data-catalog/02-nanny.md#alert) · [`AreaPeriod`](../../data-catalog/03-order.md#areaperiod) · [`ChartDataPoint`](../../data-catalog/02-nanny.md#chartdatapoint) · [`DonutSegment`](../../data-catalog/02-nanny.md#donutsegment) · [`Insight`](../../data-catalog/08-dashboard.md#insight) · [`KpiData`](../../data-catalog/02-nanny.md#kpidata)

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockInsights` | 3 | [`Insight`](../../data-catalog/08-dashboard.md#insight) | lib | `lib/mock-data-dashboard.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 코드값 2개

[`AreaPeriodPreset`](../../code-catalog/03-order.md#areaperiodpreset) · [`DateFilterPeriod`](../../code-catalog/02-nanny.md#datefilterperiod)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 11개, 라벨·표시용 상수 7개</summary>

**마스터·설정 상수**: `AREA_WEEK_STATS`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `mockDataByPeriod`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>5개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/matching-area-stats.ts` | `AreaPeriod`, `AreaPeriodPreset`, `aggregateAreaStats`, `resolvePeriod`, `validateRange` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `MOCK_TODAY` | 화면 본체 |
| `lib/mock-data-dashboard.ts` | `Insight` | dashboard/AiInsight |
| `lib/mock-data-matching-area.ts` | `AREA_WEEK_STATS` | 화면 본체 |
| `types/index.ts` | `Alert`, `ChartDataPoint`, `DateFilterPeriod`, `DonutSegment`, `KpiData` | dashboard/AlertPanel, dashboard/DateFilter, dashboard/KpiCard 외 3 |

</details>

### 포함 파일

<details><summary>12개</summary>

- `pages/admin/MatchingOverview.tsx`
- `components/common/PortalIcon.tsx`
- `components/dashboard/KpiCard.tsx`
- `components/dashboard/RechartsBar.tsx`
- `components/dashboard/RechartsDonut.tsx`
- `components/dashboard/AlertPanel.tsx`
- `components/dashboard/DateFilter.tsx`
- `components/dashboard/AiInsight.tsx`
- `components/dashboard/DemandForecast.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/Icons.tsx`
- `components/dashboard/KpiSparkline.tsx`

</details>
