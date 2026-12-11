# 청구·입금·정산 (請求/入金/精算)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

업무 관리 앱(/biz)의 청구서·정정, 입금·미수금·독촉, 쿠폰 정산, 내니 보수(リワード)·지급, 마감·회계 연계를 다룹니다.

- 핵심 엔티티 **81개** · 기타 타입 96개 · 코드값(열거형) 66개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [OrderInvoiceRow](#orderinvoicerow) | 20 | 업무관리, 사용자 | INVOICE_CSV_COLUMNS(9), buildOrderInvoices() | — | `lib/biz-invoices.ts` |
| [VisitRecord](#visitrecord) | 3 | 사용자 | mockVisitRecords(5), buildVisitRecords() | — | `lib/biz-incentive.ts` |
| [CouponReceivable](#couponreceivable) | 7 | 업무관리 | buildCouponReceivables() | — | `lib/coupon-receivable.ts` |
| [OffSystemSale](#offsystemsale) | 12 | 업무관리 | buildCorporateFeeOffSystemSales(), buildMembershipFeeOffSystemSales() | — | `lib/off-system-sales.ts` |
| [AccountingFormRow](#accountingformrow) | 28 | 업무관리 | buildAccountingFormRows(), ACCOUNTING_FORM_CSV_COLUMNS | `accounting_export_lines` | `lib/biz-red-black.ts` |
| [CorporateContract](#corporatecontract) | 15 | 업무관리 | buildCorporateContracts() | — | `lib/biz-membership.ts` |
| [CorrectionDocument](#correctiondocument) | 19 | 업무관리 | buildCorrectionDocuments() | — | `lib/corrected-invoice.ts` |
| [CouponPipelineState](#couponpipelinestate) | 5 | 업무관리 | COUPON_PIPELINE_STATE_LABEL(7) | — | `lib/coupon-pipeline-sources.ts` |
| [DataCheckCategory](#datacheckcategory) | 4 | 업무관리 | buildDataCheckCategories() | — | `lib/mock-data-biz.ts` |
| [PaperArrivalRow](#paperarrivalrow) | 12 | 업무관리 | buildPaperArrivalRows() | — | `lib/coupon-pipeline.ts` |
| [PaymentNotificationPreferences](#paymentnotificationpreferences) | 4 | 업무관리 | DEFAULT_PAYMENT_NOTIFICATION_PREFERENCES(4) | — | `lib/payment-notification.ts` |
| [PayoutSummaryRow](#payoutsummaryrow) | 15 | 업무관리 | PAYOUT_SUMMARY_CSV_COLUMNS | — | `lib/payout-summary.ts` |
| [PeriodException](#periodexception) | 10 | 업무관리 | buildPeriodExceptions() | — | `lib/biz-period.ts` |
| [PriceOverride](#priceoverride) | 9 | 업무관리 | PRICE_OVERRIDES(3) | — | `lib/billing-rate.ts` |
| [ReceiptIssueRecord](#receiptissuerecord) | 10 | 사용자 | store | — | `store/receipt-issue-store.ts` |
| [VoucherCorrectionRow](#vouchercorrectionrow) | 8 | 업무관리 | buildVoucherCorrections() | — | `lib/electronic-voucher.ts` |
| [AddresseeInvoice](#addresseeinvoice) | 9 | — | buildAddresseeInvoices() | — | `lib/addressee-invoice.ts` |
| [AddresseeInvoiceCsvRow](#addresseeinvoicecsvrow) | 12 | — | ADDRESSEE_INVOICE_CSV_COLUMNS(12) | — | `lib/addressee-invoice.ts` |
| [ApprovedCoupon](#approvedcoupon) | 14 | — | store | — | `store/coupon-settlement-store.ts` |
| [BillingSegment](#billingsegment) | 4 | — | BILLING_SEGMENTS(15) | — | `lib/biz-billing.ts` |
| [BizMemberRef](#bizmemberref) | 2 | — | MEMBER_ROSTER | — | `lib/biz-membership.ts` |
| [BizPricingRow](#bizpricingrow) | 13 | — | buildBillingRateRows() | — | `lib/mock-data-biz.ts` |
| [CertificateRequest](#certificaterequest) | 3 | — | buildCertificateRequests() | — | `lib/mock-data-biz.ts` |
| [ClearedPaymentRecord](#clearedpaymentrecord) | 2 | — | store | — | `store/biz-receivables-store.ts` |
| [ClearingImportAuditRecord](#clearingimportauditrecord) | 3 | — | store | — | `store/biz-receivables-store.ts` |
| [ClosingAuditLogRow](#closingauditlogrow) | 6 | — | — | — | `lib/mock-data-biz.ts` |
| [ClosingExceptions](#closingexceptions) | 4 | — | buildClosingExceptions() | — | `lib/closing-exceptions.ts` |
| [ClosingHistoryRow](#closinghistoryrow) | 9 | — | — | — | `lib/mock-data-biz.ts` |
| [ClosingStep](#closingstep) | 2 | — | CLOSING_STEPS(5) | — | `lib/closing-progress.ts` |
| [CorporateChild](#corporatechild) | 6 | — | — | — | `lib/mock-data-biz.ts` |
| [CorrectionDocumentLine](#correctiondocumentline) | 13 | — | — | `invoice_lines` | `lib/corrected-invoice.ts` |
| [CouponConfirmation](#couponconfirmation) | 7 | — | store | — | `store/coupon-settlement-store.ts` |
| [CouponIssuerCodeCsvRow](#couponissuercodecsvrow) | 9 | — | COUPON_ISSUER_CODE_CSV_COLUMNS(9) | — | `lib/coupon-issuer-invoice.ts` |
| [CouponIssuerInvoice](#couponissuerinvoice) | 7 | — | buildCouponIssuerInvoices() | — | `lib/coupon-issuer-invoice.ts` |
| [CouponIssuerPayment](#couponissuerpayment) | 6 | — | store | — | `lib/coupon-issuer-payment.ts` |
| [CouponPaymentRecord](#couponpaymentrecord) | 7 | — | store | — | `store/biz-coupon-store.ts` |
| [CouponReceiptRecord](#couponreceiptrecord) | 5 | — | store | `coupon_receipts` | `lib/biz-coupon.ts` |
| [CouponType](#coupontype) | 7 | — | COUPON_TYPES(27) | `coupon_types` | `lib/biz-coupon.ts` |
| [DataCheckError](#datacheckerror) | 4 | — | — | — | `lib/mock-data-biz.ts` |
| [DataExtractRequest](#dataextractrequest) | 4 | — | buildDataExtractRequests() | — | `lib/mock-data-biz.ts` |
| [DifferenceRecord](#differencerecord) | 3 | — | store | — | `store/biz-receivables-store.ts` |
| [DunningExclusionLogEntry](#dunningexclusionlogentry) | 3 | — | store | — | `store/biz-receivables-store.ts` |
| [DunningRule](#dunningrule) | 5 | — | DUNNING_RULES(5) | — | `lib/biz-dunning.ts` |
| [ElectronicVoucherObservation](#electronicvoucherobservation) | 8 | — | store | — | `lib/electronic-voucher.ts` |
| [ExternalScopeRow](#externalscoperow) | 4 | — | EXTERNAL_SCOPE(5) | — | `lib/jsox-map.ts` |
| [FeeDefinition](#feedefinition) | 9 | — | FEE_DEFINITIONS(3) | `fee_definitions` | `lib/membership-fee.ts` |
| [HopepopexptOption](#hopepopexptoption) | 4 | — | HOPEPOPEXPT_OPTIONS(7) | — | `lib/hopepopexpt.ts` |
| [ImportedClearingRecord](#importedclearingrecord) | 8 | — | store | — | `store/biz-receivables-store.ts` |
| [IncomingPayment](#incomingpayment) | 9 | — | buildIncomingPayments() | — | `lib/mock-data-biz.ts` |
| [IntegrationPolicyRow](#integrationpolicyrow) | 3 | — | INTEGRATION_POLICIES(2) | — | `lib/jsox-map.ts` |
| [InvoiceAdjustment](#invoiceadjustment) | 4 | — | — | — | `lib/invoice-adjustment.ts` |
| [JournalMappingRow](#journalmappingrow) | 10 | — | JOURNAL_MAPPINGS(13) | — | `lib/journal-mapping.ts` |
| [JournalSummaryRow](#journalsummaryrow) | 15 | — | JOURNAL_SUMMARY_CSV_COLUMNS | — | `lib/journal-summary.ts` |
| [JsoxMapRow](#jsoxmaprow) | 5 | — | JSOX_MAP(9), JSOX_KIND_LABEL(3) | — | `lib/jsox-map.ts` |
| [KintoneApprovalExportRow](#kintoneapprovalexportrow) | 10 | — | buildKintoneApprovalExportRows(), KINTONE_APPROVAL_EXPORT_COLUMNS(10) | — | `lib/kintone-approval.ts` |
| [MasterTask](#mastertask) | 4 | — | buildMasterTasks() | — | `lib/mock-data-biz.ts` |
| [MemberRequest](#memberrequest) | 6 | — | buildMemberRequests() | — | `lib/mock-data-biz.ts` |
| [MemberStatusChange](#memberstatuschange) | 4 | — | store | — | `store/biz-receivables-store.ts` |
| [NegativeResolutionRecord](#negativeresolutionrecord) | 2 | — | store | — | `store/biz-period-store.ts` |
| [OffOrderRewardLine](#offorderrewardline) | 12 | — | buildLegacyOffOrderRewardLines() | — | `lib/off-order-reward-line.ts` |
| [OperationRecord](#operationrecord) | 2 | — | store | — | `store/biz-receivables-store.ts` |
| [PaymentErrorCase](#paymenterrorcase) | 5 | — | buildPaymentErrors() | — | `lib/mock-data-biz.ts` |
| [PaymentMethodChangeRequest](#paymentmethodchangerequest) | 9 | — | store | `payment_method_change_requests` | `lib/receivable-change-request.ts` |
| [PaymentMethodEntry](#paymentmethodentry) | 4 | — | buildPaymentMethods() | — | `lib/mock-data-biz.ts` |
| [PaymentMixBaseline](#paymentmixbaseline) | 5 | — | PAYMENT_MIX_BASELINE(5) | — | `lib/payment-mix.ts` |
| [PaymentNotification](#paymentnotification) | 6 | — | store | — | `lib/payment-notification.ts` |
| [PaymentStopRequest](#paymentstoprequest) | 12 | — | store | `payment_stop_requests` | `lib/payment-stop-request.ts` |
| [PaymentStopRow](#paymentstoprow) | 11 | — | buildPaymentStopRows(), PAYMENT_STOP_CSV_COLUMNS(11) | — | `lib/payment-stop-request.ts` |
| [PayoutJudgmentRow](#payoutjudgmentrow) | 7 | — | buildPayoutJudgments() | — | `lib/payout-summary.ts` |
| [PeriodOperationRecord](#periodoperationrecord) | 2 | — | store | — | `store/biz-period-store.ts` |
| [ReceiptRequest](#receiptrequest) | 4 | — | buildReceiptRequests() | — | `lib/mock-data-biz.ts` |
| [RedBlackPair](#redblackpair) | 5 | — | store | — | `lib/biz-red-black.ts` |
| [RefundRequest](#refundrequest) | 11 | — | store | — | `lib/receivable-change-request.ts` |
| [ReportCancellationRecord](#reportcancellationrecord) | 4 | — | store | — | `store/biz-period-store.ts` |
| [RewardKind](#rewardkind) | 10 | — | REWARD_KINDS(22) | `reward_kinds` | `lib/reward-master.ts` |
| [RewardLineAuditRecord](#rewardlineauditrecord) | 12 | — | store | — | `lib/reward-lines.ts` |
| [SeatOverageCharge](#seatoveragecharge) | 3 | — | — | — | `lib/biz-membership.ts` |
| [SegmentProgress](#segmentprogress) | 5 | — | buildSegmentProgress() | — | `lib/mock-data-biz.ts` |
| [SnapshotConfirmationRecord](#snapshotconfirmationrecord) | 2 | — | store | — | `store/biz-period-store.ts` |
| [UnpaidMember](#unpaidmember) | 5 | — | buildUnpaidMembers() | — | `lib/mock-data-biz.ts` |
| [VoneChangeRequestRow](#vonechangerequestrow) | 10 | — | buildVoneChangeRequestRows(), VONE_CHANGE_REQUEST_COLUMNS(10) | — | `lib/receivable-change-request.ts` |

## 핵심 엔티티 상세

### OrderInvoiceRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-invoices.ts` |
| 사용 화면(앱) | 업무관리, 사용자 — UI 파일 4개, 데이터 계층 참조 12개 |
| 목업 데이터 | `INVOICE_CSV_COLUMNS` (9건) @ `lib/biz-billing-system.ts`<br>`buildOrderInvoices()` @ `lib/biz-invoices.ts` |
| 피참조 | [AddresseeInvoice](#addresseeinvoice), [MemberMonthlyInvoice](#membermonthlyinvoice) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`facilityId` → [Facility](04-corporate.md#facility).facilityId |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `layer` | `InvoiceLayer = '個人' / '法人内個人' / '法人' / '施設'` | ● |
| `customer` | `string` | ● |
| `amount` | `number` | ● |
| `usedOn` | `string` | ● |
| `issuedAt` | `string` | ● |
| `due` | `string` | ● |
| `billingMonth` | `string` |  |
| `status` | `InvoiceStatus = 'estimated' / 'issued' / 'partial' / 'paid' / 'overdue'` | ● |
| `paidYen` | `number` |  |
| `balanceYen` | `number` |  |
| `adminTab` | `'invoice' \| 'invoice-corp'` | ● |
| `usageTime` | `string` |  |
| `memberShareYen` | `number` |  |
| `addressee` | `string` |  |
| `corpContractNo` | `string` |  |
| `facilityId` 🔗 [Facility](04-corporate.md#facility).facilityId | `string` |  |
| `facilityType` | `FacilityType = 'hotel' / 'nursery' / 'afterschool' / 'event-venue' / 'other'` |  |

### VisitRecord ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-incentive.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | 사용자 — UI 파일 4개, 데이터 계층 참조 13개 |
| 목업 데이터 | `mockVisitRecords` (5건) @ `lib/mock-data-ai-agent.ts`<br>`buildVisitRecords()` @ `lib/mock-data-biz.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| 피참조 | [CalendarAttentionInput](01-member.md#calendarattentioninput), [NannyDiscoveryCard](01-member.md#nannydiscoverycard) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id<br>`nannyId` → [AdminNanny](03-order.md#adminnanny).id |
| ID로 피참조 (추정) | [NannyLetter](01-member.md#nannyletter).visitId, [MediaRecord](07-communication.md#mediarecord).visitId — [관계 목록](12-relations.md#visitrecord-id) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id | `string` | ● |
| `nannyName` | `string` | ● |
| `date` | `Date` | ● |

### CouponReceivable

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-receivable.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 2개, 데이터 계층 참조 5개 |
| 목업 데이터 | `buildCouponReceivables()` @ `lib/coupon-receivable.ts` |
| 피참조 | [CouponIssuerInvoice](#couponissuerinvoice), [CouponReconcileResult](#couponreconcileresult) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `couponCode` | `string` | ● |
| `issuer` | `string` | ● |
| `couponTypeName` | `string` | ● |
| `faceValueYen` | `number` | ● |
| `memberNo` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `useDay` | `string` | ● |

### OffSystemSale

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/off-system-sales.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 2개, 데이터 계층 참조 6개 |
| 목업 데이터 | `buildCorporateFeeOffSystemSales()` @ `lib/corp-contract-fee.ts`<br>`buildMembershipFeeOffSystemSales()` @ `lib/membership-fee.ts` |
| 상태 저장소 | `useOffSystemSalesStore` (localStorage: `biz-off-system-sales`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [JournalSummaryInput](#journalsummaryinput) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `kind` | `OffSystemSaleKind = 'enrollment-fee' / 'annual-fee' / 'monthly-fee' / 'trial-fee' / 'visitor-fee' / 'corporate-contract-fee' / 'home-care-subsidy' / 'charter-excluded'` | ● |
| `counterparty` | `string` | ● |
| `receivedOn` | `string` | ● |
| `recognitionMonth` | `string` | ● |
| `amountYen` | `number` | ● |
| `company` | `AccountingCompany = 'family-care' / 'professional'` | ● |
| `note` | `string` | ● |
| `memberNo` | `string` |  |
| `paidBy` | `'transfer' \| 'welbox'` |  |
| `createdAt` | `string` | ● |
| `createdBy` | `string` | ● |

### AccountingFormRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildAccountingFormRows()` @ `lib/biz-red-black.ts`<br>`ACCOUNTING_FORM_CSV_COLUMNS` @ `lib/biz-red-black.ts` |
| 차기 DB 후보 (추정) | `accounting_export_lines` — 일치 컬럼: slip_no, slip_line_no, original_recognition_ym, mapping_method<br>`invoice_lines` — 일치 컬럼: service_ym, correction_class, correction_reason_code |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id |

| 필드 | 타입 | 필수 | DB 논리명 (`accounting_export_lines`) |
|---|---|:-:|---|
| `destination` | `AccountingDestination = 'tkc' / 'v-one'` | ● |  |
| `destinationLabel` | `'TKC' \| 'V-one'` | ● |  |
| `company` | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `companyLabel` | `string` | ● |  |
| `transaction` | `AccountingFormTransaction = 'sales-correction' / 'system-external-sale'` | ● |  |
| `transactionLabel` | `'売上訂正' \| 'システム外売上'` | ● |  |
| `slipNo` | `string` | ● | 伝票番号 [仮置き] |
| `branchNo` | `AccountingBranchNo = '0' / '1' / '2'` | ● |  |
| `slipLineNo` | `number` |  | 伝票行番号 [仮置き] |
| `referenceId` | `string` | ● |  |
| `targetMonth` | `string` | ● |  |
| `serviceYm` | `string` |  |  |
| `category` | `string` | ● |  |
| `amountYen` | `number` | ● |  |
| `originalLineNo` | `number` |  |  |
| `originalRecognitionYm` | `string` |  | 元計上年月 [仮置き] |
| `correctionDocumentNo` | `string` |  |  |
| `originalDocumentNo` | `string` |  |  |
| `correctionClass` | `CorrectionClass = 'error_correction' / 'consideration_return'` |  |  |
| `correctionReasonCode` | `string` |  |  |
| `mappingCode` | `string` |  |  |
| `account` | `string` |  |  |
| `subAccount` | `string` |  |  |
| `taxKbn` | `TaxKbn` |  |  |
| `mappingMethod` | `'auto' \| 'inherited'` |  | 科目付与方法 |
| `inheritsFrom` | `string` |  |  |
| `description` | `string` | ● |  |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id | `string` | ● |  |

### CorporateContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 7개 |
| 목업 데이터 | `buildCorporateContracts()` @ `lib/mock-data-biz.ts` |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 피참조 | [ResolveCorporateInput](04-corporate.md#resolvecorporateinput), [CorporateFeeSources](06-master.md#corporatefeesources), [CalcMastersState](06-master.md#calcmastersstate) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `name` | `string` | ● |
| `limitAge` | `number` | ● |
| `siblingExemption` | `boolean` | ● |
| `ageEvaluationBasis` | `AgeEvaluationBasis = 'use-date' / 'birth-month' / 'fiscal-year-end'` | ● |
| `corporateShare` | `number` | ● |
| `approvalRequired` | `boolean` | ● |
| `seatLimit` | `number` | ● |
| `seatUsed` | `number` | ● |
| `contractServiceId` | `string` |  |
| `issueInvoice` | `boolean` |  |
| `closingDay` | `number` |  |
| `addressee` | `string` |  |
| `contact` | `string` |  |
| `seatOverageFeeYen` | `number` |  |

### CorrectionDocument

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCorrectionDocuments()` @ `lib/corrected-invoice.ts` |
| 참조 엔티티 | [CorrectionDocumentLine](#correctiondocumentline) |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `form` | `'note' \| 'next-invoice'` | ● |
| `documentNo` | `string` |  |
| `carriedOn` | `{ month: string; invoiceNo: string; issued: boolean }` |  |
| `kind` | `CorrectionDocumentKind = 'credit_note' / 'debit_note'` | ● |
| `kindLabel` | `string` | ● |
| `originalInvoiceNo` | `string` | ● |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id | `string` | ● |
| `issuedOn` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `targetMonth` | `string` | ● |
| `company` | `AccountingCompany = 'family-care' / 'professional'` | ● |
| `lines` | `CorrectionDocumentLine[]` | ● |
| `originalYen` | `number` | ● |
| `redYen` | `number` | ● |
| `blackYen` | `number` | ● |
| `netYen` | `number` | ● |
| `causeLabel` | `string` | ● |
| `correctionClassLabel` | `string` | ● |
| `reason` | `string` | ● |

### CouponPipelineState ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-pipeline-sources.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `COUPON_PIPELINE_STATE_LABEL` (7건) @ `lib/coupon-pipeline.ts` |
| 참조 엔티티 | [OrderOverlay](03-order.md#orderoverlay), [CooSysOrder](03-order.md#coosysorder), [CouponConfirmation](#couponconfirmation), [ElectronicVoucherObservation](#electronicvoucherobservation) |
| 피참조 | [CouponPipelineRow](#couponpipelinerow) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `overlays` | `Readonly<Record<string, OrderOverlay \| undefined>>` | ● |
| `memberOrders` | `Readonly<Record<string, CooSysOrder>>` | ● |
| `confirmations` | `Readonly<Record<string, CouponConfirmation>>` | ● |
| `voucherObservations` | `Readonly<Record<string, ElectronicVoucherObservation>>` | ● |
| `now` | `Date` | ● |

### DataCheckCategory

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildDataCheckCategories()` @ `lib/mock-data-biz.ts` |
| 참조 엔티티 | [DataCheckError](#datacheckerror) |
| 피참조 | [PeriodExceptionInput](#periodexceptioninput) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `categoryCode` | `string` | ● |
| `categoryName` | `string` | ● |
| `priority` | `number` | ● |
| `errors` | `DataCheckError[]` | ● |

### PaperArrivalRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPaperArrivalRows()` @ `lib/coupon-pipeline.ts` |
| 참조 엔티티 | [CouponReceiptRecord](#couponreceiptrecord) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `key` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `clientName` | `string` | ● |
| `useDay` | `string` | ● |
| `name` | `string` | ● |
| `origin` | `'planned' \| 'adhoc'` | ● |
| `expected` | `number` | ● |
| `photoCount` | `number` | ● |
| `photoReason` | `string` |  |
| `arrival` | `CouponReceiptRecord` |  |
| `state` | `PaperArrivalState = 'not-arrived' / 'arrived' / 'discrepancy'` | ● |

### PaymentNotificationPreferences

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-notification.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `DEFAULT_PAYMENT_NOTIFICATION_PREFERENCES` (4건) @ `lib/payment-notification.ts` |
| 상태 저장소 | `usePaymentNotificationStore` (localStorage: `biz-payment-notifications`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `recipientName` | `string` | ● |
| `email` | `string` | ● |
| `portalEnabled` | `boolean` | ● |
| `emailEnabled` | `boolean` | ● |

### PayoutSummaryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payout-summary.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `PAYOUT_SUMMARY_CSV_COLUMNS` @ `lib/payout-summary.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `yearMonth` | `string` | ● |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | `string` | ● |
| `nannyName` | `string` | ● |
| `company` | `AccountingCompany = 'family-care' / 'professional'` | ● |
| `companyLabel` | `string` | ● |
| `employeeType` | `EmployeeType` | ● |
| `employeeTypeLabel` | `string` | ● |
| `employment` | `PayoutEmployment = 'contractor' / 'direct'` | ● |
| `employmentLabel` | `string` | ● |
| `route` | `PayoutRoute = 'accounting' / 'human-resources'` | ● |
| `routeLabel` | `string` | ● |
| `serviceYen` | `number` | ● |
| `transportYen` | `number` | ● |
| `amountYen` | `number` | ● |
| `orderCount` | `number` | ● |

### PeriodException

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-period.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildPeriodExceptions()` @ `lib/biz-period.ts` |
| 피참조 | [ClosingExceptions](#closingexceptions) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `kind` | `PeriodExceptionKind` | ● |
| `targetLabel` | `string` | ● |
| `memberNo` | `string` |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` |  |
| `detail` | `string` | ● |
| `owner` | `string` | ● |
| `ageDays` | `number` | ● |
| `blocking` | `boolean` | ● |
| `affectsMoney` | `boolean` | ● |

### PriceOverride

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/billing-rate.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 8개 |
| 목업 데이터 | `PRICE_OVERRIDES` (3건) @ `lib/billing-rate.ts` |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 참조 엔티티 | [PriceBookRates](06-master.md#pricebookrates) |
| 피참조 | [ResolveBillingRateParams](#resolvebillingrateparams), [ApprovalRequest](09-system.md#approvalrequest), [CalcMasters](06-master.md#calcmasters), [CorporateRegistration](04-corporate.md#corporateregistration), [CalcMastersState](06-master.md#calcmastersstate), [BillingBaseParams](03-order.md#billingbaseparams) |
| ID 참조 (추정) | `priceBookId` → [PriceBook](06-master.md#pricebook).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `priceBookId` 🔗 [PriceBook](06-master.md#pricebook).id | `PriceBookId` |  |
| `branchName` | `string` |  |
| `corpContractNo` | `string` |  |
| `detailCode` | `string` |  |
| `rates` | `Partial<PriceBookRates>` |  |
| `factor` | `number` |  |
| `validFrom` | `string` | ● |
| `validTo` | `string` |  |

### ReceiptIssueRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/receipt-issue-store.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useReceiptIssueStore` (localStorage: `biz-receipt-issues`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `kind` | `'sibling' \| 'fee'` | ● |
| `memberNo` | `string` | ● |
| `month` | `string` |  |
| `saleId` | `string` |  |
| `title` | `string` | ● |
| `parts` | `{ childName: string; amountYen: number }[]` |  |
| `amountYen` | `number` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |

### VoucherCorrectionRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildVoucherCorrections()` @ `lib/electronic-voucher.ts` |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `voucherNumbers` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `useDay` | `string` | ● |
| `couponTypeName` | `string` | ● |
| `electronicCount` | `number` | ● |
| `psConfirmedCount` | `number` | ● |
| `reason` | `string` | ● |

### AddresseeInvoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/addressee-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildAddresseeInvoices()` @ `lib/addressee-invoice.ts` |
| 참조 엔티티 | [OrderInvoiceRow](#orderinvoicerow), [SeatOverageCharge](#seatoveragecharge), [ContractFeeCharge](04-corporate.md#contractfeecharge) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceNo` | `string` | ● |
| `addressee` | `string` | ● |
| `layer` | `AddresseeLayer` | ● |
| `corpContractNo` | `string` |  |
| `month` | `string` | ● |
| `rows` | `OrderInvoiceRow[]` | ● |
| `seatOverage` | `SeatOverageCharge` |  |
| `contractFee` | `ContractFeeCharge` |  |
| `totalYen` | `number` | ● |

### AddresseeInvoiceCsvRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/addressee-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ADDRESSEE_INVOICE_CSV_COLUMNS` (12건) @ `lib/addressee-invoice.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceNo` | `string` | ● |
| `addressee` | `string` | ● |
| `layer` | `AddresseeLayer` | ● |
| `month` | `string` | ● |
| `orderInvoiceId` | `string` | ● |
| `odrno` | `string` | ● |
| `issuedAt` | `string` | ● |
| `memberNo` | `string` | ● |
| `employeeNo` | `string` | ● |
| `usageTime` | `string` | ● |
| `memberShareYen` | `number \| ''` | ● |
| `amount` | `number` | ● |

### ApprovedCoupon

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/coupon-settlement-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useCouponSettlementStore` (sessionStorage: `coupon-application-settlement`) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `useDay` | `string` | ● |
| `issuer` | `string` | ● |
| `typeName` | `string` | ● |
| `faceValue` | `number` | ● |
| `expires` | `string` | ● |
| `source` | `string` | ● |
| `approvedBy` | `string` | ● |
| `approvedAt` | `string` | ● |
| `settled` | `{ reference: string; at: string }` |  |
| `revokedAt` | `string` |  |
| `previousApprovals` | `{ source: string; approvedBy: string; approvedAt: string; revokedAt?: string }[]` |  |

### BillingSegment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-billing.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `BILLING_SEGMENTS` (15건) @ `lib/biz-billing.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `name` | `string` | ● |
| `personal` | `IssueMethod = 'system' / 'system-edited' / 'manual' / 'none' / 'suspended' / 'transferred'` | ● |
| `corporate` | `IssueMethod = 'system' / 'system-edited' / 'manual' / 'none' / 'suspended' / 'transferred'` | ● |
| `note` | `string` |  |

### BizMemberRef

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `MEMBER_ROSTER` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |

### BizPricingRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildBillingRateRows()` @ `lib/mock-data-biz.ts` |
| ID 참조 (추정) | `copno` → [CorpContract](03-order.md#corpcontract).copno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `brancd` | `string` | ● |
| `branchName` | `string` | ● |
| `srvkbn` | `string` | ● |
| `odrcl` | `string` | ● |
| `copno` 🔗 [CorpContract](03-order.md#corpcontract).copno | `string` |  |
| `requnikin` | `number` | ● |
| `requniextkin` | `number` | ● |
| `baspaytm` | `number` | ● |
| `requnit` | `BillingUnitCode = '1' / '2' / '3' / '4'` | ● |
| `reqround` | `BillingRoundCode = '1' / '2'` | ● |
| `nightDiff` | `number` | ● |
| `lateNightDiff` | `number` | ● |
| `earlyMorningDiff` | `number` | ● |

### CertificateRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildCertificateRequests()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `certificateName` | `string` | ● |
| `receivedOn` | `string` | ● |
| `done` | `boolean` | ● |

### ClearedPaymentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClearedLookup](#clearedlookup), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `mode` | `ClearMode = 'auto' / 'manual'` | ● |
| `invoiceYen` | `number` |  |

### ClearingImportAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id | `string` | ● |
| `sourceRows` | `number` | ● |
| `invoiceCount` | `number` | ● |

### ClosingAuditLogRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `at` | `string` | ● |
| `user` | `string` | ● |
| `field` | `string` | ● |
| `from` | `string` | ● |
| `to` | `string` | ● |
| `approved` | `boolean` | ● |

### ClosingExceptions

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/closing-exceptions.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildClosingExceptions()` @ `lib/closing-exceptions.ts` |
| 참조 엔티티 | [ClosingState](#closingstate), [PeriodException](#periodexception), [PaymentMethodGap](#paymentmethodgap) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `state` | `ClosingState` | ● |
| `exceptions` | `PeriodException[]` | ● |
| `paymentMethodGaps` | `PaymentMethodGap[]` | ● |
| `blockingCount` | `number` | ● |

### ClosingHistoryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `month` | `string` | ● |
| `closedAt` | `string` | ● |
| `status` | `'実行待ち' \| '完了'` | ● |
| `j05Done` | `boolean` | ● |
| `j06Done` | `boolean` | ● |
| `obicSent` | `boolean` | ● |
| `totalAmount` | `string` | ● |
| `errors` | `number` | ● |

### ClosingStep

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/closing-progress.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CLOSING_STEPS` (5건) @ `lib/closing-progress.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `key` | `string` | ● |
| `label` | `string` | ● |

### CorporateChild

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `memberName` | `string` | ● |
| `childName` | `string` | ● |
| `childAge` | `number` | ● |
| `hasYoungerSibling` | `boolean` | ● |
| `birthMonth` | `number` | ● |

### CorrectionDocumentLine

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 차기 DB 후보 (추정) | `invoice_lines` — 일치 컬럼: line_id, line_no, service_ym |
| 피참조 | [CorrectionDocument](#correctiondocument) |

| 필드 | 타입 | 필수 | DB 논리명 (`invoice_lines`) |
|---|---|:-:|---|
| `pairId` | `string` | ● |  |
| `lineId` | `string` | ● | 請求明細ID |
| `lineNo` | `number` |  | 行番号 [仮置き] |
| `rootLineNo` | `number` |  |  |
| `reversesDocumentNo` | `string` |  |  |
| `lineLabel` | `string` |  |  |
| `serviceYm` | `string` | ● | 利用年月 [仮置き] |
| `rebookServiceYm` | `string` |  |  |
| `slipLineNoRed` | `number` |  |  |
| `slipLineNoBlack` | `number` |  |  |
| `originalYen` | `number` | ● |  |
| `redYen` | `number` |  |  |
| `blackYen` | `number` |  |  |

### CouponConfirmation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/coupon-settlement-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCouponSettlementStore` (sessionStorage: `coupon-application-settlement`) |
| 참조 엔티티 | [CouponChildUsage](03-order.md#couponchildusage) |
| 피참조 | [CouponPipelineState](#couponpipelinestate) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `typeName` | `string` | ● |
| `confirmedCount` | `number` | ● |
| `childUsages` | `CouponChildUsage[]` | ● |
| `source` | `string` | ● |
| `confirmedBy` | `string` | ● |
| `confirmedAt` | `string` | ● |

### CouponIssuerCodeCsvRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `COUPON_ISSUER_CODE_CSV_COLUMNS` (9건) @ `lib/coupon-issuer-invoice.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceNo` | `string` | ● |
| `issuer` | `string` | ● |
| `month` | `string` | ● |
| `couponCode` | `string` | ● |
| `couponTypeName` | `string` | ● |
| `faceValueYen` | `number` | ● |
| `memberNo` | `string` | ● |
| `odrno` | `string` | ● |
| `useDay` | `string` | ● |

### CouponIssuerInvoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCouponIssuerInvoices()` @ `lib/coupon-issuer-invoice.ts` |
| 참조 엔티티 | [CouponIssuerInvoiceLine](#couponissuerinvoiceline), [CouponReceivable](#couponreceivable) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceNo` | `string` | ● |
| `issuer` | `string` | ● |
| `month` | `string` | ● |
| `lines` | `CouponIssuerInvoiceLine[]` | ● |
| `codes` | `CouponReceivable[]` | ● |
| `totalYen` | `number` | ● |
| `count` | `number` | ● |

### CouponIssuerPayment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-payment.ts` (상속/결합: `IssuerPaymentInput`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCouponIssuerPaymentStore` (localStorage: `biz-coupon-issuer-payments`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `status` | `IssuerPaymentStatus = 'open' / 'cleared'` | ● |
| `clearedCodes` | `string[]` | ● |
| `diffYen` | `number` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |

### CouponPaymentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-coupon-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `issuer` | `string` | ● |
| `amountYen` | `number` | ● |
| `clearedCodes` | `string[]` | ● |
| `unknownCodes` | `string[]` | ● |
| `diffYen` | `number` | ● |
| `recordedBy` | `string` | ● |
| `at` | `string` | ● |

### CouponReceiptRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-coupon.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |
| 차기 DB 후보 (추정) | `coupon_receipts` — 일치 컬럼: received_count, arrived_on, posted_on |
| 피참조 | [PaperArrivalRow](#paperarrivalrow) |

| 필드 | 타입 | 필수 | DB 논리명 (`coupon_receipts`) |
|---|---|:-:|---|
| `receivedCount` | `number` | ● | 受領枚数 |
| `recordedBy` | `string` | ● |  |
| `at` | `string` | ● |  |
| `arrivedOn` | `string` |  | 到着日 |
| `postedOn` | `string` |  | 投函日 |

### CouponType

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-coupon.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `COUPON_TYPES` (27건) @ `lib/biz-coupon.ts` |
| 차기 DB 후보 (추정) | `coupon_types` — 일치 컬럼: name, medium, face_value |

| 필드 | 타입 | 필수 | DB 논리명 (`coupon_types`) |
|---|---|:-:|---|
| `name` | `string` | ● | 券種名 |
| `cpntypeCode` | `string` |  |  |
| `medium` | `CouponMedium = 'paper' / 'electronic' / 'both'` | ● | 媒体区分 |
| `submissionRequired` | `boolean` | ● |  |
| `faceValue` | `number` | ● | 額面金額 |
| `issuer` | `string` | ● |  |
| `note` | `string` |  |  |

### DataCheckError

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [DataCheckCategory](#datacheckcategory) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `errorCode` | `string` | ● |
| `tableName` | `string` | ● |
| `message` | `string` | ● |
| `countByBranch` | `Record<string, number>` | ● |

### DataExtractRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildDataExtractRequests()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `requestedBy` | `string` | ● |
| `purpose` | `string` | ● |
| `tool` | `'DataSpider' \| 'SQL直接抽出'` | ● |
| `frequency` | `string` | ● |

### DifferenceRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceYen` | `number` | ● |
| `paidYen` | `number` | ● |
| `balanceYen` | `number` | ● |

### DunningExclusionLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `kind` | `'exclude' \| 'undo'` | ● |
| `reason` | `string` |  |

### DunningRule

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-dunning.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `DUNNING_RULES` (5건) @ `lib/biz-dunning.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `name` | `string` | ● |
| `overdueDays` | `number` | ● |
| `action` | `DunningActionKind = 'reminder-mail' / 'phone-list' / 'suspend' / 'keep-active'` | ● |
| `note` | `string` | ● |

### ElectronicVoucherObservation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |
| 피참조 | [CouponPipelineState](#couponpipelinestate) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `externalRecordId` | `string` | ● |
| `pipelineKey` | `string` | ● |
| `matchedBy` | `'voucher-number' \| 'member-day-face'` | ● |
| `faceValueYen` | `number` | ● |
| `expectedFaceValueYen` | `number` | ● |
| `externalStatus` | `ElectronicVoucherExternalStatus = '提出済' / '電子側確認済' / '差戻し' / '修正済'` | ● |
| `importedAt` | `string` | ● |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id | `string` | ● |

### ExternalScopeRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EXTERNAL_SCOPE` (5건) @ `lib/jsox-map.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `area` | `string` | ● |
| `handling` | `string` | ● |
| `status` | `'対象外（外部管理）' \| '要確認' \| '取込予定'` | ● |
| `note` | `string` | ● |

### FeeDefinition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/membership-fee.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `FEE_DEFINITIONS` (3건) @ `lib/membership-fee.ts` |
| 차기 DB 후보 (추정) | `fee_definitions` — 일치 컬럼: valid_from, valid_to |

| 필드 | 타입 | 필수 | DB 논리명 (`fee_definitions`) |
|---|---|:-:|---|
| `code` | `string` | ● |  |
| `label` | `string` | ● |  |
| `cycle` | `FeeCycle = 'once' / 'yearly' / 'monthly'` | ● |  |
| `amountYen` | `number` | ● |  |
| `appliesTo` | `'membership' \| 'contract-service'` | ● |  |
| `tier` | `ServiceTier` |  |  |
| `validFrom` | `string` | ● | 有効開始日 |
| `validTo` | `string` |  | 有効終了日 |
| `source` | `'dummy'` | ● |  |

### HopepopexptOption

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/hopepopexpt.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `HOPEPOPEXPT_OPTIONS` (7건) @ `lib/hopepopexpt.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `HopepopexptCode = '0' / '1' / '2' / '3' / '4' / '5' / '6'` | ● |
| `key` | `NominateType = 'NewOK' / 'HistoryNG_CXL' / 'HistoryNG_Return' / 'NameOnlyNG_CXL' / 'NameNG_Return' / 'NameNG_NEW' / 'NEWOnly'` | ● |
| `label` | `string` | ● |
| `description` | `string` | ● |

### ImportedClearingRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [DocumentLogReceivables](07-communication.md#documentlogreceivables) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `invoiceId` | `string` | ● |
| `memberNo` | `string` | ● |
| `invoiceYen` | `number` | ● |
| `paidYen` | `number` | ● |
| `balanceYen` | `number` | ● |
| `externalIds` | `string[]` | ● |
| `branchNames` | `string[]` | ● |
| `jobIds` | `string[]` | ● |

### IncomingPayment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `buildIncomingPayments()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `invoiceName` | `string` | ● |
| `remitterName` | `string` | ● |
| `invoiceAmount` | `number` | ● |
| `paidAmount` | `number` | ● |
| `channel` | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |
| `receivedOn` | `string` | ● |
| `corpContractNo` | `string` |  |
| `contractFeeLedgerYen` | `number` |  |

### IntegrationPolicyRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `INTEGRATION_POLICIES` (2건) @ `lib/jsox-map.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `title` | `string` | ● |
| `policy` | `string` | ● |
| `source` | `string` | ● |

### InvoiceAdjustment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/invoice-adjustment.ts` (상속/결합: `Omit<InvoiceAdjustmentInput, 'amountYen'>`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 피참조 | [CooSysOrder](03-order.md#coosysorder), [OrderOverlay](03-order.md#orderoverlay) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `amountYen` | `number` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |

### JournalMappingRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/journal-mapping.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `JOURNAL_MAPPINGS` (13건) @ `lib/journal-mapping.ts` |
| 피참조 | [AccountingFormInput](#accountingforminput), [JournalSummaryInput](#journalsummaryinput) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `side` | `'sales' \| 'payable'` | ● |
| `category` | `SalesCategory \| PayableCategory` | ● |
| `payer` | `Payer = 'member' / 'corporate' / 'municipality' / 'facility' / 'coupon-issuer'` |  |
| `taxKbn` | `TaxKbn` | ● |
| `account` | `string` | ● |
| `subAccount` | `string` |  |
| `effectiveFrom` | `string` | ● |
| `provisional` | `true` | ● |
| `source` | `string` | ● |

### JournalSummaryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/journal-summary.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `JOURNAL_SUMMARY_CSV_COLUMNS` @ `lib/journal-summary.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `side` | `'sales' \| 'payable'` | ● |
| `sideLabel` | `'売上' \| '支払'` | ● |
| `company` | `AccountingCompany = 'family-care' / 'professional'` | ● |
| `companyLabel` | `string` | ● |
| `integrate` | `boolean` | ● |
| `integrationLabel` | `'連携する' \| '連携しない'` | ● |
| `account` | `string` | ● |
| `subAccount` | `string` |  |
| `payer` | `Payer = 'member' / 'corporate' / 'municipality' / 'facility' / 'coupon-issuer'` |  |
| `payerLabel` | `string` | ● |
| `taxKbn` | `TaxKbn` | ● |
| `yen` | `number` | ● |
| `lineCount` | `number` | ● |
| `provisional` | `boolean` | ● |

### JsoxMapRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `JSOX_MAP` (9건) @ `lib/jsox-map.ts`<br>`JSOX_KIND_LABEL` (3건) @ `lib/jsox-map.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `objective` | `JsoxObjective` | ● |
| `meaning` | `string` | ● |
| `kind` | `'preventive' \| 'detective' \| 'evidence'` | ● |
| `screen` | `{ label: string; path: string }` | ● |
| `basis` | `string` | ● |

### KintoneApprovalExportRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/kintone-approval.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildKintoneApprovalExportRows()` @ `lib/kintone-approval.ts`<br>`KINTONE_APPROVAL_EXPORT_COLUMNS` (10건) @ `lib/kintone-approval.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `applicationId` | `string` | ● |
| `externalRef` | `string` | ● |
| `kind` | `string` | ● |
| `target` | `string` | ● |
| `field` | `string` | ● |
| `from` | `string` | ● |
| `to` | `string` | ● |
| `reason` | `string` | ● |
| `requestedBy` | `string` | ● |
| `requestedAt` | `string` | ● |

### MasterTask

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildMasterTasks()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `name` | `string` | ● |
| `system` | `string` | ● |
| `timing` | `string` | ● |
| `note` | `string` |  |

### MemberRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `StatusTransitionInput`, `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildMemberRequests()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `requestType` | `string` | ● |
| `changeType` | `string` | ● |
| `receivedOn` | `string` | ● |
| `enrollment` | `{ nameKana: string; phone: string; corpContractNo: string; employeeNo: string }` |  |
| `channel` | `RequestChannel` |  |
| `requesterName` | `string` |  |

### MemberStatusChange

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `from` | `string` | ● |
| `to` | `string` | ● |
| `reason` | `string` |  |

### NegativeResolutionRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `how` | `'refund' \| 'offset'` | ● |
| `refundId` | `string` |  |

### OffOrderRewardLine

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/off-order-reward-line.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 6개 |
| 목업 데이터 | `buildLegacyOffOrderRewardLines()` @ `lib/mock-data-rewards.ts` |
| 상태 저장소 | `useRewardLinesStore` (localStorage: `biz-reward-lines`) |
| 참조 엔티티 | [RewardEvidence](#rewardevidence) |
| 피참조 | [ControlInput](09-system.md#controlinput), [PaySlipSource](02-nanny.md#payslipsource), [PayoutSummaryInput](#payoutsummaryinput), [RewardLineAuditRecord](#rewardlineauditrecord) |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode<br>`rewardCode` → [RewardKind](#rewardkind).rewardCode |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `yearMonth` | `string` | ● |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | `string` | ● |
| `nannyName` | `string` | ● |
| `rewardCode` 🔗 [RewardKind](#rewardkind).rewardCode | `string \| null` | ● |
| `memberNo` | `string \| null` | ● |
| `memberName` | `string` |  |
| `quantity` | `number` | ● |
| `amountYen` | `number` | ● |
| `evidence` | `RewardEvidence` |  |
| `status` | `'draft' \| 'registered'` | ● |
| `note` | `string` |  |

### OperationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClearedLookup](#clearedlookup), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `at` | `string` | ● |
| `by` | `string` | ● |

### PaymentErrorCase

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildPaymentErrors()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `amount` | `number` | ● |
| `reason` | `string` | ● |
| `channel` | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |
| `retriesThisMonth` | `number` | ● |
| `switchGuided` | `boolean` | ● |

### PaymentMethodChangeRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 차기 DB 후보 (추정) | `payment_method_change_requests` — 일치 컬럼: reason, requested_at, requested_by, status |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClosingExceptionsInput](#closingexceptionsinput) |

| 필드 | 타입 | 필수 | DB 논리명 (`payment_method_change_requests`) |
|---|---|:-:|---|
| `id` | `string` | ● |  |
| `memberNo` | `string` | ● |  |
| `memberName` | `string` | ● |  |
| `from` | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `to` | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `reason` | `string` | ● | 申請理由 |
| `requestedAt` | `string` | ● | 依頼日時 |
| `requestedBy` | `string` | ● | 申請者 |
| `status` | `ReceivableRequestStatus = 'requested' / 'sent-to-vone' / 'completed'` | ● | 状態 |

### PaymentMethodEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `buildPaymentMethods()` @ `lib/mock-data-biz.ts` |
| 피참조 | [EffectivePaymentMethodEntry](#effectivepaymentmethodentry) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `kind` | `PaymentMethodKind` | ● |
| `state` | `'有効' \| '登録手続き中' \| 'エラー' \| '有効期限切れ' \| '切替手続き中' \| '未登録'` | ● |
| `reflectedAt` | `string` |  |
| `note` | `string` |  |

### PaymentMixBaseline

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-mix.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `PAYMENT_MIX_BASELINE` (5건) @ `lib/payment-mix.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `directDebitPercent` | `number` | ● |
| `creditPercent` | `number` | ● |
| `otherPercent` | `number` | ● |
| `creditMemberCount` | `number` | ● |
| `provisional` | `true` | ● |

### PaymentNotification

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-notification.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `usePaymentNotificationStore` (localStorage: `biz-payment-notifications`) |
| 참조 엔티티 | [PaymentNotificationDelivery](#paymentnotificationdelivery) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id | `string` | ● |
| `kind` | `IntegrationKind` | ● |
| `importedCount` | `number` | ● |
| `sentAt` | `string` | ● |
| `deliveries` | `PaymentNotificationDelivery[]` | ● |

### PaymentStopRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 차기 DB 후보 (추정) | `payment_stop_requests` — 일치 컬럼: reason, requested_at, requested_by, status |

| 필드 | 타입 | 필수 | DB 논리명 (`payment_stop_requests`) |
|---|---|:-:|---|
| `id` | `string` | ● |  |
| `kind` | `PaymentStopKind = 'stop' / 're-debit'` | ● |  |
| `channel` | `PaymentStopChannel = 'direct-debit' / 'credit'` | ● |  |
| `memberNo` | `string` | ● |  |
| `memberName` | `string` | ● |  |
| `targetMonth` | `string` | ● |  |
| `amountYen` | `number` | ● |  |
| `reason` | `string` | ● | 停止理由 |
| `sourceReference` | `string` | ● |  |
| `requestedAt` | `string` | ● | 依頼日時 |
| `requestedBy` | `string` | ● | 依頼者 |
| `status` | `PaymentStopStatus = 'requested' / 'sent' / 'completed'` | ● | 状態 |

### PaymentStopRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPaymentStopRows()` @ `lib/payment-stop-request.ts`<br>`PAYMENT_STOP_CSV_COLUMNS` (11건) @ `lib/payment-stop-request.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `requestId` | `string` | ● |
| `destination` | `string` | ● |
| `kind` | `string` | ● |
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `targetMonth` | `string` | ● |
| `amountYen` | `number` | ● |
| `reason` | `string` | ● |
| `reference` | `string` | ● |
| `requestedAt` | `string` | ● |
| `status` | `string` | ● |

### PayoutJudgmentRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payout-summary.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPayoutJudgments()` @ `lib/payout-summary.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `kind` | `PayoutJudgmentKind = 'missing-hourly-wage' / 'direct-transport'` | ● |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | `string` | ● |
| `nannyName` | `string` | ● |
| `companyLabel` | `string` | ● |
| `detail` | `string` | ● |
| `amountYen` | `number` | ● |

### PeriodOperationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `at` | `string` | ● |
| `by` | `string` | ● |

### ReceiptRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildReceiptRequests()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `amount` | `number` | ● |
| `cleared` | `boolean` | ● |
| `delivery` | `ReceiptDelivery = 'mypage' / 'mail-post' / 'email' / 'custom-payee'` | ● |
| `note` | `string` |  |

### RedBlackPair

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-red-black.ts` (상속/결합: `RedBlackInput`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useBizRedBlackStore` (localStorage: `biz-red-black`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [RedBlackLedger](#redblackledger), [AccountingFormInput](#accountingforminput), [LegacyPair](#legacypair) |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `redYen` | `number` |  |
| `blackYen` | `number` |  |
| `createdAt` | `string` | ● |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id | `string` | ● |

### RefundRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `amountYen` | `number` | ● |
| `cause` | `SalesCorrectionCause = 'payment-error' / 'overbilling' / 'coupon-missed' / 'expired-ticket'` | ● |
| `sourceReference` | `string` | ● |
| `note` | `string` | ● |
| `requestedAt` | `string` | ● |
| `refundDueOn` | `string` | ● |
| `requestedBy` | `string` | ● |
| `status` | `ReceivableRequestStatus = 'requested' / 'sent-to-vone' / 'completed'` | ● |

### ReportCancellationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |
| 참조 엔티티 | [ReportConfirmationRecord](#reportconfirmationrecord) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `month` | `string` | ● |
| `kind` | `'preliminary' \| 'final'` | ● |
| `reason` | `string` |  |
| `original` | `ReportConfirmationRecord` | ● |

### RewardKind

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/reward-master.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 목업 데이터 | `REWARD_KINDS` (22건) @ `lib/reward-master.ts` |
| 차기 DB 후보 (추정) | `reward_kinds` — 일치 컬럼: reward_code, name, category, amount |
| ID로 피참조 (추정) | [OffOrderRewardLine](#offorderrewardline).rewardCode, [RewardLineAuditRecord](#rewardlineauditrecord).rewardCode, [WorkAttribute](06-master.md#workattribute).rewardCode — [관계 목록](12-relations.md#rewardkind-rewardcode) |

| 필드 | 타입 | 필수 | DB 논리명 (`reward_kinds`) |
|---|---|:-:|---|
| `rewardCode` | `string` | ● | 報酬種別コード |
| `name` | `string` | ● | 報酬種別名 |
| `category` | `RewardCategory = 'allowance' / 'incentive' / 'standby' / 'travel' / 'training' / 'deduction' / 'zero'` | ● | 報酬分類 |
| `condition` | `string` | ● |  |
| `amount` | `RewardAmount` | ● | 報酬金額 |
| `period` | `string` |  |  |
| `evidence` | `RewardEvidenceKind = 'orders' / 'application' / 'decline' / 'training' / 'referral' / 'team-decision' / 'none'` | ● |  |
| `origin` | `'xlsx' \| 'added'` | ● |  |
| `source` | `'xlsx' \| 'transcribed-estimate'` | ● |  |
| `note` | `string` |  |  |

### RewardLineAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/reward-lines.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useRewardLinesStore` (localStorage: `biz-reward-lines`) |
| 참조 엔티티 | [OffOrderRewardLine](#offorderrewardline) |
| 피참조 | [AuditSources](09-system.md#auditsources) |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode<br>`rewardCode` → [RewardKind](#rewardkind).rewardCode<br>`jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `at` | `string` | ● |
| `by` | `string` | ● |
| `lineId` | `string` | ● |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | `string` | ● |
| `rewardCode` 🔗 [RewardKind](#rewardkind).rewardCode | `string \| null` | ● |
| `amountYen` | `number` | ● |
| `yearMonth` | `string` | ● |
| `status` | `OffOrderRewardLine['status']` | ● |
| `source` | `'entry' \| 'csv'` | ● |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id | `string` |  |
| `evidenceRefs` | `string[]` | ● |

### SeatOverageCharge

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 피참조 | [AddresseeInvoice](#addresseeinvoice), [CalcMasters](06-master.md#calcmasters) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `members` | `number` | ● |
| `unitYen` | `number` | ● |
| `totalYen` | `number` | ● |

### SegmentProgress

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildSegmentProgress()` @ `lib/mock-data-biz.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `segmentName` | `string` | ● |
| `targetCount` | `number` | ● |
| `doneCount` | `number` | ● |
| `deadline` | `string` | ● |
| `owner` | `string` | ● |

### SnapshotConfirmationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `salesYen` | `number` | ● |
| `paymentYen` | `number` | ● |

### UnpaidMember

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildUnpaidMembers()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `unpaidMonths` | `number` | ● |
| `unpaidAmount` | `number` | ● |
| `hasServiceCharge` | `boolean` | ● |
| `responded` | `boolean` | ● |
| `statusCode` | `string` | ● |

### VoneChangeRequestRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildVoneChangeRequestRows()` @ `lib/receivable-change-request.ts`<br>`VONE_CHANGE_REQUEST_COLUMNS` (10건) @ `lib/receivable-change-request.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `requestId` | `string` | ● |
| `requestType` | `'返金' \| '回収方法変更'` | ● |
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `amountYen` | `number \| ''` | ● |
| `requestedChange` | `string` | ● |
| `reference` | `string` | ● |
| `requestedAt` | `string` | ● |
| `dueOn` | `string` | ● |
| `status` | `string` | ● |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="billinginfo"></a>BillingInfo | name, postalCode, address | 코디네이트 | `lib/billing-info.ts` |
| <a id="couponpipelinerow"></a>CouponPipelineRow | key, odrno, memberNo, clientName, useDay, code, name, medium?, origin, declared, received?, receiptState? … (+11) | 업무관리 | `lib/coupon-pipeline.ts` |
| <a id="invoiceadjustmentinput"></a>InvoiceAdjustmentInput | kind, label, amountYen, taxKbn, reason | 코디네이트 | `lib/invoice-adjustment.ts` |
| <a id="membermonthlyinvoice"></a>MemberMonthlyInvoice | id, memberNo, month, customer, amount, status, issuedAt, due, rows, carryovers | 사용자 | `lib/biz-invoices.ts` |
| <a id="negativeamountitem"></a>NegativeAmountItem | id, side, targetNo, name, amountYen | 업무관리 | `lib/biz-period.ts` |
| <a id="redblackinput"></a>RedBlackInput | originalOdrno, originalLineId, lineLabel?, targetMonth, category, company?, serviceYm?, rebookServiceYm?, originalYen, mode, correctedYen, cause … (+6) | 업무관리 | `lib/biz-red-black.ts` |
| <a id="rewardlineinput"></a>RewardLineInput | yearMonth, staffCode, rewardCode, memberNo, quantity, amountYen, evidenceRefs, note? | 업무관리 | `lib/reward-lines.ts` |
| <a id="accountingforminput"></a>AccountingFormInput | pairs, approvedIds, legacyCorrections?, externalSales?, correctionDocumentNos?, correctionLineNos?, journalMappings? | — | `lib/biz-red-black.ts` |
| <a id="adjustmentroute"></a>AdjustmentRoute | kind, termLabel, actions, canEditOrderInSystem, reflectsInSystemSales, note | — | `lib/biz-adjustment.ts` |
| <a id="agelimitinput"></a>AgeLimitInput | childAge, limitAge, hasYoungerSibling, siblingExemption | — | `lib/biz-membership.ts` |
| <a id="annualfeenoticetarget"></a>AnnualFeeNoticeTarget | mbrno, memberName, stage, billingMonth, noticeDate, code, label, amountYen | — | `lib/membership-fee.ts` |
| <a id="approvedblackline"></a>ApprovedBlackLine | lineId, pairId, rootLineId, label, amountYen, category, company? | — | `lib/biz-red-black.ts` |
| <a id="beneficiaryshare"></a>BeneficiaryShare | usrno?, name, visitor, yen | — | `lib/invoice-beneficiaries.ts` |
| <a id="billingraterow"></a>BillingRateRow | brancd, srvkbn, odrcl, copno?, requnikin, requniextkin, baspaytm, requnit, reqround | — | `lib/billing-rate.ts` |
| <a id="carryoverline"></a>CarryoverLine | approvalId, pairId, role, memberNo, month, originalInvoiceNo, originalMonth, lineNo?, lineLabel?, amountYen | — | `lib/biz-invoices.ts` |
| <a id="certificaterequestrow"></a>CertificateRequestRow | requestId?, channel?, detail? | — | `lib/biz-certificates.ts` |
| <a id="clearablepayment"></a>ClearablePayment | memberNo, receivedOn, corpContractNo? | — | `lib/biz-receivables.ts` |
| <a id="clearedlookup"></a>ClearedLookup | clearedPayments, autoClearUndone?, differences? | — | `lib/biz-receivables.ts` |
| <a id="clearingimportprojection"></a>ClearingImportProjection | rows, errors | — | `lib/clearing-import.ts` |
| <a id="clearingimportrow"></a>ClearingImportRow | externalId, invoiceId, memberNo, invoiceYen, paidYen, branchName? | — | `store/biz-receivables-store.ts` |
| <a id="closingexceptionsinput"></a>ClosingExceptionsInput | scenario, division, clientOverlays, dataCheckAssignments, methodChangeRequests, paymentMembers, memberDebitApplications?, couponPending, deferredIds, negativeResolutions?, today | — | `lib/closing-exceptions.ts` |
| <a id="closingprogress"></a>ClosingProgress | startedAt, elapsedMinutes, etaAt, percentComplete, completedStepIndex | — | `lib/closing-progress.ts` |
| <a id="closingsettingdiff"></a>ClosingSettingDiff | key, from, to | — | `lib/closing-settings-approval.ts` |
| <a id="closingsourcedata"></a>ClosingSourceData | hasPermission, lastRun, incompleteOrders, invalidBillingMembers, invalidPaymentEmployees, wNannyIncompleteOrders?, negativeBillingMembers, negativePaymentEmployees | — | `lib/biz-closing.ts` |
| <a id="closingstate"></a>ClosingState | status, blockers, hiddenByOtherDivision, warnings | — | `lib/biz-closing.ts` |
| <a id="collectioninput"></a>CollectionInput | unpaidMonths, hasServiceCharge, responded | — | `lib/biz-receivables.ts` |
| <a id="collectionjudgement"></a>CollectionJudgement | action, reason | — | `lib/biz-receivables.ts` |
| <a id="couponissuerinvoiceline"></a>CouponIssuerInvoiceLine | couponTypeName, faceValueYen, count, subtotalYen | — | `lib/coupon-issuer-invoice.ts` |
| <a id="couponpayment"></a>CouponPayment | issuer, amountYen, codes | — | `lib/coupon-receivable.ts` |
| <a id="couponpipelinesources"></a>CouponPipelineSources | orders, reports, confirmedCounts, electronicObservations?, now | — | `lib/coupon-pipeline.ts` |
| <a id="couponreconcileresult"></a>CouponReconcileResult | cleared, remaining, unknownCodes, diffYen | — | `lib/coupon-receivable.ts` |
| <a id="deferralrecord"></a>DeferralRecord | fromPeriod | — | `store/biz-period-store.ts` |
| <a id="dunningexclusionrecord"></a>DunningExclusionRecord | reason | — | `store/biz-receivables-store.ts` |
| <a id="dunninglogentry"></a>DunningLogEntry | id, ruleCode, ruleName, action, memberNo, memberName, unpaidAmount, overdueDays | — | `lib/biz-dunning.ts` |
| <a id="effectivepaymentmethodentry"></a>EffectivePaymentMethodEntry | kind, state, changeRequestId? | — | `lib/payment-method-effective.ts` |
| <a id="eligibilityendinput"></a>EligibilityEndInput | childAge, birthMonth, limitAge, basis, today | — | `lib/biz-membership.ts` |
| <a id="feereceiptrow"></a>FeeReceiptRow | saleId, memberNo, payer, title, amountYen, receivedOn, paidBy | — | `lib/receipt-split.ts` |
| <a id="importedpaymenterrorcase"></a>ImportedPaymentErrorCase | source? | — | `lib/payment-result-import.ts` |
| <a id="incompleteorder"></a>IncompleteOrder | orderNo, memberNo, branchName, useRange, orderStatusName, division | — | `lib/biz-closing.ts` |
| <a id="invalidbillingmember"></a>InvalidBillingMember | memberNo, name, totalAmount, division, billing?, missing? | — | `lib/biz-closing.ts` |
| <a id="invalidpaymentemployee"></a>InvalidPaymentEmployee | employeeUid, name, totalAmount, division, role? | — | `lib/biz-closing.ts` |
| <a id="invoiceclearingview"></a>InvoiceClearingView | paidYen, balanceYen | — | `lib/biz-invoices.ts` |
| <a id="invoiceissuance"></a>InvoiceIssuance | locks, settings? | — | `lib/biz-invoices.ts` |
| <a id="invoicesummary"></a>InvoiceSummary | totalYen, count, byLayer | — | `lib/biz-billing-system.ts` |
| <a id="issuedcorrection"></a>IssuedCorrection | approvalId, decidedAt | — | `lib/corrected-invoice.ts` |
| <a id="issuerpaymentinput"></a>IssuerPaymentInput | issuer, receivedOn, amountYen | — | `lib/coupon-issuer-payment.ts` |
| <a id="issuertotal"></a>IssuerTotal | issuer, totalYen, count | — | `lib/coupon-receivable.ts` |
| <a id="journalsummaryinput"></a>JournalSummaryInput | orders, clients, offSystemSales?, targetMonth?, journalMappings?, masters?, coupons? | — | `lib/journal-summary.ts` |
| <a id="journalsummarytotals"></a>JournalSummaryTotals | salesYen, payableYen | — | `lib/journal-summary.ts` |
| <a id="kintoneapprovaldecision"></a>KintoneApprovalDecision | applicationId, externalRef, decision, decidedBy, comment? | — | `lib/kintone-approval.ts` |
| <a id="ledgerpaymentoption"></a>LedgerPaymentOption | jobId, filename, importedOn, totalYen | — | `lib/coupon-issuer-payment.ts` |
| <a id="legacypair"></a>LegacyPair | originalLineId?, mode?, correctionClass? | — | `store/biz-red-black-store.ts` |
| <a id="lockjudgement"></a>LockJudgement | canLock, reason | — | `lib/biz-period.ts` |
| <a id="membershipfeeevent"></a>MembershipFeeEvent | code, label, mbrno, memberName, month, amountYen, kind | — | `lib/membership-fee.ts` |
| <a id="monthlycapusage"></a>MonthlyCapUsage | consumed | — | `lib/monthly-cap.ts` |
| <a id="nannynamesource"></a>NannyNameSource | staffCode, nameSei, nameMei | — | `lib/reward-lines.ts` |
| <a id="obicsyncsummary"></a>ObicSyncSummary | salesRows, payableRows, errors, synced | — | `lib/biz-billing-system.ts` |
| <a id="offsystemsalesummary"></a>OffSystemSaleSummary | recognizedYen, prepaidYen, excludedYen, recognizedCount | — | `lib/off-system-sales.ts` |
| <a id="originalmapping"></a>OriginalMapping | lineKind, taxKbn, code, account, subAccount?, asOf | — | `lib/biz-red-black.ts` |
| <a id="payershare"></a>PayerShare | payer, yen, name? | — | `lib/payer-split.ts` |
| <a id="payersplitcontext"></a>PayerSplitContext | corp?, municipal?, facility? | — | `lib/payer-split.ts` |
| <a id="payersplitline"></a>PayerSplitLine | line, shares | — | `lib/payer-split.ts` |
| <a id="paygentmixkpi"></a>PaygentMixKpi | totalCount, totalAmountYen, onDemandCount, onDemandAmountYen, onDemandPercent, scheduledPercent, failedCount | — | `lib/payment-mix.ts` |
| <a id="paygentpaymentrow"></a>PaygentPaymentRow | jobId, externalId, memberNo, amountYen, timing, result, paidOn? | — | `lib/payment-mix.ts` |
| <a id="paygentretryreconciliation"></a>PaygentRetryReconciliation | requestedCount, matchedCount, successfulCount, failedCount | — | `lib/payment-mix.ts` |
| <a id="paymenterroractionrecord"></a>PaymentErrorActionRecord | action | — | `store/biz-receivables-store.ts` |
| <a id="paymenterrorinput"></a>PaymentErrorInput | channel, reason, retriesThisMonth, switchGuided | — | `lib/biz-receivables.ts` |
| <a id="paymentmatchinput"></a>PaymentMatchInput | invoiceName, remitterName, invoiceAmount, paidAmount | — | `lib/biz-receivables.ts` |
| <a id="paymentmember"></a>PaymentMember | mbrno, nameSei, nameMei, children | — | `lib/payment-method-effective.ts` |
| <a id="paymentmethodgap"></a>PaymentMethodGap | memberNo, memberName, state | — | `lib/biz-period.ts` |
| <a id="paymentmix"></a>PaymentMix | directDebitPercent, creditPercent, otherPercent | — | `lib/payment-mix.ts` |
| <a id="paymentnotificationdelivery"></a>PaymentNotificationDelivery | channel, destination | — | `lib/payment-notification.ts` |
| <a id="payoutmonthtotals"></a>PayoutMonthTotals | yearMonth, amountYen, staffCount, orderCount, byRoute | — | `lib/payout-summary.ts` |
| <a id="payoutsummaryinput"></a>PayoutSummaryInput | orders, rewardLines?, attributes? | — | `lib/payout-summary.ts` |
| <a id="periodexceptioninput"></a>PeriodExceptionInput | closingState, dataCheckCategories, couponPending, today, paymentMethodGaps?, masterRateGaps?, negativeResolutions? | — | `lib/biz-period.ts` |
| <a id="periodlockrecord"></a>PeriodLockRecord | deferredCount | — | `store/biz-period-store.ts` |
| <a id="redblackledger"></a>RedBlackLedger | live, approvedIds, revertPendingIds, draft | — | `lib/biz-red-black.ts` |
| <a id="redblackoriginal"></a>RedBlackOriginal | invoiceNo?, issued, invoiceMonth?, payerSplit?, serviceYm?, asOfYm? | — | `lib/biz-red-black.ts` |
| <a id="regulartiermatch"></a>RegularTierMatch | nannyId, nannyName, weekday, visitCount | — | `lib/biz-incentive.ts` |
| <a id="reminderrecord"></a>ReminderRecord | method | — | `store/biz-receivables-store.ts` |
| <a id="reportconfirmationrecord"></a>ReportConfirmationRecord | totalYen | — | `store/biz-period-store.ts` |
| <a id="resolvebillingrateparams"></a>ResolveBillingRateParams | branchName, serviceCategory, priceBookId?, orderCategory, corpContractNo?, attributes?, date?, overrides?, priceBooks?, pricedBy? | — | `lib/billing-rate.ts` |
| <a id="rewardevidence"></a>RewardEvidence | kind, refs, note? | — | `lib/off-order-reward-line.ts` |
| <a id="rewardlineactor"></a>RewardLineActor | by, at | — | `lib/reward-lines.ts` |
| <a id="rewardlinescsverror"></a>RewardLinesCsvError | line, reason | — | `lib/reward-lines.ts` |
| <a id="rewardlinesimportresult"></a>RewardLinesImportResult | registered, drafts, errors, jobId | — | `store/reward-lines-store.ts` |
| <a id="siblingreceiptpart"></a>SiblingReceiptPart | childName, amountYen, odrnos | — | `lib/receipt-split.ts` |
| <a id="statustransition"></a>StatusTransition | status, canOrder, blockers | — | `lib/biz-membership.ts` |
| <a id="statustransitioninput"></a>StatusTransitionInput | followCallDone, initialPaymentConfirmed, corporateApprovalRequired, corporateApproved, corporateRejected?, feeExempt | — | `lib/biz-membership.ts` |
| <a id="systemexternalsale"></a>SystemExternalSale | id, targetMonth, category, amountYen, description, company, approvalId | — | `lib/biz-red-black.ts` |
| <a id="transferchecklistitem"></a>TransferChecklistItem | key, label | — | `lib/premium-transfer.ts` |
| <a id="upcomingbreach"></a>UpcomingBreach | key, endMonth, basis | — | `lib/biz-membership.ts` |
| <a id="upcomingbreachinput"></a>UpcomingBreachInput | key, hasYoungerSibling, siblingExemption | — | `lib/biz-membership.ts` |
| <a id="vouchermatchcontext"></a>VoucherMatchContext | targets, approved | — | `lib/electronic-voucher.ts` |
| <a id="vouchermatchtarget"></a>VoucherMatchTarget | key, odrno, memberNo, useDay, name, faceValueYen | — | `lib/electronic-voucher.ts` |
| <a id="wnannyincompleteorder"></a>WNannyIncompleteOrder | orderNo, memberNo, branchName, nannies, resultStatus, division | — | `lib/biz-closing.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="accountingbranchno"></a>AccountingBranchNo | `0` / `1` / `2` | `lib/biz-red-black.ts` |
| <a id="accountingcompany"></a>AccountingCompany | `family-care` / `professional` | `lib/accounting-company.ts` |
| <a id="accountingdestination"></a>AccountingDestination | `tkc` / `v-one` | `lib/biz-red-black.ts` |
| <a id="accountingformtransaction"></a>AccountingFormTransaction | `sales-correction` / `system-external-sale` | `lib/biz-red-black.ts` |
| <a id="adjustmentkind"></a>AdjustmentKind | `irregular` / `correction` / `future` | `lib/biz-adjustment.ts` |
| <a id="ageevaluationbasis"></a>AgeEvaluationBasis | `use-date` / `birth-month` / `fiscal-year-end` | `lib/biz-membership.ts` |
| <a id="agelimitresult"></a>AgeLimitResult | `ok` / `exceeded` / `exempt-by-sibling` | `lib/biz-membership.ts` |
| <a id="annualfeenoticestage"></a>AnnualFeeNoticeStage | `advance` / `billing` | `lib/membership-fee.ts` |
| <a id="billinginfofield"></a>BillingInfoField | `name` / `address` | `lib/billing-info.ts` |
| <a id="billingpanel"></a>BillingPanel | `corp-notices` / `pending` | `lib/biz-billing-system.ts` |
| <a id="billingroundcode"></a>BillingRoundCode | `1` / `2` | `lib/billing-rate.ts` |
| <a id="billingunitcode"></a>BillingUnitCode | `1` / `2` / `3` / `4` | `lib/billing-rate.ts` |
| <a id="bizdivision"></a>BizDivision | `childcare` / `silver` | `lib/biz-closing.ts` |
| <a id="changeroute"></a>ChangeRoute | `self-service` / `coordinator-relay` | `lib/biz-membership.ts` |
| <a id="clearmode"></a>ClearMode | `auto` / `manual` | `store/biz-receivables-store.ts` |
| <a id="closingactionstatus"></a>ClosingActionStatus | `ready` / `running` / `done` / `no-permission` / `blocked` | `lib/biz-closing.ts` |
| <a id="closingscenario"></a>ClosingScenario | `blocked` / `ready` / `running` / `done` / `other-division` / `no-permission` | `lib/mock-data-biz.ts` |
| <a id="collectionaction"></a>CollectionAction | `none` / `remind` / `suspend` / `keep-active` | `lib/biz-receivables.ts` |
| <a id="correctionclass"></a>CorrectionClass | `error_correction` / `consideration_return` | `lib/biz-red-black.ts` |
| <a id="correctiondocumentkind"></a>CorrectionDocumentKind | `credit_note` / `debit_note` | `lib/corrected-invoice.ts` |
| <a id="couponamountkind"></a>CouponAmountKind | `input` / `zero` / `fixed` | `lib/master/coupon-master.ts` |
| <a id="couponmedium"></a>CouponMedium | `paper` / `electronic` / `both` | `lib/biz-coupon.ts` |
| <a id="couponmediumkind"></a>CouponMediumKind | `paper` / `electronic` | `lib/coupon-medium.ts` |
| <a id="couponpipelinestate"></a>CouponPipelineState | `planned` / `awaiting-report` / `awaiting-photo` / `awaiting-match` / `awaiting-confirmation` / `confirmed` / `discrepancy` | `lib/coupon-pipeline.ts` |
| <a id="discrepancykind"></a>DiscrepancyKind | `overwritten-zero` / `excess` / `shortage` / `missing` / `check` / `no-report` / `confirm-diff` / `voucher-count` / `voucher-face` | `lib/coupon-pipeline.ts` |
| <a id="dunningactionkind"></a>DunningActionKind | `reminder-mail` / `phone-list` / `suspend` / `keep-active` | `lib/biz-dunning.ts` |
| <a id="electronicvoucherexternalstatus"></a>ElectronicVoucherExternalStatus | `提出済` / `電子側確認済` / `差戻し` / `修正済` | `lib/electronic-voucher.ts` |
| <a id="feecycle"></a>FeeCycle | `once` / `yearly` / `monthly` | `lib/membership-fee.ts` |
| <a id="hopepopexptcode"></a>HopepopexptCode | `0` / `1` / `2` / `3` / `4` / `5` / `6` | `lib/hopepopexpt.ts` |
| <a id="invoiceadjustmentkind"></a>InvoiceAdjustmentKind | `other-taxed` / `fee` / `discount` / `off-system` | `lib/invoice-adjustment.ts` |
| <a id="invoicelayer"></a>InvoiceLayer | `個人` / `法人内個人` / `法人` / `施設` | `lib/biz-invoices.ts` |
| <a id="invoicestatus"></a>InvoiceStatus | `estimated` / `issued` / `partial` / `paid` / `overdue` | `lib/biz-invoices.ts` |
| <a id="issuemethod"></a>IssueMethod | `system` / `system-edited` / `manual` / `none` / `suspended` / `transferred` | `lib/biz-billing.ts` |
| <a id="issuerpaymentstatus"></a>IssuerPaymentStatus | `open` / `cleared` | `lib/coupon-issuer-payment.ts` |
| <a id="linerole"></a>LineRole | `normal` / `reversal` / `rebook` | `lib/biz-red-black.ts` |
| <a id="matchresult"></a>MatchResult | `auto` / `name-mismatch` / `amount-short` / `amount-over` / `unmatched` | `lib/biz-receivables.ts` |
| <a id="nominatetype"></a>NominateType | `NewOK` / `HistoryNG_CXL` / `HistoryNG_Return` / `NameOnlyNG_CXL` / `NameNG_Return` / `NameNG_NEW` / `NEWOnly` | `lib/hopepopexpt.ts` |
| <a id="offorderrewardlineissue"></a>OffOrderRewardLineIssue | `unknown-kind` / `missing-evidence` / `negative-without-deduction` / `amount-mismatch` | `lib/off-order-reward-line.ts` |
| <a id="offsystemsalekind"></a>OffSystemSaleKind | `enrollment-fee` / `annual-fee` / `monthly-fee` / `trial-fee` / `visitor-fee` / `corporate-contract-fee` / `home-care-subsidy` / `charter-excluded` | `lib/off-system-sales.ts` |
| <a id="paperarrivalstate"></a>PaperArrivalState | `not-arrived` / `arrived` / `discrepancy` | `lib/coupon-pipeline.ts` |
| <a id="payablecategory"></a>PayableCategory | `contractor-fee` / `deduction` / `transport` / `advance` | `lib/journal-mapping.ts` |
| <a id="payeetarget"></a>PayeeTarget | `member-linked` / `incentive-account` | `lib/biz-incentive.ts` |
| <a id="payer"></a>Payer | `member` / `corporate` / `municipality` / `facility` / `coupon-issuer` | `lib/payer-split.ts` |
| <a id="paygentresult"></a>PaygentResult | `success` / `failed` | `lib/payment-mix.ts` |
| <a id="paygenttiming"></a>PaygentTiming | `batch-16` / `batch-month-end` / `on-demand` | `lib/payment-mix.ts` |
| <a id="paymentchannel"></a>PaymentChannel | `transfer` / `credit` / `direct-debit` | `lib/mock-data-biz.ts` |
| <a id="paymenterroractionkind"></a>PaymentErrorActionKind | `retry` / `switch-to-transfer` / `confirm-on-20th` | `store/biz-receivables-store.ts` |
| <a id="paymenterrorchannel"></a>PaymentErrorChannel | `credit` / `direct-debit` / `transfer` | `lib/biz-receivables.ts` |
| <a id="paymenterrornextstep"></a>PaymentErrorNextStep | `request-card-reregistration` / `request-self-payment` / `request-debit-retry-or-transfer` / `request-transfer-payment` / `switch-to-transfer` / `suspend-candidate` / `confirm-on-20th` | `lib/biz-receivables.ts` |
| <a id="paymentnotificationchannel"></a>PaymentNotificationChannel | `portal` / `email` | `lib/payment-notification.ts` |
| <a id="paymentstopchannel"></a>PaymentStopChannel | `direct-debit` / `credit` | `lib/payment-stop-request.ts` |
| <a id="paymentstopkind"></a>PaymentStopKind | `stop` / `re-debit` | `lib/payment-stop-request.ts` |
| <a id="paymentstopstatus"></a>PaymentStopStatus | `requested` / `sent` / `completed` | `lib/payment-stop-request.ts` |
| <a id="payoutjudgmentkind"></a>PayoutJudgmentKind | `missing-hourly-wage` / `direct-transport` | `lib/payout-summary.ts` |
| <a id="payoutstaffrole"></a>PayoutStaffRole | `ナニー` / `ケアスタッフ` | `lib/biz-closing.ts` |
| <a id="periodattribution"></a>PeriodAttribution | `prior-month` / `current-month` | `lib/biz-red-black.ts` |
| <a id="periodexceptionkind"></a>PeriodExceptionKind | `result-missing` / `billing-info` / `payout-account` / `w-nanny` / `data-rule` / `coupon-pending` / `member-payment-method` / `master-rate-missing` / `negative-amount` | `lib/biz-period.ts` |
| <a id="receiptdelivery"></a>ReceiptDelivery | `mypage` / `mail-post` / `email` / `custom-payee` | `lib/biz-receivables.ts` |
| <a id="receivablerequeststatus"></a>ReceivableRequestStatus | `requested` / `sent-to-vone` / `completed` | `lib/receivable-change-request.ts` |
| <a id="redblackmode"></a>RedBlackMode | `rebook` / `cancel` / `add-black` | `lib/biz-red-black.ts` |
| <a id="remindermethod"></a>ReminderMethod | `mail` / `phone` | `store/biz-receivables-store.ts` |
| <a id="rewardcategory"></a>RewardCategory | `allowance` / `incentive` / `standby` / `travel` / `training` / `deduction` / `zero` | `lib/reward-master.ts` |
| <a id="rewardevidencekind"></a>RewardEvidenceKind | `orders` / `application` / `decline` / `training` / `referral` / `team-decision` / `none` | `lib/reward-master.ts` |
| <a id="salescategory"></a>SalesCategory | `service-fee` / `corp-contract-fee` / `membership-fee` / `transport` / `advance` | `lib/journal-mapping.ts` |
| <a id="switchstatus"></a>SwitchStatus | `not-contacted` / `contacted` / `awaiting-registration` / `done` | `lib/payment-mix.ts` |
| <a id="weekday"></a>Weekday | `0` / `1` / `2` / `3` / `4` / `5` / `6` | `lib/biz-incentive.ts` |
