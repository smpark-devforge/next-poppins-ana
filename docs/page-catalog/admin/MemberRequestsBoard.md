# 処理連絡票（掲示板） — AdminMemberRequestsBoard

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/member-requests` |
| 화면 파일 | `pages/admin/MemberRequestsBoard.tsx` (`AdminMemberRequestsBoard`) |
| URL 쿼리 키 | `channel`, `open`, `q`, `status`, `type` |
| 포함 파일 | 화면·컴포넌트 8개, 482줄 |

## 화면 개요

회원 등록 내용 변경·휴회·퇴회 등의 처리연락표(의뢰)와 그 처리 상태를 조회 전용으로 보는 게시판 화면. 상태 변경은 업무관리 측이 하며 이 화면에서는 보기만 한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 상태 탭 ([`REQUEST_STATUS_TAB_LABEL`](../../data-catalog/11-datasets.md), deleted 제외) + 건수 | `memberRequestLedger(seeds, received, tracks)` 행의 `status`, `statusTabCounts` | 필터: 상태 탭별 건수를 표시하고(경로·종류·검색 조건 적용 후) 탭으로 목록을 좁힌다. |
| 검색·필터 「会員番号・氏名」「受付経路」「種類」 | `subject.memberNo`, `subject.memberName`, `channel` ([`RequestChannel`](../../code-catalog/01-member.md#requestchannel)), `requestType` ([`MemberRequestType`](../../code-catalog/01-member.md#memberrequesttype)) | 필터: `filterRequestRows`로 회원번호·이름, 접수 경로, 의뢰 종류를 조건으로 건다. |
| 의뢰 목록 표 「受付番号」「受付」「会員」「種類」「受付経路」「状態」「最終更新」 | 원장 행의 `id`, `seeded`, `receivedAt`, `subject.memberName`/`memberNo`, `changeType`/`requestType`, `channel`, `requester.kind`/`name`, `status`, `lastUpdateOf(r)` (at, by) | 표시: 의뢰를 나열한다. 시드 데이터는 접수번호 「—」, 회원 이외 의뢰자는 이름을 병기. 행 클릭 시 상세(쿼리 `open`). |
| 상세 패널 | `subject`, `receivedAt`, `channel`, `receivedBy`, `note`, `completion` (at, by, summary), `history` (at, by, from, to, note) | 표시: 의뢰 내용·접수자·메모와 완료 정보, 상태 변경 이력(「〜から〜」)을 표시한다. |

## 검색·필터 조건

- 상태 탭 — [`RequestStatusTab`](../../code-catalog/01-member.md#requeststatustab) (기본 open, deleted 불가) (쿼리 `status`)
- 「受付経路」 — `channel` ([`RequestChannel`](../../code-catalog/01-member.md#requestchannel)) (쿼리 `channel`)
- 「種類」 — `requestType` ([`MemberRequestType`](../../code-catalog/01-member.md#memberrequesttype)) (쿼리 `type`)
- 「会員番号・氏名」 — `subject.memberNo` / `memberName` (쿼리 `q`)
- 선택 중인 의뢰 — 쿼리 `open`

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 행 클릭 | URL 쿼리 `open`에 의뢰 ID를 넣어 상세 패널을 연다(데이터 변경 없음) |
| 회원번호 링크 (`MemberNoLink`) | 이동: 회원(고객) 상세 |

## 목업 특이사항

- 목록은 시드 `seedMemberRequests(buildMemberRequests())`(목업 `mock-data-biz`)와 [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate)(이 앱에서 새로 접수한 의뢰), `tracks`(상태 추적)를 `memberRequestLedger`로 합친 원장이다. 실제 구현 시 처리연락표 테이블과 상태 이력 테이블 하나로 대체된다.
- 이 화면은 조회 전용이다. 상태 변경([`useBizMemberRequestStore.transition`](../../data-catalog/10-stores.md#bizmemberrequeststate))은 `RequestStatusControls`를 쓰는 업무관리 화면에서 한다.
- 필터 상태를 모두 URL 쿼리에 두어, URL을 공유하면 같은 조건·같은 의뢰가 열리도록 설계되어 있다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | `transition` | biz/RequestStatusControls, 화면 본체 |

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |

### 코드값 4개

[`MemberRequestStatus`](../../code-catalog/01-member.md#memberrequeststatus) · [`MemberRequestType`](../../code-catalog/01-member.md#memberrequesttype) · [`RequestChannel`](../../code-catalog/01-member.md#requestchannel) · [`RequestStatusTab`](../../code-catalog/01-member.md#requeststatustab)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 10개, 라벨·표시용 상수 8개</summary>

**마스터·설정 상수**: `ADJUSTMENT_REASONS`¹, `BILLING_INFO_BLANKS`¹, `BILLING_UNIT_MINUTES`¹, `BIZ_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_ORDERS`¹, `EXECUTABLE_CHANGE_TYPES`¹, `MEMBER_APP_REQUEST_KINDS`¹, `MEMBER_ROSTER`¹, `STAFF_REQUEST_CHANGE_TYPES`¹

**라벨·표시용**: `MEMBER_FACING_STATUS_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`, `NANNY_NOTICE_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `PAYMENT_CHANNEL_LABEL`¹, `REQUEST_CHANNEL_LABEL`, `REQUEST_STATUS_TAB_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>3개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/member-request.ts` | `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`, `MemberRequestStatus`, `MemberRequestType`, `REQUEST_CHANNEL_LABEL`, `REQUEST_STATUS_TAB_LABEL` 외 8 | biz/RequestStatusControls, 화면 본체 |
| `lib/mock-data-biz.ts` | `buildMemberRequests` | 화면 본체 |

</details>

### 포함 파일

<details><summary>8개</summary>

- `pages/admin/MemberRequestsBoard.tsx`
- `components/common/DataTable.tsx`
- `components/common/MemberNoLink.tsx`
- `components/biz/RequestStatusControls.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`

</details>
