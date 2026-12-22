# データ抽出・集計 — BizDataExport

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/data-export` |
| 화면 파일 | `pages/biz/DataExport.tsx` (`BizDataExport`) |
| 포함 파일 | 화면·컴포넌트 9개, 667줄 |

## 화면 개요

현재 DataSpider/SQL로 받던 데이터 추출 의뢰를 재고 조사(棚卸し)하고, 반복되는 추출은 저장 뷰로 만들어 CSV로 바로 내려받으며, 새 추출 의뢰를 등록·철회하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 새 추출 의뢰 폼 「新しい抽出を依頼」 (「依頼元」「用途」「頻度」「希望日」「条件（自由記述）」) | 입력값 requestedBy/purpose/frequency([`ExtractRequestFrequency`](../../code-catalog/09-system.md#extractrequestfrequency), [`EXTRACT_FREQUENCY_LABEL`](../../data-catalog/11-datasets.md))/desiredOn/condition, 길이 제한 [`EXTRACT_REQUEST_LIMITS`](../../data-catalog/11-datasets.md), [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 입력: 추출 의뢰 내용을 받는다. 희망일은 오늘(`mockNow()`) 이후만 고를 수 있고, 검증 오류는 폼 아래에 표시한다. |
| 추출 재고 표 「抽出の棚卸し」 — 의뢰 중 행 | [`useBizSavedViewsStore.requests`](../../data-catalog/10-stores.md#bizsavedviewsstate) 중 withdrawn이 아닌 것(최신순) (requestedBy, purpose, condition, frequency, desiredOn, id) | 표시: 이 화면에서 등록한 의뢰를 「依頼中」 배지와 희망일로 표 위쪽에 보이고 철회 버튼을 둔다. |
| 추출 재고 표 「抽出の棚卸し」 — 기존 추출 행 (「依頼元」「用途」「頻度」「区分」「ビュー」) | [`buildDataExtractRequests()`](../../data-catalog/11-datasets.md) ([`DataExtractRequest`](../../data-catalog/05-billing.md#dataextractrequest) requestedBy, purpose, tool, frequency), `isRoutineRequest` → 「定型／都度」, `savedViewDefinitionOf(purpose)` → [`SAVED_VIEW_DEFINITIONS`](../../data-catalog/11-datasets.md), `useBizSavedViewsStore.views[purpose]` (savedAt) | 표시: 기존 추출 8건을 정형/수시로 구분하고, 뷰 정의가 있는 용도는 저장 상태·CSV 출력·저장/해제를, 없는 용도는 「条件が毎回違うため保存できません」을 보인다. |
| 저장 뷰 CSV 출력 (뷰 정의 5종) | [`SavedViewDefinition`](../../data-catalog/09-system.md#savedviewdefinition) (purpose, fileStem, columns, rows(ctx)); ctx = `useCouponPipeline()`(クーポンリスト出力), `useBillingOrders()`의 invoices·orders + `salesOrderFacts`·`payoutYenByOrder`(KPI, 당월 `salesMonth`), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md)(スタッフ×月の実働時間); 레귤러 정의·입금 예상은 정의 내부에서 목업 생성 | 집계: 용도별 정의의 rows 함수로 행을 만들어 `<fileStem>-<YYYYMMDD>.csv`로 내려받고 행 수를 토스트로 알린다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 新しい抽出を依頼 → 依頼する | `useBizSavedViewsStore.request({ requestedBy, purpose, condition, frequency, desiredOn, by: operator, at })` — 성공 시 의뢰 id를 붙여 저장하고 폼을 비움, 실패 시 오류 표시 |
| 取り下げ | `useBizSavedViewsStore.withdrawRequest(id, at, operator)` — 의뢰를 철회 처리(목록에서 사라짐) |
| ビューとして保存 | `useBizSavedViewsStore.save({ purpose, savedBy: operator, savedAt })` — 용도를 저장 뷰로 등록 |
| 外す | `useBizSavedViewsStore.remove(purpose)` — 저장 뷰 해제 |
| CSV を出す | `exportToCsv({ filename: <fileStem>-<YYYYMMDD>.csv, columns: def.columns, rows })` 다운로드. 데이터 변경 없음 |

## 목업 특이사항

- 기존 추출 목록 [`buildDataExtractRequests()`](../../data-catalog/11-datasets.md)는 현행 업무(DataSpider/SQL 직접 추출)를 옮긴 하드코딩 목록 8건이다.
- 저장 뷰는 용도 문자열(purpose)을 키로 [`SAVED_VIEW_DEFINITIONS`](../../data-catalog/11-datasets.md)와 매칭한다. 실제 구현 시 뷰 정의(조건·열) 마스터와 저장 뷰·추출 의뢰 테이블이 필요하다.
- 의뢰 중 행의 「頻度」 열은 빈 칸(`EMPTY_CELL`)으로 두고 빈도는 「区分」 배지로만 보인다(목업 표시 그대로).
- CSV 출력 행은 클라이언트에서 계산한다(쿠폰 파이프라인, 청구서 등). 실제로는 서버 측 추출 API/배치가 될 것(추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 14개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useInvoiceIssuance, useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings` | — | useBillingOrders |
| [`useBizSavedViewsStore`](../../data-catalog/10-stores.md#bizsavedviewsstate) | `requests`, `views` | `remove`, `request`, `save`, `withdrawRequest` | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useBillingOrders, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useBillingOrders, useCouponPipeline, useMasterVersions |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 5개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`SavedViewDefinition`](../../data-catalog/09-system.md#savedviewdefinition)

### 목업 레코드 데이터 11개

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
| `SAVED_VIEW_DEFINITIONS` | 5 | [`SavedViewDefinition`](../../data-catalog/09-system.md#savedviewdefinition) | lib | `lib/biz-saved-views.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 1개

[`ExtractRequestFrequency`](../../code-catalog/09-system.md#extractrequestfrequency)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 12개, 라벨·표시용 상수 4개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `EXTRACT_REQUEST_LIMITS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `CLOSING_SETTING_LABEL`¹, `COUPON_MEDIUM_LABEL`¹, `COUPON_PIPELINE_STATE_LABEL`¹, `EXTRACT_FREQUENCY_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>18개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-billing-system.ts` | `pendingInvoiceOrders`, `withOverlays` | useBillingOrders |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | useBillingOrders, useInvoiceIssuance |
| `lib/biz-reporting.ts` | `salesOrderFacts` | 화면 본체 |
| `lib/biz-saved-views.ts` | `SavedViewDefinition`, `isRoutineRequest`, `savedViewDefinitionOf` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters`, `attributesIn` | useMasterVersions, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable, 화면 본체 |
| `lib/client-overlay.ts` | `applyClientOverlay` | useBillingOrders |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/mock-clock.ts` | `mockNow` | useBillingOrders, useCouponPipeline, useMasterVersions 외 1 |
| `lib/mock-data-biz.ts` | `buildDataExtractRequests` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `getNannyByUid` | useBillingOrders, 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/payout-summary.ts` | `payoutYenByOrder` | 화면 본체 |

</details>

### 포함 파일

<details><summary>9개</summary>

- `pages/biz/DataExport.tsx`
- `components/common/DataTable.tsx`
- `components/common/Toast.tsx`
- `hooks/useCouponPipeline.ts`
- `hooks/useBillingOrders.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useInvoiceIssuance.ts`
- `hooks/useMasterVersions.ts`

</details>
