# 売上速報・確報 — BizReports

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/reports` |
| 화면 파일 | `pages/biz/Reports.tsx` (`BizReports`) |
| URL 쿼리 키 | `kind`, `month` |
| 포함 파일 | 화면·컴포넌트 18개, 1,448줄 |

## 화면 개요

대상 월의 서비스 구분별 매출을 속보(営業日2日目, 정정 미포함)와 확보(締日翌々日, 마감 후 정정·오더 외 매출 반영)로 집계해 경리에 보고/제출 기록을 남기고, 사원 이용 할인 인사 보고와 오더 외 매출 대장을 관리하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「速報／確報の売上合計」 | `reconcileSales(...)` 결과의 `accountingSales` 합계 `total` | 집계: 선택한 보고 종류([`ReportKind`](../../code-catalog/08-dashboard.md#reportkind))·대상 월의 매출 합계를 표시한다. |
| 탭 「速報」「確報」 + 「対象月」 + 타이밍 설명 | [`REPORT_KIND_LABEL`](../../data-catalog/11-datasets.md)(preliminary/final), `recentMonths(mockNow())`, `closingTargetMonthIso` | 필터: 보고 종류와 대상 월을 바꾸면 아래 집계 전체가 다시 계산된다. 속보는 정정 없이, 확보는 정정·오더 외 매출을 반영한다. |
| 보고/제출 기록 영역 (「報告済」「提出済」 + 메일 초안 다이얼로그) | `useBizPeriodStore.reportConfirmations[reportConfirmationKey(month, kind)]` (at, by, totalYen), `buildReportMailDraft({ kind, month, totalYen, invoiceCount, by })` (to, subject, body), [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 변경: 경리 앞 메일 초안을 보여 주고, 확인 시 연락 송신 기록과 보고 확정을 남긴다. 취소 시 이유(임의)를 받아 확정을 해제한다. |
| 매출 정정 원인 「売上訂正の原因」 (확보 탭만) | [`buildSalesCorrections()`](../../data-catalog/11-datasets.md)(kintone 목업) + `toSalesCorrections(useBizRedBlackStore.pairs, 승인된 useBizApprovalStore.requests)` → `correctionsInMonth` → `correctionsByCause` (counts, rows), [`SALES_CORRECTION_CAUSE_LABEL`](../../data-catalog/11-datasets.md), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)/[`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)(오더→회원 대응) | 집계: 4개 원인 구분별 정정 건수를 카드로 보이고, 카드를 누르면 오더·회원(`CooSysClient.nameSei/nameMei`, `mbrno`)·금액·이유·출처 목록을 펼친다. |
| 사원 이용 인사 보고 「社員利用（対象科目の半額）の人事報告」 | `buildOrderInvoices(COOSYS_ORDERS, COOSYS_CLIENTS, ...)`, [`buildInvoiceLines`](../../data-catalog/11-datasets.md) → `employeeDiscountTargetYen`, [`buildEmployeeDiscountRows`](../../data-catalog/11-datasets.md) 행(usedOn, odrno, memberNo, memberName, grossYen, targetYen, employeeBurdenYen, groupChargeYen), `summarizeEmployeeDiscount`, [`CooSysClient.isEmployeeMember`](../../data-catalog/03-order.md#coosysclient) | 집계: 사원 회원의 대상 월 이용에서 대상 과목(기본요금·연장·2인 동시) 반액을 그룹 내 청구, 나머지를 본인 부담으로 나눠 건수·합계와 명세를 표시한다. |
| 사원 할인 청구서 반영 (명세 행 「請求書」 열) | `useOrderOverlayStore.overlays[odrno].invoiceAdjustments`, `isOrderInvoiceIssued(..., useBizPeriodStore.locks)` | 변경: 미발행 청구서에 사원 할인 마이너스 행을 넣거나 취소한다. 발행 후는 「発行済み（赤黒で訂正）」로 표시만 한다. |
| 회비 부담 표 「会費の負担（10 回目までは事業部、11 回目からは所属部署）」 | 사원 회원 목록, [`useOffSystemSalesStore.sales`](../../data-catalog/10-stores.md#offsystemsalesstate) 중 kind=monthly-fee, `membershipFeeBearer(count)` | 집계: 사원 회원별 월회비 입금 횟수를 세어 직근 입금의 부담 부서(사업부/소속 부서)를 표시한다. |
| 오더 외 매출 대장 「オーダー外の売上台帳」 (요약 카드) | `summarizeOffSystemSales(일반 오더 외 매출, month)` (recognizedYen, recognizedCount, prepaidYen, excludedYen), `corporateFeeRevenueForMonth(useEffectiveCorporateFees().contracts, month)` | 집계: 대상 월 계상액(대장+법인 계약료 월할), 익월 이후 선수금, 연계 제외 금액을 표시한다. |
| 오더 외 매출 등록 폼 (「売上種別」「会員・法人名」「会員番号」「入金方法」「入金日」「売上計上月」「金額」「会社区分」「計上根拠」) | `OffSystemSaleInput` (kind, counterparty, memberNo, paidBy, receivedOn, recognitionMonth, amountYen, company, note), [`OFF_SYSTEM_SALE_KIND_LABEL`](../../data-catalog/11-datasets.md)(corporate-contract-fee 제외), [`MEMBERSHIP_FEE_KINDS`](../../code-catalog/05-billing.md#membership-fee-kinds) | 입력: 오더 외 매출을 입력한다. 회비 종류일 때만 회원 번호·입금 방법(振込/WELBOX)을 받는다. |
| 오더 외 매출 대장 표 | [`OffSystemSale`](../../data-catalog/05-billing.md#offsystemsale) (id, kind, counterparty, receivedOn, recognitionMonth, amountYen, note), `isExcludedOffSystemSale`, `isPrepaidOffSystemSale`, 회비 행은 `FeeMemberLink`(회원 입회 상태 [`useMemberFunnelStore.transitions`](../../data-catalog/10-stores.md#memberfunnelstate)/[`COOSYS_CLIENTS.joinStatus`](../../data-catalog/11-datasets.md), [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate)/`enrollmentFacts`) | 표시: 대장 행마다 판정(連携除外/当月売上/前受から計上/前受/計上予定)을 붙이고, 회비 행에는 회원 번호·입회 상태와 입금 방법을 보인다. |
| 일차 스냅샷 「日次スナップショット」 | 화면 내 계산 `snapshots` (`total`, 고정값 1842건, `mockNow()` 기준 7일) | 표시: 최근 7일의 누계 매출·전일비·가동 건수·추이 막대를 보여 준다. |
| 서비스 구분별 매출 표 (「サービス区分」「売上」「支払」「差引」「訂正の反映」) | `useBillingOrders()` → `salesOrderFacts`, `payoutYenByOrder`, `salesByCategory(invoices, month, ...)`, `mergeOffSystemSales`(확보: 계상 오더 외 매출+법인 계약료+회비 정의 `buildMembershipFeeOffSystemSales(COOSYS_CLIENTS, month, feeDefinitions)` / 속보: `feeSalesForFlashReport`), `reconcileSales` | 집계: 대상 월 청구서 건수를 근거로 표시하고, 구분별 매출·지급·차인과 정정 반영액, 합계를 보여 준다. |

## 검색·필터 조건

- 보고 종류 탭 「速報／確報」 — URL 쿼리 `kind` ([`ReportKind`](../../code-catalog/08-dashboard.md#reportkind), 기본 preliminary)
- 「対象月」 — URL 쿼리 `month` (기본 당월, 선택지 `recentMonths`, 締め対象月·当月 표시)
- 매출 정정 원인 카드 — [`SalesCorrectionCause`](../../code-catalog/08-dashboard.md#salescorrectioncause)로 정정 목록을 펼침 (화면 내 상태)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 速報を報告 / 確報を提出 ([`REPORT_ACTION_LABEL`](../../data-catalog/11-datasets.md)) → 다이얼로그 확인 | `useContactLogStore.send(mailDraft, { purpose, targetKey }, operator, at)`로 연락 송신 기록을 남긴 뒤 `useBizPeriodStore.confirmReport(month, kind, operator, total)`. 실제 메일은 보내지 않음 |
| 取り消す (보고/제출) | `useBizPeriodStore.unconfirmReport(month, kind, operator, reason)` — 확정 해제(감사 로그에 남음, 연락 기록은 유지) |
| 人事報告CSV | 사원 할인 행을 [`EMPLOYEE_DISCOUNT_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 `employee-discount-<month>.csv` 다운로드 |
| 請求書に反映する / 取り消す (사원 할인) | `useOrderOverlayStore.addInvoiceAdjustment(odrno, buildInvoiceAdjustment({ kind: 'discount', label: '社員割引', ... }))` / `removeInvoiceAdjustment(odrno, id, operator, at, reason)` |
| オーダー外売上を登録 → 台帳へ登録 | `useOffSystemSalesStore.add(draft, '業務管理チーム')` — 검증 실패 시 오류 표시, 성공 시 대장에 추가되어 확보·경리 출력에 반영 |
| 入金済（61）にする (회비 행) | `useMemberFunnelStore.advance(memberNo, '61', operator)` — 입회 상태 41/51 회원을 입금 완료(61)로 진행. `activationBlockers`가 있으면 비활성 |
| 오더 번호·회원 번호 링크 | 이동: 오더 상세(사원 할인은 청구 탭)·회원 상세 (`OrderNoLink`, `MemberNoLink`) |

## 목업 특이사항

- 일차 스냅샷은 실제 저장 데이터가 아니라 현재 합계를 7등분 비율로 만든 화면 내 계산이며 가동 건수 1842는 하드코딩이다. 실제로는 일차 집계 스냅샷 테이블이 필요하다.
- 보고/제출은 메일을 보내지 않고 연락 송신 기록과 보고 확정만 남긴다(화면 문구: 배신처 구조가 생긴 뒤 송신).
- 오더 외 매출 등록 시 등록자는 '業務管理チーム'로 하드코딩되어 있다(로그인 조작자 [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate)가 아님).
- kintone 정정([`buildSalesCorrections`](../../data-catalog/11-datasets.md))과 오더·고객([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)/[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md))은 목업 상수이며 기준일은 `mockNow()`이다.
- 사원 할인 계산용 청구서는 [`buildOrderInvoices`](../../data-catalog/11-datasets.md)로 화면에서 다시 만들고, 서비스 구분별 매출은 `useBillingOrders()`의 청구서를 쓴다(두 경로가 다름).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 20개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useEffectiveCorporateContracts, useEffectiveCorporateFees, useInvoiceIssuance 외 2 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices`, `terminations` | — | useEffectiveCorporateContracts, useEffectiveCorporateFees, useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `enrollmentFacts`, `received` | — | biz/FeeMemberLink |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/FeeMemberLink, 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks`, `reportConfirmations` | `confirmReport`, `unconfirmReport` | biz/EmployeeDiscountParts, useInvoiceIssuance, 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings` | — | useBillingOrders, useEffectiveCorporateFees |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `pairs` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useBillingOrders, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | — | `send` | 화면 본체 |
| [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate) | `contracts` | — | useEffectiveCorporateFees |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate) | `transitions` | `advance` | biz/FeeMemberLink |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOffSystemSalesStore`](../../data-catalog/10-stores.md#offsystemsalesstate) | `sales` | `add` | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | `addInvoiceAdjustment`, `removeInvoiceAdjustment` | biz/EmployeeDiscountParts, useBillingOrders, useCouponPipeline 외 1 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 엔티티·타입 9개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`CorporateContract`](../../data-catalog/05-billing.md#corporatecontract) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`EffectiveCorporateFees`](../../data-catalog/06-master.md#effectivecorporatefees) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`OffSystemSale`](../../data-catalog/05-billing.md#offsystemsale)

### 목업 레코드 데이터 13개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 4개

[`MEMBERSHIP_FEE_KINDS`](../../code-catalog/05-billing.md#membership-fee-kinds) · [`OffSystemSaleKind`](../../code-catalog/05-billing.md#offsystemsalekind) · [`ReportKind`](../../code-catalog/08-dashboard.md#reportkind) · [`SalesCorrectionCause`](../../code-catalog/08-dashboard.md#salescorrectioncause)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 16개, 라벨·표시용 상수 11개</summary>

**마스터·설정 상수**: `CONTACT_PURPOSE_OF_REPORT`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `EMPLOYEE_DISCOUNT_TARGET_KINDS`¹, `MEMBER_STATUS`¹, `MEMBERSHIP_FEE_KINDS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `REPORT_PURPOSE_OF_KIND`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `AGE_EVALUATION_BASIS_LABEL`¹, `CLOSING_SETTING_LABEL`¹, `CORPORATE_TERM_LABEL`¹, `EMPLOYEE_DISCOUNT_CSV_COLUMNS`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `OFF_SYSTEM_SALE_KIND_LABEL`, `REPORT_ACTION_LABEL`, `REPORT_KIND_LABEL`, `REPORT_PURPOSE_LABEL`¹, `SALES_CORRECTION_CAUSE_LABEL`, `SALES_CORRECTION_SOURCE_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>33개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-adjustment.ts` | `isOrderInvoiceIssued` | biz/EmployeeDiscountParts |
| `lib/biz-billing-system.ts` | `pendingInvoiceOrders`, `withOverlays` | useBillingOrders |
| `lib/biz-closing.ts` | `closingTargetMonthIso`, `recentMonths` | 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | useBillingOrders, useInvoiceIssuance, 화면 본체 |
| `lib/biz-membership.ts` | `CorporateContract`, `activationBlockers` | biz/FeeMemberLink, useEffectiveCorporateContracts |
| `lib/biz-red-black.ts` | `toSalesCorrections` | 화면 본체 |
| `lib/biz-reporting.ts` | `REPORT_KIND_LABEL`, `ReportKind`, `SALES_CORRECTION_CAUSE_LABEL`, `SALES_CORRECTION_SOURCE_LABEL`, `SalesCorrectionCause`, `correctionsByCause` 외 7 | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters`, `attributesIn` | useMasterVersions, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | useBillingOrders |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/corp-contract-fee.ts` | `corporateFeeRevenueForMonth` | 화면 본체 |
| `lib/corporate-terms.ts` | `applyApprovedCorporateTerms` | useEffectiveCorporateContracts |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/effective-corporate-fees.ts` | `EffectiveCorporateFees`, `corporateFeesOf` | useEffectiveCorporateFees |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/employee-discount.ts` | `EMPLOYEE_DISCOUNT_CSV_COLUMNS`, `buildEmployeeDiscountRows`, `employeeDiscountTargetYen`, `membershipFeeBearer`, `summarizeEmployeeDiscount` | biz/EmployeeDiscountParts, 화면 본체 |
| `lib/invoice-adjustment.ts` | `buildInvoiceAdjustment` | biz/EmployeeDiscountParts |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/member-request.ts` | `receivedEnrollmentRows`, `withEffectiveApprovalRequirement`, `withEnrollmentFacts` | biz/FeeMemberLink |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/membership-fee.ts` | `buildMembershipFeeOffSystemSales` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | biz/EmployeeDiscountParts, useBillingOrders, useCouponPipeline 외 2 |
| `lib/mock-data-biz.ts` | `buildCorporateContracts`, `buildMemberRequests`, `buildSalesCorrections`, `closedThroughMonth` | biz/EmployeeDiscountParts, biz/FeeMemberLink, useEffectiveCorporateContracts 외 1 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS`, `CooSysClient`, `CooSysOrder`, `getNannyByUid` | biz/EmployeeDiscountParts, biz/FeeMemberLink, useBillingOrders 외 1 |
| `lib/off-system-sales.ts` | `MEMBERSHIP_FEE_KINDS`, `OFF_SYSTEM_SALE_KIND_LABEL`, `OffSystemSale`, `OffSystemSaleInput`, `OffSystemSaleKind`, `feeSalesForFlashReport` 외 5 | biz/EmployeeDiscountParts, biz/FeeMemberLink, 화면 본체 |
| `lib/order-approach.ts` | `formatLogTimestamp` | biz/EmployeeDiscountParts |
| `lib/order-invoice.ts` | `ConfirmedCouponInput`, `buildInvoiceLines` | useCouponPipeline, 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/payout-summary.ts` | `payoutYenByOrder` | 화면 본체 |
| `lib/report-mail.ts` | `CONTACT_PURPOSE_OF_REPORT`, `REPORT_ACTION_LABEL`, `buildReportMailDraft`, `reportContactTargetKey` | 화면 본체 |

</details>

### 포함 파일

<details><summary>18개</summary>

- `pages/biz/Reports.tsx`
- `hooks/useUrlSearchState.ts`
- `components/common/DataTable.tsx`
- `components/biz/FeeMemberLink.tsx`
- `hooks/useMasterVersions.ts`
- `components/biz/EmployeeDiscountParts.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/OrderNoLink.tsx`
- `hooks/useEffectiveCorporateFees.ts`
- `hooks/useBillingOrders.ts`
- `components/biz/ConfirmActionDialog.tsx`
- `hooks/url-search-state.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useEffectiveCorporateContracts.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`
- `components/common/DialogSurface.tsx`

</details>
