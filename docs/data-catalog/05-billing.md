# 청구·입금·정산 (請求/入金/精算)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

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

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` | 請求書番号 | `string` | ● | 화면 `biz-billing-system.ts` |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | オーダー番号 | `string` | ● | 화면 `biz-billing-system.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `biz-billing-system.ts` |
| `layer` | 区分 | `InvoiceLayer = '個人' / '法人内個人' / '法人' / '施設'` | ● | 화면 `biz-billing-system.ts` |
| `customer` | 請求先 | `string` | ● | 화면 `biz-billing-system.ts` |
| `amount` | 金額 | `number` | ● | 화면 `biz-billing-system.ts` |
| `usedOn` |  | `string` | ● |  |
| `issuedAt` | 発行日 | `string` | ● | 화면 `biz-billing-system.ts` |
| `due` | 支払期限 | `string` | ● | 화면 `biz-billing-system.ts` |
| `billingMonth` |  | `string` |  |  |
| `status` | ステータス | `InvoiceStatus = 'estimated' / 'issued' / 'partial' / 'paid' / 'overdue'` | ● | 화면 `biz-billing-system.ts` |
| `paidYen` |  | `number` |  |  |
| `balanceYen` |  | `number` |  |  |
| `adminTab` |  | `'invoice' \| 'invoice-corp'` | ● |  |
| `usageTime` | 利用時間 | `string` |  | 화면 `addressee-invoice.ts` |
| `memberShareYen` | 本人負担（税込） | `number` |  | 화면 `addressee-invoice.ts` |
| `addressee` | 宛先 | `string` |  | 화면 `addressee-invoice.ts` |
| `corpContractNo` |  | `string` |  |  |
| `facilityId` 🔗 [Facility](04-corporate.md#facility).facilityId |  | `string` |  |  |
| `facilityType` |  | `FacilityType = 'hotel' / 'nursery' / 'afterschool' / 'event-venue' / 'other'` |  |  |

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

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `date` |  | `Date` | ● |  |

### CouponReceivable

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-receivable.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 2개, 데이터 계층 참조 5개 |
| 목업 데이터 | `buildCouponReceivables()` @ `lib/coupon-receivable.ts` |
| 피참조 | [CouponIssuerInvoice](#couponissuerinvoice), [CouponReconcileResult](#couponreconcileresult) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `couponCode` | クーポンコード | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `issuer` | 発行元 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `couponTypeName` | 券種 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `faceValueYen` | 額面 | `number` | ● | 화면 `coupon-issuer-invoice.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | オーダー番号 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `useDay` | 利用日 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |

### OffSystemSale

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/off-system-sales.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 2개, 데이터 계층 참조 6개 |
| 목업 데이터 | `buildCorporateFeeOffSystemSales()` @ `lib/corp-contract-fee.ts`<br>`buildMembershipFeeOffSystemSales()` @ `lib/membership-fee.ts` |
| 상태 저장소 | `useOffSystemSalesStore` (localStorage: `biz-off-system-sales`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [JournalSummaryInput](#journalsummaryinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `OffSystemSaleKind = 'enrollment-fee' / 'annual-fee' / 'monthly-fee' / 'trial-fee' / 'visitor-fee' / 'corporate-contract-fee' / 'home-care-subsidy' / 'charter-excluded'` | ● |  |
| `counterparty` |  | `string` | ● |  |
| `receivedOn` | 受領日 | `string` | ● | DB 사전 `received_on` |
| `recognitionMonth` |  | `string` | ● |  |
| `amountYen` |  | `number` | ● |  |
| `company` |  | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `memberNo` | 会員番号 | `string` |  | DB 사전 `member_no` |
| `paidBy` |  | `'transfer' \| 'welbox'` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `createdBy` | 作成者 | `string` | ● | DB 사전 `created_by` |

### AccountingFormRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildAccountingFormRows()` @ `lib/biz-red-black.ts`<br>`ACCOUNTING_FORM_CSV_COLUMNS` @ `lib/biz-red-black.ts` |
| 차기 DB 후보 (추정) | `accounting_export_lines` — 일치 컬럼: slip_no, slip_line_no, original_recognition_ym, mapping_method<br>`invoice_lines` — 일치 컬럼: service_ym, correction_class, correction_reason_code |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `destination` |  | `AccountingDestination = 'tkc' / 'v-one'` | ● |  |
| `destinationLabel` | 連携先 | `'TKC' \| 'V-one'` | ● | 화면 `accounting-export-schema.generated.ts` |
| `company` |  | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `companyLabel` | 会社区分 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `transaction` |  | `AccountingFormTransaction = 'sales-correction' / 'system-external-sale'` | ● |  |
| `transactionLabel` | 取引区分 | `'売上訂正' \| 'システム外売上'` | ● | 화면 `accounting-export-schema.generated.ts` |
| `slipNo` | 伝票番号 | `string` | ● | DB `accounting_export_lines.slip_no` |
| `branchNo` | 枝番号 | `AccountingBranchNo = '0' / '1' / '2'` | ● | 화면 `accounting-export-schema.generated.ts` |
| `slipLineNo` | 伝票行番号 | `number` |  | DB `accounting_export_lines.slip_line_no` |
| `referenceId` | 対象番号 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `targetMonth` | 対象月 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `serviceYm` | 役務提供月 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `category` | サービス区分 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `amountYen` | 金額 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `originalLineNo` | 元の行番号 | `number` |  | 화면 `accounting-export-schema.generated.ts` |
| `originalRecognitionYm` | 元計上年月 | `string` |  | DB `accounting_export_lines.original_recognition_ym` |
| `correctionDocumentNo` | 訂正書類の番号 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `originalDocumentNo` | 元の訂正書類の番号 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `correctionClass` | 訂正の区分 | `CorrectionClass = 'error_correction' / 'consideration_return'` |  | 화면 `accounting-export-schema.generated.ts` |
| `correctionReasonCode` | 訂正の理由コード | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `mappingCode` | マッピングコード | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `account` | 勘定科目（仮値） | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `subAccount` | 補助科目 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `taxKbn` | 税区分 | `TaxKbn` |  | 화면 `accounting-export-schema.generated.ts` |
| `mappingMethod` | 科目付与方法 | `'auto' \| 'inherited'` |  | DB `accounting_export_lines.mapping_method` |
| `inheritsFrom` | 科目の写し元 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `description` | 摘要 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id | 承認番号 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |

### CorporateContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 7개 |
| 목업 데이터 | `buildCorporateContracts()` @ `lib/mock-data-biz.ts` |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 피참조 | [ResolveCorporateInput](04-corporate.md#resolvecorporateinput), [CorporateFeeSources](06-master.md#corporatefeesources), [CalcMastersState](06-master.md#calcmastersstate) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `contractNo` | 契約番号 | `string` | ● | DB 사전 `contract_no` |
| `name` |  | `string` | ● |  |
| `limitAge` |  | `number` | ● |  |
| `siblingExemption` |  | `boolean` | ● |  |
| `ageEvaluationBasis` |  | `AgeEvaluationBasis = 'use-date' / 'birth-month' / 'fiscal-year-end'` | ● |  |
| `corporateShare` |  | `number` | ● |  |
| `approvalRequired` |  | `boolean` | ● |  |
| `seatLimit` |  | `number` | ● |  |
| `seatUsed` |  | `number` | ● |  |
| `contractServiceId` | 契約サービスID | `string` |  | DB 사전 `contract_service_id` |
| `issueInvoice` | 請求書発行フラグ | `boolean` |  | DB 사전 `issue_invoice` |
| `closingDay` |  | `number` |  |  |
| `addressee` |  | `string` |  |  |
| `contact` |  | `string` |  |  |
| `seatOverageFeeYen` |  | `number` |  |  |

### CorrectionDocument

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCorrectionDocuments()` @ `lib/corrected-invoice.ts` |
| 참조 엔티티 | [CorrectionDocumentLine](#correctiondocumentline) |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `form` |  | `'note' \| 'next-invoice'` | ● |  |
| `documentNo` |  | `string` |  |  |
| `carriedOn` |  | `{ month: string; invoiceNo: string; issued: boolean }` |  |  |
| `kind` |  | `CorrectionDocumentKind = 'credit_note' / 'debit_note'` | ● |  |
| `kindLabel` |  | `string` | ● |  |
| `originalInvoiceNo` |  | `string` | ● |  |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id |  | `string` | ● |  |
| `issuedOn` | 発行日 | `string` | ● | DB 사전 `issued_on` |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `targetMonth` | 対象月 | `string` | ● | 화면 라벨(공통) |
| `company` |  | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `lines` |  | `CorrectionDocumentLine[]` | ● |  |
| `originalYen` |  | `number` | ● |  |
| `redYen` |  | `number` | ● |  |
| `blackYen` |  | `number` | ● |  |
| `netYen` |  | `number` | ● |  |
| `causeLabel` |  | `string` | ● |  |
| `correctionClassLabel` |  | `string` | ● |  |
| `reason` |  | `string` | ● |  |

### CouponPipelineState ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-pipeline-sources.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `COUPON_PIPELINE_STATE_LABEL` (7건) @ `lib/coupon-pipeline.ts` |
| 참조 엔티티 | [OrderOverlay](03-order.md#orderoverlay), [CooSysOrder](03-order.md#coosysorder), [CouponConfirmation](#couponconfirmation), [ElectronicVoucherObservation](#electronicvoucherobservation) |
| 피참조 | [CouponPipelineRow](#couponpipelinerow) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `overlays` |  | `Readonly<Record<string, OrderOverlay \| undefined>>` | ● |  |
| `memberOrders` |  | `Readonly<Record<string, CooSysOrder>>` | ● |  |
| `confirmations` |  | `Readonly<Record<string, CouponConfirmation>>` | ● |  |
| `voucherObservations` |  | `Readonly<Record<string, ElectronicVoucherObservation>>` | ● |  |
| `now` |  | `Date` | ● |  |

### DataCheckCategory

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildDataCheckCategories()` @ `lib/mock-data-biz.ts` |
| 참조 엔티티 | [DataCheckError](#datacheckerror) |
| 피참조 | [PeriodExceptionInput](#periodexceptioninput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `categoryCode` | 質問分類コード | `string` | ● | DB 사전 `category_code` |
| `categoryName` |  | `string` | ● |  |
| `priority` | 優先順位 | `number` | ● | DB 사전 `priority` |
| `errors` |  | `DataCheckError[]` | ● |  |

### PaperArrivalRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPaperArrivalRows()` @ `lib/coupon-pipeline.ts` |
| 참조 엔티티 | [CouponReceiptRecord](#couponreceiptrecord) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `clientName` |  | `string` | ● |  |
| `useDay` | 利用日 | `string` | ● | 화면 라벨(공통) |
| `name` |  | `string` | ● |  |
| `origin` |  | `'planned' \| 'adhoc'` | ● |  |
| `expected` |  | `number` | ● |  |
| `photoCount` |  | `number` | ● |  |
| `photoReason` |  | `string` |  |  |
| `arrival` |  | `CouponReceiptRecord` |  |  |
| `state` |  | `PaperArrivalState = 'not-arrived' / 'arrived' / 'discrepancy'` | ● |  |

### PaymentNotificationPreferences

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-notification.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `DEFAULT_PAYMENT_NOTIFICATION_PREFERENCES` (4건) @ `lib/payment-notification.ts` |
| 상태 저장소 | `usePaymentNotificationStore` (localStorage: `biz-payment-notifications`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `recipientName` | 送付先名 | `string` | ● | DB 사전 `recipient_name` |
| `email` |  | `string` | ● |  |
| `portalEnabled` |  | `boolean` | ● |  |
| `emailEnabled` |  | `boolean` | ● |  |

### PayoutSummaryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payout-summary.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `PAYOUT_SUMMARY_CSV_COLUMNS` @ `lib/payout-summary.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `yearMonth` | 対象月 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `nannyName` | ナニー名 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `company` |  | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `companyLabel` | 会社区分 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `employeeType` |  | `EmployeeType` | ● |  |
| `employeeTypeLabel` |  | `string` | ● |  |
| `employment` |  | `PayoutEmployment = 'contractor' / 'direct'` | ● |  |
| `employmentLabel` | 雇用区分 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `route` |  | `PayoutRoute = 'accounting' / 'human-resources'` | ● |  |
| `routeLabel` | 引渡先 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `serviceYen` | 報酬額 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `transportYen` | 交通費 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `amountYen` | 引渡額 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `orderCount` | 対象オーダー数 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |

### PeriodException

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-period.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildPeriodExceptions()` @ `lib/biz-period.ts` |
| 피참조 | [ClosingExceptions](#closingexceptions) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `PeriodExceptionKind` | ● |  |
| `targetLabel` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` |  | DB 사전 `member_no` |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `detail` |  | `string` | ● |  |
| `owner` |  | `string` | ● |  |
| `ageDays` |  | `number` | ● |  |
| `blocking` |  | `boolean` | ● |  |
| `affectsMoney` |  | `boolean` | ● |  |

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

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `priceBookId` 🔗 [PriceBook](06-master.md#pricebook).id | 料金表ID | `PriceBookId` |  | DB 사전 `price_book_id` |
| `branchName` | 支店名 | `string` |  | DB 사전 `branch_name` |
| `corpContractNo` |  | `string` |  |  |
| `detailCode` |  | `string` |  |  |
| `rates` |  | `Partial<PriceBookRates>` |  |  |
| `factor` | 係数 | `number` |  | 화면 `master-versions.ts` |
| `validFrom` | 有効開始日 | `string` | ● | DB 사전 `valid_from` |
| `validTo` | 上書きの有効終了日 | `string` |  | 화면 `master-versions.ts` |

### ReceiptIssueRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/receipt-issue-store.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useReceiptIssueStore` (localStorage: `biz-receipt-issues`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `'sibling' \| 'fee'` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `month` |  | `string` |  |  |
| `saleId` |  | `string` |  |  |
| `title` |  | `string` | ● |  |
| `parts` |  | `{ childName: string; amountYen: number }[]` |  |  |
| `amountYen` |  | `number` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### VoucherCorrectionRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildVoucherCorrections()` @ `lib/electronic-voucher.ts` |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `voucherNumbers` | 券番号 | `string` | ● | 화면 `Coupons.tsx` |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | オーダー番号 | `string` | ● | 화면 `Coupons.tsx` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `Coupons.tsx` |
| `useDay` | 利用日 | `string` | ● | 화면 `Coupons.tsx` |
| `couponTypeName` | 券種 | `string` | ● | 화면 `Coupons.tsx` |
| `electronicCount` | 電子側変更前枚数 | `number` | ● | 화면 `Coupons.tsx` |
| `psConfirmedCount` | PS確定枚数 | `number` | ● | 화면 `Coupons.tsx` |
| `reason` | 修正理由 | `string` | ● | 화면 `Coupons.tsx` |

### AddresseeInvoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/addressee-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildAddresseeInvoices()` @ `lib/addressee-invoice.ts` |
| 참조 엔티티 | [OrderInvoiceRow](#orderinvoicerow), [SeatOverageCharge](#seatoveragecharge), [ContractFeeCharge](04-corporate.md#contractfeecharge) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceNo` | 請求番号 | `string` | ● | DB 사전 `invoice_no` |
| `addressee` |  | `string` | ● |  |
| `layer` | 区分 | `AddresseeLayer` | ● | 화면 라벨(공통) |
| `corpContractNo` |  | `string` |  |  |
| `month` |  | `string` | ● |  |
| `rows` |  | `OrderInvoiceRow[]` | ● |  |
| `seatOverage` |  | `SeatOverageCharge` |  |  |
| `contractFee` |  | `ContractFeeCharge` |  |  |
| `totalYen` |  | `number` | ● |  |

### AddresseeInvoiceCsvRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/addressee-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ADDRESSEE_INVOICE_CSV_COLUMNS` (12건) @ `lib/addressee-invoice.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceNo` | 請求書番号 | `string` | ● | 화면 `addressee-invoice.ts` |
| `addressee` | 宛先 | `string` | ● | 화면 `addressee-invoice.ts` |
| `layer` | 区分 | `AddresseeLayer` | ● | 화면 `addressee-invoice.ts` |
| `month` | 利用月 | `string` | ● | 화면 `addressee-invoice.ts` |
| `orderInvoiceId` | オーダー別請求書番号 | `string` | ● | 화면 `addressee-invoice.ts` |
| `odrno` | オーダー番号 | `string` | ● | 화면 `addressee-invoice.ts` |
| `issuedAt` | 利用日 | `string` | ● | 화면 `addressee-invoice.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `addressee-invoice.ts` |
| `employeeNo` | 社員番号 | `string` | ● | 화면 `addressee-invoice.ts` |
| `usageTime` | 利用時間 | `string` | ● | 화면 `addressee-invoice.ts` |
| `memberShareYen` | 本人負担（税込） | `number \| ''` | ● | 화면 `addressee-invoice.ts` |
| `amount` | 請求額（税込） | `number` | ● | 화면 `addressee-invoice.ts` |

### ApprovedCoupon

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/coupon-settlement-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useCouponSettlementStore` (sessionStorage: `coupon-application-settlement`) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `useDay` | 利用日 | `string` | ● | 화면 라벨(공통) |
| `issuer` |  | `string` | ● |  |
| `typeName` |  | `string` | ● |  |
| `faceValue` | 額面金額 | `number` | ● | DB 사전 `face_value` |
| `expires` |  | `string` | ● |  |
| `source` |  | `string` | ● |  |
| `approvedBy` | 承認者 | `string` | ● | DB 사전 `approved_by` |
| `approvedAt` | 承認日時 | `string` | ● | DB 사전 `approved_at` |
| `settled` |  | `{ reference: string; at: string }` |  |  |
| `revokedAt` | 撤回日時 | `string` |  | DB 사전 `revoked_at` |
| `previousApprovals` |  | `{ source: string; approvedBy: string; approvedAt: string; revokedAt?: string }[]` |  |  |

### BillingSegment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-billing.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `BILLING_SEGMENTS` (15건) @ `lib/biz-billing.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` |  | `string` | ● |  |
| `personal` |  | `IssueMethod = 'system' / 'system-edited' / 'manual' / 'none' / 'suspended' / 'transferred'` | ● |  |
| `corporate` |  | `IssueMethod = 'system' / 'system-edited' / 'manual' / 'none' / 'suspended' / 'transferred'` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### BizMemberRef

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `MEMBER_ROSTER` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `memberName` |  | `string` | ● |  |

### BizPricingRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildBillingRateRows()` @ `lib/mock-data-biz.ts` |
| ID 참조 (추정) | `copno` → [CorpContract](03-order.md#corpcontract).copno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `brancd` |  | `string` | ● |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `srvkbn` | 現行サービス区分コード | `string` | ● | DB 사전 `srvkbn` |
| `odrcl` | 現行オーダー種別コード | `string` | ● | DB 사전 `odrcl` |
| `copno` 🔗 [CorpContract](03-order.md#corpcontract).copno |  | `string` |  |  |
| `requnikin` | 基本単価（円/時） | `number` | ● | 화면 `master-versions.ts` |
| `requniextkin` | 延長単価（円/時） | `number` | ● | 화면 `master-versions.ts` |
| `baspaytm` | 最低時間（分） | `number` | ● | 화면 `master-versions.ts` |
| `requnit` |  | `BillingUnitCode = '1' / '2' / '3' / '4'` | ● |  |
| `reqround` |  | `BillingRoundCode = '1' / '2'` | ● |  |
| `nightDiff` |  | `number` | ● |  |
| `lateNightDiff` |  | `number` | ● |  |
| `earlyMorningDiff` |  | `number` | ● |  |

### CertificateRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildCertificateRequests()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `certificateName` |  | `string` | ● |  |
| `receivedOn` | 受領日 | `string` | ● | DB 사전 `received_on` |
| `done` |  | `boolean` | ● |  |

### ClearedPaymentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClearedLookup](#clearedlookup), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mode` |  | `ClearMode = 'auto' / 'manual'` | ● |  |
| `invoiceYen` |  | `number` |  |  |

### ClearingImportAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id |  | `string` | ● |  |
| `sourceRows` |  | `number` | ● |  |
| `invoiceCount` |  | `number` | ● |  |

### ClosingAuditLogRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `user` |  | `string` | ● |  |
| `field` |  | `string` | ● |  |
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `approved` |  | `boolean` | ● |  |

### ClosingExceptions

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/closing-exceptions.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildClosingExceptions()` @ `lib/closing-exceptions.ts` |
| 참조 엔티티 | [ClosingState](#closingstate), [PeriodException](#periodexception), [PaymentMethodGap](#paymentmethodgap) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `state` |  | `ClosingState` | ● |  |
| `exceptions` |  | `PeriodException[]` | ● |  |
| `paymentMethodGaps` |  | `PaymentMethodGap[]` | ● |  |
| `blockingCount` |  | `number` | ● |  |

### ClosingHistoryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `month` |  | `string` | ● |  |
| `closedAt` |  | `string` | ● |  |
| `status` | 状態 | `'実行待ち' \| '完了'` | ● | DB 사전 `status` |
| `j05Done` |  | `boolean` | ● |  |
| `j06Done` |  | `boolean` | ● |  |
| `obicSent` |  | `boolean` | ● |  |
| `totalAmount` |  | `string` | ● |  |
| `errors` |  | `number` | ● |  |

### ClosingStep

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/closing-progress.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CLOSING_STEPS` (5건) @ `lib/closing-progress.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |

### CorporateChild

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `contractNo` | 契約番号 | `string` | ● | DB 사전 `contract_no` |
| `memberName` |  | `string` | ● |  |
| `childName` |  | `string` | ● |  |
| `childAge` |  | `number` | ● |  |
| `hasYoungerSibling` |  | `boolean` | ● |  |
| `birthMonth` |  | `number` | ● |  |

### CorrectionDocumentLine

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 차기 DB 후보 (추정) | `invoice_lines` — 일치 컬럼: line_id, line_no, service_ym |
| 피참조 | [CorrectionDocument](#correctiondocument) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `pairId` | 結合禁止ペアID | `string` | ● | DB 사전 `pair_id` |
| `lineId` | 請求明細ID | `string` | ● | DB `invoice_lines.line_id` |
| `lineNo` | 行番号 | `number` |  | DB `invoice_lines.line_no` |
| `rootLineNo` |  | `number` |  |  |
| `reversesDocumentNo` |  | `string` |  |  |
| `lineLabel` |  | `string` |  |  |
| `serviceYm` | 利用年月 | `string` | ● | DB `invoice_lines.service_ym` |
| `rebookServiceYm` |  | `string` |  |  |
| `slipLineNoRed` |  | `number` |  |  |
| `slipLineNoBlack` |  | `number` |  |  |
| `originalYen` |  | `number` | ● |  |
| `redYen` |  | `number` |  |  |
| `blackYen` |  | `number` |  |  |

### CouponConfirmation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/coupon-settlement-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCouponSettlementStore` (sessionStorage: `coupon-application-settlement`) |
| 참조 엔티티 | [CouponChildUsage](03-order.md#couponchildusage) |
| 피참조 | [CouponPipelineState](#couponpipelinestate) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `typeName` |  | `string` | ● |  |
| `confirmedCount` |  | `number` | ● |  |
| `childUsages` |  | `CouponChildUsage[]` | ● |  |
| `source` |  | `string` | ● |  |
| `confirmedBy` |  | `string` | ● |  |
| `confirmedAt` | 確定日時 | `string` | ● | DB 사전 `confirmed_at` |

### CouponIssuerCodeCsvRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `COUPON_ISSUER_CODE_CSV_COLUMNS` (9건) @ `lib/coupon-issuer-invoice.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceNo` | 請求書番号 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `issuer` | 発行元 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `month` | 利用月 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `couponCode` | クーポンコード | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `couponTypeName` | 券種 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `faceValueYen` | 額面 | `number` | ● | 화면 `coupon-issuer-invoice.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `odrno` | オーダー番号 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |
| `useDay` | 利用日 | `string` | ● | 화면 `coupon-issuer-invoice.ts` |

### CouponIssuerInvoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCouponIssuerInvoices()` @ `lib/coupon-issuer-invoice.ts` |
| 참조 엔티티 | [CouponIssuerInvoiceLine](#couponissuerinvoiceline), [CouponReceivable](#couponreceivable) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceNo` | 請求番号 | `string` | ● | DB 사전 `invoice_no` |
| `issuer` |  | `string` | ● |  |
| `month` |  | `string` | ● |  |
| `lines` |  | `CouponIssuerInvoiceLine[]` | ● |  |
| `codes` |  | `CouponReceivable[]` | ● |  |
| `totalYen` |  | `number` | ● |  |
| `count` |  | `number` | ● |  |

### CouponIssuerPayment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/coupon-issuer-payment.ts` (상속/결합: `IssuerPaymentInput`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCouponIssuerPaymentStore` (localStorage: `biz-coupon-issuer-payments`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `status` | 状態 | `IssuerPaymentStatus = 'open' / 'cleared'` | ● | DB 사전 `status` |
| `clearedCodes` |  | `string[]` | ● |  |
| `diffYen` |  | `number` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### CouponPaymentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-coupon-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `issuer` |  | `string` | ● |  |
| `amountYen` |  | `number` | ● |  |
| `clearedCodes` |  | `string[]` | ● |  |
| `unknownCodes` |  | `string[]` | ● |  |
| `diffYen` |  | `number` | ● |  |
| `recordedBy` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### CouponReceiptRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-coupon.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |
| 차기 DB 후보 (추정) | `coupon_receipts` — 일치 컬럼: received_count, arrived_on, posted_on |
| 피참조 | [PaperArrivalRow](#paperarrivalrow) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `receivedCount` | 受領枚数 | `number` | ● | DB `coupon_receipts.received_count` |
| `recordedBy` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `arrivedOn` | 到着日 | `string` |  | DB `coupon_receipts.arrived_on` |
| `postedOn` | 投函日 | `string` |  | DB `coupon_receipts.posted_on` |

### CouponType

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-coupon.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `COUPON_TYPES` (27건) @ `lib/biz-coupon.ts` |
| 차기 DB 후보 (추정) | `coupon_types` — 일치 컬럼: name, medium, face_value |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` | 券種名 | `string` | ● | DB `coupon_types.name` |
| `cpntypeCode` |  | `string` |  |  |
| `medium` | 媒体区分 | `CouponMedium = 'paper' / 'electronic' / 'both'` | ● | DB `coupon_types.medium` |
| `submissionRequired` |  | `boolean` | ● |  |
| `faceValue` | 額面金額 | `number` | ● | DB `coupon_types.face_value` |
| `issuer` |  | `string` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### DataCheckError

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [DataCheckCategory](#datacheckcategory) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `errorCode` | エラーコード | `string` | ● | DB 사전 `error_code` |
| `tableName` |  | `string` | ● |  |
| `message` |  | `string` | ● |  |
| `countByBranch` |  | `Record<string, number>` | ● |  |

### DataExtractRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildDataExtractRequests()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requestedBy` | 依頼者 | `string` | ● | DB 사전 `requested_by` |
| `purpose` | 関係種別 | `string` | ● | DB 사전 `purpose` |
| `tool` |  | `'DataSpider' \| 'SQL直接抽出'` | ● |  |
| `frequency` |  | `string` | ● |  |

### DifferenceRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceYen` |  | `number` | ● |  |
| `paidYen` |  | `number` | ● |  |
| `balanceYen` |  | `number` | ● |  |

### DunningExclusionLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `kind` |  | `'exclude' \| 'undo'` | ● |  |
| `reason` |  | `string` |  |  |

### DunningRule

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-dunning.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `DUNNING_RULES` (5건) @ `lib/biz-dunning.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `overdueDays` |  | `number` | ● |  |
| `action` |  | `DunningActionKind = 'reminder-mail' / 'phone-list' / 'suspend' / 'keep-active'` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |

### ElectronicVoucherObservation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizCouponStore` (localStorage: `biz-coupons`) |
| 피참조 | [CouponPipelineState](#couponpipelinestate) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `externalRecordId` | 外部記録ID | `string` | ● | DB 사전 `external_record_id` |
| `pipelineKey` |  | `string` | ● |  |
| `matchedBy` |  | `'voucher-number' \| 'member-day-face'` | ● |  |
| `faceValueYen` |  | `number` | ● |  |
| `expectedFaceValueYen` |  | `number` | ● |  |
| `externalStatus` |  | `ElectronicVoucherExternalStatus = '提出済' / '電子側確認済' / '差戻し' / '修正済'` | ● |  |
| `importedAt` |  | `string` | ● |  |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id |  | `string` | ● |  |

### ExternalScopeRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EXTERNAL_SCOPE` (5건) @ `lib/jsox-map.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `area` |  | `string` | ● |  |
| `handling` |  | `string` | ● |  |
| `status` | 状態 | `'対象外（外部管理）' \| '要確認' \| '取込予定'` | ● | DB 사전 `status` |
| `note` | 備考 | `string` | ● | DB 사전 `note` |

### FeeDefinition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/membership-fee.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `FEE_DEFINITIONS` (3건) @ `lib/membership-fee.ts` |
| 차기 DB 후보 (추정) | `fee_definitions` — 일치 컬럼: valid_from, valid_to |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `cycle` |  | `FeeCycle = 'once' / 'yearly' / 'monthly'` | ● |  |
| `amountYen` | 金額（円） | `number` | ● | 화면 `master-versions.ts` |
| `appliesTo` |  | `'membership' \| 'contract-service'` | ● |  |
| `tier` |  | `ServiceTier` |  |  |
| `validFrom` | 有効開始日 | `string` | ● | DB `fee_definitions.valid_from` |
| `validTo` | 有効終了日 | `string` |  | DB `fee_definitions.valid_to` |
| `source` |  | `'dummy'` | ● |  |

### HopepopexptOption

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/hopepopexpt.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `HOPEPOPEXPT_OPTIONS` (7건) @ `lib/hopepopexpt.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `HopepopexptCode = '0' / '1' / '2' / '3' / '4' / '5' / '6'` | ● |  |
| `key` |  | `NominateType = 'NewOK' / 'HistoryNG_CXL' / 'HistoryNG_Return' / 'NameOnlyNG_CXL' / 'NameNG_Return' / 'NameNG_NEW' / 'NEWOnly'` | ● |  |
| `label` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |

### ImportedClearingRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [DocumentLogReceivables](07-communication.md#documentlogreceivables) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoiceId` | 請求書ID | `string` | ● | DB 사전 `invoice_id` |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `invoiceYen` |  | `number` | ● |  |
| `paidYen` |  | `number` | ● |  |
| `balanceYen` |  | `number` | ● |  |
| `externalIds` |  | `string[]` | ● |  |
| `branchNames` |  | `string[]` | ● |  |
| `jobIds` |  | `string[]` | ● |  |

### IncomingPayment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `buildIncomingPayments()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `invoiceName` |  | `string` | ● |  |
| `remitterName` |  | `string` | ● |  |
| `invoiceAmount` |  | `number` | ● |  |
| `paidAmount` |  | `number` | ● |  |
| `channel` |  | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `receivedOn` | 受領日 | `string` | ● | DB 사전 `received_on` |
| `corpContractNo` |  | `string` |  |  |
| `contractFeeLedgerYen` |  | `number` |  |  |

### IntegrationPolicyRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `INTEGRATION_POLICIES` (2건) @ `lib/jsox-map.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `title` |  | `string` | ● |  |
| `policy` |  | `string` | ● |  |
| `source` |  | `string` | ● |  |

### InvoiceAdjustment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/invoice-adjustment.ts` (상속/결합: `Omit<InvoiceAdjustmentInput, 'amountYen'>`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 피참조 | [CooSysOrder](03-order.md#coosysorder), [OrderOverlay](03-order.md#orderoverlay) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `amountYen` |  | `number` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### JournalMappingRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/journal-mapping.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `JOURNAL_MAPPINGS` (13건) @ `lib/journal-mapping.ts` |
| 피참조 | [AccountingFormInput](#accountingforminput), [JournalSummaryInput](#journalsummaryinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `side` | 請求支払区分 | `'sales' \| 'payable'` | ● | DB 사전 `side` |
| `category` |  | `SalesCategory \| PayableCategory` | ● |  |
| `payer` |  | `Payer = 'member' / 'corporate' / 'municipality' / 'facility' / 'coupon-issuer'` |  |  |
| `taxKbn` | 税区分 | `TaxKbn` | ● | 화면 라벨(공통) |
| `account` | 勘定科目 | `string` | ● | 화면 `master-versions.ts` |
| `subAccount` | 補助科目 | `string` |  | 화면 `master-versions.ts` |
| `effectiveFrom` | 適用開始日 | `string` | ● | DB 사전 `effective_from` |
| `provisional` |  | `true` | ● |  |
| `source` |  | `string` | ● |  |

### JournalSummaryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/journal-summary.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `JOURNAL_SUMMARY_CSV_COLUMNS` @ `lib/journal-summary.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` | マッピングコード | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `side` | 請求支払区分 | `'sales' \| 'payable'` | ● | DB 사전 `side` |
| `sideLabel` | 区分 | `'売上' \| '支払'` | ● | 화면 `accounting-export-schema.generated.ts` |
| `company` |  | `AccountingCompany = 'family-care' / 'professional'` | ● |  |
| `companyLabel` | 会社区分 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `integrate` |  | `boolean` | ● |  |
| `integrationLabel` | 連携区分 | `'連携する' \| '連携しない'` | ● | 화면 `accounting-export-schema.generated.ts` |
| `account` | 勘定科目（仮値） | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `subAccount` | 補助科目 | `string` |  | 화면 `accounting-export-schema.generated.ts` |
| `payer` |  | `Payer = 'member' / 'corporate' / 'municipality' / 'facility' / 'coupon-issuer'` |  |  |
| `payerLabel` | 負担者 | `string` | ● | 화면 `accounting-export-schema.generated.ts` |
| `taxKbn` | 税区分 | `TaxKbn` | ● | 화면 `accounting-export-schema.generated.ts` |
| `yen` | 税込金額 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `lineCount` | 明細行数 | `number` | ● | 화면 `accounting-export-schema.generated.ts` |
| `provisional` |  | `boolean` | ● |  |

### JsoxMapRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `JSOX_MAP` (9건) @ `lib/jsox-map.ts`<br>`JSOX_KIND_LABEL` (3건) @ `lib/jsox-map.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `objective` |  | `JsoxObjective` | ● |  |
| `meaning` |  | `string` | ● |  |
| `kind` |  | `'preventive' \| 'detective' \| 'evidence'` | ● |  |
| `screen` |  | `{ label: string; path: string }` | ● |  |
| `basis` |  | `string` | ● |  |

### KintoneApprovalExportRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/kintone-approval.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildKintoneApprovalExportRows()` @ `lib/kintone-approval.ts`<br>`KINTONE_APPROVAL_EXPORT_COLUMNS` (10건) @ `lib/kintone-approval.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `applicationId` | 申請ID | `string` | ● | 화면 `kintone-approval.ts` |
| `externalRef` | 外部参照 | `string` | ● | 화면 `kintone-approval.ts` |
| `kind` | 申請種別 | `string` | ● | 화면 `kintone-approval.ts` |
| `target` | 対象 | `string` | ● | 화면 `kintone-approval.ts` |
| `field` | 項目 | `string` | ● | 화면 `kintone-approval.ts` |
| `from` | 変更前 | `string` | ● | 화면 `kintone-approval.ts` |
| `to` | 変更後 | `string` | ● | 화면 `kintone-approval.ts` |
| `reason` | 理由 | `string` | ● | 화면 `kintone-approval.ts` |
| `requestedBy` | 起票者 | `string` | ● | 화면 `kintone-approval.ts` |
| `requestedAt` | 起票日時 | `string` | ● | 화면 `kintone-approval.ts` |

### MasterTask

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildMasterTasks()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` |  | `string` | ● |  |
| `system` |  | `string` | ● |  |
| `timing` |  | `string` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### MemberRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `StatusTransitionInput`, `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildMemberRequests()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requestType` | 依頼種別 | `string` | ● | DB 사전 `request_type` |
| `changeType` |  | `string` | ● |  |
| `receivedOn` | 受領日 | `string` | ● | DB 사전 `received_on` |
| `enrollment` |  | `{ nameKana: string; phone: string; corpContractNo: string; employeeNo: string }` |  |  |
| `channel` |  | `RequestChannel` |  |  |
| `requesterName` |  | `string` |  |  |

### MemberStatusChange

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` (상속/결합: `OperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `reason` |  | `string` |  |  |

### NegativeResolutionRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `how` |  | `'refund' \| 'offset'` | ● |  |
| `refundId` | 返金ID | `string` |  | DB 사전 `refund_id` |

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

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `yearMonth` | 対象月 | `string` | ● | 화면 라벨(공통) |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `rewardCode` 🔗 [RewardKind](#rewardkind).rewardCode | 報酬種別コード | `string \| null` | ● | DB 사전 `reward_code` |
| `memberNo` | 会員番号 | `string \| null` | ● | DB 사전 `member_no` |
| `memberName` |  | `string` |  |  |
| `quantity` |  | `number` | ● |  |
| `amountYen` |  | `number` | ● |  |
| `evidence` |  | `RewardEvidence` |  |  |
| `status` | 状態 | `'draft' \| 'registered'` | ● | DB 사전 `status` |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### OperationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClearedLookup](#clearedlookup), [DocumentLogReceivables](07-communication.md#documentlogreceivables), [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### PaymentErrorCase

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildPaymentErrors()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `amount` |  | `number` | ● |  |
| `reason` |  | `string` | ● |  |
| `channel` |  | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `retriesThisMonth` |  | `number` | ● |  |
| `switchGuided` |  | `boolean` | ● |  |

### PaymentMethodChangeRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 차기 DB 후보 (추정) | `payment_method_change_requests` — 일치 컬럼: reason, requested_at, requested_by, status |
| 피참조 | [AuditSources](09-system.md#auditsources), [ClosingExceptionsInput](#closingexceptionsinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | 화면 `receivable-change-request.ts` |
| `memberName` | 会員名 | `string` | ● | 화면 `receivable-change-request.ts` |
| `from` |  | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `to` |  | `PaymentChannel = 'transfer' / 'credit' / 'direct-debit'` | ● |  |
| `reason` | 申請理由 | `string` | ● | DB `payment_method_change_requests.reason` |
| `requestedAt` | 依頼日時 | `string` | ● | DB `payment_method_change_requests.requested_at` |
| `requestedBy` | 申請者 | `string` | ● | DB `payment_method_change_requests.requested_by` |
| `status` | 状態 | `ReceivableRequestStatus = 'requested' / 'sent-to-vone' / 'completed'` | ● | DB `payment_method_change_requests.status` |

### PaymentMethodEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `buildPaymentMethods()` @ `lib/mock-data-biz.ts` |
| 피참조 | [EffectivePaymentMethodEntry](#effectivepaymentmethodentry) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `kind` |  | `PaymentMethodKind` | ● |  |
| `state` |  | `'有効' \| '登録手続き中' \| 'エラー' \| '有効期限切れ' \| '切替手続き中' \| '未登録'` | ● |  |
| `reflectedAt` | 反映日時 | `string` |  | DB 사전 `reflected_at` |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### PaymentMixBaseline

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-mix.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `PAYMENT_MIX_BASELINE` (5건) @ `lib/payment-mix.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `directDebitPercent` |  | `number` | ● |  |
| `creditPercent` |  | `number` | ● |  |
| `otherPercent` |  | `number` | ● |  |
| `creditMemberCount` |  | `number` | ● |  |
| `provisional` |  | `true` | ● |  |

### PaymentNotification

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-notification.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `usePaymentNotificationStore` (localStorage: `biz-payment-notifications`) |
| 참조 엔티티 | [PaymentNotificationDelivery](#paymentnotificationdelivery) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id |  | `string` | ● |  |
| `kind` |  | `IntegrationKind` | ● |  |
| `importedCount` |  | `number` | ● |  |
| `sentAt` | 送信日時 | `string` | ● | DB 사전 `sent_at` |
| `deliveries` |  | `PaymentNotificationDelivery[]` | ● |  |

### PaymentStopRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 차기 DB 후보 (추정) | `payment_stop_requests` — 일치 컬럼: reason, requested_at, requested_by, status |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` | 種別 | `PaymentStopKind = 'stop' / 're-debit'` | ● | 화면 `payment-stop-request.ts` |
| `channel` |  | `PaymentStopChannel = 'direct-debit' / 'credit'` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | 화면 `payment-stop-request.ts` |
| `memberName` | 会員名 | `string` | ● | 화면 `payment-stop-request.ts` |
| `targetMonth` | 対象月 | `string` | ● | 화면 `payment-stop-request.ts` |
| `amountYen` | 金額 | `number` | ● | 화면 `payment-stop-request.ts` |
| `reason` | 停止理由 | `string` | ● | DB `payment_stop_requests.reason` |
| `sourceReference` |  | `string` | ● |  |
| `requestedAt` | 依頼日時 | `string` | ● | DB `payment_stop_requests.requested_at` |
| `requestedBy` | 依頼者 | `string` | ● | DB `payment_stop_requests.requested_by` |
| `status` | 状態 | `PaymentStopStatus = 'requested' / 'sent' / 'completed'` | ● | DB `payment_stop_requests.status` |

### PaymentStopRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPaymentStopRows()` @ `lib/payment-stop-request.ts`<br>`PAYMENT_STOP_CSV_COLUMNS` (11건) @ `lib/payment-stop-request.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requestId` | 申請番号 | `string` | ● | 화면 `payment-stop-request.ts` |
| `destination` | 出し先 | `string` | ● | 화면 `payment-stop-request.ts` |
| `kind` | 種別 | `string` | ● | 화면 `payment-stop-request.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `payment-stop-request.ts` |
| `memberName` | 会員名 | `string` | ● | 화면 `payment-stop-request.ts` |
| `targetMonth` | 対象月 | `string` | ● | 화면 `payment-stop-request.ts` |
| `amountYen` | 金額 | `number` | ● | 화면 `payment-stop-request.ts` |
| `reason` | 理由 | `string` | ● | 화면 `payment-stop-request.ts` |
| `reference` | 元番号 | `string` | ● | 화면 `payment-stop-request.ts` |
| `requestedAt` | 申請日時 | `string` | ● | 화면 `payment-stop-request.ts` |
| `status` | 状態 | `string` | ● | 화면 `payment-stop-request.ts` |

### PayoutJudgmentRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/payout-summary.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPayoutJudgments()` @ `lib/payout-summary.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `PayoutJudgmentKind = 'missing-hourly-wage' / 'direct-transport'` | ● |  |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `companyLabel` | 会社区分 | `string` | ● | 화면 라벨(공통) |
| `detail` |  | `string` | ● |  |
| `amountYen` |  | `number` | ● |  |

### PeriodOperationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### ReceiptRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildReceiptRequests()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `amount` |  | `number` | ● |  |
| `cleared` |  | `boolean` | ● |  |
| `delivery` |  | `ReceiptDelivery = 'mypage' / 'mail-post' / 'email' / 'custom-payee'` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### RedBlackPair

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-red-black.ts` (상속/결합: `RedBlackInput`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useBizRedBlackStore` (localStorage: `biz-red-black`) |
| 피참조 | [AuditSources](09-system.md#auditsources), [RedBlackLedger](#redblackledger), [AccountingFormInput](#accountingforminput), [LegacyPair](#legacypair) |
| ID 참조 (추정) | `approvalId` → [ApprovalRequest](09-system.md#approvalrequest).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `redYen` |  | `number` |  |  |
| `blackYen` |  | `number` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `approvalId` 🔗 [ApprovalRequest](09-system.md#approvalrequest).id |  | `string` | ● |  |

### RefundRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizReceivablesStore` (localStorage: `biz-receivables`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | 화면 `receivable-change-request.ts` |
| `memberName` | 会員名 | `string` | ● | 화면 `receivable-change-request.ts` |
| `amountYen` | 返金額 | `number` | ● | 화면 `receivable-change-request.ts` |
| `cause` |  | `SalesCorrectionCause = 'payment-error' / 'overbilling' / 'coupon-missed' / 'expired-ticket'` | ● |  |
| `sourceReference` |  | `string` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `requestedAt` | 依頼日時 | `string` | ● | 화면 `receivable-change-request.ts` |
| `refundDueOn` |  | `string` | ● |  |
| `requestedBy` | 依頼者 | `string` | ● | DB 사전 `requested_by` |
| `status` | 状態 | `ReceivableRequestStatus = 'requested' / 'sent-to-vone' / 'completed'` | ● | 화면 `receivable-change-request.ts` |

### ReportCancellationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |
| 참조 엔티티 | [ReportConfirmationRecord](#reportconfirmationrecord) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `month` |  | `string` | ● |  |
| `kind` |  | `'preliminary' \| 'final'` | ● |  |
| `reason` |  | `string` |  |  |
| `original` |  | `ReportConfirmationRecord` | ● |  |

### RewardKind

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/reward-master.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 목업 데이터 | `REWARD_KINDS` (22건) @ `lib/reward-master.ts` |
| 차기 DB 후보 (추정) | `reward_kinds` — 일치 컬럼: reward_code, name, category, amount |
| ID로 피참조 (추정) | [OffOrderRewardLine](#offorderrewardline).rewardCode, [RewardLineAuditRecord](#rewardlineauditrecord).rewardCode, [WorkAttribute](06-master.md#workattribute).rewardCode — [관계 목록](12-relations.md#rewardkind-rewardcode) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `rewardCode` | 報酬種別コード | `string` | ● | DB `reward_kinds.reward_code` |
| `name` | 報酬種別名 | `string` | ● | DB `reward_kinds.name` |
| `category` | 報酬分類 | `RewardCategory = 'allowance' / 'incentive' / 'standby' / 'travel' / 'training' / 'deduction' / 'zero'` | ● | DB `reward_kinds.category` |
| `condition` | 適用条件 | `string` | ● | DB 사전 `condition` |
| `amount` | 報酬金額 | `RewardAmount` | ● | DB `reward_kinds.amount` |
| `period` |  | `string` |  |  |
| `evidence` |  | `RewardEvidenceKind = 'orders' / 'application' / 'decline' / 'training' / 'referral' / 'team-decision' / 'none'` | ● |  |
| `origin` |  | `'xlsx' \| 'added'` | ● |  |
| `source` |  | `'xlsx' \| 'transcribed-estimate'` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### RewardLineAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/reward-lines.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useRewardLinesStore` (localStorage: `biz-reward-lines`) |
| 참조 엔티티 | [OffOrderRewardLine](#offorderrewardline) |
| 피참조 | [AuditSources](09-system.md#auditsources) |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode<br>`rewardCode` → [RewardKind](#rewardkind).rewardCode<br>`jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `lineId` | 請求明細ID | `string` | ● | DB 사전 `line_id` |
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `rewardCode` 🔗 [RewardKind](#rewardkind).rewardCode | 報酬種別コード | `string \| null` | ● | DB 사전 `reward_code` |
| `amountYen` |  | `number` | ● |  |
| `yearMonth` | 対象月 | `string` | ● | 화면 라벨(공통) |
| `status` | 状態 | `OffOrderRewardLine['status']` | ● | DB 사전 `status` |
| `source` |  | `'entry' \| 'csv'` | ● |  |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id |  | `string` |  |  |
| `evidenceRefs` |  | `string[]` | ● |  |

### SeatOverageCharge

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 피참조 | [AddresseeInvoice](#addresseeinvoice), [CalcMasters](06-master.md#calcmasters) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `members` |  | `number` | ● |  |
| `unitYen` |  | `number` | ● |  |
| `totalYen` |  | `number` | ● |  |

### SegmentProgress

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildSegmentProgress()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `segmentName` |  | `string` | ● |  |
| `targetCount` |  | `number` | ● |  |
| `doneCount` |  | `number` | ● |  |
| `deadline` |  | `string` | ● |  |
| `owner` |  | `string` | ● |  |

### SnapshotConfirmationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-period-store.ts` (상속/결합: `PeriodOperationRecord`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizPeriodStore` (localStorage: `biz-period`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `salesYen` |  | `number` | ● |  |
| `paymentYen` |  | `number` | ● |  |

### UnpaidMember

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-biz.ts` (상속/결합: `BizMemberRef`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildUnpaidMembers()` @ `lib/mock-data-biz.ts` |
| 피참조 | [MemberMoneySources](01-member.md#membermoneysources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `unpaidMonths` | 未入金月数 | `number` | ● | 화면 `biz-saved-views.ts` |
| `unpaidAmount` | 未入金額 | `number` | ● | 화면 `biz-saved-views.ts` |
| `hasServiceCharge` |  | `boolean` | ● |  |
| `responded` | 督促への反応 | `boolean` | ● | 화면 `biz-saved-views.ts` |
| `statusCode` | 会員状態 | `string` | ● | 화면 `biz-saved-views.ts` |

### VoneChangeRequestRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildVoneChangeRequestRows()` @ `lib/receivable-change-request.ts`<br>`VONE_CHANGE_REQUEST_COLUMNS` (10건) @ `lib/receivable-change-request.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requestId` | 依頼番号 | `string` | ● | 화면 `receivable-change-request.ts` |
| `requestType` | 依頼種別 | `'返金' \| '回収方法変更'` | ● | 화면 `receivable-change-request.ts` |
| `memberNo` | 会員番号 | `string` | ● | 화면 `receivable-change-request.ts` |
| `memberName` | 会員名 | `string` | ● | 화면 `receivable-change-request.ts` |
| `amountYen` | 返金額 | `number \| ''` | ● | 화면 `receivable-change-request.ts` |
| `requestedChange` | 依頼内容 | `string` | ● | 화면 `receivable-change-request.ts` |
| `reference` | 元番号 | `string` | ● | 화면 `receivable-change-request.ts` |
| `requestedAt` | 依頼日時 | `string` | ● | 화면 `receivable-change-request.ts` |
| `dueOn` | 返金予定日 | `string` | ● | 화면 `receivable-change-request.ts` |
| `status` | 状態 | `string` | ● | 화면 `receivable-change-request.ts` |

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
