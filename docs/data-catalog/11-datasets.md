# 목업 데이터셋·상수

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

목업이 화면에 표시하는 견본 데이터, 마스터 상수, 라벨 맵입니다. "건수"는 소스의 리터럴 요소 수입니다(계산으로 만드는 것은 —).

## 회원·가족 (ユーザー/会員)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `EMPTY_CHILD_TAG_DRAFTS` | object | 3 | `ChildTagDrafts` | `lib/child-tag-drafts.ts` |
| `CLIENT_STATUS_FILTER_OPTIONS` | computed | — | `readonly { value: MembershipStatus; label: string }[]` | `lib/client-filters.ts` |
| `CLIENT_CATEGORY_FILTER_OPTIONS` | computed | — | `readonly { value: ServiceCategoryCode; label: string }[]` | `lib/client-filters.ts` |
| `INTERACTION_SOURCE_LABEL` | object | 5 | `Record<InteractionSource, string>` | `lib/client-interactions.ts` |
| `PAYMENT_STATUS_LABEL` | object | 4 | `Record<PaymentStatus, string>` | `lib/client-payment.ts` |
| `buildPreferenceProxyChanges()` | generator | — | `{ updated: FamilyProfile; entries: PreferenceProxyLogEntry[] }` | `lib/client-profile-card.ts` |
| `buildContractServiceLines()` | generator | — | `ContractServiceLine[]` | `lib/client-summary.ts` |
| `CONCIERGE_EXAMPLES` | array | 5 | `readonly ConciergeExample[]` | `lib/concierge-replies.ts` |
| `CONCIERGE_FALLBACK_REPLY` | computed | — | — | `lib/concierge-replies.ts` |
| `CANCEL_REASON_OPTIONS` | array | 5 | `CancelReasonOption[]` | `lib/member-app-cancel-rules.ts` |
| `MEMBER_NAV_ITEMS` | array | 6 | `MemberNavItem[]` | `lib/member-app-nav.ts` |
| `MEMBER_MENU_MAIN_ITEMS` | computed | — | `MemberNavItem[]` | `lib/member-app-nav.ts` |
| `NAV_BADGE_LABEL` | object | 3 | `Record<NavBadgeKind, string>` | `lib/member-app-nav.ts` |
| `MEMBER_MY_PAGE_ITEMS` | array | 6 | `NavItem[]` | `lib/member-app-nav.ts` |
| `MEMBER_MENU_GROUPS` | array | 3 | `NavGroup[]` | `lib/member-app-nav.ts` |
| `MEMBER_SIDEBAR_NAV_ITEMS` | computed | — | `MemberSidebarNavItem[]` | `lib/member-app-nav.ts` |
| `MEMBER_SIDEBAR_GROUPS` | array | 3 | `NavGroup[]` | `lib/member-app-nav.ts` |
| `buildNominationCandidates()` | generator | — | `NominationCandidate[]` | `lib/member-app-nomination.ts` |
| `buildMemberNotices()` | generator | — | `MemberNotice[]` | `lib/member-app-notice.ts` |
| `REQUEST_HOUR_OPTIONS` | computed | — | `readonly string[]` | `lib/member-app-order-rules.ts` |
| `REQUEST_MINUTE_OPTIONS` | computed | — | `readonly string[]` | `lib/member-app-order-rules.ts` |
| `CARE_CONTENT_OPTIONS` | array | 12 | `CareContentType[]` | `lib/member-app-rebook.ts` |
| `TIMELINE_STEP_ORDER` | array | 7 | — | `lib/member-app-request-timeline.ts` |
| `MEMBER_APP_SERVICE_DEFS` | array | 6 | `readonly MemberAppServiceDef[]` | `lib/member-app-services.ts` |
| `MEMBER_APP_TERMS` | object | 16 | — | `lib/member-app-terms.ts` |
| `MEMBER_FORBIDDEN_TERMS` | array | 6 | `readonly ForbiddenTerm[]` | `lib/member-app-terms.ts` |
| `THREAD_CATEGORIES` | object | 6 | `Record<ThreadCategory, ThreadCategoryMeta>` | `lib/member-app-thread.ts` |
| `THREAD_SCOPE_LABEL` | object | 2 | `Record<ThreadScope, string>` | `lib/member-app-thread.ts` |
| `CHILD_MOOD_LABEL` | object | 3 | `Record<'good' \| 'normal' \| 'fussy', string>` | `lib/member-app-visit.ts` |
| `MEMBER_AVATARS` | array | 8 | `readonly MemberAvatar[]` | `lib/member-avatars.ts` |
| `CHILD_PHOTO_SAMPLES` | computed | — | `readonly ChildPhotoSample[]` | `lib/member-child-photos.ts` |
| `CHILD_PHOTO_ICONS` | computed | — | — | `lib/member-child-photos.ts` |
| `CHILD_GENDER_LABEL` | object | 3 | — | `lib/member-child-rules.ts` |
| `CHILD_FEE_CONFIRM_LINES` | array | 2 | — | `lib/member-child-rules.ts` |
| `MEMBER_ENTRY_SERVICES` | array | 3 | `readonly MemberEntryServiceDef[]` | `lib/member-entry-content.ts` |
| `MEMBER_ENTRY_CONTRACT_EXAMPLES` | array | 4 | `readonly MemberEntryContractExample[]` | `lib/member-entry-content.ts` |
| `MEMBER_ENTRY_INITIAL_STATE` | object | 3 | `MemberEntryState` | `lib/member-entry-gate.ts` |
| `MEMBER_ENTRY_COMPLETED_STATE` | object | 3 | `MemberEntryState` | `lib/member-entry-gate.ts` |
| `MEMBER_ENTRY_COMPLETED_STORAGE_VALUE` | computed | — | — | `lib/member-entry-gate.ts` |
| `MEMBER_FEEDBACK_STATUS_LABEL` | object | 3 | `Record<MemberFeedbackStatus, string>` | `lib/member-followup-status.ts` |
| `FUNNEL_STAGES` | array | 9 | `FunnelStage[]` | `lib/member-funnel.ts` |
| `MAINLINE_STAGES` | array | 6 | `FunnelStageKey[]` | `lib/member-funnel.ts` |
| `buildFunnelRows()` | generator | — | `FunnelRow[]` | `lib/member-funnel.ts` |
| `EXECUTABLE_CHANGE_TYPES` | array | 9 | — | `lib/member-info-change.ts` |
| `MEMBER_MONEY_SECTION_LABEL` | object | 7 | `Record<MemberMoneySectionKey, string>` | `lib/member-money.ts` |
| `MEMBER_MONEY_SECTION_PATH` | object | 7 | `Record<MemberMoneySectionKey, string>` | `lib/member-money.ts` |
| `NEARBY_CARE_DEMO_AREAS` | object | 7 | `Readonly<Record<number, readonly string[]>>` | `lib/member-nanny-area-history.ts` |
| `MEMBER_NANNY_ROSTER` | array | 2 | — | `lib/member-nanny-roster.ts` |
| `SERVICE_KIND_ICON` | object | 6 | `Record<MemberAppServiceKind, string>` | `lib/member-order-card.ts` |
| `REQUEST_SUMMARY_TONE` | object | 5 | `Record<MemberRequestStatusVariant, BadgeTone>` | `lib/member-order-card.ts` |
| `RELATION_CHIP` | object | 4 | `Record<'feedback' \| RequestRelationKey, { icon: string; text: string }>` | `lib/member-order-card.ts` |
| `AGE_BAND_LABELS` | array | 4 | — | `lib/member-preference-match.ts` |
| `APPROACH_TO_TERMS` | object | 4 | `Record<string, string[]>` | `lib/member-preference-match.ts` |
| `ALLERGY_TERMS` | array | 2 | — | `lib/member-preference-match.ts` |
| `ENGLISH_TERMS` | array | 2 | — | `lib/member-preference-match.ts` |
| `EMPTY_PREFERENCE` | object | 4 | `PreferenceProfile` | `lib/member-preference-match.ts` |
| `MEMBER_REQUEST_TYPE_LABEL` | object | 16 | `Record<MemberRequestType, string>` | `lib/member-request.ts` |
| `REQUEST_CHANNEL_LABEL` | object | 12 | `Record<RequestChannel, string>` | `lib/member-request.ts` |
| `MEMBER_REQUEST_STATUS_LABEL` | object | 7 | `Record<MemberRequestStatus, string>` | `lib/member-request.ts` |
| `STAFF_REQUEST_CHANGE_TYPES` | array | 7 | `readonly string[]` | `lib/member-request.ts` |
| `MEMBER_APP_REQUEST_KINDS` | array | 11 | `readonly { changeType: string; label: string; noteLabel: string; noteRequired: …` | `lib/member-request.ts` |
| `MEMBER_FACING_STATUS_LABEL` | object | 7 | `Record<MemberRequestStatus, string>` | `lib/member-request.ts` |
| `REQUEST_STATUS_TAB_LABEL` | object | 8 | `Record<RequestStatusTab, string>` | `lib/member-request.ts` |
| `NANNY_NOTICE_KIND_LABEL` | object | 3 | `Record<NannyNoticeDetail['noticeKind'], string>` | `lib/member-request.ts` |
| `RESOURCE_KIND_LABEL` | object | 3 | `Record<ResourceKind, string>` | `lib/member-resource-files.ts` |
| `RESOURCE_KINDS` | array | 3 | `readonly ResourceKind[]` | `lib/member-resource-files.ts` |
| `RATE_CARD_URL_BY_CONTRACTOR` | computed | — | `Readonly<Record<string, string>>` | `lib/member-resources.ts` |
| `ORDER_KIND_LABEL` | object | 3 | — | `lib/member-visit-view.ts` |
| `PROFILING_CATEGORIES_TEMPLATE` | array | 6 | `Omit<ProfilingCategory, 'items'>[]` | `lib/mock-data-ai-agent.ts` |
| `mockFamilyProfiles` | array | 2 | `FamilyProfile[]` | `lib/mock-data-ai-agent.ts` |
| `mockConversations` | array | 1 | `Conversation[]` | `lib/mock-data-ai-agent.ts` |
| `mockServiceRequests` | array | 11 | `ServiceRequest[]` | `lib/mock-data-ai-agent.ts` |
| `mockRecommendations` | array | 3 | `NannyRecommendation[]` | `lib/mock-data-ai-agent.ts` |
| `mockClientProfilingOverviews` | array | 7 | `ClientProfilingOverview[]` | `lib/mock-data-ai-agent.ts` |
| `mockVisitRecords` | array | 5 | `VisitRecord[]` | `lib/mock-data-ai-agent.ts` |
| `mockNannyLetters` | array | 4 | `NannyLetter[]` | `lib/mock-data-ai-agent.ts` |
| `FAMILY_CARE_COMPANY` | object | 2 | — | `lib/mock-data-person.ts` |
| `NON_MEMBER_PERSONS` | array | 3 | `NonMemberPerson[]` | `lib/mock-data-person.ts` |
| `PRIOR_GUEST_EPISODES` | object | 1 | `Record<string, { date: string; service: string; note: string }[]>` | `lib/mock-data-person.ts` |
| `RELATIONSHIP_KIND_LABEL` | object | 4 | `Record<RelationshipKind, string>` | `lib/person-model.ts` |
| `MEMBERSHIP_STATUS_LABEL` | object | 4 | `Record<MembershipStatus, string>` | `lib/person-model.ts` |
| `CONTRACT_ROLE_LABEL` | object | 4 | `Record<ContractRoleKind, string>` | `lib/person-model.ts` |
| `SPONSOR_KIND_LABEL` | object | 3 | `Record<SponsorKind, string>` | `lib/person-model.ts` |
| `ENTITLEMENT_SCOPE_LABEL` | object | 3 | `Record<EntitlementScope, string>` | `lib/person-model.ts` |
| `ENTITLEMENT_UNIT_LABEL` | object | 3 | `Record<Entitlement['unit'], string>` | `lib/person-model.ts` |
| `SILVER_STATUS_LABEL` | object | 3 | `Record<SilverItemStatus, string>` | `lib/silver-skeleton.ts` |
| `SILVER_POSITIONING` | array | 3 | `string[]` | `lib/silver-skeleton.ts` |
| `SILVER_APPS` | array | 3 | `SilverApp[]` | `lib/silver-skeleton.ts` |
| `EMPTY_DISCOVERY` | object | 2 | `DiscoveryState` | `store/member-nanny-favorites-store.ts` |
| `EMPTY_MEMBER_SELECTION` | object | 5 | `MemberSelection` | `store/member-selection-store.ts` |

