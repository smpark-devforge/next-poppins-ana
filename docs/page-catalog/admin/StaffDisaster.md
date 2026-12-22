# 災害時連絡 — AdminStaffDisaster

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/staff-disaster` |
| 화면 파일 | `pages/admin/StaffDisaster.tsx` (`AdminStaffDisaster`) |
| 포함 파일 | 화면·컴포넌트 1개, 250줄 |

## 화면 개요

재해 시(本番·訓練) 안부 확인 이벤트를 시작·종료하고, 나니·회원의 안부 응답과 재해 채팅을 일람해 전화 확인 결과를 기록하거나 채팅에 회신하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 버튼 「開始（本番）」「開始（訓練）」「終了」 + 상태 표시 | [`useDisasterStore.event`](../../data-catalog/10-stores.md#disasterstate) ([`DisasterEventRecord`](../../data-catalog/07-communication.md#disastereventrecord) id, kind, startedAt, startedBy, endedAt), `isDisasterEventOpen` | 변경: 이벤트를 시작·종료하고, 미개시/실시 중/종료 상태와 시작·종료 시각을 표시한다. |
| 집계 타일 「対象」「未応答」「要支援」「チャット返信待ち」 | 대상자 행(`ROSTER` + `checkIns`·`chats`에 등장한 사람), `latestCheckIn`, `isAwaitingOfficeReply`, `disasterRowPriority` | 집계: 대상자 수, 안부 응답이 없는 수, 요지원 상태 수, 회사 회신 대기 채팅 수를 센다. |
| 안부·연락 일람 「安否と連絡の一覧（未応答・要支援を先頭に表示）」 | [`DisasterCheckIn.role`](../../data-catalog/02-nanny.md#disastercheckin), `name`, `status`, `note`, `at`, `channel`(app/phone), [`DisasterChat.messages`](../../data-catalog/07-communication.md#disasterchat) (sender, text, at) | 표시: 사람별(ナニー/会員) 최신 안부 상태·확인 경로·메모, 「返信待ち」 배지와 채팅 내역을 우선순위(미응답→요지원→회신대기→기타) 순으로 표시한다. |
| 행별 전화 확인 입력 | [`DISASTER_STATUS_OPTIONS`](../../code-catalog/02-nanny.md#disaster-status-options)(나니용), [`MEMBER_SAFETY_OPTIONS`](../../code-catalog/07-communication.md#member-safety-options)(회원용), 메모 | 입력: 전화로 확인한 상황과 메모를 골라 안부 기록으로 남긴다. 이벤트 진행 중에만 활성. |
| 행별 채팅 회신 | 회신 문자열(`DISASTER_CHAT_MAX`자까지), 차단 사유 [`DISASTER_CHAT_BLOCK_TEXT`](../../data-catalog/11-datasets.md) | 변경: 회사(office) 명의로 해당 인물의 재해 채팅에 회신한다. 차단 사유가 있으면 오류 문구를 표시. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 開始（本番）/ 開始（訓練） | `useDisasterStore.startEvent('real'\|'drill', 'コーディネーター')` — 새 이벤트 생성, `checkIns`·`chats` 초기화 |
| 終了 | [`useDisasterStore.endEvent`](../../data-catalog/10-stores.md#disasterstate) — `event.endedAt` 설정 |
| 電話で確認した結果を記録 | `useDisasterStore.recordCheckIn({ role, personId, name, status, note, channel: 'phone' })` — 안부 기록 추가 |
| 返信する | `useDisasterStore.sendChat({ role, personId, name }, 'office', text)` — 채팅 메시지 추가, 차단 시 사유 반환 |

## 목업 특이사항

- 대상자 명부 `ROSTER`는 목업 현재 나니 1명(`NANNY_APP_CURRENT_UID`)과 [`mockAdminClients`](../../data-catalog/11-datasets.md)의 회원 c001 1명뿐이다. 실제로는 전 나니·당일 서비스 대상 회원 등 명부 조회가 필요하다(추정).
- 스토어는 sessionStorage(persist `disaster-contact`)에 저장되어 탭을 닫으면 사라진다. 실제 구현 시 재해 이벤트·안부 응답·채팅 테이블과 앱 푸시 연동이 필요하다.
- 이벤트 시작자 `startedBy`는 고정 문자열 'コーディネーター'이며 로그인 사용자를 쓰지 않는다. 시각은 `mockNow()` 기준.
- 요지원 판정은 상태 문자열 '要支援'·'支援が必要'·'連絡不可の可能性' 일치로 한다(`disasterRowPriority`).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useDisasterStore`](../../data-catalog/10-stores.md#disasterstate) | `chats`, `checkIns`, `event` | `endEvent`, `recordCheckIn`, `sendChat`, `startEvent` | 화면 본체 |

### 목업 레코드 데이터 10개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | lib | `lib/mock-data-admin.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | 직접 | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |

### 코드값 3개

[`DISASTER_STATUS_OPTIONS`](../../code-catalog/02-nanny.md#disaster-status-options) · [`DisasterRole`](../../code-catalog/07-communication.md#disasterrole) · [`MEMBER_SAFETY_OPTIONS`](../../code-catalog/07-communication.md#member-safety-options)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 6개, 라벨·표시용 상수 4개</summary>

**마스터·설정 상수**: `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `mockAdminNannies`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_APP_SEED_APPROACHES`¹

**라벨·표시용**: `CHANNEL_LABEL`¹, `DISASTER_CHAT_BLOCK_TEXT`, `DISASTER_STATUS_OPTIONS`, `MEMBER_SAFETY_OPTIONS`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>4개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/disaster-chat.ts` | `DISASTER_CHAT_BLOCK_TEXT`, `DISASTER_CHAT_MAX`, `DisasterRole`, `MEMBER_SAFETY_OPTIONS`, `disasterRowPriority`, `findDisasterChat` 외 2 | 화면 본체 |
| `lib/mock-data-admin.ts` | `mockAdminClients` | 화면 본체 |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_CURRENT_DISPLAY_NAME`, `NANNY_APP_CURRENT_UID` | 화면 본체 |
| `lib/nanny-disaster.ts` | `DISASTER_STATUS_OPTIONS` | 화면 본체 |

</details>

### 포함 파일

<details><summary>1개</summary>

- `pages/admin/StaffDisaster.tsx`

</details>
