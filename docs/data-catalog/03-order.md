# 오더·의뢰·매칭 (オーダー/依頼/マッチング)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

코디네이트 앱(/admin)의 오더 관리, 회원 의뢰, 매칭 후보·추천, 실적(결과) 입력, 정기 오더, 이레귤러 대응을 다룹니다.

- 핵심 엔티티 **53개** · 기타 타입 119개 · 코드값(열거형) 75개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [CooSysOrder](#coosysorder) | 65 | 코디네이트, 업무관리, 공통UI, 사용자, 내니 | buildCdnOrders(), COOSYS_ORDERS | `orders` | `lib/mock-data-coosys.ts` |
| [CooSysClient](#coosysclient) | 27 | 코디네이트, 업무관리, 공통UI | COOSYS_CLIENTS | — | `lib/mock-data-coosys.ts` |
| [CooSysNanny](#coosysnanny) | 37 | 코디네이트, DX | ADMIN_MANAGED_NANNY_BASE(7), COOSYS_NANNIES | — | `lib/mock-data-coosys.ts` |
| [OrderEditableFields](#ordereditablefields) | 20 | 코디네이트 | APPROACH_NOTE_FIELDS(9), EDITABLE_FIELD_LABEL(20) | — | `lib/order-edit.ts` |
| [CouponRow](#couponrow) | 5 | 코디네이트 | — | — | `lib/order-items.ts` |
| [IrregularCase](#irregularcase) | 12 | 코디네이트 | SEEDED_IRREGULAR_CASES(4) | `irregular_cases` | `lib/irregular-case.ts` |
| [MatchingCandidate](#matchingcandidate) | 3 | 코디네이트 | buildMatchingCandidates() | — | `lib/matching-candidates.ts` |
| [OptionRow](#optionrow) | 3 | 코디네이트 | — | — | `lib/order-items.ts` |
| [RegularOrderPattern](#regularorderpattern) | 12 | 코디네이트, 사용자 | store | — | `lib/regular-order-pattern.ts` |
| [AdminClient](#adminclient) | 28 | 코디네이트 | mockAdminClients(7) | — | `types/admin.ts` |
| [AssignStatusRow](#assignstatusrow) | 7 | 코디네이트 | buildAssignStatusRows() | — | `lib/assign-status.ts` |
| [CooSysChild](#coosyschild) | 9 | 코디네이트 | — | — | `lib/mock-data-coosys.ts` |
| [InvoiceLine](#invoiceline) | 17 | 코디네이트 | buildInvoiceLines(), buildPayslipLines() | `invoice_lines` | `lib/order-invoice.ts` |
| [NannyCandidateOrderContext](#nannycandidateordercontext) | 4 | 코디네이트 | — | — | `lib/mock-data-coosys.ts` |
| [OrderNotes](#ordernotes) | 6 | 코디네이트 | EMPTY_ORDER_NOTES(6) | — | `lib/order-notes.ts` |
| [AdminNanny](#adminnanny) | 35 | 코디네이트 | mockAdminNannies | — | `types/admin.ts` |
| [ApprovedTestimonial](#approvedtestimonial) | 9 | DX | mockApprovedTestimonials(4) | — | `types/admin.ts` |
| [ChildContract](#childcontract) | 10 | 코디네이트 | — | — | `lib/mock-data-coosys.ts` |
| [CouponChildUsage](#couponchildusage) | 3 | 코디네이트 | — | — | `lib/order-items.ts` |
| [DirectSuspension](#directsuspension) | 3 | 코디네이트 | store | — | `lib/order-overlay.ts` |
| [EnrichedVoice](#enrichedvoice) | 5 | DX | mockEnrichedVoices(9) | — | `lib/mock-data-admin.ts` |
| [EscalationHours](#escalationhours) | 3 | 코디네이트 | DEFAULT_ESCALATION(3) | — | `store/matching-rules-store.ts` |
| [MatchingWeights](#matchingweights) | 5 | 코디네이트 | DEFAULT_WEIGHTS(5), WEIGHT_AXES(5) | — | `lib/matching-weights.ts` |
| [OrderChildRow](#orderchildrow) | 12 | 코디네이트 | — | — | `lib/mock-data-coosys.ts` |
| [OrderDraft](#orderdraft) | 6 | 코디네이트 | store | — | `lib/order-draft.ts` |
| [OrderDraftPayload](#orderdraftpayload) | 47 | 코디네이트 | DRAFT_FIELDS(47), MEMO_FIELD_TO_DRAFT_KEY(12) | — | `lib/order-draft.ts` |
| [OrderOverlay](#orderoverlay) | 31 | 코디네이트 | SEED_COUPON_DEMO_OVERLAYS, SEED_MEMBER_DIRECT_OVERLAYS(2) | — | `lib/order-overlay.ts` |
| [RegularOrder](#regularorder) | 15 | 코디네이트 | REGULAR_ORDERS | — | `lib/mock-data-regular-orders.ts` |
| [TrainingCourse](#trainingcourse) | 7 | DX | mockTrainingCourses(5) | — | `types/admin.ts` |
| [WeightChangeEntry](#weightchangeentry) | 6 | 코디네이트 | SEEDED_WEIGHT_HISTORY(3) | — | `store/matching-weights-store.ts` |
| [AdminCorpInf](#admincorpinf) | 3 | — | — | — | `types/admin.ts` |
| [AdminCorpMbr](#admincorpmbr) | 3 | — | — | — | `types/admin.ts` |
| [AdminVoice](#adminvoice) | 7 | — | mockAdminVoices(6) | — | `types/admin.ts` |
| [AreaWeekStat](#areaweekstat) | 4 | — | AREA_WEEK_STATS | — | `lib/mock-data-matching-area.ts` |
| [AutoActivity](#autoactivity) | 7 | — | buildAutoActivities() | — | `lib/auto-activity.ts` |
| [CancelRecord](#cancelrecord) | 13 | — | store | — | `lib/order-cancel.ts` |
| [CooSysNannyCandidate](#coosysnannycandidate) | 29 | — | generateNannyCandidates() | — | `lib/mock-data-coosys.ts` |
| [CorpContract](#corpcontract) | 3 | — | CORP_CONTRACTS | — | `lib/order-billing.ts` |
| [CouponSuggestion](#couponsuggestion) | 3 | — | buildCouponSuggestions() | — | `lib/order-items.ts` |
| [MatchingOrder](#matchingorder) | 16 | — | mockOrders(8) | — | `types/admin.ts` |
| [MatchReason](#matchreason) | 7 | — | buildMatchReasons() | — | `lib/match-reasons.ts` |
| [OrderChargeTier](#orderchargetier) | 5 | — | ORDER_CHARGE_TIERS(3) | — | `lib/order-charge.ts` |
| [OrderNewFieldErrors](#ordernewfielderrors) | 11 | — | — | — | `models/order-new.ts` |
| [OrderNewNextAction](#ordernewnextaction) | 3 | — | ORDER_NEW_READY(3) | — | `lib/order-new-next-action.ts` |
| [OrderNewSection](#ordernewsection) | 2 | — | ORDER_NEW_SECTIONS(2) | — | `lib/order-new-sections.ts` |
| [OrderOrigin](#orderorigin) | 2 | — | DEFAULT_ORDER_ORIGIN(2) | — | `lib/order-origin.ts` |
| [OrderTabContext](#ordertabcontext) | 2 | — | — | — | `lib/mock-data-coosys.ts` |
| [PublishedContent](#publishedcontent) | 6 | — | mockPublishedContent(4) | — | `lib/mock-data-admin.ts` |
| [RuleChangeEntry](#rulechangeentry) | 3 | — | store | — | `store/matching-rules-store.ts` |
| [TrainingEnrollment](#trainingenrollment) | 3 | — | mockTrainingEnrollments(7) | — | `types/admin.ts` |
| [WeeklyMetric](#weeklymetric) | 5 | — | WEEKLY_METRICS(12) | — | `lib/mock-data-matching-metrics.ts` |
| [WeightRecommendation](#weightrecommendation) | 4 | — | buildRecommendations() | — | `lib/matching-recommendation.ts` |
| [WeightTrial](#weighttrial) | 4 | — | store | — | `lib/matching-trial.ts` |

## 핵심 엔티티 상세

### CooSysOrder

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트, 업무관리, 공통UI, 사용자, 내니 — UI 파일 33개, 데이터 계층 참조 99개 |
| 목업 데이터 | `buildCdnOrders()` @ `lib/cdn-order-bridge.ts`<br>`COOSYS_ORDERS` @ `lib/mock-data-coosys.ts`<br>`NANNY_APP_OWN_ORDERS` @ `lib/mock-data-nanny-app.ts`<br>`MEMBER_DIRECT_DEMO_ORDERS` (2건) @ `lib/mock-member-direct-seed.ts` |
| 상태 저장소 | `useMemberOrderStore` (sessionStorage: `member-order-storage`) |
| 차기 DB 후보 (추정) | `orders` — 일치 컬럼: nanny_preference_mode, contract_service_id, status, received_by |
| 참조 엔티티 | [OrderChildRow](#orderchildrow), [CancelRecord](#cancelrecord), [CouponRow](#couponrow), [OptionRow](#optionrow), [InvoiceAdjustment](05-billing.md#invoiceadjustment), [OrderResult](#orderresult) |
| 피참조 | [ControlInput](09-system.md#controlinput), [SavedViewContext](09-system.md#savedviewcontext), [CdnOrderSharedInput](#cdnordersharedinput), [OrderCarePlaceRow](01-member.md#ordercareplacerow), [InteractionSources](01-member.md#interactionsources), [CouponPipelineState](05-billing.md#couponpipelinestate), [CouponPipelineSources](05-billing.md#couponpipelinesources), [MyTask](08-dashboard.md#mytask), [PriorityTask](08-dashboard.md#prioritytask), [CalcMastersState](06-master.md#calcmastersstate), [JournalSummaryInput](05-billing.md#journalsummaryinput), [MemberCareLocationInput](01-member.md#membercarelocationinput) 외 13 |
| ID 참조 (추정) | `mbrno` → [CooSysClient](#coosysclient).mbrno<br>`facilityId` → [Facility](04-corporate.md#facility).facilityId<br>`priceBookId` → [PriceBook](06-master.md#pricebook).id<br>`assignedNannyUid` → [CooSysNanny](#coosysnanny).employeeUid<br>`secondAssignedNannyUid` → [CooSysNanny](#coosysnanny).employeeUid |
| ID로 피참조 (추정) | [ServiceRequest](01-member.md#servicerequest).odrno, [OrderInvoiceRow](05-billing.md#orderinvoicerow).odrno, [PeriodException](05-billing.md#periodexception).odrno, [SalesCorrection](08-dashboard.md#salescorrection).odrno, [CorpUsageRow](04-corporate.md#corpusagerow).odrno, [CorrectionDocument](05-billing.md#correctiondocument).odrno, [PaperArrivalRow](05-billing.md#paperarrivalrow).odrno, [CouponReceivable](05-billing.md#couponreceivable).odrno, [VoucherCorrectionRow](05-billing.md#vouchercorrectionrow).odrno, [EmployeeDiscountRow](04-corporate.md#employeediscountrow).odrno, [IrregularCase](#irregularcase).odrno, [MediaRecord](07-communication.md#mediarecord).odrno, [MemberRequestAction](01-member.md#memberrequestaction).odrno, [RequestThread](01-member.md#requestthread).odrno, [Inquiry](07-communication.md#inquiry).odrno 외 5 — [관계 목록](12-relations.md#coosysorder-odrno) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requestedNannies` |  | `{ id: string; uid: number; name: string }[]` |  |  |
| `nannyPreferenceMode` | ナニー希望方式 | `"ranked" \| "fill_priority"` |  | DB `orders.nanny_preference_mode` |
| `odrno` | オーダー番号 | `string` | ● | 화면 `Orders.tsx` |
| `mbrno` 🔗 [CooSysClient](#coosysclient).mbrno | 会員番号 | `string` | ● | 화면 `Orders.tsx` |
| `clientName` | 顧客名 | `string` | ● | 화면 `Orders.tsx` |
| `childrenInfo` |  | `string` | ● |  |
| `childRows` |  | `OrderChildRow[]` |  |  |
| `receivedAt` | 受注日時 | `string` | ● | 화면 `Orders.tsx` |
| `orderDate` | 実施日 | `string` | ● | 화면 `Orders.tsx` |
| `startTime` | 開始 | `string` | ● | 화면 `Orders.tsx` |
| `endTime` | 終了 | `string` | ● | 화면 `Orders.tsx` |
| `homeStation` | 最寄駅 | `string` | ● | 화면 `Orders.tsx` |
| `homeStationToHomeMin` |  | `number` | ● |  |
| `pickup` | お迎え情報 | `string` | ● | DB 사전 `pickup` |
| `childCondition` |  | `string` | ● |  |
| `careLocation` | お世話場所 | `'自宅' \| '実家' \| 'その他'` | ● | 화면 `Orders.tsx` |
| `careLocationOther` |  | `string` |  |  |
| `orderCategory` | オーダー種別 | `string` | ● | 화면 `Orders.tsx` |
| `orderTypeCode` |  | `string` |  |  |
| `contractServiceId` | 契約サービスID | `string` |  | DB `orders.contract_service_id` |
| `facilityId` 🔗 [Facility](04-corporate.md#facility).facilityId |  | `string` |  |  |
| `priceBookId` 🔗 [PriceBook](06-master.md#pricebook).id | 料金表ID | `PriceBookId` |  | DB 사전 `price_book_id` |
| `status` | 状態 | `OrderStatus` | ● | DB `orders.status` |
| `assignedNannyUid` 🔗 [CooSysNanny](#coosysnanny).employeeUid |  | `number` |  |  |
| `assignedNannyName` | アサインナニー | `string` |  | 화면 `Orders.tsx` |
| `secondAssignedNannyUid` 🔗 [CooSysNanny](#coosysnanny).employeeUid |  | `number` |  |  |
| `secondAssignedNannyName` |  | `string` |  |  |
| `nominateType` |  | `NominateType = 'NewOK' / 'HistoryNG_CXL' / 'HistoryNG_Return' / 'NameOnlyNG_CXL' / 'NameNG_Return' / 'NameNG_NEW' / 'NEWOnly'` | ● |  |
| `nannyCount` |  | `1 \| 2` | ● |  |
| `serviceCategory` |  | `ServiceCategory` | ● |  |
| `receivedMethod` | 受付方法 | `ReceivedMethod = 'WEB' / '電話' / 'アプリ' / 'LINE' / 'メール' / 'MyPage'` | ● | 화면 `Orders.tsx` |
| `receivedBy` | 受付者 | `string` | ● | DB `orders.received_by` |
| `lineworksTalkId` |  | `string` |  |  |
| `contactMethod` |  | `string` |  |  |
| `contactTo` |  | `string` |  |  |
| `travelFeeBilling` |  | `'actual' \| 'fixed' \| 'none'` |  |  |
| `travelException` |  | `'shinkansen' \| 'trip'` |  |  |
| `cdnComment` |  | `string` |  |  |
| `staffNotes` |  | `string` |  |  |
| `customerRequest` |  | `string` |  |  |
| `nannyVisibleRequest` |  | `string` |  |  |
| `cdnLastOperator` |  | `string` | ● |  |
| `isUrgent` |  | `boolean` | ● |  |
| `isSick` |  | `boolean` | ● |  |
| `isHeld` |  | `boolean` | ● |  |
| `heldBy` |  | `string` |  |  |
| `isOnHold` |  | `boolean` | ● |  |
| `onHoldReason` |  | `string` |  |  |
| `isRegular` |  | `boolean` | ● |  |
| `cancel` |  | `import('./order-cancel').CancelRecord` |  |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `urgencyScore` | 緊急度 | `number` | ● | 화면 `Orders.tsx` |
| `pickupDetail` |  | `{ startLocation: string; viaLocation?: string; endLocation: string; }` |  |  |
| `coupons` |  | `import('./order-items').CouponRow[]` |  |  |
| `optionRows` |  | `import('./order-items').OptionRow[]` |  |  |
| `invoiceAdjustments` |  | `import('./invoice-adjustment').InvoiceAdjustment[]` |  |  |
| `notes` |  | `import('./order-notes').OrderNotesRecord` |  |  |
| `operationalKind` |  | `OperationalOrderKind = 'night-standby' / 'provisional' / 'training' / 'ojt'` |  |  |
| `result` |  | `OrderResult` |  |  |
| `secondResult` |  | `OrderResult` |  |  |
| `returnContactStatus` |  | `ReturnContactStatus = 'uncontacted' / 'contacted' / 'not-needed'` |  |  |
| `returnContactJudgedBy` |  | `string` |  |  |
| `nannyFollowUpStatus` |  | `FollowUpStatus = 'not-started' / 'in-progress' / 'resolved'` |  |  |
| `nannyFollowUpRespondedBy` |  | `string` |  |  |
| `nannyFollowUpNote` |  | `string` |  |  |

### CooSysClient

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트, 업무관리, 공통UI — UI 파일 16개, 데이터 계층 참조 49개 |
| 목업 데이터 | `COOSYS_CLIENTS` @ `lib/mock-data-coosys.ts` |
| 상태 저장소 | `useRegisteredClientsStore` (sessionStorage: `registered-clients-storage`) |
| 참조 엔티티 | [CooSysChild](#coosyschild) |
| 피참조 | [ControlInput](09-system.md#controlinput), [CalcMastersState](06-master.md#calcmastersstate), [JournalSummaryInput](05-billing.md#journalsummaryinput), [MunicipalDraftsInput](04-corporate.md#municipaldraftsinput), [BoardAgeSource](02-nanny.md#boardagesource), [OrderDetailData](#orderdetaildata) |
| ID로 피참조 (추정) | [AdminClient](#adminclient).mbrno, [FamilyProfile](01-member.md#familyprofile).memberId, [ChildPatchLogEntry](01-member.md#childpatchlogentry).mbrno, [DirectSuspendLogEntry](01-member.md#directsuspendlogentry).mbrno, [PreferenceProxyLogEntry](01-member.md#preferenceproxylogentry).mbrno, [MemberRequestAction](01-member.md#memberrequestaction).mbrno, [RequestThread](01-member.md#requestthread).mbrno, [FunnelRow](01-member.md#funnelrow).mbrno, [CooSysOrder](#coosysorder).mbrno, [Inquiry](07-communication.md#inquiry).mbrno, [RegularOrder](#regularorder).mbrno, [RegularOrderPattern](#regularorderpattern).mbrno — [관계 목록](12-relations.md#coosysclient-mbrno) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` |  | `string` | ● |  |
| `isEmployeeMember` |  | `boolean` |  |  |
| `pets` |  | `string[]` | ● |  |
| `affiliation` |  | `'individual' \| 'corporate'` | ● |  |
| `nameSei` |  | `string` | ● |  |
| `nameMei` |  | `string` | ● |  |
| `nameSeiKana` |  | `string` | ● |  |
| `nameMeiKana` |  | `string` | ● |  |
| `phone` |  | `string` | ● |  |
| `email` |  | `string` | ● |  |
| `postalCode` |  | `string` | ● |  |
| `address` |  | `string` | ● |  |
| `station` |  | `string` | ● |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `serviceCategory` |  | `ServiceCategory` | ● |  |
| `corpName` |  | `string` |  |  |
| `workplace` |  | `string` |  |  |
| `orderContact` |  | `string` |  |  |
| `corpContractNo` |  | `string` |  |  |
| `corpSplitPercent` |  | `number` |  |  |
| `joinDate` |  | `string` | ● |  |
| `totalUseCount` |  | `number` | ● |  |
| `lastUseDate` |  | `string` | ● |  |
| `notes` |  | `string` |  |  |
| `autoMatchingNG` |  | `boolean` |  |  |
| `joinStatus` |  | `JoinStatusCode` |  |  |
| `children` | お子様 | `CooSysChild[]` | ● | 화면 라벨(공통) |

### CooSysNanny

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트, DX — UI 파일 6개, 데이터 계층 참조 17개 |
| 목업 데이터 | `ADMIN_MANAGED_NANNY_BASE` (7건) @ `lib/mock-data-admin.ts`<br>`COOSYS_NANNIES` @ `lib/mock-data-coosys.ts` |
| 피참조 | [JournalSummaryInput](05-billing.md#journalsummaryinput), [PayoutSummaryInput](05-billing.md#payoutsummaryinput), [NannyScheduleData](02-nanny.md#nannyscheduledata) |
| ID로 피참조 (추정) | [AdminNanny](#adminnanny).staffCode, [AssignStatusRow](#assignstatusrow).staffCode, [MediaRecord](07-communication.md#mediarecord).nannyUid, [CooSysOrder](#coosysorder).assignedNannyUid, [CooSysOrder](#coosysorder).secondAssignedNannyUid, [CooSysNannyCandidate](#coosysnannycandidate).employeeUid, [CooSysNannyCandidate](#coosysnannycandidate).staffCode, [NannyNgEntry](02-nanny.md#nannyngentry).nannyUid, [NgNudgeRecord](02-nanny.md#ngnudgerecord).staffCode, [OffOrderRewardLine](05-billing.md#offorderrewardline).staffCode, [OrderOverlay](#orderoverlay).assignedNannyUid, [OrderOverlay](#orderoverlay).secondAssignedNannyUid, [PayoutSummaryRow](05-billing.md#payoutsummaryrow).staffCode, [PayoutJudgmentRow](05-billing.md#payoutjudgmentrow).staffCode, [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord).staffCode 외 3 — [관계 목록](12-relations.md#coosysnanny-staffcode) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `employeeUid` |  | `number` | ● |  |
| `staffCode` | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `nameSei` |  | `string` | ● |  |
| `nameMei` |  | `string` | ● |  |
| `nameSeiKana` |  | `string` | ● |  |
| `nameMeiKana` |  | `string` | ● |  |
| `birthYear` |  | `number` | ● |  |
| `age` |  | `number` | ● |  |
| `gender` | 性別 | `'M' \| 'F'` | ● | DB 사전 `gender` |
| `employeeType` |  | `EmployeeType` | ● |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `homeStation` |  | `string` | ● |  |
| `homeLine` |  | `string` | ● |  |
| `phone` |  | `string` | ● |  |
| `lineId` | 請求明細ID | `string` | ● | DB 사전 `line_id` |
| `hourlyWage` |  | `number` | ● |  |
| `rank` | ランク種別 | `NannyRank = '-1' / '0' / '1' / '2' / '3' / '4' / '5'` | ● | DB 사전 `rank` |
| `qualifications` |  | `string[]` | ● |  |
| `skills` |  | `string[]` | ● |  |
| `experiences` |  | `string[]` | ● |  |
| `trainings` |  | `string[]` | ● |  |
| `okAnimals` |  | `string[]` | ● |  |
| `joinDate` |  | `string` | ● |  |
| `yearsOfService` |  | `number` | ● |  |
| `totalVisits` |  | `number` | ● |  |
| `averageRating` |  | `number` | ● |  |
| `rejectCount` |  | `number` | ● |  |
| `lastActiveDate` |  | `string` | ● |  |
| `isActive` |  | `boolean` | ● |  |
| `photoUrl` |  | `string` |  |  |
| `isSuperNanny` |  | `boolean` | ● |  |
| `newokKbn` |  | `'2' \| '3'` | ● |  |
| `prevTrainingAssignNg` |  | `boolean` | ● |  |
| `autoMatchingNg` |  | `boolean` | ● |  |
| `dashinStop` |  | `boolean` | ● |  |
| `dashinStopReason` |  | `string` |  |  |
| `sickNg` |  | `boolean` | ● |  |

### OrderEditableFields

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-edit.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 6개, 데이터 계층 참조 3개 |
| 목업 데이터 | `APPROACH_NOTE_FIELDS` (9건) @ `lib/order-change-cause.ts`<br>`EDITABLE_FIELD_LABEL` (20건) @ `lib/order-edit.ts`<br>`NOTE_FIELD_OF` (6건) @ `lib/order-edit.ts`<br>`MONEY_AFFECTING_FIELDS` (8건) @ `lib/order-edit.ts` |
| 피참조 | [MemberOrderChange](01-member.md#memberorderchange), [OrderFieldDiff](#orderfielddiff) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `orderDate` |  | `string` | ● |  |
| `startTime` | 開始時刻 | `string` | ● | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` | ● | DB 사전 `end_time` |
| `orderCategory` |  | `string` | ● |  |
| `careLocation` |  | `string` | ● |  |
| `childrenInfo` |  | `string` | ● |  |
| `childRows` |  | `string` | ● |  |
| `pickup` | お迎え情報 | `string` | ● | DB 사전 `pickup` |
| `customerRequest` |  | `string` | ● |  |
| `nannyVisibleRequest` |  | `string` | ● |  |
| `staffNotes` |  | `string` | ● |  |
| `contactMethod` |  | `string` | ● |  |
| `contactTo` |  | `string` | ● |  |
| `travelFeeBilling` |  | `string` | ● |  |
| `optionRows` |  | `string` | ● |  |
| `couponRows` |  | `string` | ● |  |
| `notesCdn` |  | `string` | ● |  |
| `notesAssign` |  | `string` | ● |  |
| `notesAccepted` |  | `string` | ● |  |
| `notesStaffCaution` |  | `string` | ● |  |

### CouponRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-items.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 4개, 데이터 계층 참조 3개 |
| 참조 엔티티 | [CouponChildUsage](#couponchildusage) |
| 피참조 | [CdnOrderSharedInput](#cdnordersharedinput), [CooSysOrder](#coosysorder), [OrderDraftPayload](#orderdraftpayload) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `declared` |  | `number` | ● |  |
| `received` |  | `number` |  |  |
| `confirmed` |  | `number` |  |  |
| `childUsages` |  | `CouponChildUsage[]` |  |  |

### IrregularCase

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/irregular-case.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 3개, 데이터 계층 참조 3개 |
| 목업 데이터 | `SEEDED_IRREGULAR_CASES` (4건) @ `lib/mock-data-irregulars.ts` |
| 상태 저장소 | `useIrregularStore` (localStorage: `admin-irregulars`) |
| 차기 DB 후보 (추정) | `irregular_cases` — 일치 컬럼: status |
| 참조 엔티티 | [IrregularComment](#irregularcomment) |
| 피참조 | [AuditSources](09-system.md#auditsources) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](#coosysorder).odrno<br>`draftId` → [OrderDraft](#orderdraft).draftId |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `category` |  | `IrregularCategory = 'billing' / 'scope' / 'contract' / 'data' / 'other'` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `odrno` 🔗 [CooSysOrder](#coosysorder).odrno |  | `string` |  |  |
| `draftId` 🔗 [OrderDraft](#orderdraft).draftId |  | `string` |  |  |
| `clientName` |  | `string` | ● |  |
| `reportedBy` |  | `string` | ● |  |
| `reportedAt` | 報告日時 | `string` | ● | DB 사전 `reported_at` |
| `status` | 状態 | `IrregularStatus = 'open' / 'in_progress' / 'resolved'` | ● | DB `irregular_cases.status` |
| `assignee` | 手入力担当者 | `string` |  | DB 사전 `assignee` |
| `comments` |  | `IrregularComment[]` | ● |  |
| `resolution` |  | `{ at: string; by: string; text: string }` |  |  |

### MatchingCandidate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/matching-candidates.ts` (상속/결합: `CooSysNannyCandidate`) |
| 사용 화면(앱) | 코디네이트 — UI 파일 3개, 데이터 계층 참조 4개 |
| 목업 데이터 | `buildMatchingCandidates()` @ `lib/matching-candidates.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `compatibilityFromImpressions` |  | `boolean` | ● |  |
| `impressionSampleCount` |  | `number` | ● |  |
| `score` |  | `number` | ● |  |

### OptionRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-items.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 3개, 데이터 계층 참조 5개 |
| 피참조 | [CdnOrderSharedInput](#cdnordersharedinput), [CooSysOrder](#coosysorder), [OrderDraftPayload](#orderdraftpayload) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `quantity` |  | `number` | ● |  |
| `comment` |  | `string` | ● |  |

### RegularOrderPattern

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/regular-order-pattern.ts` |
| 사용 화면(앱) | 코디네이트, 사용자 — UI 파일 3개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useRegularOrderPatternStore` (sessionStorage: `regular-order-patterns`) |
| ID 참조 (추정) | `mbrno` → [CooSysClient](#coosysclient).mbrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `mbrno` 🔗 [CooSysClient](#coosysclient).mbrno |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `weekday` | 曜日 | `Weekday = '0' / '1' / '2' / '3' / '4' / '5' / '6'` | ● | DB 사전 `weekday` |
| `startTime` | 開始時刻 | `string` | ● | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` | ● | DB 사전 `end_time` |
| `nannyName` | ナニー名 | `string` |  | 화면 라벨(공통) |
| `nannyStaffCode` |  | `string` |  |  |
| `fallbackAction` |  | `RegularFallbackAction = 'next-nominee' / 'return-to-client' / 'new-ok'` | ● |  |
| `paused` |  | `boolean` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `createdBy` | 作成者 | `string` | ● | DB 사전 `created_by` |

### AdminClient

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 3개 |
| 목업 데이터 | `mockAdminClients` (7건) @ `lib/mock-data-admin.ts` |
| 참조 엔티티 | [AdminCorpMbr](#admincorpmbr), [AdminCorpInf](#admincorpinf) |
| ID 참조 (추정) | `mbrno` → [CooSysClient](#coosysclient).mbrno |
| ID로 피참조 (추정) | [FamilyProfile](01-member.md#familyprofile).clientId, [Conversation](01-member.md#conversation).clientId, [ServiceRequest](01-member.md#servicerequest).clientId, [VisitRecord](01-member.md#visitrecord).clientId, [ClientProfilingOverview](01-member.md#clientprofilingoverview).clientId, [MemberRequestAction](01-member.md#memberrequestaction).clientId, [RequestThread](01-member.md#requestthread).clientId, [Inquiry](07-communication.md#inquiry).clientId — [관계 목록](12-relations.md#adminclient-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `mbrno` 🔗 [CooSysClient](#coosysclient).mbrno |  | `string` |  |  |
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` |  |  |
| `phone` |  | `string` |  |  |
| `email` |  | `string` |  |  |
| `area` |  | `string` | ● |  |
| `childInfo` |  | `string` | ● |  |
| `totalUsage` |  | `number` | ● |  |
| `lastUsed` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `branch` |  | `string` |  |  |
| `assignedCoordinatorName` |  | `string` |  |  |
| `receptionStaffName` |  | `string` |  |  |
| `joinStatus` |  | `JoinStatus = '未入会' / '入会済' / '保留' / '休会中' / '退会済'` |  |  |
| `joinDate` |  | `string` |  |  |
| `serviceCategory` |  | `ServiceCategory` |  |  |
| `corpMbr` |  | `AdminCorpMbr` |  |  |
| `corpInf` |  | `AdminCorpInf` |  |  |
| `profilingCompletion` |  | `number` |  |  |
| `aiAgentStatus` |  | `'new' \| 'in_progress' \| 'profiled'` |  |  |
| `lastAiInteraction` |  | `string` |  |  |
| `activeServices` |  | `PoppinsServiceType[] = 'nanny_service' / 'babysitter' / 'education_program' / 'temporary_care' / 'event_care'` |  |  |
| `memberSince` |  | `string` |  |  |
| `contractType` |  | `'月極' \| 'スポット' \| '年間'` |  |  |
| `subsidyApplied` |  | `boolean` |  |  |
| `ctiCallCount` |  | `number` |  |  |
| `lastCtiDate` |  | `string` |  |  |

### AssignStatusRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/assign-status.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildAssignStatusRows()` @ `lib/assign-status.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `seq` |  | `number` | ● |  |
| `staffCode` 🔗 [CooSysNanny](#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `name` |  | `string` | ● |  |
| `status` | 状態 | `AssignStatusLabel = '確定' / '打診中' / '拒否' / '解除' / 'クローズ'` | ● | DB 사전 `status` |
| `isFirstVisit` |  | `boolean` | ● |  |
| `approachedAt` |  | `string` |  |  |
| `autoRelease` |  | `boolean` | ● |  |

### CooSysChild

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 9개 |
| 참조 엔티티 | [ChildContract](#childcontract) |
| 피참조 | [ClientOverlay](01-member.md#clientoverlay), [CooSysClient](#coosysclient) |
| ID로 피참조 (추정) | [ChildPatchLogEntry](01-member.md#childpatchlogentry).usrno, [OrderChildRow](#orderchildrow).usrno — [관계 목록](12-relations.md#coosyschild-usrno) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `usrno` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` | ● |  |
| `gender` | 性別 | `'M' \| 'F'` | ● | DB 사전 `gender` |
| `birthMonth` |  | `string` | ● |  |
| `ageDisplay` |  | `string` | ● |  |
| `allergies` |  | `string[]` | ● |  |
| `diseases` |  | `string[]` | ● |  |
| `contracts` |  | `ChildContract[]` | ● |  |

### InvoiceLine

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-invoice.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 4개 |
| 목업 데이터 | `buildInvoiceLines()` @ `lib/order-invoice.ts`<br>`buildPayslipLines()` @ `lib/order-invoice.ts` |
| 차기 DB 후보 (추정) | `invoice_lines` — 일치 컬럼: line_id, line_kind |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `lineId` | 請求明細ID | `string` | ● | DB `invoice_lines.line_id` |
| `lineKind` | 明細種別 | `InvoiceLineKind` | ● | DB `invoice_lines.line_kind` |
| `useDay` | 利用日 | `string` | ● | 화면 라벨(공통) |
| `confirmed` |  | `boolean` | ● |  |
| `planTime` |  | `string` | ● |  |
| `userName` |  | `string` | ● |  |
| `odrcl` | 現行オーダー種別コード | `string` | ● | DB 사전 `odrcl` |
| `staffName` |  | `string` | ● |  |
| `actualTime` |  | `string` | ● |  |
| `billedHours` |  | `string` | ● |  |
| `baseFeeYen` |  | `number \| null` | ● |  |
| `otherItemName` |  | `string` |  |  |
| `otherFeeYen` |  | `number` |  |  |
| `taxKbn` | 税区分 | `TaxKbn` | ● | 화면 라벨(공통) |
| `taxInclusive` |  | `boolean` |  |  |
| `totalInclYen` |  | `number` | ● |  |
| `pipelineKey` |  | `string` |  |  |

### NannyCandidateOrderContext

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 2개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `youngestChildAge` |  | `number` |  |  |
| `hasPickup` |  | `boolean` | ● |  |
| `isHomeLocation` |  | `boolean` | ● |  |
| `serviceCategory` |  | `ServiceCategory` | ● |  |

### OrderNotes

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-notes.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EMPTY_ORDER_NOTES` (6건) @ `lib/order-notes.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `cdn` | CDN連絡事項 | `string` | ● | 화면 `order-notes.ts` |
| `assign` | アサイン注意事項 | `string` | ● | 화면 `order-notes.ts` |
| `approach` | 打診スタッフへ | `string` | ● | 화면 `order-notes.ts` |
| `accepted` | 承諾スタッフへ | `string` | ● | 화면 `order-notes.ts` |
| `staffCaution` | スタッフへの注意事項 | `string` | ● | 화면 `order-notes.ts` |
| `customerRequest` | お客様からのご要望 | `string` | ● | 화면 `order-notes.ts` |

### AdminNanny

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 3개 |
| 목업 데이터 | `mockAdminNannies` @ `lib/mock-data-admin.ts` |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](#coosysnanny).staffCode |
| ID로 피참조 (추정) | [NannyRecommendation](01-member.md#nannyrecommendation).nannyId, [VisitRecord](01-member.md#visitrecord).nannyId, [ThanksMessage](07-communication.md#thanksmessage).recipientNannyId, [NannyRetentionRisk](02-nanny.md#nannyretentionrisk).nannyId, [NannyMemo](02-nanny.md#nannymemo).nannyId — [관계 목록](12-relations.md#adminnanny-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` |  |  |
| `staffCode` 🔗 [CooSysNanny](#coosysnanny).staffCode | スタッフコード | `string` |  | 화면 라벨(공통) |
| `employeeId` |  | `string` |  |  |
| `status` | 状態 | `NannyStatus = 'active' / 'standby' / 'leave'` | ● | DB 사전 `status` |
| `completionRate` |  | `number` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `tagCount` |  | `number` | ● |  |
| `totalVisits` |  | `number` | ● |  |
| `skills` |  | `string[]` | ● |  |
| `recentAssignments` |  | `{ date: string; client: string }[]` | ● |  |
| `qualifications` |  | `NannyQualification[]` |  |  |
| `experiences` |  | `NannyExperience[]` |  |  |
| `technicalSkills` |  | `NannyTechnicalSkill[]` |  |  |
| `workAreas` |  | `string[]` |  |  |
| `workStyles` |  | `NannyWorkStyle[] = 'レギュラー' / 'スポット' / '夜間対応' / '早朝対応' / '宿泊対応'` |  |  |
| `nearestStation` | 最寄駅名 | `string` |  | DB 사전 `nearest_station` |
| `lineName` | 路線名 | `string` |  | DB 사전 `line_name` |
| `hourlyRate` |  | `number` |  |  |
| `rank` | ランク種別 | `number` |  | DB 사전 `rank` |
| `businessCategory` |  | `BusinessCategory = 'チャイケア' / 'ベビーシッター' / '教育プログラム' / 'イベント' / 'チャーター'` |  |  |
| `employeeType` |  | `'社員' \| 'パート' \| '登録'` |  |  |
| `branch` |  | `string` |  |  |
| `yearsOfService` |  | `number` |  |  |
| `joinedDate` |  | `string` |  |  |
| `trainingCompletion` |  | `number` |  |  |
| `autoMatchingEnabled` |  | `boolean` |  |  |
| `acceptsSickChild` |  | `boolean` |  |  |
| `hasPets` |  | `boolean` |  |  |
| `specialNotes` |  | `string` |  |  |
| `newokKbn` |  | `'2' \| '3'` |  |  |
| `prevTrainingAssignNg` |  | `boolean` |  |  |
| `dashinStop` |  | `boolean` |  |  |
| `dashinStopReason` |  | `string` |  |  |

### ApprovedTestimonial

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 3개 |
| 목업 데이터 | `mockApprovedTestimonials` (4건) @ `lib/mock-data-admin.ts` |
| ID로 피참조 (추정) | [PublishedContent](#publishedcontent).testimonialId — [관계 목록](12-relations.md#approvedtestimonial-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `comment` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `approvedDate` |  | `string` | ● |  |
| `parentAgeGroup` |  | `string` | ● |  |
| `childAge` |  | `string` | ● |  |
| `region` |  | `TestimonialRegion = '首都圏' / '関西' / '東海'` | ● |  |

### ChildContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 6개 |
| 피참조 | [MemberAppServiceClient](01-member.md#memberappserviceclient), [CooSysChild](#coosyschild) |
| ID 참조 (추정) | `memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code<br>`municipalityCode` → [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code<br>`contractorId` → [Contractor](04-corporate.md#contractor).contractorId |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code |  | `string` | ● |  |
| `municipalityCode` 🔗 [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | 自治体コード | `string` |  | DB 사전 `municipality_code` |
| `remainingHours` |  | `number` |  |  |
| `certification` |  | `'standard' \| 'short'` |  |  |
| `requiredDocumentExpiresOn` |  | `string` |  |  |
| `requiredDocumentReceivedOn` |  | `string` |  |  |
| `contractorId` 🔗 [Contractor](04-corporate.md#contractor).contractorId |  | `string` |  |  |
| `planIds` |  | `ServicePlanId[]` |  |  |
| `corporateNumber` | 法人番号 | `string` |  | DB 사전 `corporate_number` |
| `applicationStatus` |  | `'applied'` |  |  |

### CouponChildUsage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-items.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 1개 |
| 피참조 | [CouponRow](#couponrow), [CouponConfirmation](05-billing.md#couponconfirmation) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `childKey` |  | `string` | ● |  |
| `childName` |  | `string` | ● |  |
| `amountYen` |  | `number` | ● |  |

### DirectSuspension

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-overlay.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 6개 |
| 상태 저장소 | `useNannyFlagsStore` (sessionStorage) |
| 피참조 | [ClientOverlay](01-member.md#clientoverlay), [DirectWindowOptions](07-communication.md#directwindowoptions), [OrderOverlay](#orderoverlay) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `reason` |  | `string` | ● |  |

### EnrichedVoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-admin.ts` (상속/결합: `AdminVoice`) |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockEnrichedVoices` (9건) @ `lib/mock-data-admin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `source` |  | `VoiceSource = 'cti' / 'survey' / 'email' / 'app'` | ● |  |
| `sentiment` |  | `VoiceSentiment = 'positive' / 'neutral' / 'improvement'` | ● |  |
| `aiSummary` | AI要約 | `string` |  | DB 사전 `ai_summary` |
| `keywords` |  | `string[]` | ● |  |
| `improvementArea` |  | `string` |  |  |

### EscalationHours

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/matching-rules-store.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `DEFAULT_ESCALATION` (3건) @ `store/matching-rules-store.ts` |
| 상태 저장소 | `useMatchingRulesStore` (localStorage: `admin-matching-rules`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `suggest` |  | `number` | ● |  |
| `alert` |  | `number` | ● |  |
| `escalate` |  | `number` | ● |  |

### MatchingWeights

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/matching-weights.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 4개 |
| 목업 데이터 | `DEFAULT_WEIGHTS` (5건) @ `lib/matching-weights.ts`<br>`WEIGHT_AXES` (5건) @ `lib/matching-weights.ts` |
| 상태 저장소 | `useMatchingWeightsStore` (localStorage: `admin-matching-weights`) |
| 피참조 | [WeightRecommendation](#weightrecommendation), [WeightTrial](#weighttrial) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `skill` | スキル適合度 | `number` | ● | 화면 `matching-weights.ts` |
| `area` | エリア近接性 | `number` | ● | 화면 `matching-weights.ts` |
| `rating` | 評価スコア | `number` | ● | 화면 `matching-weights.ts` |
| `repeat` | リピート実績 | `number` | ● | 화면 `matching-weights.ts` |
| `balance` | 稼働バランス | `number` | ● | 화면 `matching-weights.ts` |

### OrderChildRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 5개 |
| 피참조 | [CooSysOrder](#coosysorder) |
| ID 참조 (추정) | `usrno` → [CooSysChild](#coosyschild).usrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `usrno` 🔗 [CooSysChild](#coosyschild).usrno |  | `string` |  |  |
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` |  |  |
| `ageDisplay` |  | `string` |  |  |
| `gender` | 性別 | `'M' \| 'F'` |  | DB 사전 `gender` |
| `visitor` |  | `boolean` | ● |  |
| `pickup` | お迎え情報 | `{ on: boolean; place: string; name: string }` |  | DB 사전 `pickup` |
| `condition` | 適用条件 | `'通常' \| '病児' \| '感染症'` | ● | DB 사전 `condition` |
| `startTime` | 開始時刻 | `string` |  | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` |  | DB 사전 `end_time` |
| `orderCategory` |  | `string` |  |  |
| `cared` |  | `boolean` |  |  |

### OrderDraft

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-draft.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useOrderDraftStore` (localStorage: `order-drafts`) |
| 참조 엔티티 | [OrderDraftPayload](#orderdraftpayload) |
| ID로 피참조 (추정) | [IrregularCase](#irregularcase).draftId — [관계 목록](12-relations.md#orderdraft-draftid) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `draftId` |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `savedAt` |  | `string` | ● |  |
| `updatedAt` |  | `string` |  |  |
| `origin` |  | `OrderDraftOrigin = 'manual' / 'irregular' / 'lineworks'` |  |  |
| `payload` | 依頼内容 | `OrderDraftPayload` | ● | DB 사전 `payload` |

### OrderDraftPayload

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-draft.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `DRAFT_FIELDS` (47건) @ `lib/order-draft.ts`<br>`MEMO_FIELD_TO_DRAFT_KEY` (12건) @ `lib/order-memo-apply.ts` |
| 참조 엔티티 | [ScheduleRow](#schedulerow), [ChildPickup](#childpickup), [VisitorRow](#visitorrow), [OptionRow](#optionrow), [CouponRow](#couponrow) |
| 피참조 | [OrderDraft](#orderdraft) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` |  | `string` | ● |  |
| `orderDate` | ご利用日 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `endDate` | 終了日 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `startTime` | 開始時刻 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `endTime` | 終了時刻 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `extraSchedules` |  | `ScheduleRow[]` | ● |  |
| `selectedChildUsrnos` | お子様 | `string[]` | ● | 화면 `order-memo-interpret.ts` |
| `mainChildUsrnos` |  | `string[]` |  |  |
| `childPickup` |  | `Record<string, ChildPickup>` |  |  |
| `visitors` |  | `VisitorRow[]` |  |  |
| `serviceDivisionCode` |  | `string` |  |  |
| `memberTypeCode` |  | `string` | ● |  |
| `careLocation` | 場所 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `otherLocationDetail` | 場所（その他） | `string` |  | 화면 `order-memo-interpret.ts` |
| `otherLocationStation` |  | `string` |  |  |
| `optionRows` |  | `OptionRow[]` |  |  |
| `couponRows` |  | `CouponRow[]` |  |  |
| `pickupType` | 送迎先 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `pickupStart` |  | `string` |  |  |
| `pickupVia` |  | `string` |  |  |
| `pickupEnd` |  | `string` |  |  |
| `pickupModes` |  | `string[]` |  |  |
| `careContents` | お世話内容 | `string[]` | ● | 화면 `order-memo-interpret.ts` |
| `sickChildUsrnos` | 体調（病児） | `string[]` |  | 화면 `order-memo-interpret.ts` |
| `infectedChildUsrnos` | 体調（感染症） | `string[]` |  | 화면 `order-memo-interpret.ts` |
| `sickChildConditions` |  | `Record<string, string>` |  |  |
| `orderCategory` |  | `string` |  |  |
| `medicalRecord` |  | `MedicalRecord \| null` |  |  |
| `jointCare` |  | `boolean` |  |  |
| `nominateType` |  | `NominateType = 'NewOK' / 'HistoryNG_CXL' / 'HistoryNG_Return' / 'NameOnlyNG_CXL' / 'NameNG_Return' / 'NameNG_NEW' / 'NEWOnly'` |  |  |
| `nominatedNannyCodes` |  | `string[]` |  |  |
| `matchingMode` |  | `MatchingMode = 'auto' / 'manual'` |  |  |
| `approachTiming` |  | `'一斉' \| '順次'` |  |  |
| `boardSetting` | 掲示板掲示区分 | `BoardSettingOption = '通常' / '不可' / '即掲示'` |  | DB 사전 `board_setting` |
| `customerRequest` | お客様ご要望 | `string` | ● | 화면 `order-memo-interpret.ts` |
| `cdnComment` |  | `string` | ● |  |
| `assignNote` |  | `string` | ● |  |
| `approachNote` |  | `string` | ● |  |
| `acceptedNote` |  | `string` | ● |  |
| `staffCautionNote` |  | `string` | ● |  |
| `nannyCount` |  | `1 \| 2` | ● |  |
| `receivedMethod` |  | `string` | ● |  |
| `contactMethod` |  | `string` |  |  |
| `contactTo` |  | `string` |  |  |
| `travelFeeBilling` |  | `string` |  |  |
| `travelException` |  | `string` |  |  |
| `memo` |  | `string` |  |  |

### OrderOverlay

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-overlay.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 23개 |
| 목업 데이터 | `SEED_COUPON_DEMO_OVERLAYS` @ `lib/mock-coupon-demo-seed.ts`<br>`SEED_MEMBER_DIRECT_OVERLAYS` (2건) @ `lib/mock-member-direct-seed.ts`<br>`SEED_ORDER_OVERLAYS` (2건) @ `lib/mock-order-overlay-seed.ts` |
| 상태 저장소 | `useOrderOverlayStore` (sessionStorage: `order-overlay-storage`) |
| 참조 엔티티 | [ResultOperationsReview](#resultoperationsreview), [OrderLogEntry](#orderlogentry), [OrderResult](#orderresult), [NannyResultEntry](02-nanny.md#nannyresultentry), [OrderEditRecord](#ordereditrecord), [DirectMessage](02-nanny.md#directmessage), [CancelRecord](#cancelrecord), [OrderAttachment](#orderattachment), [InvoiceAdjustment](05-billing.md#invoiceadjustment), [DirectSuspension](#directsuspension), [BoardOverride](#boardoverride), [UrgentPosting](#urgentposting), [UrgentCandidate](#urgentcandidate), [KeepSearching](#keepsearching) |
| 피참조 | [CouponPipelineState](05-billing.md#couponpipelinestate), [CalcMastersState](06-master.md#calcmastersstate), [OrderTabContext](#ordertabcontext), [MunicipalDraftsInput](04-corporate.md#municipaldraftsinput) |
| ID 참조 (추정) | `assignedNannyUid` → [CooSysNanny](#coosysnanny).employeeUid<br>`secondAssignedNannyUid` → [CooSysNanny](#coosysnanny).employeeUid |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `operationsReviews` |  | `ResultOperationsReview[]` |  |  |
| `contactPreference` | 保育中連絡希望区分 | `ContactPreference` |  | DB 사전 `contact_preference` |
| `status` | 状態 | `OrderStatus` |  | DB 사전 `status` |
| `assignedNannyUid` 🔗 [CooSysNanny](#coosysnanny).employeeUid |  | `number \| null` |  |  |
| `assignedNannyName` |  | `string \| null` |  |  |
| `secondAssignedNannyUid` 🔗 [CooSysNanny](#coosysnanny).employeeUid |  | `number \| null` |  |  |
| `secondAssignedNannyName` |  | `string \| null` |  |  |
| `approach` |  | `ApproachState` |  |  |
| `logs` |  | `OrderLogEntry[]` |  |  |
| `result` |  | `OrderResult` |  |  |
| `resultInvalidated` |  | `boolean` |  |  |
| `nannyResult` |  | `NannyResultEntry` |  |  |
| `cdnComment` |  | `string` |  |  |
| `cdnCommentMeta` |  | `{ by: string; at: string }` |  |  |
| `isHeld` |  | `boolean` |  |  |
| `heldBy` |  | `string` |  |  |
| `autoStoppedFrom` |  | `OrderStatus` |  |  |
| `edit` |  | `OrderEditRecord` |  |  |
| `memberRequestEdit` |  | `MemberRequestEdit` |  |  |
| `returnContact` |  | `{ status: ReturnContactStatus; judgedBy?: string; at: string }` |  |  |
| `nannyFollowUp` |  | `{ status: FollowUpStatus; respondedBy?: string; note?: string; at: string }` |  |  |
| `directMessages` |  | `DirectMessage[]` |  |  |
| `cancel` |  | `CancelRecord` |  |  |
| `attachments` |  | `OrderAttachment[]` |  |  |
| `invoiceAdjustments` |  | `InvoiceAdjustment[]` |  |  |
| `directSuspended` |  | `DirectSuspension` |  |  |
| `directHidden` |  | `Record<string, DirectSuspension>` |  |  |
| `boardOverride` |  | `BoardOverride` |  |  |
| `urgentPosting` |  | `UrgentPosting` |  |  |
| `urgentCandidates` |  | `UrgentCandidate[]` |  |  |
| `keepSearching` |  | `KeepSearching` |  |  |

### RegularOrder

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-regular-orders.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `REGULAR_ORDERS` @ `lib/mock-data-regular-orders.ts` |
| ID 참조 (추정) | `mbrno` → [CooSysClient](#coosysclient).mbrno<br>`memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `mbrno` 🔗 [CooSysClient](#coosysclient).mbrno |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `nannyCode` |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `weekdays` | 曜日 | `Weekday[] = '0' / '1' / '2' / '3' / '4' / '5' / '6'` | ● | DB 사전 `weekdays` |
| `startTime` | 開始時刻 | `string` | ● | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` | ● | DB 사전 `end_time` |
| `contractStart` |  | `string` | ● |  |
| `contractEnd` |  | `string` | ● |  |
| `status` | 状態 | `RegularOrderStatus = 'active' / 'expiring' / 'paused' / 'ended'` | ● | DB 사전 `status` |
| `monthlyVisits` |  | `number` | ● |  |
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code |  | `string` | ● |  |
| `contractServiceId` | 契約サービスID | `string` |  | DB 사전 `contract_service_id` |
| `pickupType` |  | `string` |  |  |

### TrainingCourse

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockTrainingCourses` (5건) @ `lib/mock-data-admin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `type` |  | `TrainingType = 'required' / 'optional'` | ● |  |
| `deadline` |  | `string` | ● |  |
| `enrolledCount` |  | `number` | ● |  |
| `completedCount` |  | `number` | ● |  |
| `totalTarget` |  | `number` | ● |  |

### WeightChangeEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/matching-weights-store.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `SEEDED_WEIGHT_HISTORY` (3건) @ `lib/mock-data-matching-metrics.ts` |
| 상태 저장소 | `useMatchingWeightsStore` (localStorage: `admin-matching-weights`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `operator` |  | `string` | ● |  |
| `changes` |  | `{ axis: string; from: number; to: number }[]` | ● |  |
| `isRollback` |  | `boolean` |  |  |
| `trialDays` |  | `number` |  |  |
| `trialOutcome` |  | `'kept'` |  |  |

### AdminCorpInf

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [AdminClient](#adminclient) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` |  |  |
| `contactPhone` |  | `string` |  |  |

### AdminCorpMbr

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [AdminClient](#adminclient) |
| ID 참조 (추정) | `corpCode` → [CorpContract](#corpcontract).copno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `corpCode` 🔗 [CorpContract](#corpcontract).copno |  | `string` | ● |  |
| `contractNo` | 契約番号 | `string` | ● | DB 사전 `contract_no` |
| `divisionName` |  | `string` |  |  |

### AdminVoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockAdminVoices` (6건) @ `lib/mock-data-admin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `comment` |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `date` |  | `string` | ● |  |
| `testimonialStatus` |  | `TestimonialStatus = 'pending' / 'approved' / 'rejected' / 'not_requested'` | ● |  |

### AreaWeekStat

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-matching-area.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `AREA_WEEK_STATS` @ `lib/mock-data-matching-area.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `area` |  | `string` | ● |  |
| `weekOffset` |  | `number` | ● |  |
| `requests` |  | `number` | ● |  |
| `matched` |  | `number` | ● |  |

### AutoActivity

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/auto-activity.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildAutoActivities()` @ `lib/auto-activity.ts` |
| 피참조 | [DashboardSummary](08-dashboard.md#dashboardsummary) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `amount` |  | `string` | ● |  |
| `path` |  | `string` | ● |  |
| `state` |  | `AutoActivityState = 'done' / 'scheduled'` | ● |  |
| `failed` |  | `boolean` |  |  |

### CancelRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-cancel.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 7개 |
| 상태 저장소 | `useMemberRequestActionStore` (sessionStorage: `member-request-action-storage`) |
| 피참조 | [CooSysOrder](#coosysorder), [OrderOverlay](#orderoverlay) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `reason` |  | `CancelReason = '会員都合' / 'ポピンズ都合' / 'CDN都合'` | ● |  |
| `notify` |  | `CancelNotify = 'normal' / 'forced'` | ● |  |
| `comment` |  | `string` |  |  |
| `category` |  | `CancelChargeCategory = 'normal' / 'day-before' / 'same-day'` | ● |  |
| `chargePercent` |  | `number` | ● |  |
| `compensationPercent` |  | `number` | ● |  |
| `arrived` |  | `boolean` |  |  |
| `medicalNote` |  | `boolean` |  |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `nannyConfirmedAt` |  | `string` |  |  |
| `origin` |  | `typeof MEMBER_APP_CANCEL_ORIGIN` |  |  |
| `agreedAt` | 合意日時 | `string` |  | DB 사전 `agreed_at` |

### CooSysNannyCandidate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `generateNannyCandidates()` @ `lib/mock-data-coosys.ts` |
| ID 참조 (추정) | `employeeUid` → [CooSysNanny](#coosysnanny).employeeUid<br>`staffCode` → [CooSysNanny](#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `employeeUid` 🔗 [CooSysNanny](#coosysnanny).employeeUid |  | `number` | ● |  |
| `staffCode` 🔗 [CooSysNanny](#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `name` |  | `string` | ● |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `startStation` |  | `string` | ● |  |
| `destStation` |  | `string` | ● |  |
| `travelCostYen` |  | `number` | ● |  |
| `rank` | ランク種別 | `NannyRank = '-1' / '0' / '1' / '2' / '3' / '4' / '5'` | ● | DB 사전 `rank` |
| `age` |  | `number` | ● |  |
| `childCount` |  | `number` | ● |  |
| `travelTimeMin` |  | `number` | ● |  |
| `hasOtherOrder` |  | `boolean` | ● |  |
| `compatibility` |  | `Compatibility \| null = 'good' / 'normal' / 'few' / 'bad' / 'forbidden'` | ● |  |
| `historyCount` |  | `number` | ● |  |
| `lastVisitDate` |  | `string` |  |  |
| `yearsOfService` |  | `number` | ● |  |
| `rejectCount` |  | `number` | ● |  |
| `aiScore` |  | `number` |  |  |
| `isInactive` |  | `boolean` | ● |  |
| `newokKbn` |  | `'2' \| '3'` | ● |  |
| `prevTrainingAssignNg` |  | `boolean` | ● |  |
| `autoMatchingNg` |  | `boolean` | ● |  |
| `dashinStop` |  | `boolean` | ● |  |
| `dashinStopReason` |  | `string` |  |  |
| `sickNg` |  | `boolean` | ● |  |
| `okAnimals` |  | `string[]` | ● |  |
| `qualifications` |  | `string[]` | ● |  |
| `skills` |  | `string[]` | ● |  |
| `experiences` |  | `string[]` | ● |  |

### CorpContract

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-billing.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `CORP_CONTRACTS` @ `lib/order-billing.ts` |
| 피참조 | [CalcMasters](06-master.md#calcmasters) |
| ID로 피참조 (추정) | [AdminCorpMbr](#admincorpmbr).corpCode, [FamilyProfile](01-member.md#familyprofile).corpCode, [BizPricingRow](05-billing.md#bizpricingrow).copno — [관계 목록](12-relations.md#corpcontract-copno) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `copno` |  | `string` | ● |  |
| `corpName` |  | `string` | ● |  |
| `splitPercent` |  | `number` | ● |  |

### CouponSuggestion

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-items.ts` (상속/결합: `SuggestItem`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCouponSuggestions()` @ `lib/order-items.ts` |
| ID 참조 (추정) | `cpnId` → [CouponMasterRow](06-master.md#couponmasterrow).cpnId |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `cpnId` 🔗 [CouponMasterRow](06-master.md#couponmasterrow).cpnId |  | `number` | ● |  |
| `suggested` |  | `boolean` | ● |  |

### MatchingOrder

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockOrders` (8건) @ `lib/mock-data-admin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `area` |  | `string` | ● |  |
| `date` |  | `string` | ● |  |
| `timeSlot` |  | `string` | ● |  |
| `childInfo` |  | `string` | ● |  |
| `status` | 状態 | `MatchingStatus = 'matched' / 'manual' / 'unmatched' / 'cancelled'` | ● | DB 사전 `status` |
| `nannyName` | ナニー名 | `string` |  | 화면 라벨(공통) |
| `requirements` |  | `string[]` | ● |  |
| `careLocation` |  | `'自宅' \| 'その他'` |  |  |
| `careContents` |  | `CareContentType[]` |  |  |
| `options` |  | `{ name: string; quantity: number; unit: string; comment?: string }[]` |  |  |
| `coupon` |  | `{ name: string; count: number }` |  |  |
| `staffNotes` |  | `string` |  |  |
| `requestedStaffName` |  | `string` |  |  |
| `companions` |  | `{ name: string; nameKana: string; age: number; gender: '男' \| '女' }[]` |  |  |

### MatchReason

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/match-reasons.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `buildMatchReasons()` @ `lib/match-reasons.ts` |
| 피참조 | [FinderPick](01-member.md#finderpick), [ApproachMeta](#approachmeta), [ApproachEntry](#approachentry) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `kind` |  | `MatchReasonKind = 'score' / 'constraint' / 'schedule' / 'nomination' / 'preference'` | ● |  |
| `audience` | 公開先区分 | `MatchReasonAudience[] = 'coordinator' / 'nanny' / 'member'` | ● | DB 사전 `audience` |
| `coordinatorText` |  | `string` | ● |  |
| `nannyText` |  | `string` |  |  |
| `memberText` |  | `string` |  |  |
| `priority` | 優先順位 | `number` | ● | DB 사전 `priority` |

### OrderChargeTier

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-charge.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ORDER_CHARGE_TIERS` (3건) @ `lib/order-charge.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `OrderChargeKey = 'day-before' / 'same-day' / 'night'` | ● |  |
| `label` |  | `string` | ● |  |
| `code` |  | `string` | ● |  |
| `yen` |  | `number` | ● |  |
| `condition` | 適用条件 | `string` | ● | DB 사전 `condition` |

### OrderNewFieldErrors

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/models/order-new.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `orderDate` |  | `string` |  |  |
| `endDate` |  | `string` |  |  |
| `startTime` | 開始時刻 | `string` |  | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` |  | DB 사전 `end_time` |
| `timeRange` |  | `string` |  |  |
| `crossMidnight` |  | `string` |  |  |
| `mbrno` |  | `string` |  |  |
| `careContent` |  | `string` |  |  |
| `selectedChild` |  | `string` |  |  |
| `memberTypeCode` |  | `string` |  |  |
| `visitorRows` |  | `string` |  |  |

### OrderNewNextAction

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-new-next-action.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ORDER_NEW_READY` (3건) @ `lib/order-new-next-action.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `section` |  | `OrderNewSectionKey = 'basic' / 'match'` | ● |  |
| `anchor` |  | `string` | ● |  |
| `label` |  | `OrderNewNextLabel = '会員を選ぶ' / '日時を決める' / 'お子様を選ぶ' / '同伴ビジターの氏名を入れる' / 'サービスを選ぶ' / 'お世話内容を選ぶ' / 'マッチング方式を選ぶ' / '登録できます'` | ● |  |

### OrderNewSection

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-new-sections.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ORDER_NEW_SECTIONS` (2건) @ `lib/order-new-sections.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `OrderNewSectionKey = 'basic' / 'match'` | ● |  |
| `label` |  | `string` | ● |  |

### OrderOrigin

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/order-origin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `DEFAULT_ORDER_ORIGIN` (2건) @ `lib/order-origin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |

### OrderTabContext

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 참조 엔티티 | [OrderOverlay](#orderoverlay) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `operatedOdrnos` |  | `ReadonlySet<string>` |  |  |
| `overlays` |  | `Record<string, OrderOverlay \| undefined>` |  |  |

### PublishedContent

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockPublishedContent` (4건) @ `lib/mock-data-admin.ts` |
| ID 참조 (추정) | `testimonialId` → [ApprovedTestimonial](#approvedtestimonial).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `testimonialId` 🔗 [ApprovedTestimonial](#approvedtestimonial).id |  | `string` | ● |  |
| `channel` |  | `PublishChannel = 'website' / 'instagram' / 'brochure' / 'pr'` | ● |  |
| `publishedDate` |  | `string` | ● |  |
| `status` | 状態 | `'published' \| 'scheduled' \| 'draft'` | ● | DB 사전 `status` |
| `reach` |  | `number` |  |  |

### RuleChangeEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/matching-rules-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useMatchingRulesStore` (localStorage: `admin-matching-rules`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `at` |  | `string` | ● |  |
| `operator` |  | `string` | ● |  |
| `text` |  | `string` | ● |  |

### TrainingEnrollment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/admin.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockTrainingEnrollments` (7건) @ `lib/mock-data-admin.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `status` | 状態 | `TrainingEnrollStatus = 'completed' / 'in_progress' / 'not_started' / 'expired'` | ● | DB 사전 `status` |
| `completedDate` |  | `string` |  |  |

### WeeklyMetric

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-matching-metrics.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `WEEKLY_METRICS` (12건) @ `lib/mock-data-matching-metrics.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `weekOffset` |  | `number` | ● |  |
| `matchRate` |  | `number` | ● |  |
| `aiAcceptRate` |  | `number` | ● |  |
| `matchTimeHours` |  | `number` | ● |  |
| `manualRate` |  | `number` | ● |  |

### WeightRecommendation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/matching-recommendation.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildRecommendations()` @ `lib/matching-recommendation.ts` |
| 참조 엔티티 | [MatchingWeights](#matchingweights) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `proposedWeights` |  | `MatchingWeights` | ● |  |

### WeightTrial

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/matching-trial.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useMatchingWeightsStore` (localStorage: `admin-matching-weights`) |
| 참조 엔티티 | [MatchingWeights](#matchingweights) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `until` |  | `string` | ● |  |
| `startedAt` | 開始日時 | `string` | ● | DB 사전 `started_at` |
| `baseline` |  | `MatchingWeights` | ● |  |
| `changes` |  | `{ axis: string; from: number; to: number }[]` | ● |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="crossorderapproach"></a>CrossOrderApproach | odrno, status, at | 코디네이트 | `lib/order-approach.ts` |
| <a id="orderlogentry"></a>OrderLogEntry | at, operator, action, detail, tone, generated? | 코디네이트 | `lib/order-overlay.ts` |
| <a id="resultoperationsreview"></a>ResultOperationsReview | status, note, operator, at, source | 코디네이트 | `lib/result-operations.ts` |
| <a id="childcarerange"></a>ChildCareRange | childName, start, end | 코디네이트, 내니 | `lib/order-result.ts` |
| <a id="memocontext"></a>MemoContext | today, children, careContents, current | 코디네이트 | `lib/order-memo-interpret.ts` |
| <a id="memoproposal"></a>MemoProposal | field, value, label, evidence, confidence, replaces? | 코디네이트 | `lib/order-memo-interpret.ts` |
| <a id="schedulerow"></a>ScheduleRow | date, endDate?, startTime, endTime, childUsrnos? | 코디네이트, 사용자 | `lib/order-new-rules.ts` |
| <a id="suggestitem"></a>SuggestItem | value, label?, note? | 공통UI, 사용자 | `lib/suggest-filter.ts` |
| <a id="approachmeta"></a>ApproachMeta | coordinatorMessage?, reasons?, origin?, rank? | 코디네이트 | `lib/order-approach.ts` |
| <a id="areaperiod"></a>AreaPeriod | from, to | 코디네이트 | `lib/matching-area-stats.ts` |
| <a id="carereport"></a>CareReport | pages, text?, reviewedAt? | 내니 | `lib/care-report.ts` |
| <a id="cdnorderrowinput"></a>CdnOrderRowInput | orderDate, endDate?, startTime, endTime, childUsrnos, memberTypeCode | 코디네이트 | `lib/cdn-order-bridge.ts` |
| <a id="childpickup"></a>ChildPickup | on, place, name | 코디네이트 | `lib/visitor-child.ts` |
| <a id="couponreceipt"></a>CouponReceipt | state, count, note, evidence?, origin? | 내니 | `lib/result-operations.ts` |
| <a id="headerdeductions"></a>HeaderDeductions | couponYen, giftCardYen, unpaidOrOverpaidYen | 코디네이트 | `lib/order-billing.ts` |
| <a id="lineworksorderhandoff"></a>LineworksOrderHandoff | talkId, mbrno, displayName, note, date?, startTime?, endTime? | 코디네이트 | `lib/lineworks-order-handoff.ts` |
| <a id="matchingcandidatefilters"></a>MatchingCandidateFilters | minRank, compatibilityFilters, ageRanges, maxTravelMin, historyFilter, branchFilter, otherOrderFilter, newcomerFirst, excludeInactive, searchStaff, sortKey, areas … (+7) | 코디네이트 | `lib/matching-candidates.ts` |
| <a id="medicationrequestref"></a>MedicationRequestRef | odrno, orderDate, id, name, addedAt | 코디네이트 | `lib/order-attachments.ts` |
| <a id="memointerpretationresult"></a>MemoInterpretationResult | source, fallbackReason? | 코디네이트 | `lib/order-memo-interpret.ts` |
| <a id="memointerpreter"></a>MemoInterpreter | — | 코디네이트 | `lib/order-memo-interpret.ts` |
| <a id="mismatchsignal"></a>MismatchSignal | key, severity, text | 코디네이트 | `lib/mismatch-signals.ts` |
| <a id="operationreport"></a>OperationReport | mode, categories, detail, contact | 내니 | `lib/result-operations.ts` |
| <a id="orderattachment"></a>OrderAttachment | id, name, kind, url, addedAt, source?, visibility?, resourceKind? | 코디네이트 | `lib/order-attachments.ts` |
| <a id="ordereditrecord"></a>OrderEditRecord | = Partial<OrderEditableFields> & OrderChangeMeta | 코디네이트 | `lib/order-overlay.ts` |
| <a id="orderfielddiff"></a>OrderFieldDiff | field, label, from, to, key? | 코디네이트 | `lib/order-edit.ts` |
| <a id="orderresult"></a>OrderResult | handovers | 코디네이트 | `lib/order-result.ts` |
| <a id="orderresulthandover"></a>OrderResultHandover | at, author, text | 코디네이트 | `lib/order-result.ts` |
| <a id="orderresultinput"></a>OrderResultInput | actualStart, actualEnd, payKind?, delayFlag, delayMinutes, dualCareMinutes, transportYen, advanceYen, taxi?, childCareRanges? | 코디네이트 | `lib/order-result.ts` |
| <a id="visitorrow"></a>VisitorRow | name, nameKana, ageDisplay, gender, pickup, condition | 코디네이트 | `lib/visitor-child.ts` |
| <a id="approachentry"></a>ApproachEntry | coordinatorMessage?, status, at, reasons?, origin?, rank?, closedReason?, instantAccept?, autoRelease? | — | `lib/order-approach.ts` |
| <a id="approachresult"></a>ApproachResult | state, approached, skipped | — | `lib/order-approach.ts` |
| <a id="areaaggregate"></a>AreaAggregate | area, requests, matched, rate | — | `lib/matching-area-stats.ts` |
| <a id="assignmentpatch"></a>AssignmentPatch | status?, assignedNannyUid?, assignedNannyName?, secondAssignedNannyUid?, secondAssignedNannyName? | — | `lib/order-staffing.ts` |
| <a id="autoactivityinput"></a>AutoActivityInput | today, confirmedResults, generatedInvoiceLines, importedPayments, autoClearedPayments, issuedReceipts, memberStatusChanges, paymentMethodUpdates, journalExported, nextDunningRule? | — | `lib/auto-activity.ts` |
| <a id="automatchinginput"></a>AutoMatchingInput | status, serviceCategory, contractServiceId?, priceBookId?, autoMatchingNG?, autoStoppedFrom? | — | `lib/auto-matching-toggle.ts` |
| <a id="automatchingpatch"></a>AutoMatchingPatch | status, autoStoppedFrom? | — | `lib/auto-matching-toggle.ts` |
| <a id="automatchingstate"></a>AutoMatchingState | finished, stopped, stopSource, stopReason, canStop, canResume | — | `lib/auto-matching-toggle.ts` |
| <a id="billingbaseparams"></a>BillingBaseParams | branchName, serviceCategory, orderCategory, corpContractNo?, startTime, endTime, nannyCount, attributes?, priceBookId?, priceBooks?, priceOverrides?, pricedBy? | — | `lib/order-billing.ts` |
| <a id="billingbaseresult"></a>BillingBaseResult | rate, scheduledMinutes, billableMinutes, roundedMinutes, baseYen | — | `lib/order-billing.ts` |
| <a id="billingprogress"></a>BillingProgress | confirmed, j05Label, obicLabel | — | `lib/order-invoice.ts` |
| <a id="billingsplit"></a>BillingSplit | corpYen, personalYen | — | `lib/order-billing.ts` |
| <a id="boardoverride"></a>BoardOverride | state, reason, at, by | — | `lib/order-overlay.ts` |
| <a id="boardoverridecontrols"></a>BoardOverrideControls | canOn, canOff, blockedBySetting | — | `lib/order-board-override.ts` |
| <a id="calendarevent"></a>CalendarEvent | key, cycle, label, owner, date, endDate?, derivedFrom, adjustedFrom?, path?, source | — | `lib/biz-calendar.ts` |
| <a id="candidatefunnel"></a>CandidateFunnel | total, excludedByOrder, excludedByFilter, shown | — | `lib/candidate-explain.ts` |
| <a id="carereportpage"></a>CareReportPage | id, name, text, ocrOriginal?, ocrModel? | — | `lib/care-report.ts` |
| <a id="categorysuggestion"></a>CategorySuggestion | category, reason | — | `lib/order-new-rules.ts` |
| <a id="cdnordersharedinput"></a>CdnOrderSharedInput | orderCategory, isRegular?, orderTypeCode?, nannyCount, receivedMethod, receivedBy, lineworksTalkId?, contactMethod?, contactTo?, travelFeeBilling?, travelException?, careLocation … (+24) | — | `lib/cdn-order-bridge.ts` |
| <a id="childrowdiff"></a>ChildRowDiff | key, label, from, to | — | `lib/order-child-rows.ts` |
| <a id="commenthistoryentry"></a>CommentHistoryEntry | at, by, text | — | `lib/order-comment-history.ts` |
| <a id="confirmedcouponinput"></a>ConfirmedCouponInput | odrno, code, state, confirmed?, provisional?, receivableBacked? | — | `lib/order-invoice.ts` |
| <a id="confirmresult"></a>ConfirmResult | state, changed, reason?, closed, complete | — | `lib/order-approach.ts` |
| <a id="corpbilling"></a>CorpBilling | percent, name, copno, yen? | — | `lib/order-invoice.ts` |
| <a id="corporateremindergroup"></a>CorporateReminderGroup | corpContractNo, corpName, members | — | `lib/result-reminder.ts` |
| <a id="coupondeduction"></a>CouponDeduction | pipelineKey, code, couponTypeName, count, faceValueYen, yen | — | `lib/order-invoice.ts` |
| <a id="coupondeductioninput"></a>CouponDeductionInput | rows, memberShareYen | — | `lib/order-invoice.ts` |
| <a id="couponevidence"></a>CouponEvidence | photoId, capturedAt | — | `lib/result-operations.ts` |
| <a id="crossmidnightsplit"></a>CrossMidnightSplit | day1, day2, durationMinutes | — | `lib/order-new-rules.ts` |
| <a id="dashinstopsource"></a>DashinStopSource | staffCode?, dashinStop?, dashinStopReason? | — | `lib/dashin-stop.ts` |
| <a id="dashinstopstate"></a>DashinStopState | dashinStop, dashinStopReason | — | `lib/dashin-stop.ts` |
| <a id="declineresult"></a>DeclineResult | state, changed | — | `lib/order-release.ts` |
| <a id="excludedcandidate"></a>ExcludedCandidate | staffCode, name, reason | — | `lib/candidate-explain.ts` |
| <a id="headerbillingresult"></a>HeaderBillingResult | finalTotalYen, finalTaxYen | — | `lib/order-billing.ts` |
| <a id="hoverrow"></a>HoverRow | key, label, value, tone? | — | `lib/order-hover-summary.ts` |
| <a id="hoversummary"></a>HoverSummary | title, odrno, rows | — | `lib/order-hover-summary.ts` |
| <a id="invoicemonthorder"></a>InvoiceMonthOrder | = Pick<CooSysOrder, 'orderDate' \| 'mbrno' \| 'serviceCategory' \| 'contractServiceId'> & Partial<Pick<CooSysOrder, 'odrno' \| 'result' \| 'priceBookId' \| 'facilityId'>> | — | `lib/order-list-filter.ts` |
| <a id="invoicetotals"></a>InvoiceTotals | taxableExclYen, taxYen, nontaxYen, totalYen, beforeCouponYen, couponYen? | — | `lib/order-invoice.ts` |
| <a id="irregularcomment"></a>IrregularComment | at, by, text | — | `lib/irregular-case.ts` |
| <a id="joinstatuswarning"></a>JoinStatusWarning | level, message | — | `lib/order-new-rules.ts` |
| <a id="keepsearching"></a>KeepSearching | at, by | — | `lib/order-overlay.ts` |
| <a id="memberrequestactionview"></a>MemberRequestActionView | title, items | — | `lib/order-member-request.ts` |
| <a id="memochild"></a>MemoChild | usrno, name, nameKana | — | `lib/order-memo-interpret.ts` |
| <a id="memointerpretation"></a>MemoInterpretation | proposals, nannyPreferences, leftovers | — | `lib/order-memo-interpret.ts` |
| <a id="monthlycalendar"></a>MonthlyCalendar | todayKey, events, today, upcoming | — | `lib/biz-calendar.ts` |
| <a id="nannyremindergroup"></a>NannyReminderGroup | nannyName, orders, maxDaysLate | — | `lib/result-reminder.ts` |
| <a id="nannyreportfielddiff"></a>NannyReportFieldDiff | field, label, from, to | — | `lib/order-result.ts` |
| <a id="nextaction"></a>NextAction | tab, label, description?, tone | — | `lib/order-next-action.ts` |
| <a id="nominationrowinfo"></a>NominationRowInfo | visitCount, lastVisitDate | — | `lib/nomination.ts` |
| <a id="orderchangemeta"></a>OrderChangeMeta | changeCause?, changeNotify?, changeComment?, changedAt?, changed?, changeOrigin? | — | `lib/order-change-cause.ts` |
| <a id="orderdetaildata"></a>OrderDetailData | order, client | — | `hooks/data/useOrderDetail.ts` |
| <a id="orderdetailpathoptions"></a>OrderDetailPathOptions | tab? | — | `lib/order-links.ts` |
| <a id="orderdraftsummary"></a>OrderDraftSummary | title, when, progress | — | `lib/order-draft.ts` |
| <a id="orderduplicationdraft"></a>OrderDuplicationDraft | childUsrnos, careLocation, pickupType, pickupStart, pickupVia, pickupEnd, customerRequest | — | `lib/order-duplicate.ts` |
| <a id="ordernewnextactionstate"></a>OrderNewNextActionState | mbrno, orderDate, startTime, endTime, dateTimeRangeError, selectedChildCount, invalidVisitorCount, memberTypeCode, perRowMemberTypesResolved, careContentCount, matchingMode | — | `lib/order-new-next-action.ts` |
| <a id="orderresultamounts"></a>OrderResultAmounts | baseMinutes, actualMinutes, extensionRawMinutes, extensionMinutes, earlyEndMinutes, baseYen, extensionYen, dualCareYen, transportYen, advanceYen, taxiYen, totalYen | — | `lib/order-result.ts` |
| <a id="orderresulterrors"></a>OrderResultErrors | actualStart?, actualEnd?, timeRange?, future?, dualCareMinutes?, delayMinutes? | — | `lib/order-result.ts` |
| <a id="orderresulttaxi"></a>OrderResultTaxi | payer, yen | — | `lib/order-result.ts` |
| <a id="orderresultvalidationcontext"></a>OrderResultValidationContext | orderDate, scheduledStart, scheduledEnd, now, childCount | — | `lib/order-result.ts` |
| <a id="orderresultwarnings"></a>OrderResultWarnings | dualCareMinutes? | — | `lib/order-result.ts` |
| <a id="orderstaffing"></a>OrderStaffing | required, decided, complete, partial | — | `lib/order-staffing.ts` |
| <a id="orderstatusboard"></a>OrderStatusBoard | approachedCount, confirmedCode, confirmedViaInstantAccept, boardSetting, boardState, boardPermanentlyExcluded, isUrgentBroadcastTarget, boardOverride, staffingProgress | — | `lib/order-status-board.ts` |
| <a id="payercard"></a>PayerCard | payer, name?, yen | — | `lib/order-payers.ts` |
| <a id="proxydeclineinput"></a>ProxyDeclineInput | staffCode, reason, transferOdrno?, at | — | `lib/order-release.ts` |
| <a id="reasonconstraint"></a>ReasonConstraint | key, label | — | `lib/match-reasons.ts` |
| <a id="reasonschedulefit"></a>ReasonScheduleFit | before, after | — | `lib/match-reasons.ts` |
| <a id="receiversource"></a>ReceiverSource | receivedMethod, receivedBy?, isRegular?, clientName? | — | `lib/order-list-filter.ts` |
| <a id="registeredorderlike"></a>RegisteredOrderLike | mbrno, orderDate, startTime, endTime, status, cdnComment? | — | `lib/regular-order-pattern.ts` |
| <a id="regularorderhandoff"></a>RegularOrderHandoff | mbrno, clientName, orderDate, startTime, endTime, childUsrnos, memberTypeCode, careLocation, careContents | — | `lib/regular-order-handoff.ts` |
| <a id="releaseinput"></a>ReleaseInput | staffCode?, reason, notify, at | — | `lib/order-release.ts` |
| <a id="releasepatch"></a>ReleasePatch | assignedNannyUid, assignedNannyName, secondAssignedNannyUid?, secondAssignedNannyName? | — | `lib/order-staffing.ts` |
| <a id="releaseresult"></a>ReleaseResult | state, nextStatus | — | `lib/order-release.ts` |
| <a id="requestformfielderrors"></a>RequestFormFieldErrors | date?, timeStart?, timeEnd?, timeRange?, otherLocation?, careContent?, child?, homeTownAddress?, pickupStart?, pickupEnd? | — | `lib/request-classic-validation.ts` |
| <a id="requestforminput"></a>RequestFormInput | date, timeStart, timeEnd, careLocation, otherLocation, careContentCount, selectedChildCount, hasHomeTownAddress, pickupRoute? | — | `lib/request-classic-validation.ts` |
| <a id="requestformsectionstatus"></a>RequestFormSectionStatus | key, label, complete | — | `lib/request-classic-validation.ts` |
| <a id="resultliststatusinput"></a>ResultListStatusInput | status, orderDate, hasNannyReport, hqResultSaved? | — | `lib/result-list-status.ts` |
| <a id="resultlistsummary"></a>ResultListSummary | awaiting, reported, done | — | `lib/result-list-status.ts` |
| <a id="resultreturn"></a>ResultReturn | reason, operator, at, closedAt?, original, previousConfirmed? | — | `store/result-return-store.ts` |
| <a id="riskyapproachtarget"></a>RiskyApproachTarget | staffCode, name, label, severity | — | `lib/candidate-explain.ts` |
| <a id="scorecomponents"></a>ScoreComponents | skill, area, rating, repeat, balance | — | `lib/matching-weights.ts` |
| <a id="scorepart"></a>ScorePart | label, value, detail? | — | `lib/candidate-explain.ts` |
| <a id="sectionerrorinput"></a>SectionErrorInput | fieldErrorSections, scheduleErrorCount, rowErrorCount | — | `lib/order-new-sections.ts` |
| <a id="sickngapproachtarget"></a>SickNgApproachTarget | staffCode, name | — | `lib/candidate-explain.ts` |
| <a id="skippedcoupon"></a>SkippedCoupon | pipelineKey, code, reasonKind, reason, yen? | — | `lib/order-invoice.ts` |
| <a id="staffresult"></a>StaffResult | uid, result | — | `lib/order-staffing.ts` |
| <a id="togglenominationresult"></a>ToggleNominationResult | codes, rejected | — | `lib/nomination.ts` |
| <a id="unreportedorder"></a>UnreportedOrder | odrno, orderDate, mbrno, clientName, nannyName, daysLate | — | `lib/result-reminder.ts` |
| <a id="upcomingevent"></a>UpcomingEvent | daysLeft | — | `lib/biz-calendar.ts` |
| <a id="urgentcandidate"></a>UrgentCandidate | staffCode, at | — | `lib/order-overlay.ts` |
| <a id="urgentposting"></a>UrgentPosting | at, by | — | `lib/order-overlay.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="approachorigin"></a>ApproachOrigin | `nomination` / `ai` / `manual` / `auto` | `lib/order-approach.ts` |
| <a id="approachstatus"></a>ApproachStatus | `approached` / `released` / `declined` / `confirmed` / `closed` | `lib/order-approach.ts` |
| <a id="areaperiodpreset"></a>AreaPeriodPreset | `this-week` / `last-week` / `this-month` / `last-month` | `lib/matching-area-stats.ts` |
| <a id="assignstatuslabel"></a>AssignStatusLabel | `確定` / `打診中` / `拒否` / `解除` / `クローズ` | `lib/assign-status.ts` |
| <a id="autoactivitystate"></a>AutoActivityState | `done` / `scheduled` | `lib/auto-activity.ts` |
| <a id="automatchingstopsource"></a>AutoMatchingStopSource | `client` / `product` / `manual` | `lib/auto-matching-toggle.ts` |
| <a id="boardsettingoption"></a>BoardSettingOption | `通常` / `不可` / `即掲示` | `lib/order-new-rules.ts` |
| <a id="businesscategory"></a>BusinessCategory | `チャイケア` / `ベビーシッター` / `教育プログラム` / `イベント` / `チャーター` | `types/admin.ts` |
| <a id="calendarderivation"></a>CalendarDerivation | `closeDay` / `lockDay` / `invoiceIssueOffset` / `paymentDueOffset` / `payoutOffset` / `fixed` | `lib/biz-calendar.ts` |
| <a id="calendarowner"></a>CalendarOwner | `業務管理` / `経理` / `ナニー・CDN` / `業務管理→経理` / `経理→業務管理` | `lib/biz-calendar.ts` |
| <a id="cancelchargecategory"></a>CancelChargeCategory | `normal` / `day-before` / `same-day` | `lib/order-cancel.ts` |
| <a id="cancelnotify"></a>CancelNotify | `normal` / `forced` | `lib/order-cancel.ts` |
| <a id="cancelreason"></a>CancelReason | `会員都合` / `ポピンズ都合` / `CDN都合` | `lib/order-cancel.ts` |
| <a id="carecontenttype"></a>CareContentType | `室内遊び` / `外遊び` / `送迎` / `お勉強（促し、見守り）` / `ミルク` / `離乳食（温め、介助）` / `お食事（温め、介助）` / `お昼寝` / `おむつ` / `トイレトレーニング` / `トイレ（小）` / `トイレ（大）` | `types/admin.ts` |
| <a id="changecause"></a>ChangeCause | `会員都合` / `スタッフ都合` / `CDN都合` | `lib/order-change-cause.ts` |
| <a id="changenotify"></a>ChangeNotify | `normal` / `forced` | `lib/order-change-cause.ts` |
| <a id="childcondition"></a>ChildCondition | `通常` / `病児` / `感染症` | `lib/visitor-child.ts` |
| <a id="commentfilter"></a>CommentFilter | `all` / `has` / `mine` / `none` | `lib/order-comment-history.ts` |
| <a id="compatibility"></a>Compatibility | `good` / `normal` / `few` / `bad` / `forbidden` | `lib/mock-data-coosys.ts` |
| <a id="defaultconditionsaction"></a>DefaultConditionsAction | `none` / `apply` / `pin` | `lib/order-list-default-conditions.ts` |
| <a id="employeetype"></a>EmployeeType | `0` / `1` / `2` / `3` / `4` / `5` / `6` / `7` / `8` / `9` | `lib/mock-data-coosys.ts` |
| <a id="hovertone"></a>HoverTone | `warn` / `em` / `muted` | `lib/order-hover-summary.ts` |
| <a id="initialmatchingreason"></a>InitialMatchingReason | `autoNG` / `premium` | `lib/order-new-rules.ts` |
| <a id="invoicelinekind"></a>InvoiceLineKind | `base` / `extension` / `dual-care` / `visitor` / `option` / `transport` / `advance` / `adjustment` / `facility-fee` / `coupon` | `lib/order-invoice.ts` |
| <a id="irregularcategory"></a>IrregularCategory | `billing` / `scope` / `contract` / `data` / `other` | `lib/irregular-case.ts` |
| <a id="irregularstatus"></a>IrregularStatus | `open` / `in_progress` / `resolved` | `lib/irregular-case.ts` |
| <a id="joinstatus"></a>JoinStatus | `未入会` / `入会済` / `保留` / `休会中` / `退会済` | `types/admin.ts` |
| <a id="joinstatuscode"></a>JoinStatusCode | `11` / `12` / `21` / `22` / `31` / `41` / `51` / `61` / `91` / `92` | `lib/order-new-rules.ts` |
| <a id="legacypricecode"></a>LegacyPriceCode | `01` / `02` / `03` / `04` / `05` / `06` / `07` / `08` / `09` | `types/admin.ts` |
| <a id="logactor"></a>LogActor | `system` / `nanny` / `cdn` / `customer` | `lib/order-log.ts` |
| <a id="logcategory"></a>LogCategory | `approach` / `contact` / `change` / `other` | `lib/order-log.ts` |
| <a id="matchingmode"></a>MatchingMode | `auto` / `manual` | `lib/order-new-rules.ts` |
| <a id="matchingstatus"></a>MatchingStatus | `matched` / `manual` / `unmatched` / `cancelled` | `types/admin.ts` |
| <a id="matchreasonaudience"></a>MatchReasonAudience | `coordinator` / `nanny` / `member` | `lib/match-reasons.ts` |
| <a id="matchreasonkind"></a>MatchReasonKind | `score` / `constraint` / `schedule` / `nomination` / `preference` | `lib/match-reasons.ts` |
| <a id="memberattachmentstatus"></a>MemberAttachmentStatus | `checking` / `shared` | `lib/order-attachments.ts` |
| <a id="mismatchsignalkey"></a>MismatchSignalKey | `declines` / `no-candidates` / `all-blocked` / `unmet-all` | `lib/mismatch-signals.ts` |
| <a id="nannyexperience"></a>NannyExperience | `子育て 男` / `子育て 女` / `孫育て 男` / `孫育て 女` / `双子` / `イベント託児` / `イベントリーダー` / `ホテル英語` / `海外生活` | `types/admin.ts` |
| <a id="nannyqualification"></a>NannyQualification | `保育士` / `特区保育士（神奈川県）` / `特区保育士（千葉県成田市）` / `特区保育士（大阪府）` / `幼稚園教諭` / `小学校教諭` / `看護師` / `英語検定準1級以上` / `食育アドバイザー` / `チャイルドマインダー` | `types/admin.ts` |
| <a id="nannyrank"></a>NannyRank | `-1` / `0` / `1` / `2` / `3` / `4` / `5` | `lib/mock-data-coosys.ts` |
| <a id="nannystatus"></a>NannyStatus | `active` / `standby` / `leave` | `types/admin.ts` |
| <a id="nannytechnicalskill"></a>NannyTechnicalSkill | `新生児（生後2ヵ月未満）` / `0歳児` / `1-2歳児` / `3-5歳児` / `小学生` / `沐浴` / `障害児` / `体操指導 ダンス` / `体操指導 子ども体操` / `英語教育` / `ピアノ指導` / `アレルギー対応` / `料理` / `夜間対応` | `types/admin.ts` |
| <a id="nannyworkstyle"></a>NannyWorkStyle | `レギュラー` / `スポット` / `夜間対応` / `早朝対応` / `宿泊対応` | `types/admin.ts` |
| <a id="operationalorderkind"></a>OperationalOrderKind | `night-standby` / `provisional` / `training` / `ojt` | `lib/mock-data-coosys.ts` |
| <a id="orderattachmentkind"></a>OrderAttachmentKind | `image` / `link` / `file` | `lib/order-attachments.ts` |
| <a id="orderattachmentsource"></a>OrderAttachmentSource | `cdn` / `member` | `lib/order-attachments.ts` |
| <a id="orderattachmentvisibility"></a>OrderAttachmentVisibility | `pending` / `nanny` | `lib/order-attachments.ts` |
| <a id="orderchargekey"></a>OrderChargeKey | `day-before` / `same-day` / `night` | `lib/order-charge.ts` |
| <a id="orderdetailtab"></a>OrderDetailTab | `overview` / `children` / `assign` / `matching` / `result` / `billing` / `log` | `lib/order-next-action.ts` |
| <a id="orderdraftorigin"></a>OrderDraftOrigin | `manual` / `irregular` / `lineworks` | `lib/order-draft.ts` |
| <a id="ordernewnextlabel"></a>OrderNewNextLabel | `会員を選ぶ` / `日時を決める` / `お子様を選ぶ` / `同伴ビジターの氏名を入れる` / `サービスを選ぶ` / `お世話内容を選ぶ` / `マッチング方式を選ぶ` / `登録できます` | `lib/order-new-next-action.ts` |
| <a id="ordernewsectionkey"></a>OrderNewSectionKey | `basic` / `match` | `lib/order-new-sections.ts` |
| <a id="orderstatus"></a>OrderStatus | `10` / `11` / `12` / `20` / `21` / `22` / `30` / `31` / `40` / `41` / `42` / `50` / `51` / `52` / `53` / `54` / `55` / `56` / `57` / `58` / `60` / `99` | `lib/mock-data-coosys.ts` |
| <a id="orderstatusgroup"></a>OrderStatusGroup | `matching_pending` / `assign_decided` / `cancel_flow` / `change_flow` / `done` / `deleted` | `lib/order-status.ts` |
| <a id="ordertab"></a>OrderTab | `required` / `urgent` / `3days_ago` / `nominate_ng` / `system_processing` / `held` / `mine` / `sick` / `confirmed` / `resultReview` / `all` | `lib/mock-data-coosys.ts` |
| <a id="paykind"></a>PayKind | `paid` / `training-unpaid` / `shadowing-unpaid` | `lib/order-result.ts` |
| <a id="poppinsservicetype"></a>PoppinsServiceType | `nanny_service` / `babysitter` / `education_program` / `temporary_care` / `event_care` | `types/admin.ts` |
| <a id="proxydeclinereason"></a>ProxyDeclineReason | `self-contact` / `transfer` / `no-response` / `other` | `lib/order-release.ts` |
| <a id="publishchannel"></a>PublishChannel | `website` / `instagram` / `brochure` / `pr` | `lib/mock-data-admin.ts` |
| <a id="receivedmethod"></a>ReceivedMethod | `WEB` / `電話` / `アプリ` / `LINE` / `メール` / `MyPage` | `lib/mock-data-coosys.ts` |
| <a id="regularfallbackaction"></a>RegularFallbackAction | `next-nominee` / `return-to-client` / `new-ok` | `lib/regular-order-pattern.ts` |
| <a id="regularorderregistration"></a>RegularOrderRegistration | `none` / `same-time` / `other-time` | `lib/regular-order-pattern.ts` |
| <a id="regularorderstatus"></a>RegularOrderStatus | `active` / `expiring` / `paused` / `ended` | `lib/mock-data-regular-orders.ts` |
| <a id="releasereason"></a>ReleaseReason | `client` / `nanny` / `cdn` | `lib/order-release.ts` |
| <a id="requirednannycount"></a>RequiredNannyCount | `1` / `2` | `lib/order-approach.ts` |
| <a id="resultliststatus"></a>ResultListStatus | `scheduled` / `awaiting` / `reported` / `done` / `cancelled` | `lib/result-list-status.ts` |
| <a id="returncontactstatus"></a>ReturnContactStatus | `uncontacted` / `contacted` / `not-needed` | `lib/order-return-contact.ts` |
| <a id="skippedcouponreasonkind"></a>SkippedCouponReasonKind | `unconfirmed` / `provisional` / `no-result` / `unknown-face-value` / `no-receivable` / `exceeds-member-share` | `lib/order-invoice.ts` |
| <a id="taxipayer"></a>TaxiPayer | `client` / `poppins` | `lib/order-result.ts` |
| <a id="testimonialregion"></a>TestimonialRegion | `首都圏` / `関西` / `東海` | `types/admin.ts` |
| <a id="testimonialstatus"></a>TestimonialStatus | `pending` / `approved` / `rejected` / `not_requested` | `types/admin.ts` |
| <a id="trainingenrollstatus"></a>TrainingEnrollStatus | `completed` / `in_progress` / `not_started` / `expired` | `types/admin.ts` |
| <a id="trainingtype"></a>TrainingType | `required` / `optional` | `types/admin.ts` |
| <a id="voicesentiment"></a>VoiceSentiment | `positive` / `neutral` / `improvement` | `lib/mock-data-admin.ts` |
| <a id="voicesource"></a>VoiceSource | `cti` / `survey` / `email` / `app` | `lib/mock-data-admin.ts` |