## 내니·스태프 (ナニー/ワーカー)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `NANNY_APP_OWN_ORDERS` | computed | — | `CooSysOrder[]` | `lib/mock-data-nanny-app.ts` |
| `NANNY_APP_SEED_APPROACHES` | computed | — | `{ odrno: string; at: string }[]` | `lib/mock-data-nanny-app.ts` |
| `NANNY_APP_SEED_NG` | array | 3 | `NannyNgEntry[]` | `lib/mock-data-nanny-app.ts` |
| `NANNY_COURSES` | array | 8 | `NannyCourse[]` | `lib/mock-data-nanny-training.ts` |
| `FUNNEL_STAGES` | array | 8 | `{ id: FunnelStage; label: string; color: string }[]` | `lib/mock-data-recruiting.ts` |
| `recruitingFunnel` | object | 8 | `Record<FunnelStage, number>` | `lib/mock-data-recruiting.ts` |
| `channelStats` | array | 5 | `ChannelStats[]` | `lib/mock-data-recruiting.ts` |
| `interviewers` | array | 4 | `Interviewer[]` | `lib/mock-data-recruiting.ts` |
| `monthlyTrend` | array | 6 | `MonthlyTrend[]` | `lib/mock-data-recruiting.ts` |
| `activeApplicants` | array | 7 | `Applicant[]` | `lib/mock-data-recruiting.ts` |
| `RISK_LEVEL_CONFIG` | object | 5 | `Record<RetentionRiskLevel, { label: string; color: string; bg: string; threshol…` | `lib/mock-data-retention.ts` |
| `nannyRetentionRisks` | array | 7 | `NannyRetentionRisk[]` | `lib/mock-data-retention.ts` |
| `mockProfile` | object | 10 | `NannyProfile` | `lib/mock-data.ts` |
| `mockLetters` | array | 5 | `Letter[]` | `lib/mock-data.ts` |
| `mockVoices` | array | 3 | `CustomerVoice[]` | `lib/mock-data.ts` |
| `mockCompanyNews` | array | 4 | `CompanyNews[]` | `lib/mock-data.ts` |
| `mockKpiData` | array | 4 | `KpiData[]` | `lib/mock-data.ts` |
| `mockWeeklyChart` | array | 12 | `ChartDataPoint[]` | `lib/mock-data.ts` |
| `mockDonutData` | array | 4 | `DonutSegment[]` | `lib/mock-data.ts` |
| `mockAlerts` | array | 3 | `Alert[]` | `lib/mock-data.ts` |
| `mockUploadResult` | object | 4 | `UploadResult` | `lib/mock-data.ts` |
| `mockDataByPeriod` | object | 4 | `Record<DateFilterPeriod, KpiDataSet>` | `lib/mock-data.ts` |
| `URGENT_ALLOWANCE_FROM` | object | 2 | — | `lib/nanny-app-board.ts` |
| `NANNY_TABS` | array | 5 | `NannyTab[]` | `lib/nanny-app-nav.ts` |
| `NANNY_MENU_MAIN_ITEMS` | computed | — | `NannyTab[]` | `lib/nanny-app-nav.ts` |
| `WORK_SEGMENTS` | array | 4 | `WorkSegment[]` | `lib/nanny-app-nav.ts` |
| `MENU_SUB_PATHS` | array | 14 | — | `lib/nanny-app-nav.ts` |
| `buildNannyNotices()` | generator | — | `NannyNotice[]` | `lib/nanny-app-notice.ts` |
| `buildResolvedOffers()` | generator | — | `ResolvedOffer[]` | `lib/nanny-app-offer.ts` |
| `buildMyOrderList()` | generator | — | `MyOrderList` | `lib/nanny-app-orders.ts` |
| `DELAY_REASONS` | array | 4 | — | `lib/nanny-app-result.ts` |
| `SELF_RATING_POINTS` | array | 3 | — | `lib/nanny-app-result.ts` |
| `SELF_RATING_GRADES` | array | 3 | — | `lib/nanny-app-result.ts` |
| `CARE_CONTENTS` | array | 8 | — | `lib/nanny-app-result.ts` |
| `IMPRESSIONS` | array | 3 | — | `lib/nanny-app-result.ts` |
| `ADVANCE_KINDS` | array | 3 | — | `lib/nanny-app-result.ts` |
| `ORDER_STATE_META` | object | 5 | `Record<NannyOrderState, OrderStateMeta>` | `lib/nanny-app-status.ts` |
| `ORDER_ATTRIBUTE_META` | object | 1 | `Record<NannyOrderAttribute, OrderStateMeta>` | `lib/nanny-app-status.ts` |
| `buildUrgentList()` | generator | — | `UrgentItem[]` | `lib/nanny-app-urgent.ts` |
| `EMPTY_BOARD_SEARCH` | object | 11 | `BoardSearchFilters` | `lib/nanny-board-search.ts` |
| `DIRECT_EXTENSION_CHOICES` | array | 3 | — | `lib/nanny-direct.ts` |
| `DISASTER_STATUS_OPTIONS` | array | 3 | — | `lib/nanny-disaster.ts` |
| `NANNY_HELP` | array | 5 | keys: id, title, keywords, text | `lib/nanny-help.ts` |
| `PAYSLIP_LINE_KIND_LABEL` | object | 3 | `Record<PayslipLineKind, string>` | `lib/nanny-payslip.ts` |
| `buildPaySlips()` | generator | — | `PaySlip[]` | `lib/nanny-payslip.ts` |
| `FOLLOW_UP_STATUS_LABEL` | object | 3 | `Record<FollowUpStatus, string>` | `lib/nanny-rating-alert.ts` |
| `NANNY_NOTIF_KEYS` | array | 6 | — | `lib/nanny-settings.ts` |
| `NANNY_NOTIFICATION_CHANNELS` | array | 2 | — | `lib/nanny-settings.ts` |
| `DEFAULT_NANNY_NOTIF_SETTINGS` | object | 6 | `NannyNotifSettings` | `lib/nanny-settings.ts` |
| `LINE_STATIONS` | object | 6 | `Record<string, string[]>` | `lib/nanny-travel.ts` |
| `NANNY_WORK_SORT_LABELS` | object | 4 | `Record<NannyWorkSort, string>` | `lib/nanny-work-list.ts` |
| `EMPTY_OFFER_LIST_FILTERS` | object | 4 | `OfferListFilters` | `lib/nanny-work-list.ts` |
| `WAGE_TARGET_GROUP_LABEL` | object | 4 | `Record<WageTargetGroup, string>` | `lib/wage-revision.ts` |
| `GRADE_LADDER` | array | 6 | `readonly GradeStep[]` | `lib/worker-grade.ts` |
| `DEMO_TRAVEL` | computed | — | `Record<number, NannyTravelProfile>` | `store/nanny-travel-store.ts` |

