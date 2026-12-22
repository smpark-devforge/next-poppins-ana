# 入金管理・消込 — BizPayments

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/payments` |
| 화면 파일 | `pages/biz/Payments.tsx` (`BizPayments`) |
| URL 쿼리 키 | `member`, `tab` |
| 포함 파일 | 화면·컴포넌트 19개, 1,694줄 |

## 화면 개요

회원·법인 청구에 대한 입금을 송금 명의·금액으로 대조해 자동 소비(消込)하고, 일치하지 않는 입금만 사람이 전액·차액 남김으로 소비하는 화면. 외부 CSV(V-one·페이젠트·미즈호 팩터·지자체 입금·kintone 결재·전자권) 취입, 페이젠트 결제 실적, 입금 통지 이력, 지자체 채권 목록도 함께 보여 준다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「自動消込件数」「確認待ち件数」「一部入金件数」 | 입금 행 `incomingPaymentsWithContractFees(useEffectiveCorporateFees(), mockNow())` → [`IncomingPayment`](../../data-catalog/05-billing.md#incomingpayment), `matchPayment` → [`MatchResult`](../../code-catalog/05-billing.md#matchresult), [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate)·`differences`·`autoClearUndone` | 집계: 자동 소비된 건, 자동 소비되지 않고 미정산인 건, 일부 입금(`isPartiallyPaidWith(differences, memberNo)`) 건수를 센다. |
| CSV 취입 「CSVを取込台帳へ追加」 + 「取込ジョブ」 | `FileImportPanel` (종류 [`IntegrationKind`](../../code-catalog/09-system.md#integrationkind) 선택), [`useIntegrationJobStore.jobs`](../../data-catalog/10-stores.md#integrationjobstate) ([`IntegrationJob`](../../data-catalog/09-system.md#integrationjob) id/kind/filename/status/importedCount/duplicateCount/failureCount/importedAt/importedBy), 미리보기 [`IntegrationPreview`](../../data-catalog/09-system.md#integrationpreview), [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 입력: CSV를 골라 미리보기·검증 후 취입하면 취입 대장에 잡이 남고, 종류별로 청구 소비·지자체 입금 배분·결재 반영·결제 소비·전자권 관측값이 갱신된다. 잡 목록에 성공/중복/실패 건수를 표시한다. |
| 페이젠트 결제 실적 「ペイジェント決済実績」 | `projectPaygentRows(useIntegrationJobStore.jobs)` (timing, amountYen, result), `paygentMixKpi`, `reconcilePaygentRetries(rows, useBizReceivablesStore.paymentErrorActions)`, [`PaygentTiming`](../../code-catalog/05-billing.md#paygenttiming) | 집계: 취입된 페이젠트 결과를 16일 일괄·월말 일괄·수시 결제로 나눠 건수·금액·성공/실패와 일괄 집약률, 재결제 결과 대조 건수를 보여 준다. |
| 입금 통지 이력 「入金通知の配信履歴」 | [`usePaymentNotificationStore.notifications`](../../data-catalog/10-stores.md#paymentnotificationstate) (jobId, sentAt, deliveries[channel/destination]) | 표시: 입금 취입 시 보낸 통지 최근 6건을 통지처와 함께 보여 주고, 통지처 설정(`/biz/masters?tab=notifications`)으로 이동한다. |
| 입금 목록 탭 「確認待ち」「自動消込済」「すべて」 + 표 | [`IncomingPayment`](../../data-catalog/05-billing.md#incomingpayment) (receivedOn, channel, invoiceName, memberNo, corpContractNo, contractFeeLedgerYen, remitterName, invoiceAmount, paidAmount), [`MATCH_RESULT_LABEL`](../../data-catalog/11-datasets.md), [`PAYMENT_CHANNEL_LABEL`](../../data-catalog/11-datasets.md), `clearedOfPayment` (mode auto/manual), `differences[memberNo].balanceYen` | 표시: 입금일·경로·청구처(회원 번호와 청구서 링크, 법인은 연간 계약료·계약번호)·송금 명의와 판정·청구액·입금액·소비 상태를 보여 준다. 금액 불일치는 빨간색, 과입금은 「過払（翌月調整）」로 표시한다. |
| 지자체 채권 「自治体債権（居宅・東京都BS・産前産後） — 外部回収」 | `buildMunicipalReceivables({orders: COOSYS_ORDERS+overlays, clients: COOSYS_CLIENTS, municipalityOverrides, includeCancelledByMunicipality, masters})` (odrno, useDay, clientName, memberNo, municipalityName, usedMinutes, municipalYenPerHour, municipalYen, memberYen, corpYen, status), `municipalReceivableTotals`, [`useMunicipalityContractStore.overrides`](../../data-catalog/10-stores.md#municipalitycontractstate)·`cancelledSubsidySettings`, `useCalcMasters()` | 집계: 지자체 조성 대상 오더마다 조성 단가×실근무 시간으로 지자체 부담을 계산하고 잔액을 회원·법인 부담으로 배분해 보여 주며, 지자체별 합계를 낸다. 회수는 외부 시스템이라 상태는 '외부 회수·입금 미취입'으로 남는다. |

## 검색·필터 조건

- 목록 탭: URL 쿼리 `tab` — pending(「確認待ち」, 기본: 자동 소비 대상이 아닌 행) / done(「自動消込済」, `isAutoClearedRow`) / all(「すべて」)
- 정렬: 「入金日」(receivedOn)・「請求先」(invoiceName)・「振込名義・判定」(MatchResult 라벨)・「請求額」(invoiceAmount)・「入金額」(paidAmount). 페이지 크기 5/10/20/50
- URL 쿼리 `member`: 「顧客情報を確認する」로 회원 번호를 설정한다(이 화면 안에서 읽는 곳은 확인되지 않음)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| この内容を取り込む (CSV 취입) | [`useIntegrationJobStore.importCsv`](../../data-catalog/10-stores.md#integrationjobstate) 후 종류별 반영: v-one→[`useBizReceivablesStore.importClearing`](../../data-catalog/10-stores.md#bizreceivablesstate), paygent·mizuho-factor→성공 회원별 `clearPayment(memberNo, 'auto')`, municipal-payment→[`useMunicipalInvoiceStore.importPayments`](../../data-catalog/10-stores.md#municipalinvoicestate), kintone-approval→[`useBizApprovalStore.applyExternalDecisions`](../../data-catalog/10-stores.md#bizapprovalstate), electronic-voucher→[`useBizCouponStore.applyVoucherObservations`](../../data-catalog/10-stores.md#bizcouponstate) |
| 消込する (법인 계약료, 자동 소비 가능 판정) | `useBizReceivablesStore.clearPayment(memberNo, 'auto', invoiceAmount)` |
| 消込… → 全額を消込する | `clearPayment(memberNo, 'manual', 법인이면 invoiceAmount)` — 수동 대조로 전액 소비 |
| 消込… → 差額を残して消込（不足）/ 過払いを残して消込（超過） | `useBizReceivablesStore.settleWithDifference(memberNo, invoiceAmount, paidAmount)` — 부족분은 미수로, 초과분은 과입금으로 남긴다 |
| 消込… → 顧客情報を確認する | URL 쿼리 `member` 에 회원 번호를 넣는다 |
| 消込を取り消す / 取り消す | 차액 기록이 있으면 `undoDifference`, 자동 소비면 `undoAutoClear`(autoClearUndone에 기록), 그 외는 `undoClearPayment` |

## 목업 특이사항

- 입금 데이터는 하드코딩 [`buildIncomingPayments()`](../../data-catalog/11-datasets.md)(입금일이 'MM/DD' 문자열)와 법인 연간 계약료 청구(`contractFeeIncomingPayments`)를 합친 것이다. 실제로는 은행·결제 대행사 입금 데이터와 청구 데이터의 대사 테이블이 필요하다.
- 명의 대조는 `normalizeRemitterName`으로 카나·반각·법인격 약기를 정규화한 뒤 일치 여부와 금액 차이로 5가지 판정([`MatchResult`](../../code-catalog/05-billing.md#matchresult))을 낸다. 화면에서 매번 계산하며 판정 자체는 저장되지 않는다.
- 소비 상태는 [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate)(persist `biz-receivables`)에 회원 번호 키로 저장된다. 회원당 입금 1건을 전제로 한 키 설계라 실제 구현에서는 입금 ID 단위로 바꿔야 한다(추정).
- 화면 문구대로 소비 후 영수증 자동 발행과 강제 휴회 자동 해제가 일어난다고 안내되지만, 이 화면과 `clearPayment`는 소비 기록(`clearedPayments`)만 남기고 `issueReceipt`·`reactivateMember`는 호출하지 않는다. 다른 화면이 소비 상태를 보고 도출하는 것으로 보인다(추정). 실제 구현에서는 소비 확정 이벤트로 처리해야 한다.
- 지자체 채권은 회수를 도쿄도 전용 시스템·자치체 청구로 하며, 입금 결과를 취입할 때까지 목록에 남는다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 18개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `applyExternalDecisions` | biz/FileImportPanel, useEffectiveCorporateFees, useInvoiceIssuance 외 1 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices`, `terminations` | — | useEffectiveCorporateFees, useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | `applyVoucherObservations` | biz/FileImportPanel, useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/FileImportPanel |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `autoClearUndone`, `clearedPayments`, `differences`, `paymentErrorActions` | `clearPayment`, `importClearing`, `settleWithDifference`, `undoAutoClear`, `undoClearPayment`, `undoDifference` | biz/FileImportPanel, biz/PaygentPaymentMixPanel, useEffectiveCorporateFees 외 1 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate) | `contracts` | — | useEffectiveCorporateFees |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) | `jobs` | `importCsv` | biz/FileImportPanel, biz/PaygentPaymentMixPanel |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate) | (상태 전체) | — | biz/FileImportPanel |
| [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate) | `cancelledSubsidySettings`, `overrides` | — | biz/FileImportPanel, 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/FileImportPanel, useCouponPipeline, useMasterVersions 외 1 |
| [`usePaymentNotificationStore`](../../data-catalog/10-stores.md#paymentnotificationstate) | `notifications`, `preferences` | `updatePreferences` | biz/PaymentNotificationPanel |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 8개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`EffectiveCorporateFees`](../../data-catalog/06-master.md#effectivecorporatefees) · [`IntegrationJob`](../../data-catalog/09-system.md#integrationjob) · [`IntegrationPreview`](../../data-catalog/09-system.md#integrationpreview) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`PaymentNotificationPreferences`](../../data-catalog/05-billing.md#paymentnotificationpreferences)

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

### 코드값 3개

[`IntegrationKind`](../../code-catalog/09-system.md#integrationkind) · [`MatchResult`](../../code-catalog/05-billing.md#matchresult) · [`PaygentTiming`](../../code-catalog/05-billing.md#paygenttiming)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 15개, 라벨·표시용 상수 6개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `FILE_IMPORT_KINDS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `CLOSING_SETTING_LABEL`¹, `INTEGRATION_KIND_LABEL`, `MATCH_RESULT_LABEL`, `MUNICIPAL_RECEIVABLE_STATUS_LABEL`, `PAYGENT_TIMING_LABEL`, `PAYMENT_CHANNEL_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>26개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | biz/FileImportPanel, useInvoiceIssuance |
| `lib/biz-receivables.ts` | `MATCH_RESULT_LABEL`, `MatchResult`, `canAutoClear`, `clearedOfPayment`, `isAutoClearedRow`, `matchPayment` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/clearing-import.ts` | `projectClearingRows`, `validateClearingPreview` | biz/FileImportPanel |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf`, `voucherContextFromStores` | biz/FileImportPanel, useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/effective-corporate-fees.ts` | `EffectiveCorporateFees`, `corporateFeesOf`, `incomingPaymentsWithContractFees` | useEffectiveCorporateFees, 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/electronic-voucher.ts` | `projectVoucherObservations`, `validateElectronicVoucherPreview` | biz/FileImportPanel |
| `lib/integration-job.ts` | `FILE_IMPORT_KINDS`, `INTEGRATION_KIND_LABEL`, `IntegrationJob`, `IntegrationKind`, `IntegrationPreview`, `parseIntegrationCsv` | biz/FileImportPanel |
| `lib/kintone-approval.ts` | `projectKintoneApprovalDecisions`, `validateKintoneApprovalPreview` | biz/FileImportPanel |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/mock-clock.ts` | `mockNow` | biz/FileImportPanel, useCouponPipeline, useMasterVersions 외 1 |
| `lib/mock-data-biz.ts` | `PAYMENT_CHANNEL_LABEL` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | biz/FileImportPanel, 화면 본체 |
| `lib/municipal-drafts.ts` | `buildMunicipalDrafts` | biz/FileImportPanel |
| `lib/municipal-payment.ts` | `projectMunicipalPaymentRows`, `validateMunicipalPaymentPreview` | biz/FileImportPanel |
| `lib/municipal-receivable.ts` | `MUNICIPAL_RECEIVABLE_STATUS_LABEL`, `buildMunicipalReceivables`, `municipalReceivableTotals` | 화면 본체 |
| `lib/municipal-share.ts` | `MUNICIPAL_SHARE_NOTE` | 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-overlay.ts` | `applyOverlay` | 화면 본체 |
| `lib/payment-mix.ts` | `PAYGENT_TIMING_LABEL`, `PaygentTiming`, `paygentMixKpi`, `projectPaygentRows`, `reconcilePaygentRetries`, `validatePaygentPreview` | biz/FileImportPanel, biz/PaygentPaymentMixPanel |
| `lib/payment-notification.ts` | `PaymentNotificationPreferences`, `paymentNotificationSummary` | biz/PaymentNotificationPanel |
| `lib/payment-result-import.ts` | `paymentErrorsFromImports`, `successfulPaymentsFromImports`, `validateMizuhoFactorPreview` | biz/FileImportPanel |

</details>

### 포함 파일

<details><summary>19개</summary>

- `pages/biz/Payments.tsx`
- `components/common/Toast.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/SortableTh.tsx`
- `components/common/Pagination.tsx`
- `hooks/useSortableTable.ts`
- `hooks/usePagination.ts`
- `hooks/useUrlSearchState.ts`
- `components/biz/FileImportPanel.tsx`
- `components/biz/PaygentPaymentMixPanel.tsx`
- `components/biz/PaymentNotificationPanel.tsx`
- `hooks/useMasterVersions.ts`
- `hooks/useEffectiveCorporateFees.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`

</details>
