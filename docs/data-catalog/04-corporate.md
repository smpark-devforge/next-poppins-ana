# 법인·자치체 (法人/自治体)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

법인 My 페이지(/corp)·법인 계약·명부·법인 요금, 자치체 계약·청구·보조율을 다룹니다.

- 핵심 엔티티 **29개** · 기타 타입 46개 · 코드값(열거형) 9개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [CorporateFeeContract](#corporatefeecontract) | 9 | 업무관리 | store | — | `lib/corp-contract-fee.ts` |
| [CorporateRegistrationDraft](#corporateregistrationdraft) | 5 | 업무관리 | store | — | `store/biz-corporate-store.ts` |
| [SubsidyRate](#subsidyrate) | 9 | 업무관리 | SUBSIDY_RATES(3) | — | `lib/subsidy-rate.ts` |
| [ChildDecisionRecord](#childdecisionrecord) | 6 | — | store | — | `store/biz-corporate-store.ts` |
| [ContractBillingRules](#contractbillingrules) | 5 | — | — | — | `lib/contract-billing-rules.ts` |
| [Contractor](#contractor) | 13 | — | CONTRACTORS(13) | — | `lib/master/contractor.ts` |
| [ContractorBillingProfile](#contractorbillingprofile) | 4 | — | — | — | `lib/master/contractor.ts` |
| [ContractTerminationRecord](#contractterminationrecord) | 4 | — | store | — | `store/biz-corporate-store.ts` |
| [CorpInvoiceDownload](#corpinvoicedownload) | 2 | — | store | — | `store/corp-invoice-download-store.ts` |
| [CorpNoticeRecord](#corpnoticerecord) | 5 | — | store | — | `lib/corp-notice.ts` |
| [CorpNoticeSettings](#corpnoticesettings) | 2 | — | DEFAULT_CORP_NOTICE_SETTINGS(2) | — | `lib/corp-notice.ts` |
| [CorporateAuditRecord](#corporateauditrecord) | 8 | — | store | — | `store/biz-corporate-store.ts` |
| [CorporateContractTerms](#corporatecontractterms) | 6 | — | — | — | `lib/master/contractor.ts` |
| [CorporateLeaveRecord](#corporateleaverecord) | 5 | — | store | — | `store/corporate-roster-store.ts` |
| [CorporateSuspensionPeriod](#corporatesuspensionperiod) | 8 | — | store | — | `store/corporate-roster-store.ts` |
| [CorpUsageRow](#corpusagerow) | 10 | — | CORP_USAGE_CSV_COLUMNS(10) | — | `lib/corp-portal.ts` |
| [EmployeeDiscountRow](#employeediscountrow) | 8 | — | buildEmployeeDiscountRows(), EMPLOYEE_DISCOUNT_CSV_COLUMNS(8) | — | `lib/employee-discount.ts` |
| [EnrollmentListRow](#enrollmentlistrow) | 7 | — | ENROLLMENT_LIST_CSV_COLUMNS(7) | — | `lib/corporate-enrollment.ts` |
| [Facility](#facility) | 8 | — | FACILITIES(2) | — | `lib/master/facility.ts` |
| [MunicipalExportTemplateDefinition](#municipalexporttemplatedefinition) | 3 | — | MUNICIPAL_EXPORT_TEMPLATE_DEFINITIONS(4) | — | `lib/municipal-export-templates.generated.ts` |
| [MunicipalInvoiceAuditRecord](#municipalinvoiceauditrecord) | 8 | — | store | — | `lib/municipal-invoice.ts` |
| [MunicipalInvoiceDraft](#municipalinvoicedraft) | 28 | — | buildMunicipalDrafts(), buildMunicipalInvoiceDrafts() | — | `lib/municipal-invoice.ts` |
| [MunicipalInvoicePaymentAllocation](#municipalinvoicepaymentallocation) | 6 | — | — | — | `lib/municipal-invoice.ts` |
| [MunicipalInvoiceStatusRecord](#municipalinvoicestatusrecord) | 7 | — | store | — | `lib/municipal-invoice.ts` |
| [MunicipalInvoiceSubmission](#municipalinvoicesubmission) | 3 | — | — | — | `lib/municipal-invoice.ts` |
| [MunicipalPaymentProjection](#municipalpaymentprojection) | 3 | — | store | — | `lib/municipal-payment.ts` |
| [MunicipalReceivableRow](#municipalreceivablerow) | 21 | — | buildMunicipalReceivables() | — | `lib/municipal-receivable.ts` |
| [PlanContract](#plancontract) | 18 | — | PLAN_CONTRACTS(11) | — | `lib/master/plan-contract.ts` |
| [RosterSnapshotEntry](#rostersnapshotentry) | 4 | — | store | — | `lib/corp-roster-snapshot.ts` |

## 핵심 엔티티 상세

### CorporateFeeContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corp-contract-fee.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 5개 |
| 상태 저장소 | `useCorporateFeeStore` (localStorage: `biz-corporate-fees`) |
| 피참조 | [ResolveCorporateInput](#resolvecorporateinput), [EffectiveCorporateFees](06-master.md#effectivecorporatefees), [CorporateFeeSources](06-master.md#corporatefeesources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `corpName` | `string` | ● |
| `annualYen` | `number` | ● |
| `startMonth` | `string` | ● |
| `endedMonth` | `string` |  |
| `registeredChargeYen` | `number` |  |
| `terminatedOn` | `string` |  |
| `createdAt` | `string` | ● |
| `createdBy` | `string` | ● |

### CorporateRegistrationDraft

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-corporate-store.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 참조 엔티티 | [CorporateRegistrationInput](#corporateregistrationinput) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `input` | `CorporateRegistrationInput` | ● |
| `rateText` | `RegistrationRateText` | ● |
| `savedBy` | `string` | ● |
| `savedAt` | `string` | ● |

### SubsidyRate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/subsidy-rate.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `SUBSIDY_RATES` (3건) @ `lib/subsidy-rate.ts` |
| 참조 엔티티 | [SubsidyRateValueVersion](#subsidyratevalueversion) |
| 피참조 | [CalcMasters](06-master.md#calcmasters) |
| ID 참조 (추정) | `municipalityCode` → [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `code` | `string` | ● |
| `municipalityCode` 🔗 [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | `string` | ● |
| `program` | `SubsidyProgram = 'kyotaku' / 'tokyo-bs-taiki' / 'tokyo-bs-ichiji' / 'sanzen-sango'` | ● |
| `fiscalYear` | `number` | ● |
| `municipalYenPerHour` | `number` | ● |
| `memberYenPerHour` | `number` | ● |
| `monthlyCapYen` | `number` |  |
| `provisional` | `true` | ● |
| `history` | `{ base: SubsidyRateValues; versions: readonly SubsidyRateValueVersion[] }` |  |

### ChildDecisionRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-corporate-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `childName` | `string` | ● |
| `kind` | `ChildDecisionKind = 'exception-applied' / 'eligibility-ended'` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |
| `reason` | `string` |  |

### ContractBillingRules

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/contract-billing-rules.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 피참조 | [PlanContract](#plancontract), [ProductRow](06-master.md#productrow) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `closingDay` | `number` |  |
| `facilityFeePercent` | `number` |  |
| `taxiAfter` | `string` |  |
| `cancelFeeTaxable` | `boolean` |  |
| `lateNightUnitMinutes` | `number` |  |

### Contractor

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/contractor.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CONTRACTORS` (13건) @ `lib/master/contractor.ts` |
| 참조 엔티티 | [ContractorBillingProfile](#contractorbillingprofile), [CorporateContractTerms](#corporatecontractterms) |
| ID 참조 (추정) | `municipalityCode` → [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code |
| ID로 피참조 (추정) | [Facility](#facility).contractorId, [PlanContract](#plancontract).contractorId, [ChildContract](03-order.md#childcontract).contractorId — [관계 목록](12-relations.md#contractor-contractorid) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractorId` | `string` | ● |
| `kind` | `'individual' \| 'corporate' \| 'municipality'` | ● |
| `name` | `string` | ● |
| `corpContractNo` | `string` |  |
| `municipalityCode` 🔗 [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | `string` |  |
| `billing` | `ContractorBillingProfile` | ● |
| `contacts` | `{ name: string; role?: string; email?: string; phone?: string }[]` |  |
| `notes` | `string` |  |
| `sameDayOrderAllowed` | `boolean` |  |
| `corporateTerms` | `CorporateContractTerms` |  |
| `sharePercent` | `number` |  |
| `validFrom` | `string` | ● |
| `validTo` | `string` |  |

### ContractorBillingProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/contractor.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [Contractor](#contractor) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `issueInvoice` | `boolean` | ● |
| `invoiceUnit` | `'order' \| 'addressee-month' \| 'facility-month'` |  |
| `closingDay` | `number` |  |
| `addressee` | `string` |  |

### ContractTerminationRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-corporate-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `endDate` | `string` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |
| `reason` | `string` |  |

### CorpInvoiceDownload

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/corp-invoice-download-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCorpInvoiceDownloadStore` (localStorage: `corp-invoice-downloads`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `at` | `string` | ● |
| `by` | `string` | ● |

### CorpNoticeRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corp-notice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useCorpNoticeStore` (localStorage: `corp-notices`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `kind` | `CorpNoticeKind = 'pre-notice' / 'billing-notice' / 'download-reminder'` | ● |
| `contractNo` | `string` | ● |
| `month` | `string` | ● |
| `at` | `string` | ● |
| `by` | `string` | ● |

### CorpNoticeSettings

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corp-notice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `DEFAULT_CORP_NOTICE_SETTINGS` (2건) @ `lib/corp-notice.ts` |
| 상태 저장소 | `useCorpNoticeStore` (localStorage: `corp-notices`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `preNoticeDaysBefore` | `number` | ● |
| `reminderStartDaysAfter` | `number` | ● |

### CorporateAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-corporate-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `at` | `string` | ● |
| `by` | `string` | ● |
| `target` | `string` | ● |
| `action` | `string` | ● |
| `before` | `string` |  |
| `after` | `string` |  |
| `reason` | `string` |  |

### CorporateContractTerms

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/contractor.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [Contractor](#contractor) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `limitAge` | `number` | ● |
| `siblingExemption` | `boolean` | ● |
| `ageEvaluationBasis` | `AgeEvaluationBasis = 'use-date' / 'birth-month' / 'fiscal-year-end'` | ● |
| `approvalRequired` | `boolean` | ● |
| `seatLimit` | `number` | ● |
| `seatUsed` | `number` | ● |

### CorporateLeaveRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/corporate-roster-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCorporateRosterStore` (localStorage: `corporate-roster`) |
| 피참조 | [CalcMastersState](06-master.md#calcmastersstate) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `leaveDate` | `string` | ● |
| `by` | `string` | ● |
| `at` | `string` | ● |
| `requestId` | `string` |  |

### CorporateSuspensionPeriod

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/corporate-roster-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useCorporateRosterStore` (localStorage: `corporate-roster`) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractNo` | `string` | ● |
| `from` | `string` | ● |
| `to` | `string` |  |
| `by` | `string` | ● |
| `at` | `string` | ● |
| `requestId` | `string` |  |
| `resumedBy` | `string` |  |
| `resumeRequestId` | `string` |  |

### CorpUsageRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corp-portal.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CORP_USAGE_CSV_COLUMNS` (10건) @ `lib/corp-portal.ts` |
| 참조 엔티티 | [MonthlyCapUsage](05-billing.md#monthlycapusage) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `date` | `string` | ● |
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `employeeNo` | `string` |  |
| `hours` | `number` | ● |
| `totalYen` | `number` | ● |
| `corpYen` | `number` | ● |
| `memberYen` | `number` | ● |
| `cap` | `MonthlyCapUsage` |  |

### EmployeeDiscountRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/employee-discount.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildEmployeeDiscountRows()` @ `lib/employee-discount.ts`<br>`EMPLOYEE_DISCOUNT_CSV_COLUMNS` (8건) @ `lib/employee-discount.ts` |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `usedOn` | `string` | ● |
| `grossYen` | `number` | ● |
| `targetYen` | `number` | ● |
| `employeeBurdenYen` | `number` | ● |
| `groupChargeYen` | `number` | ● |

### EnrollmentListRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corporate-enrollment.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ENROLLMENT_LIST_CSV_COLUMNS` (7건) @ `lib/corporate-enrollment.ts` |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `memberName` | `string` | ● |
| `corpContractNo` | `string` | ● |
| `corpName` | `string` | ● |
| `employeeNo` | `string` | ● |
| `feePolicy` | `string` | ● |
| `checks` | `string` | ● |

### Facility

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/facility.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `FACILITIES` (2건) @ `lib/master/facility.ts` |
| ID 참조 (추정) | `contractorId` → [Contractor](#contractor).contractorId |
| ID로 피참조 (추정) | [OrderInvoiceRow](05-billing.md#orderinvoicerow).facilityId, [CooSysOrder](03-order.md#coosysorder).facilityId — [관계 목록](12-relations.md#facility-facilityid) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `facilityId` | `string` | ● |
| `contractorId` 🔗 [Contractor](#contractor).contractorId | `string` | ● |
| `name` | `string` | ● |
| `facilityType` | `FacilityType = 'hotel' / 'nursery' / 'afterschool' / 'event-venue' / 'other'` | ● |
| `addressee` | `string` |  |
| `address` | `string` |  |
| `validFrom` | `string` | ● |
| `validTo` | `string` |  |

### MunicipalExportTemplateDefinition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-export-templates.generated.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `MUNICIPAL_EXPORT_TEMPLATE_DEFINITIONS` (4건) @ `lib/municipal-export-templates.generated.ts` |
| 참조 엔티티 | [MunicipalExportColumnDefinition](#municipalexportcolumndefinition) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `formType` | `string` | ● |
| `columns` | `readonly MunicipalExportColumnDefinition[]` | ● |

### MunicipalInvoiceAuditRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useMunicipalInvoiceStore` (localStorage: `biz-municipal-invoices`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `id` | `string` | ● |
| `key` | `string` | ● |
| `municipalityName` | `string` | ● |
| `billingMonth` | `string` | ● |
| `at` | `string` | ● |
| `by` | `string` | ● |
| `action` | `string` | ● |
| `detail` | `string` |  |

### MunicipalInvoiceDraft

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildMunicipalDrafts()` @ `lib/municipal-drafts.ts`<br>`buildMunicipalInvoiceDrafts()` @ `lib/municipal-invoice.ts` |
| 참조 엔티티 | [MunicipalInvoiceDetail](#municipalinvoicedetail), [MunicipalInvoiceAttachment](#municipalinvoiceattachment), [MunicipalInvoiceSubmission](#municipalinvoicesubmission), [MunicipalInvoicePaymentAllocation](#municipalinvoicepaymentallocation) |
| ID 참조 (추정) | `municipalityCode` → [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `key` | `string` | ● |
| `municipalityCode` 🔗 [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | `string` | ● |
| `municipalityName` | `string` | ● |
| `billingMonth` | `string` | ● |
| `addressee` | `string` | ● |
| `department` | `string` | ● |
| `formType` | `string` | ● |
| `submissionMethod` | `string` | ● |
| `paymentCycle` | `string` | ● |
| `closeDay` | `number` | ● |
| `memberTypeCodes` | `string[]` | ● |
| `details` | `MunicipalInvoiceDetail[]` | ● |
| `orderCount` | `number` | ● |
| `childCount` | `number` | ● |
| `totalYen` | `number` | ● |
| `aggregateCapYen` | `number` |  |
| `capUsagePercent` | `number` |  |
| `status` | `MunicipalInvoiceStatus = 'draft' / 'submitted' / 'awaiting-payment' / 'cleared'` | ● |
| `updatedAt` | `string` |  |
| `updatedBy` | `string` |  |
| `attachments` | `MunicipalInvoiceAttachment[]` | ● |
| `canSubmit` | `boolean` | ● |
| `attentionReasons` | `string[]` | ● |
| `claimWarnings` | `string[]` | ● |
| `submission` | `MunicipalInvoiceSubmission` |  |
| `paidYen` | `number` | ● |
| `balanceYen` | `number` | ● |
| `paymentAllocations` | `MunicipalInvoicePaymentAllocation[]` | ● |

### MunicipalInvoicePaymentAllocation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [MunicipalInvoiceStatusRecord](#municipalinvoicestatusrecord), [MunicipalInvoiceDraft](#municipalinvoicedraft) |
| ID 참조 (추정) | `jobId` → [IntegrationJob](09-system.md#integrationjob).id |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `externalId` | `string` | ● |
| `paidOn` | `string` | ● |
| `allocatedYen` | `number` | ● |
| `jobId` 🔗 [IntegrationJob](09-system.md#integrationjob).id | `string` | ● |
| `recordedAt` | `string` | ● |
| `recordedBy` | `string` | ● |

### MunicipalInvoiceStatusRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useMunicipalInvoiceStore` (localStorage: `biz-municipal-invoices`) |
| 참조 엔티티 | [MunicipalInvoiceAttachmentCheck](#municipalinvoiceattachmentcheck), [MunicipalInvoiceSubmission](#municipalinvoicesubmission), [MunicipalInvoicePaymentAllocation](#municipalinvoicepaymentallocation) |
| 피참조 | [MunicipalDraftsInput](#municipaldraftsinput) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `status` | `MunicipalInvoiceStatus = 'draft' / 'submitted' / 'awaiting-payment' / 'cleared'` | ● |
| `updatedAt` | `string` | ● |
| `updatedBy` | `string` | ● |
| `attachmentChecks` | `Record<string, MunicipalInvoiceAttachmentCheck>` |  |
| `submission` | `MunicipalInvoiceSubmission` |  |
| `paidYen` | `number` |  |
| `paymentAllocations` | `MunicipalInvoicePaymentAllocation[]` |  |

### MunicipalInvoiceSubmission

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [MunicipalInvoiceStatusRecord](#municipalinvoicestatusrecord), [MunicipalInvoiceDraft](#municipalinvoicedraft) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `submittedAt` | `string` | ● |
| `submittedBy` | `string` | ● |
| `method` | `string` | ● |

### MunicipalPaymentProjection

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-payment.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useMunicipalInvoiceStore` (localStorage: `biz-municipal-invoices`) |
| 참조 엔티티 | [MunicipalPaymentRow](#municipalpaymentrow), [MunicipalPaymentAllocation](#municipalpaymentallocation) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `payment` | `MunicipalPaymentRow` | ● |
| `allocations` | `MunicipalPaymentAllocation[]` | ● |
| `unallocatedYen` | `number` | ● |

### MunicipalReceivableRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/municipal-receivable.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildMunicipalReceivables()` @ `lib/municipal-receivable.ts` |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`municipalityCode` → [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code<br>`memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno | `string` | ● |
| `memberNo` | `string` | ● |
| `clientName` | `string` | ● |
| `municipalityCode` 🔗 [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | `string` | ● |
| `municipalityName` | `string` | ● |
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code | `string` | ● |
| `useDay` | `string` | ● |
| `usedMinutes` | `number` | ● |
| `subsidyRateCode` | `string` |  |
| `municipalYenPerHour` | `number` |  |
| `memberYenPerHour` | `number` |  |
| `monthlyCapYen` | `number` |  |
| `childUsrnos` | `string[]` | ● |
| `childNames` | `string[]` | ● |
| `childDocuments` | `{ usrno: string; name: string; expiresOn?: string }[]` | ● |
| `submissionCoupons` | `{ label: string; received: boolean }[]` | ● |
| `cancelledCompensation` | `boolean` |  |
| `municipalYen` | `number` | ● |
| `memberYen` | `number` | ● |
| `corpYen` | `number` | ● |
| `status` | `MunicipalReceivableStatus = 'awaiting-import'` | ● |

### PlanContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/plan-contract.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `PLAN_CONTRACTS` (11건) @ `lib/master/plan-contract.ts` |
| 참조 엔티티 | [CostBearerRule](06-master.md#costbearerrule), [ProductEntitlement](06-master.md#productentitlement), [EligibilityRule](06-master.md#eligibilityrule), [ContractBillingRules](#contractbillingrules) |
| ID 참조 (추정) | `contractorId` → [Contractor](#contractor).contractorId<br>`planId` → [ServicePlan](06-master.md#serviceplan).planId |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `contractId` | `string` | ● |
| `contractorId` 🔗 [Contractor](#contractor).contractorId | `string` | ● |
| `planId` 🔗 [ServicePlan](06-master.md#serviceplan).planId | `ServicePlanId` | ● |
| `title` | `string` | ● |
| `rateOverride` | `RateOverride` |  |
| `costBearers` | `CostBearerRule[]` | ● |
| `entitlements` | `ProductEntitlement[]` | ● |
| `eligibility` | `EligibilityRule` |  |
| `assignRestrictions` | `string[]` |  |
| `billingRules` | `ContractBillingRules` |  |
| `accountingCompany` | `AccountingCompany = 'family-care' / 'professional'` |  |
| `accountingCategory` | `AccountingCategory = '会員' / '法人' / '支援事業' / '施設' / 'その他'` | ● |
| `program` | `string` |  |
| `legacyCode` | `string` |  |
| `facilityIds` | `string[]` |  |
| `validFrom` | `string` | ● |
| `validTo` | `string` |  |
| `compat` | `{ productId: string; middleCategory: ServiceMiddleCategoryCode; priceBookId: PriceBookId; defaultForProduct?:…` | ● |

### RosterSnapshotEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/corp-roster-snapshot.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCorporateRosterSnapshotStore` (localStorage: `corporate-roster-snapshots`) |
| 참조 엔티티 | [CorpRosterRow](#corprosterrow) |

| 필드 | 타입 | 필수 |
|---|---|:-:|
| `memberNo` | `string` | ● |
| `status` | `CorpRosterRow['status']` | ● |
| `joinDate` | `string` | ● |
| `leaveDate` | `string` |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="enrollmentcandidate"></a>EnrollmentCandidate | memberNo, memberName, nameKana, phone, corpContractNo, employeeNo | 업무관리 | `lib/corporate-enrollment.ts` |
| <a id="corporateregistrationinput"></a>CorporateRegistrationInput | contractNo, name, startDate, limitAge, siblingExemption, ageEvaluationBasis, approvalRequired, seatLimit, priceBookIds, defaultPriceBookId?, corporateShare, corporateUnitRateYen? … (+7) | 업무관리 | `lib/corporate-registration.ts` |
| <a id="enrollmentclientref"></a>EnrollmentClientRef | mbrno, name, nameKana, phone, joinStatus? | 업무관리 | `lib/corporate-enrollment.ts` |
| <a id="enrollmentcontractref"></a>EnrollmentContractRef | contractNo, name, active | 업무관리 | `lib/corporate-enrollment.ts` |
| <a id="renewalgapcheck"></a>RenewalGapCheck | kind, contract | 업무관리 | `lib/corporate-terms.ts` |
| <a id="resolvedcorporatecontract"></a>ResolvedCorporateContract | endDate?, active, term?, nextTerm?, termEndedMonth?, renewalPending, renewalGap | 업무관리 | `lib/corporate-terms.ts` |
| <a id="burdenbreakdownrow"></a>BurdenBreakdownRow | key, label, memberYen, corpYen | — | `lib/corp-usage-detail.ts` |
| <a id="childorderrow"></a>ChildOrderRow | odrno, date, time, state | — | `lib/corp-member-children.ts` |
| <a id="contractdocument"></a>ContractDocument | expiresOn, receivedOn? | — | `lib/contract-document.ts` |
| <a id="contractfeecharge"></a>ContractFeeCharge | contractNo, corpName, month, amountYen | — | `lib/corp-contract-fee.ts` |
| <a id="contractterm"></a>ContractTerm | termStart, termEnd, renewalMonth | — | `lib/contract-term.ts` |
| <a id="corpnoticetarget"></a>CorpNoticeTarget | contractNo, corpName, month, totalYen | — | `lib/corp-notice.ts` |
| <a id="corporateapplicationrow"></a>CorporateApplicationRow | key, mbrno, memberName, usrno, childName, memberTypeCode, memberTypeName, contractorName, planNames, corporateNumber, appliedAt | — | `lib/corporate-applications.ts` |
| <a id="corporatechildlike"></a>CorporateChildLike | contractNo, memberName, childName, childAge, hasYoungerSibling, birthMonth | — | `lib/corporate-terms.ts` |
| <a id="corporatecontractwithservice"></a>CorporateContractWithService | contractService? | — | `lib/corporate-terms.ts` |
| <a id="corporatecsverror"></a>CorporateCsvError | line, reason | — | `lib/corporate-registration.ts` |
| <a id="corporatefeecontractsummary"></a>CorporateFeeContractSummary | chargedYen, refundYen, activeMonths | — | `lib/corp-contract-fee.ts` |
| <a id="corporatefeeledgerrow"></a>CorporateFeeLedgerRow | contractNo, corpName, status | — | `lib/corp-contract-fee.ts` |
| <a id="corporateregistration"></a>CorporateRegistration | contract, service, overrides | — | `lib/corporate-registration.ts` |
| <a id="corporatetermdiff"></a>CorporateTermDiff | key, from, to | — | `lib/corporate-terms.ts` |
| <a id="corprosterrow"></a>CorpRosterRow | memberNo, memberName, employeeNo?, corpInternalCode?, department?, status, joinDate, leaveDate?, suspendedFrom?, resumedOn? | — | `lib/corp-portal.ts` |
| <a id="corpusagedetail"></a>CorpUsageDetail | odrno, branchName, orderKind, memberNo, memberName, userName, useDate, planTime, billedHours, actualTime, rows | — | `lib/corp-usage-detail.ts` |
| <a id="duecorpnotice"></a>DueCorpNotice | kind, contractNo, corpName, month | — | `lib/corp-notice.ts` |
| <a id="employeefilter"></a>EmployeeFilter | name, employeeNo | — | `lib/corp-portal.ts` |
| <a id="enrollmentcheck"></a>EnrollmentCheck | key, level, message | — | `lib/corporate-enrollment.ts` |
| <a id="entitlementusage"></a>EntitlementUsage | productId, holderKind, holderName, usrno?, tier?, unit, granted, consumed, planned, remaining, exceeded | — | `lib/entitlement-usage.ts` |
| <a id="feeschedulerow"></a>FeeScheduleRow | month, revenueYen, deferredYen | — | `lib/corp-contract-fee.ts` |
| <a id="journalline"></a>JournalLine | month, debit, credit, amountYen, memo | — | `lib/corp-contract-fee.ts` |
| <a id="municipaldraftsinput"></a>MunicipalDraftsInput | orders, clients, overlays, municipalityOverrides, cancelledSubsidySettings, records, now, masters | — | `lib/municipal-drafts.ts` |
| <a id="municipalexportcolumndefinition"></a>MunicipalExportColumnDefinition | field, label | — | `lib/municipal-export-templates.generated.ts` |
| <a id="municipalexportrow"></a>MunicipalExportRow | billingMonth, municipalityName, addressee, department, memberNo, clientName, childNames, useDay, usedMinutes, municipalYenPerHour, municipalYen, odrno … (+1) | — | `lib/municipal-export-templates.ts` |
| <a id="municipalinvoiceattachment"></a>MunicipalInvoiceAttachment | id, label, subject, required, received, source, expiresOn?, expiry?, updatedAt?, updatedBy? | — | `lib/municipal-invoice.ts` |
| <a id="municipalinvoiceattachmentcheck"></a>MunicipalInvoiceAttachmentCheck | received, updatedAt, updatedBy | — | `lib/municipal-invoice.ts` |
| <a id="municipalinvoicedetail"></a>MunicipalInvoiceDetail | odrno, memberNo, clientName, childUsrnos, childNames, useDay, usedMinutes, subsidyRateCode?, municipalYenPerHour?, municipalYen, monthlyCapYen?, cancelledCompensation? | — | `lib/municipal-invoice.ts` |
| <a id="municipalitytotal"></a>MunicipalityTotal | municipalityName, totalYen, count | — | `lib/municipal-receivable.ts` |
| <a id="municipalpaymentallocation"></a>MunicipalPaymentAllocation | draftKey, billingMonth, allocatedYen | — | `lib/municipal-payment.ts` |
| <a id="municipalpaymentdraftbalance"></a>MunicipalPaymentDraftBalance | key, municipalityCode, municipalityName, billingMonth, totalYen, paidYen | — | `lib/municipal-payment.ts` |
| <a id="municipalpaymentrow"></a>MunicipalPaymentRow | externalId, municipalityCode, paidOn, amountYen | — | `lib/municipal-payment.ts` |
| <a id="municipalshare"></a>MunicipalShare | percent, name, memberTypeCode, program, contractServiceId?, municipalityCode, includeCancelled, provisional | — | `lib/municipal-share.ts` |
| <a id="publishedcorpinvoice"></a>PublishedCorpInvoice | invoiceNo, corpContractNo, addressee, month, totalYen, publishedOn | — | `lib/corp-invoice-reminder.ts` |
| <a id="resolvecorporateinput"></a>ResolveCorporateInput | baseContracts, registered, children, approvals, decisions, terminations, month, feeContracts?, products? | — | `lib/corporate-terms.ts` |
| <a id="resolvedcorporatecheck"></a>ResolvedCorporateCheck | child, contract, result, decision? | — | `lib/corporate-terms.ts` |
| <a id="subsidyquote"></a>SubsidyQuote | municipalYen, memberYen, totalYen | — | `lib/subsidy-rate.ts` |
| <a id="subsidyraterow"></a>SubsidyRateRow | municipalityCode, program, fiscalYear, municipalYenPerHour, memberYenPerHour, monthlyCapYen? | — | `lib/subsidy-rate.ts` |
| <a id="subsidyratevalueversion"></a>SubsidyRateValueVersion | field, value, effectiveFrom, effectiveTo? | — | `lib/subsidy-rate.ts` |
| <a id="undownloadedcorpinvoice"></a>UndownloadedCorpInvoice | daysSincePublished | — | `lib/corp-invoice-reminder.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="childdecisionkind"></a>ChildDecisionKind | `exception-applied` / `eligibility-ended` | `lib/corporate-terms.ts` |
| <a id="corpnoticekind"></a>CorpNoticeKind | `pre-notice` / `billing-notice` / `download-reminder` | `lib/corp-notice.ts` |
| <a id="corporatetermkey"></a>CorporateTermKey | `limitAge` / `siblingExemption` / `ageEvaluationBasis` / `corporateShare` / `approvalRequired` / `seatLimit` / `seatOverageFeeYen` / `issueInvoice` / `closingDay` / `addressee` | `lib/corporate-terms.ts` |
| <a id="enrollmentfeepolicy"></a>EnrollmentFeePolicy | `member-pays` / `corporate-billed` / `exempt` | `lib/corporate-enrollment.ts` |
| <a id="facilitytype"></a>FacilityType | `hotel` / `nursery` / `afterschool` / `event-venue` / `other` | `lib/master/facility.ts` |
| <a id="municipalexportfield"></a>MunicipalExportField | `billingMonth` / `municipalityName` / `addressee` / `department` / `memberNo` / `clientName` / `childNames` / `useDay` / `usedMinutes` / `municipalYenPerHour` / `municipalYen` / `odrno` / `invoiceTotalYen` | `lib/municipal-export-templates.generated.ts` |
| <a id="municipalinvoicestatus"></a>MunicipalInvoiceStatus | `draft` / `submitted` / `awaiting-payment` / `cleared` | `lib/municipal-invoice.ts` |
| <a id="municipalreceivablestatus"></a>MunicipalReceivableStatus | `awaiting-import` | `lib/municipal-receivable.ts` |
| <a id="subsidyprogram"></a>SubsidyProgram | `kyotaku` / `tokyo-bs-taiki` / `tokyo-bs-ichiji` / `sanzen-sango` | `lib/subsidy-rate.ts` |