## 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `ASSIGN_PROCESS_OPTIONS` | array | 3 | — | `lib/assign-status.ts` |
| `ASSIGN_RESULT_OPTIONS` | array | 3 | — | `lib/assign-status.ts` |
| `ASSIGN_METHOD_OPTIONS` | array | 2 | — | `lib/assign-status.ts` |
| `buildAssignStatusRows()` | generator | — | `AssignStatusRow[]` | `lib/assign-status.ts` |
| `buildAutoActivities()` | generator | — | `AutoActivity[]` | `lib/auto-activity.ts` |
| `CALENDAR_DERIVATION_LABEL` | object | 6 | `Record<CalendarDerivation, string>` | `lib/biz-calendar.ts` |
| `buildCdnOrders()` | generator | — | `CooSysOrder[]` | `lib/cdn-order-bridge.ts` |
| `IRREGULAR_CATEGORY_LABEL` | object | 5 | `Record<IrregularCategory, string>` | `lib/irregular-case.ts` |
| `IRREGULAR_STATUS_LABEL` | object | 3 | `Record<IrregularStatus, string>` | `lib/irregular-case.ts` |
| `IRREGULAR_TONE` | object | 6 | — | `lib/irregular-tone.ts` |
| `REASON_PRIORITY` | object | 6 | — | `lib/match-reasons.ts` |
| `buildMatchReasons()` | generator | — | `MatchReason[]` | `lib/match-reasons.ts` |
| `buildMatchingCandidates()` | generator | — | `MatchingCandidate[]` | `lib/matching-candidates.ts` |
| `buildRecommendations()` | generator | — | `WeightRecommendation[]` | `lib/matching-recommendation.ts` |
| `TRIAL_DAY_OPTIONS` | array | 3 | — | `lib/matching-trial.ts` |
| `DEFAULT_WEIGHTS` | object | 5 | `MatchingWeights` | `lib/matching-weights.ts` |
| `WEIGHT_AXES` | array | 5 | `{ key: keyof MatchingWeights; label: string; description: string }[]` | `lib/matching-weights.ts` |
| `mockOrders` | array | 8 | `MatchingOrder[]` | `lib/mock-data-admin.ts` |
| `ADMIN_MANAGED_NANNY_BASE` | array | 7 | `CooSysNanny[]` | `lib/mock-data-admin.ts` |
| `mockAdminNannies` | computed | — | `AdminNanny[]` | `lib/mock-data-admin.ts` |
| `mockAdminClients` | array | 7 | `AdminClient[]` | `lib/mock-data-admin.ts` |
| `mockTrainingCourses` | array | 5 | `TrainingCourse[]` | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | array | 7 | `TrainingEnrollment[]` | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | array | 6 | `AdminVoice[]` | `lib/mock-data-admin.ts` |
| `mockEnrichedVoices` | array | 9 | `EnrichedVoice[]` | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | array | 4 | `ApprovedTestimonial[]` | `lib/mock-data-admin.ts` |
| `CHANNEL_LABEL` | object | 4 | `Record<PublishChannel, { label: string; icon: string; tone: BadgeTone; color: s…` | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | array | 4 | `PublishedContent[]` | `lib/mock-data-admin.ts` |
| `ORDER_STATUS_LABEL` | object | 22 | `Record<OrderStatus, string>` | `lib/mock-data-coosys.ts` |
| `ORDER_TAB_LABEL` | object | 11 | `Record<OrderTab, string>` | `lib/mock-data-coosys.ts` |
| `NANNY_RANK_LABEL` | object | 7 | `Record<NannyRank, string>` | `lib/mock-data-coosys.ts` |
| `COMPATIBILITY_LABEL` | object | 5 | `Record<Compatibility, string>` | `lib/mock-data-coosys.ts` |
| `SERVICE_CATEGORY_LABEL` | object | 9 | `Record<ServiceCategory, string>` | `lib/mock-data-coosys.ts` |
| `RECEIVED_METHODS` | array | 6 | `ReceivedMethod[]` | `lib/mock-data-coosys.ts` |
| `OPERATIONAL_ORDER_KIND_LABEL` | object | 4 | `Record<OperationalOrderKind, string>` | `lib/mock-data-coosys.ts` |
| `STATIONS` | array | 20 | — | `lib/mock-data-coosys.ts` |
| `STATION_ADDRESS` | object | 20 | `Record<string, { pref: string; area: string; postalPrefix: string }>` | `lib/mock-data-coosys.ts` |
| `NANNY_BRANCHES` | array | 3 | — | `lib/mock-data-coosys.ts` |
| `COOSYS_NANNIES` | computed | — | `CooSysNanny[]` | `lib/mock-data-coosys.ts` |
| `COOSYS_BRANCHES` | array | 4 | — | `lib/mock-data-coosys.ts` |
| `COOSYS_CLIENTS` | computed | — | `CooSysClient[]` | `lib/mock-data-coosys.ts` |
| `COOSYS_ORDERS` | computed | — | `CooSysOrder[]` | `lib/mock-data-coosys.ts` |
| `generateNannyCandidates()` | generator | — | `CooSysNannyCandidate[]` | `lib/mock-data-coosys.ts` |
| `buildAdminClientLabelsFromCooSys()` | generator | — | `{ name: string; childInfo: string; area: string; }` | `lib/mock-data-coosys.ts` |
| `SEEDED_IRREGULAR_CASES` | array | 4 | `IrregularCase[]` | `lib/mock-data-irregulars.ts` |
| `AREA_WEEK_STATS` | computed | — | `AreaWeekStat[]` | `lib/mock-data-matching-area.ts` |
| `WEEKLY_METRICS` | array | 12 | `WeeklyMetric[]` | `lib/mock-data-matching-metrics.ts` |
| `SEEDED_WEIGHT_HISTORY` | array | 3 | `WeightChangeEntry[]` | `lib/mock-data-matching-metrics.ts` |
| `WEEKDAYS` | array | 7 | — | `lib/mock-data-regular-orders.ts` |
| `REGULAR_ORDERS` | computed | — | `RegularOrder[]` | `lib/mock-data-regular-orders.ts` |
| `CORP_CONTRACTS` | computed | — | `CorpContract[]` | `lib/order-billing.ts` |
| `CANCEL_REASONS` | array | 3 | `CancelReason[]` | `lib/order-cancel.ts` |
| `CANCEL_NOTIFY_LABEL` | object | 2 | `Record<CancelNotify, string>` | `lib/order-cancel.ts` |
| `CANCEL_CHARGE_CATEGORY_LABEL` | object | 3 | `Record<CancelChargeCategory, string>` | `lib/order-cancel.ts` |
| `CHANGE_CAUSES` | array | 3 | `ChangeCause[]` | `lib/order-change-cause.ts` |
| `CHANGE_CAUSE_DESCRIPTION` | object | 3 | `Record<ChangeCause, string>` | `lib/order-change-cause.ts` |
| `CHANGE_NOTIFY` | array | 2 | `ChangeNotify[]` | `lib/order-change-cause.ts` |
| `CHANGE_NOTIFY_LABEL` | object | 2 | `Record<ChangeNotify, string>` | `lib/order-change-cause.ts` |
| `CHANGE_NOTIFY_SHORT_LABEL` | object | 2 | `Record<ChangeNotify, string>` | `lib/order-change-cause.ts` |
| `APPROACH_NOTE_FIELDS` | array | 9 | `(keyof OrderEditableFields)[]` | `lib/order-change-cause.ts` |
| `ORDER_CHARGE_TIERS` | array | 3 | `readonly OrderChargeTier[]` | `lib/order-charge.ts` |
| `CHILD_CARED_LABEL` | object | 2 | — | `lib/order-child-rows.ts` |
| `COMMENT_FILTERS` | array | 4 | `CommentFilter[]` | `lib/order-comment-history.ts` |
| `COMMENT_FILTER_LABEL` | object | 4 | `Record<CommentFilter, string>` | `lib/order-comment-history.ts` |
| `DRAFT_FIELDS` | array | 47 | `readonly (keyof OrderDraftPayload)[]` | `lib/order-draft.ts` |
| `EDITABLE_FIELD_LABEL` | object | 20 | `Record<keyof OrderEditableFields, string>` | `lib/order-edit.ts` |
| `NOTE_FIELD_OF` | object | 6 | `Record<OrderNoteKey, keyof OrderEditableFields>` | `lib/order-edit.ts` |
| `MONEY_AFFECTING_FIELDS` | array | 8 | `(keyof OrderEditableFields)[]` | `lib/order-edit.ts` |
| `TAX_KBN_OPTIONS` | array | 3 | — | `lib/order-invoice.ts` |
| `INVOICE_LINE_KIND_LABEL` | object | 10 | `Record<InvoiceLineKind, string>` | `lib/order-invoice.ts` |
| `buildInvoiceLines()` | generator | — | `InvoiceLine[]` | `lib/order-invoice.ts` |
| `buildPayslipLines()` | generator | — | `InvoiceLine[]` | `lib/order-invoice.ts` |
| `ORDER_OPTION_TYPES` | array | 7 | — | `lib/order-items.ts` |
| `PREMIUM_ONLY_OPTIONS` | array | 4 | `readonly string[]` | `lib/order-items.ts` |
| `COUPON_TYPES` | array | 5 | — | `lib/order-items.ts` |
| `buildCouponSuggestions()` | generator | — | `CouponSuggestion[]` | `lib/order-items.ts` |
| `ORDER_LIST_CONDITION_KEYS` | array | 21 | — | `lib/order-list-default-conditions.ts` |
| `ACTOR_LABEL` | object | 4 | `Record<LogActor, string>` | `lib/order-log.ts` |
| `ACTOR_TONE` | object | 4 | `Record<LogActor, BadgeTone>` | `lib/order-log.ts` |
| `CATEGORY_LABEL` | object | 4 | `Record<LogCategory, string>` | `lib/order-log.ts` |
| `ACTION_ORDACT_CODE` | object | 16 | `Record<string, string>` | `lib/order-log.ts` |
| `MEMO_FIELD_TO_DRAFT_KEY` | object | 12 | `Record<MemoField, keyof OrderDraftPayload>` | `lib/order-memo-apply.ts` |
| `MEMO_FIELDS` | array | 12 | — | `lib/order-memo-interpret.ts` |
| `MEMO_CARE_LOCATIONS` | array | 3 | — | `lib/order-memo-interpret.ts` |
| `MEMO_PICKUP_TYPES` | array | 7 | — | `lib/order-memo-interpret.ts` |
| `MEMO_CARE_VOCAB_TARGETS` | computed | — | `readonly string[]` | `lib/order-memo-interpret.ts` |
| `ORDER_NEW_READY` | object | 3 | `OrderNewNextAction` | `lib/order-new-next-action.ts` |
| `ORDER_CATEGORIES` | array | 7 | — | `lib/order-new-rules.ts` |
| `TRANSPORT_MODES` | array | 6 | — | `lib/order-new-rules.ts` |
| `ORDER_CARE_CONTENTS` | array | 12 | — | `lib/order-new-rules.ts` |
| `ORDER_NEW_SECTIONS` | array | 2 | `readonly OrderNewSection[]` | `lib/order-new-sections.ts` |
| `MATCHING_TERMINAL_STATUSES` | array | 5 | — | `lib/order-next-action.ts` |
| `ORDER_NOTE_KEYS` | array | 6 | `OrderNoteKey[]` | `lib/order-notes.ts` |
| `STORED_ORDER_NOTE_KEYS` | array | 3 | — | `lib/order-notes.ts` |
| `ORDER_NOTE_LABEL` | object | 6 | `Record<OrderNoteKey, string>` | `lib/order-notes.ts` |
| `ORDER_NOTE_SHORT_LABEL` | object | 6 | `Record<OrderNoteKey, string>` | `lib/order-notes.ts` |
| `EMPTY_ORDER_NOTES` | object | 6 | `OrderNotes` | `lib/order-notes.ts` |
| `EMPTY_ORDER_NOTES_RECORD` | object | 3 | `OrderNotesRecord` | `lib/order-notes.ts` |
| `DEFAULT_ORDER_ORIGIN` | object | 2 | `OrderOrigin` | `lib/order-origin.ts` |
| `PAYER_CARD_LABEL` | object | 5 | `Record<PayerCardKind, string>` | `lib/order-payers.ts` |
| `RELEASE_REASON_LABEL` | object | 3 | `Record<ReleaseReason, string>` | `lib/order-release.ts` |
| `RELEASE_REASON_ORDACT_CODE` | object | 3 | `Record<ReleaseReason, string>` | `lib/order-release.ts` |
| `buildAutoReleaseLogEntries()` | generator | — | `{ at: string; operator: string; action: string; detail: string; tone: 'red' }[]` | `lib/order-release.ts` |
| `PROXY_DECLINE_REASON_LABEL` | object | 4 | `Record<ProxyDeclineReason, string>` | `lib/order-release.ts` |
| `EXTENSION_RATE` | computed | — | — | `lib/order-result.ts` |
| `DUAL_CARE_RATE` | computed | — | — | `lib/order-result.ts` |
| `PAY_KIND_LABEL` | object | 3 | `Record<PayKind, string>` | `lib/order-result.ts` |
| `TAXI_PAYER_LABEL` | object | 2 | `Record<TaxiPayer, string>` | `lib/order-result.ts` |
| `RETURN_CONTACT_STATUS_LABEL` | object | 3 | `Record<ReturnContactStatus, string>` | `lib/order-return-contact.ts` |
| `STAFFING_SETTLED_STATUSES` | array | 11 | `readonly OrderStatus[]` | `lib/order-staffing.ts` |
| `REQUIRED_TAB_STATUSES` | array | 4 | `OrderStatus[]` | `lib/order-status.ts` |
| `REGULAR_FALLBACK_LABEL` | object | 3 | `Record<RegularFallbackAction, string>` | `lib/regular-order-pattern.ts` |
| `RESULT_LIST_STATUS_LABEL` | object | 5 | `Record<ResultListStatus, string>` | `lib/result-list-status.ts` |
| `OPERATION_CATEGORIES` | array | 5 | — | `lib/result-operations.ts` |
| `CHILD_PICKUP_PLACES` | array | 5 | — | `lib/visitor-child.ts` |
| `DEFAULT_ESCALATION` | object | 3 | `EscalationHours` | `store/matching-rules-store.ts` |

