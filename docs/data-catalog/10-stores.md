# 상태 저장소 (Zustand store)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

목업은 서버 대신 Zustand store에 데이터를 들고 있으며, 일부는 브라우저 저장소에 영속화합니다. 차기 시스템에서 API·DB로 옮겨야 할 "쓰기 데이터"의 후보 목록으로 읽을 수 있습니다.

| Store | 영속화 | 저장 키 | 상태 타입 | 초기 데이터(시드) | 소스 |
|---|---|---|---|---|---|
| `useAiAgentStore` | memory | — | [AiAgentState](#aiagentstate) | mockFamilyProfiles, mockConversations, mockServiceRequests, mockVisitRecords, mockRecommendations | `store/ai-agent-store.ts` |
| `useAppStore` | memory | — | [AppState](#appstate) | — | `store/app-store.ts` |
| `useAuthStore` | memory | — | [AuthState](#authstate) | DEMO_USER | `store/auth-store.ts` |
| `useBizApprovalStore` | localStorage | `biz-approvals` | [BizApprovalState](#bizapprovalstate) | SEEDED_APPROVALS | `store/biz-approval-store.ts` |
| `useBizCorporateStore` | localStorage | `biz-corporates` | [BizCorporateState](#bizcorporatestate) | mockNow | `store/biz-corporate-store.ts` |
| `useBizCouponStore` | localStorage | `biz-coupons` | [BizCouponState](#bizcouponstate) | — | `store/biz-coupon-store.ts` |
| `useBizDataCheckStore` | localStorage | `biz-data-check` | [BizDataCheckState](#bizdatacheckstate) | — | `store/biz-data-check-store.ts` |
| `useBizMemberRequestStore` | localStorage | `biz-member-requests` | [BizMemberRequestState](#bizmemberrequeststate) | MEMBER_REQUEST_STORE_VERSION | `store/biz-member-request-store.ts` |
| `useBizOperatorStore` | localStorage | `biz-operator` | [BizOperatorState](#bizoperatorstate) | BIZ_OPERATORS | `store/biz-operator-store.ts` |
| `useBizPaymentSwitchStore` | localStorage | `biz-payment-switch` | [BizPaymentSwitchState](#bizpaymentswitchstate) | — | `store/biz-payment-switch-store.ts` |
| `useBizPeriodStore` | localStorage | `biz-period` | [BizPeriodState](#bizperiodstate) | — | `store/biz-period-store.ts` |
| `useBizReceivablesStore` | localStorage | `biz-receivables` | [BizReceivablesState](#bizreceivablesstate) | EMPTY, OPERATOR, SUSPENDED_MEMBER_STATUS, ACTIVE_MEMBER_STATUS, mockCleared | `store/biz-receivables-store.ts` |
| `useBizRedBlackStore` | localStorage | `biz-red-black` | [BizRedBlackState](#bizredblackstate) | — | `store/biz-red-black-store.ts` |
| `useBizSavedViewsStore` | localStorage | `biz-saved-views` | [BizSavedViewsState](#bizsavedviewsstate) | — | `store/biz-saved-views-store.ts` |
| `useClientAssignNoteStore` | sessionStorage | `client-assign-notes` | — | — | `store/client-assign-note-store.ts` |
| `useClientOverlayStore` | localStorage | `client-overlay-storage` | [ClientOverlayState](#clientoverlaystate) | — | `store/client-overlay-store.ts` |
| `useClosingSettingsStore` | localStorage | `closing-settings` | [ClosingSettingsState](#closingsettingsstate) | DEFAULT_BILLING_SETTINGS | `store/closing-settings-store.ts` |
| `useConciergeHistoryStore` | sessionStorage | `concierge-history` | — | — | `store/concierge-history-store.ts` |
| `useConsentStore` | memory | — | [ConsentState](#consentstate) | CONSENT_POLICY_VERSION, CONSENT_STORAGE_KEY | `store/consent-store.ts` |
| `useContactLogStore` | localStorage | `biz-contact-log` | [ContactLogState](#contactlogstate) | — | `store/contact-log-store.ts` |
| `useContactRecipientsStore` | localStorage | `contact-recipients` | [ContactRecipientsState](#contactrecipientsstate) | — | `store/contact-recipients-store.ts` |
| `useCorpInvoiceDownloadStore` | localStorage | `corp-invoice-downloads` | [CorpInvoiceDownloadState](#corpinvoicedownloadstate) | — | `store/corp-invoice-download-store.ts` |
| `useCorpNoticeStore` | localStorage | `corp-notices` | [CorpNoticeState](#corpnoticestate) | DEFAULT_CORP_NOTICE_SETTINGS | `store/corp-notice-store.ts` |
| `useCorpPortalStore` | sessionStorage | `corp-portal-session` | [CorpPortalState](#corpportalstate) | — | `store/corp-portal-store.ts` |
| `useCorporateFeeStore` | localStorage | `biz-corporate-fees` | [CorporateFeeState](#corporatefeestate) | mockNow | `store/corporate-fee-store.ts` |
| `useCorporateRosterSnapshotStore` | localStorage | `corporate-roster-snapshots` | [CorporateRosterSnapshotState](#corporaterostersnapshotstate) | — | `store/corporate-roster-snapshot-store.ts` |
| `useCorporateRosterStore` | localStorage | `corporate-roster` | [CorporateRosterState](#corporaterosterstate) | YYYY | `store/corporate-roster-store.ts` |
| `useCouponIssuerPaymentStore` | localStorage | `biz-coupon-issuer-payments` | [CouponIssuerPaymentState](#couponissuerpaymentstate) | — | `store/coupon-issuer-payment-store.ts` |
| `useCouponSettlementStore` | sessionStorage | `coupon-application-settlement` | [CouponSettlementState](#couponsettlementstate) | — | `store/coupon-settlement-store.ts` |
| `useCustomerFeedbackStore` | sessionStorage | `customer-feedback-intake` | [State](#state) | — | `store/customer-feedback-store.ts` |
| `useDataDeletionStore` | localStorage | `biz-data-deletions` | [DataDeletionState](#datadeletionstate) | — | `store/data-deletion-store.ts` |
| `useDirectCareDraftStore` | sessionStorage | `direct-care-drafts` | — | — | `store/direct-care-draft-store.ts` |
| `useDirectModerationWordsStore` | sessionStorage | `direct-moderation-words` | [DirectModerationWordsState](#directmoderationwordsstate) | DEFAULT_DIRECT_MODERATION_WORDS | `store/direct-moderation-words-store.ts` |
| `useDisasterStore` | sessionStorage | `disaster-contact` | [DisasterState](#disasterstate) | mockNow | `store/disaster-store.ts` |
| `useDocumentLogStore` | localStorage | `biz-document-log` | [DocumentLogState](#documentlogstate) | — | `store/document-log-store.ts` |
| `useFamilyProfileRecordStore` | sessionStorage | `family-profile-records` | — | — | `store/family-profile-record-store.ts` |
| `useFavoriteServiceStore` | localStorage | `admin-favorite-services` | [FavoriteServiceState](#favoriteservicestate) | — | `store/favorite-service-store.ts` |
| `useFollowupConversationStore` | sessionStorage | `followup-conversations` | [FollowupConversationState](#followupconversationstate) | NANNY_APP_CURRENT_UID | `store/followup-conversation-store.ts` |
| `useHeadquartersSupportStore` | sessionStorage | `headquarters-support` | [SupportState](#supportstate) | NANNY_APP_CURRENT_UID, NANNY_HELP_VERSION | `store/headquarters-support-store.ts` |
| `useInquiryLogStore` | sessionStorage | `inquiry-log-storage` | [InquiryLogState](#inquirylogstate) | generateInquiries, mockNow | `store/inquiry-log-store.ts` |
| `useIntegrationJobStore` | localStorage | `biz-integration-jobs` | [IntegrationJobState](#integrationjobstate) | — | `store/integration-job-store.ts` |
| `useIrregularStore` | localStorage | `admin-irregulars` | [IrregularState](#irregularstate) | SEEDED_IRREGULAR_CASES, mockNow | `store/irregular-store.ts` |
| `useLineWorksStore` | localStorage | `admin-line-works` | [LineWorksState](#lineworksstate) | QA_HISTORY_MAX | `store/line-works-store.ts` |
| `useLineWorksSyncStore` | sessionStorage | `line-works-view-snapshot` | [SyncState](#syncstate) | LW_TALKS | `store/line-works-sync-store.ts` |
| `useMatchingRulesStore` | localStorage | `admin-matching-rules` | [MatchingRulesState](#matchingrulesstate) | DEFAULT_ESCALATION, LOG_MAX | `store/matching-rules-store.ts` |
| `useMatchingWeightsStore` | localStorage | `admin-matching-weights` | [MatchingWeightsState](#matchingweightsstate) | DEFAULT_WEIGHTS, mockNow, HISTORY_MAX | `store/matching-weights-store.ts` |
| `useMediaStore` | sessionStorage | `media-registry` | [MediaState](#mediastate) | — | `store/media-store.ts` |
| `useMemberDirectStore` | sessionStorage | `member-direct-state` | [MemberDirectState](#memberdirectstate) | — | `store/member-direct-store.ts` |
| `useMemberDocumentStore` | sessionStorage | `member-document-downloads` | [DocumentState](#documentstate) | — | `store/member-document-store.ts` |
| `useMemberEntryStore` | memory | — | `MemberEntryStore` | MEMBER_ENTRY_INITIAL_STATE, MEMBER_ENTRY_STORAGE_KEY, MEMBER_ENTRY_STORAGE_VERSION | `store/member-entry-store.ts` |
| `useMemberFunnelStore` | localStorage | `member-funnel` | [MemberFunnelState](#memberfunnelstate) | — | `store/member-funnel-store.ts` |
| `useMemberNannyFavoritesStore` | localStorage | `member-nanny-favorites` | — | EMPTY_DISCOVERY | `store/member-nanny-favorites-store.ts` |
| `useMemberNoticeStore` | localStorage | `member-notice-storage` | [MemberNoticeState](#membernoticestate) | — | `store/member-notice-store.ts` |
| `useMemberOrderStore` | sessionStorage | `member-order-storage` | [MemberOrderState](#memberorderstate) | — | `store/member-order-store.ts` |
| `useMemberPaymentRegistrationStore` | memory | — | [MemberPaymentRegistrationState](#memberpaymentregistrationstate) | MEMBER_PAYMENT_REGISTRATION_STORAGE_KEY | `store/member-payment-registration-store.ts` |
| `useMemberRequestActionStore` | sessionStorage | `member-request-action-storage` | [MemberRequestActionState](#memberrequestactionstate) | — | `store/member-request-action-store.ts` |
| `useMemberSelectionStore` | sessionStorage | `member-nanny-selection` | [SelectionState](#selectionstate) | EMPTY_MEMBER_SELECTION | `store/member-selection-store.ts` |
| `useMemberServiceStore` | memory | — | [MemberServiceState](#memberservicestate) | MEMBER_SERVICE_STORAGE_KEY | `store/member-service-store.ts` |
| `useMunicipalInvoiceStore` | localStorage | `biz-municipal-invoices` | [MunicipalInvoiceState](#municipalinvoicestate) | — | `store/municipal-invoice-store.ts` |
| `useMunicipalityContractStore` | localStorage | `biz-municipality-contracts` | [MunicipalityContractState](#municipalitycontractstate) | — | `store/municipality-contract-store.ts` |
| `useNannyAvailabilityStore` | sessionStorage | `nanny-availability-storage` | [NannyAvailabilityState](#nannyavailabilitystate) | NANNY_APP_SEED_NG | `store/nanny-availability-store.ts` |
| `useNannyBoardPresetsStore` | memory | — | [BoardPresetsState](#boardpresetsstate) | — | `store/nanny-board-presets-store.ts` |
| `useNannyConversationStore` | sessionStorage | `nanny-conversation-drafts` | — | — | `store/nanny-conversation-store.ts` |
| `useNannyFlagsStore` | sessionStorage | — | [NannyFlagsState](#nannyflagsstate) | NANNY_FLAGS_STORAGE_KEY | `store/nanny-flags-store.ts` |
| `useInterviewRequestStore` | sessionStorage | — | [State](#state) | JSON | `store/nanny-interview-request-store.ts` |
| `useNannyMemoStore` | localStorage | `nanny-memo-storage` | [NannyMemoState](#nannymemostate) | — | `store/nanny-memo-store.ts` |
| `useNannyNgNudgeStore` | sessionStorage | `nanny-ng-nudge-storage` | [NannyNgNudgeState](#nannyngnudgestate) | — | `store/nanny-ng-nudge-store.ts` |
| `useNannyNoticeStore` | sessionStorage | `nanny-notice-storage` | [NannyNoticeState](#nannynoticestate) | — | `store/nanny-notice-store.ts` |
| `useNannyNotificationSettingsStore` | memory | — | [NannyNotificationSettingsState](#nannynotificationsettingsstate) | NANNY_NOTIF_STORAGE_KEY | `store/nanny-notification-settings-store.ts` |
| `useNannyPersonalProfileStore` | sessionStorage | — | — | NANNY_PERSONAL_PROFILE_STORAGE_KEY, JSON | `store/nanny-personal-profile-store.ts` |
| `useNannyPublicProfileStore` | sessionStorage | — | [NannyPublicProfileState](#nannypublicprofilestate) | NANNY_PUBLIC_PROFILE_STORAGE_KEY | `store/nanny-public-profile-store.ts` |
| `useReceivedLetterStore` | sessionStorage | `nanny-received-letters` | [ReceivedLetterState](#receivedletterstate) | — | `store/nanny-received-letter-store.ts` |
| `useNannySignStore` | sessionStorage | `nanny-signs` | — | NANNY_SIGN_MAX_LENGTH | `store/nanny-sign-store.ts` |
| `useNannyTeamStore` | sessionStorage | `member-nanny-teams` | — | TEAM_LIMIT | `store/nanny-team-store.ts` |
| `useNannyThanksStore` | sessionStorage | `nanny-thanks-storage` | [NannyThanksState](#nannythanksstate) | — | `store/nanny-thanks-store.ts` |
| `useNannyTravelStore` | localStorage | `nanny-visit-stations` | — | NANNY_APP_CURRENT_UID | `store/nanny-travel-store.ts` |
| `useNoticeStore` | localStorage | `notice-posting` | [NoticeState](#noticestate) | — | `store/notice-store.ts` |
| `useOffSystemSalesStore` | localStorage | `biz-off-system-sales` | [OffSystemSalesState](#offsystemsalesstate) | — | `store/off-system-sales-store.ts` |
| `useOrderDraftStore` | localStorage | `order-drafts` | [OrderDraftState](#orderdraftstate) | — | `store/order-draft-store.ts` |
| `useOrderListDefaultsStore` | memory | — | [OrderListDefaultsState](#orderlistdefaultsstate) | — | `store/order-list-defaults-store.ts` |
| `useOrderOverlayStore` | sessionStorage | `order-overlay-storage` | [OrderOverlayState](#orderoverlaystate) | SEED_ORDER_OVERLAYS, SEED_MEMBER_DIRECT_OVERLAYS, SEED_COUPON_DEMO_OVERLAYS, DIRECT_PHOTO_UNAVAILABLE_REASON, DIRECT_MESSAGE_MAX | `store/order-overlay-store.ts` |
| `usePaymentNotificationStore` | localStorage | `biz-payment-notifications` | [PaymentNotificationState](#paymentnotificationstate) | DEFAULT_PAYMENT_NOTIFICATION_PREFERENCES | `store/payment-notification-store.ts` |
| `usePreferenceProxyLogStore` | sessionStorage | `preference-proxy-log` | — | — | `store/preference-proxy-log-store.ts` |
| `usePublishedPraiseStore` | sessionStorage | `reviewed-customer-praise` | — | — | `store/published-praise-store.ts` |
| `useReceiptIssueStore` | localStorage | `biz-receipt-issues` | [ReceiptIssueState](#receiptissuestate) | — | `store/receipt-issue-store.ts` |
| `useRegisteredClientsStore` | sessionStorage | `registered-clients-storage` | [RegisteredClientsState](#registeredclientsstate) | — | `store/registered-clients-store.ts` |
| `useRegularOrderPatternStore` | sessionStorage | `regular-order-patterns` | [RegularOrderPatternState](#regularorderpatternstate) | — | `store/regular-order-pattern-store.ts` |
| `useRequestThreadStore` | sessionStorage | `request-thread-storage` | [RequestThreadState](#requestthreadstate) | — | `store/request-thread-store.ts` |
| `useResultReturnStore` | sessionStorage | `result-return-history` | — | JSON | `store/result-return-store.ts` |
| `useRewardLinesStore` | localStorage | `biz-reward-lines` | [RewardLinesState](#rewardlinesstate) | YYYY, COOSYS_NANNIES | `store/reward-lines-store.ts` |
| `useSentThanksStore` | sessionStorage | `sent-thanks-storage` | [SentThanksState](#sentthanksstate) | — | `store/sent-thanks-store.ts` |
| `useUiScaleStore` | memory | — | [UiScaleState](#uiscalestate) | DEFAULT_UI_SCALE, STORAGE_KEY, UI_SCALE_STORAGE_VERSION | `store/ui-scale-store.ts` |

## 상태 타입 상세

### AiAgentState

소스 `frontend/src/store/ai-agent-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `currentClientId` | `string` |
| `viewMode` | `MemberViewMode` |
| `viewAsMbrno` | `string` |
| `memberSelf` | `MemberSelfSnapshot` |
| `memberViewLog` | `{ at: string; operator: string; action: string; detail: string; }[]` |
| `familyProfile` | `FamilyProfile \| null` |
| `conversations` | `Conversation[]` |
| `activeConversationId` | `string \| null` |
| `isTyping` | `boolean` |
| `typingConversationId` | `string \| null` |
| `serviceRequests` | `ServiceRequest[]` |
| `recommendations` | `NannyRecommendation[]` |
| `visitRecords` | `VisitRecord[]` |
| `isLoaded` | `boolean` |
| `isConciergeOpen` | `boolean` |

액션: `loadProfile`, `sendMessage`, `retryMessage`, `resolveSend`, `setActiveConversation`, `startConversation`, `openConcierge`, `closeConcierge`, `sendThreadMessage`, `addServiceRequest`, `requestChangeOrCancel`, `cancelServiceRequest`, `changeServiceRequest`, `rescheduleServiceRequest`, `submitVisitRating`, `updateFamilyBasic`, `setAvatar`, `setParentAppearance`, `updateProfilingAnswer`, `upsertChild`, `removeChild`, `upsertPlace`, `removePlace`, `addPlanContract`, `enterMemberView`, `exitMemberView`

### AppState

소스 `frontend/src/store/app-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `currentRole` | `UserRole` |
| `activeNavIndex` | `number` |
| `sidebarCollapsed` | `boolean` |

액션: `setRole`, `setActiveNavIndex`, `toggleSidebar`

### AuthState

소스 `frontend/src/store/auth-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `user` | `AuthUser \| null` |
| `loading` | `boolean` |

액션: `setUser`, `setLoading`

### BizApprovalState

소스 `frontend/src/store/biz-approval-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `requests` | `ApprovalRequest[]` |

액션: `submit`, `decide`, `withdraw`, `requestRevert`, `applyExternalDecisions`, `resetAll`

### BizCorporateState

소스 `frontend/src/store/biz-corporate-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `decisions` | `Record<string, ChildDecisionRecord>` |
| `registered` | `CorporateContract[]` |
| `registeredServices` | `ProductRow[]` |
| `registeredOverrides` | `PriceOverride[]` |
| `terminations` | `Record<string, ContractTerminationRecord>` |
| `auditLog` | `CorporateAuditRecord[]` |
| `drafts` | `CorporateRegistrationDraft[]` |

액션: `recordDecision`, `undoDecision`, `registerCorporate`, `terminateContract`, `resubmitRegistrationConditions`, `importCorporatesCsv`, `saveDraft`, `discardDraft`, `requestTermChanges`, `requestNextTerms`, `recordFeeEdit`, `resetAll`

### BizCouponState

소스 `frontend/src/store/biz-coupon-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `payments` | `CouponPaymentRecord[]` |
| `voucherObservations` | `Record<string, ElectronicVoucherObservation>` |
| `paperArrivals` | `Record<string, CouponReceiptRecord>` |

액션: `recordPayment`, `applyVoucherObservations`, `recordPaperArrival`, `undoPaperArrival`, `resetAll`

### BizDataCheckState

소스 `frontend/src/store/biz-data-check-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `assignments` | `Record<string, DataCheckAssignment>` |

액션: `assign`, `resolve`, `resetAll`

### BizMemberRequestState

소스 `frontend/src/store/biz-member-request-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `received` | `MemberChangeRequest[]` |
| `tracks` | `Record<string, MemberRequestTrack>` |
| `enrollments` | `Record<string, EnrollmentRecord>` |
| `enrollmentFacts` | `Record<string, EnrollmentFacts>` |

액션: `receive`, `transition`, `complete`, `confirmEnrollment`, `recordEnrollmentFact`, `resetAll`

### BizOperatorState

소스 `frontend/src/store/biz-operator-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `current` | `BizOperator` |

액션: `setOperator`

### BizPaymentSwitchState

소스 `frontend/src/store/biz-payment-switch-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `statuses` | `Record<string, SwitchStatus>` |

액션: `setStatus`, `resetAll`

### BizPeriodState

소스 `frontend/src/store/biz-period-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `nudges` | `Record<string, PeriodOperationRecord[]>` |
| `deferrals` | `Record<string, DeferralRecord>` |
| `locks` | `Record<string, PeriodLockRecord>` |
| `negativeResolutions` | `Record<string, NegativeResolutionRecord>` |
| `snapshotConfirmations` | `Record<string, SnapshotConfirmationRecord>` |
| `reportConfirmations` | `Record<string, ReportConfirmationRecord>` |
| `reportCancellations` | `ReportCancellationRecord[]` |

액션: `nudge`, `defer`, `undefer`, `lockPeriod`, `unlockPeriod`, `resolveNegative`, `confirmSnapshot`, `confirmReport`, `unconfirmReport`, `resetAll`

### BizReceivablesState

소스 `frontend/src/store/biz-receivables-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `clearedPayments` | `Record<string, ClearedPaymentRecord>` |
| `autoClearUndone` | `Record<string, OperationRecord>` |
| `differences` | `Record<string, DifferenceRecord>` |
| `issuedReceipts` | `Record<string, OperationRecord>` |
| `reminders` | `Record<string, ReminderRecord[]>` |
| `memberStatusOverrides` | `Record<string, string>` |
| `memberStatusLog` | `MemberStatusChange[]` |
| `paymentErrorActions` | `Record<string, PaymentErrorActionRecord[]>` |
| `importedClearings` | `Record<string, ImportedClearingRecord>` |
| `clearingImportLog` | `ClearingImportAuditRecord[]` |
| `refundRequests` | `RefundRequest[]` |
| `methodChangeRequests` | `PaymentMethodChangeRequest[]` |
| `paymentStopRequests` | `PaymentStopRequest[]` |
| `withdrawalSchedules` | `Record<string, { on: string; by: string }>` |
| `dunningExclusions` | `Record<string, DunningExclusionRecord>` |
| `dunningExclusionLog` | `DunningExclusionLogEntry[]` |

액션: `clearPayment`, `undoClearPayment`, `undoAutoClear`, `settleWithDifference`, `undoDifference`, `issueReceipt`, `recordReminder`, `suspendMember`, `reactivateMember`, `excludeFromDunning`, `undoDunningExclusion`, `recordPaymentErrorAction`, `importClearing`, `createRefundRequest`, `createMethodChangeRequest`, `markVoneRequestsSent`, `createPaymentStopRequest`, `markPaymentStopsSent`, `processWithdrawal`, `resetAll`, `isPaymentCleared`, `isReceiptIssued`, `isReceiptIssuable`, `memberStatus`, `canReactivate`

### BizRedBlackState

소스 `frontend/src/store/biz-red-black-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `pairs` | `RedBlackPair[]` |
| `documentNos` | `Record<string, string>` |
| `carryovers` | `Record<string, { memberNo: string; month: string }>` |

액션: `create`, `issueDocuments`, `resetAll`

### BizSavedViewsState

소스 `frontend/src/store/biz-saved-views-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `views` | `Record<string, SavedViewRecord>` |
| `requests` | `ExtractRequestRecord[]` |

액션: `save`, `remove`, `request`, `withdrawRequest`, `resetAll`

### ClientOverlayState

소스 `frontend/src/store/client-overlay-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `overlays` | `Record<string, ClientOverlay>` |
| `childPatchLog` | `ChildPatchLogEntry[]` |
| `directSuspendLog` | `DirectSuspendLogEntry[]` |

액션: `addChild`, `addContract`, `endContract`, `patchChild`, `suspendDirect`, `resumeDirect`, `applyMemberChange`, `linkCorpContract`, `patchBillingInfo`, `setContractDocument`

### ClosingSettingsState

소스 `frontend/src/store/closing-settings-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `settings` | `BillingSettingsInput` |

액션: `save`, `resetAll`

### ConsentState

소스 `frontend/src/store/consent-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `Partial<Record<ConsentScope, ConsentRecord>>` |

액션: `accept`, `setAiAssist`, `clear`

### ContactLogState

소스 `frontend/src/store/contact-log-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `ContactRecord[]` |

액션: `send`, `resetAll`

### ContactRecipientsState

소스 `frontend/src/store/contact-recipients-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `overrides` | `Record<string, ContactOverrides>` |

액션: `setRecipient`, `resetAll`

### CorpInvoiceDownloadState

소스 `frontend/src/store/corp-invoice-download-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `downloads` | `Record<string, CorpInvoiceDownload[]>` |

액션: `recordDownload`, `resetAll`

### CorpNoticeState

소스 `frontend/src/store/corp-notice-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `settings` | `CorpNoticeSettings` |
| `sent` | `CorpNoticeRecord[]` |

액션: `saveSettings`, `recordSent`, `resetAll`

### CorpPortalState

소스 `frontend/src/store/corp-portal-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `contractNo` | `string \| null` |
| `contactLabel` | `string` |

액션: `enter`, `leave`

### CorporateFeeState

소스 `frontend/src/store/corporate-fee-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `contracts` | `CorporateFeeContract[]` |

액션: `save`, `resetAll`

### CorporateRosterSnapshotState

소스 `frontend/src/store/corporate-roster-snapshot-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `snapshots` | `Record<string, Record<string, RosterSnapshotEntry[]>>` |

액션: `saveMonth`, `resetAll`

### CorporateRosterState

소스 `frontend/src/store/corporate-roster-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `leaves` | `Record<string, CorporateLeaveRecord>` |
| `suspensions` | `Record<string, CorporateSuspensionPeriod[]>` |

액션: `recordLeave`, `recordSuspension`, `recordResumption`, `resetAll`

### CouponIssuerPaymentState

소스 `frontend/src/store/coupon-issuer-payment-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `payments` | `CouponIssuerPayment[]` |

액션: `addPayment`, `markCleared`, `resetAll`

### CouponSettlementState

소스 `frontend/src/store/coupon-settlement-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `items` | `Record<string, ApprovedCoupon>` |
| `confirmations` | `Record<string, CouponConfirmation>` |

액션: `approve`, `settle`, `revoke`

### State

소스 `frontend/src/store/customer-feedback-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `drafts` | `Record<string, FeedbackInput>` |
| `cases` | `Record<string, FeedbackCase>` |

액션: `addExamples`, `resetExamples`, `setDraft`, `submit`, `createManual`, `accept`, `unaccept`, `update`, `revoke`, `reopenFromReply`

### DataDeletionState

소스 `frontend/src/store/data-deletion-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `DataDeletionRecord[]` |

액션: `record`, `resetAll`

### DirectModerationWordsState

소스 `frontend/src/store/direct-moderation-words-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `words` | `string[]` |

액션: `addWord`, `removeWord`, `reset`

### DisasterState

소스 `frontend/src/store/disaster-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `event` | `DisasterEventRecord \| null` |
| `checkIns` | `DisasterCheckIn[]` |
| `chats` | `DisasterChat[]` |

액션: `startEvent`, `endEvent`, `recordCheckIn`, `sendChat`, `resetAll`

### DocumentLogState

소스 `frontend/src/store/document-log-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `actions` | `Record<string, DocumentActionRecord>` |
| `certificateIssues` | `Record<string, CertificateIssueRecord>` |

액션: `recordAction`, `undoAction`, `recordCertificateIssue`, `resetAll`

### FavoriteServiceState

소스 `frontend/src/store/favorite-service-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `favorites` | `string[]` |

액션: `toggle`, `isFavorite`

### FollowupConversationState

소스 `frontend/src/store/followup-conversation-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `threads` | `Record<string, FollowupConversation>` |

액션: `send`, `reply`, `retract`, `edit`

### SupportState

소스 `frontend/src/store/headquarters-support-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `tickets` | `Record<string, Ticket>` |

액션: `ask`, `answer`

### InquiryLogState

소스 `frontend/src/store/inquiry-log-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `entries` | `Record<string, Inquiry>` |

액션: `createMemberInquiry`, `reply`, `updateStatus`, `linkOrder`

### IntegrationJobState

소스 `frontend/src/store/integration-job-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `jobs` | `IntegrationJob[]` |

액션: `importCsv`, `record`, `resetAll`

### IrregularState

소스 `frontend/src/store/irregular-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `cases` | `IrregularCase[]` |

액션: `addCase`, `updateCase`, `removeCase`, `setAssignee`, `setStatus`, `addComment`, `resolve`, `attachOrder`, `saveDraft`, `discardDraft`

### LineWorksState

소스 `frontend/src/store/line-works-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `links` | `LwLinkOverrides` |
| `qaHistory` | `Record<string, QaEntry[]>` |

액션: `linkTalk`, `unlinkTalk`, `addQaEntry`

### SyncState

소스 `frontend/src/store/line-works-sync-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `talks` | `TalkSnapshot` |
| `busy` | `boolean` |
| `checkedAt` | `Record<string, string>` |
| `error` | `string \| null` |
| `message` | `string` |

액션: `refresh`

### MatchingRulesState

소스 `frontend/src/store/matching-rules-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `ruleEnabled` | `Record<string, boolean>` |
| `escalation` | `EscalationHours` |
| `log` | `RuleChangeEntry[]` |

액션: `toggleRule`, `setEscalation`

### MatchingWeightsState

소스 `frontend/src/store/matching-weights-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `weights` | `MatchingWeights` |
| `history` | `WeightChangeEntry[]` |
| `trial` | `WeightTrial \| null` |

액션: `saveWeights`, `rollbackTo`, `endTrial`

### MediaState

소스 `frontend/src/store/media-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `MediaRecord[]` |

액션: `register`, `setMemberVisibility`, `markDeleted`, `seed`

### MemberDirectState

소스 `frontend/src/store/member-direct-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `drafts` | `Record<string, string>` |
| `readCounts` | `Record<string, number>` |

액션: `setDraft`, `markRead`

### DocumentState

소스 `frontend/src/store/member-document-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `history` | `DocumentHistory[]` |

액션: `record`

### MemberFunnelState

소스 `frontend/src/store/member-funnel-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `transitions` | `Record<string, FunnelTransition[]>` |

액션: `advance`, `resetAll`

### DiscoveryState

소스 `frontend/src/store/member-nanny-favorites-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `ids` | `string[]` |
| `preference` | `FamilyDiscoveryPreference` |
| `dismissed` | `string[]` |

### MemberNoticeState

소스 `frontend/src/store/member-notice-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `readIds` | `string[]` |

액션: `markRead`

### MemberOrderState

소스 `frontend/src/store/member-order-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `orders` | `Record<string, CooSysOrder>` |

액션: `addOrder`

### MemberPaymentRegistrationState

소스 `frontend/src/store/member-payment-registration-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `byMember` | `Record<string, MemberDebitApplication>` |

액션: `applyDirectDebit`

### MemberRequestActionState

소스 `frontend/src/store/member-request-action-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `actions` | `Record<string, MemberRequestAction>` |
| `cancellations` | `Record<string, CancelRecord>` |
| `changes` | `Record<string, MemberRequestChange>` |

액션: `add`, `cancel`, `change`

### SelectionState

소스 `frontend/src/store/member-selection-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `byClient` | `Record<string, MemberSelection>` |

액션: `update`, `clear`

### MemberServiceState

소스 `frontend/src/store/member-service-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `byMember` | `Record<string, string>` |

액션: `select`

### MunicipalInvoiceState

소스 `frontend/src/store/municipal-invoice-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `Record<string, MunicipalInvoiceStatusRecord>` |
| `auditLog` | `MunicipalInvoiceAuditRecord[]` |
| `payments` | `MunicipalPaymentProjection[]` |

액션: `setStatus`, `setAttachmentReceived`, `submit`, `importPayments`, `resetAll`

### MunicipalityContractState

소스 `frontend/src/store/municipality-contract-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `overrides` | `Record<string, string>` |
| `cancelledSubsidySettings` | `Record<string, boolean>` |

액션: `setMunicipality`, `setIncludeCancelled`, `resetAll`

### NannyAvailabilityState

소스 `frontend/src/store/nanny-availability-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `entries` | `NannyNgEntry[]` |

액션: `addEntries`, `updateEntry`, `removeEntry`

### BoardPresetsState

소스 `frontend/src/store/nanny-board-presets-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `presets` | `BoardPreset[]` |
| `notice` | `string` |

액션: `save`, `remove`

### NannyFlagsState

소스 `frontend/src/store/nanny-flags-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `debutSupport` | `Record<string, boolean>` |
| `dashinStop` | `Record<string, DashinStopOverride>` |
| `directStop` | `Record<string, DirectSuspension>` |
| `directStopLog` | `DirectStopLogEntry[]` |

액션: `setDebutSupport`, `clearDebutSupport`, `setDashinStop`, `clearDashinStop`, `setDirectStop`, `clearDirectStop`

### State

소스 `frontend/src/store/nanny-interview-request-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `loadError` | `string \| null` |
| `records` | `Record<string, InterviewRecord>` |

액션: `request`, `confirm`

### NannyMemoState

소스 `frontend/src/store/nanny-memo-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `memos` | `NannyMemo[]` |

액션: `addMemo`, `deleteMemo`, `getMemos`

### NannyNgNudgeState

소스 `frontend/src/store/nanny-ng-nudge-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `NgNudgeRecord[]` |

액션: `add`

### NannyNoticeState

소스 `frontend/src/store/nanny-notice-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `readIds` | `string[]` |

액션: `markRead`

### NannyNotificationSettingsState

소스 `frontend/src/store/nanny-notification-settings-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `settings` | `NannyNotifSettings` |

액션: `setChannel`, `retrySave`

### NannyPublicProfileState

소스 `frontend/src/store/nanny-public-profile-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `profiles` | `Record<string, NannyPublicProfile>` |

액션: `saveDraft`, `publish`, `unpublish`, `submitInitial`, `approveInitial`, `returnInitial`

### ReceivedLetterState

소스 `frontend/src/store/nanny-received-letter-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `Record<string, ReceivedLetter>` |

액션: `add`, `remove`

### NannyThanksState

소스 `frontend/src/store/nanny-thanks-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `readIds` | `string[]` |

액션: `markRead`

### NoticeState

소스 `frontend/src/store/notice-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `notices` | `PostedNotice[]` |
| `nextSeq` | `number` |

액션: `post`, `publish`, `resetAll`

### OffSystemSalesState

소스 `frontend/src/store/off-system-sales-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `sales` | `OffSystemSale[]` |

액션: `add`, `resetAll`

### OrderDraftState

소스 `frontend/src/store/order-draft-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `drafts` | `OrderDraft[]` |
| `migratedLegacyDrafts` | `boolean` |

액션: `upsertDraft`, `discardDraft`, `migrateLegacyIfNeeded`

### PersistedDraftState

소스 `frontend/src/store/order-draft-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `drafts` | `OrderDraft[]` |
| `migratedLegacyDrafts` | `boolean` |

### OrderListDefaultsState

소스 `frontend/src/store/order-list-defaults-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `conditions` | `OrderListConditions \| null` |
| `notice` | `string` |

액션: `save`

### OrderOverlayState

소스 `frontend/src/store/order-overlay-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `overlays` | `Record<string, OrderOverlay>` |

액션: `reviewOperations`, `setContactPreference`, `sendCareEvent`, `setApproach`, `setAttachments`, `appendLogs`, `setAssignment`, `setResult`, `setNannyResult`, `setCdnComment`, `setHeld`, `setOrderEdit`, `setMemberRequestEdit`, `setReturnContact`, `setNannyFollowUp`, `clearNannyFollowUp`, `appendDirectMessages`, `sendDirectMessage`, `sendDirectPhotoMessage`, `suspendDirect`, `resumeDirect`, `hideDirectMessage`, `unhideDirectMessage`, `setCancel`, `confirmCancelByNanny`, `resetOverlay`, `addInvoiceAdjustment`, `removeInvoiceAdjustment`, `setBoardOverride`, `setUrgentPosting`, `setKeepSearching`, `addUrgentCandidate`, `confirmUrgentCandidate`

### PaymentNotificationState

소스 `frontend/src/store/payment-notification-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `preferences` | `PaymentNotificationPreferences` |
| `notifications` | `PaymentNotification[]` |

액션: `updatePreferences`, `recordImport`, `resetAll`

### ReceiptIssueState

소스 `frontend/src/store/receipt-issue-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `records` | `ReceiptIssueRecord[]` |

액션: `issue`, `resetAll`

### RegisteredClientsState

소스 `frontend/src/store/registered-clients-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `clients` | `Record<string, CooSysClient>` |
| `routes` | `Record<string, ReceptionFunnelRoute>` |

액션: `addClient`

### RegularOrderPatternState

소스 `frontend/src/store/regular-order-pattern-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `patterns` | `RegularOrderPattern[]` |
| `lastNumber` | `number` |

액션: `addPattern`, `updatePattern`, `removePattern`, `resetAll`

### RequestThreadState

소스 `frontend/src/store/request-thread-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `threads` | `Record<string, RequestThread>` |

액션: `append`, `reply`

### RewardLinesState

소스 `frontend/src/store/reward-lines-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `lines` | `OffOrderRewardLine[]` |
| `auditLog` | `RewardLineAuditRecord[]` |

액션: `add`, `importCsv`, `resetAll`

### SentThanksState

소스 `frontend/src/store/sent-thanks-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `sent` | `ThanksMessage[]` |

액션: `send`

### UiScaleState

소스 `frontend/src/store/ui-scale-store.ts`

| 상태 필드 | 타입 |
|---|---|
| `scale` | `UiScale` |

액션: `setScale`
