# 코드 카탈로그 — 회원·가족 (ユーザー/会員)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **68개** (열거형 45 · 상수 배열 3 · 인라인 20) · 라벨 있음 25 · DB CHECK 후보 있음 7

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [CalendarAttentionKind](#calendarattentionkind) | 열거형 타입 | report-unread, feedback-missing |  | — |
| [ConciergeMood](#conciergemood) | 열거형 타입 | idle, thinking, listening, reconnect |  | — |
| [ConsentScope](#consentscope) | 열거형 타입 | member, nanny |  | — |
| [ConsentViewState](#consentviewstate) | 열거형 타입 | valid, outdated, none |  | — |
| [ContractRoleKind](#contractrolekind) | 열거형 타입 | contractor, arranger, recipient, payer | ○ | — |
| [EntitlementScope](#entitlementscope) | 열거형 타입 | corporate, employee, child | ○ | — |
| [FunnelRoute](#funnelroute) | 열거형 타입 | LINE, 窓口受付, 電話, WEB, アプリ, メール … (8) |  | — |
| [FunnelStageKey](#funnelstagekey) | 열거형 타입 | inquiry, visited, corp-pending, idpass, registered, mypage … (9) |  | — |
| [InteractionSource](#interactionsource) | 열거형 타입 | lineworks, ai-agent, order-intake, inquiry, direct | ○ | — |
| [MemberAppServiceKind](#memberappservicekind) | 열거형 타입 | standard, premium, corporate, kyotaku, tokyo-bs-taiki, tokyo-bs-ichiji |  | — |
| [MemberAppStopKind](#memberappstopkind) | 열거형 타입 | forced-suspension, suspension, withdrawal, phone-only |  | — |
| [MemberEntryService](#memberentryservice) | 열거형 타입 | nanny |  | — |
| [MemberEntryStep](#memberentrystep) | 열거형 타입 | login, services, contracts |  | — |
| [MemberMoneySectionKey](#membermoneysectionkey) | 열거형 타입 | invoice, payment, receipt, coupon, municipal, dunning … (7) | ○ | — |
| [MemberMoneyStatus](#membermoneystatus) | 열거형 타입 | none, ok, attention | ○ | — |
| [MemberNavKey](#membernavkey) | 열거형 타입 | home, nannies, requests, direct, reports, menu |  | — |
| [MemberNoticeKind](#membernoticekind) | 열거형 타입 | confirmed, report, reply, autoCancel, announcement, received … (8) |  | — |
| [MemberRequestStatus](#memberrequeststatus) | 열거형 타입 | received, in_progress, on_hold, done, rejected, cancelled … (7) | ○ | `change_request_status_history.from_status` |
| [MemberRequestStatusVariant](#memberrequeststatusvariant) | 열거형 타입 | success, warning, danger, neutral, info |  | — |
| [MemberRequestType](#memberrequesttype) | 열거형 타입 | info_change, address_change, add_child, suspend, withdraw, payment_method_change … (16) | ○ | — |
| [MembershipStatus](#membershipstatus) | 열거형 타입 | active, pending, suspended, withdrawn | ○ | — |
| [MemberType](#membertype) | 열거형 타입 | regular, premium, corporate |  | — |
| [MemberViewMode](#memberviewmode) | 열거형 타입 | member, cdn-readonly |  | — |
| [NavBadgeKind](#navbadgekind) | 열거형 타입 | unread, unanswered, awaitingReply | ○ | — |
| [PaymentStatus](#paymentstatus) | 열거형 타입 | ok, processing, unpaid, registration-required | ○ | — |
| [ProfilingCategoryId](#profilingcategoryid) | 열거형 타입 | family_structure, childcare_philosophy, schedule_needs, special_requirements, communication_preferences, nanny_preferences |  | — |
| [RelationshipKind](#relationshipkind) | 열거형 타입 | parent-child, spouse, employment, other | ○ | — |
| [RequestActionType](#requestactiontype) | 열거형 타입 | change, cancel, extension | ○ | — |
| [RequestCareLocation](#requestcarelocation) | 열거형 타입 | 自宅, 実家, その他 |  | — |
| [RequestChannel](#requestchannel) | 열거형 타입 | app, hp_inquiry, phone_cdn, phone_transcosmos, nanny_relay, corporate_portal … (12) | ○ | — |
| [RequesterKind](#requesterkind) | 열거형 타입 | member, coordinator, vendor, nanny, corporate |  | — |
| [RequestRelationKey](#requestrelationkey) | 열거형 타입 | direct, report, invoice |  | — |
| [RequestStageArt](#requeststageart) | 열거형 타입 | matching, arrival |  | — |
| [RequestStatusTab](#requeststatustab) | 열거형 타입 | open, received, in_progress, on_hold, done, closed … (8) | ○ | — |
| [ResourceKind](#resourcekind) | 열거형 타입 | map, medication, other | ○ | `media_objects.resource_kind` |
| [ServiceRequestStatus](#servicerequeststatus) | 열거형 타입 | pending, confirmed, in_progress, completed, cancelled |  | — |
| [SilverAppKey](#silverappkey) | 열거형 타입 | admin, staff, family |  | — |
| [SilverItemStatus](#silveritemstatus) | 열거형 타입 | shared, adjust, hearing | ○ | — |
| [SponsorKind](#sponsorkind) | 열거형 타입 | corporate, municipal, facility | ○ | — |
| [ThreadCategory](#threadcategory) | 열거형 타입 | items, pickup, medicine, entry, schedule, other | ○ | — |
| [ThreadMessageSender](#threadmessagesender) | 열거형 타입 | client, concierge |  | — |
| [ThreadScope](#threadscope) | 열거형 타입 | this_request, other | ○ | — |
| [TimelineStepState](#timelinestepstate) | 열거형 타입 | done, current, upcoming, terminal |  | — |
| [TransitionActor](#transitionactor) | 열거형 타입 | biz, requester |  | — |
| [WithdrawalKind](#withdrawalkind) | 열거형 타입 | suspend, withdraw |  | — |
| [MAINLINE_STAGES](#mainline-stages) | 상수 배열 | inquiry, visited, idpass, registered, mypage, paid |  | — |
| [RESOURCE_KINDS](#resource-kinds) | 상수 배열 | map, medication, other | ○ | `media_objects.resource_kind` |
| [TIMELINE_STEP_ORDER](#timeline-step-order) | 상수 배열 | requested, arranging, confirmed, day_before_contact, visit, report … (7) | ○ | — |
| [ChatMessage.role](#inline-chatmessage-role) | 인라인(필드 직접 정의) | user, assistant, system |  | — |
| [ChatMessage.status](#inline-chatmessage-status) | 인라인(필드 직접 정의) | sending, sent, failed |  | — |
| [ChildInfo.gender](#inline-childinfo-gender) | 인라인(필드 직접 정의) | M, F, unknown |  | — |
| [ContractEvent.action](#inline-contractevent-action) | 인라인(필드 직접 정의) | add, end |  | — |
| [Conversation.status](#inline-conversation-status) | 인라인(필드 직접 정의) | active, completed |  | — |
| [CorporateDecisionRecord.via](#inline-corporatedecisionrecord-via) | 인라인(필드 직접 정의) | corporate, proxy |  | — |
| [CostSharingRule.method](#inline-costsharingrule-method) | 인라인(필드 직접 정의) | rate, fixed, cap-amount |  | `cancellation_fee_rules.method` |
| [DirectSuspendLogEntry.action](#inline-directsuspendlogentry-action) | 인라인(필드 직접 정의) | stop, resume |  | — |
| [Entitlement.unit](#inline-entitlement-unit) | 인라인(필드 직접 정의) | hours, count, amount | ○ | `entitlements.unit` |
| [FunnelStage.kind](#inline-funnelstage-kind) | 인라인(필드 직접 정의) | in-progress, active, branch, terminal |  | — |
| [MemberPaymentMethodView.tone](#inline-memberpaymentmethodview-tone) | 인라인(필드 직접 정의) | ok, pending, alert |  | — |
| [NannyDiscoveryCard.availability](#inline-nannydiscoverycard-availability) | 인라인(필드 직접 정의) | no-date, conflict, unconfirmed |  | — |
| [NannyLetter.mood](#inline-nannyletter-mood) | 인라인(필드 직접 정의) | happy, playful, calm, sleepy |  | — |
| [NannyNoticeDetail.noticeKind](#inline-nannynoticedetail-noticekind) | 인라인(필드 직접 정의) | retirement, leave, work_condition | ○ | — |
| [NonMemberPerson.source](#inline-nonmemberperson-source) | 인라인(필드 직접 정의) | ホテル利用, 自治体支援 |  | — |
| [RequestDraftCompanion.gender](#inline-requestdraftcompanion-gender) | 인라인(필드 직접 정의) | 男, 女 |  | — |
| [RequestThreadMessage.scope](#inline-requestthreadmessage-scope) | 인라인(필드 직접 정의) | this_request, other | ○ | — |
| [SavedPlace.kind](#inline-savedplace-kind) | 인라인(필드 직접 정의) | home, parents, other | ○ | `orders.care_location_kind` |
| [ServiceRequest.nannyPreferenceMode](#inline-servicerequest-nannypreferencemode) | 인라인(필드 직접 정의) | ranked, fill_priority |  | `orders.nanny_preference_mode` |
| [WithdrawalPrecheck.key](#inline-withdrawalprecheck-key) | 인라인(필드 직접 정의) | unpaid, future-orders, regular |  | — |

## 상세

<a id="calendarattentionkind"></a>

### CalendarAttentionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-calendar-attention.ts` |
| 값 수 | 2 |
| 사용 필드 | [CalendarAttention](../data-catalog/01-member.md#calendarattention).kind |

| 코드값 |
|---|
| `report-unread` |
| `feedback-missing` |

<a id="conciergemood"></a>

### ConciergeMood

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/concierge-mood.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `idle` |
| `thinking` |
| `listening` |
| `reconnect` |

<a id="consentscope"></a>

### ConsentScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/consent-store.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `member` |
| `nanny` |

<a id="consentviewstate"></a>

### ConsentViewState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/client-member-portal.ts` |
| 값 수 | 3 |
| 사용 필드 | [ConsentView](../data-catalog/01-member.md#consentview).state |

| 코드값 |
|---|
| `valid` |
| `outdated` |
| `none` |

<a id="contractrolekind"></a>

### ContractRoleKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 4 |
| 라벨 맵 | `CONTRACT_ROLE_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (CONTRACT_ROLE_LABEL) |
|---|---|
| `contractor` | 契約者 |
| `arranger` | 手配者 |
| `recipient` | 受益者 |
| `payer` | 費用負担者 |

<a id="entitlementscope"></a>

### EntitlementScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 3 |
| 사용 필드 | [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).entitlement, [EntitlementUsage](../data-catalog/04-corporate.md#entitlementusage).holderKind, [Entitlement](../data-catalog/01-member.md#entitlement).scope, [ProductEntitlement](../data-catalog/06-master.md#productentitlement).scope |
| 라벨 맵 | `ENTITLEMENT_SCOPE_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (ENTITLEMENT_SCOPE_LABEL) |
|---|---|
| `corporate` | 法人全体 |
| `employee` | 従業員ごと |
| `child` | お子様ごと |

<a id="funnelroute"></a>

### FunnelRoute

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 값 수 | 8 |
| 사용 필드 | [FunnelRow](../data-catalog/01-member.md#funnelrow).route, [FunnelInputs](../data-catalog/01-member.md#funnelinputs).routes |

| 코드값 |
|---|
| `LINE` |
| `窓口受付` |
| `電話` |
| `WEB` |
| `アプリ` |
| `メール` |
| `MyPage` |
| `—` |

<a id="funnelstagekey"></a>

### FunnelStageKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 값 수 | 9 |
| 사용 필드 | [FunnelStage](../data-catalog/01-member.md#funnelstage).key, [FunnelRow](../data-catalog/01-member.md#funnelrow).stage |

| 코드값 |
|---|
| `inquiry` |
| `visited` |
| `corp-pending` |
| `idpass` |
| `registered` |
| `mypage` |
| `paid` |
| `suspended` |
| `withdrawn` |

<a id="interactionsource"></a>

### InteractionSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/client-interactions.ts` |
| 값 수 | 5 |
| 사용 필드 | [InteractionEvent](../data-catalog/01-member.md#interactionevent).source |
| 라벨 맵 | `INTERACTION_SOURCE_LABEL` @ `lib/client-interactions.ts` |

| 코드값 | 표시명 (INTERACTION_SOURCE_LABEL) |
|---|---|
| `lineworks` | LINE WORKS |
| `ai-agent` | AIエージェント |
| `order-intake` | オーダー受付 |
| `inquiry` | CTI問合せ |
| `direct` | ナニーとの連絡 |

<a id="memberappservicekind"></a>

### MemberAppServiceKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-services.ts` |
| 값 수 | 6 |
| 사용 필드 | [MemberAppServiceDef](../data-catalog/01-member.md#memberappservicedef).kind, [MemberAppServiceOption](../data-catalog/01-member.md#memberappserviceoption).kind |

| 코드값 |
|---|
| `standard` |
| `premium` |
| `corporate` |
| `kyotaku` |
| `tokyo-bs-taiki` |
| `tokyo-bs-ichiji` |

<a id="memberappstopkind"></a>

### MemberAppStopKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-stop-notice.ts` |
| 값 수 | 4 |
| 사용 필드 | [MemberAppStopNotice](../data-catalog/01-member.md#memberappstopnotice).kind |

| 코드값 |
|---|
| `forced-suspension` |
| `suspension` |
| `withdrawal` |
| `phone-only` |

<a id="memberentryservice"></a>

### MemberEntryService

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-entry-gate.ts` |
| 값 수 | 1 |
| 사용 필드 | [MemberEntryState](../data-catalog/01-member.md#memberentrystate).service |

| 코드값 |
|---|
| `nanny` |

<a id="memberentrystep"></a>

### MemberEntryStep

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-entry-gate.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `login` |
| `services` |
| `contracts` |

<a id="membermoneysectionkey"></a>

### MemberMoneySectionKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-money.ts` |
| 값 수 | 7 |
| 사용 필드 | [MemberMoneySection](../data-catalog/01-member.md#membermoneysection).key |
| 라벨 맵 | `MEMBER_MONEY_SECTION_LABEL` @ `lib/member-money.ts`<br>`MEMBER_MONEY_SECTION_PATH` @ `lib/member-money.ts` |

| 코드값 | 표시명 (MEMBER_MONEY_SECTION_LABEL) | MEMBER_MONEY_SECTION_PATH |
|---|---|---|
| `invoice` | 請求 | /biz/billing |
| `payment` | 入金・消込 | /biz/payments |
| `receipt` | 領収書 | /biz/receipts |
| `coupon` | クーポン | /biz/coupons |
| `municipal` | 自治体債権 | /biz/municipal-billing |
| `dunning` | 督促・利用停止 | /biz/collections |
| `corporate` | 法人按分 | /biz/corporates |

<a id="membermoneystatus"></a>

### MemberMoneyStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-money.ts` |
| 값 수 | 3 |
| 사용 필드 | [MemberMoneySection](../data-catalog/01-member.md#membermoneysection).status |
| 라벨 맵 | `STATUS_LABEL` @ `components/biz/MemberMoneyDrawer.tsx` |

| 코드값 | 표시명 (STATUS_LABEL) |
|---|---|
| `none` | — |
| `ok` | 問題なし |
| `attention` | 要確認 |

<a id="membernavkey"></a>

### MemberNavKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-nav.ts` |
| 값 수 | 6 |
| 사용 필드 | [MemberNavItem](../data-catalog/01-member.md#membernavitem).key |

| 코드값 |
|---|
| `home` |
| `nannies` |
| `requests` |
| `direct` |
| `reports` |
| `menu` |

<a id="membernoticekind"></a>

### MemberNoticeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-notice.ts` |
| 값 수 | 8 |
| 사용 필드 | [MemberNotice](../data-catalog/01-member.md#membernotice).kind |

| 코드값 |
|---|
| `confirmed` |
| `report` |
| `reply` |
| `autoCancel` |
| `announcement` |
| `received` |
| `cancelled` |
| `policy` |

<a id="memberrequeststatus"></a>

### MemberRequestStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 7 |
| 사용 필드 | [RequestHistoryEntry](../data-catalog/01-member.md#requesthistoryentry).from, [RequestHistoryEntry](../data-catalog/01-member.md#requesthistoryentry).to, [MemberRequestTrack](../data-catalog/01-member.md#memberrequesttrack).status |
| 라벨 맵 | `MEMBER_REQUEST_STATUS_LABEL` @ `lib/member-request.ts`<br>`MEMBER_FACING_STATUS_LABEL` @ `lib/member-request.ts` |
| 차기 DB CHECK 후보 (추정) | `change_request_status_history.from_status` (変更前状態) — 일치 5/6, 유사도 0.63<br>`change_request_status_history.to_status` (変更後状態) — 일치 5/6, 유사도 0.63<br>`member_change_requests.status` (状態 [仮置き]) — 일치 5/6, 유사도 0.63 |

| 코드값 | 표시명 (MEMBER_REQUEST_STATUS_LABEL) | MEMBER_FACING_STATUS_LABEL | DB(change_request_status_history.from_status) |
|---|---|---|---|
| `received` | 未対応 | 受付済み | ○ |
| `in_progress` | 対応中 | 対応中 | ○ |
| `on_hold` | 保留 | 対応中（確認しています） | ○ |
| `done` | 完了 | 完了 | ○ |
| `rejected` | 却下 | お受けできませんでした | ○ |
| `cancelled` | 取り下げ | 取り下げました | — |
| `deleted` | 削除済み | 削除しました | — |

DB에만 있는 값: `withdrawn`

<a id="memberrequeststatusvariant"></a>

### MemberRequestStatusVariant

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-request.ts` |
| 값 수 | 5 |
| 사용 필드 | [MemberRequestStatusDisplay](../data-catalog/01-member.md#memberrequeststatusdisplay).variant, [MemberRequestSummary](../data-catalog/01-member.md#memberrequestsummary).variant |

| 코드값 |
|---|
| `success` |
| `warning` |
| `danger` |
| `neutral` |
| `info` |

<a id="memberrequesttype"></a>

### MemberRequestType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 16 |
| 사용 필드 | [MemberChangeRequest](../data-catalog/01-member.md#memberchangerequest).requestType |
| 라벨 맵 | `MEMBER_REQUEST_TYPE_LABEL` @ `lib/member-request.ts` |

| 코드값 | 표시명 (MEMBER_REQUEST_TYPE_LABEL) |
|---|---|
| `info_change` | 登録内容の変更 |
| `address_change` | 住所変更 |
| `add_child` | お子様の追加 |
| `suspend` | 休会 |
| `withdraw` | 退会 |
| `payment_method_change` | 支払方法の変更 |
| `data_deletion` | データ削除 |
| `new_registration` | 新規登録 |
| `corporate_enrollment` | 新規登録（法人） |
| `corporate_member_leave` | 法人会員の退職 |
| `corporate_member_suspend` | 法人会員の休会 |
| `corporate_member_resume` | 法人会員の復会 |
| `join_status_change` | 入会状態の変更 |
| `certificate` | 証明書の発行 |
| `nanny_notice` | ナニーの届出 |
| `other` | その他 |

<a id="membershipstatus"></a>

### MembershipStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 4 |
| 사용 필드 | [GuardUser](../data-catalog/09-system.md#guarduser).membership, [MemberAppMembership](../data-catalog/01-member.md#memberappmembership).status, [Membership](../data-catalog/01-member.md#membership).status |
| 라벨 맵 | `MEMBERSHIP_STATUS_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (MEMBERSHIP_STATUS_LABEL) |
|---|---|
| `active` | 会員 |
| `pending` | 入会手続き中 |
| `suspended` | 休会中 |
| `withdrawn` | 退会済み |

<a id="membertype"></a>

### MemberType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [FamilyProfile](../data-catalog/01-member.md#familyprofile).memberType |

| 코드값 |
|---|
| `regular` |
| `premium` |
| `corporate` |

<a id="memberviewmode"></a>

### MemberViewMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-view-mode.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `member` |
| `cdn-readonly` |

<a id="navbadgekind"></a>

### NavBadgeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-nav.ts` |
| 값 수 | 3 |
| 사용 필드 | [NavItem](../data-catalog/01-member.md#navitem).badge |
| 라벨 맵 | `NAV_BADGE_LABEL` @ `lib/member-app-nav.ts` |

| 코드값 | 표시명 (NAV_BADGE_LABEL) |
|---|---|
| `unread` | 未読 |
| `unanswered` | 未回答 |
| `awaitingReply` | 返信待ち |

<a id="paymentstatus"></a>

### PaymentStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/client-payment.ts` |
| 값 수 | 4 |
| 사용 필드 | [ClientPayment](../data-catalog/01-member.md#clientpayment).status |
| 라벨 맵 | `PAYMENT_STATUS_LABEL` @ `lib/client-payment.ts` |

| 코드값 | 표시명 (PAYMENT_STATUS_LABEL) |
|---|---|
| `ok` | 正常 |
| `processing` | 手続き中 |
| `unpaid` | 未払いあり |
| `registration-required` | 支払方法を確認 |

<a id="profilingcategoryid"></a>

### ProfilingCategoryId

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 6 |
| 사용 필드 | [ProfilingItem](../data-catalog/01-member.md#profilingitem).categoryId, [ProfilingCategory](../data-catalog/01-member.md#profilingcategory).id, [ClientProfilingOverview](../data-catalog/01-member.md#clientprofilingoverview).categoryCompletions, [ClientProfileCardCategory](../data-catalog/01-member.md#clientprofilecardcategory).categoryId, [PreferenceProxyLogEntry](../data-catalog/01-member.md#preferenceproxylogentry).categoryId |

| 코드값 |
|---|
| `family_structure` |
| `childcare_philosophy` |
| `schedule_needs` |
| `special_requirements` |
| `communication_preferences` |
| `nanny_preferences` |

<a id="relationshipkind"></a>

### RelationshipKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 4 |
| 사용 필드 | [Relationship](../data-catalog/01-member.md#relationship).kind |
| 라벨 맵 | `RELATIONSHIP_KIND_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (RELATIONSHIP_KIND_LABEL) |
|---|---|
| `parent-child` | 親子 |
| `spouse` | 配偶者 |
| `employment` | 雇用 |
| `other` | その他 |

<a id="requestactiontype"></a>

### RequestActionType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [RequestPendingAction](../data-catalog/01-member.md#requestpendingaction).type, [MemberRequestAction](../data-catalog/01-member.md#memberrequestaction).type |
| 라벨 맵 | `PENDING_ACTION_LABEL` @ `lib/member-app-request.ts`<br>`ACTION_NAME` @ `lib/order-member-request.ts`<br>`ACTION_LABEL` @ `pages/ai-agent/RequestDetail.tsx`<br>`REASON_PLACEHOLDER` @ `pages/ai-agent/RequestDetail.tsx` |

| 코드값 | 표시명 (PENDING_ACTION_LABEL) | ACTION_NAME | ACTION_LABEL |
|---|---|---|---|
| `change` | 変更申請中 | 変更 | 変更する |
| `cancel` | キャンセル申請中 | キャンセル | キャンセルする |
| `extension` | 延長申請中 | 延長 | 延長を依頼 |

<a id="requestcarelocation"></a>

### RequestCareLocation

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-request-draft.ts` |
| 값 수 | 3 |
| 사용 필드 | [MemberRequestDraft](../data-catalog/01-member.md#memberrequestdraft).careLocation |

| 코드값 |
|---|
| `自宅` |
| `実家` |
| `その他` |

<a id="requestchannel"></a>

### RequestChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 12 |
| 사용 필드 | [CertificateRequestRow](../data-catalog/05-billing.md#certificaterequestrow).channel, [MemberChangeRequest](../data-catalog/01-member.md#memberchangerequest).channel, [MemberRequest](../data-catalog/05-billing.md#memberrequest).channel, [ReceiveInput](../data-catalog/01-member.md#receiveinput).channel |
| 라벨 맵 | `REQUEST_CHANNEL_LABEL` @ `lib/member-request.ts` |

| 코드값 | 표시명 (REQUEST_CHANNEL_LABEL) |
|---|---|
| `app` | お客様アプリ |
| `hp_inquiry` | HPの問い合わせ |
| `phone_cdn` | 電話（CDN） |
| `phone_transcosmos` | 電話（トランス・コスモス） |
| `nanny_relay` | ナニーへの言伝 |
| `corporate_portal` | 法人Myページ |
| `email` | メール |
| `chat` | チャット（LINE 等） |
| `spreadsheet` | スプレッドシート |
| `cdn` | CDN（コーディネーター） |
| `office` | 業務管理の窓口 |
| `nanny_app` | ナニーアプリ |

<a id="requesterkind"></a>

### RequesterKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 5 |
| 사용 필드 | [MemberChangeRequest](../data-catalog/01-member.md#memberchangerequest).requester, [ReceiveInput](../data-catalog/01-member.md#receiveinput).requester |

| 코드값 |
|---|
| `member` |
| `coordinator` |
| `vendor` |
| `nanny` |
| `corporate` |

<a id="requestrelationkey"></a>

### RequestRelationKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request-relations.ts` |
| 값 수 | 3 |
| 사용 필드 | [RequestRelation](../data-catalog/01-member.md#requestrelation).key |

| 코드값 |
|---|
| `direct` |
| `report` |
| `invoice` |

<a id="requeststageart"></a>

### RequestStageArt

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-request-stage-art.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `matching` |
| `arrival` |

<a id="requeststatustab"></a>

### RequestStatusTab

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 8 |
| 라벨 맵 | `REQUEST_STATUS_TAB_LABEL` @ `lib/member-request.ts` |

| 코드값 | 표시명 (REQUEST_STATUS_TAB_LABEL) |
|---|---|
| `open` | 未完了 |
| `received` | 未対応 |
| `in_progress` | 対応中 |
| `on_hold` | 保留 |
| `done` | 完了 |
| `closed` | 却下・取り下げ |
| `deleted` | 削除済み |
| `all` | すべて |

<a id="resourcekind"></a>

### ResourceKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-resource-files.ts` |
| 값 수 | 3 |
| 사용 필드 | [MemberResourceFile](../data-catalog/01-member.md#memberresourcefile).kind, [OrderAttachment](../data-catalog/03-order.md#orderattachment).resourceKind |
| 라벨 맵 | `RESOURCE_KIND_LABEL` @ `lib/member-resource-files.ts` |
| 차기 DB CHECK 후보 (추정) | `media_objects.resource_kind` (資料種別 [仮置き]) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (RESOURCE_KIND_LABEL) | DB(media_objects.resource_kind) |
|---|---|---|
| `map` | 送迎の地図 | ○ |
| `medication` | 薬の依頼書 | ○ |
| `other` | その他 | ○ |

<a id="servicerequeststatus"></a>

### ServiceRequestStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 5 |
| 사용 필드 | [ServiceRequest](../data-catalog/01-member.md#servicerequest).status |

| 코드값 |
|---|
| `pending` |
| `confirmed` |
| `in_progress` |
| `completed` |
| `cancelled` |

<a id="silverappkey"></a>

### SilverAppKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/silver-skeleton.ts` |
| 값 수 | 3 |
| 사용 필드 | [SilverApp](../data-catalog/01-member.md#silverapp).key |

| 코드값 |
|---|
| `admin` |
| `staff` |
| `family` |

<a id="silveritemstatus"></a>

### SilverItemStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/silver-skeleton.ts` |
| 값 수 | 3 |
| 사용 필드 | [SilverSkeletonItem](../data-catalog/01-member.md#silverskeletonitem).status |
| 라벨 맵 | `SILVER_STATUS_LABEL` @ `lib/silver-skeleton.ts` |

| 코드값 | 표시명 (SILVER_STATUS_LABEL) |
|---|---|
| `shared` | 共通で使える |
| `adjust` | シルバー向けに調整 |
| `hearing` | 要ヒアリング |

<a id="sponsorkind"></a>

### SponsorKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 3 |
| 사용 필드 | [Sponsor](../data-catalog/01-member.md#sponsor).kind, [CostSplitLine](../data-catalog/01-member.md#costsplitline).payerKind |
| 라벨 맵 | `SPONSOR_KIND_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (SPONSOR_KIND_LABEL) |
|---|---|
| `corporate` | 法人 |
| `municipal` | 自治体 |
| `facility` | 施設 |

<a id="threadcategory"></a>

### ThreadCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-thread.ts` |
| 값 수 | 6 |
| 사용 필드 | [RequestThreadMessage](../data-catalog/01-member.md#requestthreadmessage).category |
| 라벨 맵 | `THREAD_CATEGORIES` @ `lib/member-app-thread.ts` |

| 코드값 | 표시명 (THREAD_CATEGORIES) |
|---|---|
| `items` | 持ち物 |
| `pickup` | お迎え |
| `medicine` | お薬 |
| `entry` | 入室 |
| `schedule` | 当日の予定 |
| `other` | その他 |

<a id="threadmessagesender"></a>

### ThreadMessageSender

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 2 |
| 사용 필드 | [RequestThreadMessage](../data-catalog/01-member.md#requestthreadmessage).sender |

| 코드값 |
|---|
| `client` |
| `concierge` |

<a id="threadscope"></a>

### ThreadScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-thread.ts` |
| 값 수 | 2 |
| 라벨 맵 | `THREAD_SCOPE_LABEL` @ `lib/member-app-thread.ts` |

| 코드값 | 표시명 (THREAD_SCOPE_LABEL) |
|---|---|
| `this_request` | このご依頼について |
| `other` | その他のご依頼（書類発行等） |

<a id="timelinestepstate"></a>

### TimelineStepState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-app-request-timeline.ts` |
| 값 수 | 4 |
| 사용 필드 | [TimelineStep](../data-catalog/01-member.md#timelinestep).state |

| 코드값 |
|---|
| `done` |
| `current` |
| `upcoming` |
| `terminal` |

<a id="transitionactor"></a>

### TransitionActor

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `biz` |
| `requester` |

<a id="withdrawalkind"></a>

### WithdrawalKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/member-withdrawal.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `suspend` |
| `withdraw` |

<a id="mainline-stages"></a>

### MAINLINE_STAGES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 값 수 | 6 |

| 코드값 |
|---|
| `inquiry` |
| `visited` |
| `idpass` |
| `registered` |
| `mypage` |
| `paid` |

<a id="resource-kinds"></a>

### RESOURCE_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/member-resource-files.ts` |
| 값 수 | 3 |
| 라벨 맵 | `RESOURCE_KIND_LABEL` @ `lib/member-resource-files.ts` |
| 차기 DB CHECK 후보 (추정) | `media_objects.resource_kind` (資料種別 [仮置き]) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (RESOURCE_KIND_LABEL) | DB(media_objects.resource_kind) |
|---|---|---|
| `map` | 送迎の地図 | ○ |
| `medication` | 薬の依頼書 | ○ |
| `other` | その他 | ○ |

<a id="timeline-step-order"></a>

### TIMELINE_STEP_ORDER

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/member-app-request-timeline.ts` |
| 값 수 | 7 |
| 라벨 맵 | `LABELS` @ `components/ai-agent/RequestTimeline.tsx` |

| 코드값 | 표시명 (LABELS) |
|---|---|
| `requested` | お申し込み |
| `arranging` | ナニーを手配 |
| `confirmed` | 担当ナニー決定 |
| `day_before_contact` | 前日のご連絡 |
| `visit` | ご利用当日 |
| `report` | 保育レポート |
| `rating` | ご評価 |

<a id="inline-chatmessage-role"></a>

### ChatMessage.role

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [ChatMessage](../data-catalog/01-member.md#chatmessage).role |

| 코드값 |
|---|
| `user` |
| `assistant` |
| `system` |

<a id="inline-chatmessage-status"></a>

### ChatMessage.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [ChatMessage](../data-catalog/01-member.md#chatmessage).status |

| 코드값 |
|---|
| `sending` |
| `sent` |
| `failed` |

<a id="inline-childinfo-gender"></a>

### ChildInfo.gender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [ChildInfo](../data-catalog/01-member.md#childinfo).gender, [NannyChildSummary](../data-catalog/02-nanny.md#nannychildsummary).gender |

| 코드값 |
|---|
| `M` |
| `F` |
| `unknown` |

<a id="inline-contractevent-action"></a>

### ContractEvent.action

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/client-overlay.ts` |
| 값 수 | 2 |
| 사용 필드 | [ContractEvent](../data-catalog/01-member.md#contractevent).action |

| 코드값 |
|---|
| `add` |
| `end` |

<a id="inline-conversation-status"></a>

### Conversation.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 2 |
| 사용 필드 | [Conversation](../data-catalog/01-member.md#conversation).status |

| 코드값 |
|---|
| `active` |
| `completed` |

<a id="inline-corporatedecisionrecord-via"></a>

### CorporateDecisionRecord.via

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 2 |
| 사용 필드 | [CorporateDecisionRecord](../data-catalog/01-member.md#corporatedecisionrecord).via |

| 코드값 |
|---|
| `corporate` |
| `proxy` |

<a id="inline-costsharingrule-method"></a>

### CostSharingRule.method

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 3 |
| 사용 필드 | [CostSharingRule](../data-catalog/01-member.md#costsharingrule).method |
| 차기 DB CHECK 후보 (추정) | `cancellation_fee_rules.method` (キャンセル料算定方法) — 일치 2/2, 유사도 0.67<br>`discount_rules.method` (割引方法) — 일치 2/2, 유사도 0.67<br>`fee_rules.method` (手数料算定方法) — 일치 2/2, 유사도 0.67 |

| 코드값 | DB(cancellation_fee_rules.method) |
|---|---|
| `rate` | ○ |
| `fixed` | ○ |
| `cap-amount` | — |

<a id="inline-directsuspendlogentry-action"></a>

### DirectSuspendLogEntry.action

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/client-overlay.ts` |
| 값 수 | 2 |
| 사용 필드 | [DirectSuspendLogEntry](../data-catalog/01-member.md#directsuspendlogentry).action, [DirectStopLogEntry](../data-catalog/02-nanny.md#directstoplogentry).action |

| 코드값 |
|---|
| `stop` |
| `resume` |

<a id="inline-entitlement-unit"></a>

### Entitlement.unit

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/person-model.ts` |
| 값 수 | 3 |
| 사용 필드 | [Entitlement](../data-catalog/01-member.md#entitlement).unit |
| 라벨 맵 | `ENTITLEMENT_UNIT_LABEL` @ `lib/person-model.ts` |
| 차기 DB CHECK 후보 (추정) | `entitlements.unit` (枠単位区分) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (ENTITLEMENT_UNIT_LABEL) | DB(entitlements.unit) |
|---|---|---|
| `hours` | 時間 | ○ |
| `count` | 回 | ○ |
| `amount` | 円 | ○ |

<a id="inline-funnelstage-kind"></a>

### FunnelStage.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 값 수 | 4 |
| 사용 필드 | [FunnelStage](../data-catalog/01-member.md#funnelstage).kind |

| 코드값 |
|---|
| `in-progress` |
| `active` |
| `branch` |
| `terminal` |

<a id="inline-memberpaymentmethodview-tone"></a>

### MemberPaymentMethodView.tone

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-payment-method.ts` |
| 값 수 | 3 |
| 사용 필드 | [MemberPaymentMethodView](../data-catalog/01-member.md#memberpaymentmethodview).tone |

| 코드값 |
|---|
| `ok` |
| `pending` |
| `alert` |

<a id="inline-nannydiscoverycard-availability"></a>

### NannyDiscoveryCard.availability

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-nanny-discovery.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyDiscoveryCard](../data-catalog/01-member.md#nannydiscoverycard).availability |

| 코드값 |
|---|
| `no-date` |
| `conflict` |
| `unconfirmed` |

<a id="inline-nannyletter-mood"></a>

### NannyLetter.mood

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyLetter](../data-catalog/01-member.md#nannyletter).mood |

| 코드값 |
|---|
| `happy` |
| `playful` |
| `calm` |
| `sleepy` |

<a id="inline-nannynoticedetail-noticekind"></a>

### NannyNoticeDetail.noticeKind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-request.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyNoticeDetail](../data-catalog/01-member.md#nannynoticedetail).noticeKind |
| 라벨 맵 | `NANNY_NOTICE_KIND_LABEL` @ `lib/member-request.ts` |

| 코드값 | 표시명 (NANNY_NOTICE_KIND_LABEL) |
|---|---|
| `retirement` | 退職 |
| `leave` | 休職 |
| `work_condition` | 勤務条件の変更 |

<a id="inline-nonmemberperson-source"></a>

### NonMemberPerson.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-person.ts` |
| 값 수 | 2 |
| 사용 필드 | [NonMemberPerson](../data-catalog/01-member.md#nonmemberperson).source |

| 코드값 |
|---|
| `ホテル利用` |
| `自治体支援` |

<a id="inline-requestdraftcompanion-gender"></a>

### RequestDraftCompanion.gender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-app-request-draft.ts` |
| 값 수 | 2 |
| 사용 필드 | [RequestDraftCompanion](../data-catalog/01-member.md#requestdraftcompanion).gender, [MemberCompanionInput](../data-catalog/01-member.md#membercompanioninput).gender |

| 코드값 |
|---|
| `男` |
| `女` |

<a id="inline-requestthreadmessage-scope"></a>

### RequestThreadMessage.scope

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 2 |
| 사용 필드 | [RequestThreadMessage](../data-catalog/01-member.md#requestthreadmessage).scope |
| 라벨 맵 | `THREAD_SCOPE_LABEL` @ `lib/member-app-thread.ts` |

| 코드값 | 표시명 (THREAD_SCOPE_LABEL) |
|---|---|
| `this_request` | このご依頼について |
| `other` | その他のご依頼（書類発行等） |

<a id="inline-savedplace-kind"></a>

### SavedPlace.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 3 |
| 사용 필드 | [SavedPlace](../data-catalog/01-member.md#savedplace).kind |
| 라벨 맵 | `KIND_LABEL` @ `components/ai-agent/profile/PlaceEditModal.tsx` |
| 차기 DB CHECK 후보 (추정) | `orders.care_location_kind` (お世話場所種別 [仮置き]) — 일치 2/3, 유사도 0.5 |

| 코드값 | 표시명 (KIND_LABEL) | DB(orders.care_location_kind) |
|---|---|---|
| `home` | 自宅 | ○ |
| `parents` | 実家 | — |
| `other` | その他 | ○ |

DB에만 있는 값: `parents_home`

<a id="inline-servicerequest-nannypreferencemode"></a>

### ServiceRequest.nannyPreferenceMode

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/ai-agent.ts` |
| 값 수 | 2 |
| 사용 필드 | [ServiceRequest](../data-catalog/01-member.md#servicerequest).nannyPreferenceMode, [CooSysOrder](../data-catalog/03-order.md#coosysorder).nannyPreferenceMode, [MemberSelection](../data-catalog/01-member.md#memberselection).nannyPreferenceMode |
| 차기 DB CHECK 후보 (추정) | `orders.nanny_preference_mode` (ナニー希望方式 [仮置き]) — 일치 2/2, 유사도 1 |

| 코드값 | DB(orders.nanny_preference_mode) |
|---|---|
| `ranked` | ○ |
| `fill_priority` | ○ |

<a id="inline-withdrawalprecheck-key"></a>

### WithdrawalPrecheck.key

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/member-withdrawal.ts` |
| 값 수 | 3 |
| 사용 필드 | [WithdrawalPrecheck](../data-catalog/01-member.md#withdrawalprecheck).key |

| 코드값 |
|---|
| `unpaid` |
| `future-orders` |
| `regular` |