## 법인·자치체 (法人/自治体)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `buildCorporateFeeOffSystemSales()` | generator | — | `OffSystemSale[]` | `lib/corp-contract-fee.ts` |
| `CORP_NOTICE_LABEL` | object | 3 | `Record<CorpNoticeKind, string>` | `lib/corp-notice.ts` |
| `DEFAULT_CORP_NOTICE_SETTINGS` | object | 2 | `CorpNoticeSettings` | `lib/corp-notice.ts` |
| `CORP_USAGE_CSV_COLUMNS` | array | 10 | `CsvColumn<CorpUsageRow>[]` | `lib/corp-portal.ts` |
| `CORP_USAGE_DATA_COLUMNS` | computed | — | `CsvColumn<CorpUsageDataRow>[]` | `lib/corp-usage-data.ts` |
| `CORP_USAGE_DATA_MEMBER_KINDS` | object | 4 | `Partial<Record<CorpUsageDataKey, readonly InvoiceLineKind[]>>` | `lib/corp-usage-data.ts` |
| `CORP_USAGE_DATA_CORP_KINDS` | object | 6 | `Partial<Record<CorpUsageDataKey, readonly InvoiceLineKind[]>>` | `lib/corp-usage-data.ts` |
| `BASE_TIME_KINDS` | array | 4 | `readonly InvoiceLineKind[]` | `lib/corp-usage-detail.ts` |
| `BURDEN_BREAKDOWN_ITEMS` | array | 10 | `readonly { key: string; label: string; kinds: readonly InvoiceLineKind[] \| null…` | `lib/corp-usage-detail.ts` |
| `ENROLLMENT_FEE_POLICY_LABEL` | object | 3 | `Record<EnrollmentFeePolicy, string>` | `lib/corporate-enrollment.ts` |
| `ENROLLMENT_LIST_CSV_COLUMNS` | array | 7 | `CsvColumn<EnrollmentListRow>[]` | `lib/corporate-enrollment.ts` |
| `CORPORATE_SELECTABLE_PRICE_BOOKS` | computed | — | `readonly PriceBookId[]` | `lib/corporate-registration.ts` |
| `CORPORATE_TERM_LABEL` | object | 10 | `Record<CorporateTermKey, string>` | `lib/corporate-terms.ts` |
| `CHILD_DECISION_LABEL` | object | 2 | `Record<ChildDecisionKind, string>` | `lib/corporate-terms.ts` |
| `EMPLOYEE_DISCOUNT_TARGET_KINDS` | array | 3 | `readonly InvoiceLineKind[]` | `lib/employee-discount.ts` |
| `buildEmployeeDiscountRows()` | generator | — | `EmployeeDiscountRow[]` | `lib/employee-discount.ts` |
| `EMPLOYEE_DISCOUNT_CSV_COLUMNS` | array | 8 | `CsvColumn<EmployeeDiscountRow>[]` | `lib/employee-discount.ts` |
| `CONTRACTORS` | array | 13 | `readonly Contractor[]` | `lib/master/contractor.ts` |
| `FACILITY_TYPE_LABEL` | object | 5 | `Record<FacilityType, string>` | `lib/master/facility.ts` |
| `FACILITIES` | array | 2 | `readonly Facility[]` | `lib/master/facility.ts` |
| `MUNICIPALITY_MASTER_ROWS` | array | 7 | `readonly MunicipalityMasterRow[]` | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | array | 11 | `readonly PlanContract[]` | `lib/master/plan-contract.ts` |
| `buildMunicipalDrafts()` | generator | — | `MunicipalInvoiceDraft[]` | `lib/municipal-drafts.ts` |
| `MUNICIPAL_EXPORT_TEMPLATE_DEFINITIONS` | array | 4 | `readonly MunicipalExportTemplateDefinition[]` | `lib/municipal-export-templates.generated.ts` |
| `MUNICIPAL_INVOICE_STATUS_LABEL` | object | 4 | `Record<MunicipalInvoiceStatus, string>` | `lib/municipal-invoice.ts` |
| `MUNICIPAL_INVOICE_STATUS_TONE` | object | 4 | `Record<MunicipalInvoiceStatus, 'slate' \| 'blue' \| 'amber' \| 'emerald'>` | `lib/municipal-invoice.ts` |
| `buildMunicipalInvoiceDrafts()` | generator | — | `MunicipalInvoiceDraft[]` | `lib/municipal-invoice.ts` |
| `MUNICIPAL_RECEIVABLE_STATUS_LABEL` | object | 1 | `Record<MunicipalReceivableStatus, string>` | `lib/municipal-receivable.ts` |
| `buildMunicipalReceivables()` | generator | — | `MunicipalReceivableRow[]` | `lib/municipal-receivable.ts` |
| `SUBSIDY_RATES` | array | 3 | `readonly SubsidyRate[]` | `lib/subsidy-rate.ts` |
| `SUBSIDY_PROGRAM_LABEL` | object | 4 | `Record<SubsidyProgram, string>` | `lib/subsidy-rate.ts` |

