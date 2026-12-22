# 커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

공지·연락·문의·고객의 소리·감사 메시지·다이렉트 메시지·재해 연락·서류·미디어를 다룹니다.

- 핵심 엔티티 **28개** · 기타 타입 39개 · 코드값(열거형) 36개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [FollowupConversation](#followupconversation) | 6 | 코디네이트, 공통UI, 사용자, 내니 | store | — | `store/followup-conversation-store.ts` |
| [Inquiry](#inquiry) | 19 | 코디네이트 | generateInquiries() | — | `lib/mock-data-inquiries.ts` |
| [FeedbackCase](#feedbackcase) | 15 | 코디네이트, 공통UI | store | `feedback_cases` | `lib/customer-feedback.ts` |
| [MediaRecord](#mediarecord) | 17 | 코디네이트 | MEMBER_VISIT_REPORT_SEED | — | `lib/media-registry.ts` |
| [NoticeAttachment](#noticeattachment) | 4 | 코디네이트, 내니 | — | — | `lib/notice-attachments.ts` |
| [PostedNotice](#postednotice) | 15 | 코디네이트, 업무관리 | store | — | `lib/notice-posting.ts` |
| [ThanksMessage](#thanksmessage) | 12 | 코디네이트, 내니 | mockThanksMessages(24), buildSentThanks() | `thanks_messages` | `types/thanks.ts` |
| [ConsultationCriteria](#consultationcriteria) | 10 | 코디네이트 | EMPTY_CRITERIA(10) | — | `lib/consultation-search.ts` |
| [ContactTemplate](#contacttemplate) | 5 | 업무관리 | CONTACT_TEMPLATES(13) | — | `lib/customer-contact.ts` |
| [FeedbackInput](#feedbackinput) | 5 | 사용자 | store | — | `lib/customer-feedback.ts` |
| [LwMessage](#lwmessage) | 4 | 코디네이트 | — | — | `lib/mock-data-lineworks.ts` |
| [NannyEvent](#nannyevent) | 22 | 내니 | mockEvents | `worker_events` | `lib/mock-data-events.ts` |
| [NannyNotice](#nannynotice) | 8 | 내니 | NANNY_NOTICES(8), buildNannyNotices() | — | `lib/mock-data-notices.ts` |
| [QaEntry](#qaentry) | 4 | 코디네이트 | store | — | `store/line-works-store.ts` |
| [ThanksSender](#thankssender) | 5 | 코디네이트 | — | — | `types/thanks.ts` |
| [ContactNumber](#contactnumber) | 3 | — | CONTACT_NUMBERS(2) | — | `lib/contact-numbers.ts` |
| [ContactOverrides](#contactoverrides) | 3 | — | store | — | `lib/contact-recipients.ts` |
| [ContactRecord](#contactrecord) | 7 | — | store | — | `lib/customer-contact.ts` |
| [DisasterChat](#disasterchat) | 4 | — | store | — | `lib/disaster-chat.ts` |
| [DisasterCheckIn](#disastercheckin) | 7 | — | store | — | `store/disaster-store.ts` |
| [DisasterEventRecord](#disastereventrecord) | 5 | — | store | — | `lib/disaster-chat.ts` |
| [DocumentActionRecord](#documentactionrecord) | 6 | — | store | — | `store/document-log-store.ts` |
| [IllustrationAsset](#illustrationasset) | 4 | — | ILLUSTRATIONS(11) | — | `lib/illustrations.ts` |
| [LwTalk](#lwtalk) | 5 | — | LW_TALKS(7) | — | `lib/mock-data-lineworks.ts` |
| [NannyDocument](#nannydocument) | 4 | — | NANNY_DOCUMENTS(9) | — | `lib/mock-data-documents.ts` |
| [SpotIllustrationAsset](#spotillustrationasset) | 5 | — | SPOT_ILLUSTRATIONS(16) | — | `lib/illustrations.ts` |
| [ThanksTemplate](#thankstemplate) | 4 | — | THANKS_TEMPLATES(9) | — | `types/thanks.ts` |
| [Ticket](#ticket) | 9 | — | store | — | `store/headquarters-support-store.ts` |

## 핵심 엔티티 상세

### FollowupConversation

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/followup-conversation-store.ts` |
| 사용 화면(앱) | 코디네이트, 공통UI, 사용자, 내니 — UI 파일 6개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useFollowupConversationStore` (sessionStorage: `followup-conversations`) |
| 참조 엔티티 | [FollowupMessage](#followupmessage) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `caseId` | イレギュラー案件ID | `string` | ● | DB 사전 `case_id` |
| `audience` | 公開先区分 | `'family' \| 'nanny'` | ● | DB 사전 `audience` |
| `recipient` |  | `string` | ● |  |
| `subject` | 対象区分 | `string` | ● | DB 사전 `subject` |
| `messages` |  | `FollowupMessage[]` | ● |  |

### Inquiry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-inquiries.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 4개, 데이터 계층 참조 6개 |
| 목업 데이터 | `generateInquiries()` @ `lib/mock-data-inquiries.ts` |
| 상태 저장소 | `useInquiryLogStore` (sessionStorage: `inquiry-log-storage`) |
| 피참조 | [InteractionSources](01-member.md#interactionsources), [MyInquiries](08-dashboard.md#myinquiries) |
| ID 참조 (추정) | `clientId` → [AdminClient](03-order.md#adminclient).id<br>`mbrno` → [CooSysClient](03-order.md#coosysclient).mbrno<br>`odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `clientId` 🔗 [AdminClient](03-order.md#adminclient).id |  | `string` |  |  |
| `messages` |  | `{ from: "member" \| "coordinator"; text: string; at: string }[]` |  |  |
| `id` |  | `string` | ● |  |
| `receivedAt` |  | `string` | ● |  |
| `source` |  | `InquirySource = 'CTI(電話)' / 'メール' / 'WEB' / 'アプリ' / 'LINE'` | ● |  |
| `fromType` |  | `'member' \| 'staff'` | ● |  |
| `fromName` |  | `string` | ● |  |
| `fromId` |  | `string` |  |  |
| `mbrno` 🔗 [CooSysClient](03-order.md#coosysclient).mbrno |  | `string` |  |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `category` |  | `InquiryCategory = '料金' / '利用方法' / 'オーダー変更' / '支払い' / 'クレーム' / '退会希望' / '研修' / 'その他'` | ● |  |
| `content` |  | `string` | ● |  |
| `status` | 状態 | `InquiryStatus = 'open' / 'in_progress' / 'transferred' / 'resolved' / 'closed'` | ● | DB 사전 `status` |
| `assignedTo` |  | `string` |  |  |
| `ctiCallDurationSec` |  | `number` |  |  |
| `resolvedAt` | 解消日時 | `string` |  | DB 사전 `resolved_at` |
| `hasTransfer` |  | `boolean` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `history` |  | `string[]` | ● |  |

### FeedbackCase

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/customer-feedback.ts` (상속/결합: `FeedbackInput`) |
| 사용 화면(앱) | 코디네이트, 공통UI — UI 파일 2개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useCustomerFeedbackStore` (sessionStorage: `customer-feedback-intake`) |
| 차기 DB 후보 (추정) | `feedback_cases` — 일치 컬럼: status, priority, waiting_for |
| 참조 엔티티 | [FeedbackSource](#feedbacksource) |
| 피참조 | [FollowupUpdate](#followupupdate), [FollowupRefinement](#followuprefinement) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `demo` |  | `boolean` |  |  |
| `id` |  | `string` | ● |  |
| `publicId` |  | `string` | ● |  |
| `source` |  | `FeedbackSource` | ● |  |
| `at` |  | `string` | ● |  |
| `status` | 状態 | `'new' \| 'active' \| 'closed'` | ● | DB `feedback_cases.status` |
| `owner` |  | `string` | ● |  |
| `due` |  | `string` | ● |  |
| `priority` | 優先度区分 | `FeedbackPriority = 'unassessed' / 'standard' / 'priority' / 'immediate'` |  | DB `feedback_cases.priority` |
| `acceptedAt` |  | `string` |  |  |
| `nextAction` |  | `string` |  |  |
| `waitingFor` | 待ち先区分 | `FeedbackWaitingFor = 'none' / 'family' / 'nanny' / 'internal'` |  | DB `feedback_cases.waiting_for` |
| `intakeChannel` |  | `FeedbackIntakeChannel = 'phone' / 'email' / 'line' / 'staff' / 'other'` |  |  |
| `intakeKind` |  | `FeedbackIntakeKind = 'concern' / 'praise' / 'general'` |  |  |
| `history` |  | `{ at: string; actor: string; kind: string; note: string }[]` | ● |  |

### MediaRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/media-registry.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 2개, 데이터 계층 참조 4개 |
| 목업 데이터 | `MEMBER_VISIT_REPORT_SEED` @ `lib/mock-member-visit-report-sample.ts` |
| 상태 저장소 | `useMediaStore` (sessionStorage: `media-registry`) |
| 참조 엔티티 | [MediaVisibility](#mediavisibility) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno<br>`visitId` → [VisitRecord](01-member.md#visitrecord).id<br>`nannyUid` → [CooSysNanny](03-order.md#coosysnanny).employeeUid |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `MediaKind = 'care-report' / 'direct' / 'letter' / 'resource' / 'profile' / 'receipt'` | ● |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `visitId` 🔗 [VisitRecord](01-member.md#visitrecord).id |  | `string` |  |  |
| `memberNo` | 会員番号 | `string` |  | DB 사전 `member_no` |
| `nannyUid` 🔗 [CooSysNanny](03-order.md#coosysnanny).employeeUid |  | `number` |  |  |
| `blobRef` |  | `string` | ● |  |
| `title` |  | `string` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |
| `createdBy` | 作成者 | `MediaCreatedBy = 'member' / 'nanny' / 'cdn'` | ● | DB 사전 `created_by` |
| `visibility` |  | `MediaVisibility` | ● |  |
| `retentionUntil` | 保持期限日 | `string \| null` | ● | DB 사전 `retention_until` |
| `deletedAt` | 削除日時 | `string` |  | DB 사전 `deleted_at` |
| `deleteReason` |  | `string` |  |  |
| `deletedBy` |  | `string` |  |  |
| `publishedAt` | 公開日時 | `string` |  | DB 사전 `published_at` |
| `publishedBy` | 公開者 | `string` |  | DB 사전 `published_by` |

### NoticeAttachment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/notice-attachments.ts` |
| 사용 화면(앱) | 코디네이트, 내니 — UI 파일 2개, 데이터 계층 참조 3개 |
| 피참조 | [NannyNotice](#nannynotice), [CompanyNews](02-nanny.md#companynews), [PostedNotice](#postednotice), [StaffNoticeReading](#staffnoticereading) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `mimeType` | MIME種別 | `string` | ● | DB 사전 `mime_type` |
| `size` |  | `number` | ● |  |

### PostedNotice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 사용 화면(앱) | 코디네이트, 업무관리 — UI 파일 2개, 데이터 계층 참조 4개 |
| 상태 저장소 | `useNoticeStore` (localStorage: `notice-posting`) |
| 참조 엔티티 | [NoticeAttachment](#noticeattachment) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `important` |  | `boolean` |  |  |
| `id` |  | `string` | ● |  |
| `audience` | 公開先区分 | `NoticeAudience = 'nanny' / 'member' / 'both'` | ● | DB 사전 `audience` |
| `title` |  | `string` | ● |  |
| `body` | 本文 | `string` | ● | DB 사전 `body` |
| `startDate` |  | `string` | ● |  |
| `endDate` |  | `string` | ● |  |
| `status` | 状態 | `NoticeStatus = 'draft' / 'requested' / 'published'` | ● | DB 사전 `status` |
| `postedBy` |  | `string` | ● |  |
| `postedAt` | 計上日時 | `string` | ● | DB 사전 `posted_at` |
| `publishedBy` | 公開者 | `string` |  | DB 사전 `published_by` |
| `publishedAt` | 公開日時 | `string` |  | DB 사전 `published_at` |
| `category` |  | `string` |  |  |
| `staffAudience` |  | `StaffAudience = '全スタッフ' / 'コーディネータ' / 'ナニー'` |  |  |
| `attachments` |  | `NoticeAttachment[]` |  |  |

### ThanksMessage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/thanks.ts` |
| 사용 화면(앱) | 코디네이트, 내니 — UI 파일 2개, 데이터 계층 참조 4개 |
| 목업 데이터 | `mockThanksMessages` (24건) @ `lib/mock-data-thanks.ts`<br>`buildSentThanks()` @ `lib/thanks-send.ts` |
| 상태 저장소 | `useSentThanksStore` (sessionStorage: `sent-thanks-storage`) |
| 차기 DB 후보 (추정) | `thanks_messages` — 일치 컬럼: emoji, created_at |
| 참조 엔티티 | [ThanksSender](#thankssender) |
| ID 참조 (추정) | `recipientNannyId` → [AdminNanny](03-order.md#adminnanny).id<br>`templateId` → [ThanksTemplate](#thankstemplate).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `sender` |  | `ThanksSender` | ● |  |
| `recipientNannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `recipientNannyName` |  | `string` | ● |  |
| `message` |  | `string` | ● |  |
| `templateId` 🔗 [ThanksTemplate](#thankstemplate).id |  | `string` |  |  |
| `emoji` | 絵文字 | `string` |  | DB `thanks_messages.emoji` |
| `relatedJobId` |  | `string` |  |  |
| `relatedClientName` |  | `string` |  |  |
| `relatedDate` |  | `string` |  |  |
| `createdAt` | 作成日時 | `string` | ● | DB `thanks_messages.created_at` |
| `isRead` |  | `boolean` | ● |  |

### ConsultationCriteria

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/consultation-search.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `EMPTY_CRITERIA` (10건) @ `lib/consultation-search.ts` |
| 피참조 | [ConsultationDraft](#consultationdraft) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `date` |  | `string` | ● |  |
| `endDate` |  | `string` | ● |  |
| `start` |  | `string` | ● |  |
| `end` |  | `string` | ● |  |
| `station` |  | `string` | ● |  |
| `months` |  | `string` | ● |  |
| `qualification` |  | `string` | ● |  |
| `newborn` |  | `Preference = 'off' / 'required' / 'preferred'` | ● |  |
| `tokyoBs` |  | `Preference = 'off' / 'required' / 'preferred'` | ● |  |
| `night` |  | `Preference = 'off' / 'required' / 'preferred'` | ● |  |

### ContactTemplate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/customer-contact.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `CONTACT_TEMPLATES` (13건) @ `lib/customer-contact.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `purpose` | 関係種別 | `ContactPurpose` | ● | DB 사전 `purpose` |
| `subject` | 対象区分 | `string` | ● | DB 사전 `subject` |
| `body` | 本文 | `string` | ● | DB 사전 `body` |

### FeedbackInput

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 사용 화면(앱) | 사용자 — UI 파일 1개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useCustomerFeedbackStore` (sessionStorage: `customer-feedback-intake`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `positive` | ポジティブ | `string` | ● | 화면 라벨(공통) |
| `concern` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` |  | DB 사전 `rating` |
| `contact` |  | `boolean` | ● |  |
| `sharePraise` |  | `boolean` | ● |  |

### LwMessage

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-lineworks.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 3개 |
| 피참조 | [LwTalk](#lwtalk) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `sender` |  | `'client' \| 'concierge'` | ● |  |
| `text` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### NannyEvent

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-events.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockEvents` @ `lib/mock-data-events.ts` |
| 차기 DB 후보 (추정) | `worker_events` — 일치 컬럼: title, category, format, start_time, end_time, capacity, description, presenter_role, is_mandatory, signup_deadline, highlights, status |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` | 題名 | `string` | ● | DB `worker_events.title` |
| `category` | イベント分類区分 | `EventCategory = 'training' / 'social' / 'award' / 'seminar'` | ● | DB `worker_events.category` |
| `format` | 開催形式区分 | `EventFormat = 'online' / 'offline' / 'hybrid'` | ● | DB `worker_events.format` |
| `date` |  | `string` | ● |  |
| `startTime` | 開始時刻 | `string` | ● | DB `worker_events.start_time` |
| `endTime` | 終了時刻 | `string` | ● | DB `worker_events.end_time` |
| `location` |  | `string` | ● |  |
| `capacity` | 定員数 | `number` | ● | DB `worker_events.capacity` |
| `currentParticipants` |  | `number` | ● |  |
| `description` | 案内文 | `string` | ● | DB `worker_events.description` |
| `presenter` |  | `string` |  |  |
| `presenterRole` | 講師肩書 | `string` |  | DB `worker_events.presenter_role` |
| `tags` |  | `string[]` | ● |  |
| `relatedSkills` |  | `string[]` |  |  |
| `isMandatory` | 必修フラグ | `boolean` | ● | DB `worker_events.is_mandatory` |
| `signupDeadline` | 申込締切日 | `string` |  | DB `worker_events.signup_deadline` |
| `highlights` | 当日要点 | `string[]` |  | DB `worker_events.highlights` |
| `audience` | 対象 | `string` |  | 화면 `mock-data-events.ts` |
| `participationFee` | 参加費 | `string` |  | 화면 `mock-data-events.ts` |
| `travelExpense` | 交通費 | `string` |  | 화면 `mock-data-events.ts` |
| `status` | 状態 | `EventStatus = 'upcoming' / 'today' / 'past'` | ● | DB `worker_events.status` |

### NannyNotice ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-notices.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 3개 |
| 목업 데이터 | `NANNY_NOTICES` (8건) @ `lib/mock-data-notices.ts`<br>`buildNannyNotices()` @ `lib/nanny-app-notice.ts` |
| 참조 엔티티 | [NoticeAttachment](#noticeattachment) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `important` |  | `boolean` |  |  |
| `id` |  | `string` | ● |  |
| `category` |  | `NoticeCategory = 'クーポン' / '研修' / 'インセンティブ' / '説明会' / 'お知らせ'` | ● |  |
| `title` |  | `string` | ● |  |
| `body` | 本文 | `string` | ● | DB 사전 `body` |
| `publishedAt` | 公開日時 | `string` | ● | DB 사전 `published_at` |
| `trainingReminderCourseId` |  | `string` |  |  |
| `attachments` |  | `NoticeAttachment[]` |  |  |

### QaEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/line-works-store.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useLineWorksStore` (localStorage: `admin-line-works`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `q` |  | `string` | ● |  |
| `answer` |  | `string \| null` | ● |  |
| `sourceMessageIds` |  | `string[]` | ● |  |
| `at` |  | `string` | ● |  |

### ThanksSender

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/thanks.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 1개 |
| 피참조 | [ThanksMessage](#thanksmessage) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `type` |  | `ThanksSenderType = 'operator' / 'employee' / 'colleague' / 'member'` | ● |  |
| `role` |  | `string` | ● |  |
| `name` |  | `string` |  |  |
| `branch` |  | `string` |  |  |
| `senderId` |  | `string` |  |  |

### ContactNumber

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/contact-numbers.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CONTACT_NUMBERS` (2건) @ `lib/contact-numbers.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `tel` |  | `string` | ● |  |
| `hours` | 時間 | `string` | ● | 화면 라벨(공통) |

### ContactOverrides

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/contact-recipients.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useContactRecipientsStore` (localStorage: `contact-recipients`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `invoice` | 請求書用 | `string` |  | 화면 `contact-recipients.ts` |
| `receipt` | 領収書用 | `string` |  | 화면 `contact-recipients.ts` |
| `notice` | 連絡・通知用 | `string` |  | 화면 `contact-recipients.ts` |

### ContactRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/customer-contact.ts` (상속/결합: `ContactDraft`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useContactLogStore` (localStorage: `biz-contact-log`) |
| ID 참조 (추정) | `templateId` → [ThanksTemplate](#thankstemplate).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `templateId` 🔗 [ThanksTemplate](#thankstemplate).id |  | `string` |  |  |
| `purpose` | 関係種別 | `ContactPurpose` | ● | DB 사전 `purpose` |
| `memberNo` | 会員番号 | `string` |  | DB 사전 `member_no` |
| `targetKey` |  | `string` |  |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### DisasterChat

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDisasterStore` (sessionStorage: `disaster-contact`) |
| 참조 엔티티 | [DisasterChatMessage](#disasterchatmessage) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `role` |  | `DisasterRole = 'nanny' / 'member'` | ● |  |
| `personId` | 人物ID | `string` | ● | DB 사전 `person_id` |
| `name` |  | `string` |  |  |
| `messages` |  | `DisasterChatMessage[]` | ● |  |

### DisasterCheckIn ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/disaster-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDisasterStore` (sessionStorage: `disaster-contact`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `role` |  | `DisasterRole = 'nanny' / 'member'` | ● |  |
| `personId` | 人物ID | `string` | ● | DB 사전 `person_id` |
| `name` |  | `string` |  |  |
| `status` | 状態 | `string` | ● | DB 사전 `status` |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `at` |  | `string` | ● |  |
| `channel` |  | `'app' \| 'phone'` | ● |  |

### DisasterEventRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDisasterStore` (sessionStorage: `disaster-contact`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `DisasterKind = 'real' / 'drill'` | ● |  |
| `startedAt` | 開始日時 | `string` | ● | DB 사전 `started_at` |
| `startedBy` |  | `string` | ● |  |
| `endedAt` | 終了日時 | `string` |  | DB 사전 `ended_at` |

### DocumentActionRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/document-log-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDocumentLogStore` (localStorage: `biz-document-log`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `rowId` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `kind` |  | `DocumentActionKind = 'fix-recipient' / 'resend-secondary' / 'switch-mypage'` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `detail` |  | `string` |  |  |

### IllustrationAsset

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/illustrations.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ILLUSTRATIONS` (11건) @ `lib/illustrations.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `file` |  | `string` | ● |  |
| `width` |  | `960` | ● |  |
| `height` |  | `640` | ● |  |
| `intent` |  | `string` | ● |  |

### LwTalk

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-lineworks.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `LW_TALKS` (7건) @ `lib/mock-data-lineworks.ts` |
| 참조 엔티티 | [LwMessage](#lwmessage) |
| 피참조 | [InteractionSources](01-member.md#interactionsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `talkId` |  | `string` | ● |  |
| `displayName` |  | `string` | ● |  |
| `lwUserId` |  | `string` | ● |  |
| `initialMbrno` |  | `string` |  |  |
| `messages` |  | `LwMessage[]` | ● |  |

### NannyDocument

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-documents.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `NANNY_DOCUMENTS` (9건) @ `lib/mock-data-documents.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `category` |  | `DocumentCategory = 'マニュアル' / '規定' / '申込書'` | ● |  |
| `title` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |

### SpotIllustrationAsset

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/illustrations.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SPOT_ILLUSTRATIONS` (16건) @ `lib/illustrations.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `file` |  | `string` | ● |  |
| `width` |  | `512` | ● |  |
| `height` |  | `512` | ● |  |
| `label` |  | `string` | ● |  |
| `intent` |  | `string` | ● |  |

### ThanksTemplate

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/thanks.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `THANKS_TEMPLATES` (9건) @ `types/thanks.ts` |
| ID로 피참조 (추정) | [ThanksMessage](#thanksmessage).templateId, [ContactRecord](#contactrecord).templateId — [관계 목록](12-relations.md#thankstemplate-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `emoji` |  | `string` | ● |  |
| `text` |  | `string` | ● |  |
| `applicableTo` |  | `ThanksSenderType[] = 'operator' / 'employee' / 'colleague' / 'member'` | ● |  |

### Ticket

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/headquarters-support-store.ts` (상속/결합: `TicketContext`) |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useHeadquartersSupportStore` (sessionStorage: `headquarters-support`) |
| ID 참조 (추정) | `nannyUid` → [CooSysNanny](03-order.md#coosysnanny).employeeUid |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `nannyUid` 🔗 [CooSysNanny](03-order.md#coosysnanny).employeeUid |  | `number` | ● |  |
| `question` |  | `string` | ● |  |
| `sourceIds` |  | `string[]` | ● |  |
| `helpVersion` |  | `string` |  |  |
| `at` |  | `string` | ● |  |
| `answer` |  | `string` |  |  |
| `answeredAt` |  | `string` |  |  |
| `resultRevisions` |  | `{ question: string; at: string }[]` |  |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="followupsummary"></a>FollowupSummary | total, awaiting, latestSubject? | 공통UI, 사용자, 내니 | `lib/followup-summary.ts` |
| <a id="careevent"></a>CareEvent | actorUid, actorName, children, sentAt, relatedEventId? | 내니 | `lib/direct-care.ts` |
| <a id="directmessagewindow"></a>DirectMessageWindow | phase, canSend, opensAt, careEndAt, careEndSource, closesAt | 코디네이트, 내니 | `lib/direct-message-window.ts` |
| <a id="thanksrecipient"></a>ThanksRecipient | staffCode, nannyName | 코디네이트, 사용자 | `lib/thanks-send.ts` |
| <a id="documentloginput"></a>DocumentLogInput | invoices, receipts, certificates, notices?, failedMemberNos | 업무관리 | `lib/document-log.ts` |
| <a id="feedbacksource"></a>FeedbackSource | key, clientId, date, nannyName, nannyUid?, orderId?, ready | 사용자 | `lib/customer-feedback.ts` |
| <a id="followupmessage"></a>FollowupMessage | id, from, text, at, retractedAt?, editedAt?, originalText? | 공통UI | `store/followup-conversation-store.ts` |
| <a id="followuprefinement"></a>FollowupRefinement | priority?, query? | 코디네이트 | `lib/customer-followup.ts` |
| <a id="caredraft"></a>CareDraft | id, kind, minutes?, childIds, occurredAt, note, correctionOf?, reason | — | `lib/direct-care.ts` |
| <a id="consultationdraft"></a>ConsultationDraft | criteria, codes, note | — | `lib/consultation-search.ts` |
| <a id="contactdraft"></a>ContactDraft | to, subject, body | — | `lib/customer-contact.ts` |
| <a id="contactline"></a>ContactLine | label, tel, hours, href, text | — | `lib/contact-numbers.ts` |
| <a id="coordinatormessage"></a>CoordinatorMessage | text, by | — | `lib/coordinator-message.ts` |
| <a id="deliverycountinput"></a>DeliveryCountInput | invoices, receipts, notices, deliveryByMember | — | `lib/document-log.ts` |
| <a id="directphotosendinput"></a>DirectPhotoSendInput | nannyUid, text, photoId | — | `lib/direct-photo-media.ts` |
| <a id="directthreadsummary"></a>DirectThreadSummary | odrno, orderDate, mbrno, clientName, assignedNannyUid?, assignedNannyName?, count, latest, suspended, suspendedScope? | — | `lib/direct-thread-summary.ts` |
| <a id="directwindowoptions"></a>DirectWindowOptions | suspension? | — | `lib/direct-message-window.ts` |
| <a id="disasterchatmessage"></a>DisasterChatMessage | sender, text, at | — | `lib/disaster-chat.ts` |
| <a id="disasterreservationlike"></a>DisasterReservationLike | id, requestedDate, status, childNames | — | `lib/disaster-chat.ts` |
| <a id="documentlogparts"></a>DocumentLogParts | deliveryByMember | — | `lib/document-log-sources.ts` |
| <a id="documentlogreceivables"></a>DocumentLogReceivables | clearedPayments, differences, importedClearings, autoClearUndone? | — | `lib/document-log-sources.ts` |
| <a id="documentlogrow"></a>DocumentLogRow | id, kind, memberNo, memberName, title, amountYen?, balanceYen?, channel, issued, auto, failed | — | `lib/document-log.ts` |
| <a id="documentrecipient"></a>DocumentRecipient | purpose, sourceLabel | — | `lib/document-log.ts` |
| <a id="flaggeddirectrow"></a>FlaggedDirectRow | odrno, at, sender, words | — | `lib/direct-moderation.ts` |
| <a id="followuporderchoice"></a>FollowupOrderChoice | odrno, label | — | `lib/customer-followup.ts` |
| <a id="followupupdate"></a>FollowupUpdate | status, owner, due, priority, nextAction, waitingFor? | — | `lib/customer-followup.ts` |
| <a id="headquartersticketsummary"></a>HeadquartersTicketSummary | mine, answered, waiting | — | `lib/headquarters-support.ts` |
| <a id="manualfollowupinput"></a>ManualFollowupInput | channel, kind, clientId, orderId?, nannyName, nannyUid?, occurredAt, content, priority, due, nextAction | — | `lib/customer-followup.ts` |
| <a id="mediafilter"></a>MediaFilter | kind?, memberNo?, nannyUid?, odrno?, visibility?, includeDeleted? | — | `lib/media-registry.ts` |
| <a id="mediaregisterinput"></a>MediaRegisterInput | visibility? | — | `lib/media-registry.ts` |
| <a id="mediavisibility"></a>MediaVisibility | member, nanny | — | `lib/media-registry.ts` |
| <a id="noticeinput"></a>NoticeInput | important?, audience, title, body, startDate, endDate | — | `lib/notice-posting.ts` |
| <a id="publishedpraise"></a>PublishedPraise | demo?, id, nannyUid, date, text, rating, at | — | `lib/customer-feedback.ts` |
| <a id="qaanswer"></a>QaAnswer | answer, sourceMessageIds | — | `lib/line-works-qa.ts` |
| <a id="reportmailinput"></a>ReportMailInput | kind, month, totalYen, invoiceCount, by | — | `lib/report-mail.ts` |
| <a id="resolvedrecipient"></a>ResolvedRecipient | email, source | — | `lib/contact-recipients.ts` |
| <a id="searchevidence"></a>SearchEvidence | windows?, tokyoBs?, night?, travelMinutes? | — | `lib/consultation-search.ts` |
| <a id="staffnoticereading"></a>StaffNoticeReading | body, period, postedBy, postedAt, attachments? | — | `lib/notice-posting.ts` |
| <a id="ticketcontext"></a>TicketContext | orderId?, kind? | — | `store/headquarters-support-store.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="careendsource"></a>CareEndSource | `result` / `nanny-result` / `planned` | `lib/direct-message-window.ts` |
| <a id="contactpurpose"></a>ContactPurpose | `invoice` / `receipt` / `notice` | `lib/contact-recipients.ts` |
| <a id="contactpurpose"></a>ContactPurpose | `payment-error` / `result-reminder` / `annual-fee-notice` / `corp-invoice-reminder` / `enrollment-guide` / `id-pass-notice` / `service-start-guide` / `sales-flash-report` / `sales-final-report` | `lib/customer-contact.ts` |
| <a id="contactscope"></a>ContactScope | `member` / `nanny` | `lib/contact-numbers.ts` |
| <a id="deliverychannel"></a>DeliveryChannel | `mypage` / `email` / `post` | `lib/document-log.ts` |
| <a id="directsuspensionscope"></a>DirectSuspensionScope | `order` / `member` / `nanny` | `lib/direct-message-window.ts` |
| <a id="directwindowphase"></a>DirectWindowPhase | `before` / `open` / `closed` / `suspended` | `lib/direct-message-window.ts` |
| <a id="disasterchatblock"></a>DisasterChatBlock | `closed` / `empty` / `too-long` | `lib/disaster-chat.ts` |
| <a id="disasterkind"></a>DisasterKind | `real` / `drill` | `lib/disaster-chat.ts` |
| <a id="disasterrole"></a>DisasterRole | `nanny` / `member` | `lib/disaster-chat.ts` |
| <a id="documentactionkind"></a>DocumentActionKind | `fix-recipient` / `resend-secondary` / `switch-mypage` | `store/document-log-store.ts` |
| <a id="documentcategory"></a>DocumentCategory | `マニュアル` / `規定` / `申込書` | `lib/mock-data-documents.ts` |
| <a id="documentkind"></a>DocumentKind | `invoice` / `receipt` / `certificate` / `notice` | `lib/document-log.ts` |
| <a id="eventcategory"></a>EventCategory | `training` / `social` / `award` / `seminar` | `lib/mock-data-events.ts` |
| <a id="eventformat"></a>EventFormat | `online` / `offline` / `hybrid` | `lib/mock-data-events.ts` |
| <a id="eventstatus"></a>EventStatus | `upcoming` / `today` / `past` | `lib/mock-data-events.ts` |
| <a id="feedbackintakechannel"></a>FeedbackIntakeChannel | `phone` / `email` / `line` / `staff` / `other` | `lib/customer-feedback.ts` |
| <a id="feedbackintakekind"></a>FeedbackIntakeKind | `concern` / `praise` / `general` | `lib/customer-feedback.ts` |
| <a id="feedbackpriority"></a>FeedbackPriority | `unassessed` / `standard` / `priority` / `immediate` | `lib/customer-feedback.ts` |
| <a id="feedbackwaitingfor"></a>FeedbackWaitingFor | `none` / `family` / `nanny` / `internal` | `lib/customer-feedback.ts` |
| <a id="followupqueuefilter"></a>FollowupQueueFilter | `action` / `unassigned` / `overdue` / `praise` / `all` | `lib/customer-followup.ts` |
| <a id="inquirycategory"></a>InquiryCategory | `料金` / `利用方法` / `オーダー変更` / `支払い` / `クレーム` / `退会希望` / `研修` / `その他` | `lib/mock-data-inquiries.ts` |
| <a id="inquirysource"></a>InquirySource | `CTI(電話)` / `メール` / `WEB` / `アプリ` / `LINE` | `lib/mock-data-inquiries.ts` |
| <a id="inquirystatus"></a>InquiryStatus | `open` / `in_progress` / `transferred` / `resolved` / `closed` | `lib/mock-data-inquiries.ts` |
| <a id="lwlinkfilter"></a>LwLinkFilter | `all` / `linked` / `unlinked` | `lib/line-works.ts` |
| <a id="mediacreatedby"></a>MediaCreatedBy | `member` / `nanny` / `cdn` | `lib/media-registry.ts` |
| <a id="mediakind"></a>MediaKind | `care-report` / `direct` / `letter` / `resource` / `profile` / `receipt` | `lib/media-registry.ts` |
| <a id="noticeaudience"></a>NoticeAudience | `nanny` / `member` / `both` | `lib/notice-posting.ts` |
| <a id="noticecategory"></a>NoticeCategory | `クーポン` / `研修` / `インセンティブ` / `説明会` / `お知らせ` | `lib/mock-data-notices.ts` |
| <a id="noticephase"></a>NoticePhase | `draft` / `requested` / `scheduled` / `showing` / `ended` | `lib/notice-posting.ts` |
| <a id="noticestatus"></a>NoticeStatus | `draft` / `requested` / `published` | `lib/notice-posting.ts` |
| <a id="preference"></a>Preference | `off` / `required` / `preferred` | `lib/consultation-search.ts` |
| <a id="reportpurpose"></a>ReportPurpose | `sales-flash` / `sales-final` | `lib/contact-recipients.ts` |
| <a id="staffaudience"></a>StaffAudience | `全スタッフ` / `コーディネータ` / `ナニー` | `lib/notice-posting.ts` |
| <a id="staffschedule"></a>StaffSchedule | `draft` / `now` / `scheduled` | `lib/notice-posting.ts` |
| <a id="thankssendertype"></a>ThanksSenderType | `operator` / `employee` / `colleague` / `member` | `types/thanks.ts` |
