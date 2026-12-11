# 코드 카탈로그 — 오더·의뢰·매칭 (オーダー/依頼/マッチング)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **115개** (열거형 75 · 상수 배열 13 · 인라인 27) · 라벨 있음 38 · DB CHECK 후보 있음 11

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [ApproachOrigin](#approachorigin) | 열거형 타입 | nomination, ai, manual, auto |  | `assignments.offer_channel` |
| [ApproachStatus](#approachstatus) | 열거형 타입 | approached, released, declined, confirmed, closed | ○ | `assignment_status_history.from_status` |
| [AreaPeriodPreset](#areaperiodpreset) | 열거형 타입 | this-week, last-week, this-month, last-month |  | — |
| [AssignStatusLabel](#assignstatuslabel) | 열거형 타입 | 確定, 打診中, 拒否, 解除, クローズ |  | — |
| [AutoActivityState](#autoactivitystate) | 열거형 타입 | done, scheduled |  | — |
| [AutoMatchingStopSource](#automatchingstopsource) | 열거형 타입 | client, product, manual |  | — |
| [BoardSettingOption](#boardsettingoption) | 열거형 타입 | 通常, 不可, 即掲示 |  | — |
| [BusinessCategory](#businesscategory) | 열거형 타입 | チャイケア, ベビーシッター, 教育プログラム, イベント, チャーター |  | — |
| [CalendarDerivation](#calendarderivation) | 열거형 타입 | closeDay, lockDay, invoiceIssueOffset, paymentDueOffset, payoutOffset, fixed | ○ | — |
| [CalendarOwner](#calendarowner) | 열거형 타입 | 業務管理, 経理, ナニー・CDN, 業務管理→経理, 経理→業務管理 |  | — |
| [CancelChargeCategory](#cancelchargecategory) | 열거형 타입 | normal, day-before, same-day | ○ | — |
| [CancelNotify](#cancelnotify) | 열거형 타입 | normal, forced | ○ | `orders.board_setting` |
| [CancelReason](#cancelreason) | 열거형 타입 | 会員都合, ポピンズ都合, CDN都合 |  | — |
| [CareContentType](#carecontenttype) | 열거형 타입 | 室内遊び, 外遊び, 送迎, お勉強（促し、見守り）, ミルク, 離乳食（温め、介助） … (12) |  | — |
| [ChangeCause](#changecause) | 열거형 타입 | 会員都合, スタッフ都合, CDN都合 | ○ | — |
| [ChangeNotify](#changenotify) | 열거형 타입 | normal, forced | ○ | `orders.board_setting` |
| [ChildCondition](#childcondition) | 열거형 타입 | 通常, 病児, 感染症 |  | — |
| [CommentFilter](#commentfilter) | 열거형 타입 | all, has, mine, none | ○ | — |
| [Compatibility](#compatibility) | 열거형 타입 | good, normal, few, bad, forbidden | ○ | `member_worker_compatibility.compatibility_grade` |
| [DefaultConditionsAction](#defaultconditionsaction) | 열거형 타입 | none, apply, pin |  | — |
| [EmployeeType](#employeetype) | 열거형 타입 | 0, 1, 2, 3, 4, 5 … (10) | ○ | — |
| [HoverTone](#hovertone) | 열거형 타입 | warn, em, muted |  | — |
| [InitialMatchingReason](#initialmatchingreason) | 열거형 타입 | autoNG, premium |  | — |
| [InvoiceLineKind](#invoicelinekind) | 열거형 타입 | base, extension, dual-care, visitor, option, transport … (10) | ○ | — |
| [IrregularCategory](#irregularcategory) | 열거형 타입 | billing, scope, contract, data, other | ○ | — |
| [IrregularStatus](#irregularstatus) | 열거형 타입 | open, in_progress, resolved | ○ | `irregular_cases.status` |
| [JoinStatus](#joinstatus) | 열거형 타입 | 未入会, 入会済, 保留, 休会中, 退会済 | ○ | — |
| [JoinStatusCode](#joinstatuscode) | 열거형 타입 | 11, 12, 21, 22, 31, 41 … (10) | ○ | — |
| [LegacyPriceCode](#legacypricecode) | 열거형 타입 | 01, 02, 03, 04, 05, 06 … (9) |  | — |
| [LogActor](#logactor) | 열거형 타입 | system, nanny, cdn, customer | ○ | — |
| [LogCategory](#logcategory) | 열거형 타입 | approach, contact, change, other | ○ | — |
| [MatchingMode](#matchingmode) | 열거형 타입 | auto, manual |  | `payment_applications.method` |
| [MatchingStatus](#matchingstatus) | 열거형 타입 | matched, manual, unmatched, cancelled |  | — |
| [MatchReasonAudience](#matchreasonaudience) | 열거형 타입 | coordinator, nanny, member |  | — |
| [MatchReasonKind](#matchreasonkind) | 열거형 타입 | score, constraint, schedule, nomination, preference |  | — |
| [MemberAttachmentStatus](#memberattachmentstatus) | 열거형 타입 | checking, shared | ○ | — |
| [MismatchSignalKey](#mismatchsignalkey) | 열거형 타입 | declines, no-candidates, all-blocked, unmet-all |  | — |
| [NannyExperience](#nannyexperience) | 열거형 타입 | 子育て 男, 子育て 女, 孫育て 男, 孫育て 女, 双子, イベント託児 … (9) |  | — |
| [NannyQualification](#nannyqualification) | 열거형 타입 | 保育士, 特区保育士（神奈川県）, 特区保育士（千葉県成田市）, 特区保育士（大阪府）, 幼稚園教諭, 小学校教諭 … (10) |  | — |
| [NannyRank](#nannyrank) | 열거형 타입 | -1, 0, 1, 2, 3, 4 … (7) | ○ | — |
| [NannyStatus](#nannystatus) | 열거형 타입 | active, standby, leave | ○ | — |
| [NannyTechnicalSkill](#nannytechnicalskill) | 열거형 타입 | 新生児（生後2ヵ月未満）, 0歳児, 1-2歳児, 3-5歳児, 小学生, 沐浴 … (14) |  | — |
| [NannyWorkStyle](#nannyworkstyle) | 열거형 타입 | レギュラー, スポット, 夜間対応, 早朝対応, 宿泊対応 |  | — |
| [OperationalOrderKind](#operationalorderkind) | 열거형 타입 | night-standby, provisional, training, ojt | ○ | — |
| [OrderAttachmentKind](#orderattachmentkind) | 열거형 타입 | image, link, file |  | — |
| [OrderAttachmentSource](#orderattachmentsource) | 열거형 타입 | cdn, member |  | — |
| [OrderAttachmentVisibility](#orderattachmentvisibility) | 열거형 타입 | pending, nanny |  | — |
| [OrderChargeKey](#orderchargekey) | 열거형 타입 | day-before, same-day, night |  | — |
| [OrderDetailTab](#orderdetailtab) | 열거형 타입 | overview, children, assign, matching, result, billing … (7) |  | — |
| [OrderDraftOrigin](#orderdraftorigin) | 열거형 타입 | manual, irregular, lineworks | ○ | — |
| [OrderNewNextLabel](#ordernewnextlabel) | 열거형 타입 | 会員を選ぶ, 日時を決める, お子様を選ぶ, 同伴ビジターの氏名を入れる, サービスを選ぶ, お世話内容を選ぶ … (8) |  | — |
| [OrderNewSectionKey](#ordernewsectionkey) | 열거형 타입 | basic, match |  | — |
| [OrderStatus](#orderstatus) | 열거형 타입 | 10, 11, 12, 20, 21, 22 … (22) | ○ | — |
| [OrderStatusGroup](#orderstatusgroup) | 열거형 타입 | matching_pending, assign_decided, cancel_flow, change_flow, done, deleted |  | — |
| [OrderTab](#ordertab) | 열거형 타입 | required, urgent, 3days_ago, nominate_ng, system_processing, held … (11) | ○ | — |
| [PayKind](#paykind) | 열거형 타입 | paid, training-unpaid, shadowing-unpaid | ○ | — |
| [PoppinsServiceType](#poppinsservicetype) | 열거형 타입 | nanny_service, babysitter, education_program, temporary_care, event_care |  | — |
| [ProxyDeclineReason](#proxydeclinereason) | 열거형 타입 | self-contact, transfer, no-response, other | ○ | — |
| [PublishChannel](#publishchannel) | 열거형 타입 | website, instagram, brochure, pr | ○ | — |
| [ReceivedMethod](#receivedmethod) | 열거형 타입 | WEB, 電話, アプリ, LINE, メール, MyPage |  | — |
| [RegularFallbackAction](#regularfallbackaction) | 열거형 타입 | next-nominee, return-to-client, new-ok | ○ | — |
| [RegularOrderRegistration](#regularorderregistration) | 열거형 타입 | none, same-time, other-time |  | — |
| [RegularOrderStatus](#regularorderstatus) | 열거형 타입 | active, expiring, paused, ended | ○ | — |
| [ReleaseReason](#releasereason) | 열거형 타입 | client, nanny, cdn | ○ | — |
| [RequiredNannyCount](#requirednannycount) | 열거형 타입 | 1, 2 |  | — |
| [ResultListStatus](#resultliststatus) | 열거형 타입 | scheduled, awaiting, reported, done, cancelled | ○ | — |
| [ReturnContactStatus](#returncontactstatus) | 열거형 타입 | uncontacted, contacted, not-needed | ○ | — |
| [SkippedCouponReasonKind](#skippedcouponreasonkind) | 열거형 타입 | unconfirmed, provisional, no-result, unknown-face-value, no-receivable, exceeds-member-share | ○ | — |
| [TaxiPayer](#taxipayer) | 열거형 타입 | client, poppins | ○ | — |
| [TestimonialRegion](#testimonialregion) | 열거형 타입 | 首都圏, 関西, 東海 |  | — |
| [TestimonialStatus](#testimonialstatus) | 열거형 타입 | pending, approved, rejected, not_requested |  | `approval_requests.status` |
| [TrainingEnrollStatus](#trainingenrollstatus) | 열거형 타입 | completed, in_progress, not_started, expired | ○ | — |
| [TrainingType](#trainingtype) | 열거형 타입 | required, optional |  | — |
| [VoiceSentiment](#voicesentiment) | 열거형 타입 | positive, neutral, improvement | ○ | — |
| [VoiceSource](#voicesource) | 열거형 타입 | cti, survey, email, app | ○ | — |
| [ASSIGN_METHOD_OPTIONS](#assign-method-options) | 상수 배열 | 電話, メール |  | — |
| [ASSIGN_PROCESS_OPTIONS](#assign-process-options) | 상수 배열 | スタッフ打診, 確認, お戻し |  | — |
| [ASSIGN_RESULT_OPTIONS](#assign-result-options) | 상수 배열 | 連絡完了, 不通, 留守電 |  | — |
| [COUPON_TYPES](#coupon-types) | 상수 배열 | 【紙】ベビーシッター派遣事業割引券2200, 【電子】ベビーシッター派遣事業割引券2200, WELBOX, リロクラブ, 自治体助成券 |  | — |
| [MEMO_PICKUP_TYPES](#memo-pickup-types) | 상수 배열 | なし, 保育園, 幼稚園, 小学校, 習い事, 公園 … (7) |  | — |
| [OPERATION_CATEGORIES](#operation-categories) | 상수 배열 | 時間変更, 送迎変更, 体調・安全, 立替・持ち物, その他 |  | — |
| [ORDER_CATEGORIES](#order-categories) | 상수 배열 | 通常, プレミアム通常, 病児対応, 感染症, 英語対応, ダイレクト送迎コース … (7) |  | — |
| [ORDER_OPTION_TYPES](#order-option-types) | 상수 배열 | 新生児対応, 入浴介助, 沐浴, 食事作り, その他家事（買い物・掃除・洗濯）, 家庭教師 … (7) |  | — |
| [PREMIUM_ONLY_OPTIONS](#premium-only-options) | 상수 배열 | 食事作り, その他家事（買い物・掃除・洗濯）, 家庭教師, ピアノ指導 |  | — |
| [REQUIRED_TAB_STATUSES](#required-tab-statuses) | 상수 배열 | 10, 11, 12, 20 |  | — |
| [STAFFING_SETTLED_STATUSES](#staffing-settled-statuses) | 상수 배열 | 21, 30, 31, 50, 51, 52 … (11) |  | — |
| [TAX_KBN_OPTIONS](#tax-kbn-options) | 상수 배열 | 課税, 非課税, 不課税 |  | — |
| [TRANSPORT_MODES](#transport-modes) | 상수 배열 | 徒歩, ベビーカー, バス, 電車, タクシー, 自家用車 |  | — |
| [AdminClient.aiAgentStatus](#inline-adminclient-aiagentstatus) | 인라인(필드 직접 정의) | new, in_progress, profiled |  | — |
| [AdminClient.contractType](#inline-adminclient-contracttype) | 인라인(필드 직접 정의) | 月極, スポット, 年間 |  | — |
| [AdminNanny.employeeType](#inline-adminnanny-employeetype) | 인라인(필드 직접 정의) | 社員, パート, 登録 |  | — |
| [AdminNanny.newokKbn](#inline-adminnanny-newokkbn) | 인라인(필드 직접 정의) | 2, 3 |  | — |
| [BoardOverride.state](#inline-boardoverride-state) | 인라인(필드 직접 정의) | on, off |  | — |
| [CdnOrderSharedInput.travelFeeBilling](#inline-cdnordersharedinput-travelfeebilling) | 인라인(필드 직접 정의) | actual, fixed, none | ○ | — |
| [ChildContract.certification](#inline-childcontract-certification) | 인라인(필드 직접 정의) | standard, short |  | — |
| [ConfirmResult.reason](#inline-confirmresult-reason) | 인라인(필드 직접 정의) | not-approached, already-confirmed |  | — |
| [CooSysClient.affiliation](#inline-coosysclient-affiliation) | 인라인(필드 직접 정의) | individual, corporate |  | — |
| [CooSysNanny.gender](#inline-coosysnanny-gender) | 인라인(필드 직접 정의) | M, F |  | — |
| [CooSysOrder.careLocation](#inline-coosysorder-carelocation) | 인라인(필드 직접 정의) | 自宅, 実家, その他 |  | — |
| [CooSysOrder.travelException](#inline-coosysorder-travelexception) | 인라인(필드 직접 정의) | shinkansen, trip | ○ | — |
| [CouponReceipt.state](#inline-couponreceipt-state) | 인라인(필드 직접 정의) | received, missing, check |  | `coupon_receipts.receipt_status` |
| [CrossOrderApproach.status](#inline-crossorderapproach-status) | 인라인(필드 직접 정의) | approached, confirmed |  | — |
| [JoinStatusWarning.level](#inline-joinstatuswarning-level) | 인라인(필드 직접 정의) | stop, pending |  | — |
| [MatchingOrder.careLocation](#inline-matchingorder-carelocation) | 인라인(필드 직접 정의) | 自宅, その他 |  | — |
| [MemoProposal.confidence](#inline-memoproposal-confidence) | 인라인(필드 직접 정의) | high, medium |  | — |
| [MismatchSignal.severity](#inline-mismatchsignal-severity) | 인라인(필드 직접 정의) | warn, info |  | — |
| [NextAction.tone](#inline-nextaction-tone) | 인라인(필드 직접 정의) | attention, info |  | — |
| [OperationReport.contact](#inline-operationreport-contact) | 인라인(필드 직접 정의) | none, family, office, both |  | — |
| [OperationReport.mode](#inline-operationreport-mode) | 인라인(필드 직접 정의) | normal, changed |  | `work_record_hq_reports.report_mode` |
| [OrderChildRow.condition](#inline-orderchildrow-condition) | 인라인(필드 직접 정의) | 通常, 病児, 感染症 |  | — |
| [OrderDraftPayload.approachTiming](#inline-orderdraftpayload-approachtiming) | 인라인(필드 직접 정의) | 一斉, 順次 |  | — |
| [PublishedContent.status](#inline-publishedcontent-status) | 인라인(필드 직접 정의) | published, scheduled, draft |  | `document_versions.status` |
| [RequestFormSectionStatus.key](#inline-requestformsectionstatus-key) | 인라인(필드 직접 정의) | datetime, child, location, content |  | — |
| [ResultOperationsReview.status](#inline-resultoperationsreview-status) | 인라인(필드 직접 정의) | confirmed, contact |  | — |
| [RiskyApproachTarget.severity](#inline-riskyapproachtarget-severity) | 인라인(필드 직접 정의) | forbidden, few |  | — |

## 상세

<a id="approachorigin"></a>

### ApproachOrigin

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-approach.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyOffer](../data-catalog/02-nanny.md#nannyoffer).origin, [ApproachMeta](../data-catalog/03-order.md#approachmeta).origin, [ApproachEntry](../data-catalog/03-order.md#approachentry).origin |
| 차기 DB CHECK 후보 (추정) | `assignments.offer_channel` (打診方法 [仮置き]) — 일치 3/5, 유사도 0.5<br>`payment_applications.method` (充当方法) — 일치 2/2, 유사도 0.5 |

| 코드값 | DB(assignments.offer_channel) |
|---|---|
| `nomination` | — |
| `ai` | ○ |
| `manual` | ○ |
| `auto` | ○ |

DB에만 있는 값: `named`, `board`

<a id="approachstatus"></a>

### ApproachStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-approach.ts` |
| 값 수 | 5 |
| 사용 필드 | [ApproachEntry](../data-catalog/03-order.md#approachentry).status |
| 라벨 맵 | `STATUS_LABEL` @ `lib/assign-status.ts`<br>`APPROACH_LABEL` @ `pages/admin/order-detail/ArrangeTopCards.tsx` |
| 차기 DB CHECK 후보 (추정) | `assignment_status_history.from_status` (変更前状態) — 일치 4/7, 유사도 0.5<br>`assignment_status_history.to_status` (変更後状態) — 일치 4/7, 유사도 0.5<br>`assignments.status` (状態 [仮置き]) — 일치 4/7, 유사도 0.5 |

| 코드값 | 표시명 (STATUS_LABEL) | APPROACH_LABEL | DB(assignment_status_history.from_status) |
|---|---|---|---|
| `approached` | 打診中 | 打診中 | — |
| `released` | 解除 | 解除 | ○ |
| `declined` | 拒否 | 拒否 | ○ |
| `confirmed` | 確定 | 確定 | ○ |
| `closed` | クローズ | 締切 | ○ |

DB에만 있는 값: `offered`, `accepted`, `auto_released`

<a id="areaperiodpreset"></a>

### AreaPeriodPreset

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/matching-area-stats.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `this-week` |
| `last-week` |
| `this-month` |
| `last-month` |

<a id="assignstatuslabel"></a>

### AssignStatusLabel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/assign-status.ts` |
| 값 수 | 5 |
| 사용 필드 | [AssignStatusRow](../data-catalog/03-order.md#assignstatusrow).status |

| 코드값 |
|---|
| `確定` |
| `打診中` |
| `拒否` |
| `解除` |
| `クローズ` |

<a id="autoactivitystate"></a>

### AutoActivityState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/auto-activity.ts` |
| 값 수 | 2 |
| 사용 필드 | [AutoActivity](../data-catalog/03-order.md#autoactivity).state |

| 코드값 |
|---|
| `done` |
| `scheduled` |

<a id="automatchingstopsource"></a>

### AutoMatchingStopSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/auto-matching-toggle.ts` |
| 값 수 | 3 |
| 사용 필드 | [AutoMatchingState](../data-catalog/03-order.md#automatchingstate).stopSource |

| 코드값 |
|---|
| `client` |
| `product` |
| `manual` |

<a id="boardsettingoption"></a>

### BoardSettingOption

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderDraftPayload](../data-catalog/03-order.md#orderdraftpayload).boardSetting |

| 코드값 |
|---|
| `通常` |
| `不可` |
| `即掲示` |

<a id="businesscategory"></a>

### BusinessCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 5 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).businessCategory, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).businessCategory |

| 코드값 |
|---|
| `チャイケア` |
| `ベビーシッター` |
| `教育プログラム` |
| `イベント` |
| `チャーター` |

<a id="calendarderivation"></a>

### CalendarDerivation

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-calendar.ts` |
| 값 수 | 6 |
| 사용 필드 | [CalendarEvent](../data-catalog/03-order.md#calendarevent).derivedFrom |
| 라벨 맵 | `CALENDAR_DERIVATION_LABEL` @ `lib/biz-calendar.ts` |

| 코드값 | 표시명 (CALENDAR_DERIVATION_LABEL) |
|---|---|
| `closeDay` | 締め日から |
| `lockDay` | 期間ロック日から |
| `invoiceIssueOffset` | 請求書発行日から |
| `paymentDueOffset` | 支払期限から |
| `payoutOffset` | 振込日数から |
| `fixed` | 固定の日程 |

<a id="calendarowner"></a>

### CalendarOwner

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-calendar.ts` |
| 값 수 | 5 |
| 사용 필드 | [CalendarEvent](../data-catalog/03-order.md#calendarevent).owner |

| 코드값 |
|---|
| `業務管理` |
| `経理` |
| `ナニー・CDN` |
| `業務管理→経理` |
| `経理→業務管理` |

<a id="cancelchargecategory"></a>

### CancelChargeCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-cancel.ts` |
| 값 수 | 3 |
| 사용 필드 | [MemberCancelQuote](../data-catalog/01-member.md#membercancelquote).category, [CancelRecord](../data-catalog/03-order.md#cancelrecord).category |
| 라벨 맵 | `CANCEL_CHARGE_CATEGORY_LABEL` @ `lib/order-cancel.ts` |

| 코드값 | 표시명 (CANCEL_CHARGE_CATEGORY_LABEL) |
|---|---|
| `normal` | 通常キャンセル |
| `day-before` | 前日キャンセル |
| `same-day` | 当日キャンセル |

<a id="cancelnotify"></a>

### CancelNotify

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-cancel.ts` |
| 값 수 | 2 |
| 사용 필드 | [CancelRecord](../data-catalog/03-order.md#cancelrecord).notify |
| 라벨 맵 | `CANCEL_NOTIFY_LABEL` @ `lib/order-cancel.ts` |
| 차기 DB CHECK 후보 (추정) | `orders.board_setting` (掲示板掲示区分 [仮置き]) — 일치 2/3, 유사도 0.67 |

| 코드값 | 표시명 (CANCEL_NOTIFY_LABEL) | DB(orders.board_setting) |
|---|---|---|
| `normal` | 通常（ナニーへ通知・お客様へは送らない） | ○ |
| `forced` | 強制（通知なし） | ○ |

DB에만 있는 값: `not_allowed`

<a id="cancelreason"></a>

### CancelReason

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-cancel.ts` |
| 값 수 | 3 |
| 사용 필드 | [CancelRecord](../data-catalog/03-order.md#cancelrecord).reason |

| 코드값 |
|---|
| `会員都合` |
| `ポピンズ都合` |
| `CDN都合` |

<a id="carecontenttype"></a>

### CareContentType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 12 |
| 사용 필드 | [MatchingOrder](../data-catalog/03-order.md#matchingorder).careContents, [RebookDraft](../data-catalog/01-member.md#rebookdraft).careContents, [MemberRequestDraft](../data-catalog/01-member.md#memberrequestdraft).careContents |

| 코드값 |
|---|
| `室内遊び` |
| `外遊び` |
| `送迎` |
| `お勉強（促し、見守り）` |
| `ミルク` |
| `離乳食（温め、介助）` |
| `お食事（温め、介助）` |
| `お昼寝` |
| `おむつ` |
| `トイレトレーニング` |
| `トイレ（小）` |
| `トイレ（大）` |

<a id="changecause"></a>

### ChangeCause

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-change-cause.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderChangeMeta](../data-catalog/03-order.md#orderchangemeta).changeCause |
| 라벨 맵 | `CHANGE_CAUSE_DESCRIPTION` @ `lib/order-change-cause.ts` |

| 코드값 | 표시명 (CHANGE_CAUSE_DESCRIPTION) |
|---|---|
| `会員都合` | お客様都合での変更 |
| `スタッフ都合` | ナニー都合での変更 |
| `CDN都合` | CDN都合での変更 |

<a id="changenotify"></a>

### ChangeNotify

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-change-cause.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderChangeMeta](../data-catalog/03-order.md#orderchangemeta).changeNotify |
| 라벨 맵 | `CHANGE_NOTIFY_LABEL` @ `lib/order-change-cause.ts`<br>`CHANGE_NOTIFY_SHORT_LABEL` @ `lib/order-change-cause.ts` |
| 차기 DB CHECK 후보 (추정) | `orders.board_setting` (掲示板掲示区分 [仮置き]) — 일치 2/3, 유사도 0.67 |

| 코드값 | 표시명 (CHANGE_NOTIFY_LABEL) | CHANGE_NOTIFY_SHORT_LABEL | DB(orders.board_setting) |
|---|---|---|---|
| `normal` | 通常（お客様にもナニーにも通知メール） | 通常 | ○ |
| `forced` | 強制（通知メールなし） | 強制 | ○ |

DB에만 있는 값: `not_allowed`

<a id="childcondition"></a>

### ChildCondition

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/visitor-child.ts` |
| 값 수 | 3 |
| 사용 필드 | [VisitorRow](../data-catalog/03-order.md#visitorrow).condition |

| 코드값 |
|---|
| `通常` |
| `病児` |
| `感染症` |

<a id="commentfilter"></a>

### CommentFilter

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-comment-history.ts` |
| 값 수 | 4 |
| 라벨 맵 | `COMMENT_FILTER_LABEL` @ `lib/order-comment-history.ts` |

| 코드값 | 표시명 (COMMENT_FILTER_LABEL) |
|---|---|
| `all` | すべて |
| `has` | コメントあり |
| `mine` | 自分が最終更新 |
| `none` | 未記入 |

<a id="compatibility"></a>

### Compatibility

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 5 |
| 사용 필드 | [CooSysNannyCandidate](../data-catalog/03-order.md#coosysnannycandidate).compatibility, [DerivedCompatibility](../data-catalog/02-nanny.md#derivedcompatibility).compatibility |
| 라벨 맵 | `COMPATIBILITY_LABEL` @ `lib/mock-data-coosys.ts` |
| 차기 DB CHECK 후보 (추정) | `member_worker_compatibility.compatibility_grade` (相性段階区分) — 일치 4/4, 유사도 0.8 |

| 코드값 | 표시명 (COMPATIBILITY_LABEL) | DB(member_worker_compatibility.compatibility_grade) |
|---|---|---|
| `good` | 良い | ○ |
| `normal` | 普通 | ○ |
| `few` | アサイン少な目 | ○ |
| `bad` | 悪い | ○ |
| `forbidden` | アサイン禁止 | — |

<a id="defaultconditionsaction"></a>

### DefaultConditionsAction

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-list-default-conditions.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `none` |
| `apply` |
| `pin` |

<a id="employeetype"></a>

### EmployeeType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 10 |
| 사용 필드 | [CooSysNanny](../data-catalog/03-order.md#coosysnanny).employeeType, [PaySlipSource](../data-catalog/02-nanny.md#payslipsource).nanny, [PayoutSummaryRow](../data-catalog/05-billing.md#payoutsummaryrow).employeeType |
| 라벨 맵 | `EMPLOYEE_TYPE_LABEL` @ `lib/employment-pay.ts` |

| 코드값 | 표시명 (EMPLOYEE_TYPE_LABEL) |
|---|---|
| `0` | 不定 |
| `1` | 正社員 |
| `2` | 契約社員 |
| `3` | 業務委託 |
| `4` | アルバイト |
| `5` | 役員 |
| `6` | 顧問 |
| `7` | 契約社員（嘱託再雇用） |
| `8` | その他(派遣) |
| `9` | その他(ポピンズ) |

<a id="hovertone"></a>

### HoverTone

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-hover-summary.ts` |
| 값 수 | 3 |
| 사용 필드 | [HoverRow](../data-catalog/03-order.md#hoverrow).tone |

| 코드값 |
|---|
| `warn` |
| `em` |
| `muted` |

<a id="initialmatchingreason"></a>

### InitialMatchingReason

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `autoNG` |
| `premium` |

<a id="invoicelinekind"></a>

### InvoiceLineKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-invoice.ts` |
| 값 수 | 10 |
| 사용 필드 | [OriginalMapping](../data-catalog/05-billing.md#originalmapping).lineKind, [InvoiceLine](../data-catalog/03-order.md#invoiceline).lineKind |
| 라벨 맵 | `INVOICE_LINE_KIND_LABEL` @ `lib/order-invoice.ts` |

| 코드값 | 표시명 (INVOICE_LINE_KIND_LABEL) |
|---|---|
| `base` | 基本料金 |
| `extension` | 延長 |
| `dual-care` | 2人同時お世話 |
| `visitor` | 同伴ビジター料金 |
| `option` | オプション |
| `transport` | 交通費 |
| `advance` | 立替金 |
| `adjustment` | 調整 |
| `facility-fee` | 施設手数料 |
| `coupon` | クーポン |

<a id="irregularcategory"></a>

### IrregularCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/irregular-case.ts` |
| 값 수 | 5 |
| 사용 필드 | [IrregularCase](../data-catalog/03-order.md#irregularcase).category |
| 라벨 맵 | `IRREGULAR_CATEGORY_LABEL` @ `lib/irregular-case.ts` |

| 코드값 | 표시명 (IRREGULAR_CATEGORY_LABEL) |
|---|---|
| `billing` | 料金・請求の例外 |
| `scope` | 規定外の内容・時間・場所 |
| `contract` | 契約と依頼の不一致 |
| `data` | データ不備 |
| `other` | その他 |

<a id="irregularstatus"></a>

### IrregularStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/irregular-case.ts` |
| 값 수 | 3 |
| 사용 필드 | [IrregularCase](../data-catalog/03-order.md#irregularcase).status |
| 라벨 맵 | `IRREGULAR_STATUS_LABEL` @ `lib/irregular-case.ts` |
| 차기 DB CHECK 후보 (추정) | `irregular_cases.status` (状態) — 일치 3/3, 유사도 1<br>`feedback_cases.status` (状態) — 일치 3/5, 유사도 0.6 |

| 코드값 | 표시명 (IRREGULAR_STATUS_LABEL) | DB(irregular_cases.status) |
|---|---|---|
| `open` | 未対応 | ○ |
| `in_progress` | 対応中 | ○ |
| `resolved` | 解決済み | ○ |

<a id="joinstatus"></a>

### JoinStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 5 |
| 사용 필드 | [AdminClient](../data-catalog/03-order.md#adminclient).joinStatus |
| 라벨 맵 | `JOIN_LABEL_TO_MEMBERSHIP` @ `lib/client-filters.ts` |

| 코드값 | 표시명 (JOIN_LABEL_TO_MEMBERSHIP) |
|---|---|
| `未入会` | pending |
| `入会済` | active |
| `保留` | pending |
| `休会中` | suspended |
| `退会済` | withdrawn |

<a id="joinstatuscode"></a>

### JoinStatusCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 10 |
| 사용 필드 | [FunnelStage](../data-catalog/01-member.md#funnelstage).codes, [FunnelRow](../data-catalog/01-member.md#funnelrow).joinStatus, [CooSysClient](../data-catalog/03-order.md#coosysclient).joinStatus, [FunnelTransition](../data-catalog/01-member.md#funneltransition).joinStatus |
| 라벨 맵 | `STAGE_OF_CODE` @ `lib/member-funnel.ts`<br>`STOP_STATUS_MESSAGE` @ `lib/order-new-rules.ts` |

| 코드값 | 표시명 (STAGE_OF_CODE) | STOP_STATUS_MESSAGE |
|---|---|---|
| `11` | inquiry |  |
| `12` | inquiry |  |
| `21` | visited |  |
| `22` | corp-pending |  |
| `31` | idpass |  |
| `41` | registered |  |
| `51` | mypage |  |
| `61` | paid |  |
| `91` | suspended | 休会中の会員です。オーダー登録前にご確認ください。 |
| `92` | withdrawn | 退会済みの会員です。オーダー登録前にご確認ください。 |

<a id="legacypricecode"></a>

### LegacyPriceCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 9 |

| 코드값 |
|---|
| `01` |
| `02` |
| `03` |
| `04` |
| `05` |
| `06` |
| `07` |
| `08` |
| `09` |

<a id="logactor"></a>

### LogActor

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-log.ts` |
| 값 수 | 4 |
| 라벨 맵 | `ACTOR_LABEL` @ `lib/order-log.ts` |

| 코드값 | 표시명 (ACTOR_LABEL) |
|---|---|
| `system` | 自動 |
| `nanny` | ナニー本人 |
| `cdn` | CDN |
| `customer` | お客様 |

<a id="logcategory"></a>

### LogCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-log.ts` |
| 값 수 | 4 |
| 라벨 맵 | `CATEGORY_LABEL` @ `lib/order-log.ts` |

| 코드값 | 표시명 (CATEGORY_LABEL) |
|---|---|
| `approach` | 打診・アサイン |
| `contact` | 連絡 |
| `change` | 変更・担当 |
| `other` | その他 |

<a id="matchingmode"></a>

### MatchingMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderDraftPayload](../data-catalog/03-order.md#orderdraftpayload).matchingMode |
| 차기 DB CHECK 후보 (추정) | `payment_applications.method` (充当方法) — 일치 2/2, 유사도 1<br>`accounting_export_lines.mapping_method` (科目付与方法) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(payment_applications.method) |
|---|---|
| `auto` | ○ |
| `manual` | ○ |

<a id="matchingstatus"></a>

### MatchingStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 4 |
| 사용 필드 | [MatchingOrder](../data-catalog/03-order.md#matchingorder).status |

| 코드값 |
|---|
| `matched` |
| `manual` |
| `unmatched` |
| `cancelled` |

<a id="matchreasonaudience"></a>

### MatchReasonAudience

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/match-reasons.ts` |
| 값 수 | 3 |
| 사용 필드 | [MatchReason](../data-catalog/03-order.md#matchreason).audience |

| 코드값 |
|---|
| `coordinator` |
| `nanny` |
| `member` |

<a id="matchreasonkind"></a>

### MatchReasonKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/match-reasons.ts` |
| 값 수 | 5 |
| 사용 필드 | [MatchReason](../data-catalog/03-order.md#matchreason).kind |

| 코드값 |
|---|
| `score` |
| `constraint` |
| `schedule` |
| `nomination` |
| `preference` |

<a id="memberattachmentstatus"></a>

### MemberAttachmentStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-attachments.ts` |
| 값 수 | 2 |
| 라벨 맵 | `MEMBER_ATTACHMENT_STATUS_LABEL` @ `pages/ai-agent/RequestDetail.tsx` |

| 코드값 | 표시명 (MEMBER_ATTACHMENT_STATUS_LABEL) |
|---|---|
| `checking` | ポピンズで確認中 |
| `shared` | ナニーに渡しました |

<a id="mismatchsignalkey"></a>

### MismatchSignalKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mismatch-signals.ts` |
| 값 수 | 4 |
| 사용 필드 | [MismatchSignal](../data-catalog/03-order.md#mismatchsignal).key |

| 코드값 |
|---|
| `declines` |
| `no-candidates` |
| `all-blocked` |
| `unmet-all` |

<a id="nannyexperience"></a>

### NannyExperience

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 9 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).experiences, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).experiences |

| 코드값 |
|---|
| `子育て 男` |
| `子育て 女` |
| `孫育て 男` |
| `孫育て 女` |
| `双子` |
| `イベント託児` |
| `イベントリーダー` |
| `ホテル英語` |
| `海外生活` |

<a id="nannyqualification"></a>

### NannyQualification

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 10 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).qualifications, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).qualifications |

| 코드값 |
|---|
| `保育士` |
| `特区保育士（神奈川県）` |
| `特区保育士（千葉県成田市）` |
| `特区保育士（大阪府）` |
| `幼稚園教諭` |
| `小学校教諭` |
| `看護師` |
| `英語検定準1級以上` |
| `食育アドバイザー` |
| `チャイルドマインダー` |

<a id="nannyrank"></a>

### NannyRank

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 7 |
| 사용 필드 | [CooSysNanny](../data-catalog/03-order.md#coosysnanny).rank, [CooSysNannyCandidate](../data-catalog/03-order.md#coosysnannycandidate).rank |
| 라벨 맵 | `NANNY_RANK_LABEL` @ `lib/mock-data-coosys.ts` |

| 코드값 | 표시명 (NANNY_RANK_LABEL) |
|---|---|
| `-1` | チャーターのみ |
| `0` | 就学児 |
| `1` | 5歳児以上 |
| `2` | 3歳児以上 |
| `3` | 1歳児以上 |
| `4` | 2か月以上 |
| `5` | 新生児からOK |

<a id="nannystatus"></a>

### NannyStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).status, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).status |
| 라벨 맵 | `statusConfig` @ `pages/admin/Nannies.tsx` |

| 코드값 | 표시명 (statusConfig) |
|---|---|
| `active` | 稼働中 |
| `standby` | 待機中 |
| `leave` | 休業中 |

<a id="nannytechnicalskill"></a>

### NannyTechnicalSkill

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 14 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).technicalSkills, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).technicalSkills |

| 코드값 |
|---|
| `新生児（生後2ヵ月未満）` |
| `0歳児` |
| `1-2歳児` |
| `3-5歳児` |
| `小学生` |
| `沐浴` |
| `障害児` |
| `体操指導 ダンス` |
| `体操指導 子ども体操` |
| `英語教育` |
| `ピアノ指導` |
| `アレルギー対応` |
| `料理` |
| `夜間対応` |

<a id="nannyworkstyle"></a>

### NannyWorkStyle

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 5 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).workStyles, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).workStyles |

| 코드값 |
|---|
| `レギュラー` |
| `スポット` |
| `夜間対応` |
| `早朝対応` |
| `宿泊対応` |

<a id="operationalorderkind"></a>

### OperationalOrderKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 4 |
| 사용 필드 | [CooSysOrder](../data-catalog/03-order.md#coosysorder).operationalKind |
| 라벨 맵 | `OPERATIONAL_ORDER_KIND_LABEL` @ `lib/mock-data-coosys.ts` |

| 코드값 | 표시명 (OPERATIONAL_ORDER_KIND_LABEL) |
|---|---|
| `night-standby` | 夜間待機（ナニー向け） |
| `provisional` | 仮オーダー |
| `training` | 研修時練習用 |
| `ojt` | OJT用 |

<a id="orderattachmentkind"></a>

### OrderAttachmentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-attachments.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderAttachment](../data-catalog/03-order.md#orderattachment).kind |

| 코드값 |
|---|
| `image` |
| `link` |
| `file` |

<a id="orderattachmentsource"></a>

### OrderAttachmentSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-attachments.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderAttachment](../data-catalog/03-order.md#orderattachment).source |

| 코드값 |
|---|
| `cdn` |
| `member` |

<a id="orderattachmentvisibility"></a>

### OrderAttachmentVisibility

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-attachments.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderAttachment](../data-catalog/03-order.md#orderattachment).visibility |

| 코드값 |
|---|
| `pending` |
| `nanny` |

<a id="orderchargekey"></a>

### OrderChargeKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-charge.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderChargeTier](../data-catalog/03-order.md#orderchargetier).key |

| 코드값 |
|---|
| `day-before` |
| `same-day` |
| `night` |

<a id="orderdetailtab"></a>

### OrderDetailTab

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-next-action.ts` |
| 값 수 | 7 |
| 사용 필드 | [NextAction](../data-catalog/03-order.md#nextaction).tab |

| 코드값 |
|---|
| `overview` |
| `children` |
| `assign` |
| `matching` |
| `result` |
| `billing` |
| `log` |

<a id="orderdraftorigin"></a>

### OrderDraftOrigin

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-draft.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderDraft](../data-catalog/03-order.md#orderdraft).origin |
| 라벨 맵 | `ORIGIN_LABEL` @ `components/admin/DraftList.tsx` |

| 코드값 | 표시명 (ORIGIN_LABEL) |
|---|---|
| `manual` | 受付 |
| `irregular` | イレギュラー |
| `lineworks` | LINE WORKS |

<a id="ordernewnextlabel"></a>

### OrderNewNextLabel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-next-action.ts` |
| 값 수 | 8 |
| 사용 필드 | [OrderNewNextAction](../data-catalog/03-order.md#ordernewnextaction).label |

| 코드값 |
|---|
| `会員を選ぶ` |
| `日時を決める` |
| `お子様を選ぶ` |
| `同伴ビジターの氏名を入れる` |
| `サービスを選ぶ` |
| `お世話内容を選ぶ` |
| `マッチング方式を選ぶ` |
| `登録できます` |

<a id="ordernewsectionkey"></a>

### OrderNewSectionKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-new-sections.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderNewNextAction](../data-catalog/03-order.md#ordernewnextaction).section, [OrderNewSection](../data-catalog/03-order.md#ordernewsection).key |

| 코드값 |
|---|
| `basic` |
| `match` |

<a id="orderstatus"></a>

### OrderStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 22 |
| 사용 필드 | [AutoMatchingInput](../data-catalog/03-order.md#automatchinginput).autoStoppedFrom, [AutoMatchingPatch](../data-catalog/03-order.md#automatchingpatch).status, [AutoMatchingPatch](../data-catalog/03-order.md#automatchingpatch).autoStoppedFrom, [CooSysOrder](../data-catalog/03-order.md#coosysorder).status, [OrderOverlay](../data-catalog/03-order.md#orderoverlay).status, [OrderOverlay](../data-catalog/03-order.md#orderoverlay).autoStoppedFrom, [ReleaseResult](../data-catalog/03-order.md#releaseresult).nextStatus, [AssignmentPatch](../data-catalog/03-order.md#assignmentpatch).status |
| 라벨 맵 | `ORDER_STATUS_LABEL` @ `lib/mock-data-coosys.ts` |

| 코드값 | 표시명 (ORDER_STATUS_LABEL) |
|---|---|
| `10` | 受付 |
| `11` | 自動マッチング中 |
| `12` | 手動マッチング待 |
| `20` | スタッフ打診中 |
| `21` | アサイン承諾済 |
| `22` | アサイン拒否 |
| `30` | スタッフ確認書送付 |
| `31` | 確定お戻し済 |
| `40` | キャンセル受付 |
| `41` | キャンセル通知送付済 |
| `42` | キャンセル確認完了 |
| `50` | 変更受付 |
| `51` | 変更通知送付済 |
| `52` | 変更拒否 |
| `53` | 変更承諾 |
| `54` | 変更アサイン中 |
| `55` | 変更アサイン打診中 |
| `56` | 変更アサイン承諾済 |
| `57` | スタッフ変更確認書送付 |
| `58` | 変更確定お戻し済 |
| `60` | 実績入力済 |
| `99` | 削除済 |

<a id="orderstatusgroup"></a>

### OrderStatusGroup

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-status.ts` |
| 값 수 | 6 |

| 코드값 |
|---|
| `matching_pending` |
| `assign_decided` |
| `cancel_flow` |
| `change_flow` |
| `done` |
| `deleted` |

<a id="ordertab"></a>

### OrderTab

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 11 |
| 라벨 맵 | `ORDER_TAB_LABEL` @ `lib/mock-data-coosys.ts` |

| 코드값 | 표시명 (ORDER_TAB_LABEL) |
|---|---|
| `required` | 要対応 |
| `urgent` | 緊急 |
| `3days_ago` | 3日前 |
| `nominate_ng` | 指名NG戻し未済 |
| `system_processing` | システム処理中 |
| `held` | ホールド中 |
| `mine` | 担当オーダー |
| `sick` | 病児・感染症 |
| `confirmed` | 確定 |
| `resultReview` | 実績確認 |
| `all` | 全て |

<a id="paykind"></a>

### PayKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-result.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderResultInput](../data-catalog/03-order.md#orderresultinput).payKind |
| 라벨 맵 | `PAY_KIND_LABEL` @ `lib/order-result.ts` |

| 코드값 | 표시명 (PAY_KIND_LABEL) |
|---|---|
| `paid` | 支払対象（通常） |
| `training-unpaid` | 研修の一環（支払なし） |
| `shadowing-unpaid` | 本人希望の同行（支払なし） |

<a id="poppinsservicetype"></a>

### PoppinsServiceType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 5 |
| 사용 필드 | [AdminClient](../data-catalog/03-order.md#adminclient).activeServices |

| 코드값 |
|---|
| `nanny_service` |
| `babysitter` |
| `education_program` |
| `temporary_care` |
| `event_care` |

<a id="proxydeclinereason"></a>

### ProxyDeclineReason

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-release.ts` |
| 값 수 | 4 |
| 사용 필드 | [ProxyDeclineInput](../data-catalog/03-order.md#proxydeclineinput).reason |
| 라벨 맵 | `PROXY_DECLINE_REASON_LABEL` @ `lib/order-release.ts` |

| 코드값 | 표시명 (PROXY_DECLINE_REASON_LABEL) |
|---|---|
| `self-contact` | 本人から辞退の連絡（電話・口頭） |
| `transfer` | 別オーダーへの振替のため |
| `no-response` | 打診期限までに応答なし |
| `other` | その他 |

<a id="publishchannel"></a>

### PublishChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-admin.ts` |
| 값 수 | 4 |
| 사용 필드 | [PublishedContent](../data-catalog/03-order.md#publishedcontent).channel |
| 라벨 맵 | `CHANNEL_LABEL` @ `lib/mock-data-admin.ts`<br>`CHANNEL_DESC` @ `pages/dx/Export.tsx` |

| 코드값 | 표시명 (CHANNEL_LABEL) | CHANNEL_DESC |
|---|---|---|
| `website` | Webサイト | ポピンズ公式サイトに掲載 |
| `instagram` | Instagram | Instagram投稿を作成 |
| `brochure` | パンフレット | パンフレット用に出力 |
| `pr` | プレスリリース | プレスリリースに引用 |

<a id="receivedmethod"></a>

### ReceivedMethod

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 6 |
| 사용 필드 | [ServiceRequest](../data-catalog/01-member.md#servicerequest).receivedMethod, [CdnOrderSharedInput](../data-catalog/03-order.md#cdnordersharedinput).receivedMethod, [CooSysOrder](../data-catalog/03-order.md#coosysorder).receivedMethod |

| 코드값 |
|---|
| `WEB` |
| `電話` |
| `アプリ` |
| `LINE` |
| `メール` |
| `MyPage` |

<a id="regularfallbackaction"></a>

### RegularFallbackAction

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/regular-order-pattern.ts` |
| 값 수 | 3 |
| 사용 필드 | [RegularOrderPattern](../data-catalog/03-order.md#regularorderpattern).fallbackAction |
| 라벨 맵 | `REGULAR_FALLBACK_LABEL` @ `lib/regular-order-pattern.ts` |

| 코드값 | 표시명 (REGULAR_FALLBACK_LABEL) |
|---|---|
| `next-nominee` | 次の指名候補へ打診する |
| `return-to-client` | お客様へ戻す（判断を委ねる） |
| `new-ok` | 新しいナニーでもよい（NewOKで探す） |

<a id="regularorderregistration"></a>

### RegularOrderRegistration

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/regular-order-pattern.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `none` |
| `same-time` |
| `other-time` |

<a id="regularorderstatus"></a>

### RegularOrderStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-regular-orders.ts` |
| 값 수 | 4 |
| 사용 필드 | [RegularOrder](../data-catalog/03-order.md#regularorder).status |
| 라벨 맵 | `STATUS_CLS` @ `pages/admin/RegularOrders.tsx` |

| 코드값 | 표시명 (STATUS_CLS) |
|---|---|
| `active` | 稼働中 |
| `expiring` | 期限接近 |
| `paused` | 一時停止 |
| `ended` | 終了 |

<a id="releasereason"></a>

### ReleaseReason

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-release.ts` |
| 값 수 | 3 |
| 사용 필드 | [ReleaseInput](../data-catalog/03-order.md#releaseinput).reason |
| 라벨 맵 | `RELEASE_REASON_LABEL` @ `lib/order-release.ts`<br>`RELEASE_REASON_ORDACT_CODE` @ `lib/order-release.ts` |

| 코드값 | 표시명 (RELEASE_REASON_LABEL) | RELEASE_REASON_ORDACT_CODE |
|---|---|---|
| `client` | お客様都合 | 23 |
| `nanny` | ナニー都合 | 24 |
| `cdn` | CDN都合 | 25 |

<a id="requirednannycount"></a>

### RequiredNannyCount

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-approach.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderStaffing](../data-catalog/03-order.md#orderstaffing).required |

| 코드값 |
|---|
| `1` |
| `2` |

<a id="resultliststatus"></a>

### ResultListStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/result-list-status.ts` |
| 값 수 | 5 |
| 라벨 맵 | `RESULT_LIST_STATUS_LABEL` @ `lib/result-list-status.ts` |

| 코드값 | 표시명 (RESULT_LIST_STATUS_LABEL) |
|---|---|
| `scheduled` | 予定 |
| `awaiting` | 実績待ち |
| `reported` | ナニー報告 |
| `done` | 確認済 |
| `cancelled` | キャンセル |

<a id="returncontactstatus"></a>

### ReturnContactStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-return-contact.ts` |
| 값 수 | 3 |
| 사용 필드 | [CooSysOrder](../data-catalog/03-order.md#coosysorder).returnContactStatus, [OrderOverlay](../data-catalog/03-order.md#orderoverlay).returnContact |
| 라벨 맵 | `RETURN_CONTACT_STATUS_LABEL` @ `lib/order-return-contact.ts` |

| 코드값 | 표시명 (RETURN_CONTACT_STATUS_LABEL) |
|---|---|
| `uncontacted` | 未連絡 |
| `contacted` | 連絡済み |
| `not-needed` | 連絡不要 |

<a id="skippedcouponreasonkind"></a>

### SkippedCouponReasonKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-invoice.ts` |
| 값 수 | 6 |
| 사용 필드 | [SkippedCoupon](../data-catalog/03-order.md#skippedcoupon).reasonKind |
| 라벨 맵 | `SKIPPED_COUPON_REASON` @ `lib/order-invoice.ts` |

| 코드값 | 표시명 (SKIPPED_COUPON_REASON) |
|---|---|
| `unconfirmed` | 枚数が確定していないため、請求から引いていません |
| `provisional` | ナニーの受領の記録と CDN の適用承認が無いため、請求から引いていません |
| `no-result` | 実績が入っていないため、請求から引いていません |
| `unknown-face-value` | 券種の額面が分からないため、請求から引いていません |
| `no-receivable` | 券会社への債権が同じ枚数で立っていないため、請求から引いていません |
| `exceeds-member-share` | 会員のご負担額を超える分は、請求から引いていません |

<a id="taxipayer"></a>

### TaxiPayer

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/order-result.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderResultTaxi](../data-catalog/03-order.md#orderresulttaxi).payer |
| 라벨 맵 | `TAXI_PAYER_LABEL` @ `lib/order-result.ts` |

| 코드값 | 표시명 (TAXI_PAYER_LABEL) |
|---|---|
| `client` | お客様負担 |
| `poppins` | ポピンズ負担 |

<a id="testimonialregion"></a>

### TestimonialRegion

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [ApprovedTestimonial](../data-catalog/03-order.md#approvedtestimonial).region |

| 코드값 |
|---|
| `首都圏` |
| `関西` |
| `東海` |

<a id="testimonialstatus"></a>

### TestimonialStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 4 |
| 사용 필드 | [AdminVoice](../data-catalog/03-order.md#adminvoice).testimonialStatus |
| 차기 DB CHECK 후보 (추정) | `approval_requests.status` (状態) — 일치 3/5, 유사도 0.5 |

| 코드값 | DB(approval_requests.status) |
|---|---|
| `pending` | ○ |
| `approved` | ○ |
| `rejected` | ○ |
| `not_requested` | — |

DB에만 있는 값: `returned`, `withdrawn`

<a id="trainingenrollstatus"></a>

### TrainingEnrollStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 4 |
| 사용 필드 | [TrainingEnrollment](../data-catalog/03-order.md#trainingenrollment).status |
| 라벨 맵 | `enrollStatusCls` @ `pages/dx/Training.tsx` |

| 코드값 | 표시명 (enrollStatusCls) |
|---|---|
| `completed` | 修了 |
| `in_progress` | 受講中 |
| `not_started` | 未開始 |
| `expired` | 期限切れ |

<a id="trainingtype"></a>

### TrainingType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 2 |
| 사용 필드 | [TrainingCourse](../data-catalog/03-order.md#trainingcourse).type |

| 코드값 |
|---|
| `required` |
| `optional` |

<a id="voicesentiment"></a>

### VoiceSentiment

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [EnrichedVoice](../data-catalog/03-order.md#enrichedvoice).sentiment |
| 라벨 맵 | `SENTIMENT_CLS` @ `pages/dx/Voices.tsx` |

| 코드값 | 표시명 (SENTIMENT_CLS) |
|---|---|
| `positive` | ポジティブ |
| `neutral` | ニュートラル |
| `improvement` | 改善機会 |

<a id="voicesource"></a>

### VoiceSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-admin.ts` |
| 값 수 | 4 |
| 사용 필드 | [EnrichedVoice](../data-catalog/03-order.md#enrichedvoice).source |
| 라벨 맵 | `SOURCE_LABEL` @ `pages/dx/Voices.tsx` |

| 코드값 | 표시명 (SOURCE_LABEL) |
|---|---|
| `cti` | CTI (電話文字起こし) |
| `survey` | アンケート |
| `email` | メール |
| `app` | アプリ評価 |

<a id="assign-method-options"></a>

### ASSIGN_METHOD_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/assign-status.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `電話` |
| `メール` |

<a id="assign-process-options"></a>

### ASSIGN_PROCESS_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/assign-status.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `スタッフ打診` |
| `確認` |
| `お戻し` |

<a id="assign-result-options"></a>

### ASSIGN_RESULT_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/assign-status.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `連絡完了` |
| `不通` |
| `留守電` |

<a id="coupon-types"></a>

### COUPON_TYPES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-items.ts` |
| 값 수 | 5 |

| 코드값 |
|---|
| `【紙】ベビーシッター派遣事業割引券2200` |
| `【電子】ベビーシッター派遣事業割引券2200` |
| `WELBOX` |
| `リロクラブ` |
| `自治体助成券` |

<a id="memo-pickup-types"></a>

### MEMO_PICKUP_TYPES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-memo-interpret.ts` |
| 값 수 | 7 |

| 코드값 |
|---|
| `なし` |
| `保育園` |
| `幼稚園` |
| `小学校` |
| `習い事` |
| `公園` |
| `その他` |

<a id="operation-categories"></a>

### OPERATION_CATEGORIES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/result-operations.ts` |
| 값 수 | 5 |

| 코드값 |
|---|
| `時間変更` |
| `送迎変更` |
| `体調・安全` |
| `立替・持ち物` |
| `その他` |

<a id="order-categories"></a>

### ORDER_CATEGORIES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 7 |

| 코드값 |
|---|
| `通常` |
| `プレミアム通常` |
| `病児対応` |
| `感染症` |
| `英語対応` |
| `ダイレクト送迎コース` |
| `カスタマイズサービス` |

<a id="order-option-types"></a>

### ORDER_OPTION_TYPES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-items.ts` |
| 값 수 | 7 |

| 코드값 |
|---|
| `新生児対応` |
| `入浴介助` |
| `沐浴` |
| `食事作り` |
| `その他家事（買い物・掃除・洗濯）` |
| `家庭教師` |
| `ピアノ指導` |

<a id="premium-only-options"></a>

### PREMIUM_ONLY_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-items.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `食事作り` |
| `その他家事（買い物・掃除・洗濯）` |
| `家庭教師` |
| `ピアノ指導` |

<a id="required-tab-statuses"></a>

### REQUIRED_TAB_STATUSES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-status.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `10` |
| `11` |
| `12` |
| `20` |

<a id="staffing-settled-statuses"></a>

### STAFFING_SETTLED_STATUSES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-staffing.ts` |
| 값 수 | 11 |

| 코드값 |
|---|
| `21` |
| `30` |
| `31` |
| `50` |
| `51` |
| `52` |
| `53` |
| `56` |
| `57` |
| `58` |
| `60` |

<a id="tax-kbn-options"></a>

### TAX_KBN_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-invoice.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `課税` |
| `非課税` |
| `不課税` |

<a id="transport-modes"></a>

### TRANSPORT_MODES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 6 |

| 코드값 |
|---|
| `徒歩` |
| `ベビーカー` |
| `バス` |
| `電車` |
| `タクシー` |
| `自家用車` |

<a id="inline-adminclient-aiagentstatus"></a>

### AdminClient.aiAgentStatus

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [AdminClient](../data-catalog/03-order.md#adminclient).aiAgentStatus, [ClientProfilingOverview](../data-catalog/01-member.md#clientprofilingoverview).status |

| 코드값 |
|---|
| `new` |
| `in_progress` |
| `profiled` |

<a id="inline-adminclient-contracttype"></a>

### AdminClient.contractType

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [AdminClient](../data-catalog/03-order.md#adminclient).contractType |

| 코드값 |
|---|
| `月極` |
| `スポット` |
| `年間` |

<a id="inline-adminnanny-employeetype"></a>

### AdminNanny.employeeType

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).employeeType, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).employeeType |

| 코드값 |
|---|
| `社員` |
| `パート` |
| `登録` |

<a id="inline-adminnanny-newokkbn"></a>

### AdminNanny.newokKbn

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 2 |
| 사용 필드 | [AdminNanny](../data-catalog/03-order.md#adminnanny).newokKbn, [DebutSupportCandidateSource](../data-catalog/02-nanny.md#debutsupportcandidatesource).newokKbn, [CooSysNanny](../data-catalog/03-order.md#coosysnanny).newokKbn, [CooSysNannyCandidate](../data-catalog/03-order.md#coosysnannycandidate).newokKbn, [AdminNannyProfile](../data-catalog/02-nanny.md#adminnannyprofile).newokKbn |

| 코드값 |
|---|
| `2` |
| `3` |

<a id="inline-boardoverride-state"></a>

### BoardOverride.state

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-overlay.ts` |
| 값 수 | 2 |
| 사용 필드 | [BoardOverride](../data-catalog/03-order.md#boardoverride).state, [OrderStatusBoard](../data-catalog/03-order.md#orderstatusboard).boardOverride |

| 코드값 |
|---|
| `on` |
| `off` |

<a id="inline-cdnordersharedinput-travelfeebilling"></a>

### CdnOrderSharedInput.travelFeeBilling

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/cdn-order-bridge.ts` |
| 값 수 | 3 |
| 사용 필드 | [CdnOrderSharedInput](../data-catalog/03-order.md#cdnordersharedinput).travelFeeBilling, [CooSysOrder](../data-catalog/03-order.md#coosysorder).travelFeeBilling |
| 라벨 맵 | `TRAVEL_FEE_BILLING_LABEL` @ `lib/travel-fee.ts`<br>`TRAVEL_FEE_BILLING_TITLE` @ `lib/travel-fee.ts` |

| 코드값 | 표시명 (TRAVEL_FEE_BILLING_LABEL) | TRAVEL_FEE_BILLING_TITLE |
|---|---|---|
| `actual` | 実費 | 確定したナニーの往復実費で請求する |
| `fixed` | 固定 | スタンダード・プレミアムは未就学1,200円・就学児1,320円で請求する |
| `none` | 請求しない | お客様へ交通費を請求しない。ナニーへの実費の支払いは変わらない |

<a id="inline-childcontract-certification"></a>

### ChildContract.certification

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 2 |
| 사용 필드 | [ChildContract](../data-catalog/03-order.md#childcontract).certification |

| 코드값 |
|---|
| `standard` |
| `short` |

<a id="inline-confirmresult-reason"></a>

### ConfirmResult.reason

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-approach.ts` |
| 값 수 | 2 |
| 사용 필드 | [ConfirmResult](../data-catalog/03-order.md#confirmresult).reason |

| 코드값 |
|---|
| `not-approached` |
| `already-confirmed` |

<a id="inline-coosysclient-affiliation"></a>

### CooSysClient.affiliation

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 2 |
| 사용 필드 | [CooSysClient](../data-catalog/03-order.md#coosysclient).affiliation |

| 코드값 |
|---|
| `individual` |
| `corporate` |

<a id="inline-coosysnanny-gender"></a>

### CooSysNanny.gender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 2 |
| 사용 필드 | [CooSysNanny](../data-catalog/03-order.md#coosysnanny).gender, [CooSysChild](../data-catalog/03-order.md#coosyschild).gender, [OrderChildRow](../data-catalog/03-order.md#orderchildrow).gender, [VisitorRow](../data-catalog/03-order.md#visitorrow).gender |

| 코드값 |
|---|
| `M` |
| `F` |

<a id="inline-coosysorder-carelocation"></a>

### CooSysOrder.careLocation

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 3 |
| 사용 필드 | [CooSysOrder](../data-catalog/03-order.md#coosysorder).careLocation, [RequestFormInput](../data-catalog/03-order.md#requestforminput).careLocation |

| 코드값 |
|---|
| `自宅` |
| `実家` |
| `その他` |

<a id="inline-coosysorder-travelexception"></a>

### CooSysOrder.travelException

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 2 |
| 사용 필드 | [CooSysOrder](../data-catalog/03-order.md#coosysorder).travelException |
| 라벨 맵 | `TRAVEL_FEE_FLAT_EXCEPTION_LABEL` @ `lib/travel-fee.ts` |

| 코드값 | 표시명 (TRAVEL_FEE_FLAT_EXCEPTION_LABEL) |
|---|---|
| `shinkansen` | 新幹線 |
| `trip` | ご旅行への同行 |

<a id="inline-couponreceipt-state"></a>

### CouponReceipt.state

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/result-operations.ts` |
| 값 수 | 3 |
| 사용 필드 | [CouponReceipt](../data-catalog/03-order.md#couponreceipt).state |
| 차기 DB CHECK 후보 (추정) | `coupon_receipts.receipt_status` (受領申告状態 [仮置き]) — 일치 3/3, 유사도 1 |

| 코드값 | DB(coupon_receipts.receipt_status) |
|---|---|
| `received` | ○ |
| `missing` | ○ |
| `check` | ○ |

<a id="inline-crossorderapproach-status"></a>

### CrossOrderApproach.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-approach.ts` |
| 값 수 | 2 |
| 사용 필드 | [CrossOrderApproach](../data-catalog/03-order.md#crossorderapproach).status |

| 코드값 |
|---|
| `approached` |
| `confirmed` |

<a id="inline-joinstatuswarning-level"></a>

### JoinStatusWarning.level

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-new-rules.ts` |
| 값 수 | 2 |
| 사용 필드 | [JoinStatusWarning](../data-catalog/03-order.md#joinstatuswarning).level |

| 코드값 |
|---|
| `stop` |
| `pending` |

<a id="inline-matchingorder-carelocation"></a>

### MatchingOrder.careLocation

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/admin.ts` |
| 값 수 | 2 |
| 사용 필드 | [MatchingOrder](../data-catalog/03-order.md#matchingorder).careLocation |

| 코드값 |
|---|
| `自宅` |
| `その他` |

<a id="inline-memoproposal-confidence"></a>

### MemoProposal.confidence

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-memo-interpret.ts` |
| 값 수 | 2 |
| 사용 필드 | [MemoProposal](../data-catalog/03-order.md#memoproposal).confidence |

| 코드값 |
|---|
| `high` |
| `medium` |

<a id="inline-mismatchsignal-severity"></a>

### MismatchSignal.severity

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mismatch-signals.ts` |
| 값 수 | 2 |
| 사용 필드 | [MismatchSignal](../data-catalog/03-order.md#mismatchsignal).severity |

| 코드값 |
|---|
| `warn` |
| `info` |

<a id="inline-nextaction-tone"></a>

### NextAction.tone

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-next-action.ts` |
| 값 수 | 2 |
| 사용 필드 | [NextAction](../data-catalog/03-order.md#nextaction).tone |

| 코드값 |
|---|
| `attention` |
| `info` |

<a id="inline-operationreport-contact"></a>

### OperationReport.contact

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/result-operations.ts` |
| 값 수 | 4 |
| 사용 필드 | [OperationReport](../data-catalog/03-order.md#operationreport).contact |

| 코드값 |
|---|
| `none` |
| `family` |
| `office` |
| `both` |

<a id="inline-operationreport-mode"></a>

### OperationReport.mode

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/result-operations.ts` |
| 값 수 | 2 |
| 사용 필드 | [OperationReport](../data-catalog/03-order.md#operationreport).mode |
| 차기 DB CHECK 후보 (추정) | `work_record_hq_reports.report_mode` (報告区分) — 일치 2/2, 유사도 1 |

| 코드값 | DB(work_record_hq_reports.report_mode) |
|---|---|
| `normal` | ○ |
| `changed` | ○ |

<a id="inline-orderchildrow-condition"></a>

### OrderChildRow.condition

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-coosys.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderChildRow](../data-catalog/03-order.md#orderchildrow).condition |

| 코드값 |
|---|
| `通常` |
| `病児` |
| `感染症` |

<a id="inline-orderdraftpayload-approachtiming"></a>

### OrderDraftPayload.approachTiming

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/order-draft.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderDraftPayload](../data-catalog/03-order.md#orderdraftpayload).approachTiming |

| 코드값 |
|---|
| `一斉` |
| `順次` |

<a id="inline-publishedcontent-status"></a>

### PublishedContent.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-admin.ts` |
| 값 수 | 3 |
| 사용 필드 | [PublishedContent](../data-catalog/03-order.md#publishedcontent).status |
| 차기 DB CHECK 후보 (추정) | `document_versions.status` (状態) — 일치 2/2, 유사도 0.67<br>`worker_profile_versions.version_kind` (版種別) — 일치 2/2, 유사도 0.67<br>`announcements.status` (状態) — 일치 2/3, 유사도 0.5 |

| 코드값 | DB(document_versions.status) |
|---|---|
| `published` | ○ |
| `scheduled` | — |
| `draft` | ○ |

<a id="inline-requestformsectionstatus-key"></a>

### RequestFormSectionStatus.key

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/request-classic-validation.ts` |
| 값 수 | 4 |
| 사용 필드 | [RequestFormSectionStatus](../data-catalog/03-order.md#requestformsectionstatus).key |

| 코드값 |
|---|
| `datetime` |
| `child` |
| `location` |
| `content` |

<a id="inline-resultoperationsreview-status"></a>

### ResultOperationsReview.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/result-operations.ts` |
| 값 수 | 2 |
| 사용 필드 | [ResultOperationsReview](../data-catalog/03-order.md#resultoperationsreview).status |

| 코드값 |
|---|
| `confirmed` |
| `contact` |

<a id="inline-riskyapproachtarget-severity"></a>

### RiskyApproachTarget.severity

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/candidate-explain.ts` |
| 값 수 | 2 |
| 사용 필드 | [RiskyApproachTarget](../data-catalog/03-order.md#riskyapproachtarget).severity |

| 코드값 |
|---|
| `forbidden` |
| `few` |