## 청구·입금·정산 (請求/入金/精算)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `DEFAULT_BILLING_SETTINGS` | object | 10 | `BillingSettingsInput` | `models/billing-settings.ts` |
| `ACCOUNTING_COMPANY_LABEL` | object | 2 | `Record<AccountingCompany, string>` | `lib/accounting-company.ts` |
| `RECEIVABLE_SUMMARY_SCHEMA` | array | 10 | keys: key, label | `lib/accounting-export-schema.generated.ts` |
| `PAYOUT_SUMMARY_SCHEMA` | array | 10 | keys: key, label | `lib/accounting-export-schema.generated.ts` |
| `ACCOUNTING_FORM_SCHEMA` | array | 25 | keys: key, label | `lib/accounting-export-schema.generated.ts` |
| `buildAddresseeInvoices()` | generator | — | `AddresseeInvoice[]` | `lib/addressee-invoice.ts` |
| `ADDRESSEE_INVOICE_CSV_COLUMNS` | array | 12 | `CsvColumn<AddresseeInvoiceCsvRow>[]` | `lib/addressee-invoice.ts` |
| `BILLING_INFO_FIELD_LABEL` | object | 2 | `Record<BillingInfoField, string>` | `lib/billing-info.ts` |
| `BILLING_UNIT_MINUTES` | object | 4 | `Record<BillingUnitCode, number>` | `lib/billing-rate.ts` |
| `PRICE_OVERRIDES` | array | 3 | `readonly PriceOverride[]` | `lib/billing-rate.ts` |
| `INVOICE_STATUS_LABEL` | object | 5 | `Record<InvoiceStatus, string>` | `lib/biz-billing-system.ts` |
| `INVOICE_CSV_COLUMNS` | array | 9 | `CsvColumn<OrderInvoiceRow>[]` | `lib/biz-billing-system.ts` |
| `ISSUE_METHOD_LABEL` | object | 6 | `Record<IssueMethod, string>` | `lib/biz-billing.ts` |
| `BILLING_SEGMENTS` | array | 15 | `BillingSegment[]` | `lib/biz-billing.ts` |
| `CLOSING_STATUS_MESSAGE` | object | 5 | `Record<ClosingActionStatus, string>` | `lib/biz-closing.ts` |
| `COUPON_TYPES` | array | 27 | `CouponType[]` | `lib/biz-coupon.ts` |
| `DUNNING_ACTION_LABEL` | object | 4 | `Record<DunningActionKind, string>` | `lib/biz-dunning.ts` |
| `DUNNING_RULES` | array | 5 | `DunningRule[]` | `lib/biz-dunning.ts` |
| `WEEKDAY_LABEL` | array | 7 | — | `lib/biz-incentive.ts` |
| `PAYEE_TARGET_LABEL` | object | 2 | `Record<PayeeTarget, string>` | `lib/biz-incentive.ts` |
| `INCENTIVE_TAB_KEYS` | array | 4 | — | `lib/biz-incentive.ts` |
| `INVOICE_LAYERS` | array | 4 | `readonly InvoiceLayer[]` | `lib/biz-invoices.ts` |
| `buildOrderInvoices()` | generator | — | `OrderInvoiceRow[]` | `lib/biz-invoices.ts` |
| `MEMBER_STATUS` | object | 3 | — | `lib/biz-membership.ts` |
| `CHANGE_ROUTE_LABEL` | object | 2 | `Record<ChangeRoute, string>` | `lib/biz-membership.ts` |
| `AGE_LIMIT_LABEL` | object | 3 | `Record<AgeLimitResult, string>` | `lib/biz-membership.ts` |
| `AGE_EVALUATION_BASIS_LABEL` | object | 3 | `Record<AgeEvaluationBasis, string>` | `lib/biz-membership.ts` |
| `AGE_EVALUATION_BASIS_NOTE` | object | 3 | `Record<AgeEvaluationBasis, string>` | `lib/biz-membership.ts` |
| `PERIOD_EXCEPTION_LABEL` | object | 9 | `Record<PeriodExceptionKind, string>` | `lib/biz-period.ts` |
| `PERIOD_EXCEPTION_TONE` | object | 9 | `Record<PeriodExceptionKind, BadgeTone>` | `lib/biz-period.ts` |
| `buildPeriodExceptions()` | generator | — | `PeriodException[]` | `lib/biz-period.ts` |
| `MATCH_RESULT_LABEL` | object | 5 | `Record<MatchResult, string>` | `lib/biz-receivables.ts` |
| `COLLECTION_ACTION_LABEL` | object | 4 | `Record<CollectionAction, string>` | `lib/biz-receivables.ts` |
| `RECEIPT_DELIVERY_LABEL` | object | 4 | `Record<ReceiptDelivery, string>` | `lib/biz-receivables.ts` |
| `PAYMENT_ERROR_STEP_LABEL` | object | 7 | `Record<PaymentErrorNextStep, string>` | `lib/biz-receivables.ts` |
| `PERIOD_ATTRIBUTION_LABEL` | object | 2 | `Record<PeriodAttribution, string>` | `lib/biz-red-black.ts` |
| `RED_BLACK_MODE_LABEL` | object | 3 | `Record<RedBlackMode, string>` | `lib/biz-red-black.ts` |
| `CORRECTION_CLASS_LABEL` | object | 2 | `Record<CorrectionClass, string>` | `lib/biz-red-black.ts` |
| `RED_BLACK_CAUSES` | array | 3 | `readonly SalesCorrectionCause[]` | `lib/biz-red-black.ts` |
| `DEFAULT_CORRECTION_CLASS` | object | 3 | `Record<RedBlackCause, CorrectionClass>` | `lib/biz-red-black.ts` |
| `buildAccountingFormRows()` | generator | — | `AccountingFormRow[]` | `lib/biz-red-black.ts` |
| `ACCOUNTING_FORM_CSV_COLUMNS` | computed | — | `CsvColumn<AccountingFormRow>[]` | `lib/biz-red-black.ts` |
| `buildClosingExceptions()` | generator | — | `ClosingExceptions` | `lib/closing-exceptions.ts` |
| `CLOSING_STEPS` | array | 5 | `ClosingStep[]` | `lib/closing-progress.ts` |
| `CLOSING_SETTING_LABEL` | object | 10 | `Record<ClosingSettingKey, string>` | `lib/closing-settings-approval.ts` |
| `CORRECTION_DOCUMENT_KIND_LABEL` | object | 2 | `Record<CorrectionDocumentKind, string>` | `lib/corrected-invoice.ts` |
| `buildCorrectionDocuments()` | generator | — | `CorrectionDocument[]` | `lib/corrected-invoice.ts` |
| `buildCouponIssuerInvoices()` | generator | — | `CouponIssuerInvoice[]` | `lib/coupon-issuer-invoice.ts` |
| `COUPON_ISSUER_CODE_CSV_COLUMNS` | array | 9 | `CsvColumn<CouponIssuerCodeCsvRow>[]` | `lib/coupon-issuer-invoice.ts` |
| `COUPON_MEDIUM_LABEL` | object | 2 | `Record<CouponMediumKind, string>` | `lib/coupon-medium.ts` |
| `COUPON_PIPELINE_STATE_LABEL` | object | 7 | `Record<CouponPipelineState, string>` | `lib/coupon-pipeline.ts` |
| `PAPER_ARRIVAL_STATE_LABEL` | object | 3 | `Record<PaperArrivalState, string>` | `lib/coupon-pipeline.ts` |
| `buildPaperArrivalRows()` | generator | — | `PaperArrivalRow[]` | `lib/coupon-pipeline.ts` |
| `buildCouponReceivables()` | generator | — | `CouponReceivable[]` | `lib/coupon-receivable.ts` |
| `buildVoucherCorrections()` | generator | — | `VoucherCorrectionRow[]` | `lib/electronic-voucher.ts` |
| `HOPEPOPEXPT_OPTIONS` | array | 7 | `HopepopexptOption[]` | `lib/hopepopexpt.ts` |
| `NOMINATE_TYPE_LABEL` | computed | — | `Record<NominateType, string>` | `lib/hopepopexpt.ts` |
| `INVOICE_ADJUSTMENT_KIND_LABEL` | object | 4 | `Record<InvoiceAdjustmentKind, string>` | `lib/invoice-adjustment.ts` |
| `SALES_CATEGORY_LABEL` | object | 5 | `Record<SalesCategory, string>` | `lib/journal-mapping.ts` |
| `PAYABLE_CATEGORY_LABEL` | object | 4 | `Record<PayableCategory, string>` | `lib/journal-mapping.ts` |
| `JOURNAL_MAPPINGS` | array | 13 | `JournalMappingRow[]` | `lib/journal-mapping.ts` |
| `JOURNAL_SUMMARY_CSV_COLUMNS` | computed | — | `CsvColumn<JournalSummaryRow>[]` | `lib/journal-summary.ts` |
| `JSOX_MAP` | array | 9 | `JsoxMapRow[]` | `lib/jsox-map.ts` |
| `JSOX_KIND_LABEL` | object | 3 | `Record<JsoxMapRow['kind'], string>` | `lib/jsox-map.ts` |
| `EXTERNAL_SCOPE` | array | 5 | `ExternalScopeRow[]` | `lib/jsox-map.ts` |
| `INTEGRATION_POLICIES` | array | 2 | `IntegrationPolicyRow[]` | `lib/jsox-map.ts` |
| `buildKintoneApprovalExportRows()` | generator | — | `KintoneApprovalExportRow[]` | `lib/kintone-approval.ts` |
| `KINTONE_APPROVAL_EXPORT_COLUMNS` | array | 10 | `CsvColumn<KintoneApprovalExportRow>[]` | `lib/kintone-approval.ts` |
| `COUPON_MASTER_ROWS` | array | 58 | `readonly CouponMasterRow[]` | `lib/master/coupon-master.generated.ts` |
| `COUPON_GROUPS` | array | 9 | — | `lib/master/coupon-master.ts` |
| `LEGACY_COUPON_NAME_TO_ID` | object | 5 | `Record<string, number>` | `lib/master/coupon-master.ts` |
| `FEE_CYCLE_LABEL` | object | 3 | `Record<FeeCycle, string>` | `lib/membership-fee.ts` |
| `FEE_DEFINITIONS` | array | 3 | `readonly FeeDefinition[]` | `lib/membership-fee.ts` |
| `buildMembershipFeeOffSystemSales()` | generator | — | `OffSystemSale[]` | `lib/membership-fee.ts` |
| `ANNUAL_FEE_NOTICE_STAGE_LABEL` | object | 2 | `Record<AnnualFeeNoticeStage, string>` | `lib/membership-fee.ts` |
| `BIZ_BRANCHES` | array | 3 | keys: code, name | `lib/mock-data-biz.ts` |
| `buildBillingRateRows()` | generator | — | `BizPricingRow[]` | `lib/mock-data-biz.ts` |
| `MEMBER_ROSTER` | computed | — | `BizMemberRef[]` | `lib/mock-data-biz.ts` |
| `BILLING_INFO_BLANKS` | object | 2 | `Readonly<Record<string, readonly BillingInfoField[]>>` | `lib/mock-data-biz.ts` |
| `buildMasterRateGaps()` | generator | — | `{ orderNo: string; memberNo: string; serviceLabel: string; detail: string }[]` | `lib/mock-data-biz.ts` |
| `buildDataCheckCategories()` | generator | — | `DataCheckCategory[]` | `lib/mock-data-biz.ts` |
| `buildSegmentProgress()` | generator | — | `SegmentProgress[]` | `lib/mock-data-biz.ts` |
| `ADJUSTMENT_REASONS` | array | 7 | — | `lib/mock-data-biz.ts` |
| `buildVisitRecords()` | generator | — | `VisitRecord[]` | `lib/mock-data-biz.ts` |
| `PAYMENT_CHANNEL_LABEL` | object | 3 | `Record<PaymentChannel, string>` | `lib/mock-data-biz.ts` |
| `buildIncomingPayments()` | generator | — | `IncomingPayment[]` | `lib/mock-data-biz.ts` |
| `buildUnpaidMembers()` | generator | — | `UnpaidMember[]` | `lib/mock-data-biz.ts` |
| `buildReceiptRequests()` | generator | — | `ReceiptRequest[]` | `lib/mock-data-biz.ts` |
| `buildPaymentErrors()` | generator | — | `PaymentErrorCase[]` | `lib/mock-data-biz.ts` |
| `buildMemberRequests()` | generator | — | `MemberRequest[]` | `lib/mock-data-biz.ts` |
| `buildPaymentMethods()` | generator | — | `PaymentMethodEntry[]` | `lib/mock-data-biz.ts` |
| `buildCorporateContracts()` | generator | — | `CorporateContract[]` | `lib/mock-data-biz.ts` |
| `buildSalesRows()` | generator | — | `SalesRow[]` | `lib/mock-data-biz.ts` |
| `buildSalesCorrections()` | generator | — | `SalesCorrection[]` | `lib/mock-data-biz.ts` |
| `buildDataExtractRequests()` | generator | — | `DataExtractRequest[]` | `lib/mock-data-biz.ts` |
| `buildMasterTasks()` | generator | — | `MasterTask[]` | `lib/mock-data-biz.ts` |
| `buildCertificateRequests()` | generator | — | `CertificateRequest[]` | `lib/mock-data-biz.ts` |
| `buildLegacyOffOrderRewardLines()` | generator | — | `OffOrderRewardLine[]` | `lib/mock-data-rewards.ts` |
| `OFF_ORDER_REWARD_LINE_ISSUE_LABEL` | object | 4 | `Record<OffOrderRewardLineIssue, string>` | `lib/off-order-reward-line.ts` |
| `OFF_SYSTEM_SALE_KIND_LABEL` | object | 8 | `Record<OffSystemSaleKind, string>` | `lib/off-system-sales.ts` |
| `MEMBERSHIP_FEE_KINDS` | array | 3 | `readonly OffSystemSaleKind[]` | `lib/off-system-sales.ts` |
| `PAYER_LABEL` | object | 5 | `Record<Payer, string>` | `lib/payer-split.ts` |
| `PAYMENT_MIX_BASELINE` | object | 5 | `PaymentMixBaseline` | `lib/payment-mix.ts` |
| `SWITCH_STATUS_LABEL` | object | 4 | `Record<SwitchStatus, string>` | `lib/payment-mix.ts` |
| `PAYGENT_TIMING_LABEL` | object | 3 | `Record<PaygentTiming, string>` | `lib/payment-mix.ts` |
| `DEFAULT_PAYMENT_NOTIFICATION_PREFERENCES` | object | 4 | `PaymentNotificationPreferences` | `lib/payment-notification.ts` |
| `PAYMENT_STOP_STATUS_LABEL` | object | 3 | `Record<PaymentStopStatus, string>` | `lib/payment-stop-request.ts` |
| `PAYMENT_STOP_CHANNEL_LABEL` | object | 2 | `Record<PaymentStopChannel, string>` | `lib/payment-stop-request.ts` |
| `buildPaymentStopRows()` | generator | — | `PaymentStopRow[]` | `lib/payment-stop-request.ts` |
| `PAYMENT_STOP_CSV_COLUMNS` | array | 11 | `CsvColumn<PaymentStopRow>[]` | `lib/payment-stop-request.ts` |
| `PAYOUT_EMPLOYMENT_LABEL` | object | 2 | `Record<PayoutEmployment, string>` | `lib/payout-summary.ts` |
| `PAYOUT_ROUTE_LABEL` | object | 2 | `Record<PayoutRoute, string>` | `lib/payout-summary.ts` |
| `PAYOUT_JUDGMENT_LABEL` | object | 2 | `Record<PayoutJudgmentKind, string>` | `lib/payout-summary.ts` |
| `buildPayoutJudgments()` | generator | — | `PayoutJudgmentRow[]` | `lib/payout-summary.ts` |
| `PAYOUT_SUMMARY_CSV_COLUMNS` | computed | — | `CsvColumn<PayoutSummaryRow>[]` | `lib/payout-summary.ts` |
| `RECEIVABLE_REQUEST_STATUS_LABEL` | object | 3 | `Record<ReceivableRequestStatus, string>` | `lib/receivable-change-request.ts` |
| `buildVoneChangeRequestRows()` | generator | — | `VoneChangeRequestRow[]` | `lib/receivable-change-request.ts` |
| `VONE_CHANGE_REQUEST_COLUMNS` | array | 10 | `CsvColumn<VoneChangeRequestRow>[]` | `lib/receivable-change-request.ts` |
| `REWARD_CATEGORY_LABEL` | object | 7 | `Record<RewardCategory, string>` | `lib/reward-master.ts` |
| `REWARD_EVIDENCE_LABEL` | object | 7 | `Record<RewardEvidenceKind, string>` | `lib/reward-master.ts` |
| `REWARD_KINDS` | array | 22 | `RewardKind[]` | `lib/reward-master.ts` |

