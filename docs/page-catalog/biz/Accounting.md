# 経理連携・売上訂正 — BizAccounting

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/accounting` |
| 화면 파일 | `pages/biz/Accounting.tsx` (`BizAccounting`) |
| URL 쿼리 키 | `month` |
| 포함 파일 | 화면·컴포넌트 12개, 952줄 |

## 화면 개요

회계 시스템으로 보내는 분개 서머리(SU)·보수 서머리(SS)·TKC/V-one 연계 폼을 대상 월·회사 구분별로 만들어 CSV로 출력하고, 마감 후 매출 정정이 시스템 집계와 회계 측 매출 사이에 만드는 차이를 보여 주는 경리 연계 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「システム集計との差」 + 차이 경고 | `reconcileSales(...)` 결과에 대한 `totalDivergence` | 집계: kintone 정정 합계(시스템에 돌아오지 않는 차이)를 계산해 표시하고, 0이 아니면 DataSpider/SQL 추출 매출이 그만큼 어긋난다는 경고를 띄운다. |
| 서비스 구분별 대사 표 (「サービス区分」「システム売上」「PS 赤黒（承認済）」「締め後の訂正」「会計側の売上」「支払」) | `useBillingOrders()`의 orders/invoices/masters/clients → `salesOrderFacts`, `payoutYenByOrder`(`getNannyByUid`), `salesByCategory(invoices, targetMonth, ...)`, 정정 목록 `corrections` | 집계: 대상 월 청구 명세를 서비스 구분별로 합산하고 승인된 PS 적흑 정정과 마감 후 정정을 더해 회계 측 매출을 산출, 지급액과 함께 합계행을 표시한다. |
| 발행 후 매출 정정 목록 「発行後の売上訂正（kintone 売上訂正アプリ ＋ PS 赤黒）」 | [`buildSalesCorrections()`](../../data-catalog/11-datasets.md)(목업 kintone 정정) + `toSalesCorrections(useBizRedBlackStore.pairs, 승인된 useBizApprovalStore.requests)` → `correctionsInMonth(..., targetMonth)` | 표시: 대상 월 정정을 출처(PS 赤黒/kintone)·구분·원인 구분([`SALES_CORRECTION_CAUSE_LABEL`](../../data-catalog/11-datasets.md))·정정액·이유로 나열한다. |
| 경리 출력 컨트롤 「経理向け出力」 | 회사 구분 [`AccountingCompany`](../../code-catalog/05-billing.md#accountingcompany) ([`ACCOUNTING_COMPANY_LABEL`](../../data-catalog/11-datasets.md): family-care / professional) | 필터: 아래 SU·SS·연계 폼 세 표를 같은 회사 구분으로 거른다. |
| 분개 서머리 「仕訳サマリー（SU 相当・科目別）」 | `buildJournalSummary({ orders: COOSYS_ORDERS+useOrderOverlayStore.overlays, clients: COOSYS_CLIENTS, offSystemSales, journalMappings, masters, coupons: useBillingCoupons() })` 행(code, integrationLabel, companyLabel, side, account, subAccount, payer, taxKbn, yen, lineCount), `journalSummaryTotals` | 집계: 대상 월 확정 실적과 오더 외 매출([`useOffSystemSalesStore.sales`](../../data-catalog/10-stores.md#offsystemsalesstate), 법인 계약료 [`buildCorporateFeeOffSystemSales`](../../data-catalog/11-datasets.md), 회비 [`buildMembershipFeeOffSystemSales`](../../data-catalog/11-datasets.md))을 계정과목·부담자·세구분별로 합산하고 매출/지급 합계를 표시한다. |
| 보수 서머리 「報酬サマリー（SS 相当・スタッフ別）」 | `usePayoutSummaryRows()` → [`PayoutSummaryRow`](../../data-catalog/05-billing.md#payoutsummaryrow) (route, companyLabel, employmentLabel, staffCode, nannyName, yearMonth, serviceYen, transportYen, amountYen, orderCount), `monthlyPayoutMonth()`, `payoutExportBlocker(useBizApprovalStore.requests, payoutMonthTotals)` | 표시: 지급 결재 월의 스태프별 보수를 인계처(경리/인사)별로 보여 주고, 지급 결재 미승인이면 CSV 출력을 막고 インセンティブ 화면으로 안내한다. |
| TKC／V-one 연계 폼 「TKC／V-one 連携フォーム」 | [`buildAccountingFormRows`](../../data-catalog/11-datasets.md)(적흑 `pairs`, 정정 전표 번호 `buildCorrectionDocuments(pairs, issuedCorrectionsOf(approvals), useBizRedBlackStore.documentNos, carryovers, ...)`, `journalMappings`, 시스템 외 매출) + 법인 계약료 행(`useEffectiveCorporateFees().contracts` → `buildCorporateFeeLedger`, `summarizeCorporateFeeContract`) → [`AccountingFormRow`](../../data-catalog/05-billing.md#accountingformrow) | 표시: 승인된 매출 정정과 시스템 외 매출을 연계처·회사·거래 구분(赤/黒)·대상 번호·승인 번호·금액·적요로 나열하고, `accountingFormRowProblems`로 검출한 문제가 있으면 목록을 띄우고 CSV를 막는다. |

## 검색·필터 조건

- 「対象月」 — 분개 서머리·대사 표·정정·연계 폼(법인 계약료 월할)의 대상 월. URL 쿼리 `month`, 기본값 `closingTargetMonthIso(mockNow())`(마감 대상 월), 선택지는 `recentMonths`
- 「会社区分」 — [`AccountingCompany`](../../code-catalog/05-billing.md#accountingcompany)(すべて/family-care/professional)로 SU·SS·연계 폼 행을 거른다 (화면 내 상태)
- 보수 서머리 인계처 「すべて／経理へ／人事へ」 — [`PayoutSummaryRow.route`](../../data-catalog/05-billing.md#payoutsummaryrow)(accounting/human-resources)로 거른다

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| SU CSV 出力 | 표시 중인 분개 서머리 행을 [`JOURNAL_SUMMARY_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 `receivable-summary-su.csv` 다운로드 (`exportToCsv`). 데이터 변경 없음 |
| 表示中を CSV 出力 (보수 서머리) | 표시 중 SS 행을 [`PAYOUT_SUMMARY_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 `payout-summary-ss.csv`(인사 필터 시 `payout-summary-hr.csv`) 다운로드. 지급 결재 미승인 시 비활성 |
| 連携フォーム CSV | 표시 중 연계 폼 행을 [`ACCOUNTING_FORM_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 `tkc-vone-link-form.csv` 다운로드. 문제 행이 있으면 비활성 |
| インセンティブ画面の支払決裁へ | 이동: `/biz/incentives` |

## 목업 특이사항

- 화면은 읽기·출력 전용으로 스토어를 변경하지 않는다. 기준일은 `mockNow()`, 오더·고객은 목업 상수 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)/[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)에 오버레이를 얹은 값이다.
- kintone 매출 정정은 [`buildSalesCorrections()`](../../data-catalog/11-datasets.md) 목업 데이터이며, 실제로는 kintone 매출 정정 앱 연동(또는 정정 테이블)이 필요하다.
- 분개 서머리의 계정과목명은 화면 문구대로 '모두 가치(仮値)'이며, 경리 히어링 결과로 교체 예정이다.
- 연계 폼 열 정의는 `ACCOUNTING_EXPORT_SCHEMA_STATUS`/`ACCOUNTING_EXPORT_SCHEMA_SOURCE`(생성 파일)로 잠정/확정 상태를 표시한다. 실제 파일 수령 후 교체 예정.
- 법인 계약료 행은 TKC(월할 수익, 대상 월 > 0일 때)와 V-one(연간 계약료, 계약 시작 월) 두 줄로 화면에서 직접 조립한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 16개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useEffectiveCorporateFees, useInvoiceIssuance, useMasterVersions 외 1 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices`, `terminations` | — | useEffectiveCorporateFees, useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance, 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings` | — | useBillingOrders, useEffectiveCorporateFees |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `carryovers`, `documentNos`, `pairs` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useBillingOrders, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate) | `contracts` | — | useEffectiveCorporateFees |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOffSystemSalesStore`](../../data-catalog/10-stores.md#offsystemsalesstate) | `sales` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useBillingOrders, useCouponPipeline, useMasterVersions 외 2 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate) | `lines` | — | usePayoutSummaryRows |

### 엔티티·타입 10개

[`AccountingFormRow`](../../data-catalog/05-billing.md#accountingformrow) · [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`EffectiveCorporateFees`](../../data-catalog/06-master.md#effectivecorporatefees) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`OffOrderRewardLine`](../../data-catalog/05-billing.md#offorderrewardline) · [`OrderOverlay`](../../data-catalog/03-order.md#orderoverlay) · [`PayoutSummaryRow`](../../data-catalog/05-billing.md#payoutsummaryrow) · [`WorkAttribute`](../../data-catalog/06-master.md#workattribute)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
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

[`AccountingCompany`](../../code-catalog/05-billing.md#accountingcompany)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 14개, 라벨·표시용 상수 17개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`, `ACCOUNTING_FORM_CSV_COLUMNS`, `ACCOUNTING_FORM_SCHEMA`¹, `APPROVAL_STATUS_LABEL`¹, `CLOSING_SETTING_LABEL`¹, `CORRECTION_CLASS_LABEL`¹, `CORRECTION_DOCUMENT_KIND_LABEL`¹, `EMPLOYEE_TYPE_LABEL`¹, `JOURNAL_SUMMARY_CSV_COLUMNS`, `OFF_SYSTEM_SALE_KIND_LABEL`, `PAYER_LABEL`, `PAYOUT_EMPLOYMENT_LABEL`¹, `PAYOUT_ROUTE_LABEL`¹, `PAYOUT_SUMMARY_CSV_COLUMNS`, `PAYOUT_SUMMARY_SCHEMA`¹, `RECEIVABLE_SUMMARY_SCHEMA`¹, `SALES_CORRECTION_CAUSE_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>34개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/accounting-company.ts` | `ACCOUNTING_COMPANY_LABEL`, `AccountingCompany` | 화면 본체 |
| `lib/accounting-export-schema.generated.ts` | `ACCOUNTING_EXPORT_SCHEMA_SOURCE`, `ACCOUNTING_EXPORT_SCHEMA_STATUS` | 화면 본체 |
| `lib/biz-adjustment.ts` | `isInvoiceMonthIssued` | 화면 본체 |
| `lib/biz-approval.ts` | `payoutExportBlocker` | 화면 본체 |
| `lib/biz-billing-system.ts` | `pendingInvoiceOrders`, `withOverlays` | useBillingOrders |
| `lib/biz-closing.ts` | `closingTargetMonthIso`, `recentMonths` | 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | useBillingOrders, useInvoiceIssuance |
| `lib/biz-red-black.ts` | `ACCOUNTING_FORM_CSV_COLUMNS`, `AccountingFormRow`, `accountingFormRowProblems`, `buildAccountingFormRows`, `toSalesCorrections` | 화면 본체 |
| `lib/biz-reporting.ts` | `SALES_CORRECTION_CAUSE_LABEL`, `correctionsInMonth`, `reconcileSales`, `salesByCategory`, `salesOrderFacts`, `totalDivergence` 외 1 | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters`, `attributesIn` | useMasterVersions, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | useBillingOrders |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/corp-contract-fee.ts` | `buildCorporateFeeLedger`, `buildCorporateFeeOffSystemSales`, `summarizeCorporateFeeContract` | 화면 본체 |
| `lib/corrected-invoice.ts` | `buildCorrectionDocuments`, `correctionDocumentNos`, `correctionLineNos`, `issuedCorrectionsOf` | 화면 본체 |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/effective-corporate-fees.ts` | `EffectiveCorporateFees`, `corporateFeesOf` | useEffectiveCorporateFees |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/journal-summary.ts` | `JOURNAL_SUMMARY_CSV_COLUMNS`, `buildJournalSummary`, `journalSummaryTotals` | 화면 본체 |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/membership-fee.ts` | `buildMembershipFeeOffSystemSales` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | useBillingOrders, useCouponPipeline, useMasterVersions 외 1 |
| `lib/mock-data-biz.ts` | `buildSalesCorrections`, `closedThroughMonth` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `getNannyByUid` | useBillingOrders, usePayoutSummaryRows, 화면 본체 |
| `lib/off-order-reward-line.ts` | `OffOrderRewardLine` | usePayoutSummaryRows |
| `lib/off-system-sales.ts` | `OFF_SYSTEM_SALE_KIND_LABEL`, `isExcludedOffSystemSale` | 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-overlay.ts` | `OrderOverlay`, `applyOverlay` | usePayoutSummaryRows, 화면 본체 |
| `lib/payer-split.ts` | `PAYER_LABEL` | 화면 본체 |
| `lib/payout-summary.ts` | `PAYOUT_SUMMARY_CSV_COLUMNS`, `PayoutSummaryRow`, `buildPayoutSummary`, `monthlyPayoutMonth`, `payoutMonthTotals`, `payoutYenByOrder` | usePayoutSummaryRows, 화면 본체 |
| `lib/reward-lines.ts` | `allRewardLines` | usePayoutSummaryRows |
| `lib/work-attribute-master.ts` | `WorkAttribute` | usePayoutSummaryRows |

</details>

### 포함 파일

<details><summary>12개</summary>

- `pages/biz/Accounting.tsx`
- `hooks/useUrlSearchState.ts`
- `components/common/DataTable.tsx`
- `hooks/useMasterVersions.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/usePayoutSummaryRows.ts`
- `hooks/useEffectiveCorporateFees.ts`
- `hooks/useBillingOrders.ts`
- `hooks/url-search-state.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useInvoiceIssuance.ts`

</details>
