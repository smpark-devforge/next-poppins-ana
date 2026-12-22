# CTI 問合せ — AdminInquiries

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/inquiries` |
| 화면 파일 | `pages/admin/Inquiries.tsx` (`AdminInquiries`) |
| URL 쿼리 키 | `category`, `fromType`, `id`, `q`, `source`, `status` |
| 포함 파일 | 화면·컴포넌트 12개, 880줄 |

## 화면 개요

전화(CTI)·메일·WEB·앱·LINE으로 접수된 회원·스태프 문의를 목록으로 보고, 상세에서 대응 상태·인계처를 기록하거나 처리연락표·오더 접수로 넘기는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 타일 「受付未対応」「対応中」「引継ぎ中」「CTI(電話)」「会員問合せ」「スタッフ問合せ」 | [`useInquiryLogStore.entries`](../../data-catalog/10-stores.md#inquirylogstate) ([`Inquiry.status`](../../data-catalog/07-communication.md#inquiry), `source`, `fromType`) | 집계: 다른 필터를 유지한 채 해당 차원 값으로 건수를 세어 표시하고, 클릭하면 그 값으로 필터를 토글한다. |
| 체류 경고 「受電履歴が滞留」 | [`Inquiry.status`](../../data-catalog/07-communication.md#inquiry), [`Inquiry.receivedAt`](../../data-catalog/07-communication.md#inquiry), `isStale`, `STALE_HOURS`, `MOCK_TODAY` | 집계: 「受付未対応」 상태로 24시간 이상 지난 문의 건수를 경고로 표시한다. |
| 필터 패널 「フィルタ」 | [`Inquiry.fromName`](../../data-catalog/07-communication.md#inquiry), `content`, `source`, `fromType`, `category`, `status` | 필터: 검색어·접수 채널·구분·카테고리·상태로 목록을 좁히고 해당/전체 건수를 표시한다. 값은 URL 쿼리에 저장된다. |
| 문의 목록 표 | [`Inquiry.id`](../../data-catalog/07-communication.md#inquiry), `receivedAt`, `source`, `fromType`, `fromName`, `fromId`, `category`, `content`, `assignedTo`, `status` | 표시: 문의ID·접수일시·채널·구분(会員/スタッフ)·발신자·카테고리·내용·담당·상태와 「滞留」 배지를 표시하고, 행을 고르면 상세 패널이 열린다(`id` 쿼리). |
| 상세 패널 기본 정보 | [`Inquiry.receivedAt`](../../data-catalog/07-communication.md#inquiry), `fromName`, `fromId`, `source`, `assignedTo`, `odrno`, `ctiCallDurationSec`, `content` | 표시: 접수 정보·통화 시간·내용을 표시하고, 관련 오더가 있으면 오더 상세로, 회원번호(`mbrno`)만 있고 오더가 없으면 오더 신규 접수로 이동하는 링크를 낸다. |
| 대응 상태·인계 「対応ステータス・引き継ぎ」 | [`Inquiry.status`](../../data-catalog/07-communication.md#inquiry), `assignedTo`, `note`, `cdnTeamWithOperator(operatorName)`, [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate) | 변경: 상태·인계처(CDN 팀원)·인계 메모를 입력해 저장한다. 「受付未対応」 이외 상태로 바꿀 때는 인계처 기명이 필수. |
| 처리연락표 전환 「処理連絡票へ回す」 (`InquiryToRequestPanel`) | [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate), `tracks`, [`STAFF_REQUEST_CHANGE_TYPES`](../../data-catalog/11-datasets.md), [`REQUEST_CHANNEL_LABEL`](../../data-catalog/11-datasets.md), [`MEMBER_REQUEST_STATUS_LABEL`](../../data-catalog/11-datasets.md), [`Inquiry.mbrno`](../../data-catalog/07-communication.md#inquiry) | 변경: 회원 문의(`fromType`=member, `mbrno` 있음)일 때만 표시. 변경 종류·접수 경로·내용을 넣어 처리연락표를 만들고, 이미 만든 경우 연락표 ID와 현재 상태를 표시한다. |
| 회원과의 대화 (`InquiryConversation`) | `useInquiryLogStore.entries[id].messages` (from, at, text), [`Inquiry.clientId`](../../data-catalog/07-communication.md#inquiry) | 변경: 고객 ID가 있는 문의에서 메시지 스레드를 표시하고 코디네이터가 「返信を送る」로 답장한다. |
| 대응 이력 「対応履歴」 | [`Inquiry.history`](../../data-catalog/07-communication.md#inquiry) | 표시: 상태 저장 시 쌓인 이력 문자열을 나열한다. |

## 검색·필터 조건

- 「氏名・内容検索」 — [`Inquiry.fromName`](../../data-catalog/07-communication.md#inquiry)/`content` 부분 일치 (쿼리 `q`)
- 「受付チャネル」 — [`Inquiry.source`](../../data-catalog/07-communication.md#inquiry) ([`InquirySource`](../../code-catalog/07-communication.md#inquirysource): CTI(電話)/メール/WEB/アプリ/LINE) (쿼리 `source`)
- 「区分」 — [`Inquiry.fromType`](../../data-catalog/07-communication.md#inquiry) (member=会員 / staff=スタッフ) (쿼리 `fromType`)
- 「カテゴリ」 — [`Inquiry.category`](../../data-catalog/07-communication.md#inquiry) ([`InquiryCategory`](../../code-catalog/07-communication.md#inquirycategory)) (쿼리 `category`)
- 「ステータス」 — [`Inquiry.status`](../../data-catalog/07-communication.md#inquiry) ([`InquiryStatus`](../../code-catalog/07-communication.md#inquirystatus)) (쿼리 `status`)
- 선택 중인 문의 — 쿼리 `id`

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 保存 (対応ステータス・引き継ぎ) | `useInquiryLogStore.updateStatus(id, { status, assignedTo, note, historyEntry })` — 상태·담당·메모를 갱신하고 `formatHandoffLogDetail`로 만든 문구를 `history`에 추가 |
| 処理連絡票へ回す | `useBizMemberRequestStore.receive({ memberNo, memberName, changeType, note, receivedAt, receivedBy, channel, requester, links: { inquiryId, odrno } })` — 회원 처리연락표를 신규 접수 |
| 返信を送る | `useInquiryLogStore.reply(id, text, 'coordinator')` — 문의 대화에 메시지 추가 |
| この問い合わせでオーダーを受ける | 이동: `/admin/orders/new?mbrno=...&inquiry=...` (`inquiryOrderNewPath`) |
| CSV ダウンロード | 목업 스텁(`useMockStubAction`) — 동작 없음 |

## 목업 특이사항

- 문의 데이터는 [`useInquiryLogStore`](../../data-catalog/10-stores.md#inquirylogstate)(persist 키 `inquiry-log-storage`)에 있으며 CTI 연동이 없다. 실제 구현 시 CTI·메일·LINE 수신을 문의 테이블로 적재하는 연동이 필요하다.
- 체류 판정 기준 시각은 실제 현재가 아니라 `MOCK_TODAY`, 기준 시간은 `STALE_HOURS`(24시간).
- 인계처 후보는 `cdnTeamWithOperator`가 반환하는 목업 CDN 팀원 목록(재석 상태 포함)이며, 실제로는 스태프 마스터에서 와야 한다.
- 처리연락표 접수 경로 기본값은 `channelOfInquirySource(inquiry.source)`로 문의 채널에서 변환하고, 「退会希望」 카테고리면 변경 종류 기본값이 「退会申請」이 된다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 5개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAiAgentStore`](../../data-catalog/10-stores.md#aiagentstate) | `currentClientId`, `viewMode` | — | common/InquiryConversation |
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/InquiryToRequestPanel, 화면 본체 |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | `receive` | admin/InquiryToRequestPanel |
| [`useInquiryLogStore`](../../data-catalog/10-stores.md#inquirylogstate) | `entries` | `reply`, `updateStatus` | common/InquiryConversation, 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | 화면 본체 |

### 엔티티·타입 1개

[`Inquiry`](../../data-catalog/07-communication.md#inquiry)

### 목업 레코드 데이터 2개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 코드값 4개

[`InquiryCategory`](../../code-catalog/07-communication.md#inquirycategory) · [`InquirySource`](../../code-catalog/07-communication.md#inquirysource) · [`InquiryStatus`](../../code-catalog/07-communication.md#inquirystatus) · [`RequestChannel`](../../code-catalog/01-member.md#requestchannel)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 13개, 라벨·표시용 상수 16개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `EXECUTABLE_CHANGE_TYPES`¹, `MEMBER_APP_REQUEST_KINDS`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STAFF_REQUEST_CHANGE_TYPES`, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `MEMBER_FACING_STATUS_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`¹, `NANNY_NOTICE_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `REQUEST_CHANNEL_LABEL`, `REQUEST_STATUS_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹, `SOURCE_TONE`, `STATUS_LABEL`, `STATUS_TONE`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>9개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/call-log-status.ts` | `STALE_HOURS`, `formatHandoffLogDetail`, `isStale`, `responderRequired` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/dashboard.ts` | `cdnTeamWithOperator` | 화면 본체 |
| `lib/inquiry-order-intake.ts` | `inquiryOrderNewPath` | 화면 본체 |
| `lib/member-request.ts` | `MEMBER_REQUEST_STATUS_LABEL`, `REQUEST_CHANNEL_LABEL`, `RequestChannel`, `STAFF_REQUEST_CHANGE_TYPES`, `channelOfInquirySource` | admin/InquiryToRequestPanel |
| `lib/member-view-mode.ts` | `isReadOnlyView` | common/InquiryConversation |
| `lib/mock-clock.ts` | `mockNow` | admin/InquiryToRequestPanel |
| `lib/mock-data-coosys.ts` | `MOCK_TODAY` | 화면 본체 |
| `lib/mock-data-inquiries.ts` | `Inquiry`, `InquiryCategory`, `InquirySource`, `InquiryStatus`, `SOURCE_CLS_LINE`, `SOURCE_TONE` 외 2 | admin/InquiryToRequestPanel, 화면 본체 |

</details>

### 포함 파일

<details><summary>12개</summary>

- `pages/admin/Inquiries.tsx`
- `components/common/InquiryConversation.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `hooks/useUrlSearchState.ts`
- `components/admin/InquiryToRequestPanel.tsx`
- `components/common/openable-row.ts`
- `components/common/Toast.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`

</details>