## 서비스·요금 마스터 (マスタ)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `buildCalcMasters()` | generator | — | `CalcMasters` | `lib/effective-masters.ts` |
| `BASE_PRICES` | array | 10 | `readonly BasePriceRow[]` | `lib/master/base-price.ts` |
| `DEFAULT_DIRECT_MODERATION_WORDS` | array | 10 | `readonly string[]` | `lib/master/direct-moderation-words.ts` |
| `OPTION_MASTER_ROWS` | array | 24 | `readonly OptionMasterRow[]` | `lib/master/option-master.generated.ts` |
| `MYPAGE_VISIBILITY_LABEL` | object | 4 | `Record<MypageVisibility, string>` | `lib/master/option-master.ts` |
| `LEGACY_OPTION_NAME_TO_CODES` | object | 7 | `Record<string, number[]>` | `lib/master/option-master.ts` |
| `ORDER_TYPE_MASTER_ROWS` | array | 730 | `readonly OrderTypeMasterRow[]` | `lib/master/order-type-master.generated.ts` |
| `LEGACY_CATEGORY_TO_ODRCL` | object | 3 | `Record<string, Record<string, string>>` | `lib/master/order-type-master.ts` |
| `SERVICE_PLANS` | array | 10 | `readonly ServicePlan[]` | `lib/master/service-plan.ts` |
| `MASTER_VERSION_KIND_LABEL` | object | 10 | `Record<MasterVersionKind, string>` | `lib/master-versions.ts` |
| `MASTER_VERSION_FIELDS` | object | 10 | `Record<MasterVersionKind, { field: string; label: string }[]>` | `lib/master-versions.ts` |
| `ENTRY_PLACE_VALUES` | array | 4 | `readonly WorkAttributeEntryPlace[]` | `lib/master-versions.ts` |
| `ENTITLEMENT_SCOPE_VALUES` | array | 3 | — | `lib/master-versions.ts` |
| `buildCatalogRows()` | generator | — | `CatalogRow[]` | `lib/product-catalog.ts` |
| `SERVICE_TIER_LABEL` | computed | — | `Record<ServiceTier, string>` | `lib/product-master.ts` |
| `AVAILABLE_SERVICES_PLACEHOLDER` | array | 3 | — | `lib/product-master.ts` |
| `PRODUCT_ROWS` | computed | — | `ProductRow[]` | `lib/product-master.ts` |
| `COST_METHOD_LABEL` | object | 4 | `Record<NonNullable<CostBearerRule['method']>, string>` | `lib/product-master.ts` |
| `SERVICE_CATEGORIES` | array | 4 | `readonly ServiceCategoryRow[]` | `lib/service-catalog.ts` |
| `PRICE_BOOKS` | array | 6 | `readonly PriceBook[]` | `lib/service-catalog.ts` |
| `MEMBER_COURSE_PRICE_BOOKS` | array | 2 | `readonly PriceBookId[]` | `lib/service-catalog.ts` |
| `SERVICE_MIDDLE_CATEGORIES` | array | 8 | `ServiceMiddleCategory[]` | `lib/service-hierarchy.ts` |
| `CONTRACT_FORMS` | array | 4 | `ContractFormDef[]` | `lib/service-hierarchy.ts` |
| `SERVICE_COMPANIES` | array | 2 | `ServiceCompany[]` | `lib/service-hierarchy.ts` |
| `SERVICE_DIVISIONS` | array | 2 | `ServiceDivision[]` | `lib/service-hierarchy.ts` |
| `MEMBER_SERVICE_TYPES` | array | 18 | `MemberServiceType[]` | `lib/service-hierarchy.ts` |
| `KYOTAKU_WARD_RULES` | array | 6 | `KyotakuWardRule[]` | `lib/service-rules.ts` |
| `SERVICE_RULES_BY_CODE` | object | 3 | `Record<string, ServiceRules>` | `lib/service-rules.ts` |
| `PS_TARIFF_REGISTRATIONS` | array | 1 | `PsTariffRegistration[]` | `lib/tariff-control.ts` |
| `buildStartTimeOptions()` | generator | — | `string[]` | `lib/time-options.ts` |
| `buildEndTimeOptions()` | generator | — | `EndTimeOption[]` | `lib/time-options.ts` |
| `TRAVEL_FEE_BILLINGS` | array | 3 | `TravelFeeBilling[]` | `lib/travel-fee.ts` |
| `TRAVEL_FEE_BILLING_LABEL` | object | 3 | `Record<TravelFeeBilling, string>` | `lib/travel-fee.ts` |
| `TRAVEL_FEE_BILLING_TITLE` | object | 3 | `Record<TravelFeeBilling, string>` | `lib/travel-fee.ts` |
| `TRAVEL_FEE_FLAT_EXCEPTIONS` | array | 2 | — | `lib/travel-fee.ts` |
| `TRAVEL_FEE_FLAT_EXCEPTION_LABEL` | object | 2 | `Record<TravelFeeFlatException, string>` | `lib/travel-fee.ts` |
| `WORK_ATTRIBUTE_KINDS` | array | 4 | `WorkAttributeKind[]` | `lib/work-attribute-master.ts` |
| `WORK_ATTRIBUTE_KIND_LABEL` | object | 4 | `Record<WorkAttributeKind, string>` | `lib/work-attribute-master.ts` |
| `ENTRY_PLACE_LABEL` | object | 4 | `Record<WorkAttributeEntryPlace, string>` | `lib/work-attribute-master.ts` |
| `WORK_ATTRIBUTES` | array | 5 | `readonly WorkAttribute[]` | `lib/work-attribute-master.ts` |

