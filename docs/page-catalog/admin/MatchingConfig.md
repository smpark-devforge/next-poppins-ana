# マッチング設定 — AdminMatchingConfig

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/matching-config` |
| 화면 파일 | `pages/admin/MatchingConfig.tsx` (`AdminMatchingConfig`) |
| 포함 파일 | 화면·컴포넌트 4개, 1,342줄 |

## 화면 개요

자동 매칭의 스코어링 가중치·자동화 룰·에스컬레이션 시간을 설정하고, 가중치 변경 이력(감사 로그)과 변경 효과를 추적하는 관리자 전용 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 (로그인 사용자·최종 갱신) | [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate) (displayName), 병합 이력 [`useMatchingWeightsStore.history`](../../data-catalog/10-stores.md#matchingweightsstate) + [`SEEDED_WEIGHT_HISTORY`](../../data-catalog/11-datasets.md) ([`WeightChangeEntry.at`](../../data-catalog/03-order.md#weightchangeentry), `operator`) | 표시: 조작자 이름과 가장 최근 변경 일시·조작자, 변경 이력 건수를 표시한다. |
| 저장 바 「保存の扱い」 | [`TRIAL_DAY_OPTIONS`](../../data-catalog/11-datasets.md), 편집 중 가중치 `draft` ([`MatchingWeights`](../../data-catalog/03-order.md#matchingweights)), 저장값 [`useMatchingWeightsStore.weights`](../../data-catalog/10-stores.md#matchingweightsstate) | 입력: 저장 시 즉시 확정할지 N일간 시행(trial)할지 고르고, 합계 100%이며 변경이 있을 때만 저장할 수 있다. |
| 시행 중 배너 | [`useMatchingWeightsStore.trial`](../../data-catalog/10-stores.md#matchingweightsstate) (until, startedAt, changes[axis/from/to]), `trialStatusOf(trial, mockNow())` | 표시: 시행 기간·남은 일수 또는 만료 상태와 변경 내용을 보여 주고 확정/원복을 받는다. |
| KPI 카드 「自動マッチ成立率」「平均マッチ時間」「ルール適用率」「手動介入率」 | [`WEEKLY_METRICS`](../../data-catalog/11-datasets.md) ([`WeeklyMetric.matchRate`](../../data-catalog/03-order.md#weeklymetric), `matchTimeHours`, `manualRate`), 룰 활성 수 | 집계: 이번 주(weekOffset 0)와 지난주(1)를 비교해 전주 대비 차이를 계산하고, 룰 적용률은 활성 룰 수/전체 룰 수로 계산한다. |
| AI 제안 「設定最適化の提案」 | `buildRecommendations(weights, WEEKLY_METRICS)` → 제안(title, description, proposedWeights) | 표시: 현재 가중치와 주간 실적에서 산출한 가중치 조정 제안을 나열하고, 7일 시행으로 바로 적용할 수 있다. |
| 효과 추적 차트 「重み変更と精度の推移」 | [`WEEKLY_METRICS`](../../data-catalog/11-datasets.md) (matchRate, aiAcceptRate), 이력의 [`WeightChangeEntry.at`](../../data-catalog/03-order.md#weightchangeentry) → `weekOffsetOf` | 집계: 주별 성립률·AI 수락률 선 그래프 위에 가중치를 변경한 주를 세로선 마커로 표시한다. |
| 자동화 룰 「自動化ルール」 | 화면 내 상수 `initialRules` (`AutoRule` id/name/description/priority), [`useMatchingRulesStore.ruleEnabled`](../../data-catalog/10-stores.md#matchingrulesstate) | 변경: 룰 8개의 ON/OFF 토글. 저장된 상태가 없으면 상수의 기본 enabled 값을 쓴다. |
| 가중치 슬라이더 「スコアリング重み配分」 | [`WEIGHT_AXES`](../../data-catalog/11-datasets.md) (skill·area·rating·repeat·balance 라벨/설명), `draft` ([`MatchingWeights`](../../data-catalog/03-order.md#matchingweights)), `weightsTotal` | 입력: 축별 0~75% 슬라이더로 가중치를 조정하고 합계를 표시한다(100%일 때만 저장 가능). |
| 에스컬레이션 플로우 「エスカレーションフロー」 + 룰 변경 이력 | [`useMatchingRulesStore.escalation`](../../data-catalog/10-stores.md#matchingrulesstate) ([`EscalationHours`](../../data-catalog/03-order.md#escalationhours) suggest/alert/escalate), [`useMatchingRulesStore.log`](../../data-catalog/10-stores.md#matchingrulesstate) ([`RuleChangeEntry`](../../data-catalog/03-order.md#rulechangeentry) at/operator/text) | 변경: 「AI候補サジェスト」「アラート発報」「エスカレーション」 단계별 시간(1~12h)을 선택하고, 룰·플로우 변경 이력 최근 8건을 표시한다. |
| 설정 변경 로그 「設定変更ログ」 (Audit Trail) | 병합 이력 [`WeightChangeEntry`](../../data-catalog/03-order.md#weightchangeentry) (at, operator, changes, isRollback, trialDays, trialOutcome), `effectAround(WEEKLY_METRICS, ...)` | 표시: 가중치 변경 전체 이력과 변경 전후 4주 성립률 평균 비교를 보여 주고, 각 시점으로 롤백할 수 있다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 設定を保存 | `useMatchingWeightsStore.saveWeights(draft, operator, trialDays)` — 가중치를 저장하고 이력에 추가. trialDays>0이면 시행(trial)으로 저장 |
| 変更を破棄 | 편집 중 `draft`를 저장값 `weights`로 되돌린다(스토어 변경 없음) |
| この設定で確定 / 元に戻す (시행 배너) | `useMatchingWeightsStore.endTrial(true\|false, operator)` — 시행 가중치를 확정하거나 시행 전 값으로 복원 |
| この内容で7日間試す | `saveWeights(rec.proposedWeights, operator, 7)` — AI 제안 가중치를 7일 시행으로 저장. 다른 시행 중에는 비활성 |
| 룰 토글 | `useMatchingRulesStore.toggleRule(id, name, enabled, operator)` — 룰 활성 상태 저장과 변경 로그 기록 |
| 에스컬레이션 시간 선택 | `useMatchingRulesStore.setEscalation(key, hours, label, operator)` — 단계 시간 저장과 로그 기록 |
| この時点に戻す | `weightsBeforeEntries`로 해당 시점 가중치를 역산한 뒤 `useMatchingWeightsStore.rollbackTo(target, operator)` — 롤백도 이력(isRollback)에 기록 |

## 목업 특이사항

- 가중치·룰 스토어는 zustand persist(`admin-matching-weights`, `admin-matching-rules`)로 브라우저에만 저장된다. 실제 구현 시 설정 테이블과 변경 이력(감사 로그) 테이블이 필요하다.
- 화면 문구대로 자동화 룰·에스컬레이션은 목업에서 '설정 기록만' 하고 실제 자동 처리에는 쓰이지 않는다. 룰 정의 `initialRules`는 화면 하드코딩.
- 주간 실적 [`WEEKLY_METRICS`](../../data-catalog/11-datasets.md)와 초기 이력 [`SEEDED_WEIGHT_HISTORY`](../../data-catalog/11-datasets.md)는 목업 상수이며, 기준일은 `MOCK_TODAY`/`mockNow()`이다. 실제로는 매칭 실적 집계에서 와야 한다.
- 가중치는 저장 즉시 수배 후보 스코어에 반영된다고 안내된다(`matching-weights`의 스코어 계산에서 사용, 추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 3개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |
| [`useMatchingRulesStore`](../../data-catalog/10-stores.md#matchingrulesstate) | `escalation`, `log`, `ruleEnabled` | `setEscalation`, `toggleRule` | 화면 본체 |
| [`useMatchingWeightsStore`](../../data-catalog/10-stores.md#matchingweightsstate) | `history`, `trial`, `weights` | `endTrial`, `rollbackTo`, `saveWeights` | 화면 본체 |

### 엔티티·타입 3개

[`EscalationHours`](../../data-catalog/03-order.md#escalationhours) · [`MatchingWeights`](../../data-catalog/03-order.md#matchingweights) · [`WeightChangeEntry`](../../data-catalog/03-order.md#weightchangeentry)

### 목업 레코드 데이터 4개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `SEEDED_WEIGHT_HISTORY` | 3 | [`WeightChangeEntry`](../../data-catalog/03-order.md#weightchangeentry) | 직접 | `lib/mock-data-matching-metrics.ts` |
| `WEEKLY_METRICS` | 12 | [`WeeklyMetric`](../../data-catalog/03-order.md#weeklymetric) | 직접 | `lib/mock-data-matching-metrics.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 11개, 라벨·표시용 상수 8개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `DEFAULT_WEIGHTS`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `WEIGHT_AXES`

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹, `TRIAL_DAY_OPTIONS`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>7개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/matching-effect.ts` | `effectAround`, `weekOffsetOf` | 화면 본체 |
| `lib/matching-recommendation.ts` | `buildRecommendations` | 화면 본체 |
| `lib/matching-trial.ts` | `TRIAL_DAY_OPTIONS`, `trialStatusOf` | 화면 본체 |
| `lib/matching-weights.ts` | `MatchingWeights`, `WEIGHT_AXES`, `weightsBeforeEntries`, `weightsTotal` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `MOCK_TODAY` | 화면 본체 |
| `lib/mock-data-matching-metrics.ts` | `SEEDED_WEIGHT_HISTORY`, `WEEKLY_METRICS` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/admin/MatchingConfig.tsx`
- `components/common/PortalIcon.tsx`
- `components/common/Toast.tsx`
- `components/common/Icons.tsx`

</details>
