# インセンティブ報酬・手当 — BizIncentives

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/incentives` |
| 화면 파일 | `pages/biz/Incentives.tsx` (`BizIncentives`) |
| URL 쿼리 키 | `tab` |
| 포함 파일 | 화면·컴포넌트 13개, 1,210줄 |

## 화면 개요

오더 실적과 보수 룰로 만들어진 나니 지급 명세를 바탕으로 월차 지급 결재를 신청하고, 오더 외 보수(인센티브·수당·공제)를 근거와 함께 지급 명세 행으로 등록·검증하며, 레귤러 티어 해당자와 보수 종별 마스터를 확인하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 월차 지급 결재 「月次支払の決裁（YYYY-MM 分）」 | `usePayoutSummaryRows()` → `PayoutSummaryRow[]`, `payoutMonthTotals(rows, yearMonth)` (amountYen, byRoute.accounting/human-resources, staffCount, orderCount), [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) → `latestMonthlyPayoutApproval` | 집계: 당월 지급 총액과 경리행/인사행 금액·인원을 계산해 보여 주고, 최신 결재 신청 상태([`APPROVAL_STATUS_LABEL`](../../data-catalog/11-datasets.md))와 신청 불가 사유·승인 후 금액 변경 경고를 표시한다. |
| KPI 「自動作成済の支払明細」「レギュラー該当」「判断待ち」「支払合計（例外を除く）」 | 오더 외 보수 행 `allRewardLines(useRewardLinesStore.lines)` + `validateOffOrderRewardLine`, `sumOffOrderRewardLines` (paidYen, deductedYen, netYen), `findRegularTierMatches`, [`buildPayoutJudgments`](../../data-catalog/11-datasets.md) | 집계: 문제 없는 명세 건수와 보수/공제 합계, 레귤러 해당 건수, 판단 대기(명세 불비+지급 연계 판단) 건수, 예외 제외 지급 합계를 계산한다. |
| 탭 「支払連携の判断待ち」 | `buildPayoutJudgments(COOSYS_NANNIES, payoutRows)` (kind, nannyName, staffCode, companyLabel, amountYen, detail), [`PAYOUT_JUDGMENT_LABEL`](../../data-catalog/11-datasets.md) (時給未設定 / 直接雇用の交通費) | 표시: 시급 미설정이나 직접 고용 교통비처럼 지급 데이터에서 자동 처리할 수 없는 건을 나열하고, 넘길 곳(채용·연수 팀 / 인사)으로 나니 관리 화면 링크를 건다. |
| 탭 「オーダー外報酬」 — 등록 폼 「オーダー外報酬を登録（支払明細行＋根拠）」 | [`RewardLineInput`](../../data-catalog/05-billing.md#rewardlineinput) (yearMonth, staffCode, rewardCode, quantity, amountYen, evidenceRefs), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md), `useMasterVersions().rewardKinds` (evidence), `REWARD_LINES_CSV_HEADER`, [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 입력: 대상월·나니·보수 종별·수량·금액(공제는 음수)·근거 참조 ID를 입력해 한 행씩 등록하거나, Excel 결과 CSV를 붙여 넣어 일괄 취입한다. |
| 탭 「オーダー外報酬」 — 목록 「オーダー外報酬（支払明細行・当月）」 | [`OffOrderRewardLine`](../../data-catalog/05-billing.md#offorderrewardline) (id, status, rewardCode, nannyName, staffCode, memberNo, memberName, amountYen, quantity, evidence.kind/refs, note), `findRewardKind`, [`OFF_ORDER_REWARD_LINE_ISSUE_LABEL`](../../data-catalog/11-datasets.md), [`PAYEE_TARGET_LABEL`](../../data-catalog/11-datasets.md) | 표시: 저장된 행과 레거시 행을 함께 보여 주며, 상태(登録済/下書き), 종별, 기표처(회원 또는 인센티브용 관리 회원), 금액, 근거와 통제 예외(이슈)를 표시한다. 통제 예외 건수와 예외 제외 합계도 낸다. |
| 탭 「レギュラーティア該当」 | [`buildVisitRecords()`](../../data-catalog/11-datasets.md) → `findRegularTierMatches(visits)` (nannyName, memberName, memberNo, weekday, visitCount), `REGULAR_TIER_THRESHOLD`, `REGULAR_TIER_HEARING_UNIT_YEN`, `resolvePayeeTarget` | 집계: 같은 나니가 같은 고객에게 같은 요일에 기준 횟수 이상 방문한 조합을 뽑고, 단가×횟수로 개산액을 표시한다. |
| 탭 「報酬の種類と条件」 | `useMasterVersions().rewardKinds` (rewardCode, category, name, condition, amount), [`REWARD_CATEGORY_LABEL`](../../data-catalog/11-datasets.md), `formatRewardAmount` | 표시: 보수 종별 마스터(코드·구분·종류·지급/공제 조건·금액)를 표로 보여 주고 마스터 화면(`/biz/masters?tab=rewards`)으로 이동한다. |

## 검색·필터 조건

- 탭 전환: URL 쿼리 `tab` (judgments / rewards / regular / kinds, `parseIncentiveTab`)
- 레귤러 티어 표 정렬: 「ナニー」(nannyName)・「顧客」(memberName)・「回数」(visitCount)
- 결재 대상월: `monthlyPayoutMonth(mockNow())` 로 자동 결정(선택 불가)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 決裁を申請 → 申請する | `useBizApprovalStore.submit(monthlyPayoutRequest(totals, operator))` — 당월 지급 총액으로 결재 신청을 추가. `monthlyPayoutRequestBlocker` 가 있으면 비활성 |
| 申請手続へ | 결재 화면 `/biz/approvals` 로 이동 |
| 支払明細行として登録 | 근거가 필요한 종별인데 참조가 없으면 오류. `useRewardLinesStore.add(input, rewardKinds, {by, at})` — 검증 결과에 따라 登録済 또는 下書き로 저장 |
| CSV を取り込む | `useRewardLinesStore.importCsv(csv, rewardKinds, {by, at}, label)` — 행별 등록/초안/형식 오류를 집계하고 취입 대장 ID를 표시 |
| 採用・研修チームで確認 / 人事へ共有 | `/admin/nannies?q=<staffCode>` 로 이동(데이터 변경 없음) |

## 목업 특이사항

- 지급 명세는 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)에 오더 오버레이를 적용하고 오더 외 보수 행·작업 속성 마스터(`useMasterVersions().workAttributes`)를 합쳐 화면에서 매번 계산한다(`buildEffectivePayoutSummary`). 실제 구현에서는 지급 명세 테이블과 월차 확정 처리가 필요하다.
- 오더 외 보수 행은 [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate)(persist `biz-reward-lines`, lines+auditLog)에 저장되고, 화면에는 하드코딩된 레거시 행([`buildLegacyOffOrderRewardLines`](../../data-catalog/11-datasets.md))도 함께 나온다.
- 레귤러 티어 판정의 방문 기록 [`buildVisitRecords()`](../../data-catalog/11-datasets.md)는 목업 하드코딩 조합이며, 실제로는 오더 실적에서 집계해야 한다. 화면 문구상 현재는 이 집계 후 Excel로 최종 계산해 지급 전용 오더로 등록한다.
- 결재는 기표자와 다른 조작자가 신청 화면에서 승인해야 경리 연계에서 보수 요약(SS)을 출력할 수 있다고 안내된다(승인 자체는 이 화면 밖).
- 등록 폼 기본 대상월이 `2026-05`로 하드코딩되어 있고, 기준일은 `mockNow()`다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 10개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `submit` | useMasterVersions, 화면 본체 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useMasterVersions, usePayoutSummaryRows |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate) | `lines` | `add`, `importCsv` | usePayoutSummaryRows, 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 엔티티·타입 6개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`OffOrderRewardLine`](../../data-catalog/05-billing.md#offorderrewardline) · [`OrderOverlay`](../../data-catalog/03-order.md#orderoverlay) · [`PayoutSummaryRow`](../../data-catalog/05-billing.md#payoutsummaryrow) · [`RewardLineInput`](../../data-catalog/05-billing.md#rewardlineinput) · [`WorkAttribute`](../../data-catalog/06-master.md#workattribute)

### 목업 레코드 데이터 10개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 1개

[`ApprovalStatus`](../../code-catalog/09-system.md#approvalstatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 14개, 라벨·표시용 상수 11개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `INCENTIVE_TAB_KEYS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`¹, `APPROVAL_STATUS_LABEL`, `EMPLOYEE_TYPE_LABEL`¹, `OFF_ORDER_REWARD_LINE_ISSUE_LABEL`, `PAYEE_TARGET_LABEL`, `PAYOUT_EMPLOYMENT_LABEL`¹, `PAYOUT_JUDGMENT_LABEL`, `PAYOUT_ROUTE_LABEL`¹, `REWARD_CATEGORY_LABEL`, `REWARD_EVIDENCE_LABEL`, `WEEKDAY_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>16개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-approval.ts` | `APPROVAL_STATUS_LABEL`, `ApprovalStatus`, `latestMonthlyPayoutApproval`, `monthlyPayoutRequest`, `monthlyPayoutRequestBlocker`, `payoutExportBlocker` | 화면 본체 |
| `lib/biz-incentive.ts` | `IncentiveTabKey`, `PAYEE_TARGET_LABEL`, `REGULAR_TIER_HEARING_UNIT_YEN`, `REGULAR_TIER_THRESHOLD`, `WEEKDAY_LABEL`, `findRegularTierMatches` 외 2 | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | useMasterVersions, 화면 본체 |
| `lib/mock-data-biz.ts` | `buildVisitRecords` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_NANNIES`, `COOSYS_ORDERS`, `formatDateTime`, `getNannyByUid` | usePayoutSummaryRows, 화면 본체 |
| `lib/off-order-reward-line.ts` | `OFF_ORDER_REWARD_LINE_ISSUE_LABEL`, `OffOrderRewardLine`, `sumOffOrderRewardLines`, `validateOffOrderRewardLine` | usePayoutSummaryRows, 화면 본체 |
| `lib/order-overlay.ts` | `OrderOverlay`, `applyOverlay` | usePayoutSummaryRows |
| `lib/payout-summary.ts` | `PAYOUT_JUDGMENT_LABEL`, `PayoutSummaryRow`, `buildPayoutJudgments`, `buildPayoutSummary`, `monthlyPayoutMonth`, `payoutMonthTotals` | usePayoutSummaryRows, 화면 본체 |
| `lib/reward-lines.ts` | `REWARD_LINES_CSV_HEADER`, `RewardLineInput`, `allRewardLines` | usePayoutSummaryRows, 화면 본체 |
| `lib/reward-master.ts` | `REWARD_CATEGORY_LABEL`, `REWARD_EVIDENCE_LABEL`, `findRewardKind`, `formatRewardAmount` | 화면 본체 |
| `lib/work-attribute-master.ts` | `WorkAttribute` | usePayoutSummaryRows |

</details>

### 포함 파일

<details><summary>13개</summary>

- `pages/biz/Incentives.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/SortableTh.tsx`
- `hooks/useSortableTable.ts`
- `hooks/useUrlSearchState.ts`
- `hooks/useMasterVersions.ts`
- `components/biz/ConfirmActionDialog.tsx`
- `hooks/usePayoutSummaryRows.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`
- `components/common/DialogSurface.tsx`

</details>