## 커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `THANKS_TEMPLATES` | array | 9 | `ThanksTemplate[]` | `types/thanks.ts` |
| `SENDER_TYPE_LABEL` | object | 4 | `Record<ThanksSenderType, string>` | `types/thanks.ts` |
| `SENDER_TYPE_TONE` | object | 4 | `Record<ThanksSenderType, BadgeTone>` | `types/thanks.ts` |
| `EMPTY_CRITERIA` | object | 10 | `ConsultationCriteria` | `lib/consultation-search.ts` |
| `CONTACT_METHODS` | array | 3 | — | `lib/contact-method.ts` |
| `CONTACT_NUMBERS` | object | 2 | `{ daytime: ContactNumber; night: ContactNumber }` | `lib/contact-numbers.ts` |
| `CONTACT_PURPOSE_LABEL` | object | 3 | `Record<ContactPurpose, string>` | `lib/contact-recipients.ts` |
| `CONTACT_PURPOSES` | array | 3 | `ContactPurpose[]` | `lib/contact-recipients.ts` |
| `REPORT_PURPOSE_LABEL` | object | 2 | `Record<ReportPurpose, string>` | `lib/contact-recipients.ts` |
| `REPORT_PURPOSES` | array | 2 | `ReportPurpose[]` | `lib/contact-recipients.ts` |
| `REPORT_RECIPIENT` | object | 2 | `Record<ReportPurpose, { name: string; email: string }>` | `lib/contact-recipients.ts` |
| `CONTACT_PURPOSE_LABEL` | object | 9 | `Record<ContactPurpose, string>` | `lib/customer-contact.ts` |
| `CONTACT_TEMPLATES` | array | 13 | `readonly ContactTemplate[]` | `lib/customer-contact.ts` |
| `FOLLOWUP_CHANNEL` | object | 5 | `Record<FeedbackIntakeChannel, string>` | `lib/customer-followup.ts` |
| `FOLLOWUP_KIND` | object | 3 | `Record<FeedbackIntakeKind, string>` | `lib/customer-followup.ts` |
| `FOLLOWUP_PRIORITY` | object | 4 | `Record<FeedbackPriority, { label: string; className: string }>` | `lib/customer-followup.ts` |
| `FOLLOWUP_HISTORY_LABEL` | object | 11 | `Record<string, string>` | `lib/customer-followup.ts` |
| `CARE_KINDS` | object | 6 | — | `lib/direct-care.ts` |
| `CONTACT_PREFERENCES` | object | 3 | — | `lib/direct-care.ts` |
| `DIRECT_SUSPENSION_SCOPE_LABEL` | object | 2 | — | `lib/direct-message-window.ts` |
| `DISASTER_CHAT_BLOCK_TEXT` | object | 3 | `Record<DisasterChatBlock, string>` | `lib/disaster-chat.ts` |
| `MEMBER_SAFETY_OPTIONS` | array | 2 | — | `lib/disaster-chat.ts` |
| `DOCUMENT_KIND_LABEL` | object | 4 | `Record<DocumentKind, string>` | `lib/document-log.ts` |
| `DELIVERY_CHANNEL_LABEL` | object | 4 | `Record<DocumentChannel, string>` | `lib/document-log.ts` |
| `ILLUSTRATION_IDS` | array | 11 | — | `lib/illustrations.ts` |
| `ILLUSTRATIONS` | object | 11 | `Record<IllustrationId, IllustrationAsset>` | `lib/illustrations.ts` |
| `SPOT_ILLUSTRATION_IDS` | array | 16 | — | `lib/illustrations.ts` |
| `SPOT_ILLUSTRATIONS` | object | 16 | `Record<SpotIllustrationId, SpotIllustrationAsset>` | `lib/illustrations.ts` |
| `MEDIA_KIND_LABEL` | object | 6 | `Record<MediaKind, string>` | `lib/media-registry.ts` |
| `DOCUMENT_CATEGORIES` | array | 3 | `DocumentCategory[]` | `lib/mock-data-documents.ts` |
| `NANNY_DOCUMENTS` | array | 9 | `NannyDocument[]` | `lib/mock-data-documents.ts` |
| `PROVISIONAL_EVENT_TERMS` | object | 3 | `Record<string, EventTerms>` | `lib/mock-data-events.ts` |
| `mockEvents` | computed | — | `NannyEvent[]` | `lib/mock-data-events.ts` |
| `CATEGORY_CONFIG` | object | 4 | `Record< EventCategory, { label: string; icon: string; tone: BadgeTone } >` | `lib/mock-data-events.ts` |
| `FORMAT_CONFIG` | object | 3 | `Record<EventFormat, { label: string; icon: string }>` | `lib/mock-data-events.ts` |
| `STATUS_LABEL` | object | 5 | `Record<InquiryStatus, string>` | `lib/mock-data-inquiries.ts` |
| `STATUS_TONE` | object | 5 | `Record<InquiryStatus, BadgeTone>` | `lib/mock-data-inquiries.ts` |
| `SOURCE_TONE` | object | 4 | `Record<Exclude<InquirySource, 'LINE'>, BadgeTone>` | `lib/mock-data-inquiries.ts` |
| `generateInquiries()` | generator | — | `Inquiry[]` | `lib/mock-data-inquiries.ts` |
| `LW_TALKS` | array | 7 | `LwTalk[]` | `lib/mock-data-lineworks.ts` |
| `NANNY_NOTICES` | array | 8 | `NannyNotice[]` | `lib/mock-data-notices.ts` |
| `mockThanksMessages` | array | 24 | `ThanksMessage[]` | `lib/mock-data-thanks.ts` |
| `NOTICE_AUDIENCE_LABEL` | object | 3 | `Record<NoticeAudience, string>` | `lib/notice-posting.ts` |
| `NANNY_NOTICE_TAB_DEFINITIONS` | array | 2 | keys: tab, definition | `lib/notice-posting.ts` |
| `NOTICE_PHASE_LABEL` | object | 5 | `Record<NoticePhase, string>` | `lib/notice-posting.ts` |
| `REPORT_PURPOSE_OF_KIND` | object | 2 | `Record<ReportKind, ReportPurpose>` | `lib/report-mail.ts` |
| `CONTACT_PURPOSE_OF_REPORT` | object | 2 | `Record<ReportKind, ContactPurpose>` | `lib/report-mail.ts` |
| `REPORT_ACTION_LABEL` | object | 2 | `Record<ReportKind, { do: string; done: string; record: string; cancelled: strin…` | `lib/report-mail.ts` |
| `TESTIMONIAL_REGIONS` | array | 3 | `readonly TestimonialRegion[]` | `lib/testimonial-caption.ts` |
| `buildSentThanks()` | generator | — | `ThanksMessage \| null` | `lib/thanks-send.ts` |
| `DOCUMENT_ACTION_LABEL` | object | 3 | `Record<DocumentActionKind, string>` | `store/document-log-store.ts` |

