# お客様・ナニーのフォロー — AdminCustomerFeedback

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/feedback` |
| 화면 파일 | `pages/admin/CustomerFeedback.tsx` (`AdminCustomerFeedback`) |
| URL 쿼리 키 | `q`, `queue` |
| 포함 파일 | 화면·컴포넌트 13개, 2,075줄 |

## 화면 개요

고객 피드백(상담·연락 희망·저평가·좋았던 점)과 나니의 본부 상담을 큐별로 관리하는 화면. 담당 인수, 다음 행동·확인 일시 기록, 고객/나니 연락, 칭찬의 나니 전달, 수동 접수, 나니 면담 희망 확정까지 다룬다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 즉시 대응 미인수 경고 「即時対応 N件が未引受です」 | [`useCustomerFeedbackStore.cases`](../../data-catalog/10-stores.md#state) ([`FeedbackCase`](../../data-catalog/07-communication.md#feedbackcase)), `followupPriority`, `isFollowupUnassigned` | 집계: 우선도 immediate이면서 담당이 인수하지 않은 건수를 경고로 띄우고 「対象を表示」로 해당 조건 필터를 건다. |
| 큐 탭 「対応が必要」「未引受」「期限超過」「良かった点」「すべて」「ナニーからの相談」 | `followupCounts(all, now, refinement)`, `countUnansweredHeadquartersTickets(useHeadquartersSupportStore.tickets)` | 집계: 큐별 건수를 표시하고 클릭 시 큐를 전환한다. 「ナニーからの相談」은 미회답 상담 건수. |
| 검색·필터 「検索・絞り込み」 | `followupSearchText` (고객명·나니·담당·본문·안건ID), [`FeedbackCase.priority`](../../data-catalog/07-communication.md#feedbackcase) ([`FOLLOWUP_PRIORITY`](../../data-catalog/11-datasets.md)) | 필터: 키워드와 대응 우선도로 큐 내 건을 좁히고 해당/전체 건수를 표시한다. |
| 팔로 목록 표 「優先度・確認日時」「お客様・利用日」「声の内容」「担当・次の行動」「状況」 | [`FeedbackCase.priority`](../../data-catalog/07-communication.md#feedbackcase), `due`, `source.clientId`/`date`/`nannyName`, `concern`, `positive`, `contact`, `rating`, `intakeChannel`, `owner`, `nextAction`, `status`; 고객명은 [`mockAdminClients`](../../data-catalog/11-datasets.md) | 표시: 우선도·다음 확인 일시(기한 초과 강조), 고객·이용일, 소리 배지(低評価/対応が必要な点/良かった点/連絡希望/접수 경로)와 본문, 담당·다음 행동, 상태를 표시하고 상세 패널을 연다. |
| 나니 상담 표 (`HeadquartersTicketTable`) 「状態」「ナニー」「相談の内容」「実績」 | [`useHeadquartersSupportStore.tickets`](../../data-catalog/10-stores.md#supportstate) (`HeadquartersTicket.nannyUid`, `at`, `kind`, `question`, `orderId`, `answer`), `getNannyByUid` | 표시: 미회답 우선으로 정렬한 나니 상담을 나열하고, 관련 오더 실적 탭 링크와 상세 열기를 제공한다. |
| 나니 상담 상세 「ナニーからの相談」 | `HeadquartersTicket.question`, `resultRevisions`, `sourceIds`(`helpTitlesFor`), `helpVersion`, `answer`, `answeredAt` | 변경: 상담 내용과 참조 자료를 보여 주고 최대 2000자 회답을 등록한다. |
| 팔로 상세 — 요약·인수 / 「受付原文（本部のみ）」 | [`FeedbackCase.publicId`](../../data-catalog/07-communication.md#feedbackcase), `owner`, `due`, `nextAction`, `source.orderId`, `rating`, `contact`, `sharePraise`, `positive`, `concern`, `at` | 표시: 책임자·다음 확인·다음 행동과 접수 원문(평가·연락 희망·칭찬 공유 허가·좋았던 점/우려점)을 표시하고 인수·인수 취소를 받는다. |
| 팔로 상세 — 「担当・次の行動を記録」 | 입력: priority, owner, due, waitingFor([`FeedbackWaitingFor`](../../code-catalog/07-communication.md#feedbackwaitingfor)), nextAction, status, 기록 종류, 대응 내용 | 변경: 담당·확인 일시·회신 대기·다음 행동·상태를 갱신하고 대응 기록을 이력에 남긴다. |
| 팔로 상세 — 「連絡・ヒアリング」 (`FollowupContactPanel`) | [`useFollowupConversationStore.threads`](../../data-catalog/10-stores.md#followupconversationstate) ([`FollowupConversation`](../../data-catalog/07-communication.md#followupconversation), [`FollowupMessage`](../../data-catalog/07-communication.md#followupmessage)) | 변경: 고객 또는 나니에게 보낼 확인 메시지를 작성·발송하고, 안건의 대화를 편집·취소한다. |
| 팔로 상세 — 「ナニーに届いた良かった点」 / 「対応・共有履歴」 | `usePublishedPraiseStore.items[publicId]` (rating, text), `praiseUndeliverableReason`, [`FeedbackCase.history`](../../data-catalog/07-communication.md#feedbackcase) | 표시: 나니 Thanks 화면에 게시 중인 칭찬을 보여 주고 취소할 수 있으며, 대응·공유 이력을 시간 역순으로 표시한다. |
| 수동 등록 패널 「フォローを手動登録」 | [`FeedbackIntakeChannel`](../../code-catalog/07-communication.md#feedbackintakechannel), [`FeedbackIntakeKind`](../../code-catalog/07-communication.md#feedbackintakekind), 회원ID, `followupOrderChoices(useOperationalOrders().orders, ...)`, `useCoosysNannies()` 나니 명부, 발생 일시, 내용, 우선도, 다음 확인, 다음 행동 | 입력: 전화·메일 등으로 받은 소리를 등록한다. 회원ID를 넣으면 그 회원의 오더를 선택지로 제공한다. |
| 나니 면담 희망 큐 「研修・スキルの面談希望」 (`NannyInterviewQueue`) | [`useInterviewRequestStore.records`](../../data-catalog/10-stores.md#state), `loadError` | 변경: 나니의 연수·스킬 면담 희망을 나열하고 확정 일시를 저장한다. |

## 검색·필터 조건

- 큐 탭 — [`FollowupQueueFilter`](../../code-catalog/07-communication.md#followupqueuefilter) action/unassigned/overdue/praise/all + nanny (쿼리 `queue=nanny`로 초기 선택)
- 「お客様・ナニー・担当・本文・案件ID」 키워드 — `followupSearchText` 대상 (쿼리 `q`로 초기값)
- 「対応優先度」 — [`FeedbackCase.priority`](../../data-catalog/07-communication.md#feedbackcase) ([`FeedbackPriority`](../../code-catalog/07-communication.md#feedbackpriority))

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| この案件を引き受ける | `useCustomerFeedbackStore.accept(id, actor, at)` — owner·acceptedAt 설정, new→active, 이력 추가 |
| 引き受けを取り消す → 取り消す | `useCustomerFeedbackStore.unaccept(id, actor, at)` — owner·acceptedAt 비움, active→new, 이력 추가 |
| 対応記録を保存 (担当・次の行動を記録) | `useCustomerFeedbackStore.update(id, { owner, due, status, priority, nextAction, waitingFor }, kind, note, actor, at)` — 안건 갱신과 이력 추가 |
| 取り下げる (ナニーに届いた良かった点) | `useCustomerFeedbackStore.revoke(id, actor, at)` — 나니에게 게시된 칭찬을 내림 |
| 受付してフォローに追加 | `useCustomerFeedbackStore.createManual({ channel, kind, clientId, orderId, nannyName, nannyUid, occurredAt, content, priority, due, nextAction }, actor, at)` — 수동 안건 생성 후 상세를 연다 |
| 確認した内容を送る / 編集 / 取り下げる (連絡・ヒアリング) | [`useFollowupConversationStore.send`](../../data-catalog/10-stores.md#followupconversationstate) / `edit` / `retract` — 팔로 대화 스레드 메시지 추가·수정·취소 |
| 回答する (ナニーからの相談) | `useHeadquartersSupportStore.answer(ticketId, reply)` — 회답 저장, 나니 자료 화면에 반영 |
| 確定日時を保存する | `useInterviewRequestStore.confirm(id, start, end)` — 면담 확정 일시 저장 |
| 체험용 샘플 다시 넣기 → 入れ直す | [`useCustomerFeedbackStore.resetExamples`](../../data-catalog/10-stores.md#state) 후 샘플 안건의 대화 스레드를 [`useFollowupConversationStore.setState`](../../data-catalog/10-stores.md#followupconversationstate)로 삭제 |

## 목업 특이사항

- 안건이 하나도 없으면 화면 진입 시 `addExamples()`로 체험용 샘플(`sampleFeedbackCases`)을 넣는다. 고객명은 [`mockAdminClients`](../../data-catalog/11-datasets.md)/`getClientByMbrno` 목업에서 찾는다.
- [`useCustomerFeedbackStore`](../../data-catalog/10-stores.md#state)는 sessionStorage(persist `customer-feedback-intake`, version 2)라 탭 단위로만 유지된다. 실제 구현 시 피드백 안건·대응 이력·칭찬 게시·나니 상담 테이블이 필요하다.
- 우선도·기한 초과·미인수 판정은 `customer-followup`의 화면측 계산(`followupPriority`, `isFollowupOverdue`, `isFollowupUnassigned`)이며 기준 시각은 `mockNow()`.
- 화면 문구대로 연락 기록·수동 등록은 외부로 전화·메시지를 보내지 않는다. 실제 발송 연동은 별도로 필요하다(추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 8개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAiAgentStore`](../../data-catalog/10-stores.md#aiagentstate) | `currentClientId`, `viewMode` | — | common/FollowupConversation |
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | nanny/NannyInterviewQueue, nanny/NannyInterviewRequest, 화면 본체 |
| [`useCustomerFeedbackStore`](../../data-catalog/10-stores.md#state) | `cases` | `addExamples`, `createManual`, `resetExamples` | 화면 본체 |
| [`useFollowupConversationStore`](../../data-catalog/10-stores.md#followupconversationstate) | `threads` | `edit`, `reply`, `retract`, `send`, `setState` | common/FollowupConversation, 화면 본체 |
| [`useHeadquartersSupportStore`](../../data-catalog/10-stores.md#supportstate) | `tickets` | `answer` | 화면 본체 |
| [`useInterviewRequestStore`](../../data-catalog/10-stores.md#state) | `loadError`, `records` | `confirm`, `request` | nanny/NannyInterviewQueue, nanny/NannyInterviewRequest |
| [`usePublishedPraiseStore`](../../data-catalog/10-stores.md) | `items` | — | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate), [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate)

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysNannies` | `hooks/data/useCoosysNannies.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | 화면 본체 |

### 엔티티·타입 5개

[`FeedbackCase`](../../data-catalog/07-communication.md#feedbackcase) · [`FollowupConversation`](../../data-catalog/07-communication.md#followupconversation) · [`FollowupMessage`](../../data-catalog/07-communication.md#followupmessage) · [`FollowupRefinement`](../../data-catalog/07-communication.md#followuprefinement) · [`FollowupSummary`](../../data-catalog/07-communication.md#followupsummary)

### 목업 레코드 데이터 12개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | lib | `lib/mock-data-admin.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | 직접 | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |

### 코드값 5개

[`FeedbackIntakeChannel`](../../code-catalog/07-communication.md#feedbackintakechannel) · [`FeedbackIntakeKind`](../../code-catalog/07-communication.md#feedbackintakekind) · [`FeedbackPriority`](../../code-catalog/07-communication.md#feedbackpriority) · [`FeedbackWaitingFor`](../../code-catalog/07-communication.md#feedbackwaitingfor) · [`FollowupQueueFilter`](../../code-catalog/07-communication.md#followupqueuefilter)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 14개, 라벨·표시용 상수 11개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `FOLLOWUP_PRIORITY`, `mockAdminNannies`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_APP_SEED_APPROACHES`¹, `NANNY_BRANCHES`¹, `NANNY_HELP`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `CHANNEL_LABEL`¹, `COMPATIBILITY_LABEL`¹, `FOLLOWUP_CHANNEL`, `FOLLOWUP_HISTORY_LABEL`¹, `FOLLOWUP_KIND`, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>17개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/customer-feedback.ts` | `FeedbackCase`, `FeedbackIntakeChannel`, `FeedbackIntakeKind`, `FeedbackPriority`, `FeedbackWaitingFor`, `praiseUndeliverableReason` | common/FollowupConversation, 화면 본체 |
| `lib/customer-followup.ts` | `FOLLOWUP_CHANNEL`, `FOLLOWUP_KIND`, `FOLLOWUP_PRIORITY`, `FollowupQueueFilter`, `FollowupRefinement`, `filterFollowupCases` 외 10 | 화면 본체 |
| `lib/followup-summary.ts` | `followupOfficeName`, `followupThreadsFor`, `lastLiveMessage`, `summarizeFollowups` | common/FollowupConversation |
| `lib/headquarters-support.ts` | `countUnansweredHeadquartersTickets`, `sortHeadquartersTicketsForQueue` | 화면 본체 |
| `lib/member-order-bridge.ts` | `resolveMbrnoForClient` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath`, `isReadOnlyView` | common/DialogSurface, common/FollowupConversation |
| `lib/mock-clock.ts` | `mockNow` | common/FollowupConversation, 화면 본체 |
| `lib/mock-customer-feedback.ts` | `sampleFeedbackCases` | 화면 본체 |
| `lib/mock-data-admin.ts` | `mockAdminClients` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `getClientByMbrno`, `getNannyByUid` | 화면 본체 |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_CURRENT_UID` | common/FollowupConversation |
| `lib/nanny-help.ts` | `helpTitlesFor` | 화면 본체 |
| `lib/nanny-interview-request.ts` | `formatInterviewDates`, `interviewRangeValid` | nanny/NannyInterviewQueue, nanny/NannyInterviewRequest |
| `lib/order-approach.ts` | `formatLogTimestamp` | 화면 본체 |
| `styles/auto-grow-textarea.css` | — | common/AutoGrowTextarea |
| `styles/explanation-dialog.css` | — | common/ExplanationDialog |
| `styles/nanny-interview.css` | — | nanny/NannyInterviewRequest |

</details>

### 포함 파일

<details><summary>13개</summary>

- `pages/admin/CustomerFeedback.tsx`
- `components/nanny/NannyInterviewQueue.tsx`
- `components/common/FollowupConversation.tsx`
- `components/common/SidePanel.tsx`
- `components/common/Modal.tsx`
- `components/common/Toast.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/PortalIcon.tsx`
- `components/nanny/NannyInterviewRequest.tsx`
- `components/common/DialogSurface.tsx`
- `components/common/Icons.tsx`
- `components/common/ExplanationDialog.tsx`
- `components/common/AutoGrowTextarea.tsx`

</details>
