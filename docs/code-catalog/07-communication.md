# 코드 카탈로그 — 커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **48개** (열거형 36 · 상수 배열 2 · 인라인 10) · 라벨 있음 23 · DB CHECK 후보 있음 6

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [CareEndSource](#careendsource) | 열거형 타입 | result, nanny-result, planned |  | — |
| [ContactPurpose](#contactpurpose) | 열거형 타입 | invoice, receipt, notice | ○ | — |
| [ContactPurpose](#contactpurpose-2) | 열거형 타입 | payment-error, result-reminder, annual-fee-notice, corp-invoice-reminder, enrollment-guide, id-pass-notice … (9) | ○ | — |
| [ContactScope](#contactscope) | 열거형 타입 | member, nanny |  | — |
| [DeliveryChannel](#deliverychannel) | 열거형 타입 | mypage, email, post |  | `receipts.delivery_method` |
| [DirectSuspensionScope](#directsuspensionscope) | 열거형 타입 | order, member, nanny |  | — |
| [DirectWindowPhase](#directwindowphase) | 열거형 타입 | before, open, closed, suspended | ○ | — |
| [DisasterChatBlock](#disasterchatblock) | 열거형 타입 | closed, empty, too-long | ○ | — |
| [DisasterKind](#disasterkind) | 열거형 타입 | real, drill |  | — |
| [DisasterRole](#disasterrole) | 열거형 타입 | nanny, member | ○ | — |
| [DocumentActionKind](#documentactionkind) | 열거형 타입 | fix-recipient, resend-secondary, switch-mypage | ○ | — |
| [DocumentCategory](#documentcategory) | 열거형 타입 | マニュアル, 規定, 申込書 |  | — |
| [DocumentKind](#documentkind) | 열거형 타입 | invoice, receipt, certificate, notice | ○ | — |
| [EventCategory](#eventcategory) | 열거형 타입 | training, social, award, seminar | ○ | — |
| [EventFormat](#eventformat) | 열거형 타입 | online, offline, hybrid | ○ | `worker_events.format` |
| [EventStatus](#eventstatus) | 열거형 타입 | upcoming, today, past |  | — |
| [FeedbackIntakeChannel](#feedbackintakechannel) | 열거형 타입 | phone, email, line, staff, other | ○ | — |
| [FeedbackIntakeKind](#feedbackintakekind) | 열거형 타입 | concern, praise, general | ○ | — |
| [FeedbackPriority](#feedbackpriority) | 열거형 타입 | unassessed, standard, priority, immediate | ○ | — |
| [FeedbackWaitingFor](#feedbackwaitingfor) | 열거형 타입 | none, family, nanny, internal | ○ | — |
| [FollowupQueueFilter](#followupqueuefilter) | 열거형 타입 | action, unassigned, overdue, praise, all |  | — |
| [InquiryCategory](#inquirycategory) | 열거형 타입 | 料金, 利用方法, オーダー変更, 支払い, クレーム, 退会希望 … (8) |  | — |
| [InquirySource](#inquirysource) | 열거형 타입 | CTI(電話), メール, WEB, アプリ, LINE | ○ | — |
| [InquiryStatus](#inquirystatus) | 열거형 타입 | open, in_progress, transferred, resolved, closed | ○ | `irregular_cases.status` |
| [LwLinkFilter](#lwlinkfilter) | 열거형 타입 | all, linked, unlinked |  | — |
| [MediaCreatedBy](#mediacreatedby) | 열거형 타입 | member, nanny, cdn | ○ | — |
| [MediaKind](#mediakind) | 열거형 타입 | care-report, direct, letter, resource, profile, receipt | ○ | — |
| [NoticeAudience](#noticeaudience) | 열거형 타입 | nanny, member, both | ○ | — |
| [NoticeCategory](#noticecategory) | 열거형 타입 | クーポン, 研修, インセンティブ, 説明会, お知らせ |  | — |
| [NoticePhase](#noticephase) | 열거형 타입 | draft, requested, scheduled, showing, ended | ○ | — |
| [NoticeStatus](#noticestatus) | 열거형 타입 | draft, requested, published |  | `announcements.status` |
| [Preference](#preference) | 열거형 타입 | off, required, preferred |  | `member_search_preference_skills.requirement_kind` |
| [ReportPurpose](#reportpurpose) | 열거형 타입 | sales-flash, sales-final | ○ | — |
| [StaffAudience](#staffaudience) | 열거형 타입 | 全スタッフ, コーディネータ, ナニー |  | — |
| [StaffSchedule](#staffschedule) | 열거형 타입 | draft, now, scheduled |  | — |
| [ThanksSenderType](#thankssendertype) | 열거형 타입 | operator, employee, colleague, member | ○ | `thanks_messages.sender_kind` |
| [DOCUMENT_CATEGORIES](#document-categories) | 상수 배열 | マニュアル, 規定, 申込書 |  | — |
| [MEMBER_SAFETY_OPTIONS](#member-safety-options) | 상수 배열 | 無事, 支援が必要 |  | — |
| [DisasterChatMessage.sender](#inline-disasterchatmessage-sender) | 인라인(필드 직접 정의) | person, office |  | — |
| [DisasterCheckIn.channel](#inline-disastercheckin-channel) | 인라인(필드 직접 정의) | app, phone |  | — |
| [FeedbackCase.status](#inline-feedbackcase-status) | 인라인(필드 직접 정의) | new, active, closed | ○ | — |
| [FlaggedDirectRow.sender](#inline-flaggeddirectrow-sender) | 인라인(필드 직접 정의) | nanny, client |  | — |
| [FollowupConversation.audience](#inline-followupconversation-audience) | 인라인(필드 직접 정의) | family, nanny |  | — |
| [FollowupMessage.from](#inline-followupmessage-from) | 인라인(필드 직접 정의) | coordinator, recipient |  | — |
| [Inquiry.fromType](#inline-inquiry-fromtype) | 인라인(필드 직접 정의) | member, staff | ○ | — |
| [LwMessage.sender](#inline-lwmessage-sender) | 인라인(필드 직접 정의) | client, concierge |  | — |
| [MediaFilter.visibility](#inline-mediafilter-visibility) | 인라인(필드 직접 정의) | member, hidden |  | — |
| [ResolvedRecipient.source](#inline-resolvedrecipient-source) | 인라인(필드 직접 정의) | override, base |  | — |

## 상세

<a id="careendsource"></a>

### CareEndSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/direct-message-window.ts` |
| 값 수 | 3 |
| 사용 필드 | [DirectMessageWindow](../data-catalog/07-communication.md#directmessagewindow).careEndSource |

| 코드값 |
|---|
| `result` |
| `nanny-result` |
| `planned` |

<a id="contactpurpose"></a>

### ContactPurpose

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/contact-recipients.ts` |
| 값 수 | 3 |
| 사용 필드 | [ContactTemplate](../data-catalog/07-communication.md#contacttemplate).purpose, [ContactRecord](../data-catalog/07-communication.md#contactrecord).purpose, [DocumentRecipient](../data-catalog/07-communication.md#documentrecipient).purpose |
| 라벨 맵 | `CONTACT_PURPOSE_LABEL` @ `lib/contact-recipients.ts`<br>`CONTACT_PURPOSE_LABEL` @ `lib/customer-contact.ts` |

| 코드값 | 표시명 (CONTACT_PURPOSE_LABEL) | CONTACT_PURPOSE_LABEL |
|---|---|---|
| `invoice` | 請求書用 |  |
| `receipt` | 領収書用 |  |
| `notice` | 連絡・通知用 |  |

<a id="contactpurpose-2"></a>

### ContactPurpose

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-contact.ts` |
| 값 수 | 9 |
| 사용 필드 | [ContactTemplate](../data-catalog/07-communication.md#contacttemplate).purpose, [ContactRecord](../data-catalog/07-communication.md#contactrecord).purpose, [DocumentRecipient](../data-catalog/07-communication.md#documentrecipient).purpose |
| 라벨 맵 | `CONTACT_PURPOSE_LABEL` @ `lib/contact-recipients.ts`<br>`CONTACT_PURPOSE_LABEL` @ `lib/customer-contact.ts` |

| 코드값 | 표시명 (CONTACT_PURPOSE_LABEL) | CONTACT_PURPOSE_LABEL |
|---|---|---|
| `payment-error` |  | 決済NGのご連絡 |
| `result-reminder` |  | 実績督促 |
| `annual-fee-notice` |  | 年会費のお知らせ |
| `corp-invoice-reminder` |  | 請求書のご確認のお願い |
| `enrollment-guide` |  | 入会のご案内 |
| `id-pass-notice` |  | ID/PASS のご案内 |
| `service-start-guide` |  | サービス利用開始のご案内 |
| `sales-flash-report` |  | 売上速報の報告 |
| `sales-final-report` |  | 売上確報の報告 |

<a id="contactscope"></a>

### ContactScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/contact-numbers.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `member` |
| `nanny` |

<a id="deliverychannel"></a>

### DeliveryChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/document-log.ts` |
| 값 수 | 3 |
| 사용 필드 | [DocumentLogInput](../data-catalog/07-communication.md#documentloginput).invoices, [DocumentLogInput](../data-catalog/07-communication.md#documentloginput).receipts |
| 차기 DB CHECK 후보 (추정) | `receipts.delivery_method` (交付方法) — 일치 3/4, 유사도 0.75 |

| 코드값 | DB(receipts.delivery_method) |
|---|---|
| `mypage` | ○ |
| `email` | ○ |
| `post` | ○ |

DB에만 있는 값: `custom`

<a id="directsuspensionscope"></a>

### DirectSuspensionScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/direct-message-window.ts` |
| 값 수 | 3 |
| 사용 필드 | [InteractionEvent](../data-catalog/01-member.md#interactionevent).suspendedScope, [DirectThreadSummary](../data-catalog/07-communication.md#directthreadsummary).suspendedScope |

| 코드값 |
|---|
| `order` |
| `member` |
| `nanny` |

<a id="directwindowphase"></a>

### DirectWindowPhase

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/direct-message-window.ts` |
| 값 수 | 4 |
| 사용 필드 | [DirectMessageWindow](../data-catalog/07-communication.md#directmessagewindow).phase |
| 라벨 맵 | `PHASE_LABEL` @ `pages/admin/order-detail/DirectTab.tsx` |

| 코드값 | 표시명 (PHASE_LABEL) |
|---|---|
| `before` | 開始前 |
| `open` | 受付中 |
| `closed` | 終了 |
| `suspended` | 停止中 |

<a id="disasterchatblock"></a>

### DisasterChatBlock

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 값 수 | 3 |
| 라벨 맵 | `DISASTER_CHAT_BLOCK_TEXT` @ `lib/disaster-chat.ts` |

| 코드값 | 표시명 (DISASTER_CHAT_BLOCK_TEXT) |
|---|---|
| `closed` | 災害時連絡は開始されていません |
| `empty` | メッセージを入力してください |
| `too-long` |  |

<a id="disasterkind"></a>

### DisasterKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 값 수 | 2 |
| 사용 필드 | [DisasterEventRecord](../data-catalog/07-communication.md#disastereventrecord).kind |

| 코드값 |
|---|
| `real` |
| `drill` |

<a id="disasterrole"></a>

### DisasterRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 값 수 | 2 |
| 사용 필드 | [DisasterChat](../data-catalog/07-communication.md#disasterchat).role, [DisasterCheckIn](../data-catalog/07-communication.md#disastercheckin).role |
| 라벨 맵 | `ROLE_LABEL` @ `pages/admin/StaffDisaster.tsx` |

| 코드값 | 표시명 (ROLE_LABEL) |
|---|---|
| `nanny` | ナニー |
| `member` | 会員 |

<a id="documentactionkind"></a>

### DocumentActionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/document-log-store.ts` |
| 값 수 | 3 |
| 사용 필드 | [DocumentActionRecord](../data-catalog/07-communication.md#documentactionrecord).kind |
| 라벨 맵 | `DOCUMENT_ACTION_LABEL` @ `store/document-log-store.ts` |

| 코드값 | 표시명 (DOCUMENT_ACTION_LABEL) |
|---|---|
| `fix-recipient` | 送付先を修正 |
| `resend-secondary` | 第2連絡先へ再送 |
| `switch-mypage` | マイページ通知へ切替 |

<a id="documentcategory"></a>

### DocumentCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-documents.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyDocument](../data-catalog/07-communication.md#nannydocument).category |

| 코드값 |
|---|
| `マニュアル` |
| `規定` |
| `申込書` |

<a id="documentkind"></a>

### DocumentKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/document-log.ts` |
| 값 수 | 4 |
| 사용 필드 | [DocumentLogRow](../data-catalog/07-communication.md#documentlogrow).kind |
| 라벨 맵 | `DOCUMENT_KIND_LABEL` @ `lib/document-log.ts` |

| 코드값 | 표시명 (DOCUMENT_KIND_LABEL) |
|---|---|
| `invoice` | 請求書 |
| `receipt` | 領収書 |
| `certificate` | 証明書 |
| `notice` | 通知 |

<a id="eventcategory"></a>

### EventCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-events.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyEvent](../data-catalog/07-communication.md#nannyevent).category |
| 라벨 맵 | `CATEGORY_CONFIG` @ `lib/mock-data-events.ts` |

| 코드값 | 표시명 (CATEGORY_CONFIG) |
|---|---|
| `training` | 研修 |
| `social` | 交流会 |
| `award` | 表彰式 |
| `seminar` | セミナー |

<a id="eventformat"></a>

### EventFormat

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-events.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyEvent](../data-catalog/07-communication.md#nannyevent).format |
| 라벨 맵 | `FORMAT_CONFIG` @ `lib/mock-data-events.ts` |
| 차기 DB CHECK 후보 (추정) | `worker_events.format` (開催形式区分) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (FORMAT_CONFIG) | DB(worker_events.format) |
|---|---|---|
| `online` | オンライン | ○ |
| `offline` | オフライン | ○ |
| `hybrid` | ハイブリッド | ○ |

<a id="eventstatus"></a>

### EventStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-events.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyEvent](../data-catalog/07-communication.md#nannyevent).status |

| 코드값 |
|---|
| `upcoming` |
| `today` |
| `past` |

<a id="feedbackintakechannel"></a>

### FeedbackIntakeChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 값 수 | 5 |
| 사용 필드 | [FeedbackCase](../data-catalog/07-communication.md#feedbackcase).intakeChannel, [ManualFollowupInput](../data-catalog/07-communication.md#manualfollowupinput).channel |
| 라벨 맵 | `FOLLOWUP_CHANNEL` @ `lib/customer-followup.ts` |

| 코드값 | 표시명 (FOLLOWUP_CHANNEL) |
|---|---|
| `phone` | 電話 |
| `email` | メール |
| `line` | LINE |
| `staff` | スタッフから |
| `other` | その他 |

<a id="feedbackintakekind"></a>

### FeedbackIntakeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 값 수 | 3 |
| 사용 필드 | [FeedbackCase](../data-catalog/07-communication.md#feedbackcase).intakeKind, [ManualFollowupInput](../data-catalog/07-communication.md#manualfollowupinput).kind |
| 라벨 맵 | `FOLLOWUP_KIND` @ `lib/customer-followup.ts` |

| 코드값 | 표시명 (FOLLOWUP_KIND) |
|---|---|
| `concern` | 対応が必要な点 |
| `praise` | 良かった点 |
| `general` | 一般相談 |

<a id="feedbackpriority"></a>

### FeedbackPriority

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 값 수 | 4 |
| 사용 필드 | [FeedbackCase](../data-catalog/07-communication.md#feedbackcase).priority, [FollowupUpdate](../data-catalog/07-communication.md#followupupdate).priority, [ManualFollowupInput](../data-catalog/07-communication.md#manualfollowupinput).priority, [FollowupRefinement](../data-catalog/07-communication.md#followuprefinement).priority |
| 라벨 맵 | `FOLLOWUP_PRIORITY` @ `lib/customer-followup.ts` |

| 코드값 | 표시명 (FOLLOWUP_PRIORITY) |
|---|---|
| `unassessed` | 未判定 |
| `standard` | 通常 |
| `priority` | 優先 |
| `immediate` | 即時 |

<a id="feedbackwaitingfor"></a>

### FeedbackWaitingFor

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 값 수 | 4 |
| 사용 필드 | [FeedbackCase](../data-catalog/07-communication.md#feedbackcase).waitingFor, [FollowupUpdate](../data-catalog/07-communication.md#followupupdate).waitingFor |
| 라벨 맵 | `WAITING_FOR` @ `pages/admin/CustomerFeedback.tsx` |

| 코드값 | 표시명 (WAITING_FOR) |
|---|---|
| `none` | 待ちなし |
| `family` | お客様の回答待ち |
| `nanny` | ナニーの回答待ち |
| `internal` | 社内確認待ち |

<a id="followupqueuefilter"></a>

### FollowupQueueFilter

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/customer-followup.ts` |
| 값 수 | 5 |

| 코드값 |
|---|
| `action` |
| `unassigned` |
| `overdue` |
| `praise` |
| `all` |

<a id="inquirycategory"></a>

### InquiryCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-inquiries.ts` |
| 값 수 | 8 |
| 사용 필드 | [Inquiry](../data-catalog/07-communication.md#inquiry).category |

| 코드값 |
|---|
| `料金` |
| `利用方法` |
| `オーダー変更` |
| `支払い` |
| `クレーム` |
| `退会希望` |
| `研修` |
| `その他` |

<a id="inquirysource"></a>

### InquirySource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-inquiries.ts` |
| 값 수 | 5 |
| 사용 필드 | [Inquiry](../data-catalog/07-communication.md#inquiry).source |
| 라벨 맵 | `RECEIVED_METHOD_BY_SOURCE` @ `lib/inquiry-order-intake.ts` |

| 코드값 | 표시명 (RECEIVED_METHOD_BY_SOURCE) |
|---|---|
| `CTI(電話)` | 電話 |
| `メール` | メール |
| `WEB` |  |
| `アプリ` |  |
| `LINE` |  |

<a id="inquirystatus"></a>

### InquiryStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-inquiries.ts` |
| 값 수 | 5 |
| 사용 필드 | [Inquiry](../data-catalog/07-communication.md#inquiry).status |
| 라벨 맵 | `STATUS_LABEL` @ `lib/mock-data-inquiries.ts` |
| 차기 DB CHECK 후보 (추정) | `irregular_cases.status` (状態) — 일치 3/3, 유사도 0.6 |

| 코드값 | 표시명 (STATUS_LABEL) | DB(irregular_cases.status) |
|---|---|---|
| `open` | 受付未対応 | ○ |
| `in_progress` | 対応中 | ○ |
| `transferred` | 引継ぎ中 | — |
| `resolved` | 対応完了 | ○ |
| `closed` | クローズ | — |

<a id="lwlinkfilter"></a>

### LwLinkFilter

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/line-works.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `all` |
| `linked` |
| `unlinked` |

<a id="mediacreatedby"></a>

### MediaCreatedBy

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/media-registry.ts` |
| 값 수 | 3 |
| 사용 필드 | [MediaRecord](../data-catalog/07-communication.md#mediarecord).createdBy |
| 라벨 맵 | `CREATED_BY_LABEL` @ `pages/admin/Media.tsx` |

| 코드값 | 표시명 (CREATED_BY_LABEL) |
|---|---|
| `member` | 会員 |
| `nanny` | ナニー |
| `cdn` | ポピンズ |

<a id="mediakind"></a>

### MediaKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/media-registry.ts` |
| 값 수 | 6 |
| 사용 필드 | [MediaRecord](../data-catalog/07-communication.md#mediarecord).kind, [MediaFilter](../data-catalog/07-communication.md#mediafilter).kind |
| 라벨 맵 | `MEDIA_KIND_LABEL` @ `lib/media-registry.ts` |

| 코드값 | 표시명 (MEDIA_KIND_LABEL) |
|---|---|
| `care-report` | 保育レポート |
| `direct` | Direct |
| `letter` | お手紙 |
| `resource` | 資料 |
| `profile` | プロフィール |
| `receipt` | 領収書・クーポン券 |

<a id="noticeaudience"></a>

### NoticeAudience

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 값 수 | 3 |
| 사용 필드 | [PostedNotice](../data-catalog/07-communication.md#postednotice).audience, [NoticeInput](../data-catalog/07-communication.md#noticeinput).audience |
| 라벨 맵 | `NOTICE_AUDIENCE_LABEL` @ `lib/notice-posting.ts` |

| 코드값 | 표시명 (NOTICE_AUDIENCE_LABEL) |
|---|---|
| `nanny` | ナニー向け |
| `member` | 会員向け |
| `both` | ナニー・会員の両方 |

<a id="noticecategory"></a>

### NoticeCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-notices.ts` |
| 값 수 | 5 |
| 사용 필드 | [NannyNotice](../data-catalog/02-nanny.md#nannynotice).category |

| 코드값 |
|---|
| `クーポン` |
| `研修` |
| `インセンティブ` |
| `説明会` |
| `お知らせ` |

<a id="noticephase"></a>

### NoticePhase

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 값 수 | 5 |
| 라벨 맵 | `NOTICE_PHASE_LABEL` @ `lib/notice-posting.ts` |

| 코드값 | 표시명 (NOTICE_PHASE_LABEL) |
|---|---|
| `draft` | 下書き |
| `requested` | 掲載依頼 |
| `scheduled` | 掲載前 |
| `showing` | 掲載中 |
| `ended` | 掲載終了 |

<a id="noticestatus"></a>

### NoticeStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 값 수 | 3 |
| 사용 필드 | [PostedNotice](../data-catalog/07-communication.md#postednotice).status |
| 차기 DB CHECK 후보 (추정) | `announcements.status` (状態) — 일치 3/3, 유사도 1<br>`document_versions.status` (状態) — 일치 2/2, 유사도 0.67<br>`worker_profile_versions.version_kind` (版種別) — 일치 2/2, 유사도 0.67 |

| 코드값 | DB(announcements.status) |
|---|---|
| `draft` | ○ |
| `requested` | ○ |
| `published` | ○ |

<a id="preference"></a>

### Preference

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/consultation-search.ts` |
| 값 수 | 3 |
| 사용 필드 | [ConsultationCriteria](../data-catalog/07-communication.md#consultationcriteria).newborn, [ConsultationCriteria](../data-catalog/07-communication.md#consultationcriteria).tokyoBs, [ConsultationCriteria](../data-catalog/07-communication.md#consultationcriteria).night |
| 차기 DB CHECK 후보 (추정) | `member_search_preference_skills.requirement_kind` (条件種別) — 일치 2/2, 유사도 0.67<br>`order_skill_requirements.requirement_kind` (要件種別) — 일치 2/2, 유사도 0.67 |

| 코드값 | DB(member_search_preference_skills.requirement_kind) |
|---|---|
| `off` | — |
| `required` | ○ |
| `preferred` | ○ |

<a id="reportpurpose"></a>

### ReportPurpose

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/contact-recipients.ts` |
| 값 수 | 2 |
| 라벨 맵 | `REPORT_PURPOSE_LABEL` @ `lib/contact-recipients.ts`<br>`REPORT_RECIPIENT` @ `lib/contact-recipients.ts` |

| 코드값 | 표시명 (REPORT_PURPOSE_LABEL) | REPORT_RECIPIENT |
|---|---|---|
| `sales-flash` | 売上速報 | 経理部門 |
| `sales-final` | 売上確報 | 経理部門 |

<a id="staffaudience"></a>

### StaffAudience

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 값 수 | 3 |
| 사용 필드 | [PostedNotice](../data-catalog/07-communication.md#postednotice).staffAudience |

| 코드값 |
|---|
| `全スタッフ` |
| `コーディネータ` |
| `ナニー` |

<a id="staffschedule"></a>

### StaffSchedule

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/notice-posting.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `draft` |
| `now` |
| `scheduled` |

<a id="thankssendertype"></a>

### ThanksSenderType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/thanks.ts` |
| 값 수 | 4 |
| 사용 필드 | [ThanksSender](../data-catalog/07-communication.md#thankssender).type, [ThanksTemplate](../data-catalog/07-communication.md#thankstemplate).applicableTo |
| 라벨 맵 | `SENDER_LABEL` @ `pages/nanny/Thanks.tsx`<br>`SENDER_TYPE_LABEL` @ `types/thanks.ts` |
| 차기 DB CHECK 후보 (추정) | `thanks_messages.sender_kind` (送り手種別 [仮置き]) — 일치 3/3, 유사도 0.75 |

| 코드값 | 표시명 (SENDER_LABEL) | SENDER_TYPE_LABEL | DB(thanks_messages.sender_kind) |
|---|---|---|---|
| `operator` | オペレーター | 🥇 オペレーター | ○ |
| `employee` | 社員 | 🥈 社員 | ○ |
| `colleague` | 同僚 | 🥉 同僚 | ○ |
| `member` | お客様 | お客様 | — |

<a id="document-categories"></a>

### DOCUMENT_CATEGORIES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/mock-data-documents.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `マニュアル` |
| `規定` |
| `申込書` |

<a id="member-safety-options"></a>

### MEMBER_SAFETY_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `無事` |
| `支援が必要` |

<a id="inline-disasterchatmessage-sender"></a>

### DisasterChatMessage.sender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/disaster-chat.ts` |
| 값 수 | 2 |
| 사용 필드 | [DisasterChatMessage](../data-catalog/07-communication.md#disasterchatmessage).sender |

| 코드값 |
|---|
| `person` |
| `office` |

<a id="inline-disastercheckin-channel"></a>

### DisasterCheckIn.channel

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/disaster-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [DisasterCheckIn](../data-catalog/07-communication.md#disastercheckin).channel |

| 코드값 |
|---|
| `app` |
| `phone` |

<a id="inline-feedbackcase-status"></a>

### FeedbackCase.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/customer-feedback.ts` |
| 값 수 | 3 |
| 사용 필드 | [FeedbackCase](../data-catalog/07-communication.md#feedbackcase).status |
| 라벨 맵 | `MEMBER_FEEDBACK_STATUS_LABEL` @ `lib/member-followup-status.ts`<br>`STATUS` @ `pages/admin/CustomerFeedback.tsx` |

| 코드값 | 표시명 (MEMBER_FEEDBACK_STATUS_LABEL) | STATUS |
|---|---|---|
| `new` | 受付済み・担当者の確認待ち | 未確認 |
| `active` | 担当者が対応中 | 対応中 |
| `closed` | 対応完了 | 対応完了 |

<a id="inline-flaggeddirectrow-sender"></a>

### FlaggedDirectRow.sender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/direct-moderation.ts` |
| 값 수 | 2 |
| 사용 필드 | [FlaggedDirectRow](../data-catalog/07-communication.md#flaggeddirectrow).sender, [NannyAlbumConversationPhoto](../data-catalog/02-nanny.md#nannyalbumconversationphoto).sender, [DirectMessage](../data-catalog/02-nanny.md#directmessage).sender |

| 코드값 |
|---|
| `nanny` |
| `client` |

<a id="inline-followupconversation-audience"></a>

### FollowupConversation.audience

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/followup-conversation-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [FollowupConversation](../data-catalog/07-communication.md#followupconversation).audience |

| 코드값 |
|---|
| `family` |
| `nanny` |

<a id="inline-followupmessage-from"></a>

### FollowupMessage.from

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/store/followup-conversation-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [FollowupMessage](../data-catalog/07-communication.md#followupmessage).from |

| 코드값 |
|---|
| `coordinator` |
| `recipient` |

<a id="inline-inquiry-fromtype"></a>

### Inquiry.fromType

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-inquiries.ts` |
| 값 수 | 2 |
| 사용 필드 | [Inquiry](../data-catalog/07-communication.md#inquiry).fromType |
| 라벨 맵 | `FROM_TYPE_LABEL` @ `pages/admin/Inquiries.tsx` |

| 코드값 | 표시명 (FROM_TYPE_LABEL) |
|---|---|
| `member` | 会員 |
| `staff` | スタッフ |

<a id="inline-lwmessage-sender"></a>

### LwMessage.sender

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-lineworks.ts` |
| 값 수 | 2 |
| 사용 필드 | [LwMessage](../data-catalog/07-communication.md#lwmessage).sender |

| 코드값 |
|---|
| `client` |
| `concierge` |

<a id="inline-mediafilter-visibility"></a>

### MediaFilter.visibility

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/media-registry.ts` |
| 값 수 | 2 |
| 사용 필드 | [MediaFilter](../data-catalog/07-communication.md#mediafilter).visibility |

| 코드값 |
|---|
| `member` |
| `hidden` |

<a id="inline-resolvedrecipient-source"></a>

### ResolvedRecipient.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/contact-recipients.ts` |
| 값 수 | 2 |
| 사용 필드 | [ResolvedRecipient](../data-catalog/07-communication.md#resolvedrecipient).source |

| 코드값 |
|---|
| `override` |
| `base` |
