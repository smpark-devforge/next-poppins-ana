# 차기 포핀즈 목업 코드 카탈로그

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · 관련: [데이터 카탈로그](../data-catalog/README.md)

## 이 문서는

목업이 쓰는 코드값(상태·구분·종별 등 공통코드)을 소스에서 자동 추출해, 코드 그룹별로 값·표시명(라벨)·사용 필드·차기 DB CHECK 제약과의 대응을 정리한 카탈로그입니다.

- **기준이 아닙니다.** 우선순위는 설계서 → 차기 DB 정의(`db/schema.sql`) → 화면 소스이며, 이 카탈로그는 화면 소스를 정리한 것입니다.
- 목업의 코드값은 영문 키(`pending`)와 일본어 값(`自宅`)이 섞여 있습니다. 차기 DB는 대부분 영문 키를 쓰므로, 일본어 값 코드는 DB 후보가 잘 붙지 않습니다.
- 「DB CHECK 후보」와 「라벨 맵」 대응은 기계적으로 고른 **추정**입니다.

## 추출 대상

| 종류 | 설명 | 수 |
|---|---|--:|
| 열거형 타입 | `type X = 'a' \| 'b'` 형태의 export된 리터럴 유니온 | 311 |
| 상수 배열 | `X_OPTIONS = ['a','b'] as const` 처럼 이름이 *OPTIONS/*KINDS/*TYPES/*STATUSES 등인 문자열 배열 | 30 |
| 인라인 | 엔티티 필드에 직접 쓴 리터럴 유니온 (같은 값 집합은 하나로 묶음) | 134 |
| 라벨 맵 | `Record<코드타입, string>` 등 코드→표시명 객체 (CSS 클래스·톤 맵 제외) | 219 |
| 마스터 코드 테이블 | `lib/master/` 등의 코드+명칭 리터럴 배열 | 17 |
| 차기 DB CHECK 코드 | `schema.sql`의 `= ANY (ARRAY[...])` 제약 | 237 |

## 문서 목록

| 문서 | 코드 그룹 | 라벨 있음 | DB 후보 있음 |
|---|--:|--:|--:|
| [회원·가족 (ユーザー/会員)](01-member.md) | 68 | 25 | 7 |
| [내니·스태프 (ナニー/ワーカー)](02-nanny.md) | 46 | 11 | 6 |
| [오더·의뢰·매칭 (オーダー/依頼/マッチング)](03-order.md) | 115 | 38 | 11 |
| [법인·자치체 (法人/自治体)](04-corporate.md) | 20 | 8 | 1 |
| [청구·입금·정산 (請求/入金/精算)](05-billing.md) | 97 | 42 | 12 |
| [서비스·요금 마스터 (マスタ)](06-master.md) | 41 | 10 | 7 |
| [커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)](07-communication.md) | 48 | 23 | 6 |
| [경영 대시보드·분석 (DX)](08-dashboard.md) | 8 | 3 | 1 |
| [운영·시스템 공통](09-system.md) | 32 | 9 | 3 |
| [마스터 코드 테이블](20-master-code-tables.md) | 17 테이블 | | |
| [차기 DB CHECK 코드값과 목업 대응](21-db-check-codes.md) | 237 컬럼 | | |
| [code-catalog.xlsx](code-catalog.xlsx) | 스프레드시트판 (Google 스프레드시트·Excel) | | |
| [code-catalog.json](code-catalog.json) | 기계 판독용 | | |

## 코드 그룹 색인 (열거형·상수 배열)

인라인 코드는 각 도메인 문서에 있습니다.

| 코드 그룹 | 도메인 | 값 수 | 라벨 | DB CHECK 후보(추정) |
|---|---|--:|:-:|---|
| [AccountingBranchNo](05-billing.md#accountingbranchno) | 청구·입금·정산 | 3 |  | — |
| [AccountingCategory](06-master.md#accountingcategory) | 서비스·요금 마스터 | 5 |  | — |
| [AccountingCompany](05-billing.md#accountingcompany) | 청구·입금·정산 | 2 | ○ | — |
| [AccountingDestination](05-billing.md#accountingdestination) | 청구·입금·정산 | 2 |  | — |
| [AccountingFormTransaction](05-billing.md#accountingformtransaction) | 청구·입금·정산 | 2 |  | — |
| [AdjustmentKind](05-billing.md#adjustmentkind) | 청구·입금·정산 | 3 |  | — |
| [ADVANCE_KINDS](02-nanny.md#advance-kinds) | 내니·스태프 | 3 |  | — |
| [AgeEvaluationBasis](05-billing.md#ageevaluationbasis) | 청구·입금·정산 | 3 | ○ | — |
| [AgeLimitResult](05-billing.md#agelimitresult) | 청구·입금·정산 | 3 | ○ | — |
| [AiClientErrorKind](09-system.md#aiclienterrorkind) | 운영·시스템 공통 | 7 |  | — |
| [AiMode](09-system.md#aimode) | 운영·시스템 공통 | 2 |  | — |
| [AiSource](09-system.md#aisource) | 운영·시스템 공통 | 3 | ○ | — |
| [AnnualFeeNoticeStage](05-billing.md#annualfeenoticestage) | 청구·입금·정산 | 2 | ○ | — |
| [ApproachOrigin](03-order.md#approachorigin) | 오더·의뢰·매칭 | 4 |  | `assignments.offer_channel` |
| [ApproachStatus](03-order.md#approachstatus) | 오더·의뢰·매칭 | 5 | ○ | `assignment_status_history.from_status` |
| [ApprovalDecision](09-system.md#approvaldecision) | 운영·시스템 공통 | 3 |  | `approval_steps.decision` |
| [ApprovalKind](09-system.md#approvalkind) | 운영·시스템 공통 | 10 | ○ | — |
| [ApprovalStatus](09-system.md#approvalstatus) | 운영·시스템 공통 | 6 | ○ | `approval_requests.status` |
| [AreaPeriodPreset](03-order.md#areaperiodpreset) | 오더·의뢰·매칭 | 4 |  | — |
| [ASSIGN_METHOD_OPTIONS](03-order.md#assign-method-options) | 오더·의뢰·매칭 | 2 |  | — |
| [ASSIGN_PROCESS_OPTIONS](03-order.md#assign-process-options) | 오더·의뢰·매칭 | 3 |  | — |
| [ASSIGN_RESULT_OPTIONS](03-order.md#assign-result-options) | 오더·의뢰·매칭 | 3 |  | — |
| [AssignStatusLabel](03-order.md#assignstatuslabel) | 오더·의뢰·매칭 | 5 |  | — |
| [AuditCategory](09-system.md#auditcategory) | 운영·시스템 공통 | 24 |  | — |
| [AutoActivityState](03-order.md#autoactivitystate) | 오더·의뢰·매칭 | 2 |  | — |
| [AutoMatchingStopSource](03-order.md#automatchingstopsource) | 오더·의뢰·매칭 | 3 |  | — |
| [BASE_TIME_KINDS](04-corporate.md#base-time-kinds) | 법인·자치체 | 4 |  | — |
| [BillingInfoField](05-billing.md#billinginfofield) | 청구·입금·정산 | 2 | ○ | — |
| [BillingPanel](05-billing.md#billingpanel) | 청구·입금·정산 | 2 |  | — |
| [BillingRoundCode](05-billing.md#billingroundcode) | 청구·입금·정산 | 2 |  | — |
| [BillingUnitCode](05-billing.md#billingunitcode) | 청구·입금·정산 | 4 |  | — |
| [BizDivision](05-billing.md#bizdivision) | 청구·입금·정산 | 2 |  | — |
| [BizNavRole](09-system.md#biznavrole) | 운영·시스템 공통 | 3 | ○ | — |
| [BizNavStatus](09-system.md#biznavstatus) | 운영·시스템 공통 | 2 |  | — |
| [BoardPostState](02-nanny.md#boardpoststate) | 내니·스태프 | 3 |  | — |
| [BoardSetting](02-nanny.md#boardsetting) | 내니·스태프 | 3 |  | — |
| [BoardSettingOption](03-order.md#boardsettingoption) | 오더·의뢰·매칭 | 3 |  | — |
| [BoardStateLabel](02-nanny.md#boardstatelabel) | 내니·스태프 | 3 |  | — |
| [BusinessCategory](03-order.md#businesscategory) | 오더·의뢰·매칭 | 5 |  | — |
| [CalendarAttentionKind](01-member.md#calendarattentionkind) | 회원·가족 | 2 |  | — |
| [CalendarDerivation](03-order.md#calendarderivation) | 오더·의뢰·매칭 | 6 | ○ | — |
| [CalendarOrderKind](02-nanny.md#calendarorderkind) | 내니·스태프 | 4 |  | — |
| [CalendarOwner](03-order.md#calendarowner) | 오더·의뢰·매칭 | 5 |  | — |
| [CancelChargeCategory](03-order.md#cancelchargecategory) | 오더·의뢰·매칭 | 3 | ○ | — |
| [CancelNotify](03-order.md#cancelnotify) | 오더·의뢰·매칭 | 2 | ○ | `orders.board_setting` |
| [CancelReason](03-order.md#cancelreason) | 오더·의뢰·매칭 | 3 |  | — |
| [CareContentType](03-order.md#carecontenttype) | 오더·의뢰·매칭 | 12 |  | — |
| [CareEndSource](07-communication.md#careendsource) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [CertificateIssuer](08-dashboard.md#certificateissuer) | 경영 대시보드·분석 | 2 | ○ | — |
| [ChangeCause](03-order.md#changecause) | 오더·의뢰·매칭 | 3 | ○ | — |
| [ChangeNotify](03-order.md#changenotify) | 오더·의뢰·매칭 | 2 | ○ | `orders.board_setting` |
| [ChangeRoute](05-billing.md#changeroute) | 청구·입금·정산 | 2 | ○ | — |
| [ChildCondition](03-order.md#childcondition) | 오더·의뢰·매칭 | 3 |  | — |
| [ChildDecisionKind](04-corporate.md#childdecisionkind) | 법인·자치체 | 2 | ○ | — |
| [ClearMode](05-billing.md#clearmode) | 청구·입금·정산 | 2 |  | `payment_applications.method` |
| [ClosingActionStatus](05-billing.md#closingactionstatus) | 청구·입금·정산 | 5 | ○ | — |
| [ClosingScenario](05-billing.md#closingscenario) | 청구·입금·정산 | 6 |  | — |
| [CollectionAction](05-billing.md#collectionaction) | 청구·입금·정산 | 4 | ○ | — |
| [CommentFilter](03-order.md#commentfilter) | 오더·의뢰·매칭 | 4 | ○ | — |
| [Compatibility](03-order.md#compatibility) | 오더·의뢰·매칭 | 5 | ○ | `member_worker_compatibility.compatibility_grade` |
| [ConciergeMood](01-member.md#conciergemood) | 회원·가족 | 4 |  | — |
| [ConsentScope](01-member.md#consentscope) | 회원·가족 | 2 |  | — |
| [ConsentViewState](01-member.md#consentviewstate) | 회원·가족 | 3 |  | — |
| [ContactPurpose](07-communication.md#contactpurpose) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [ContactPurpose](07-communication.md#contactpurpose-2) | 커뮤니케이션·콘텐츠 | 9 | ○ | — |
| [ContactScope](07-communication.md#contactscope) | 커뮤니케이션·콘텐츠 | 2 |  | — |
| [ContractForm](06-master.md#contractform) | 서비스·요금 마스터 | 4 |  | — |
| [ContractHolder](06-master.md#contractholder) | 서비스·요금 마스터 | 4 |  | — |
| [ContractRoleKind](01-member.md#contractrolekind) | 회원·가족 | 4 | ○ | — |
| [ControlExceptionCode](09-system.md#controlexceptioncode) | 운영·시스템 공통 | 7 |  | — |
| [ControlKind](09-system.md#controlkind) | 운영·시스템 공통 | 2 | ○ | — |
| [ControlObjective](09-system.md#controlobjective) | 운영·시스템 공통 | 6 |  | — |
| [CorpNoticeKind](04-corporate.md#corpnoticekind) | 법인·자치체 | 3 | ○ | — |
| [CorporateTermKey](04-corporate.md#corporatetermkey) | 법인·자치체 | 10 | ○ | — |
| [CorrectionClass](05-billing.md#correctionclass) | 청구·입금·정산 | 2 | ○ | `invoice_lines.correction_class` |
| [CorrectionDocumentKind](05-billing.md#correctiondocumentkind) | 청구·입금·정산 | 2 | ○ | `invoices.document_kind` |
| [COUPON_TYPES](03-order.md#coupon-types) | 오더·의뢰·매칭 | 5 |  | — |
| [CouponAmountKind](05-billing.md#couponamountkind) | 청구·입금·정산 | 3 |  | — |
| [CouponDemoKind](09-system.md#coupondemokind) | 운영·시스템 공통 | 5 |  | — |
| [CouponMedium](05-billing.md#couponmedium) | 청구·입금·정산 | 3 |  | `coupon_types.medium` |
| [CouponMediumKind](05-billing.md#couponmediumkind) | 청구·입금·정산 | 2 | ○ | `coupon_receipts.medium` |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | 청구·입금·정산 | 7 | ○ | — |
| [CourseStatus](02-nanny.md#coursestatus) | 내니·스태프 | 4 | ○ | — |
| [DATA_DELETION_CATEGORIES](09-system.md#data-deletion-categories) | 운영·시스템 공통 | 3 |  | — |
| [DataCheckStatus](09-system.md#datacheckstatus) | 운영·시스템 공통 | 3 | ○ | `irregular_cases.status` |
| [DataDeletionScope](09-system.md#datadeletionscope) | 운영·시스템 공통 | 2 |  | — |
| [DateFilterPeriod](02-nanny.md#datefilterperiod) | 내니·스태프 | 4 | ○ | — |
| [DefaultConditionsAction](03-order.md#defaultconditionsaction) | 오더·의뢰·매칭 | 3 |  | — |
| [DeliveryChannel](07-communication.md#deliverychannel) | 커뮤니케이션·콘텐츠 | 3 |  | `receipts.delivery_method` |
| [DirectSuspensionScope](07-communication.md#directsuspensionscope) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [DirectWindowPhase](07-communication.md#directwindowphase) | 커뮤니케이션·콘텐츠 | 4 | ○ | — |
| [DISASTER_STATUS_OPTIONS](02-nanny.md#disaster-status-options) | 내니·스태프 | 3 |  | — |
| [DisasterChatBlock](07-communication.md#disasterchatblock) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [DisasterKind](07-communication.md#disasterkind) | 커뮤니케이션·콘텐츠 | 2 |  | — |
| [DisasterRole](07-communication.md#disasterrole) | 커뮤니케이션·콘텐츠 | 2 | ○ | — |
| [DiscrepancyKind](05-billing.md#discrepancykind) | 청구·입금·정산 | 9 |  | — |
| [DOCUMENT_CATEGORIES](07-communication.md#document-categories) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [DocumentActionKind](07-communication.md#documentactionkind) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [DocumentCategory](07-communication.md#documentcategory) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [DocumentKind](07-communication.md#documentkind) | 커뮤니케이션·콘텐츠 | 4 | ○ | — |
| [DunningActionKind](05-billing.md#dunningactionkind) | 청구·입금·정산 | 4 | ○ | — |
| [ElectronicVoucherExternalStatus](05-billing.md#electronicvoucherexternalstatus) | 청구·입금·정산 | 4 |  | — |
| [EMPLOYEE_DISCOUNT_TARGET_KINDS](04-corporate.md#employee-discount-target-kinds) | 법인·자치체 | 3 |  | — |
| [EmployeeType](03-order.md#employeetype) | 오더·의뢰·매칭 | 10 | ○ | — |
| [EnrollmentFeePolicy](04-corporate.md#enrollmentfeepolicy) | 법인·자치체 | 3 | ○ | — |
| [ENTITLEMENT_SCOPE_VALUES](06-master.md#entitlement-scope-values) | 서비스·요금 마스터 | 3 | ○ | — |
| [EntitlementScope](01-member.md#entitlementscope) | 회원·가족 | 3 | ○ | — |
| [ENTRY_PLACE_VALUES](06-master.md#entry-place-values) | 서비스·요금 마스터 | 4 | ○ | — |
| [EventCategory](07-communication.md#eventcategory) | 커뮤니케이션·콘텐츠 | 4 | ○ | — |
| [EventFormat](07-communication.md#eventformat) | 커뮤니케이션·콘텐츠 | 3 | ○ | `worker_events.format` |
| [EventStatus](07-communication.md#eventstatus) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [EXECUTABLE_CHANGE_TYPES](09-system.md#executable-change-types) | 운영·시스템 공통 | 9 |  | — |
| [ExtractRequestFrequency](09-system.md#extractrequestfrequency) | 운영·시스템 공통 | 2 | ○ | — |
| [FacilityType](04-corporate.md#facilitytype) | 법인·자치체 | 5 | ○ | — |
| [FeeCycle](05-billing.md#feecycle) | 청구·입금·정산 | 3 | ○ | `fee_definitions.billing_cycle` |
| [FeedbackIntakeChannel](07-communication.md#feedbackintakechannel) | 커뮤니케이션·콘텐츠 | 5 | ○ | — |
| [FeedbackIntakeKind](07-communication.md#feedbackintakekind) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [FeedbackPriority](07-communication.md#feedbackpriority) | 커뮤니케이션·콘텐츠 | 4 | ○ | — |
| [FeedbackWaitingFor](07-communication.md#feedbackwaitingfor) | 커뮤니케이션·콘텐츠 | 4 | ○ | — |
| [FINDER_GENDER_VALUES](09-system.md#finder-gender-values) | 운영·시스템 공통 | 2 |  | — |
| [FINDER_PET_VALUES](09-system.md#finder-pet-values) | 운영·시스템 공통 | 2 |  | — |
| [FollowupQueueFilter](07-communication.md#followupqueuefilter) | 커뮤니케이션·콘텐츠 | 5 |  | — |
| [FollowUpStatus](02-nanny.md#followupstatus) | 내니·스태프 | 3 | ○ | — |
| [FunnelRoute](01-member.md#funnelroute) | 회원·가족 | 8 |  | — |
| [FunnelStage](02-nanny.md#funnelstage) | 내니·스태프 | 8 | ○ | — |
| [FunnelStageKey](01-member.md#funnelstagekey) | 회원·가족 | 9 |  | — |
| [GradeCode](02-nanny.md#gradecode) | 내니·스태프 | 6 |  | — |
| [GradeTrack](02-nanny.md#gradetrack) | 내니·스태프 | 2 |  | — |
| [GuardDecision](09-system.md#guarddecision) | 운영·시스템 공통 | 4 |  | — |
| [HopepopexptCode](05-billing.md#hopepopexptcode) | 청구·입금·정산 | 7 |  | — |
| [HoverTone](03-order.md#hovertone) | 오더·의뢰·매칭 | 3 |  | — |
| [IncomeTier](06-master.md#incometier) | 서비스·요금 마스터 | 4 |  | — |
| [InitialMatchingReason](03-order.md#initialmatchingreason) | 오더·의뢰·매칭 | 2 |  | — |
| [InquiryCategory](07-communication.md#inquirycategory) | 커뮤니케이션·콘텐츠 | 8 |  | — |
| [InquirySource](07-communication.md#inquirysource) | 커뮤니케이션·콘텐츠 | 5 | ○ | — |
| [InquiryStatus](07-communication.md#inquirystatus) | 커뮤니케이션·콘텐츠 | 5 | ○ | `irregular_cases.status` |
| [IntegrationJobRowStatus](09-system.md#integrationjobrowstatus) | 운영·시스템 공통 | 3 |  | — |
| [IntegrationJobStatus](09-system.md#integrationjobstatus) | 운영·시스템 공통 | 4 |  | — |
| [IntegrationKind](09-system.md#integrationkind) | 운영·시스템 공통 | 9 | ○ | — |
| [InteractionSource](01-member.md#interactionsource) | 회원·가족 | 5 | ○ | — |
| [InvoiceAdjustmentKind](05-billing.md#invoiceadjustmentkind) | 청구·입금·정산 | 4 | ○ | — |
| [InvoiceLayer](05-billing.md#invoicelayer) | 청구·입금·정산 | 4 |  | — |
| [InvoiceLineKind](03-order.md#invoicelinekind) | 오더·의뢰·매칭 | 10 | ○ | — |
| [InvoiceStatus](05-billing.md#invoicestatus) | 청구·입금·정산 | 5 | ○ | — |
| [IrregularCategory](03-order.md#irregularcategory) | 오더·의뢰·매칭 | 5 | ○ | — |
| [IrregularStatus](03-order.md#irregularstatus) | 오더·의뢰·매칭 | 3 | ○ | `irregular_cases.status` |
| [IssueMethod](05-billing.md#issuemethod) | 청구·입금·정산 | 6 | ○ | — |
| [IssuerPaymentStatus](05-billing.md#issuerpaymentstatus) | 청구·입금·정산 | 2 |  | — |
| [JoinStatus](03-order.md#joinstatus) | 오더·의뢰·매칭 | 5 | ○ | — |
| [JoinStatusCode](03-order.md#joinstatuscode) | 오더·의뢰·매칭 | 10 | ○ | — |
| [LegacyPriceCode](03-order.md#legacypricecode) | 오더·의뢰·매칭 | 9 |  | — |
| [LetterMood](02-nanny.md#lettermood) | 내니·스태프 | 4 | ○ | — |
| [LineRole](05-billing.md#linerole) | 청구·입금·정산 | 3 |  | `invoice_lines.line_role` |
| [LogActor](03-order.md#logactor) | 오더·의뢰·매칭 | 4 | ○ | — |
| [LogCategory](03-order.md#logcategory) | 오더·의뢰·매칭 | 4 | ○ | — |
| [LwLinkFilter](07-communication.md#lwlinkfilter) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [MAINLINE_STAGES](01-member.md#mainline-stages) | 회원·가족 | 6 |  | — |
| [MasterVersionKind](06-master.md#masterversionkind) | 서비스·요금 마스터 | 10 | ○ | — |
| [MatchingMode](03-order.md#matchingmode) | 오더·의뢰·매칭 | 2 |  | `payment_applications.method` |
| [MatchingPolicy](06-master.md#matchingpolicy) | 서비스·요금 마스터 | 2 |  | — |
| [MatchingStatus](03-order.md#matchingstatus) | 오더·의뢰·매칭 | 4 |  | — |
| [MatchReasonAudience](03-order.md#matchreasonaudience) | 오더·의뢰·매칭 | 3 |  | — |
| [MatchReasonKind](03-order.md#matchreasonkind) | 오더·의뢰·매칭 | 5 |  | — |
| [MatchResult](05-billing.md#matchresult) | 청구·입금·정산 | 5 | ○ | — |
| [MediaCreatedBy](07-communication.md#mediacreatedby) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [MediaKind](07-communication.md#mediakind) | 커뮤니케이션·콘텐츠 | 6 | ○ | — |
| [MEMBER_SAFETY_OPTIONS](07-communication.md#member-safety-options) | 커뮤니케이션·콘텐츠 | 2 |  | — |
| [MemberAppServiceKind](01-member.md#memberappservicekind) | 회원·가족 | 6 |  | — |
| [MemberAppStopKind](01-member.md#memberappstopkind) | 회원·가족 | 4 |  | — |
| [MemberAttachmentStatus](03-order.md#memberattachmentstatus) | 오더·의뢰·매칭 | 2 | ○ | — |
| [MemberEntryService](01-member.md#memberentryservice) | 회원·가족 | 1 |  | — |
| [MemberEntryStep](01-member.md#memberentrystep) | 회원·가족 | 3 |  | — |
| [MemberMoneySectionKey](01-member.md#membermoneysectionkey) | 회원·가족 | 7 | ○ | — |
| [MemberMoneyStatus](01-member.md#membermoneystatus) | 회원·가족 | 3 | ○ | — |
| [MemberNavKey](01-member.md#membernavkey) | 회원·가족 | 6 |  | — |
| [MemberNoticeKind](01-member.md#membernoticekind) | 회원·가족 | 8 |  | — |
| [MemberRequestStatus](01-member.md#memberrequeststatus) | 회원·가족 | 7 | ○ | `change_request_status_history.from_status` |
| [MemberRequestStatusVariant](01-member.md#memberrequeststatusvariant) | 회원·가족 | 5 |  | — |
| [MemberRequestType](01-member.md#memberrequesttype) | 회원·가족 | 16 | ○ | — |
| [MEMBERSHIP_FEE_KINDS](05-billing.md#membership-fee-kinds) | 청구·입금·정산 | 3 |  | — |
| [MembershipStatus](01-member.md#membershipstatus) | 회원·가족 | 4 | ○ | — |
| [MemberType](01-member.md#membertype) | 회원·가족 | 3 |  | — |
| [MemberViewMode](01-member.md#memberviewmode) | 회원·가족 | 2 |  | — |
| [MEMO_PICKUP_TYPES](03-order.md#memo-pickup-types) | 오더·의뢰·매칭 | 7 |  | — |
| [MicrophonePermission](09-system.md#microphonepermission) | 운영·시스템 공통 | 4 |  | — |
| [MismatchSignalKey](03-order.md#mismatchsignalkey) | 오더·의뢰·매칭 | 4 |  | — |
| [MunicipalExportField](04-corporate.md#municipalexportfield) | 법인·자치체 | 13 |  | — |
| [MunicipalInvoiceStatus](04-corporate.md#municipalinvoicestatus) | 법인·자치체 | 4 | ○ | — |
| [MunicipalReceivableStatus](04-corporate.md#municipalreceivablestatus) | 법인·자치체 | 1 |  | — |
| [MypageVisibility](06-master.md#mypagevisibility) | 서비스·요금 마스터 | 4 | ○ | — |
| [MyTaskReason](08-dashboard.md#mytaskreason) | 경영 대시보드·분석 | 3 |  | — |
| [NannyCapabilityLevel](02-nanny.md#nannycapabilitylevel) | 내니·스태프 | 3 |  | — |
| [NannyExperience](03-order.md#nannyexperience) | 오더·의뢰·매칭 | 9 |  | — |
| [NannyNoticeKind](02-nanny.md#nannynoticekind) | 내니·스태프 | 9 |  | — |
| [NannyOrderAttribute](02-nanny.md#nannyorderattribute) | 내니·스태프 | 1 |  | — |
| [NannyQualification](03-order.md#nannyqualification) | 오더·의뢰·매칭 | 10 |  | — |
| [NannyRank](03-order.md#nannyrank) | 오더·의뢰·매칭 | 7 | ○ | — |
| [NannyStatus](03-order.md#nannystatus) | 오더·의뢰·매칭 | 3 | ○ | — |
| [NannyTabKey](02-nanny.md#nannytabkey) | 내니·스태프 | 5 |  | — |
| [NannyTechnicalSkill](03-order.md#nannytechnicalskill) | 오더·의뢰·매칭 | 14 |  | — |
| [NannyWorkSort](02-nanny.md#nannyworksort) | 내니·스태프 | 4 | ○ | — |
| [NannyWorkStyle](03-order.md#nannyworkstyle) | 오더·의뢰·매칭 | 5 |  | — |
| [NavBadgeKind](01-member.md#navbadgekind) | 회원·가족 | 3 | ○ | — |
| [NominateType](05-billing.md#nominatetype) | 청구·입금·정산 | 7 |  | — |
| [NoticeAudience](07-communication.md#noticeaudience) | 커뮤니케이션·콘텐츠 | 3 | ○ | — |
| [NoticeCategory](07-communication.md#noticecategory) | 커뮤니케이션·콘텐츠 | 5 |  | — |
| [NoticePhase](07-communication.md#noticephase) | 커뮤니케이션·콘텐츠 | 5 | ○ | — |
| [NoticeStatus](07-communication.md#noticestatus) | 커뮤니케이션·콘텐츠 | 3 |  | `announcements.status` |
| [OfferResolution](02-nanny.md#offerresolution) | 내니·스태프 | 6 |  | — |
| [OfferUrgency](02-nanny.md#offerurgency) | 내니·스태프 | 4 |  | — |
| [OffOrderRewardLineIssue](05-billing.md#offorderrewardlineissue) | 청구·입금·정산 | 4 | ○ | — |
| [OffSystemSaleKind](05-billing.md#offsystemsalekind) | 청구·입금·정산 | 8 | ○ | — |
| [OPERATION_CATEGORIES](03-order.md#operation-categories) | 오더·의뢰·매칭 | 5 |  | — |
| [OperationalOrderKind](03-order.md#operationalorderkind) | 오더·의뢰·매칭 | 4 | ○ | — |
| [OptionUnitKind](06-master.md#optionunitkind) | 서비스·요금 마스터 | 2 |  | `options.unit_kind` |
| [ORDER_CATEGORIES](03-order.md#order-categories) | 오더·의뢰·매칭 | 7 |  | — |
| [ORDER_OPTION_TYPES](03-order.md#order-option-types) | 오더·의뢰·매칭 | 7 |  | — |
| [OrderAttachmentKind](03-order.md#orderattachmentkind) | 오더·의뢰·매칭 | 3 |  | — |
| [OrderAttachmentSource](03-order.md#orderattachmentsource) | 오더·의뢰·매칭 | 2 |  | — |
| [OrderAttachmentVisibility](03-order.md#orderattachmentvisibility) | 오더·의뢰·매칭 | 2 |  | — |
| [OrderChargeKey](03-order.md#orderchargekey) | 오더·의뢰·매칭 | 3 |  | — |
| [OrderDetailTab](03-order.md#orderdetailtab) | 오더·의뢰·매칭 | 7 |  | — |
| [OrderDraftOrigin](03-order.md#orderdraftorigin) | 오더·의뢰·매칭 | 3 | ○ | — |
| [OrderNewNextLabel](03-order.md#ordernewnextlabel) | 오더·의뢰·매칭 | 8 |  | — |
| [OrderNewSectionKey](03-order.md#ordernewsectionkey) | 오더·의뢰·매칭 | 2 |  | — |
| [OrderStatus](03-order.md#orderstatus) | 오더·의뢰·매칭 | 22 | ○ | — |
| [OrderStatusGroup](03-order.md#orderstatusgroup) | 오더·의뢰·매칭 | 6 |  | — |
| [OrderTab](03-order.md#ordertab) | 오더·의뢰·매칭 | 11 | ○ | — |
| [OrderTypeAttr](06-master.md#ordertypeattr) | 서비스·요금 마스터 | 3 |  | — |
| [PaperArrivalState](05-billing.md#paperarrivalstate) | 청구·입금·정산 | 3 | ○ | — |
| [PayableCategory](05-billing.md#payablecategory) | 청구·입금·정산 | 4 | ○ | — |
| [PayeeTarget](05-billing.md#payeetarget) | 청구·입금·정산 | 2 | ○ | — |
| [Payer](05-billing.md#payer) | 청구·입금·정산 | 5 | ○ | — |
| [PaygentResult](05-billing.md#paygentresult) | 청구·입금·정산 | 2 |  | — |
| [PaygentTiming](05-billing.md#paygenttiming) | 청구·입금·정산 | 3 | ○ | — |
| [PayKind](03-order.md#paykind) | 오더·의뢰·매칭 | 3 | ○ | — |
| [PaymentChannel](05-billing.md#paymentchannel) | 청구·입금·정산 | 3 | ○ | `payment_method_change_requests.requested_method` |
| [PaymentErrorActionKind](05-billing.md#paymenterroractionkind) | 청구·입금·정산 | 3 | ○ | — |
| [PaymentErrorChannel](05-billing.md#paymenterrorchannel) | 청구·입금·정산 | 3 |  | `payment_method_change_requests.requested_method` |
| [PaymentErrorNextStep](05-billing.md#paymenterrornextstep) | 청구·입금·정산 | 7 | ○ | — |
| [PaymentNotificationChannel](05-billing.md#paymentnotificationchannel) | 청구·입금·정산 | 2 |  | — |
| [PaymentStatus](01-member.md#paymentstatus) | 회원·가족 | 4 | ○ | — |
| [PaymentStopChannel](05-billing.md#paymentstopchannel) | 청구·입금·정산 | 2 | ○ | — |
| [PaymentStopKind](05-billing.md#paymentstopkind) | 청구·입금·정산 | 2 |  | — |
| [PaymentStopStatus](05-billing.md#paymentstopstatus) | 청구·입금·정산 | 3 | ○ | — |
| [PayoutEmployment](02-nanny.md#payoutemployment) | 내니·스태프 | 2 | ○ | — |
| [PayoutJudgmentKind](05-billing.md#payoutjudgmentkind) | 청구·입금·정산 | 2 | ○ | — |
| [PayoutRoute](02-nanny.md#payoutroute) | 내니·스태프 | 2 | ○ | — |
| [PayoutStaffRole](05-billing.md#payoutstaffrole) | 청구·입금·정산 | 2 |  | — |
| [PeriodAttribution](05-billing.md#periodattribution) | 청구·입금·정산 | 2 | ○ | — |
| [PeriodExceptionKind](05-billing.md#periodexceptionkind) | 청구·입금·정산 | 9 | ○ | — |
| [PoppinsServiceType](03-order.md#poppinsservicetype) | 오더·의뢰·매칭 | 5 |  | — |
| [PortalRole](09-system.md#portalrole) | 운영·시스템 공통 | 2 |  | — |
| [Preference](07-communication.md#preference) | 커뮤니케이션·콘텐츠 | 3 |  | `member_search_preference_skills.requirement_kind` |
| [PREMIUM_ONLY_OPTIONS](03-order.md#premium-only-options) | 오더·의뢰·매칭 | 4 |  | — |
| [PriceBookId](06-master.md#pricebookid) | 서비스·요금 마스터 | 9 |  | — |
| [PriorityTaskKind](08-dashboard.md#prioritytaskkind) | 경영 대시보드·분석 | 2 |  | — |
| [ProfileProofreadField](09-system.md#profileproofreadfield) | 운영·시스템 공통 | 2 |  | — |
| [ProfilingCategoryId](01-member.md#profilingcategoryid) | 회원·가족 | 6 |  | — |
| [ProxyDeclineReason](03-order.md#proxydeclinereason) | 오더·의뢰·매칭 | 4 | ○ | — |
| [PublishChannel](03-order.md#publishchannel) | 오더·의뢰·매칭 | 4 | ○ | — |
| [QueueKind](09-system.md#queuekind) | 운영·시스템 공통 | 12 | ○ | — |
| [QueueTone](09-system.md#queuetone) | 운영·시스템 공통 | 2 |  | — |
| [RangeMode](09-system.md#rangemode) | 운영·시스템 공통 | 2 |  | — |
| [ReceiptDelivery](05-billing.md#receiptdelivery) | 청구·입금·정산 | 4 | ○ | — |
| [ReceivableRequestStatus](05-billing.md#receivablerequeststatus) | 청구·입금·정산 | 3 | ○ | — |
| [ReceivedMethod](03-order.md#receivedmethod) | 오더·의뢰·매칭 | 6 |  | — |
| [RecruitChannel](02-nanny.md#recruitchannel) | 내니·스태프 | 5 |  | — |
| [RedBlackMode](05-billing.md#redblackmode) | 청구·입금·정산 | 3 | ○ | — |
| [RegularFallbackAction](03-order.md#regularfallbackaction) | 오더·의뢰·매칭 | 3 | ○ | — |
| [RegularOrderRegistration](03-order.md#regularorderregistration) | 오더·의뢰·매칭 | 3 |  | — |
| [RegularOrderStatus](03-order.md#regularorderstatus) | 오더·의뢰·매칭 | 4 | ○ | — |
| [RelationshipKind](01-member.md#relationshipkind) | 회원·가족 | 4 | ○ | — |
| [ReleaseReason](03-order.md#releasereason) | 오더·의뢰·매칭 | 3 | ○ | — |
| [ReminderMethod](05-billing.md#remindermethod) | 청구·입금·정산 | 2 |  | — |
| [ReportKind](08-dashboard.md#reportkind) | 경영 대시보드·분석 | 2 | ○ | `invoice_documents.document_stage` |
| [ReportPurpose](07-communication.md#reportpurpose) | 커뮤니케이션·콘텐츠 | 2 | ○ | — |
| [RequestActionType](01-member.md#requestactiontype) | 회원·가족 | 3 | ○ | — |
| [RequestCareLocation](01-member.md#requestcarelocation) | 회원·가족 | 3 |  | — |
| [RequestChannel](01-member.md#requestchannel) | 회원·가족 | 12 | ○ | — |
| [RequesterKind](01-member.md#requesterkind) | 회원·가족 | 5 |  | — |
| [RequestRelationKey](01-member.md#requestrelationkey) | 회원·가족 | 3 |  | — |
| [RequestStageArt](01-member.md#requeststageart) | 회원·가족 | 2 |  | — |
| [RequestStatusTab](01-member.md#requeststatustab) | 회원·가족 | 8 | ○ | — |
| [REQUIRED_TAB_STATUSES](03-order.md#required-tab-statuses) | 오더·의뢰·매칭 | 4 |  | — |
| [RequiredNannyCount](03-order.md#requirednannycount) | 오더·의뢰·매칭 | 2 |  | — |
| [RequiredTone](09-system.md#requiredtone) | 운영·시스템 공통 | 3 |  | — |
| [RESOURCE_KINDS](01-member.md#resource-kinds) | 회원·가족 | 3 | ○ | `media_objects.resource_kind` |
| [ResourceKind](01-member.md#resourcekind) | 회원·가족 | 3 | ○ | `media_objects.resource_kind` |
| [ResultListStatus](03-order.md#resultliststatus) | 오더·의뢰·매칭 | 5 | ○ | — |
| [RetentionRiskLevel](02-nanny.md#retentionrisklevel) | 내니·스태프 | 5 | ○ | — |
| [ReturnContactStatus](03-order.md#returncontactstatus) | 오더·의뢰·매칭 | 3 | ○ | — |
| [RewardCategory](05-billing.md#rewardcategory) | 청구·입금·정산 | 7 | ○ | — |
| [RewardEvidenceKind](05-billing.md#rewardevidencekind) | 청구·입금·정산 | 7 | ○ | — |
| [SalesCategory](05-billing.md#salescategory) | 청구·입금·정산 | 5 | ○ | — |
| [SalesCorrectionCause](08-dashboard.md#salescorrectioncause) | 경영 대시보드·분석 | 4 | ○ | — |
| [ServiceCategoryCode](06-master.md#servicecategorycode) | 서비스·요금 마스터 | 4 |  | — |
| [ServiceMiddleCategoryCode](06-master.md#servicemiddlecategorycode) | 서비스·요금 마스터 | 8 | ○ | — |
| [ServicePlanId](06-master.md#serviceplanid) | 서비스·요금 마스터 | 10 |  | — |
| [ServiceRequestStatus](01-member.md#servicerequeststatus) | 회원·가족 | 5 |  | — |
| [SilverAppKey](01-member.md#silverappkey) | 회원·가족 | 3 |  | — |
| [SilverItemStatus](01-member.md#silveritemstatus) | 회원·가족 | 3 | ○ | — |
| [SkippedCouponReasonKind](03-order.md#skippedcouponreasonkind) | 오더·의뢰·매칭 | 6 | ○ | — |
| [SponsorKind](01-member.md#sponsorkind) | 회원·가족 | 3 | ○ | — |
| [StaffAudience](07-communication.md#staffaudience) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [STAFFING_SETTLED_STATUSES](03-order.md#staffing-settled-statuses) | 오더·의뢰·매칭 | 11 |  | — |
| [StaffSchedule](07-communication.md#staffschedule) | 커뮤니케이션·콘텐츠 | 3 |  | — |
| [StatusSemantic](09-system.md#statussemantic) | 운영·시스템 공통 | 7 |  | — |
| [SubsidyProgram](04-corporate.md#subsidyprogram) | 법인·자치체 | 4 | ○ | — |
| [SwitchStatus](05-billing.md#switchstatus) | 청구·입금·정산 | 4 | ○ | — |
| [TagCategory](02-nanny.md#tagcategory) | 내니·스태프 | 3 |  | `letter_extractions.category` |
| [TagSource](02-nanny.md#tagsource) | 내니·스태프 | 2 |  | `payment_applications.method` |
| [TAX_KBN_OPTIONS](03-order.md#tax-kbn-options) | 오더·의뢰·매칭 | 3 |  | — |
| [TaxiPayer](03-order.md#taxipayer) | 오더·의뢰·매칭 | 2 | ○ | — |
| [TaxKind](06-master.md#taxkind) | 서비스·요금 마스터 | 2 |  | — |
| [TestimonialRegion](03-order.md#testimonialregion) | 오더·의뢰·매칭 | 3 |  | — |
| [TestimonialStatus](03-order.md#testimonialstatus) | 오더·의뢰·매칭 | 4 |  | `approval_requests.status` |
| [ThanksSenderType](07-communication.md#thankssendertype) | 커뮤니케이션·콘텐츠 | 4 | ○ | `thanks_messages.sender_kind` |
| [ThreadCategory](01-member.md#threadcategory) | 회원·가족 | 6 | ○ | — |
| [ThreadMessageSender](01-member.md#threadmessagesender) | 회원·가족 | 2 |  | — |
| [ThreadScope](01-member.md#threadscope) | 회원·가족 | 2 | ○ | — |
| [TIMELINE_STEP_ORDER](01-member.md#timeline-step-order) | 회원·가족 | 7 | ○ | — |
| [TimelineStepState](01-member.md#timelinestepstate) | 회원·가족 | 4 |  | — |
| [TrainingEnrollStatus](03-order.md#trainingenrollstatus) | 오더·의뢰·매칭 | 4 | ○ | — |
| [TrainingType](03-order.md#trainingtype) | 오더·의뢰·매칭 | 2 |  | — |
| [TransitionActor](01-member.md#transitionactor) | 회원·가족 | 2 |  | — |
| [TRANSPORT_MODES](03-order.md#transport-modes) | 오더·의뢰·매칭 | 6 |  | — |
| [TravelFeeBilling](06-master.md#travelfeebilling) | 서비스·요금 마스터 | 3 | ○ | — |
| [TravelFeeTaxKbn](06-master.md#travelfeetaxkbn) | 서비스·요금 마스터 | 2 |  | — |
| [UrgentState](02-nanny.md#urgentstate) | 내니·스태프 | 4 |  | — |
| [UsageCapCertification](06-master.md#usagecapcertification) | 서비스·요금 마스터 | 2 |  | — |
| [UserRole](02-nanny.md#userrole) | 내니·스태프 | 2 |  | — |
| [VoiceSentiment](03-order.md#voicesentiment) | 오더·의뢰·매칭 | 3 | ○ | — |
| [VoiceSource](03-order.md#voicesource) | 오더·의뢰·매칭 | 4 | ○ | — |
| [WageTargetGroup](02-nanny.md#wagetargetgroup) | 내니·스태프 | 4 | ○ | — |
| [Weekday](05-billing.md#weekday) | 청구·입금·정산 | 7 |  | — |
| [WithdrawalKind](01-member.md#withdrawalkind) | 회원·가족 | 2 |  | — |
| [WORK_ATTRIBUTE_KINDS](06-master.md#work-attribute-kinds) | 서비스·요금 마스터 | 4 | ○ | `work_attributes.attribute_kind` |
| [WorkAttributeEntryPlace](06-master.md#workattributeentryplace) | 서비스·요금 마스터 | 4 | ○ | — |
| [WorkAttributeKind](06-master.md#workattributekind) | 서비스·요금 마스터 | 4 | ○ | `work_attributes.attribute_kind` |
| [WorkSegmentKey](02-nanny.md#worksegmentkey) | 내니·스태프 | 4 |  | — |

## 주의

- 같은 이름의 코드 타입이 여러 파일에 있으면 앵커에 `-2` 등이 붙습니다.
- 이용 조건은 원본 사본과 같습니다. 개발 참여자 범위 밖으로 공유하지 마세요.
