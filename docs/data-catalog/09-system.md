# 운영·시스템 공통

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

인증·권한·승인 워크플로·외부 연계 잡·감사 로그·데이터 삭제·저장 뷰·네비게이션 등 공통 기반을 다룹니다.

- 핵심 엔티티 **17개** · 기타 타입 30개 · 코드값(열거형) 28개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [ApprovalRequest](#approvalrequest) | 25 | 업무관리 | SEEDED_APPROVALS(2) | `approval_requests` | `lib/biz-approval.ts` |
| [CsvColumn](#csvcolumn) | 2 | 업무관리 | ADDRESSEE_INVOICE_CSV_COLUMNS(12), INVOICE_CSV_COLUMNS(9) | — | `lib/csv-export.ts` |
| [IntegrationJob](#integrationjob) | 11 | 업무관리 | store | `integration_jobs` | `lib/integration-job.ts` |
| [SavedViewDefinition](#savedviewdefinition) | 3 | 업무관리 | SAVED_VIEW_DEFINITIONS(5) | — | `lib/biz-saved-views.ts` |
| [BizNavGroup](#biznavgroup) | 2 | — | BIZ_NAV_GROUPS(8) | — | `lib/biz-nav.ts` |
| [ControlDefinition](#controldefinition) | 6 | — | CONTROL_CATALOG(7) | — | `lib/biz-controls.ts` |
| [DataCheckAssignment](#datacheckassignment) | 5 | — | store | — | `store/biz-data-check-store.ts` |
| [DataCheckCsvRow](#datacheckcsvrow) | 7 | — | DATA_CHECK_CSV_COLUMNS(7) | — | `lib/biz-data-check.ts` |
| [DataDeletionRecord](#datadeletionrecord) | 9 | — | store | — | `store/data-deletion-store.ts` |
| [DataDeletionReportRow](#datadeletionreportrow) | 4 | — | DATA_DELETION_CSV_COLUMNS(4) | — | `lib/data-deletion.ts` |
| [DocPage](#docpage) | 4 | — | ALL_DOC_PAGES(0) | — | `tier/types.ts` |
| [DocsArchiveSection](#docsarchivesection) | 3 | — | TIER_ARCHIVE_SECTIONS(0) | — | `tier/docs-archive-types.ts` |
| [DocsNavGroup](#docsnavgroup) | 4 | — | DOCS_NAV(0) | — | `lib/docs-nav.ts` |
| [ExtractRequestRecord](#extractrequestrecord) | 9 | — | store | — | `store/biz-saved-views-store.ts` |
| [ForbiddenTerm](#forbiddenterm) | 2 | — | MEMBER_FORBIDDEN_TERMS(6), PORTAL_FORBIDDEN_TERMS(16) | — | `lib/portal-terms.ts` |
| [IntegrationJobRow](#integrationjobrow) | 2 | — | — | `integration_jobs` | `lib/integration-job.ts` |
| [SavedViewRecord](#savedviewrecord) | 3 | — | store | — | `store/biz-saved-views-store.ts` |

## 핵심 엔티티 상세

### ApprovalRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-approval.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 15개 |
| 목업 데이터 | `SEEDED_APPROVALS` (2건) @ `store/biz-approval-store.ts` |
| 상태 저장소 | `useBizApprovalStore` (localStorage: `biz-approvals`) |
| 차기 DB 후보 (추정) | `approval_requests` — 일치 컬럼: external_ref, requested_by, requested_at, status |
| 참조 엔티티 | [CostBearerRule](06-master.md#costbearerrule), [ProductEntitlement](06-master.md#productentitlement), [PriceOverride](05-billing.md#priceoverride), [PayoutMonthTotals](05-billing.md#payoutmonthtotals) |
| 피참조 | [AuditSources](#auditsources), [ControlInput](#controlinput), [ResolveCorporateInput](04-corporate.md#resolvecorporateinput), [CorporateFeeSources](06-master.md#corporatefeesources), [CalcMastersState](06-master.md#calcmastersstate), [SubmitInput](#submitinput) |
| ID로 피참조 (추정) | [RedBlackPair](05-billing.md#redblackpair).approvalId, [AccountingFormRow](05-billing.md#accountingformrow).approvalId, [CorrectionDocument](05-billing.md#correctiondocument).approvalId — [관계 목록](12-relations.md#approvalrequest-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `externalRef` | 外部承認参照 | `string` |  | DB `approval_requests.external_ref` |
| `kind` | 申請種別 | `ApprovalKind` | ● | 화면 `kintone-approval.ts` |
| `targetKey` |  | `string` | ● |  |
| `targetLabel` |  | `string` | ● |  |
| `field` | 項目 | `string` | ● | 화면 `kintone-approval.ts` |
| `from` | 変更前 | `string` | ● | 화면 `kintone-approval.ts` |
| `to` | 変更後 | `string` | ● | 화면 `kintone-approval.ts` |
| `reason` | 理由 | `string` | ● | 화면 `kintone-approval.ts` |
| `evidence` |  | `string` |  |  |
| `requestedBy` | 依頼者 | `string` | ● | DB `approval_requests.requested_by` |
| `requestedAt` | 依頼日時 | `string` | ● | DB `approval_requests.requested_at` |
| `status` | 状態 | `ApprovalStatus = 'pending' / 'approved' / 'rejected' / 'returned' / 'withdrawn' / 'reverted'` | ● | DB `approval_requests.status` |
| `decidedBy` | 判断者 | `string` |  | DB 사전 `decided_by` |
| `decidedAt` | 判断日時 | `string` |  | DB 사전 `decided_at` |
| `comment` |  | `string` |  |  |
| `withdrawnBy` |  | `string` |  |  |
| `withdrawnAt` |  | `string` |  |  |
| `revertOf` |  | `string` |  |  |
| `revertedBy` |  | `string` |  |  |
| `revertedAt` |  | `string` |  |  |
| `wageRevision` |  | `{ effectiveFrom: string; newWage: number; staffCodes: string[]; }` |  |  |
| `masterVersion` |  | `{ kind: 'dunning' \| 'journal' \| 'reward' \| 'contract-service' \| 'work-attribute' \| 'membership-fee' \| 'price-…` |  |  |
| `corporateRegistration` |  | `{ contractNo: string; costBearers: CostBearerRule[]; entitlements: ProductEntitlement[]; overrides: PriceOver…` |  |  |
| `monthlyPayout` |  | `{ unit: 'month'; totals: PayoutMonthTotals; }` |  |  |

### CsvColumn

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/csv-export.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 17개 |
| 목업 데이터 | `ADDRESSEE_INVOICE_CSV_COLUMNS` (12건) @ `lib/addressee-invoice.ts`<br>`INVOICE_CSV_COLUMNS` (9건) @ `lib/biz-billing-system.ts`<br>`DATA_CHECK_CSV_COLUMNS` (7건) @ `lib/biz-data-check.ts`<br>`ACCOUNTING_FORM_CSV_COLUMNS` @ `lib/biz-red-black.ts`<br>`CORP_USAGE_CSV_COLUMNS` (10건) @ `lib/corp-portal.ts`<br>`CORP_USAGE_DATA_COLUMNS` @ `lib/corp-usage-data.ts`<br>`ENROLLMENT_LIST_CSV_COLUMNS` (7건) @ `lib/corporate-enrollment.ts`<br>`COUPON_ISSUER_CODE_CSV_COLUMNS` (9건) @ `lib/coupon-issuer-invoice.ts`<br>`DATA_DELETION_CSV_COLUMNS` (4건) @ `lib/data-deletion.ts`<br>`EMPLOYEE_DISCOUNT_CSV_COLUMNS` (8건) @ `lib/employee-discount.ts`<br>`JOURNAL_SUMMARY_CSV_COLUMNS` @ `lib/journal-summary.ts`<br>`KINTONE_APPROVAL_EXPORT_COLUMNS` (10건) @ `lib/kintone-approval.ts`<br>`PAYMENT_STOP_CSV_COLUMNS` (11건) @ `lib/payment-stop-request.ts`<br>`PAYOUT_SUMMARY_CSV_COLUMNS` @ `lib/payout-summary.ts`<br>`VONE_CHANGE_REQUEST_COLUMNS` (10건) @ `lib/receivable-change-request.ts` |
| 피참조 | [SavedViewDefinition](#savedviewdefinition) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |

함수 멤버: `value`

### IntegrationJob

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/integration-job.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 12개 |
| 상태 저장소 | `useIntegrationJobStore` (localStorage: `biz-integration-jobs`) |
| 차기 DB 후보 (추정) | `integration_jobs` — 일치 컬럼: kind, status |
| 참조 엔티티 | [IntegrationJobRow](#integrationjobrow) |
| ID로 피참조 (추정) | [ElectronicVoucherObservation](05-billing.md#electronicvoucherobservation).jobId, [MunicipalInvoicePaymentAllocation](04-corporate.md#municipalinvoicepaymentallocation).jobId, [PaymentNotification](05-billing.md#paymentnotification).jobId, [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord).jobId, [ClearingImportAuditRecord](05-billing.md#clearingimportauditrecord).jobId — [관계 목록](12-relations.md#integrationjob-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` | 取込種別 | `IntegrationKind` | ● | DB `integration_jobs.kind` |
| `filename` |  | `string` | ● |  |
| `importedAt` |  | `string` | ● |  |
| `importedBy` |  | `string` | ● |  |
| `totalCount` |  | `number` | ● |  |
| `importedCount` |  | `number` | ● |  |
| `duplicateCount` |  | `number` | ● |  |
| `failureCount` |  | `number` | ● |  |
| `status` | 状態 | `IntegrationJobStatus = 'success' / 'partial' / 'failed' / 'duplicate'` | ● | DB `integration_jobs.status` |
| `rows` |  | `IntegrationJobRow[]` | ● |  |

### SavedViewDefinition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-saved-views.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SAVED_VIEW_DEFINITIONS` (5건) @ `lib/biz-saved-views.ts` |
| 참조 엔티티 | [CsvColumn](#csvcolumn), [SavedViewContext](#savedviewcontext) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `purpose` | 関係種別 | `string` | ● | DB 사전 `purpose` |
| `fileStem` |  | `string` | ● |  |
| `columns` |  | `CsvColumn<SavedViewRow>[]` | ● |  |

함수 멤버: `rows`

### BizNavGroup

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `BIZ_NAV_GROUPS` (8건) @ `lib/biz-nav.ts` |
| 참조 엔티티 | [BizNavItem](#biznavitem) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `title` |  | `string` | ● |  |
| `items` |  | `BizNavItem[]` | ● |  |

### ControlDefinition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-controls.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CONTROL_CATALOG` (7건) @ `lib/biz-controls.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `ControlExceptionCode = 'payment-without-result' / 'minus-without-work' / 'result-without-invoice' / 'invoice-mismatch' / 'cleared-without-invoice' / 'reward-amount-mismatch' / 'unapproved-tariff-change'` | ● |  |
| `objective` |  | `ControlObjective = '実在性' / '網羅性' / '正確性' / '承認・職務分掌' / '監査証跡' / '期間帰属'` | ● |  |
| `kind` |  | `ControlKind = 'preventive' / 'detective'` | ● |  |
| `label` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `path` |  | `string` | ● |  |

### DataCheckAssignment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-data-check-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizDataCheckStore` (localStorage: `biz-data-check`) |
| 피참조 | [ClosingExceptionsInput](05-billing.md#closingexceptionsinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `status` | 対応状態 | `DataCheckStatus = 'open' / 'in-progress' / 'resolved'` | ● | 화면 `biz-data-check.ts` |
| `assignee` | 担当 | `string` |  | 화면 `biz-data-check.ts` |
| `dueDate` | 期限 | `string` |  | 화면 `biz-data-check.ts` |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `updatedAt` |  | `string` | ● |  |

### DataCheckCsvRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-data-check.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `DATA_CHECK_CSV_COLUMNS` (7건) @ `lib/biz-data-check.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `errorCode` | エラーコード | `string` | ● | 화면 `biz-data-check.ts` |
| `tableName` | テーブル名 | `string` | ● | 화면 `biz-data-check.ts` |
| `message` | エラー内容 | `string` | ● | 화면 `biz-data-check.ts` |
| `count` | 件数 | `number` | ● | 화면 `biz-data-check.ts` |
| `status` | 対応状態 | `string` | ● | 화면 `biz-data-check.ts` |
| `assignee` | 担当 | `string` | ● | 화면 `biz-data-check.ts` |
| `dueDate` | 期限 | `string` | ● | 화면 `biz-data-check.ts` |

### DataDeletionRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/data-deletion-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDataDeletionStore` (localStorage: `biz-data-deletions`) |
| 피참조 | [AuditSources](#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `scope` |  | `DataDeletionScope = 'member' / 'corporate'` | ● |  |
| `key` |  | `string` | ● |  |
| `memberNos` |  | `string[]` | ● |  |
| `before` |  | `DataDeletionCounts` | ● |  |
| `after` |  | `DataDeletionCounts` | ● |  |
| `reason` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### DataDeletionReportRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/data-deletion.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `DATA_DELETION_CSV_COLUMNS` (4건) @ `lib/data-deletion.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `category` | 区分 | `DataDeletionCategory` | ● | 화면 `data-deletion.ts` |
| `before` | 削除前の件数 | `number` | ● | 화면 `data-deletion.ts` |
| `after` | 削除後の件数 | `number` | ● | 화면 `data-deletion.ts` |
| `deleted` | 削除した件数 | `number` | ● | 화면 `data-deletion.ts` |

### DocPage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/tier/types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `ALL_DOC_PAGES` (0건) @ `tier/app/export-pages.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `path` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `Component` |  | `ComponentType` | ● |  |
| `archived` |  | `boolean` |  |  |

### DocsArchiveSection

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/tier/docs-archive-types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `TIER_ARCHIVE_SECTIONS` (0건) @ `tier/app/nav.ts` |
| 참조 엔티티 | [DocsArchiveRow](#docsarchiverow) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `rows` |  | `DocsArchiveRow[]` | ● |  |

### DocsNavGroup

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/docs-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `DOCS_NAV` (0건) @ `tier/app/nav.ts` |
| 참조 엔티티 | [DocsNavItem](#docsnavitem) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `desc` |  | `string` |  |  |
| `items` |  | `DocsNavItem[]` | ● |  |

### ExtractRequestRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-saved-views-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizSavedViewsStore` (localStorage: `biz-saved-views`) |
| 피참조 | [AuditSources](#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `requestedBy` | 依頼者 | `string` | ● | DB 사전 `requested_by` |
| `purpose` | 関係種別 | `string` | ● | DB 사전 `purpose` |
| `condition` | 適用条件 | `string` | ● | DB 사전 `condition` |
| `frequency` |  | `ExtractRequestFrequency = 'routine' / 'adhoc'` | ● |  |
| `desiredOn` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `withdrawn` |  | `{ at: string; by: string }` |  |  |

### ForbiddenTerm

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/portal-terms.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `MEMBER_FORBIDDEN_TERMS` (6건) @ `lib/member-app-terms.ts`<br>`PORTAL_FORBIDDEN_TERMS` (16건) @ `lib/portal-terms.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `term` |  | `string` | ● |  |
| `pattern` |  | `RegExp` | ● |  |

### IntegrationJobRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/integration-job.ts` (상속/결합: `IntegrationPreviewRow`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 차기 DB 후보 (추정) | `integration_jobs` — 일치 컬럼: status |
| 피참조 | [IntegrationJob](#integrationjob) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `status` | 状態 | `IntegrationJobRowStatus = 'imported' / 'duplicate' / 'failed'` | ● | DB `integration_jobs.status` |
| `reason` |  | `string` |  |  |

### SavedViewRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-saved-views-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizSavedViewsStore` (localStorage: `biz-saved-views`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `purpose` | 関係種別 | `string` | ● | DB 사전 `purpose` |
| `savedBy` |  | `string` | ● |  |
| `savedAt` |  | `string` | ● |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="controlexception"></a>ControlException | code, detail, odrno?, memberNo?, staffCode?, rewardOrderId?, path | 업무관리 | `lib/biz-controls.ts` |
| <a id="controlsummary"></a>ControlSummary | total, byCode, byObjective | 업무관리 | `lib/biz-controls.ts` |
| <a id="integrationpreview"></a>IntegrationPreview | headers, rows, failureCount | 업무관리 | `lib/integration-job.ts` |
| <a id="piidetectionresult"></a>PiiDetectionResult | hasPhoneNumber, hasEmail, hasAddressLike | 코디네이트 | `lib/pii-detection.ts` |
| <a id="rangeselection"></a>RangeSelection | start, end | 공통UI | `lib/date-range-picker.ts` |
| <a id="auditentry"></a>AuditEntry | id, at, by, category, target, action, before?, after?, reason?, approver? | — | `lib/audit-trail.ts` |
| <a id="auditsources"></a>AuditSources | clearedPayments, autoClearUndone?, differences, issuedReceipts, reminders, paymentErrorActions, memberStatusLog, clearingImportLog?, approvals, redBlackPairs, redBlackDocumentNos?, irregularCases … (+21) | — | `lib/audit-trail.ts` |
| <a id="biznavitem"></a>BizNavItem | label, path, description, role, status | — | `lib/biz-nav.ts` |
| <a id="controlinput"></a>ControlInput | orders, clients, offOrderRewardLines, clearedPayments, today, tariffRegistrations?, approvals? | — | `lib/biz-controls.ts` |
| <a id="datadeletionpreview"></a>DataDeletionPreview | targets, before, after, blockers, futureOrders | — | `lib/data-deletion.ts` |
| <a id="decisionqueue"></a>DecisionQueue | groups, total, badges | — | `lib/biz-queue.ts` |
| <a id="deletionclient"></a>DeletionClient | mbrno, corpContractNo?, childCount | — | `lib/data-deletion.ts` |
| <a id="deletionorder"></a>DeletionOrder | mbrno, orderDate, status | — | `lib/data-deletion.ts` |
| <a id="docsarchivelink"></a>DocsArchiveLink | to, label | — | `tier/docs-archive-types.ts` |
| <a id="docsarchiverow"></a>DocsArchiveRow | to, title, madeAt, current, note?, tier? | — | `tier/docs-archive-types.ts` |
| <a id="docsnavitem"></a>DocsNavItem | to, label, desc? | — | `lib/docs-nav.ts` |
| <a id="guarduser"></a>GuardUser | uid, email, displayName, personId?, membership?, contractServiceIds?, roles? | — | `lib/auth-guard-decision.ts` |
| <a id="hovercardposition"></a>HoverCardPosition | left, top | — | `lib/hover-card-position.ts` |
| <a id="hovercardpositioninput"></a>HoverCardPositionInput | clientX, clientY, viewportWidth, viewportHeight, cardWidth, cardHeight, zoom, margin?, offset? | — | `lib/hover-card-position.ts` |
| <a id="importinput"></a>ImportInput | kind, filename, preview, importedBy, importedAt | — | `store/integration-job-store.ts` |
| <a id="integrationpreviewrow"></a>IntegrationPreviewRow | line, externalId, data, errors | — | `lib/integration-job.ts` |
| <a id="jpdatetoken"></a>JpDateToken | text, date, index | — | `lib/jp-datetime.ts` |
| <a id="jptimerange"></a>JpTimeRange | start, end | — | `lib/jp-datetime.ts` |
| <a id="portalroutemeta"></a>PortalRouteMeta | title, appLabel | — | `lib/portal-route-meta.ts` |
| <a id="postaioptions"></a>PostAiOptions | timeoutMs? | — | `lib/ai-client.ts` |
| <a id="queuecounts"></a>QueueCounts | periodExceptions, dataIntegrityErrors, unmatchedPayments, couponDifferences, payoutIssues, documentFailures, decidableApprovals, contractDecisions, phoneCollections, memberRequests, municipalPending, noticeRequests | — | `lib/biz-queue.ts` |
| <a id="queuegroup"></a>QueueGroup | kind, label, count, path, tone | — | `lib/biz-queue.ts` |
| <a id="requiredstate"></a>RequiredState | filled, submitted | — | `lib/required-field.ts` |
| <a id="savedviewcontext"></a>SavedViewContext | couponPipeline, salesInvoices, salesMonth, salesPaymentByOrder, salesOrderFacts, orders, nannies | — | `lib/biz-saved-views.ts` |
| <a id="submitinput"></a>SubmitInput | kind, targetKey, targetLabel, field, from, to, reason, evidence?, requestedBy, wageRevision?, masterVersion?, corporateRegistration? … (+2) | — | `store/biz-approval-store.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="aiclienterrorkind"></a>AiClientErrorKind | `unauthorized` / `rejected` / `rate-limited` / `unavailable` / `invalid` / `timeout` / `failed` | `lib/ai-client.ts` |
| <a id="aimode"></a>AiMode | `rules` / `remote` | `lib/ai-mode.ts` |
| <a id="aisource"></a>AiSource | `rules` / `gemini` / `rules-fallback` | `lib/ai-source.ts` |
| <a id="approvaldecision"></a>ApprovalDecision | `approved` / `rejected` / `returned` | `lib/biz-approval.ts` |
| <a id="approvalkind"></a>ApprovalKind | `nanny-wage` / `wage-revision` / `rate-table` / `adjustment` / `closing-correction` / `closing-settings` / `corporate-terms` / `master-version` / `corporate-registration` / `monthly-payout` | `lib/biz-approval.ts` |
| <a id="approvalstatus"></a>ApprovalStatus | `pending` / `approved` / `rejected` / `returned` / `withdrawn` / `reverted` | `lib/biz-approval.ts` |
| <a id="auditcategory"></a>AuditCategory | `取込` / `入金消込` / `段階消込` / `領収書` / `督促` / `会員状態` / `決済NG対応` / `返金・回収方法` / `承認` / `赤黒訂正` / `イレギュラー` / `締め設定` / `オーダー変更` / `会員画面の閲覧` / `帳票送付` / `自治体請求` / `システム外売上` / `法人契約` / `オーダー外報酬` / `データ削除` / `処理連絡` / `締め処理` / `証明書発行` / `データ抽出` | `lib/audit-trail.ts` |
| <a id="biznavrole"></a>BizNavRole | `do` / `see` / `config` | `lib/biz-nav.ts` |
| <a id="biznavstatus"></a>BizNavStatus | `ready` / `planned` | `lib/biz-nav.ts` |
| <a id="controlexceptioncode"></a>ControlExceptionCode | `payment-without-result` / `minus-without-work` / `result-without-invoice` / `invoice-mismatch` / `cleared-without-invoice` / `reward-amount-mismatch` / `unapproved-tariff-change` | `lib/biz-controls.ts` |
| <a id="controlkind"></a>ControlKind | `preventive` / `detective` | `lib/biz-controls.ts` |
| <a id="controlobjective"></a>ControlObjective | `実在性` / `網羅性` / `正確性` / `承認・職務分掌` / `監査証跡` / `期間帰属` | `lib/biz-controls.ts` |
| <a id="coupondemokind"></a>CouponDemoKind | `awaiting-photo` / `awaiting-match` / `excess` / `overwritten-zero` / `missing` | `lib/mock-coupon-demo-seed.ts` |
| <a id="datacheckstatus"></a>DataCheckStatus | `open` / `in-progress` / `resolved` | `store/biz-data-check-store.ts` |
| <a id="datadeletionscope"></a>DataDeletionScope | `member` / `corporate` | `lib/data-deletion.ts` |
| <a id="extractrequestfrequency"></a>ExtractRequestFrequency | `routine` / `adhoc` | `store/biz-saved-views-store.ts` |
| <a id="guarddecision"></a>GuardDecision | `loading` / `login` / `membership` / `ok` | `lib/auth-guard-decision.ts` |
| <a id="integrationjobrowstatus"></a>IntegrationJobRowStatus | `imported` / `duplicate` / `failed` | `lib/integration-job.ts` |
| <a id="integrationjobstatus"></a>IntegrationJobStatus | `success` / `partial` / `failed` / `duplicate` | `lib/integration-job.ts` |
| <a id="integrationkind"></a>IntegrationKind | `v-one` / `paygent` / `mizuho-factor` / `moneytree` / `municipal-payment` / `electronic-voucher` / `kintone-approval` / `reward-lines` / `corporate-contractors` | `lib/integration-job.ts` |
| <a id="microphonepermission"></a>MicrophonePermission | `granted` / `denied` / `prompt` / `unknown` | `lib/speech-input.ts` |
| <a id="portalrole"></a>PortalRole | `member` / `nanny` | `lib/portal-route-meta.ts` |
| <a id="profileproofreadfield"></a>ProfileProofreadField | `intro` / `policy` | `lib/profile-proofread-schema.ts` |
| <a id="queuekind"></a>QueueKind | `period` / `data` / `payment` / `coupon` / `municipal` / `payout` / `document` / `approval` / `contract` / `collection` / `member` / `notice` | `lib/biz-queue.ts` |
| <a id="queuetone"></a>QueueTone | `danger` / `warn` | `lib/biz-queue.ts` |
| <a id="rangemode"></a>RangeMode | `single` / `range` | `lib/date-range-picker.ts` |
| <a id="requiredtone"></a>RequiredTone | `filled` / `empty-pre` / `empty-post` | `lib/required-field.ts` |
| <a id="statussemantic"></a>StatusSemantic | `ok` / `warning` / `error` / `pending-approval` / `inactive` / `info` / `neutral` | `lib/status-tones.ts` |
