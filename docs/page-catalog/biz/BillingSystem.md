# 請求・経理 — BizBillingSystem

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/billing/system` |
| 화면 파일 | `pages/biz/BillingSystem.tsx` (`BizBillingSystem`) |
| URL 쿼리 키 | `branch`, `layer`, `monthly`, `panel`, `q`, `segment`, `status`, `tab` |
| 포함 파일 | 화면·컴포넌트 20개, 1,515줄 |

## 화면 개요

개인·법인내 개인·법인·시설의 삼층(+시설) 청구를 집계해 보여 주고, 요금표 마스터·청구서 일람·수신처별 청구서·법인 통지·마감 배치와 OBIC 회계 연계 상황을 탭으로 확인하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「次回締め」 + 「CSV 一括出力」 | `nextClosingNotice()` (dateLabel), `useBillingOrders().invoices` ([`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow)), [`INVOICE_CSV_COLUMNS`](../../data-catalog/11-datasets.md) | 표시: 다음 마감 일시와 청구서 건수를 보여 주고, 전체 청구서 행을 CSV로 내보낸다. |
| 탭 「サマリ」 — KPI 「請求書合計（実績確定分）」「個人」「法人内個人」「法人」「施設」 | `summarizeInvoices(invoices)` (totalYen, count, byLayer[layer].yen, shareOf), [`OrderInvoiceRow.layer`](../../data-catalog/05-billing.md#orderinvoicerow)·`amount` | 집계: 실적 확정분 청구 합계와 계층([`INVOICE_LAYERS`](../../data-catalog/11-datasets.md))별 금액·구성비를 표시한다. |
| 탭 「サマリ」 — 액션 카드 「法人への通知」/ 법인 통지 패널 | `useCorpNoticeDue(invoices, masters.corporateBilling)` (due, targets, lockDay), [`useCorpNoticeStore.settings`](../../data-catalog/10-stores.md#corpnoticestate)·`sent`, [`CORP_NOTICE_LABEL`](../../data-catalog/11-datasets.md), [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 입력: 사전 안내 일수(`preNoticeDaysBefore`)·다운로드 독촉 시작 일수(`reminderStartDaysAfter`)를 설정하고, 오늘 보낼 법인 통지(종류·법인·법인 계약 번호·이용월)와 보낸 기록을 보여 준다. URL `?panel=corp-notices`(구 `?tab=corp-notices`도 이 패널로 연결). |
| 탭 「サマリ」 — 액션 카드 「未確定請求」/ 미확정 청구 패널 | `useBillingOrders().pending` (`pendingInvoiceOrders` → [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) odrno/clientName/orderDate/status), [`ORDER_STATUS_LABEL`](../../data-catalog/11-datasets.md) | 표시: 실시일이 3일 지났는데 실적 등록이 없는 오더를 실시일 오래된 순으로 최대 4건 보여 준다. URL `?panel=pending`. |
| 탭 「サマリ」 — 「J05 / J06 計算サイクル」 | 화면 하드코딩 배치 일정(02:00 J05 ①, 10:00 J06_3, 11:00 J06_5, 12:00 J05 ②, 18:00 J05 ③) | 표시: 청구 계산·확정 통지·법인 리마인드 배치의 하루 일정을 안내한다. |
| 탭 「料金表マスタ」 — 「請求に効く単価（料金プランの冊 × 支社）」 | `useMasterVersions()` (priceBooks, priceOverrides) → `effectivePricingRows({priceBooks, overrides, branches: BIZ_BRANCHES})` (branchName, bookLabel, categoryLabel, requnikin, requniextkin, baspaytm, revised), `BILLING_UNIT`, `BILLING_ROUND`, [`BILLING_UNIT_MINUTES`](../../data-catalog/11-datasets.md) | 표시: 승인된 버전을 겹친 실제 청구 단가(기본·연장 시간 단가, 최저 시간, 청구 단위·반올림)를 지사별로 보여 주고 개정분에 「改定」 배지를 단다. |
| 탭 「料金表マスタ」 — 구 요금표 「料金表マスタ（旧運用…）」 | [`buildBillingRateRows()`](../../data-catalog/11-datasets.md) ([`BizPricingRow`](../../data-catalog/05-billing.md#bizpricingrow) brancd/branchName/srvkbn/odrcl/requnikin/requniextkin/baspaytm/requnit/reqround/nightDiff/lateNightDiff/earlyMorningDiff), [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) → `approvedValueMap(approvals, 'rate-table')` | 표시: 지사×서비스 구분×오더 종별 단가와 야간·심야·조조 차액을 보여 주고, 승인된 요금 변경 신청 값이 있으면 그 값으로 바꿔 「承認済 改定」으로 표시한다. 실제 청구 단가에는 쓰이지 않는다. |
| 탭 「請求書一覧」 — KPI·계층별 건수 | [`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow) (amount, status, layer), `summarizeInvoices`, [`INVOICE_LAYERS`](../../data-catalog/11-datasets.md) | 집계: 표시 청구서 건수·총액, 입금 완료·독촉(기한 초과) 금액과 건수, 계층별 청구서 건수를 표시한다. |
| 탭 「請求書一覧」 — 오더별 청구서 표 | [`OrderInvoiceRow.id`](../../data-catalog/05-billing.md#orderinvoicerow), `odrno`, `issuedAt`, `layer`, `memberNo`, `customer`, `amount`, `due`, `status`(estimated/issued/partial/paid/overdue), `adminTab` | 표시: 오더 1건=청구서 1행으로 청구서 번호·오더·발행일·계층·회원·청구처·금액·지급 기한·상태를 보여 준다. |
| 탭 「請求書一覧」 — 월차 묶음 「月次にまとめる」 | `groupInvoicesByMemberMonth(invoices, carryoverLines)`, `carryoverLinesOf(useBizRedBlackStore.pairs, useBizRedBlackStore.carryovers, 승인된 [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) id)` | 집계: 회원 수신(개인·법인내 개인) 청구서를 회원×청구월로 1장에 묶고, 오더별 명세와 적흑(赤黒) 정정의 이월 행(취소/정정 후 금액)을 함께 표시한다. |
| 탭 「宛先ごとの請求書」 | `buildAddresseeInvoices(orderRows, month, masters.corporateBilling, feeCharges)`, `useEffectiveCorporateFees()` → `contractFeeCharges`, `addresseeSubtotalsByFacilityType`, [`useCorpInvoiceDownloadStore.downloads`](../../data-catalog/10-stores.md#corpinvoicedownloadstate) (`latestInvoiceDownload`), `employeeNosByMember(useEnrollmentRequests(), clients)`, [`ACCOUNTING_COMPANY_LABEL`](../../data-catalog/11-datasets.md) | 표시: 법인·시설 수신 청구를 이용월 기준 수신처별 1장(표지·합계)으로 묶어 목록과 청구서 미리보기(명세, 계약 범위 초과, 연간 계약료, 법인 다운로드 여부)를 보여 준다. 시설 종별 소계도 표시한다. |
| 탭 「バッチ・OBIC連携」 — 마감 안내·마감 이력·OBIC 연계 | `nextClosingNotice()`, `buildClosingHistory()` ([`ClosingHistoryRow`](../../data-catalog/05-billing.md#closinghistoryrow) id/month/closedAt/status/j05Done/j06Done/obicSent/totalAmount/errors), `obicSyncSummary(buildJournalSummary(...), detectControlExceptions(...).length)`, `obicLastSyncAt()`, [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate), [`PS_TARIFF_REGISTRATIONS`](../../data-catalog/11-datasets.md) | 집계: 다음 마감 예정과 미확정 청구 건수, 마감 처리 이력(hstclsact), 매출 연계(proceedif)·채무 연계(debtif) 행 수, 최종 동기 시각, 통제 예외 건수를 표시한다. |

## 검색·필터 조건

- 탭 — URL `?tab=` (summary / pricing / invoices / addressee / closing, 구 corp-notices는 summary로 정규화)
- 요약 패널 — URL `?panel=` (corp-notices / pending)
- 「支社」 — 요금표의 `branchName` (URL `?branch=`, 실효 단가표와 구 요금표 모두)
- 「サービス区分」 — 구 요금표의 `srvkbn` ([`BILLING_SEGMENTS`](../../data-catalog/11-datasets.md)에서 선택지, URL `?segment=`)
- 「顧客名・請求書番号・オーダー番号・会員番号」 — `customer`·`id`·`odrno`·`memberNo` 부분 일치 (URL `?q=`)
- 「区分」 — [`OrderInvoiceRow.layer`](../../data-catalog/05-billing.md#orderinvoicerow) (URL `?layer=`)
- 「ステータス」 — [`OrderInvoiceRow.status`](../../data-catalog/05-billing.md#orderinvoicerow) 라벨 (URL `?status=`)
- 「月次にまとめる」 — 회원×청구월 묶음 표시 (URL `?monthly`)
- 「利用月」 — 수신처별 청구서의 대상 월 (`addresseeInvoiceMonthChoices`, 화면 state)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| CSV 一括出力（請求書 n 件） | `exportToCsv`로 `invoices-YYYYMMDD.csv` 다운로드(데이터 변경 없음) |
| 設定を保存 (법인 통지) | `useCorpNoticeStore.saveSettings(draft)` — 통지 일수 설정 저장, 검증 실패 시 오류 표시 |
| 送った記録を残す（モック） | `useCorpNoticeStore.recordSent(due, operator)` — 오늘 보낼 통지를 발송 기록으로 남긴다(실제 발송 없음) |
| 確認 (미확정 청구) | 이동: `/biz/closing?tab=exceptions` |
| 改定を申請 / 変更を申請 | 이동: `/biz/masters?tab=price-books` / `/biz/approvals` |
| 詳細 / 오더 번호 / 法人請求明細 | 이동: `/admin/orders/:odrno?tab=invoice\|invoice-corp` |
| この請求書を印刷 / 明細 CSV (수신처별) | `window.print()` / `addresseeInvoiceCsvRows(selected, employeeNos)`를 [`ADDRESSEE_INVOICE_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 CSV 출력 |
| 締め処理の実行へ / 会計期間へ / ⚙ 締め処理マスタ | 이동: `/biz/closing` / `/biz/closing/settings` |

## 목업 특이사항

- 청구서 행은 저장되지 않고 `useBillingOrders()`가 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)·[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)에 오더·회원 오버레이, 소거 결과([`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) clearedPayments/differences/importedClearings), 계산 마스터, 쿠폰(`useBillingCoupons`), 발행 상태(`useInvoiceIssuance`)를 적용해 매번 계산한다([`buildOrderInvoices`](../../data-catalog/11-datasets.md)). 실제 구현 시 J05 배치가 만든 청구 테이블을 조회해야 한다.
- 구 요금표 [`buildBillingRateRows()`](../../data-catalog/11-datasets.md)는 시드 난수 생성, 마감 이력 `buildClosingHistory()`의 시각·확정액·오류 수와 `obicLastSyncAt()`(당일 03:15)은 하드코딩된 목업 값이다.
- 법인 통지는 「仮の値」 설정과 발송 기록만 zustand persist(`corp-notices`)에 남기며 메일 발송은 하지 않는다. 수신처 메일 주소는 미정으로 표시된다.
- OBIC 연계 행 수는 화면에서 `buildJournalSummary`로 분개를 계산해 센 값이고, 실제 송신은 하지 않는다. 통제 예외 수는 `detectControlExceptions`(조정·통제 화면과 동일 로직)로 계산한다.
- 청구서 미리보기의 발행 회사는 `ACCOUNTING_COMPANY_LABEL['family-care']`로 고정되어 있다. 기준 시각은 `mockNow()`.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 18개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useCorpNoticeDue, useEffectiveCorporateContracts, useEffectiveCorporateFees 외 3 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices`, `terminations` | — | useEffectiveCorporateContracts, useEffectiveCorporateFees, useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received` | — | useEnrollmentRequests |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/CorpNoticePanel |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useCorpNoticeDue, useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings` | — | useBillingOrders, useEffectiveCorporateFees, 화면 본체 |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `carryovers`, `pairs` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useBillingOrders, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useCorpNoticeDue, useInvoiceIssuance |
| [`useCorpInvoiceDownloadStore`](../../data-catalog/10-stores.md#corpinvoicedownloadstate) | `downloads` | — | biz/AddresseeInvoicePanel, useCorpNoticeDue |
| [`useCorpNoticeStore`](../../data-catalog/10-stores.md#corpnoticestate) | `sent`, `settings` | `recordSent`, `saveSettings` | biz/CorpNoticePanel, useCorpNoticeDue |
| [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate) | `contracts` | — | useEffectiveCorporateFees |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useBillingOrders, useCouponPipeline, useMasterVersions |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 9개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`CorporateContract`](../../data-catalog/05-billing.md#corporatecontract) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`EffectiveCorporateFees`](../../data-catalog/06-master.md#effectivecorporatefees) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`MemberRequest`](../../data-catalog/05-billing.md#memberrequest) · [`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow)

### 목업 레코드 데이터 15개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | 직접 | `lib/biz-billing.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `PS_TARIFF_REGISTRATIONS` | 1 | [`PsTariffRegistration`](../../data-catalog/06-master.md#pstariffregistration) | 직접 | `lib/tariff-control.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 2개

[`BillingPanel`](../../code-catalog/05-billing.md#billingpanel) · [`InvoiceStatus`](../../code-catalog/05-billing.md#invoicestatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 15개, 라벨·표시용 상수 11개</summary>

**마스터·설정 상수**: `BILLING_UNIT_MINUTES`, `BIZ_BRANCHES`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `INVOICE_LAYERS`, `MEMBER_ROSTER`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`, `ADDRESSEE_INVOICE_CSV_COLUMNS`, `AGE_EVALUATION_BASIS_LABEL`¹, `CLOSING_SETTING_LABEL`¹, `CORP_NOTICE_LABEL`, `CORPORATE_TERM_LABEL`¹, `FACILITY_TYPE_LABEL`¹, `INVOICE_CSV_COLUMNS`, `INVOICE_STATUS_LABEL`¹, `ORDER_STATUS_LABEL`, `PAYER_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>34개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/accounting-company.ts` | `ACCOUNTING_COMPANY_LABEL` | biz/AddresseeInvoicePanel |
| `lib/addressee-invoice.ts` | `ADDRESSEE_INVOICE_CSV_COLUMNS`, `AddresseeBilling`, `addresseeInvoiceCsvRows`, `addresseeInvoiceMonthChoices`, `addresseeSubtotalsByFacilityType`, `buildAddresseeInvoices` | biz/AddresseeInvoicePanel, biz/CorpNoticePanel, useCorpNoticeDue |
| `lib/billing-rate.ts` | `BILLING_ROUND`, `BILLING_UNIT`, `BILLING_UNIT_MINUTES` | 화면 본체 |
| `lib/biz-approval.ts` | `approvedValueMap` | 화면 본체 |
| `lib/biz-billing-system.ts` | `BillingPanel`, `INVOICE_CSV_COLUMNS`, `canonicalBillingTab`, `obicSyncSummary`, `pendingInvoiceOrders`, `resolveBillingPanel` 외 2 | useBillingOrders, 화면 본체 |
| `lib/biz-billing.ts` | `BILLING_SEGMENTS` | 화면 본체 |
| `lib/biz-controls.ts` | `detectControlExceptions` | 화면 본체 |
| `lib/biz-invoices.ts` | `INVOICE_LAYERS`, `InvoiceIssuance`, `InvoiceStatus`, `OrderInvoiceRow`, `buildOrderInvoices`, `groupInvoicesByMemberMonth` | biz/AddresseeInvoicePanel, biz/CorpNoticePanel, useBillingOrders 외 3 |
| `lib/biz-membership.ts` | `CorporateContract` | useEffectiveCorporateContracts |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | useBillingOrders |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useCorpNoticeDue, useInvoiceIssuance |
| `lib/corp-contract-fee.ts` | `contractFeeCharges` | biz/AddresseeInvoicePanel |
| `lib/corp-notice.ts` | `CORP_NOTICE_LABEL`, `corpNoticeTargets`, `dueCorpNotices` | biz/CorpNoticePanel, useCorpNoticeDue |
| `lib/corp-portal.ts` | `corpInvoiceKey`, `corpIssuesInvoice`, `employeeNosByMember` | biz/AddresseeInvoicePanel, useCorpNoticeDue, 화면 본체 |
| `lib/corporate-terms.ts` | `applyApprovedCorporateTerms` | useEffectiveCorporateContracts |
| `lib/corrected-invoice.ts` | `carryoverLinesOf` | 화면 본체 |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/csv-export.ts` | `exportToCsv` | biz/AddresseeInvoicePanel, 화면 본체 |
| `lib/effective-corporate-fees.ts` | `EffectiveCorporateFees`, `corporateFeesOf` | useEffectiveCorporateFees |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/effective-pricing.ts` | `effectivePricingRows` | 화면 본체 |
| `lib/journal-summary.ts` | `buildJournalSummary` | 화면 본체 |
| `lib/master-versions.ts` | `asOfDate` | useCorpNoticeDue, useMasterVersions |
| `lib/member-request.ts` | `receivedEnrollmentRows` | useEnrollmentRequests |
| `lib/mock-clock.ts` | `mockNow` | useBillingOrders, useCorpNoticeDue, useCouponPipeline 외 2 |
| `lib/mock-data-biz.ts` | `BIZ_BRANCHES`, `MemberRequest`, `buildBillingRateRows`, `buildClosingHistory`, `buildCorporateContracts`, `buildMemberRequests` 외 2 | useEffectiveCorporateContracts, useEnrollmentRequests, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS`, `CooSysOrder`, `ORDER_STATUS_LABEL`, `getNannyByUid` | biz/PendingInvoicesPanel, useBillingOrders, 화면 본체 |
| `lib/mock-data-rewards.ts` | `buildLegacyOffOrderRewardLines` | 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/tariff-control.ts` | `PS_TARIFF_REGISTRATIONS` | 화면 본체 |

</details>

### 포함 파일

<details><summary>20개</summary>

- `pages/biz/BillingSystem.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/useCorpNoticeDue.ts`
- `components/common/DataTable.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `hooks/useBillingOrders.ts`
- `components/biz/AddresseeInvoicePanel.tsx`
- `components/biz/CorpNoticePanel.tsx`
- `components/biz/PendingInvoicesPanel.tsx`
- `components/common/OrderNoLink.tsx`
- `components/common/MemberNoLink.tsx`
- `hooks/useMasterVersions.ts`
- `hooks/useEnrollmentRequests.ts`
- `hooks/url-search-state.ts`
- `hooks/useEffectiveCorporateContracts.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`
- `hooks/useEffectiveCorporateFees.ts`

</details>
