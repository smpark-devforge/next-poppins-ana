# 코드 카탈로그 — 청구·입금·정산 (請求/入金/精算)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **97개** (열거형 66 · 상수 배열 1 · 인라인 30) · 라벨 있음 42 · DB CHECK 후보 있음 12

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [AccountingBranchNo](#accountingbranchno) | 열거형 타입 | 0, 1, 2 |  | — |
| [AccountingCompany](#accountingcompany) | 열거형 타입 | family-care, professional | ○ | — |
| [AccountingDestination](#accountingdestination) | 열거형 타입 | tkc, v-one |  | — |
| [AccountingFormTransaction](#accountingformtransaction) | 열거형 타입 | sales-correction, system-external-sale |  | — |
| [AdjustmentKind](#adjustmentkind) | 열거형 타입 | irregular, correction, future |  | — |
| [AgeEvaluationBasis](#ageevaluationbasis) | 열거형 타입 | use-date, birth-month, fiscal-year-end | ○ | — |
| [AgeLimitResult](#agelimitresult) | 열거형 타입 | ok, exceeded, exempt-by-sibling | ○ | — |
| [AnnualFeeNoticeStage](#annualfeenoticestage) | 열거형 타입 | advance, billing | ○ | — |
| [BillingInfoField](#billinginfofield) | 열거형 타입 | name, address | ○ | — |
| [BillingPanel](#billingpanel) | 열거형 타입 | corp-notices, pending |  | — |
| [BillingRoundCode](#billingroundcode) | 열거형 타입 | 1, 2 |  | — |
| [BillingUnitCode](#billingunitcode) | 열거형 타입 | 1, 2, 3, 4 |  | — |
| [BizDivision](#bizdivision) | 열거형 타입 | childcare, silver |  | — |
| [ChangeRoute](#changeroute) | 열거형 타입 | self-service, coordinator-relay | ○ | — |
| [ClearMode](#clearmode) | 열거형 타입 | auto, manual |  | `payment_applications.method` |
| [ClosingActionStatus](#closingactionstatus) | 열거형 타입 | ready, running, done, no-permission, blocked | ○ | — |
| [ClosingScenario](#closingscenario) | 열거형 타입 | blocked, ready, running, done, other-division, no-permission |  | — |
| [CollectionAction](#collectionaction) | 열거형 타입 | none, remind, suspend, keep-active | ○ | — |
| [CorrectionClass](#correctionclass) | 열거형 타입 | error_correction, consideration_return | ○ | `invoice_lines.correction_class` |
| [CorrectionDocumentKind](#correctiondocumentkind) | 열거형 타입 | credit_note, debit_note | ○ | `invoices.document_kind` |
| [CouponAmountKind](#couponamountkind) | 열거형 타입 | input, zero, fixed |  | — |
| [CouponMedium](#couponmedium) | 열거형 타입 | paper, electronic, both |  | `coupon_types.medium` |
| [CouponMediumKind](#couponmediumkind) | 열거형 타입 | paper, electronic | ○ | `coupon_receipts.medium` |
| [CouponPipelineState](#couponpipelinestate) | 열거형 타입 | planned, awaiting-report, awaiting-photo, awaiting-match, awaiting-confirmation, confirmed … (7) | ○ | — |
| [DiscrepancyKind](#discrepancykind) | 열거형 타입 | overwritten-zero, excess, shortage, missing, check, no-report … (9) |  | — |
| [DunningActionKind](#dunningactionkind) | 열거형 타입 | reminder-mail, phone-list, suspend, keep-active | ○ | — |
| [ElectronicVoucherExternalStatus](#electronicvoucherexternalstatus) | 열거형 타입 | 提出済, 電子側確認済, 差戻し, 修正済 |  | — |
| [FeeCycle](#feecycle) | 열거형 타입 | once, yearly, monthly | ○ | `fee_definitions.billing_cycle` |
| [HopepopexptCode](#hopepopexptcode) | 열거형 타입 | 0, 1, 2, 3, 4, 5 … (7) |  | — |
| [InvoiceAdjustmentKind](#invoiceadjustmentkind) | 열거형 타입 | other-taxed, fee, discount, off-system | ○ | — |
| [InvoiceLayer](#invoicelayer) | 열거형 타입 | 個人, 法人内個人, 法人, 施設 |  | — |
| [InvoiceStatus](#invoicestatus) | 열거형 타입 | estimated, issued, partial, paid, overdue | ○ | — |
| [IssueMethod](#issuemethod) | 열거형 타입 | system, system-edited, manual, none, suspended, transferred | ○ | — |
| [IssuerPaymentStatus](#issuerpaymentstatus) | 열거형 타입 | open, cleared |  | — |
| [LineRole](#linerole) | 열거형 타입 | normal, reversal, rebook |  | `invoice_lines.line_role` |
| [MatchResult](#matchresult) | 열거형 타입 | auto, name-mismatch, amount-short, amount-over, unmatched | ○ | — |
| [NominateType](#nominatetype) | 열거형 타입 | NewOK, HistoryNG_CXL, HistoryNG_Return, NameOnlyNG_CXL, NameNG_Return, NameNG_NEW … (7) |  | — |
| [OffOrderRewardLineIssue](#offorderrewardlineissue) | 열거형 타입 | unknown-kind, missing-evidence, negative-without-deduction, amount-mismatch | ○ | — |
| [OffSystemSaleKind](#offsystemsalekind) | 열거형 타입 | enrollment-fee, annual-fee, monthly-fee, trial-fee, visitor-fee, corporate-contract-fee … (8) | ○ | — |
| [PaperArrivalState](#paperarrivalstate) | 열거형 타입 | not-arrived, arrived, discrepancy | ○ | — |
| [PayableCategory](#payablecategory) | 열거형 타입 | contractor-fee, deduction, transport, advance | ○ | — |
| [PayeeTarget](#payeetarget) | 열거형 타입 | member-linked, incentive-account | ○ | — |
| [Payer](#payer) | 열거형 타입 | member, corporate, municipality, facility, coupon-issuer | ○ | — |
| [PaygentResult](#paygentresult) | 열거형 타입 | success, failed |  | — |
| [PaygentTiming](#paygenttiming) | 열거형 타입 | batch-16, batch-month-end, on-demand | ○ | — |
| [PaymentChannel](#paymentchannel) | 열거형 타입 | transfer, credit, direct-debit | ○ | `payment_method_change_requests.requested_method` |
| [PaymentErrorActionKind](#paymenterroractionkind) | 열거형 타입 | retry, switch-to-transfer, confirm-on-20th | ○ | — |
| [PaymentErrorChannel](#paymenterrorchannel) | 열거형 타입 | credit, direct-debit, transfer |  | `payment_method_change_requests.requested_method` |
| [PaymentErrorNextStep](#paymenterrornextstep) | 열거형 타입 | request-card-reregistration, request-self-payment, request-debit-retry-or-transfer, request-transfer-payment, switch-to-transfer, suspend-candidate … (7) | ○ | — |
| [PaymentNotificationChannel](#paymentnotificationchannel) | 열거형 타입 | portal, email |  | — |
| [PaymentStopChannel](#paymentstopchannel) | 열거형 타입 | direct-debit, credit | ○ | — |
| [PaymentStopKind](#paymentstopkind) | 열거형 타입 | stop, re-debit |  | — |
| [PaymentStopStatus](#paymentstopstatus) | 열거형 타입 | requested, sent, completed | ○ | — |
| [PayoutJudgmentKind](#payoutjudgmentkind) | 열거형 타입 | missing-hourly-wage, direct-transport | ○ | — |
| [PayoutStaffRole](#payoutstaffrole) | 열거형 타입 | ナニー, ケアスタッフ |  | — |
| [PeriodAttribution](#periodattribution) | 열거형 타입 | prior-month, current-month | ○ | — |
| [PeriodExceptionKind](#periodexceptionkind) | 열거형 타입 | result-missing, billing-info, payout-account, w-nanny, data-rule, coupon-pending … (9) | ○ | — |
| [ReceiptDelivery](#receiptdelivery) | 열거형 타입 | mypage, mail-post, email, custom-payee | ○ | — |
| [ReceivableRequestStatus](#receivablerequeststatus) | 열거형 타입 | requested, sent-to-vone, completed | ○ | — |
| [RedBlackMode](#redblackmode) | 열거형 타입 | rebook, cancel, add-black | ○ | — |
| [ReminderMethod](#remindermethod) | 열거형 타입 | mail, phone |  | — |
| [RewardCategory](#rewardcategory) | 열거형 타입 | allowance, incentive, standby, travel, training, deduction … (7) | ○ | — |
| [RewardEvidenceKind](#rewardevidencekind) | 열거형 타입 | orders, application, decline, training, referral, team-decision … (7) | ○ | — |
| [SalesCategory](#salescategory) | 열거형 타입 | service-fee, corp-contract-fee, membership-fee, transport, advance | ○ | — |
| [SwitchStatus](#switchstatus) | 열거형 타입 | not-contacted, contacted, awaiting-registration, done | ○ | — |
| [Weekday](#weekday) | 열거형 타입 | 0, 1, 2, 3, 4, 5 … (7) |  | — |
| [MEMBERSHIP_FEE_KINDS](#membership-fee-kinds) | 상수 배열 | enrollment-fee, annual-fee, monthly-fee |  | — |
| [AccountingFormRow.destinationLabel](#inline-accountingformrow-destinationlabel) | 인라인(필드 직접 정의) | TKC, V-one |  | — |
| [AccountingFormRow.mappingMethod](#inline-accountingformrow-mappingmethod) | 인라인(필드 직접 정의) | auto, inherited |  | `accounting_export_lines.mapping_method` |
| [AccountingFormRow.transactionLabel](#inline-accountingformrow-transactionlabel) | 인라인(필드 직접 정의) | 売上訂正, システム外売上 |  | — |
| [CarryoverLine.role](#inline-carryoverline-role) | 인라인(필드 직접 정의) | red, black |  | — |
| [ClosingHistoryRow.status](#inline-closinghistoryrow-status) | 인라인(필드 직접 정의) | 実行待ち, 完了 |  | — |
| [CorrectionDocument.form](#inline-correctiondocument-form) | 인라인(필드 직접 정의) | note, next-invoice |  | — |
| [CouponPipelineRow.confirmedBy](#inline-couponpipelinerow-confirmedby) | 인라인(필드 직접 정의) | cdn, e-voucher |  | — |
| [CouponPipelineRow.origin](#inline-couponpipelinerow-origin) | 인라인(필드 직접 정의) | planned, adhoc |  | `coupon_receipts.receipt_origin` |
| [DataExtractRequest.tool](#inline-dataextractrequest-tool) | 인라인(필드 직접 정의) | DataSpider, SQL直接抽出 |  | — |
| [DunningExclusionLogEntry.kind](#inline-dunningexclusionlogentry-kind) | 인라인(필드 직접 정의) | exclude, undo |  | — |
| [ElectronicVoucherObservation.matchedBy](#inline-electronicvoucherobservation-matchedby) | 인라인(필드 직접 정의) | voucher-number, member-day-face |  | — |
| [ExternalScopeRow.status](#inline-externalscoperow-status) | 인라인(필드 직접 정의) | 対象外（外部管理）, 要確認, 取込予定 |  | — |
| [FeeDefinition.appliesTo](#inline-feedefinition-appliesto) | 인라인(필드 직접 정의) | membership, contract-service |  | — |
| [JournalMappingRow.side](#inline-journalmappingrow-side) | 인라인(필드 직접 정의) | sales, payable |  | — |
| [JournalSummaryRow.integrationLabel](#inline-journalsummaryrow-integrationlabel) | 인라인(필드 직접 정의) | 連携する, 連携しない |  | — |
| [JournalSummaryRow.sideLabel](#inline-journalsummaryrow-sidelabel) | 인라인(필드 직접 정의) | 売上, 支払 |  | — |
| [JsoxMapRow.kind](#inline-jsoxmaprow-kind) | 인라인(필드 직접 정의) | preventive, detective, evidence | ○ | — |
| [NegativeAmountItem.side](#inline-negativeamountitem-side) | 인라인(필드 직접 정의) | billing, payment |  | — |
| [NegativeResolutionRecord.how](#inline-negativeresolutionrecord-how) | 인라인(필드 직접 정의) | refund, offset |  | — |
| [OffOrderRewardLine.status](#inline-offorderrewardline-status) | 인라인(필드 직접 정의) | draft, registered |  | — |
| [OffSystemSale.paidBy](#inline-offsystemsale-paidby) | 인라인(필드 직접 정의) | transfer, welbox |  | — |
| [OrderInvoiceRow.adminTab](#inline-orderinvoicerow-admintab) | 인라인(필드 직접 정의) | invoice, invoice-corp |  | — |
| [PaymentMethodEntry.state](#inline-paymentmethodentry-state) | 인라인(필드 직접 정의) | 有効, 登録手続き中, エラー, 有効期限切れ, 切替手続き中, 未登録 |  | — |
| [ReceiptIssueRecord.kind](#inline-receiptissuerecord-kind) | 인라인(필드 직접 정의) | sibling, fee |  | — |
| [ReportCancellationRecord.kind](#inline-reportcancellationrecord-kind) | 인라인(필드 직접 정의) | preliminary, final | ○ | `invoice_documents.document_stage` |
| [ResolveBillingRateParams.pricedBy](#inline-resolvebillingrateparams-pricedby) | 인라인(필드 직접 정의) | poppins, municipality |  | — |
| [RewardKind.origin](#inline-rewardkind-origin) | 인라인(필드 직접 정의) | xlsx, added |  | — |
| [RewardKind.source](#inline-rewardkind-source) | 인라인(필드 직접 정의) | xlsx, transcribed-estimate |  | — |
| [RewardLineAuditRecord.source](#inline-rewardlineauditrecord-source) | 인라인(필드 직접 정의) | entry, csv |  | — |
| [VoneChangeRequestRow.requestType](#inline-vonechangerequestrow-requesttype) | 인라인(필드 직접 정의) | 返金, 回収方法変更 |  | — |

## 상세

<a id="accountingbranchno"></a>

### AccountingBranchNo

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 3 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).branchNo |

| 코드값 |
|---|
| `0` |
| `1` |
| `2` |

<a id="accountingcompany"></a>

### AccountingCompany

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/accounting-company.ts` |
| 값 수 | 2 |
| 사용 필드 | [RedBlackInput](../data-catalog/05-billing.md#redblackinput).company, [ApprovedBlackLine](../data-catalog/05-billing.md#approvedblackline).company, [SystemExternalSale](../data-catalog/05-billing.md#systemexternalsale).company, [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).company, [CorrectionDocument](../data-catalog/05-billing.md#correctiondocument).company, [JournalSummaryRow](../data-catalog/05-billing.md#journalsummaryrow).company, [PlanContract](../data-catalog/04-corporate.md#plancontract).accountingCompany, [OffSystemSale](../data-catalog/05-billing.md#offsystemsale).company, [PayoutSummaryRow](../data-catalog/05-billing.md#payoutsummaryrow).company, [ProductRow](../data-catalog/06-master.md#productrow).accountingCompany |
| 라벨 맵 | `ACCOUNTING_COMPANY_LABEL` @ `lib/accounting-company.ts` |

| 코드값 | 표시명 (ACCOUNTING_COMPANY_LABEL) |
|---|---|
| `family-care` | ポピンズファミリーケア |
| `professional` | ポピンズプロフェッショナル |

<a id="accountingdestination"></a>

### AccountingDestination

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).destination |

| 코드값 |
|---|
| `tkc` |
| `v-one` |

<a id="accountingformtransaction"></a>

### AccountingFormTransaction

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).transaction |

| 코드값 |
|---|
| `sales-correction` |
| `system-external-sale` |

<a id="adjustmentkind"></a>

### AdjustmentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-adjustment.ts` |
| 값 수 | 3 |
| 사용 필드 | [AdjustmentRoute](../data-catalog/05-billing.md#adjustmentroute).kind |

| 코드값 |
|---|
| `irregular` |
| `correction` |
| `future` |

<a id="ageevaluationbasis"></a>

### AgeEvaluationBasis

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 값 수 | 3 |
| 사용 필드 | [EligibilityEndInput](../data-catalog/05-billing.md#eligibilityendinput).basis, [UpcomingBreach](../data-catalog/05-billing.md#upcomingbreach).basis, [CorporateContract](../data-catalog/05-billing.md#corporatecontract).ageEvaluationBasis, [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).ageEvaluationBasis, [CorporateContractTerms](../data-catalog/04-corporate.md#corporatecontractterms).ageEvaluationBasis |
| 라벨 맵 | `AGE_EVALUATION_BASIS_LABEL` @ `lib/biz-membership.ts`<br>`AGE_EVALUATION_BASIS_NOTE` @ `lib/biz-membership.ts` |

| 코드값 | 표시명 (AGE_EVALUATION_BASIS_LABEL) | AGE_EVALUATION_BASIS_NOTE |
|---|---|---|
| `use-date` | 利用日時点 | 誕生日を迎えた日から利用できません |
| `birth-month` | 誕生月まで | 誕生月のあいだは利用でき、翌月から利用できません |
| `fiscal-year-end` | 年度末まで | 年度内に上限を超えても、その年度末までは利用できます |

<a id="agelimitresult"></a>

### AgeLimitResult

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 값 수 | 3 |
| 라벨 맵 | `AGE_LIMIT_LABEL` @ `lib/biz-membership.ts` |

| 코드값 | 표시명 (AGE_LIMIT_LABEL) |
|---|---|
| `ok` | 利用可 |
| `exceeded` | 上限超過 |
| `exempt-by-sibling` | 兄弟条件で利用可 |

<a id="annualfeenoticestage"></a>

### AnnualFeeNoticeStage

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/membership-fee.ts` |
| 값 수 | 2 |
| 사용 필드 | [AnnualFeeNoticeTarget](../data-catalog/05-billing.md#annualfeenoticetarget).stage |
| 라벨 맵 | `TEMPLATE_OF_ANNUAL_FEE_STAGE` @ `lib/customer-contact.ts`<br>`ANNUAL_FEE_NOTICE_STAGE_LABEL` @ `lib/membership-fee.ts` |

| 코드값 | 표시명 (TEMPLATE_OF_ANNUAL_FEE_STAGE) | ANNUAL_FEE_NOTICE_STAGE_LABEL |
|---|---|---|
| `advance` | annual-fee-advance | 2 か月前のお知らせ |
| `billing` | annual-fee-billing | 請求前のお知らせ |

<a id="billinginfofield"></a>

### BillingInfoField

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/billing-info.ts` |
| 값 수 | 2 |
| 사용 필드 | [InvalidBillingMember](../data-catalog/05-billing.md#invalidbillingmember).missing |
| 라벨 맵 | `BILLING_INFO_FIELD_LABEL` @ `lib/billing-info.ts` |

| 코드값 | 표시명 (BILLING_INFO_FIELD_LABEL) |
|---|---|
| `name` | 宛名 |
| `address` | 送付先の住所 |

<a id="billingpanel"></a>

### BillingPanel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-billing-system.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `corp-notices` |
| `pending` |

<a id="billingroundcode"></a>

### BillingRoundCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/billing-rate.ts` |
| 값 수 | 2 |
| 사용 필드 | [BillingRateRow](../data-catalog/05-billing.md#billingraterow).reqround, [BizPricingRow](../data-catalog/05-billing.md#bizpricingrow).reqround |

| 코드값 |
|---|
| `1` |
| `2` |

<a id="billingunitcode"></a>

### BillingUnitCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/billing-rate.ts` |
| 값 수 | 4 |
| 사용 필드 | [BillingRateRow](../data-catalog/05-billing.md#billingraterow).requnit, [BizPricingRow](../data-catalog/05-billing.md#bizpricingrow).requnit |

| 코드값 |
|---|
| `1` |
| `2` |
| `3` |
| `4` |

<a id="bizdivision"></a>

### BizDivision

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-closing.ts` |
| 값 수 | 2 |
| 사용 필드 | [IncompleteOrder](../data-catalog/05-billing.md#incompleteorder).division, [InvalidBillingMember](../data-catalog/05-billing.md#invalidbillingmember).division, [WNannyIncompleteOrder](../data-catalog/05-billing.md#wnannyincompleteorder).division, [InvalidPaymentEmployee](../data-catalog/05-billing.md#invalidpaymentemployee).division, [ClosingExceptionsInput](../data-catalog/05-billing.md#closingexceptionsinput).division |

| 코드값 |
|---|
| `childcare` |
| `silver` |

<a id="changeroute"></a>

### ChangeRoute

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-membership.ts` |
| 값 수 | 2 |
| 라벨 맵 | `CHANGE_ROUTE_LABEL` @ `lib/biz-membership.ts` |

| 코드값 | 표시명 (CHANGE_ROUTE_LABEL) |
|---|---|
| `self-service` | マイページで本人が変更 |
| `coordinator-relay` | コーディネーター経由（処理連絡票で業務管理が変更） |

<a id="clearmode"></a>

### ClearMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [ClearedPaymentRecord](../data-catalog/05-billing.md#clearedpaymentrecord).mode |
| 차기 DB CHECK 후보 (추정) | `payment_applications.method` (充当方法) — 일치 2/2, 유사도 1<br>`accounting_export_lines.mapping_method` (科目付与方法) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(payment_applications.method) |
|---|---|
| `auto` | ○ |
| `manual` | ○ |

<a id="closingactionstatus"></a>

### ClosingActionStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-closing.ts` |
| 값 수 | 5 |
| 사용 필드 | [ClosingState](../data-catalog/05-billing.md#closingstate).status |
| 라벨 맵 | `CLOSING_STATUS_MESSAGE` @ `lib/biz-closing.ts` |

| 코드값 | 표시명 (CLOSING_STATUS_MESSAGE) |
|---|---|
| `ready` | 当月請求を締める |
| `running` | 当月の締処理を実行中です |
| `done` | 当月の締め処理は完了しました |
| `no-permission` | 締め処理を実施する権限が有りません |
| `blocked` | 解消が必要なエラーがあるため締められません |

<a id="closingscenario"></a>

### ClosingScenario

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 값 수 | 6 |
| 사용 필드 | [ClosingExceptionsInput](../data-catalog/05-billing.md#closingexceptionsinput).scenario |

| 코드값 |
|---|
| `blocked` |
| `ready` |
| `running` |
| `done` |
| `other-division` |
| `no-permission` |

<a id="collectionaction"></a>

### CollectionAction

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-receivables.ts` |
| 값 수 | 4 |
| 사용 필드 | [CollectionJudgement](../data-catalog/05-billing.md#collectionjudgement).action |
| 라벨 맵 | `COLLECTION_ACTION_LABEL` @ `lib/biz-receivables.ts` |

| 코드값 | 표시명 (COLLECTION_ACTION_LABEL) |
|---|---|
| `none` | 対応不要 |
| `remind` | 督促 |
| `suspend` | 強制休会 |
| `keep-active` | 継続扱い |

<a id="correctionclass"></a>

### CorrectionClass

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [RedBlackInput](../data-catalog/05-billing.md#redblackinput).correctionClass, [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).correctionClass |
| 라벨 맵 | `CORRECTION_CLASS_LABEL` @ `lib/biz-red-black.ts` |
| 차기 DB CHECK 후보 (추정) | `invoice_lines.correction_class` (訂正区分 [仮置き]) — 일치 2/2, 유사도 1 |

| 코드값 | 표시명 (CORRECTION_CLASS_LABEL) | DB(invoice_lines.correction_class) |
|---|---|---|
| `error_correction` | 請求の誤り | ○ |
| `consideration_return` | 対価の返還等 | ○ |

<a id="correctiondocumentkind"></a>

### CorrectionDocumentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 값 수 | 2 |
| 사용 필드 | [CorrectionDocument](../data-catalog/05-billing.md#correctiondocument).kind |
| 라벨 맵 | `CORRECTION_DOCUMENT_KIND_LABEL` @ `lib/corrected-invoice.ts`<br>`DOCUMENT_NO_PREFIX` @ `lib/corrected-invoice.ts` |
| 차기 DB CHECK 후보 (추정) | `invoices.document_kind` (書類種類区分 [仮置き]) — 일치 2/3, 유사도 0.67 |

| 코드값 | 표시명 (CORRECTION_DOCUMENT_KIND_LABEL) | DOCUMENT_NO_PREFIX | DB(invoices.document_kind) |
|---|---|---|---|
| `credit_note` | 貸方票 | CN | ○ |
| `debit_note` | 借方票 | DN | ○ |

DB에만 있는 값: `invoice`

<a id="couponamountkind"></a>

### CouponAmountKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/coupon-master.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `input` |
| `zero` |
| `fixed` |

<a id="couponmedium"></a>

### CouponMedium

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-coupon.ts` |
| 값 수 | 3 |
| 사용 필드 | [CouponType](../data-catalog/05-billing.md#coupontype).medium |
| 차기 DB CHECK 후보 (추정) | `coupon_types.medium` (媒体区分) — 일치 3/3, 유사도 1<br>`coupon_receipts.medium` (媒体区分) — 일치 2/2, 유사도 0.67 |

| 코드값 | DB(coupon_types.medium) |
|---|---|
| `paper` | ○ |
| `electronic` | ○ |
| `both` | ○ |

<a id="couponmediumkind"></a>

### CouponMediumKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/coupon-medium.ts` |
| 값 수 | 2 |
| 사용 필드 | [CouponPipelineRow](../data-catalog/05-billing.md#couponpipelinerow).medium |
| 라벨 맵 | `COUPON_MEDIUM_LABEL` @ `lib/coupon-medium.ts` |
| 차기 DB CHECK 후보 (추정) | `coupon_receipts.medium` (媒体区分) — 일치 2/2, 유사도 1<br>`coupon_types.medium` (媒体区分) — 일치 2/3, 유사도 0.67 |

| 코드값 | 표시명 (COUPON_MEDIUM_LABEL) | DB(coupon_receipts.medium) |
|---|---|---|
| `paper` | 紙 | ○ |
| `electronic` | 電子 | ○ |

<a id="couponpipelinestate"></a>

### CouponPipelineState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 값 수 | 7 |
| 사용 필드 | [CouponPipelineRow](../data-catalog/05-billing.md#couponpipelinerow).state |
| 라벨 맵 | `COUPON_PIPELINE_STATE_LABEL` @ `lib/coupon-pipeline.ts` |

| 코드값 | 표시명 (COUPON_PIPELINE_STATE_LABEL) |
|---|---|
| `planned` | 予定 |
| `awaiting-report` | 申告待ち |
| `awaiting-photo` | 申告済み（写真待ち） |
| `awaiting-match` | 照合待ち |
| `awaiting-confirmation` | 確定待ち |
| `confirmed` | 確定 |
| `discrepancy` | 予定・実績の不一致 |

<a id="discrepancykind"></a>

### DiscrepancyKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 값 수 | 9 |
| 사용 필드 | [CouponPipelineRow](../data-catalog/05-billing.md#couponpipelinerow).reasonKind |

| 코드값 |
|---|
| `overwritten-zero` |
| `excess` |
| `shortage` |
| `missing` |
| `check` |
| `no-report` |
| `confirm-diff` |
| `voucher-count` |
| `voucher-face` |

<a id="dunningactionkind"></a>

### DunningActionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-dunning.ts` |
| 값 수 | 4 |
| 사용 필드 | [DunningRule](../data-catalog/05-billing.md#dunningrule).action, [DunningLogEntry](../data-catalog/05-billing.md#dunninglogentry).action |
| 라벨 맵 | `DUNNING_ACTION_LABEL` @ `lib/biz-dunning.ts` |

| 코드값 | 표시명 (DUNNING_ACTION_LABEL) |
|---|---|
| `reminder-mail` | 督促メール |
| `phone-list` | 電話督促リスト作成 |
| `suspend` | 強制休会 |
| `keep-active` | 継続扱い（次回利用時にまとめて請求） |

<a id="electronicvoucherexternalstatus"></a>

### ElectronicVoucherExternalStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 값 수 | 4 |
| 사용 필드 | [ElectronicVoucherObservation](../data-catalog/05-billing.md#electronicvoucherobservation).externalStatus |

| 코드값 |
|---|
| `提出済` |
| `電子側確認済` |
| `差戻し` |
| `修正済` |

<a id="feecycle"></a>

### FeeCycle

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/membership-fee.ts` |
| 값 수 | 3 |
| 사용 필드 | [FeeDefinition](../data-catalog/05-billing.md#feedefinition).cycle |
| 라벨 맵 | `FEE_CYCLE_LABEL` @ `lib/membership-fee.ts`<br>`KIND_OF_CYCLE` @ `lib/membership-fee.ts` |
| 차기 DB CHECK 후보 (추정) | `fee_definitions.billing_cycle` (請求周期区分) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (FEE_CYCLE_LABEL) | KIND_OF_CYCLE | DB(fee_definitions.billing_cycle) |
|---|---|---|---|
| `once` | 入会時 1 回 | enrollment-fee | ○ |
| `yearly` | 年 1 回（入会月） | annual-fee | ○ |
| `monthly` | 毎月 | monthly-fee | ○ |

<a id="hopepopexptcode"></a>

### HopepopexptCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/hopepopexpt.ts` |
| 값 수 | 7 |
| 사용 필드 | [HopepopexptOption](../data-catalog/05-billing.md#hopepopexptoption).code |

| 코드값 |
|---|
| `0` |
| `1` |
| `2` |
| `3` |
| `4` |
| `5` |
| `6` |

<a id="invoiceadjustmentkind"></a>

### InvoiceAdjustmentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/invoice-adjustment.ts` |
| 값 수 | 4 |
| 사용 필드 | [InvoiceAdjustmentInput](../data-catalog/05-billing.md#invoiceadjustmentinput).kind |
| 라벨 맵 | `INVOICE_ADJUSTMENT_KIND_LABEL` @ `lib/invoice-adjustment.ts` |

| 코드값 | 표시명 (INVOICE_ADJUSTMENT_KIND_LABEL) |
|---|---|
| `other-taxed` | その他(税込) |
| `fee` | 手数料 |
| `discount` | 値引き（マイナス） |
| `off-system` | システム外追加請求 |

<a id="invoicelayer"></a>

### InvoiceLayer

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-invoices.ts` |
| 값 수 | 4 |
| 사용 필드 | [InvoiceSummary](../data-catalog/05-billing.md#invoicesummary).byLayer, [OrderInvoiceRow](../data-catalog/05-billing.md#orderinvoicerow).layer, [DeliveryCountInput](../data-catalog/07-communication.md#deliverycountinput).invoices |

| 코드값 |
|---|
| `個人` |
| `法人内個人` |
| `法人` |
| `施設` |

<a id="invoicestatus"></a>

### InvoiceStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-invoices.ts` |
| 값 수 | 5 |
| 사용 필드 | [OrderInvoiceRow](../data-catalog/05-billing.md#orderinvoicerow).status, [MemberMonthlyInvoice](../data-catalog/05-billing.md#membermonthlyinvoice).status |
| 라벨 맵 | `INVOICE_STATUS_LABEL` @ `lib/biz-billing-system.ts`<br>`STATUS_LABEL` @ `pages/admin/order-detail/BizInvoiceStatus.tsx`<br>`STATUS_CLS` @ `pages/biz/BillingSystem.tsx` |

| 코드값 | 표시명 (INVOICE_STATUS_LABEL) | STATUS_LABEL | STATUS_CLS |
|---|---|---|---|
| `estimated` | 見込 | 見込 | 見込 |
| `issued` | 発行済 | 発行済 | 発行済 |
| `partial` | 一部入金 | 一部入金 | 一部入金 |
| `paid` | 入金済 | 入金済 | 入金済 |
| `overdue` | 督促 | 督促 | 督促 |

<a id="issuemethod"></a>

### IssueMethod

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-billing.ts` |
| 값 수 | 6 |
| 사용 필드 | [BillingSegment](../data-catalog/05-billing.md#billingsegment).personal, [BillingSegment](../data-catalog/05-billing.md#billingsegment).corporate |
| 라벨 맵 | `ISSUE_METHOD_LABEL` @ `lib/biz-billing.ts` |

| 코드값 | 표시명 (ISSUE_METHOD_LABEL) |
|---|---|
| `system` | システム発行 |
| `system-edited` | システム発行＋編集 |
| `manual` | Excel手作成 |
| `none` | 対象外 |
| `suspended` | 停止中 |
| `transferred` | 他部門へ移管 |

<a id="issuerpaymentstatus"></a>

### IssuerPaymentStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/coupon-issuer-payment.ts` |
| 값 수 | 2 |
| 사용 필드 | [CouponIssuerPayment](../data-catalog/05-billing.md#couponissuerpayment).status |

| 코드값 |
|---|
| `open` |
| `cleared` |

<a id="linerole"></a>

### LineRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 3 |
| 차기 DB CHECK 후보 (추정) | `invoice_lines.line_role` (行役割区分 [仮置き]) — 일치 3/3, 유사도 1<br>`invoice_lines.rebooked_role` (訂正元行役割区分 [仮置き]) — 일치 2/2, 유사도 0.67<br>`invoice_lines.reversed_role` (打消し対象行役割区分 [仮置き]) — 일치 2/2, 유사도 0.67 |

| 코드값 | DB(invoice_lines.line_role) |
|---|---|
| `normal` | ○ |
| `reversal` | ○ |
| `rebook` | ○ |

<a id="matchresult"></a>

### MatchResult

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-receivables.ts` |
| 값 수 | 5 |
| 라벨 맵 | `MATCH_RESULT_LABEL` @ `lib/biz-receivables.ts` |

| 코드값 | 표시명 (MATCH_RESULT_LABEL) |
|---|---|
| `auto` | 自動消込 |
| `name-mismatch` | 名義違い（要手動照合） |
| `amount-short` | 入金不足 |
| `amount-over` | 入金超過 |
| `unmatched` | 名義・金額とも不一致 |

<a id="nominatetype"></a>

### NominateType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/hopepopexpt.ts` |
| 값 수 | 7 |
| 사용 필드 | [CdnOrderSharedInput](../data-catalog/03-order.md#cdnordersharedinput).nominateType, [HopepopexptOption](../data-catalog/05-billing.md#hopepopexptoption).key, [CooSysOrder](../data-catalog/03-order.md#coosysorder).nominateType, [OrderDraftPayload](../data-catalog/03-order.md#orderdraftpayload).nominateType |

| 코드값 |
|---|
| `NewOK` |
| `HistoryNG_CXL` |
| `HistoryNG_Return` |
| `NameOnlyNG_CXL` |
| `NameNG_Return` |
| `NameNG_NEW` |
| `NEWOnly` |

<a id="offorderrewardlineissue"></a>

### OffOrderRewardLineIssue

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/off-order-reward-line.ts` |
| 값 수 | 4 |
| 라벨 맵 | `REWARD_ISSUE_TO_CONTROL` @ `lib/biz-controls.ts`<br>`OFF_ORDER_REWARD_LINE_ISSUE_LABEL` @ `lib/off-order-reward-line.ts` |

| 코드값 | 표시명 (REWARD_ISSUE_TO_CONTROL) | OFF_ORDER_REWARD_LINE_ISSUE_LABEL |
|---|---|---|
| `unknown-kind` | payment-without-result | 種別なし（オーダー実績なき支払の疑い） |
| `missing-evidence` | payment-without-result | 根拠参照なし |
| `negative-without-deduction` | minus-without-work | 稼働なきマイナスオーダー |
| `amount-mismatch` | reward-amount-mismatch | マスタの金額と不一致 |

<a id="offsystemsalekind"></a>

### OffSystemSaleKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/off-system-sales.ts` |
| 값 수 | 8 |
| 사용 필드 | [MembershipFeeEvent](../data-catalog/05-billing.md#membershipfeeevent).kind, [OffSystemSale](../data-catalog/05-billing.md#offsystemsale).kind |
| 라벨 맵 | `OFF_SYSTEM_SALE_KIND_LABEL` @ `lib/off-system-sales.ts` |

| 코드값 | 표시명 (OFF_SYSTEM_SALE_KIND_LABEL) |
|---|---|
| `enrollment-fee` | 入会金 |
| `annual-fee` | 年会費 |
| `monthly-fee` | 月会費 |
| `trial-fee` | トライアル料 |
| `visitor-fee` | ビジター料 |
| `corporate-contract-fee` | 法人契約料 |
| `home-care-subsidy` | 居宅助成金 |
| `charter-excluded` | チャーター（連携除外） |

<a id="paperarrivalstate"></a>

### PaperArrivalState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 값 수 | 3 |
| 사용 필드 | [PaperArrivalRow](../data-catalog/05-billing.md#paperarrivalrow).state |
| 라벨 맵 | `PAPER_ARRIVAL_STATE_LABEL` @ `lib/coupon-pipeline.ts` |

| 코드값 | 표시명 (PAPER_ARRIVAL_STATE_LABEL) |
|---|---|
| `not-arrived` | 未着 |
| `arrived` | 到着 |
| `discrepancy` | 予定・実績の不一致 |

<a id="payablecategory"></a>

### PayableCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/journal-mapping.ts` |
| 값 수 | 4 |
| 사용 필드 | [JournalMappingRow](../data-catalog/05-billing.md#journalmappingrow).category |
| 라벨 맵 | `PAYABLE_CATEGORY_LABEL` @ `lib/journal-mapping.ts` |

| 코드값 | 표시명 (PAYABLE_CATEGORY_LABEL) |
|---|---|
| `contractor-fee` | 業務委託報酬 |
| `deduction` | 控除（ペナルティ等） |
| `transport` | 旅費交通費 |
| `advance` | 立替金精算 |

<a id="payeetarget"></a>

### PayeeTarget

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-incentive.ts` |
| 값 수 | 2 |
| 라벨 맵 | `PAYEE_TARGET_LABEL` @ `lib/biz-incentive.ts` |

| 코드값 | 표시명 (PAYEE_TARGET_LABEL) |
|---|---|
| `member-linked` | 対象会員宛のオーダー |
| `incentive-account` | 「インセンティブ報酬様」宛のオーダー |

<a id="payer"></a>

### Payer

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payer-split.ts` |
| 값 수 | 5 |
| 사용 필드 | [JournalMappingRow](../data-catalog/05-billing.md#journalmappingrow).payer, [JournalSummaryRow](../data-catalog/05-billing.md#journalsummaryrow).payer, [PayerShare](../data-catalog/05-billing.md#payershare).payer |
| 라벨 맵 | `PAYER_LABEL` @ `lib/payer-split.ts` |

| 코드값 | 표시명 (PAYER_LABEL) |
|---|---|
| `member` | 会員 |
| `corporate` | 法人 |
| `municipality` | 自治体 |
| `facility` | 施設 |
| `coupon-issuer` | クーポン会社 |

<a id="paygentresult"></a>

### PaygentResult

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-mix.ts` |
| 값 수 | 2 |
| 사용 필드 | [PaygentPaymentRow](../data-catalog/05-billing.md#paygentpaymentrow).result |

| 코드값 |
|---|
| `success` |
| `failed` |

<a id="paygenttiming"></a>

### PaygentTiming

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-mix.ts` |
| 값 수 | 3 |
| 사용 필드 | [PaygentPaymentRow](../data-catalog/05-billing.md#paygentpaymentrow).timing |
| 라벨 맵 | `PAYGENT_TIMING_LABEL` @ `lib/payment-mix.ts` |

| 코드값 | 표시명 (PAYGENT_TIMING_LABEL) |
|---|---|
| `batch-16` | 16日一括 |
| `batch-month-end` | 月末一括 |
| `on-demand` | 都度決済 |

<a id="paymentchannel"></a>

### PaymentChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 값 수 | 3 |
| 사용 필드 | [IncomingPayment](../data-catalog/05-billing.md#incomingpayment).channel, [PaymentErrorCase](../data-catalog/05-billing.md#paymenterrorcase).channel, [PaymentMethodChangeRequest](../data-catalog/05-billing.md#paymentmethodchangerequest).from, [PaymentMethodChangeRequest](../data-catalog/05-billing.md#paymentmethodchangerequest).to |
| 라벨 맵 | `MEMBER_METHOD_LABEL` @ `lib/member-payment-method.ts`<br>`PAYMENT_CHANNEL_LABEL` @ `lib/mock-data-biz.ts` |
| 차기 DB CHECK 후보 (추정) | `payment_method_change_requests.requested_method` (希望支払方法) — 일치 2/3, 유사도 0.5 |

| 코드값 | 표시명 (MEMBER_METHOD_LABEL) | PAYMENT_CHANNEL_LABEL | DB(payment_method_change_requests.requested_method) |
|---|---|---|---|
| `transfer` | 銀行振込 | 銀行振込 | ○ |
| `credit` | クレジットカード | クレジット | ○ |
| `direct-debit` | 口座振替 | 口座振替 | — |

DB에만 있는 값: `direct_debit`

<a id="paymenterroractionkind"></a>

### PaymentErrorActionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 값 수 | 3 |
| 사용 필드 | [PaymentErrorActionRecord](../data-catalog/05-billing.md#paymenterroractionrecord).action |
| 라벨 맵 | `PAYMENT_ERROR_ACTION_LABEL` @ `pages/biz/Collections.tsx` |

| 코드값 | 표시명 (PAYMENT_ERROR_ACTION_LABEL) |
|---|---|
| `retry` | 再決済を依頼した |
| `switch-to-transfer` | 振込への切替を案内した |
| `confirm-on-20th` | 20日の目視確認を記録 |

<a id="paymenterrorchannel"></a>

### PaymentErrorChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-receivables.ts` |
| 값 수 | 3 |
| 사용 필드 | [PaymentErrorInput](../data-catalog/05-billing.md#paymenterrorinput).channel |
| 차기 DB CHECK 후보 (추정) | `payment_method_change_requests.requested_method` (希望支払方法) — 일치 2/3, 유사도 0.5 |

| 코드값 | DB(payment_method_change_requests.requested_method) |
|---|---|
| `credit` | ○ |
| `direct-debit` | — |
| `transfer` | ○ |

DB에만 있는 값: `direct_debit`

<a id="paymenterrornextstep"></a>

### PaymentErrorNextStep

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-receivables.ts` |
| 값 수 | 7 |
| 라벨 맵 | `PAYMENT_ERROR_STEP_LABEL` @ `lib/biz-receivables.ts`<br>`TEMPLATE_OF_STEP` @ `lib/customer-contact.ts` |

| 코드값 | 표시명 (PAYMENT_ERROR_STEP_LABEL) | TEMPLATE_OF_STEP |
|---|---|---|
| `request-card-reregistration` | クレジット情報の再登録を依頼する（有効期限切れ等。業務管理チームがペイジェントから再登録依頼メールを送り、再登録後にファイル取込で決済） | card-reregistration |
| `request-self-payment` | 本人決済を依頼する（業務管理チームがペイジェントから本人決済のメール〔メールリンク〕を送る） | self-payment |
| `request-debit-retry-or-transfer` | 再決済または振込を依頼する（口座振替。業務管理チームがメールを送る） | debit-retry-or-transfer |
| `request-transfer-payment` | 支払を依頼する（振込。締め後の翌月に業務管理チームが支払依頼メールを送り、振込完了まで続ける） | transfer-payment |
| `switch-to-transfer` | 支払方法を振込に変える（有効期限切れのクレジット情報のまま再決済も NG） |  |
| `suspend-candidate` | 強制休会の候補（依頼したのに再決済も NG／振込も返信も無い） |  |
| `confirm-on-20th` | 20日に入金結果を目視で確認する（振込への切替を案内済み） |  |

<a id="paymentnotificationchannel"></a>

### PaymentNotificationChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-notification.ts` |
| 값 수 | 2 |
| 사용 필드 | [PaymentNotificationDelivery](../data-catalog/05-billing.md#paymentnotificationdelivery).channel |

| 코드값 |
|---|
| `portal` |
| `email` |

<a id="paymentstopchannel"></a>

### PaymentStopChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 값 수 | 2 |
| 사용 필드 | [PaymentStopRequest](../data-catalog/05-billing.md#paymentstoprequest).channel |
| 라벨 맵 | `PAYMENT_STOP_CHANNEL_LABEL` @ `lib/payment-stop-request.ts`<br>`DESTINATION` @ `lib/payment-stop-request.ts` |

| 코드값 | 표시명 (PAYMENT_STOP_CHANNEL_LABEL) | DESTINATION |
|---|---|---|
| `direct-debit` | 口座振替 | みずほファクター |
| `credit` | クレジット | ペイジェント |

<a id="paymentstopkind"></a>

### PaymentStopKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 값 수 | 2 |
| 사용 필드 | [PaymentStopRequest](../data-catalog/05-billing.md#paymentstoprequest).kind |

| 코드값 |
|---|
| `stop` |
| `re-debit` |

<a id="paymentstopstatus"></a>

### PaymentStopStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-stop-request.ts` |
| 값 수 | 3 |
| 사용 필드 | [PaymentStopRequest](../data-catalog/05-billing.md#paymentstoprequest).status |
| 라벨 맵 | `PAYMENT_STOP_STATUS_LABEL` @ `lib/payment-stop-request.ts` |

| 코드값 | 표시명 (PAYMENT_STOP_STATUS_LABEL) |
|---|---|
| `requested` | 申請済 |
| `sent` | 決済代行へ送付済 |
| `completed` | 完了 |

<a id="payoutjudgmentkind"></a>

### PayoutJudgmentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payout-summary.ts` |
| 값 수 | 2 |
| 사용 필드 | [PayoutJudgmentRow](../data-catalog/05-billing.md#payoutjudgmentrow).kind |
| 라벨 맵 | `PAYOUT_JUDGMENT_LABEL` @ `lib/payout-summary.ts` |

| 코드값 | 표시명 (PAYOUT_JUDGMENT_LABEL) |
|---|---|
| `missing-hourly-wage` | 時給未設定 |
| `direct-transport` | 直接雇用の交通費 |

<a id="payoutstaffrole"></a>

### PayoutStaffRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-closing.ts` |
| 값 수 | 2 |
| 사용 필드 | [InvalidPaymentEmployee](../data-catalog/05-billing.md#invalidpaymentemployee).role |

| 코드값 |
|---|
| `ナニー` |
| `ケアスタッフ` |

<a id="periodattribution"></a>

### PeriodAttribution

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [RedBlackInput](../data-catalog/05-billing.md#redblackinput).period |
| 라벨 맵 | `PERIOD_ATTRIBUTION_LABEL` @ `lib/biz-red-black.ts` |

| 코드값 | 표시명 (PERIOD_ATTRIBUTION_LABEL) |
|---|---|
| `prior-month` | 先月分（訂正対象の月に帰属） |
| `current-month` | 当月分（見つけた月に帰属） |

<a id="periodexceptionkind"></a>

### PeriodExceptionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-period.ts` |
| 값 수 | 9 |
| 사용 필드 | [PeriodException](../data-catalog/05-billing.md#periodexception).kind |
| 라벨 맵 | `PERIOD_EXCEPTION_LABEL` @ `lib/biz-period.ts` |

| 코드값 | 표시명 (PERIOD_EXCEPTION_LABEL) |
|---|---|
| `result-missing` | 実績未提出 |
| `billing-info` | 請求先不備 |
| `payout-account` | 口座未登録 |
| `w-nanny` | Wナニー未了 |
| `data-rule` | 整合性 |
| `coupon-pending` | クーポン未確定 |
| `member-payment-method` | 支払方法不備（未登録・エラー・期限切れ） |
| `master-rate-missing` | 料金マスタ未登録 |
| `negative-amount` | 0 円未満 |

<a id="receiptdelivery"></a>

### ReceiptDelivery

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-receivables.ts` |
| 값 수 | 4 |
| 사용 필드 | [ReceiptRequest](../data-catalog/05-billing.md#receiptrequest).delivery |
| 라벨 맵 | `RECEIPT_DELIVERY_LABEL` @ `lib/biz-receivables.ts` |

| 코드값 | 표시명 (RECEIPT_DELIVERY_LABEL) |
|---|---|
| `mypage` | マイページからダウンロード |
| `mail-post` | 紙を郵送（郵送料を受領） |
| `email` | メール送付（手動） |
| `custom-payee` | 宛名を個別設定して発行 |

<a id="receivablerequeststatus"></a>

### ReceivableRequestStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 값 수 | 3 |
| 사용 필드 | [RefundRequest](../data-catalog/05-billing.md#refundrequest).status, [PaymentMethodChangeRequest](../data-catalog/05-billing.md#paymentmethodchangerequest).status |
| 라벨 맵 | `RECEIVABLE_REQUEST_STATUS_LABEL` @ `lib/receivable-change-request.ts` |

| 코드값 | 표시명 (RECEIVABLE_REQUEST_STATUS_LABEL) |
|---|---|
| `requested` | 依頼済 |
| `sent-to-vone` | V-one連携済 |
| `completed` | 完了 |

<a id="redblackmode"></a>

### RedBlackMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 3 |
| 사용 필드 | [RedBlackInput](../data-catalog/05-billing.md#redblackinput).mode |
| 라벨 맵 | `RED_BLACK_MODE_LABEL` @ `lib/biz-red-black.ts` |

| 코드값 | 표시명 (RED_BLACK_MODE_LABEL) |
|---|---|
| `rebook` | 金額の訂正（赤＋黒） |
| `cancel` | 全額取消（赤だけ） |
| `add-black` | 黒の追加（赤のある行だけ） |

<a id="remindermethod"></a>

### ReminderMethod

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [ReminderRecord](../data-catalog/05-billing.md#reminderrecord).method |

| 코드값 |
|---|
| `mail` |
| `phone` |

<a id="rewardcategory"></a>

### RewardCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/reward-master.ts` |
| 값 수 | 7 |
| 사용 필드 | [RewardKind](../data-catalog/05-billing.md#rewardkind).category |
| 라벨 맵 | `REWARD_CATEGORY_LABEL` @ `lib/reward-master.ts` |

| 코드값 | 표시명 (REWARD_CATEGORY_LABEL) |
|---|---|
| `allowance` | 手当 |
| `incentive` | インセンティブ |
| `standby` | スタンバイ |
| `travel` | 移動報酬 |
| `training` | 研修 |
| `deduction` | 控除 |
| `zero` | ゼロ円 |

<a id="rewardevidencekind"></a>

### RewardEvidenceKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/reward-master.ts` |
| 값 수 | 7 |
| 사용 필드 | [RewardEvidence](../data-catalog/05-billing.md#rewardevidence).kind, [RewardKind](../data-catalog/05-billing.md#rewardkind).evidence |
| 라벨 맵 | `REWARD_EVIDENCE_LABEL` @ `lib/reward-master.ts` |

| 코드값 | 표시명 (REWARD_EVIDENCE_LABEL) |
|---|---|
| `orders` | 対象オーダー |
| `application` | 応募・待機記録 |
| `decline` | 辞退記録 |
| `training` | 研修記録 |
| `referral` | 紹介記録 |
| `team-decision` | チーム判断の記録 |
| `none` | 不要 |

<a id="salescategory"></a>

### SalesCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/journal-mapping.ts` |
| 값 수 | 5 |
| 사용 필드 | [JournalMappingRow](../data-catalog/05-billing.md#journalmappingrow).category |
| 라벨 맵 | `SALES_CATEGORY_LABEL` @ `lib/journal-mapping.ts` |

| 코드값 | 표시명 (SALES_CATEGORY_LABEL) |
|---|---|
| `service-fee` | 顧客利用料 |
| `corp-contract-fee` | 法人契約料 |
| `membership-fee` | 入会金・年会費 |
| `transport` | 交通費 |
| `advance` | 立替金 |

<a id="switchstatus"></a>

### SwitchStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/payment-mix.ts` |
| 값 수 | 4 |
| 라벨 맵 | `SWITCH_STATUS_LABEL` @ `lib/payment-mix.ts` |

| 코드값 | 표시명 (SWITCH_STATUS_LABEL) |
|---|---|
| `not-contacted` | 未案内 |
| `contacted` | 案内済 |
| `awaiting-registration` | 登録待ち |
| `done` | 完了 |

<a id="weekday"></a>

### Weekday

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-incentive.ts` |
| 값 수 | 7 |
| 사용 필드 | [RegularTierMatch](../data-catalog/05-billing.md#regulartiermatch).weekday, [RegularOrder](../data-catalog/03-order.md#regularorder).weekdays, [RegularOrderPattern](../data-catalog/03-order.md#regularorderpattern).weekday |

| 코드값 |
|---|
| `0` |
| `1` |
| `2` |
| `3` |
| `4` |
| `5` |
| `6` |

<a id="membership-fee-kinds"></a>

### MEMBERSHIP_FEE_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/off-system-sales.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `enrollment-fee` |
| `annual-fee` |
| `monthly-fee` |

<a id="inline-accountingformrow-destinationlabel"></a>

### AccountingFormRow.destinationLabel

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).destinationLabel |

| 코드값 |
|---|
| `TKC` |
| `V-one` |

<a id="inline-accountingformrow-mappingmethod"></a>

### AccountingFormRow.mappingMethod

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).mappingMethod |
| 차기 DB CHECK 후보 (추정) | `accounting_export_lines.mapping_method` (科目付与方法) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(accounting_export_lines.mapping_method) |
|---|---|
| `auto` | ○ |
| `inherited` | ○ |

DB에만 있는 값: `manual`

<a id="inline-accountingformrow-transactionlabel"></a>

### AccountingFormRow.transactionLabel

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-red-black.ts` |
| 값 수 | 2 |
| 사용 필드 | [AccountingFormRow](../data-catalog/05-billing.md#accountingformrow).transactionLabel |

| 코드값 |
|---|
| `売上訂正` |
| `システム外売上` |

<a id="inline-carryoverline-role"></a>

### CarryoverLine.role

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-invoices.ts` |
| 값 수 | 2 |
| 사용 필드 | [CarryoverLine](../data-catalog/05-billing.md#carryoverline).role |

| 코드값 |
|---|
| `red` |
| `black` |

<a id="inline-closinghistoryrow-status"></a>

### ClosingHistoryRow.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 값 수 | 2 |
| 사용 필드 | [ClosingHistoryRow](../data-catalog/05-billing.md#closinghistoryrow).status |

| 코드값 |
|---|
| `実行待ち` |
| `完了` |

<a id="inline-correctiondocument-form"></a>

### CorrectionDocument.form

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corrected-invoice.ts` |
| 값 수 | 2 |
| 사용 필드 | [CorrectionDocument](../data-catalog/05-billing.md#correctiondocument).form |

| 코드값 |
|---|
| `note` |
| `next-invoice` |

<a id="inline-couponpipelinerow-confirmedby"></a>

### CouponPipelineRow.confirmedBy

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 값 수 | 2 |
| 사용 필드 | [CouponPipelineRow](../data-catalog/05-billing.md#couponpipelinerow).confirmedBy |

| 코드값 |
|---|
| `cdn` |
| `e-voucher` |

<a id="inline-couponpipelinerow-origin"></a>

### CouponPipelineRow.origin

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/coupon-pipeline.ts` |
| 값 수 | 2 |
| 사용 필드 | [CouponPipelineRow](../data-catalog/05-billing.md#couponpipelinerow).origin, [PaperArrivalRow](../data-catalog/05-billing.md#paperarrivalrow).origin, [CouponReceipt](../data-catalog/03-order.md#couponreceipt).origin |
| 차기 DB CHECK 후보 (추정) | `coupon_receipts.receipt_origin` (受領予定区分 [仮置き]) — 일치 2/2, 유사도 1 |

| 코드값 | DB(coupon_receipts.receipt_origin) |
|---|---|
| `planned` | ○ |
| `adhoc` | ○ |

<a id="inline-dataextractrequest-tool"></a>

### DataExtractRequest.tool

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 값 수 | 2 |
| 사용 필드 | [DataExtractRequest](../data-catalog/05-billing.md#dataextractrequest).tool |

| 코드값 |
|---|
| `DataSpider` |
| `SQL直接抽出` |

<a id="inline-dunningexclusionlogentry-kind"></a>

### DunningExclusionLogEntry.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/biz-receivables-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [DunningExclusionLogEntry](../data-catalog/05-billing.md#dunningexclusionlogentry).kind |

| 코드값 |
|---|
| `exclude` |
| `undo` |

<a id="inline-electronicvoucherobservation-matchedby"></a>

### ElectronicVoucherObservation.matchedBy

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/electronic-voucher.ts` |
| 값 수 | 2 |
| 사용 필드 | [ElectronicVoucherObservation](../data-catalog/05-billing.md#electronicvoucherobservation).matchedBy |

| 코드값 |
|---|
| `voucher-number` |
| `member-day-face` |

<a id="inline-externalscoperow-status"></a>

### ExternalScopeRow.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 값 수 | 3 |
| 사용 필드 | [ExternalScopeRow](../data-catalog/05-billing.md#externalscoperow).status |

| 코드값 |
|---|
| `対象外（外部管理）` |
| `要確認` |
| `取込予定` |

<a id="inline-feedefinition-appliesto"></a>

### FeeDefinition.appliesTo

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/membership-fee.ts` |
| 값 수 | 2 |
| 사용 필드 | [FeeDefinition](../data-catalog/05-billing.md#feedefinition).appliesTo |

| 코드값 |
|---|
| `membership` |
| `contract-service` |

<a id="inline-journalmappingrow-side"></a>

### JournalMappingRow.side

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/journal-mapping.ts` |
| 값 수 | 2 |
| 사용 필드 | [JournalMappingRow](../data-catalog/05-billing.md#journalmappingrow).side, [JournalSummaryRow](../data-catalog/05-billing.md#journalsummaryrow).side |

| 코드값 |
|---|
| `sales` |
| `payable` |

<a id="inline-journalsummaryrow-integrationlabel"></a>

### JournalSummaryRow.integrationLabel

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/journal-summary.ts` |
| 값 수 | 2 |
| 사용 필드 | [JournalSummaryRow](../data-catalog/05-billing.md#journalsummaryrow).integrationLabel |

| 코드값 |
|---|
| `連携する` |
| `連携しない` |

<a id="inline-journalsummaryrow-sidelabel"></a>

### JournalSummaryRow.sideLabel

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/journal-summary.ts` |
| 값 수 | 2 |
| 사용 필드 | [JournalSummaryRow](../data-catalog/05-billing.md#journalsummaryrow).sideLabel |

| 코드값 |
|---|
| `売上` |
| `支払` |

<a id="inline-jsoxmaprow-kind"></a>

### JsoxMapRow.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/jsox-map.ts` |
| 값 수 | 3 |
| 사용 필드 | [JsoxMapRow](../data-catalog/05-billing.md#jsoxmaprow).kind |
| 라벨 맵 | `JSOX_KIND_LABEL` @ `lib/jsox-map.ts` |

| 코드값 | 표시명 (JSOX_KIND_LABEL) |
|---|---|
| `preventive` | 予防的統制 |
| `detective` | 発見的統制 |
| `evidence` | 証跡 |

<a id="inline-negativeamountitem-side"></a>

### NegativeAmountItem.side

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-period.ts` |
| 값 수 | 2 |
| 사용 필드 | [NegativeAmountItem](../data-catalog/05-billing.md#negativeamountitem).side |

| 코드값 |
|---|
| `billing` |
| `payment` |

<a id="inline-negativeresolutionrecord-how"></a>

### NegativeResolutionRecord.how

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/biz-period-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [NegativeResolutionRecord](../data-catalog/05-billing.md#negativeresolutionrecord).how |

| 코드값 |
|---|
| `refund` |
| `offset` |

<a id="inline-offorderrewardline-status"></a>

### OffOrderRewardLine.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/off-order-reward-line.ts` |
| 값 수 | 2 |
| 사용 필드 | [OffOrderRewardLine](../data-catalog/05-billing.md#offorderrewardline).status |

| 코드값 |
|---|
| `draft` |
| `registered` |

<a id="inline-offsystemsale-paidby"></a>

### OffSystemSale.paidBy

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/off-system-sales.ts` |
| 값 수 | 2 |
| 사용 필드 | [OffSystemSale](../data-catalog/05-billing.md#offsystemsale).paidBy, [FeeReceiptRow](../data-catalog/05-billing.md#feereceiptrow).paidBy |

| 코드값 |
|---|
| `transfer` |
| `welbox` |

<a id="inline-orderinvoicerow-admintab"></a>

### OrderInvoiceRow.adminTab

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-invoices.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderInvoiceRow](../data-catalog/05-billing.md#orderinvoicerow).adminTab |

| 코드값 |
|---|
| `invoice` |
| `invoice-corp` |

<a id="inline-paymentmethodentry-state"></a>

### PaymentMethodEntry.state

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-biz.ts` |
| 값 수 | 6 |
| 사용 필드 | [PaymentMethodEntry](../data-catalog/05-billing.md#paymentmethodentry).state |

| 코드값 |
|---|
| `有効` |
| `登録手続き中` |
| `エラー` |
| `有効期限切れ` |
| `切替手続き中` |
| `未登録` |

<a id="inline-receiptissuerecord-kind"></a>

### ReceiptIssueRecord.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/receipt-issue-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [ReceiptIssueRecord](../data-catalog/05-billing.md#receiptissuerecord).kind |

| 코드값 |
|---|
| `sibling` |
| `fee` |

<a id="inline-reportcancellationrecord-kind"></a>

### ReportCancellationRecord.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/biz-period-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [ReportCancellationRecord](../data-catalog/05-billing.md#reportcancellationrecord).kind |
| 라벨 맵 | `REPORT_KIND_LABEL` @ `lib/biz-reporting.ts`<br>`REPORT_PURPOSE_OF_KIND` @ `lib/report-mail.ts`<br>`CONTACT_PURPOSE_OF_REPORT` @ `lib/report-mail.ts` |
| 차기 DB CHECK 후보 (추정) | `invoice_documents.document_stage` (帳票段階区分 [仮置き]) — 일치 2/2, 유사도 1 |

| 코드값 | 표시명 (REPORT_KIND_LABEL) | REPORT_PURPOSE_OF_KIND | CONTACT_PURPOSE_OF_REPORT | DB(invoice_documents.document_stage) |
|---|---|---|---|---|
| `preliminary` | 速報 | sales-flash | sales-flash-report | ○ |
| `final` | 確報 | sales-final | sales-final-report | ○ |

<a id="inline-resolvebillingrateparams-pricedby"></a>

### ResolveBillingRateParams.pricedBy

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/billing-rate.ts` |
| 값 수 | 2 |
| 사용 필드 | [ResolveBillingRateParams](../data-catalog/05-billing.md#resolvebillingrateparams).pricedBy, [ServicePlan](../data-catalog/06-master.md#serviceplan).pricedBy, [BillingBaseParams](../data-catalog/03-order.md#billingbaseparams).pricedBy |

| 코드값 |
|---|
| `poppins` |
| `municipality` |

<a id="inline-rewardkind-origin"></a>

### RewardKind.origin

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/reward-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [RewardKind](../data-catalog/05-billing.md#rewardkind).origin |

| 코드값 |
|---|
| `xlsx` |
| `added` |

<a id="inline-rewardkind-source"></a>

### RewardKind.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/reward-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [RewardKind](../data-catalog/05-billing.md#rewardkind).source |

| 코드값 |
|---|
| `xlsx` |
| `transcribed-estimate` |

<a id="inline-rewardlineauditrecord-source"></a>

### RewardLineAuditRecord.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/reward-lines.ts` |
| 값 수 | 2 |
| 사용 필드 | [RewardLineAuditRecord](../data-catalog/05-billing.md#rewardlineauditrecord).source |

| 코드값 |
|---|
| `entry` |
| `csv` |

<a id="inline-vonechangerequestrow-requesttype"></a>

### VoneChangeRequestRow.requestType

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/receivable-change-request.ts` |
| 값 수 | 2 |
| 사용 필드 | [VoneChangeRequestRow](../data-catalog/05-billing.md#vonechangerequestrow).requestType |

| 코드값 |
|---|
| `返金` |
| `回収方法変更` |
