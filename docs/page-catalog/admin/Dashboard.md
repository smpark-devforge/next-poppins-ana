# 今日の対応 — AdminDashboard

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin` |
| 화면 파일 | `pages/admin/Dashboard.tsx` (`AdminDashboard`) |
| 포함 파일 | 화면·컴포넌트 9개, 1,800줄 |

## 화면 개요

관리자(코디네이터) 홈. 「自分の対応」 보기에서는 로그인 사용자가 우선 처리할 오더·재개할 작업·인계받은 문의를, 「チーム状況」 보기에서는 오더 전체 탭 건수·검지 알림·팀 활동을 한 화면에 모아 다음 작업으로 바로 이동하게 한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「今日の対応」 | [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate), `MOCK_TODAY` | 이동: 「オーダーを検索」은 전 지사·전 기간 조건의 오더 목록(`/admin/orders?branch=all&from=any&to=any`)으로, 「新規オーダー」는 오더 접수 화면으로 이동한다. 날짜는 데모 사용자이면 목업 기준일을 표시한다. |
| 「自分の対応」 — 건수 카드 「至急対応」「自分の対応中」「返信・確定待ち」 | [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)(`useOrders` + [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate)에 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate) 적용), [`PriorityTask.kind`](../../data-catalog/08-dashboard.md#prioritytask), [`MyTask`](../../data-catalog/08-dashboard.md#mytask), `collectActivity` | 집계: 이용 시작이 임박한 긴급 오더(담당 외 포함), 본인이 담당·접수·조작한 미해결 오더([`buildMyTasks`](../../data-catalog/11-datasets.md)), 본인 오더 중 나니 승낙(21)·고객 회신(30) 확인이 가능한 오더 수를 센다. 카드를 누르면 아래 우선 목록을 그 분류로 좁히거나 「担当オーダー」 탭으로 이동한다. |
| 「優先して対応する案件」 | [`PriorityTask.order`](../../data-catalog/08-dashboard.md#prioritytask)([`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder)·`clientName`·`orderDate`·`startTime`·`endTime`), [`PriorityTask.kind`](../../data-catalog/08-dashboard.md#prioritytask), [`PriorityTask.isMine`](../../data-catalog/08-dashboard.md#prioritytask), [`PriorityTask.reason`](../../data-catalog/08-dashboard.md#prioritytask), `ownerOfOrder`, `nextActionForOrder` | 표시: [`buildPriorityTasks`](../../data-catalog/11-datasets.md)로 만든 우선 안건을 「至急」/「対応可能」 배지·사유·다음 액션·담당자(본인 외일 때)와 함께 나열한다. 「すべて」는 5건까지만 보이고 「至急」「返信・確定待ち」로 좁힐 수 있다. 「案件を確認する」로 오더 상세로 이동. |
| 「続きから再開」 | [`MyTask.order`](../../data-catalog/08-dashboard.md#mytask), [`MyTask.reason`](../../data-catalog/08-dashboard.md#mytask), `collectActivity`(오더 overlay 로그에서 모은 조작 이력) | 표시: 우선 안건에 들지 않은 본인 진행 중 오더를 최근 조작 순으로 3건 보여 준다(사유: 担当設定·自分が受付 등). |
| 「新着・ショートカット」 | [`Letter`](../../data-catalog/02-nanny.md#letter)(`useLetters` → [`mockLetters`](../../data-catalog/11-datasets.md)), [`useHeadquartersSupportStore.tickets`](../../data-catalog/10-stores.md#supportstate), `memberAppCancelledOrders`([`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)) | 집계: 편지·사진 건수, 나니 상담의 미회답 건수(`countUnansweredHeadquartersTickets`), 회원 앱에서 취소된 오더 건수와 최근 3건을 보여 주고, 각 화면(나니 목록·`/admin/feedback?queue=nanny`)으로 이동한다. |
| 「引き継がれた問い合わせ」 | [`useInquiryLogStore.entries`](../../data-catalog/10-stores.md#inquirylogstate), [`Inquiry.id`](../../data-catalog/07-communication.md#inquiry)·`category`·`fromName`·`content`·`receivedAt`·`assignedTo`·`status`, [`buildMyInquiries`](../../data-catalog/11-datasets.md), `STALE_HOURS` | 표시: 본인이 인계 대상인 미완료 문의를 접수 오래된 순으로 보여 주고, 팀에서 일정 시간 이상 미대응인 문의를 따로 경고한다. 「自分が引き受ける」/「対応を始める」로 [`useInquiryLogStore.updateStatus`](../../data-catalog/10-stores.md#inquirylogstate)를 호출해 対応中·본인 담당으로 바꾼다. |
| 「お手紙・写真」 (펼침) | [`Letter.clientName`](../../data-catalog/02-nanny.md#letter)·`childName`·`createdAt`·`imageUrl`·`ocrText`·`summary`·`mood`, `groupLettersByClient` | 표시: 회원이 보낸 편지·사진을 회원별 폴더로 묶어 보여 주고, 클릭하면 이미지와 OCR 텍스트를 모달로 연다. |
| 「チーム状況」 — 「オーダー全体の状況」 | `getTabCount`, [`ORDER_TAB_LABEL`](../../data-catalog/11-datasets.md), [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) | 집계: 오더 목록 탭(要対応·緊急·3日前 등 9개)별 건수를 칩으로 보여 주고, 누르면 해당 탭의 오더 목록으로 이동한다. 緊急 0건 업무 규칙을 함께 표시한다. |
| 「ダイレクトの検知」「低評価アラート・フォロー未解消」 | [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)(`listFlaggedDirect`), [`CooSysOrder.assignedNannyUid`](../../data-catalog/03-order.md#coosysorder), [`CooSysNanny.averageRating`](../../data-catalog/03-order.md#coosysnanny)(`getNannyByUid`), [`CooSysOrder.nannyFollowUpStatus`](../../data-catalog/03-order.md#coosysorder) | 표시: 고객·나니 간 다이렉트 메시지에서 금지어가 검지된 오더와, 평균 평가가 낮은 나니가 배정되어 팔로가 끝나지 않은 오더를 나열하고 오더 상세의 다이렉트·배정 탭으로 이동한다. |
| 「未解決オーダー（要対応・受付が古い順）」「本日の出勤メンバー（コーディネーター）」 | `filterOrdersByTab`(required), [`CooSysOrder.isUrgent`](../../data-catalog/03-order.md#coosysorder), [`CDN_TEAM`](../../data-catalog/11-datasets.md), `useNannies`(`activeNannyCountLabel`) | 표시: 要対応 오더 상위 5건을 緊急/다음 액션 배지와 함께 보여 준다. 코디네이터 출근 상태(하드코딩)와 활동 피드 기준 처리 건수, 가동 나니 수 라벨을 표시한다. |
| 「チーム活動フィード — 誰がどの処理をしたか」 | `collectActivity`(overlay 로그) + `buildMockTeamFeed`(목업 생성), 항목 `at`·`operator`·`action`·`detail`·`odrno` | 표시: 팀 멤버의 오더 처리 이력을 최신순 12건 보여 주고 「開く」로 오더 상세로 이동한다. |

## 검색·필터 조건

- 보기 전환 「自分の対応」/「チーム状況」 (화면 내 상태, URL 미반영)
- 우선 안건 필터 「すべて」「至急」「返信・確定待ち」 → [`PriorityTask.kind`](../../data-catalog/08-dashboard.md#prioritytask)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| オーダーを検索 / 新規オーダー | 오더 목록(전 지사·전 기간) / `/admin/orders/new`로 이동 |
| 案件を確認する / 開く / 오더 행 | `/admin/orders/:odrno`(일부는 `?tab=direct`·`?tab=assign`)로 이동 |
| 担当一覧へ / 탭 칩 / すべての要対応を見る | `/admin/orders?tab=<탭>&branch=all&from=any&to=any`로 이동 |
| 自分が引き受ける / 対応を始める | [`useInquiryLogStore.updateStatus`](../../data-catalog/10-stores.md#inquirylogstate)로 문의를 `in_progress`·담당자=본인으로 바꾸고 인계 이력을 추가 |
| 問い合わせ一覧へ / 문의 행 / 開く | `/admin/inquiries`(`?id=` 지정)로 이동 |
| お手紙・写真 開く / 写真・お手紙へ | 편지 폴더 패널 토글 / `/admin/media`로 이동 |

## 목업 특이사항

- 오더는 `useOrders`([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md))와 [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate)를 합쳐 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)를 덮어쓴 값이며, 우선 안건·내 작업·탭 건수가 모두 프런트에서 계산된다. 실제로는 대시보드용 집계 API가 필요하다.
- 「本日の出勤メンバー」([`CDN_TEAM`](../../data-catalog/11-datasets.md))는 이름·역할·출근 상태가 하드코딩이며, 근태·전화 기록과 연동하지 않는다고 화면에 명시되어 있다.
- 팀 활동 피드는 실제 조작 로그(`collectActivity`)에 `buildMockTeamFeed`가 만든 가짜 이력을 섞어 표시한다.
- 문의 체류 판정·「今日」 기준일은 목업 시계(`MOCK_TODAY`, `mockNow`)를 쓴다.
- 가동 나니 수는 `useNannies`([`mockAdminNannies`](../../data-catalog/11-datasets.md))로, 저평가 판정은 `getNannyByUid`(CooSys 나니 목업)로 서로 다른 나니 데이터 소스를 쓴다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 6개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |
| [`useHeadquartersSupportStore`](../../data-catalog/10-stores.md#supportstate) | `tickets` | — | 화면 본체 |
| [`useInquiryLogStore`](../../data-catalog/10-stores.md#inquirylogstate) | `entries` | `updateStatus` | 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 3개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useLetters` | `hooks/data/useLetters.ts` | 화면 본체 |
| `useNannies` | `hooks/data/useNannies.ts` | 화면 본체 |
| `useOrders` | `hooks/data/useOrders.ts` | 화면 본체 |

### 엔티티·타입 6개

[`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`Inquiry`](../../data-catalog/07-communication.md#inquiry) · [`Letter`](../../data-catalog/02-nanny.md#letter) · [`MyTask`](../../data-catalog/08-dashboard.md#mytask) · [`PriorityTask`](../../data-catalog/08-dashboard.md#prioritytask)

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockLetters` | 5 | [`Letter`](../../data-catalog/02-nanny.md#letter) | lib | `lib/mock-data.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 코드값 3개

[`FollowUpStatus`](../../code-catalog/02-nanny.md#followupstatus) · [`LetterMood`](../../code-catalog/02-nanny.md#lettermood) · [`OrderTab`](../../code-catalog/03-order.md#ordertab)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 16개, 라벨·표시용 상수 14개</summary>

**마스터·설정 상수**: `CANCEL_REASONS`¹, `CDN_TEAM`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `MATCHING_TERMINAL_STATUSES`¹, `mockAdminNannies`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `CANCEL_CHARGE_CATEGORY_LABEL`¹, `CANCEL_NOTIFY_LABEL`¹, `COMPATIBILITY_LABEL`¹, `FOLLOW_UP_STATUS_LABEL`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`, `SERVICE_CATEGORY_LABEL`¹, `SOURCE_TONE`¹, `STATUS_LABEL`, `STATUS_TONE`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>14개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/call-log-status.ts` | `STALE_HOURS`, `formatHandoffLogDetail` | 화면 본체 |
| `lib/dashboard.ts` | `CDN_TEAM`, `MyTask`, `PriorityFilter`, `PriorityTask`, `activeNannyCountLabel`, `buildMockTeamFeed` 외 8 | 화면 본체 |
| `lib/direct-moderation.ts` | `listFlaggedDirect` | 화면 본체 |
| `lib/headquarters-support.ts` | `countUnansweredHeadquartersTickets` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `CooSysNanny`, `CooSysOrder`, `MOCK_TODAY`, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`, `OrderTab` 외 3 | 화면 본체 |
| `lib/mock-data-inquiries.ts` | `Inquiry`, `STATUS_LABEL`, `STATUS_TONE` | 화면 본체 |
| `lib/nanny-rating-alert.ts` | `FOLLOW_UP_STATUS_LABEL`, `FollowUpStatus`, `isLowRatingAlert` | 화면 본체 |
| `lib/order-cancel.ts` | `memberAppCancelledOrders` | 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/order-next-action.ts` | `nextActionForOrder` | 화면 본체 |
| `lib/order-overlay.ts` | `applyOverlay` | 화면 본체 |
| `types/index.ts` | `Letter`, `LetterMood` | 화면 본체 |

</details>

### 포함 파일

<details><summary>9개</summary>

- `pages/admin/Dashboard.tsx`
- `components/common/PortalIcon.tsx`
- `components/common/Panel.tsx`
- `components/common/OrderNoLink.tsx`
- `components/common/openable-row.ts`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/Modal.tsx`
- `components/common/Icons.tsx`
- `components/common/DialogSurface.tsx`

</details>
