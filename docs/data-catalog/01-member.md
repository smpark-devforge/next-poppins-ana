# 회원·가족 (ユーザー/会員)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

사용자 앱(/ai-agent)의 회원·가족 프로필, 자녀, 장소, 회원 상태·탈퇴, 회원이 보는 의뢰·예약 뷰 모델을 다룹니다.

- 핵심 엔티티 **59개** · 기타 타입 115개 · 코드값(열거형) 45개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [ServiceRequest](#servicerequest) | 21 | 사용자 | mockServiceRequests(11) | — | `types/ai-agent.ts` |
| [ChildInfo](#childinfo) | 10 | 사용자 | — | — | `types/ai-agent.ts` |
| [VisitRecord](#visitrecord) | 17 | 사용자 | mockVisitRecords(5), buildVisitRecords() | — | `types/ai-agent.ts` |
| [FamilyProfile](#familyprofile) | 17 | 사용자 | buildPreferenceProxyChanges(), mockFamilyProfiles(2) | — | `types/ai-agent.ts` |
| [SavedPlace](#savedplace) | 8 | 사용자 | — | — | `types/ai-agent.ts` |
| [MemberNotice](#membernotice) | 8 | 사용자 | buildMemberNotices() | — | `lib/member-app-notice.ts` |
| [NannyNoticeDetail](#nannynoticedetail) | 3 | 내니 | NANNY_NOTICE_KIND_LABEL(3) | — | `lib/member-request.ts` |
| [RequestThread](#requestthread) | 6 | 코디네이트, 사용자 | store | — | `lib/member-app-thread.ts` |
| [ChatMessage](#chatmessage) | 6 | 사용자 | — | — | `types/ai-agent.ts` |
| [FunnelRow](#funnelrow) | 10 | 코디네이트 | buildFunnelRows() | — | `lib/member-funnel.ts` |
| [FunnelStage](#funnelstage) | 5 | DX | FUNNEL_STAGES(9), FUNNEL_STAGES(8) | — | `lib/member-funnel.ts` |
| [NannyLetter](#nannyletter) | 9 | 사용자 | mockNannyLetters(4) | — | `types/ai-agent.ts` |
| [NavGroup](#navgroup) | 3 | 공통UI | MEMBER_MENU_GROUPS(3), MEMBER_SIDEBAR_GROUPS(3) | — | `lib/member-app-nav.ts` |
| [NavItem](#navitem) | 7 | 공통UI | MEMBER_MY_PAGE_ITEMS(6) | — | `lib/member-app-nav.ts` |
| [ParentPhoto](#parentphoto) | 2 | 사용자 | — | — | `types/ai-agent.ts` |
| [ProfilingItem](#profilingitem) | 8 | 사용자 | — | — | `types/ai-agent.ts` |
| [RequestedNanny](#requestednanny) | 3 | 사용자 | — | — | `types/ai-agent.ts` |
| [CancelReasonOption](#cancelreasonoption) | 2 | — | CANCEL_REASON_OPTIONS(5) | — | `lib/member-app-cancel-rules.ts` |
| [ChildPatchLogEntry](#childpatchlogentry) | 7 | — | store | — | `lib/client-overlay.ts` |
| [ChildPhotoSample](#childphotosample) | 3 | — | CHILD_PHOTO_SAMPLES | — | `lib/member-child-photos.ts` |
| [ChildTagDrafts](#childtagdrafts) | 3 | — | EMPTY_CHILD_TAG_DRAFTS(3) | — | `lib/child-tag-drafts.ts` |
| [ClientOverlay](#clientoverlay) | 8 | — | store | — | `lib/client-overlay.ts` |
| [ClientProfilingOverview](#clientprofilingoverview) | 8 | — | mockClientProfilingOverviews(7) | — | `types/ai-agent.ts` |
| [ConciergeExample](#conciergeexample) | 3 | — | CONCIERGE_EXAMPLES(5) | — | `lib/concierge-replies.ts` |
| [ConsentRecord](#consentrecord) | 3 | — | store | — | `store/consent-store.ts` |
| [ContractServiceLine](#contractserviceline) | 5 | — | buildContractServiceLines() | — | `lib/client-summary.ts` |
| [Conversation](#conversation) | 8 | — | mockConversations(1) | `conversations` | `types/ai-agent.ts` |
| [CostSharingRule](#costsharingrule) | 6 | — | — | `cost_sharing_rules` | `lib/person-model.ts` |
| [DirectSuspendLogEntry](#directsuspendlogentry) | 5 | — | store | — | `lib/client-overlay.ts` |
| [DocumentHistory](#documenthistory) | 5 | — | store | — | `store/member-document-store.ts` |
| [EmployeePersonInfo](#employeepersoninfo) | 4 | — | — | — | `lib/mock-data-person.ts` |
| [EnrollmentFacts](#enrollmentfacts) | 3 | — | store | — | `lib/member-request.ts` |
| [EnrollmentRecord](#enrollmentrecord) | 5 | — | store | — | `store/biz-member-request-store.ts` |
| [Entitlement](#entitlement) | 6 | — | ENTITLEMENT_UNIT_LABEL(3) | `entitlements` | `lib/person-model.ts` |
| [FunnelTransition](#funneltransition) | 3 | — | store | — | `store/member-funnel-store.ts` |
| [MemberAppServiceDef](#memberappservicedef) | 3 | — | MEMBER_APP_SERVICE_DEFS(6) | — | `lib/member-app-services.ts` |
| [MemberAvatar](#memberavatar) | 3 | — | MEMBER_AVATARS(8) | — | `lib/member-avatars.ts` |
| [MemberChangeRequest](#memberchangerequest) | 12 | — | store | `member_change_requests` | `lib/member-request.ts` |
| [MemberDebitApplication](#memberdebitapplication) | 5 | — | store | — | `lib/member-payment-method.ts` |
| [MemberEntryContractExample](#memberentrycontractexample) | 3 | — | MEMBER_ENTRY_CONTRACT_EXAMPLES(4) | — | `lib/member-entry-content.ts` |
| [MemberEntryState](#memberentrystate) | 3 | — | MEMBER_ENTRY_INITIAL_STATE(3), MEMBER_ENTRY_COMPLETED_STATE(3) | — | `lib/member-entry-gate.ts` |
| [MemberNavItem](#membernavitem) | 4 | — | MEMBER_NAV_ITEMS(6), MEMBER_MENU_MAIN_ITEMS | — | `lib/member-app-nav.ts` |
| [MemberOrderEvents](#memberorderevents) | 3 | — | — | — | `types/ai-agent.ts` |
| [MemberRequestAction](#memberrequestaction) | 8 | — | store | — | `lib/member-app-request.ts` |
| [MemberRequestTrack](#memberrequesttrack) | 3 | — | store | — | `lib/member-request.ts` |
| [MemberSelection](#memberselection) | 7 | — | EMPTY_MEMBER_SELECTION(5) | — | `store/member-selection-store.ts` |
| [Membership](#membership) | 5 | — | — | `memberships` | `lib/person-model.ts` |
| [MonthGrid](#monthgrid) | 3 | — | buildTwoMonthGrids() | — | `lib/client-calendar.ts` |
| [NannyRecommendation](#nannyrecommendation) | 7 | — | mockRecommendations(3) | — | `types/ai-agent.ts` |
| [NominationCandidate](#nominationcandidate) | 2 | — | buildNominationCandidates() | — | `lib/member-app-nomination.ts` |
| [NonMemberPerson](#nonmemberperson) | 6 | — | NON_MEMBER_PERSONS(3) | — | `lib/mock-data-person.ts` |
| [PreferenceProfile](#preferenceprofile) | 5 | — | EMPTY_PREFERENCE(4) | — | `lib/member-preference-match.ts` |
| [PreferenceProxyLogEntry](#preferenceproxylogentry) | 9 | — | buildPreferenceProxyChanges() | — | `lib/client-profile-card.ts` |
| [ProfilingCategory](#profilingcategory) | 5 | — | PROFILING_CATEGORIES_TEMPLATE(6) | — | `types/ai-agent.ts` |
| [ReceiveInput](#receiveinput) | 10 | — | — | `member_change_requests` | `store/biz-member-request-store.ts` |
| [RequestPendingAction](#requestpendingaction) | 3 | — | — | — | `types/ai-agent.ts` |
| [RequestThreadMessage](#requestthreadmessage) | 6 | — | — | — | `types/ai-agent.ts` |
| [SilverApp](#silverapp) | 11 | — | SILVER_APPS(3) | — | `lib/silver-skeleton.ts` |
| [ThreadCategoryMeta](#threadcategorymeta) | 3 | — | THREAD_CATEGORIES(6) | — | `lib/member-app-thread.ts` |

## 핵심 엔티티 상세

### ServiceRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 6개, 데이터 계층 참조 21개 |
| 목업 데이터 | `mockServiceRequests` (11건) @ `lib/mock-data-ai-agent.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| 참조 엔티티 | [RequestedNanny](#requestednanny), [RequestPendingAction](#requestpendingaction), [MemberOrderEvents](#memberorderevents) |
| 피참조 | [RebookDraft](#rebookdraft), [SplitRequests](#splitrequests), [ServiceRequestOrderInput](#servicerequestorderinput) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code |
| ID로 피참조 (추정) | [MemberRequestAction](#memberrequestaction).requestId, [RequestThread](#requestthread).requestId — [관계 목록](12-relations.md#servicerequest-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyPreferenceMode` | ナニー希望方式 | `"ranked" \| "fill_priority"` |  | DB 사전 `nanny_preference_mode` |
| `requestedNannies` |  | `RequestedNanny[]` |  |  |
| `id` |  | `string` | ● |  |
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `requestedDate` |  | `string` | ● |  |
| `timeSlot` |  | `string` | ● |  |
| `childNames` |  | `string[]` | ● |  |
| `requirements` |  | `string[]` | ● |  |
| `status` | 状態 | `ServiceRequestStatus = 'pending' / 'confirmed' / 'in_progress' / 'completed' / 'cancelled'` | ● | DB 사전 `status` |
| `matchedNannyName` |  | `string` |  |  |
| `secondMatchedNannyName` |  | `string` |  |  |
| `requiredNannyCount` |  | `1 \| 2` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `pendingAction` |  | `RequestPendingAction` |  |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `receivedMethod` |  | `ReceivedMethod = 'WEB' / '電話' / 'アプリ' / 'LINE' / 'メール' / 'MyPage'` |  |  |
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code |  | `string` |  |  |
| `keepSearching` |  | `boolean` |  |  |
| `orderEvents` |  | `MemberOrderEvents` |  |  |
| `resourceIds` |  | `string[]` |  |  |

### ChildInfo

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 4개, 데이터 계층 참조 3개 |
| 피참조 | [FamilyProfile](#familyprofile) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` |  | `string` | ● |  |
| `age` |  | `string` | ● |  |
| `birthDate` | 生年月日 | `string` |  | DB 사전 `birth_date` |
| `gender` | 性別 | `'M' \| 'F' \| 'unknown'` |  | DB 사전 `gender` |
| `placeholder` |  | `boolean` |  |  |
| `allergies` |  | `string[]` | ● |  |
| `specialNeeds` |  | `string[]` | ● |  |
| `interests` |  | `string[]` | ● |  |
| `photo` |  | `ChildPhoto` |  |  |
| `photoCleared` |  | `boolean` |  |  |

### VisitRecord ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 4개, 데이터 계층 참조 13개 |
| 목업 데이터 | `mockVisitRecords` (5건) @ `lib/mock-data-ai-agent.ts`<br>`buildVisitRecords()` @ `lib/mock-data-biz.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| 피참조 | [CalendarAttentionInput](#calendarattentioninput), [NannyDiscoveryCard](#nannydiscoverycard) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id<br>`nannyId` → [AdminNanny](03-order.md#adminnanny).id |
| ID로 피참조 (추정) | [NannyLetter](#nannyletter).visitId, [MediaRecord](07-communication.md#mediarecord).visitId — [관계 목록](12-relations.md#visitrecord-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `date` |  | `string` | ● |  |
| `timeSlot` |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `childNames` |  | `string[]` | ● |  |
| `activities` |  | `string[]` | ● |  |
| `nannyComment` |  | `string` | ● |  |
| `parentRating` |  | `number` |  |  |
| `parentComment` |  | `string` |  |  |
| `hasLetter` |  | `boolean` | ● |  |
| `arrivalTime` |  | `string` |  |  |
| `departureTime` |  | `string` |  |  |
| `childCondition` |  | `{ temperature?: number; mealAmount?: '完食' \| 'ほぼ完食' \| '半分' \| '少量' \| '食べず'; napDuration?: number; mood?: 'good'…` |  |  |
| `safetyChecklist` |  | `{ item: string; checked: boolean }[]` |  |  |
| `photoCount` |  | `number` |  |  |

### FamilyProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 3개, 데이터 계층 참조 10개 |
| 목업 데이터 | `buildPreferenceProxyChanges()` @ `lib/client-profile-card.ts`<br>`mockFamilyProfiles` (2건) @ `lib/mock-data-ai-agent.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| 참조 엔티티 | [ParentPhoto](#parentphoto), [SavedPlace](#savedplace), [ChildInfo](#childinfo), [ProfilingCategory](#profilingcategory) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id (1:1)<br>`memberId` → [CooSysClient](03-order.md#coosysclient).mbrno<br>`corpCode` → [CorpContract](03-order.md#corpcontract).copno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `memberId` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` | ● |  |
| `memberType` |  | `MemberType = 'regular' / 'premium' / 'corporate'` | ● |  |
| `corpCode` 🔗 [CorpContract](03-order.md#corpcontract).copno |  | `string` |  |  |
| `familyName` |  | `string` | ● |  |
| `parentName` |  | `string` | ● |  |
| `avatarId` |  | `string` |  |  |
| `parentPhoto` |  | `ParentPhoto` |  |  |
| `parentPhotoCleared` |  | `boolean` |  |  |
| `area` |  | `string` | ● |  |
| `homeTownAddress` |  | `string` |  |  |
| `savedPlaces` |  | `SavedPlace[]` |  |  |
| `children` | お子様 | `ChildInfo[]` | ● | 화면 라벨(공통) |
| `profilingCategories` |  | `ProfilingCategory[]` | ● |  |
| `overallCompletionRate` |  | `number` | ● |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `lastInteractionAt` |  | `string` | ● |  |

### SavedPlace

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 3개, 데이터 계층 참조 5개 |
| 피참조 | [FamilyProfile](#familyprofile), [PlaceEditContext](#placeeditcontext), [MemberCareLocationInput](#membercarelocationinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `kind` |  | `'home' \| 'parents' \| 'other'` | ● |  |
| `address` |  | `string` | ● |  |
| `nearestStation` | 最寄駅名 | `string` |  | DB 사전 `nearest_station` |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `effectiveFrom` | 適用開始日 | `string` |  | DB 사전 `effective_from` |
| `previous` |  | `{ address: string; nearestStation?: string }` |  |  |

### MemberNotice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-notice.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 2개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildMemberNotices()` @ `lib/member-app-notice.ts` |
| 피참조 | [CalendarAttentionInput](#calendarattentioninput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `important` |  | `boolean` |  |  |
| `id` |  | `string` | ● |  |
| `kind` |  | `MemberNoticeKind = 'confirmed' / 'report' / 'reply' / 'autoCancel' / 'announcement' / 'received' / 'cancelled' / 'policy'` | ● |  |
| `at` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `body` | 本文 | `string` | ● | DB 사전 `body` |
| `linkTo` |  | `string` |  |  |
| `typeCode` |  | `number` |  |  |

### NannyNoticeDetail

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-request.ts` |
| 사용 화면(앱) | 내니 — UI 파일 2개, 데이터 계층 참조 0개 |
| 목업 데이터 | `NANNY_NOTICE_KIND_LABEL` (3건) @ `lib/member-request.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `noticeKind` | 通知種別 | `'retirement' \| 'leave' \| 'work_condition'` | ● | DB 사전 `notice_kind` |
| `desiredDate` |  | `string` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |

### RequestThread

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-thread.ts` |
| 사용 화면(앱) | 코디네이트, 사용자 — UI 파일 2개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useRequestThreadStore` (sessionStorage: `request-thread-storage`) |
| 참조 엔티티 | [RequestThreadMessage](#requestthreadmessage) |
| ID 참조 (추정) | `requestId` → [ServiceRequest](#servicerequest).id<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`clientId` → [AdminClient](03-order.md#adminclient).id<br>`mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `requestId` 🔗 [ServiceRequest](#servicerequest).id |  | `string` | ● |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` |  |  |
| `messages` |  | `RequestThreadMessage[]` | ● |  |

### ChatMessage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 1개 |
| 피참조 | [Conversation](#conversation) |
| ID 참조 (추정) | `profilingItemId` → [ProfilingItem](#profilingitem).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `role` |  | `'user' \| 'assistant' \| 'system'` | ● |  |
| `content` |  | `string` | ● |  |
| `timestamp` |  | `string` | ● |  |
| `profilingItemId` 🔗 [ProfilingItem](#profilingitem).id |  | `string` |  |  |
| `status` | 状態 | `'sending' \| 'sent' \| 'failed'` |  | DB 사전 `status` |

### FunnelRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildFunnelRows()` @ `lib/member-funnel.ts` |
| ID 참조 (추정) | `mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `nameKana` |  | `string` | ● |  |
| `branchName` | 支店名 | `string` | ● | DB 사전 `branch_name` |
| `joinStatus` |  | `JoinStatusCode \| undefined` | ● |  |
| `stage` | 督促段階名 | `FunnelStageKey` | ● | DB 사전 `stage` |
| `enteredAt` |  | `string` | ● |  |
| `daysInStage` |  | `number` | ● |  |
| `isStalled` |  | `boolean` | ● |  |
| `route` |  | `FunnelRoute = 'LINE' / '窓口受付' / '電話' / 'WEB' / 'アプリ' / 'メール' / 'MyPage' / '—'` | ● |  |

### FunnelStage ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-funnel.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `FUNNEL_STAGES` (9건) @ `lib/member-funnel.ts`<br>`FUNNEL_STAGES` (8건) @ `lib/mock-data-recruiting.ts`<br>`recruitingFunnel` (8건) @ `lib/mock-data-recruiting.ts` |
| 피참조 | [Applicant](02-nanny.md#applicant) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `FunnelStageKey` | ● |  |
| `label` |  | `string` | ● |  |
| `codes` |  | `JoinStatusCode[]` | ● |  |
| `kind` |  | `'in-progress' \| 'active' \| 'branch' \| 'terminal'` | ● |  |
| `order` |  | `number` | ● |  |

### NannyLetter

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockNannyLetters` (4건) @ `lib/mock-data-ai-agent.ts` |
| ID 참조 (추정) | `visitId` → [VisitRecord](#visitrecord).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `visitId` 🔗 [VisitRecord](#visitrecord).id |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `date` |  | `string` | ● |  |
| `childName` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `excerpt` |  | `string` | ● |  |
| `mood` | 雰囲気区分 | `'happy' \| 'playful' \| 'calm' \| 'sleepy'` | ● | DB 사전 `mood` |
| `highlights` | 当日要点 | `string[]` | ● | DB 사전 `highlights` |

### NavGroup

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-nav.ts` |
| 사용 화면(앱) | 공통UI — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_MENU_GROUPS` (3건) @ `lib/member-app-nav.ts`<br>`MEMBER_SIDEBAR_GROUPS` (3건) @ `lib/member-app-nav.ts` |
| 참조 엔티티 | [NavItem](#navitem) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `title` |  | `string` | ● |  |
| `items` |  | `NavItem[]` | ● |  |
| `main` |  | `true` |  |  |

### NavItem

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-nav.ts` |
| 사용 화면(앱) | 공통UI — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_MY_PAGE_ITEMS` (6건) @ `lib/member-app-nav.ts` |
| 피참조 | [NavGroup](#navgroup) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `testKey` |  | `string` |  |  |
| `path` |  | `string` |  |  |
| `icon` |  | `string` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `badge` |  | `NavBadgeKind = 'unread' / 'unanswered' / 'awaitingReply'` |  |  |

### ParentPhoto

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 2개 |
| 피참조 | [FamilyProfile](#familyprofile) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `kind` |  | `'device'` | ● |  |
| `id` |  | `string` | ● |  |

### ProfilingItem

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 0개 |
| 피참조 | [ProfilingCategory](#profilingcategory) |
| ID 참조 (추정) | `categoryId` → [ProfilingCategory](#profilingcategory).id |
| ID로 피참조 (추정) | [ChatMessage](#chatmessage).profilingItemId — [관계 목록](12-relations.md#profilingitem-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `categoryId` 🔗 [ProfilingCategory](#profilingcategory).id | サービス区分ID | `ProfilingCategoryId = 'family_structure' / 'childcare_philosophy' / 'schedule_needs' / 'special_requirements' / 'communication_preferences' / 'nanny_preferences'` | ● | DB 사전 `category_id` |
| `question` |  | `string` | ● |  |
| `options` |  | `string[]` |  |  |
| `answer` |  | `string` |  |  |
| `extractedAt` | 抽出日時 | `string` |  | DB 사전 `extracted_at` |
| `confidence` |  | `number` |  |  |
| `proxyInput` |  | `{ by: string; at: string }` |  |  |

### RequestedNanny

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 1개 |
| 피참조 | [ServiceRequest](#servicerequest) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `uid` |  | `number` | ● |  |
| `name` |  | `string` | ● |  |

### CancelReasonOption

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-cancel-rules.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CANCEL_REASON_OPTIONS` (5건) @ `lib/member-app-cancel-rules.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |

### ChildPatchLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-overlay.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useClientOverlayStore` (localStorage: `client-overlay-storage`) |
| ID 참조 (추정) | `mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno<br>`usrno` → [CooSysChild](03-order.md#coosyschild).usrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` | ● |  |
| `usrno` 🔗 [CooSysChild](03-order.md#coosyschild).usrno |  | `string` | ● |  |
| `field` |  | `keyof ChildPatch` | ● |  |
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### ChildPhotoSample

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-child-photos.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CHILD_PHOTO_SAMPLES` @ `lib/member-child-photos.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `file` |  | `string` | ● |  |

### ChildTagDrafts

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/child-tag-drafts.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EMPTY_CHILD_TAG_DRAFTS` (3건) @ `lib/child-tag-drafts.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `allergy` |  | `string` | ● |  |
| `special` |  | `string` | ● |  |
| `interest` |  | `string` | ● |  |

### ClientOverlay

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-overlay.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 6개 |
| 상태 저장소 | `useClientOverlayStore` (localStorage: `client-overlay-storage`) |
| 참조 엔티티 | [CooSysChild](03-order.md#coosyschild), [ContractEvent](#contractevent), [ContractDocument](04-corporate.md#contractdocument), [DirectSuspension](03-order.md#directsuspension) |
| 피참조 | [CalcMastersState](06-master.md#calcmastersstate) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `addedChildren` |  | `CooSysChild[]` | ● |  |
| `contractEvents` |  | `ContractEvent[]` | ● |  |
| `childPatches` |  | `Record<string, ChildPatch>` |  |  |
| `memberPatch` |  | `MemberPatch` |  |  |
| `childOrder` |  | `string[]` |  |  |
| `billingPatch` |  | `BillingInfoPatch` |  |  |
| `contractDocuments` |  | `Record<string, Record<string, ContractDocument>>` |  |  |
| `directSuspended` |  | `DirectSuspension` |  |  |

### ClientProfilingOverview

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockClientProfilingOverviews` (7건) @ `lib/mock-data-ai-agent.ts` |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `overallCompletion` |  | `number` | ● |  |
| `categoryCompletions` |  | `{ categoryId: ProfilingCategoryId; label: string; completion: number }[]` | ● |  |
| `totalConversations` |  | `number` | ● |  |
| `lastInteraction` |  | `string` | ● |  |
| `aiInsights` |  | `string[]` | ● |  |
| `status` | 状態 | `'new' \| 'in_progress' \| 'profiled'` | ● | DB 사전 `status` |

### ConciergeExample

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/concierge-replies.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CONCIERGE_EXAMPLES` (5건) @ `lib/concierge-replies.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `text` |  | `string` | ● |  |
| `reply` |  | `string` | ● |  |

### ConsentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/consent-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useConsentStore` (memory) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `policyVersion` | 同意文言版 | `string` | ● | DB 사전 `policy_version` |
| `aiAssist` |  | `boolean` | ● |  |
| `consentedAt` |  | `string` | ● |  |

### ContractServiceLine

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-summary.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildContractServiceLines()` @ `lib/client-summary.ts` |
| ID 참조 (추정) | `memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code |  | `string` | ● |  |
| `serviceName` |  | `string` | ● |  |
| `contractorLabel` |  | `string` | ● |  |
| `costSummary` |  | `string` | ● |  |
| `membershipRequired` | 会員限定フラグ | `boolean` | ● | DB 사전 `membership_required` |

### Conversation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 5개 |
| 목업 데이터 | `mockConversations` (1건) @ `lib/mock-data-ai-agent.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| 차기 DB 후보 (추정) | `conversations` — 일치 컬럼: summary |
| 참조 엔티티 | [ChatMessage](#chatmessage) |
| 피참조 | [InteractionSources](#interactionsources) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `messages` |  | `ChatMessage[]` | ● |  |
| `status` | 状態 | `'active' \| 'completed'` | ● | DB 사전 `status` |
| `startedAt` | 開始日時 | `string` | ● | DB 사전 `started_at` |
| `lastMessageAt` |  | `string` | ● |  |
| `profilingItemsExtracted` |  | `number` | ● |  |
| `summary` | 要約 | `string` |  | DB `conversations.summary` |

### CostSharingRule

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/person-model.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 차기 DB 후보 (추정) | `cost_sharing_rules` — 일치 컬럼: method, value, cap_amount |
| 참조 엔티티 | [Sponsor](#sponsor), [Period](#period) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `sponsor` |  | `Sponsor` | ● |  |
| `method` | 按分方法 | `'rate' \| 'fixed' \| 'cap-amount'` | ● | DB `cost_sharing_rules.method` |
| `value` | 按分率または金額 | `number` |  | DB `cost_sharing_rules.value` |
| `capAmount` | 上限金額 | `number` |  | DB `cost_sharing_rules.cap_amount` |
| `period` |  | `Period` |  |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### DirectSuspendLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-overlay.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useClientOverlayStore` (localStorage: `client-overlay-storage`) |
| ID 참조 (추정) | `mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` | ● |  |
| `action` |  | `'stop' \| 'resume'` | ● |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `reason` |  | `string` | ● |  |

### DocumentHistory

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/member-document-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useMemberDocumentStore` (sessionStorage: `member-document-downloads`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `number` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### EmployeePersonInfo

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-person.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 참조 엔티티 | [PersonRef](#personref), [Relationship](#relationship), [Membership](#membership) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `person` |  | `PersonRef` | ● |  |
| `employment` |  | `Relationship` | ● |  |
| `customerMembership` |  | `Membership` |  |  |
| `customerNote` |  | `string` |  |  |

### EnrollmentFacts

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizMemberRequestStore` (localStorage: `biz-member-requests`) |
| 참조 엔티티 | [CorporateDecisionRecord](#corporatedecisionrecord), [EnrollmentFactRecord](#enrollmentfactrecord) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `corporateApproval` |  | `CorporateDecisionRecord` |  |  |
| `corporateRejection` |  | `CorporateDecisionRecord` |  |  |
| `payment` |  | `EnrollmentFactRecord` |  |  |

### EnrollmentRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-member-request-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useBizMemberRequestStore` (localStorage: `biz-member-requests`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `corpInternalCode` |  | `string` | ● |  |
| `joinDate` |  | `string` | ● |  |
| `feeClaimYen` |  | `number` |  |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### Entitlement

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/person-model.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `ENTITLEMENT_UNIT_LABEL` (3건) @ `lib/person-model.ts` |
| 차기 DB 후보 (추정) | `entitlements` — 일치 컬럼: scope, unit, granted |
| 참조 엔티티 | [Period](#period) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `scope` | 枠対象区分 | `EntitlementScope = 'corporate' / 'employee' / 'child'` | ● | DB `entitlements.scope` |
| `holderName` |  | `string` | ● |  |
| `unit` | 枠単位区分 | `'hours' \| 'count' \| 'amount'` | ● | DB `entitlements.unit` |
| `granted` | 付与数 | `number` | ● | DB `entitlements.granted` |
| `consumed` |  | `number` | ● |  |
| `period` |  | `Period` |  |  |

### FunnelTransition

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/member-funnel-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useMemberFunnelStore` (localStorage: `member-funnel`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `joinStatus` |  | `JoinStatusCode` | ● |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### MemberAppServiceDef

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-services.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_APP_SERVICE_DEFS` (6건) @ `lib/member-app-services.ts` |
| ID 참조 (추정) | `memberTypeCode` → [MemberServiceType](06-master.md#memberservicetype).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `kind` |  | `MemberAppServiceKind = 'standard' / 'premium' / 'corporate' / 'kyotaku' / 'tokyo-bs-taiki' / 'tokyo-bs-ichiji'` | ● |  |
| `memberTypeCode` 🔗 [MemberServiceType](06-master.md#memberservicetype).code |  | `string` | ● |  |
| `label` |  | `string` | ● |  |

### MemberAvatar

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-avatars.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_AVATARS` (8건) @ `lib/member-avatars.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `src` |  | `string` | ● |  |

### MemberChangeRequest

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useBizMemberRequestStore` (localStorage: `biz-member-requests`) |
| 차기 DB 후보 (추정) | `member_change_requests` — 일치 컬럼: request_type, channel, received_by, received_at, payload |
| 피참조 | [ReceiveInput](#receiveinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `requestType` | 依頼種別 | `MemberRequestType` | ● | DB `member_change_requests.request_type` |
| `changeType` |  | `string` | ● |  |
| `subject` | 対象区分 | `{ memberNo: string; memberName: string }` | ● | DB 사전 `subject` |
| `requester` |  | `{ kind: RequesterKind; name: string }` | ● |  |
| `channel` | 受付経路区分 | `RequestChannel` | ● | DB `member_change_requests.channel` |
| `receivedBy` | 受付者 | `string` | ● | DB `member_change_requests.received_by` |
| `receivedAt` | 受付日時 | `string` | ● | DB `member_change_requests.received_at` |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `payload` | 依頼内容 | `Record<string, string>` |  | DB `member_change_requests.payload` |
| `links` |  | `{ inquiryId?: string; odrno?: string }` |  |  |
| `seeded` |  | `true` |  |  |

### MemberDebitApplication

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-payment-method.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useMemberPaymentRegistrationStore` (memory) |
| 피참조 | [ClosingExceptionsInput](05-billing.md#closingexceptionsinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `method` |  | `'direct-debit'` | ● |  |
| `status` | 状態 | `'applied'` | ● | DB 사전 `status` |
| `appliedAt` |  | `string` | ● |  |
| `supersedesRequestId` |  | `string` |  |  |

### MemberEntryContractExample

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-entry-content.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_ENTRY_CONTRACT_EXAMPLES` (4건) @ `lib/member-entry-content.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `contractId` | 契約ID | `string` | ● | DB 사전 `contract_id` |
| `name` |  | `string` | ● |  |
| `tag` |  | `string` |  |  |

### MemberEntryState

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-entry-gate.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `MEMBER_ENTRY_INITIAL_STATE` (3건) @ `lib/member-entry-gate.ts`<br>`MEMBER_ENTRY_COMPLETED_STATE` (3건) @ `lib/member-entry-gate.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `signedIn` |  | `boolean` | ● |  |
| `service` | サービス | `MemberEntryService \| null = 'nanny'` | ● | 화면 라벨(공통) |
| `completed` |  | `boolean` | ● |  |

### MemberNavItem

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `MEMBER_NAV_ITEMS` (6건) @ `lib/member-app-nav.ts`<br>`MEMBER_MENU_MAIN_ITEMS` @ `lib/member-app-nav.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `MemberNavKey = 'home' / 'nannies' / 'requests' / 'direct' / 'reports' / 'menu'` | ● |  |
| `icon` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `path` |  | `string` | ● |  |

### MemberOrderEvents

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 피참조 | [ServiceRequest](#servicerequest) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `confirmedAt` | 確定日時 | `string` |  | DB 사전 `confirmed_at` |
| `cancelled` |  | `{ at: string; notify: 'normal' \| 'forced'; byMember?: { category: 'normal' \| 'day-before' \| 'same-day'; charg…` |  |  |
| `reportedAt` | 報告日時 | `string` |  | DB 사전 `reported_at` |

### MemberRequestAction

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useMemberRequestActionStore` (sessionStorage: `member-request-action-storage`) |
| ID 참조 (추정) | `requestId` → [ServiceRequest](#servicerequest).id<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`clientId` → [AdminClient](03-order.md#adminclient).id<br>`mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `requestId` 🔗 [ServiceRequest](#servicerequest).id |  | `string` | ● |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` | ● |  |
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` |  |  |
| `type` |  | `RequestActionType = 'change' / 'cancel' / 'extension'` | ● |  |
| `reason` |  | `string` | ● |  |
| `requestedAt` | 依頼日時 | `string` | ● | DB 사전 `requested_at` |

### MemberRequestTrack

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-request.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useBizMemberRequestStore` (localStorage: `biz-member-requests`) |
| 참조 엔티티 | [RequestHistoryEntry](#requesthistoryentry) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `status` | 状態 | `MemberRequestStatus = 'received' / 'in_progress' / 'on_hold' / 'done' / 'rejected' / 'cancelled' / 'deleted'` | ● | DB 사전 `status` |
| `history` |  | `RequestHistoryEntry[]` | ● |  |
| `completion` |  | `{ at: string; by: string; summary: string }` |  |  |

### MemberSelection

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/member-selection-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EMPTY_MEMBER_SELECTION` (5건) @ `store/member-selection-store.ts` |
| 상태 저장소 | `useMemberSelectionStore` (sessionStorage: `member-nanny-selection`) |
| 참조 엔티티 | [MemberRequestDraft](#memberrequestdraft) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyPreferenceMode` | ナニー希望方式 | `"ranked" \| "fill_priority"` |  | DB 사전 `nanny_preference_mode` |
| `ids` |  | `string[]` | ● |  |
| `date` |  | `string` | ● |  |
| `start` |  | `string` | ● |  |
| `end` |  | `string` | ● |  |
| `skills` |  | `string[]` | ● |  |
| `draft` | 下書き | `MemberRequestDraft` |  | 화면 라벨(공통) |

### Membership

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/person-model.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 차기 DB 후보 (추정) | `memberships` — 일치 컬럼: member_no, status |
| 참조 엔티티 | [Period](#period) |
| 피참조 | [EmployeePersonInfo](#employeepersoninfo) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `companyCode` |  | `string` | ● |  |
| `companyName` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB `memberships.member_no` |
| `status` | 状態 | `MembershipStatus = 'active' / 'pending' / 'suspended' / 'withdrawn'` | ● | DB `memberships.status` |
| `period` |  | `Period` | ● |  |

### MonthGrid

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-calendar.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildTwoMonthGrids()` @ `lib/date-range-picker.ts` |
| 참조 엔티티 | [MonthCell](#monthcell) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `year` |  | `number` | ● |  |
| `month` |  | `number` | ● |  |
| `weeks` |  | `MonthCell[][]` | ● |  |

### NannyRecommendation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 목업 데이터 | `mockRecommendations` (3건) @ `lib/mock-data-ai-agent.ts` |
| 상태 저장소 | `useAiAgentStore` (memory) |
| ID 참조 (추정) | `nannyId` → [AdminNanny](03-order.md#adminnanny).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `matchScore` |  | `number` | ● |  |
| `matchReasons` |  | `string[]` | ● |  |
| `tier` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `skills` |  | `string[]` | ● |  |

### NominationCandidate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-nomination.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `buildNominationCandidates()` @ `lib/member-app-nomination.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |

### NonMemberPerson

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-person.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `NON_MEMBER_PERSONS` (3건) @ `lib/mock-data-person.ts` |
| 참조 엔티티 | [PersonRef](#personref) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `person` |  | `PersonRef` | ● |  |
| `nameKana` |  | `string` | ● |  |
| `phone` |  | `string` | ● |  |
| `source` |  | `'ホテル利用' \| '自治体支援'` | ● |  |
| `firstUseDate` |  | `string` | ● |  |
| `useCount` |  | `number` | ● |  |

### PreferenceProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-preference-match.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `EMPTY_PREFERENCE` (4건) @ `lib/member-preference-match.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `ageBand` | 年齢帯コード | `string` |  | DB 사전 `age_band` |
| `approaches` |  | `string[]` | ● |  |
| `wantsAllergyCare` |  | `boolean` | ● |  |
| `wantsEnglish` |  | `boolean` | ● |  |
| `unmatched` |  | `string[]` | ● |  |

### PreferenceProxyLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/client-profile-card.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildPreferenceProxyChanges()` @ `lib/client-profile-card.ts` |
| ID 참조 (추정) | `mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno<br>`categoryId` → [ProfilingCategory](#profilingcategory).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` | ● |  |
| `categoryId` 🔗 [ProfilingCategory](#profilingcategory).id | サービス区分ID | `ProfilingCategoryId = 'family_structure' / 'childcare_philosophy' / 'schedule_needs' / 'special_requirements' / 'communication_preferences' / 'nanny_preferences'` | ● | DB 사전 `category_id` |
| `categoryLabel` |  | `string` | ● |  |
| `itemId` |  | `string` | ● |  |
| `question` |  | `string` | ● |  |
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### ProfilingCategory

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `PROFILING_CATEGORIES_TEMPLATE` (6건) @ `lib/mock-data-ai-agent.ts` |
| 참조 엔티티 | [ProfilingItem](#profilingitem) |
| 피참조 | [FamilyProfile](#familyprofile) |
| ID로 피참조 (추정) | [ProfilingItem](#profilingitem).categoryId, [PreferenceProxyLogEntry](#preferenceproxylogentry).categoryId — [관계 목록](12-relations.md#profilingcategory-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `ProfilingCategoryId = 'family_structure' / 'childcare_philosophy' / 'schedule_needs' / 'special_requirements' / 'communication_preferences' / 'nanny_preferences'` | ● |  |
| `label` |  | `string` | ● |  |
| `icon` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `items` |  | `ProfilingItem[]` | ● |  |

### ReceiveInput

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/biz-member-request-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 차기 DB 후보 (추정) | `member_change_requests` — 일치 컬럼: received_at, received_by, channel, payload |
| 참조 엔티티 | [MemberChangeRequest](#memberchangerequest) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `memberName` |  | `string` | ● |  |
| `changeType` |  | `string` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `receivedAt` | 受付日時 | `string` | ● | DB `member_change_requests.received_at` |
| `receivedBy` | 受付者 | `string` | ● | DB `member_change_requests.received_by` |
| `channel` | 受付経路区分 | `RequestChannel` | ● | DB `member_change_requests.channel` |
| `requester` |  | `{ kind: RequesterKind; name: string }` |  |  |
| `payload` | 依頼内容 | `MemberChangeRequest['payload']` |  | DB `member_change_requests.payload` |
| `links` |  | `MemberChangeRequest['links']` |  |  |

### RequestPendingAction

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 피참조 | [ServiceRequest](#servicerequest) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `type` |  | `RequestActionType = 'change' / 'cancel' / 'extension'` | ● |  |
| `reason` |  | `string` | ● |  |
| `requestedAt` | 依頼日時 | `string` | ● | DB 사전 `requested_at` |

### RequestThreadMessage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/ai-agent.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 피참조 | [RequestThread](#requestthread) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `sender` |  | `ThreadMessageSender = 'client' / 'concierge'` | ● |  |
| `scope` |  | `'this_request' \| 'other'` | ● |  |
| `category` |  | `ThreadCategory = 'items' / 'pickup' / 'medicine' / 'entry' / 'schedule' / 'other'` |  |  |
| `text` |  | `string` | ● |  |
| `timestamp` |  | `string` | ● |  |

### SilverApp

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/silver-skeleton.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SILVER_APPS` (3건) @ `lib/silver-skeleton.ts` |
| 참조 엔티티 | [SilverSkeletonGroup](#silverskeletongroup) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `SilverAppKey = 'admin' / 'staff' / 'family'` | ● |  |
| `path` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `icon` |  | `string` | ● |  |
| `audience` | 公開先区分 | `string` | ● | DB 사전 `audience` |
| `summary` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `tags` |  | `string[]` | ● |  |
| `asIs` |  | `string[]` | ● |  |
| `groups` |  | `SilverSkeletonGroup[]` | ● |  |

### ThreadCategoryMeta

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/member-app-thread.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `THREAD_CATEGORIES` (6건) @ `lib/member-app-thread.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `icon` |  | `string` | ● |  |
| `hint` |  | `string` | ● |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="finderconstraint"></a>FinderConstraint | key, label, value, source | 코디네이트 | `lib/ai-nanny-finder.ts` |
| <a id="finderpick"></a>FinderPick | staffCode, name, score, reasons, matchReasons, matched, unmet, caution? | 코디네이트 | `lib/ai-nanny-finder.ts` |
| <a id="finderresult"></a>FinderResult | picks, poolSize, excluded | 코디네이트 | `lib/ai-nanny-finder.ts` |
| <a id="nannydiscoverycard"></a>NannyDiscoveryCard | previousTravel?, visits, lastVisit?, weekdayVisits, matchedSkills, preferenceReasons, availability, nearbyHistory? | 사용자 | `lib/member-nanny-discovery.ts` |
| <a id="discoverycandidate"></a>DiscoveryCandidate | nanny, travel?, fit, minutes? | 사용자 | `lib/member-discovery-access.ts` |
| <a id="memberalbumphoto"></a>MemberAlbumPhoto | id, visitId?, odrno?, blobRef, src?, alt, createdAt | 사용자 | `lib/member-album.ts` |
| <a id="memberappserviceoption"></a>MemberAppServiceOption | key, kind, memberTypeCode, label, description, phoneOnly, documentExpiry? | 사용자 | `lib/member-app-services.ts` |
| <a id="memberresourcefile"></a>MemberResourceFile | id, memberNo, name, kind, memo, mimeType, size, createdAt, expires, blob | 사용자 | `lib/member-resource-files.ts` |
| <a id="calendarattention"></a>CalendarAttention | kind, to | 사용자 | `lib/member-calendar-attention.ts` |
| <a id="certificaterequestdetail"></a>CertificateRequestDetail | addressee, purpose, copies | 사용자 | `lib/member-request.ts` |
| <a id="clientsearchtarget"></a>ClientSearchTarget | mbrno, nameSei, nameMei, nameSeiKana, nameMeiKana, phone, station, serviceCategory?, corpName?, branchName? | 코디네이트 | `lib/client-search.ts` |
| <a id="costsplitline"></a>CostSplitLine | payerKind, payerName, amount, note? | 공통UI | `lib/person-model.ts` |
| <a id="finderqueryparser"></a>FinderQueryParser | — | 코디네이트 | `lib/ai-nanny-finder.ts` |
| <a id="interactionevent"></a>InteractionEvent | id, source, at, who, text, link?, suspended?, suspendedScope? | 코디네이트 | `lib/client-interactions.ts` |
| <a id="memberentryloginerrors"></a>MemberEntryLoginErrors | memberNo?, password? | 사용자 | `lib/member-entry-gate.ts` |
| <a id="memberpaymentmethodview"></a>MemberPaymentMethodView | methodLabel, stateLabel, tone, guide, canApply | 사용자 | `lib/member-payment-method.ts` |
| <a id="memberpickuprouteinput"></a>MemberPickupRouteInput | start, via, end | 사용자 | `lib/member-order-bridge.ts` |
| <a id="memberrequestactioninput"></a>MemberRequestActionInput | type, reason | 사용자 | `lib/member-app-request.ts` |
| <a id="nannycardmodel"></a>NannyCardModel | name, photoUrl?, visitsWithYou, qualifications, yearsOfService?, introduction, strengths, matchReasons | 사용자 | `lib/member-app-nanny-card.ts` |
| <a id="nomineeaccess"></a>NomineeAccess | primary, secondary | 사용자 | `lib/member-request-nominee-access.ts` |
| <a id="period"></a>Period | start, end? | DX | `lib/person-model.ts` |
| <a id="quickrequestdraft"></a>QuickRequestDraft | teamName, copiedFromLastRequest | 사용자 | `lib/member-app-quick-request.ts` |
| <a id="rebookdraft"></a>RebookDraft | nannyPreferenceMode?, childNames, careContents, staffNotes, nominatedIds, sourceDateLabel | 사용자 | `lib/member-app-rebook.ts` |
| <a id="relationship"></a>Relationship | kind, counterpart, label?, period | 공통UI | `lib/person-model.ts` |
| <a id="requestapproachprogress"></a>RequestApproachProgress | approached, confirmed | 사용자 | `lib/member-order-bridge.ts` |
| <a id="requestdraftcompanion"></a>RequestDraftCompanion | id, name, nameKana, age, gender | 사용자 | `lib/member-app-request-draft.ts` |
| <a id="requestdraftoption"></a>RequestDraftOption | id, name, quantity, unit, comment | 사용자 | `lib/member-app-request-draft.ts` |
| <a id="servicerequestorderinput"></a>ServiceRequestOrderInput | requestedNannies?, nannyPreferenceMode?, requestedDate, timeSlot, childNames, requirements, note?, memberTypeCode?, coupons?, careLocation?, careContents?, pickupRoute? … (+2) | 사용자 | `lib/member-order-bridge.ts` |
| <a id="timelinestep"></a>TimelineStep | key, label, state, note? | 사용자 | `lib/member-app-request-timeline.ts` |
| <a id="areahistoryorder"></a>AreaHistoryOrder | result? | — | `lib/member-nanny-area-history.ts` |
| <a id="autocancelinfo"></a>AutoCancelInfo | cancelledAt | — | `lib/member-app-auto-cancel.ts` |
| <a id="calendarattentioninput"></a>CalendarAttentionInput | notices, readIds, feedbackCaseIds, visitRecords, clientId, today | — | `lib/member-calendar-attention.ts` |
| <a id="childphotofallback"></a>ChildPhotoFallback | clientId, childName, photoCleared? | — | `lib/member-child-photos.ts` |
| <a id="clientassignnote"></a>ClientAssignNote | id, mbrno, text, by, at | — | `lib/client-assign-notes.ts` |
| <a id="clientorderhistoryrow"></a>ClientOrderHistoryRow | odrno, date, weekday, startTime, endTime, nannyName?, nannyUid?, status | — | `lib/client-order-history.ts` |
| <a id="clientpayment"></a>ClientPayment | memberTypeCode, label, status | — | `lib/client-payment.ts` |
| <a id="clientprofilecard"></a>ClientProfileCard | attentionNote?, nannyPreferences, preferences, hasPreferences, hasContent | — | `lib/client-profile-card.ts` |
| <a id="clientprofilecardcategory"></a>ClientProfileCardCategory | categoryId, label, items | — | `lib/client-profile-card.ts` |
| <a id="clientprofilecarditem"></a>ClientProfileCardItem | label, value, isSelection | — | `lib/client-profile-card.ts` |
| <a id="consentview"></a>ConsentView | state, consentedAt, policyVersion, aiAssist | — | `lib/client-member-portal.ts` |
| <a id="contractevent"></a>ContractEvent | usrno, memberTypeCode, action, at, municipalityCode?, corporateNumber?, applicationStatus? | — | `lib/client-overlay.ts` |
| <a id="corporatedecisionrecord"></a>CorporateDecisionRecord | via?, channel?, reason? | — | `lib/member-request.ts` |
| <a id="dayestimate"></a>DayEstimate | baseYen, roundedMinutes | — | `lib/member-request-estimate.ts` |
| <a id="discoveryslot"></a>DiscoverySlot | date, start, end | — | `lib/member-nanny-discovery.ts` |
| <a id="enrollmentfactrecord"></a>EnrollmentFactRecord | at, by | — | `lib/member-request.ts` |
| <a id="estimateschedulerow"></a>EstimateScheduleRow | date, startTime, endTime | — | `lib/member-request-estimate.ts` |
| <a id="estimatetotal"></a>EstimateTotal | baseYen, hours, days | — | `lib/member-request-estimate.ts` |
| <a id="favoritenannyrow"></a>FavoriteNannyRow | id, name | — | `lib/client-member-portal.ts` |
| <a id="finderqueryparseresult"></a>FinderQueryParseResult | source, fallbackReason? | — | `lib/ai-nanny-finder.ts` |
| <a id="finderqueryresult"></a>FinderQueryResult | constraints, unparsed | — | `lib/ai-nanny-finder.ts` |
| <a id="findervocab"></a>FinderVocab | qualifications, skills, areas | — | `lib/ai-nanny-finder.ts` |
| <a id="funnelinputs"></a>FunnelInputs | enteredAt, routes | — | `lib/member-funnel.ts` |
| <a id="historycalendarmonth"></a>HistoryCalendarMonth | weeks, byDay | — | `lib/client-order-history.ts` |
| <a id="inquiryorderoption"></a>InquiryOrderOption | odrno, label | — | `lib/member-app-inquiry.ts` |
| <a id="interactionsources"></a>InteractionSources | mbrno, adminClientId, talks, linkOverrides, conversations, orders, inquiries, directThreads? | — | `lib/client-interactions.ts` |
| <a id="legacyrequeststate"></a>LegacyRequestState | received?, completions?, enrollments? | — | `lib/member-request.ts` |
| <a id="memberappmembership"></a>MemberAppMembership | label, status | — | `lib/member-app-membership.ts` |
| <a id="memberappserviceclient"></a>MemberAppServiceClient | children | — | `lib/member-app-services.ts` |
| <a id="memberappstopnotice"></a>MemberAppStopNotice | kind, message, contact, hint | — | `lib/member-app-stop-notice.ts` |
| <a id="membercancelinput"></a>MemberCancelInput | reasonCode, note, agreed, attributes? | — | `lib/member-app-request-actions.ts` |
| <a id="membercancelquote"></a>MemberCancelQuote | category, chargePercent | — | `lib/member-app-cancel-rules.ts` |
| <a id="membercarelocationinput"></a>MemberCareLocationInput | kind, place?, otherText?, homeTownAddress? | — | `lib/member-order-bridge.ts` |
| <a id="memberchangedraft"></a>MemberChangeDraft | selection, draft | — | `lib/member-order-change.ts` |
| <a id="memberchangeselection"></a>MemberChangeSelection | date, start, end, ids, nannyPreferenceMode, skills | — | `lib/member-order-change.ts` |
| <a id="membercompanioninput"></a>MemberCompanionInput | name, nameKana, age, gender | — | `lib/member-order-bridge.ts` |
| <a id="memberdirectavailability"></a>MemberDirectAvailability | visible, nannyName?, canSend, closedReason?, phase?, opensAt?, closesAt? | — | `lib/member-app-direct.ts` |
| <a id="memberdocumentdata"></a>MemberDocumentData | title, number, payee, amount, date, dateLabel?, description, lines? | — | `lib/member-service-tools.ts` |
| <a id="memberentryservicedef"></a>MemberEntryServiceDef | = MemberEntryServiceBase & ({ available: true } \| { available: false; lpUrl: string }) | — | `lib/member-entry-content.ts` |
| <a id="memberentrystore"></a>MemberEntryStore | = MemberEntryState | — | `store/member-entry-store.ts` |
| <a id="memberinquirysummary"></a>MemberInquirySummary | total, open, inProgress, ctiThisMonth | — | `lib/client-member-inquiries.ts` |
| <a id="memberinvoicedetailline"></a>MemberInvoiceDetailLine | label, amount | — | `lib/member-invoice-details.ts` |
| <a id="membermoney"></a>MemberMoney | memberNo, memberName?, found, sections | — | `lib/member-money.ts` |
| <a id="membermoneysection"></a>MemberMoneySection | key, label, path, status, summary, lines | — | `lib/member-money.ts` |
| <a id="membermoneysources"></a>MemberMoneySources | roster, incomingPayments, unpaidMembers, receiptRequests, couponPipeline, municipalRows, dunningRules, receivables, corporate | — | `lib/member-money.ts` |
| <a id="memberoptioninput"></a>MemberOptionInput | name, quantity, unit, comment | — | `lib/member-order-bridge.ts` |
| <a id="memberorderchange"></a>MemberOrderChange | edit, memberRequestEdit?, cdnComment?, diffs | — | `lib/member-order-change.ts` |
| <a id="memberrequestcaresummary"></a>MemberRequestCareSummary | location?, careContents, note? | — | `lib/member-request-care-summary.ts` |
| <a id="memberrequestdraft"></a>MemberRequestDraft | origin, childNames, careLocation, otherLocation, placeId, careContents, extraSchedules, options, couponName, couponCount, staffNotes, companions … (+4) | — | `lib/member-app-request-draft.ts` |
| <a id="memberrequestrow"></a>MemberRequestRow | = MemberChangeRequest & MemberRequestTrack | — | `lib/member-request.ts` |
| <a id="memberrequeststatusdisplay"></a>MemberRequestStatusDisplay | label, detail, variant, secondaryLabel? | — | `lib/member-app-request.ts` |
| <a id="memberrequestsummary"></a>MemberRequestSummary | label, variant, detail? | — | `lib/member-app-request.ts` |
| <a id="membershipcertificatedata"></a>MembershipCertificateData | memberNo, name, joinedOn, membership, issuedOn | — | `lib/member-service-tools.ts` |
| <a id="membersidebarnavitem"></a>MemberSidebarNavItem | key | — | `lib/member-app-nav.ts` |
| <a id="memberviewlogentry"></a>MemberViewLogEntry | mbrno, clientName, by, at | — | `lib/member-view-mode.ts` |
| <a id="membervisitorder"></a>MemberVisitOrder | odrno, orderDate, startTime, endTime, receivedAt, assignedNannyName?, result? | — | `lib/member-visit-view.ts` |
| <a id="membervisitview"></a>MemberVisitView | careReport?, odrno, orderKind, nannyName, scheduledFrom, scheduledTo, workedLabel, actualFrom?, actualTo?, delayReason, messageToCustomer, reported | — | `lib/member-visit-view.ts` |
| <a id="monthcell"></a>MonthCell | date, inMonth | — | `lib/client-calendar.ts` |
| <a id="municipalrowlike"></a>MunicipalRowLike | memberNo, municipalityName, municipalYen, memberYen, useDay | — | `lib/member-money.ts` |
| <a id="nannysearchfields"></a>NannySearchFields | name, qualifications, skills | — | `lib/member-nanny-search.ts` |
| <a id="nearbycarehistory"></a>NearbyCareHistory | area, has | — | `lib/member-nanny-area-history.ts` |
| <a id="nextbookingdateparts"></a>NextBookingDateParts | iso, month, day, weekday | — | `lib/member-next-booking-view.ts` |
| <a id="nextbookingview"></a>NextBookingView | date, dateText, spokenDate, time, timeFormatted | — | `lib/member-next-booking-view.ts` |
| <a id="ordercareplacerow"></a>OrderCarePlaceRow | careLocation, place?, lastOrderDate, orderCount | — | `lib/client-care-places.ts` |
| <a id="orderdatetimecheck"></a>OrderDateTimeCheck | error?, warning? | — | `lib/member-app-order-rules.ts` |
| <a id="parsedmembercustomerrequest"></a>ParsedMemberCustomerRequest | note, requirements, careContents, companionRequest? | — | `lib/member-order-change.ts` |
| <a id="personref"></a>PersonRef | personId, displayName | — | `lib/person-model.ts` |
| <a id="placeeditcontext"></a>PlaceEditContext | others?, original?, effectiveFrom? | — | `lib/member-app-places.ts` |
| <a id="preferencenanny"></a>PreferenceNanny | qualifications, skills, trainings, experiences, ageBand | — | `lib/member-preference-match.ts` |
| <a id="publicnanny"></a>PublicNanny | newNanny? | — | `lib/member-nanny-discovery.ts` |
| <a id="ratecardrow"></a>RateCardRow | contractorId, name, url? | — | `lib/member-resources.ts` |
| <a id="requestcontractoption"></a>RequestContractOption | memberTypeCode, label, planLabel, phoneOnly, pendingApproval | — | `lib/member-request-contract.ts` |
| <a id="requesthistoryentry"></a>RequestHistoryEntry | at, by, from, to, note? | — | `lib/member-request.ts` |
| <a id="requestrelation"></a>RequestRelation | key, label, action, to?, note | — | `lib/member-request-relations.ts` |
| <a id="requestrelationoptions"></a>RequestRelationOptions | invoiceReady? | — | `lib/member-request-relations.ts` |
| <a id="requesttimeparts"></a>RequestTimeParts | hour, minute, offStep, unreadable | — | `lib/member-app-order-rules.ts` |
| <a id="restoredrequestdraft"></a>RestoredRequestDraft | childNames? | — | `lib/member-app-request-draft.ts` |
| <a id="savedplaceerrors"></a>SavedPlaceErrors | label?, kind?, address?, nearestStation?, effectiveFrom? | — | `lib/member-app-places.ts` |
| <a id="silverskeletongroup"></a>SilverSkeletonGroup | key, title, items | — | `lib/silver-skeleton.ts` |
| <a id="silverskeletonitem"></a>SilverSkeletonItem | name, childcare, silver, status | — | `lib/silver-skeleton.ts` |
| <a id="splitrequests"></a>SplitRequests | upcoming, past | — | `lib/member-app-request-list.ts` |
| <a id="sponsor"></a>Sponsor | kind, name | — | `lib/person-model.ts` |
| <a id="timelinestepperwindow"></a>TimelineStepperWindow | steps, centerKey, moreBefore, moreAfter | — | `lib/member-app-request-timeline.ts` |
| <a id="usualpreferenceview"></a>UsualPreferenceView | line, station, windows, skills, hasAny | — | `lib/client-member-portal.ts` |
| <a id="withdrawalprecheck"></a>WithdrawalPrecheck | key, label, action | — | `lib/member-withdrawal.ts` |
| <a id="withdrawalprecheckinput"></a>WithdrawalPrecheckInput | unpaidYen, futureOrders | — | `lib/member-withdrawal.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="calendarattentionkind"></a>CalendarAttentionKind | `report-unread` / `feedback-missing` | `lib/member-calendar-attention.ts` |
| <a id="conciergemood"></a>ConciergeMood | `idle` / `thinking` / `listening` / `reconnect` | `lib/concierge-mood.ts` |
| <a id="consentscope"></a>ConsentScope | `member` / `nanny` | `store/consent-store.ts` |
| <a id="consentviewstate"></a>ConsentViewState | `valid` / `outdated` / `none` | `lib/client-member-portal.ts` |
| <a id="contractrolekind"></a>ContractRoleKind | `contractor` / `arranger` / `recipient` / `payer` | `lib/person-model.ts` |
| <a id="entitlementscope"></a>EntitlementScope | `corporate` / `employee` / `child` | `lib/person-model.ts` |
| <a id="funnelroute"></a>FunnelRoute | `LINE` / `窓口受付` / `電話` / `WEB` / `アプリ` / `メール` / `MyPage` / `—` | `lib/member-funnel.ts` |
| <a id="funnelstagekey"></a>FunnelStageKey | `inquiry` / `visited` / `corp-pending` / `idpass` / `registered` / `mypage` / `paid` / `suspended` / `withdrawn` | `lib/member-funnel.ts` |
| <a id="interactionsource"></a>InteractionSource | `lineworks` / `ai-agent` / `order-intake` / `inquiry` / `direct` | `lib/client-interactions.ts` |
| <a id="memberappservicekind"></a>MemberAppServiceKind | `standard` / `premium` / `corporate` / `kyotaku` / `tokyo-bs-taiki` / `tokyo-bs-ichiji` | `lib/member-app-services.ts` |
| <a id="memberappstopkind"></a>MemberAppStopKind | `forced-suspension` / `suspension` / `withdrawal` / `phone-only` | `lib/member-app-stop-notice.ts` |
| <a id="memberentryservice"></a>MemberEntryService | `nanny` | `lib/member-entry-gate.ts` |
| <a id="memberentrystep"></a>MemberEntryStep | `login` / `services` / `contracts` | `lib/member-entry-gate.ts` |
| <a id="membermoneysectionkey"></a>MemberMoneySectionKey | `invoice` / `payment` / `receipt` / `coupon` / `municipal` / `dunning` / `corporate` | `lib/member-money.ts` |
| <a id="membermoneystatus"></a>MemberMoneyStatus | `none` / `ok` / `attention` | `lib/member-money.ts` |
| <a id="membernavkey"></a>MemberNavKey | `home` / `nannies` / `requests` / `direct` / `reports` / `menu` | `lib/member-app-nav.ts` |
| <a id="membernoticekind"></a>MemberNoticeKind | `confirmed` / `report` / `reply` / `autoCancel` / `announcement` / `received` / `cancelled` / `policy` | `lib/member-app-notice.ts` |
| <a id="memberrequeststatus"></a>MemberRequestStatus | `received` / `in_progress` / `on_hold` / `done` / `rejected` / `cancelled` / `deleted` | `lib/member-request.ts` |
| <a id="memberrequeststatusvariant"></a>MemberRequestStatusVariant | `success` / `warning` / `danger` / `neutral` / `info` | `lib/member-app-request.ts` |
| <a id="memberrequesttype"></a>MemberRequestType | `info_change` / `address_change` / `add_child` / `suspend` / `withdraw` / `payment_method_change` / `data_deletion` / `new_registration` / `corporate_enrollment` / `corporate_member_leave` / `corporate_member_suspend` / `corporate_member_resume` / `join_status_change` / `certificate` / `nanny_notice` / `other` | `lib/member-request.ts` |
| <a id="membershipstatus"></a>MembershipStatus | `active` / `pending` / `suspended` / `withdrawn` | `lib/person-model.ts` |
| <a id="membertype"></a>MemberType | `regular` / `premium` / `corporate` | `types/ai-agent.ts` |
| <a id="memberviewmode"></a>MemberViewMode | `member` / `cdn-readonly` | `lib/member-view-mode.ts` |
| <a id="navbadgekind"></a>NavBadgeKind | `unread` / `unanswered` / `awaitingReply` | `lib/member-app-nav.ts` |
| <a id="paymentstatus"></a>PaymentStatus | `ok` / `processing` / `unpaid` / `registration-required` | `lib/client-payment.ts` |
| <a id="profilingcategoryid"></a>ProfilingCategoryId | `family_structure` / `childcare_philosophy` / `schedule_needs` / `special_requirements` / `communication_preferences` / `nanny_preferences` | `types/ai-agent.ts` |
| <a id="relationshipkind"></a>RelationshipKind | `parent-child` / `spouse` / `employment` / `other` | `lib/person-model.ts` |
| <a id="requestactiontype"></a>RequestActionType | `change` / `cancel` / `extension` | `types/ai-agent.ts` |
| <a id="requestcarelocation"></a>RequestCareLocation | `自宅` / `実家` / `その他` | `lib/member-app-request-draft.ts` |
| <a id="requestchannel"></a>RequestChannel | `app` / `hp_inquiry` / `phone_cdn` / `phone_transcosmos` / `nanny_relay` / `corporate_portal` / `email` / `chat` / `spreadsheet` / `cdn` / `office` / `nanny_app` | `lib/member-request.ts` |
| <a id="requesterkind"></a>RequesterKind | `member` / `coordinator` / `vendor` / `nanny` / `corporate` | `lib/member-request.ts` |
| <a id="requestrelationkey"></a>RequestRelationKey | `direct` / `report` / `invoice` | `lib/member-request-relations.ts` |
| <a id="requeststageart"></a>RequestStageArt | `matching` / `arrival` | `lib/member-app-request-stage-art.ts` |
| <a id="requeststatustab"></a>RequestStatusTab | `open` / `received` / `in_progress` / `on_hold` / `done` / `closed` / `deleted` / `all` | `lib/member-request.ts` |
| <a id="resourcekind"></a>ResourceKind | `map` / `medication` / `other` | `lib/member-resource-files.ts` |
| <a id="servicerequeststatus"></a>ServiceRequestStatus | `pending` / `confirmed` / `in_progress` / `completed` / `cancelled` | `types/ai-agent.ts` |
| <a id="silverappkey"></a>SilverAppKey | `admin` / `staff` / `family` | `lib/silver-skeleton.ts` |
| <a id="silveritemstatus"></a>SilverItemStatus | `shared` / `adjust` / `hearing` | `lib/silver-skeleton.ts` |
| <a id="sponsorkind"></a>SponsorKind | `corporate` / `municipal` / `facility` | `lib/person-model.ts` |
| <a id="threadcategory"></a>ThreadCategory | `items` / `pickup` / `medicine` / `entry` / `schedule` / `other` | `lib/member-app-thread.ts` |
| <a id="threadmessagesender"></a>ThreadMessageSender | `client` / `concierge` | `types/ai-agent.ts` |
| <a id="threadscope"></a>ThreadScope | `this_request` / `other` | `lib/member-app-thread.ts` |
| <a id="timelinestepstate"></a>TimelineStepState | `done` / `current` / `upcoming` / `terminal` | `lib/member-app-request-timeline.ts` |
| <a id="transitionactor"></a>TransitionActor | `biz` / `requester` | `lib/member-request.ts` |
| <a id="withdrawalkind"></a>WithdrawalKind | `suspend` / `withdraw` | `lib/member-withdrawal.ts` |