## 경영 대시보드·분석 (DX)

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `REPORT_KIND_LABEL` | object | 2 | `Record<ReportKind, string>` | `lib/biz-reporting.ts` |
| `SALES_CORRECTION_CAUSE_LABEL` | object | 4 | `Record<SalesCorrectionCause, string>` | `lib/biz-reporting.ts` |
| `SALES_CORRECTION_SOURCE_LABEL` | object | 2 | `Record<NonNullable<SalesCorrection['source']>, string>` | `lib/biz-reporting.ts` |
| `CERTIFICATE_ISSUER_LABEL` | object | 2 | `Record<CertificateIssuer, string>` | `lib/biz-reporting.ts` |
| `CERTIFICATE_TYPES` | array | 5 | `CertificateType[]` | `lib/biz-reporting.ts` |
| `buildMyTasks()` | generator | — | `{ inProgress: MyTask[]; dueSoon: MyTask[] }` | `lib/dashboard.ts` |
| `buildPriorityTasks()` | generator | — | `PriorityTask[]` | `lib/dashboard.ts` |
| `buildMyInquiries()` | generator | — | `MyInquiries` | `lib/dashboard.ts` |
| `CDN_TEAM` | array | 4 | keys: name, role, presence, tone | `lib/dashboard.ts` |
| `DX_NAV_GROUPS` | array | 4 | `DxNavGroup[]` | `lib/dx-nav.ts` |
| `mockInsights` | array | 3 | `Insight[]` | `lib/mock-data-dashboard.ts` |

## 운영·시스템 공통

| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |
|---|---|--:|---|---|
| `ALLOWED_DOMAINS_TRANSITION_PLAN` | array | 3 | — | `lib/access-control.ts` |
| `FINDER_VOCAB_MAX` | object | 3 | — | `lib/ai-schemas.ts` |
| `FINDER_CONSTRAINT_KEYS` | array | 10 | — | `lib/ai-schemas.ts` |
| `FINDER_GENDER_VALUES` | array | 2 | — | `lib/ai-schemas.ts` |
| `FINDER_PET_VALUES` | array | 2 | — | `lib/ai-schemas.ts` |
| `FINDER_RANK_RANGE` | object | 2 | — | `lib/ai-schemas.ts` |
| `FINDER_AGE_RANGE` | object | 2 | — | `lib/ai-schemas.ts` |
| `AUDIT_CSV_HEADER` | array | 9 | — | `lib/audit-trail.ts` |
| `APPROVAL_KIND_LABEL` | object | 10 | `Record<ApprovalKind, string>` | `lib/biz-approval.ts` |
| `APPROVAL_STATUS_LABEL` | object | 6 | `Record<ApprovalStatus, string>` | `lib/biz-approval.ts` |
| `CONTROL_KIND_LABEL` | object | 2 | `Record<ControlKind, string>` | `lib/biz-controls.ts` |
| `CONTROL_CATALOG` | array | 7 | `ControlDefinition[]` | `lib/biz-controls.ts` |
| `DATA_CHECK_CSV_COLUMNS` | array | 7 | `CsvColumn<DataCheckCsvRow>[]` | `lib/biz-data-check.ts` |
| `BIZ_NAV_ROLE_LABEL` | object | 3 | `Record<BizNavRole, string>` | `lib/biz-nav.ts` |
| `BIZ_NAV_GROUPS` | array | 8 | `BizNavGroup[]` | `lib/biz-nav.ts` |
| `QUEUE_KIND_LABEL` | object | 12 | `Record<QueueKind, string>` | `lib/biz-queue.ts` |
| `SAVED_VIEW_DEFINITIONS` | array | 5 | `SavedViewDefinition[]` | `lib/biz-saved-views.ts` |
| `CARE_ICON_KEYS` | array | 10 | — | `lib/care-content-icons.ts` |
| `DATA_DELETION_CATEGORIES` | array | 3 | — | `lib/data-deletion.ts` |
| `DATA_DELETION_CSV_COLUMNS` | array | 4 | `CsvColumn<DataDeletionReportRow>[]` | `lib/data-deletion.ts` |
| `buildTwoMonthGrids()` | generator | — | `[MonthGrid, MonthGrid]` | `lib/date-range-picker.ts` |
| `EMPLOYEE_TYPE_LABEL` | object | 10 | `Record<EmployeeType, string>` | `lib/employment-pay.ts` |
| `ENROLLMENT_CONTACT_PURPOSES` | array | 3 | `readonly EnrollmentContactPurpose[]` | `lib/enrollment-contact.ts` |
| `INTEGRATION_KIND_LABEL` | object | 9 | `Record<IntegrationKind, string>` | `lib/integration-job.ts` |
| `FILE_IMPORT_KINDS` | computed | — | `readonly IntegrationKind[]` | `lib/integration-job.ts` |
| `COUPON_DEMO_ODRNO` | computed | — | `Partial<Record<CouponDemoKind, string>>` | `lib/mock-coupon-demo-seed.ts` |
| `SEED_COUPON_DEMO_OVERLAYS` | computed | — | `Record<string, OrderOverlay>` | `lib/mock-coupon-demo-seed.ts` |
| `SEED_MEMBER_DIRECT_OVERLAYS` | object | 2 | `Record<string, OrderOverlay>` | `lib/mock-member-direct-seed.ts` |
| `MEMBER_DIRECT_DEMO_ORDERS` | object | 2 | `Record<string, CooSysOrder>` | `lib/mock-member-direct-seed.ts` |
| `MOCK_MEMBER_VISIT_REPORT_SAMPLE` | object | 3 | — | `lib/mock-member-visit-report-sample.ts` |
| `MEMBER_VISIT_REPORT_SEED` | computed | — | `MediaRecord[]` | `lib/mock-member-visit-report-sample.ts` |
| `NANNY_PUBLIC_PROFILE_BASELINE` | object | 3 | `Record<string, NannyPublicProfile>` | `lib/mock-nanny-public-profiles.ts` |
| `SEED_ORDER_OVERLAYS` | object | 2 | `Record<string, OrderOverlay>` | `lib/mock-order-overlay-seed.ts` |
| `PORTAL_TERMS` | object | 6 | — | `lib/portal-terms.ts` |
| `PORTAL_FORBIDDEN_TERMS` | array | 16 | `readonly ForbiddenTerm[]` | `lib/portal-terms.ts` |
| `STATUS_TONE` | object | 7 | `Record<StatusSemantic, BadgeTone>` | `lib/status-tones.ts` |
| `STATUS_LABEL_TONES` | object | 18 | `Record<string, BadgeTone>` | `lib/status-tones.ts` |
| `SEEDED_APPROVALS` | array | 2 | `ApprovalRequest[]` | `store/biz-approval-store.ts` |
| `DATA_CHECK_STATUS_LABEL` | object | 3 | `Record<DataCheckStatus, string>` | `store/biz-data-check-store.ts` |
| `BIZ_OPERATORS` | array | 3 | — | `store/biz-operator-store.ts` |
| `EXTRACT_FREQUENCY_LABEL` | object | 2 | `Record<ExtractRequestFrequency, string>` | `store/biz-saved-views-store.ts` |
| `EXTRACT_REQUEST_LIMITS` | object | 3 | — | `store/biz-saved-views-store.ts` |
| `UI_SCALES` | array | 3 | — | `store/ui-scale-store.ts` |
| `UI_SCALE_LABEL` | object | 3 | `Record<UiScale, string>` | `store/ui-scale-store.ts` |
| `UI_SCALE_UPGRADE_V1` | object | 3 | `Record<UiScale, UiScale>` | `store/ui-scale-store.ts` |
| `ALL_DOC_PAGES` | array | 0 | `DocPage[]` | `tier/app/export-pages.ts` |
| `DOCS_NAV` | array | 0 | `DocsNavGroup[]` | `tier/app/nav.ts` |
| `TIER_ARCHIVE_SECTIONS` | array | 0 | `DocsArchiveSection[]` | `tier/app/nav.ts` |
