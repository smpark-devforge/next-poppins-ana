# 入会ファネル — AdminMemberFunnel

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/member-funnel` |
| 화면 파일 | `pages/admin/MemberFunnel.tsx` (`AdminMemberFunnel`) |
| URL 쿼리 키 | `q`, `stage`, `stalled` |
| 포함 파일 | 화면·컴포넌트 16개, 1,194줄 |

## 화면 개요

회원을 입회 상태(입회 상태 코드 11~92)별 단계로 나눠 인원·체류·수율을 보고, 단계 진행 기록·입회 연락 기록·업무관리로의 상태 변경 의뢰를 하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「手続き中」「滞留（7日以上）」「入金済（オーダー可）」「入会完了率」 | `buildFunnelRows(clients, mockNow(), { enteredAt, routes })` → [`FunnelRow`](../../data-catalog/01-member.md#funnelrow) (stage, isStalled), `countByStage`, `mainlineYield` | 집계: 진행 중 단계 인원, 체류 인원, 입금 완료(61) 인원, 수속 진입자 대비 61 도달 비율을 계산한다. |
| 단계 타일 (9개 단계) | [`FUNNEL_STAGES`](../../data-catalog/11-datasets.md) (key, label, codes, kind), `countByStage` | 필터: 단계별 코드·라벨·인원을 표시하고 클릭으로 해당 단계 필터를 토글한다. |
| 수율 「入会までの歩留まり（そのステージ以降に居る人数の比）」 | `mainlineYield(rows)` (stage, reached, ratePercent) | 집계: 본선 단계(문의→입금 완료)마다 그 단계 이후에 있는 인원과 직전 단계 대비 비율을 막대로 표시한다. |
| 검색·필터 | [`FunnelRow.name`](../../data-catalog/01-member.md#funnelrow), `nameKana`, `mbrno`, `stage`, `isStalled` | 필터: 이름·가나·회원번호 검색, 입회 상태, 체류만 보기로 목록을 좁힌다. |
| 회원 목록 표 「会員番号」「氏名」「支社」「入会状態」「この状態になった日」「日数」「経路」「操作」 | [`FunnelRow.mbrno`](../../data-catalog/01-member.md#funnelrow), `name`, `nameKana`, `branchName`, `stage`, `joinStatus`, `enteredAt`, `daysInStage`, `isStalled`, `route` ([`FunnelRoute`](../../code-catalog/01-member.md#funnelroute)), `idPassNoticeStatusOf(stage, useContactLogStore.records, mbrno)` | 표시: 회원별 입회 상태·진입일·체류 일수·경로를 정렬·페이지(20건) 단위로 표시하고, ID/PASS 단계 회원은 안내 연락 기록 여부 배지를 붙인다. |
| 경로 산출 (보이지 않는 계산) | [`useRegisteredClientsStore.clients`](../../data-catalog/10-stores.md#registeredclientsstate), `routes`, [`LW_TALKS`](../../data-catalog/11-datasets.md) + [`useLineWorksStore.links`](../../data-catalog/10-stores.md#lineworksstate) (`effectiveMbrno`), `resolveFunnelRoute` | 집계: 입회 접수 폼 등록 여부와 LINE WORKS 연결 여부로 회원별 유입 경로를 도출한다. |
| 연락 기록 모달 「〇〇 様への連絡を記録」 (`EnrollmentContactForm` / `ContactComposer`) | [`CooSysClient`](../../data-catalog/03-order.md#coosysclient), `defaultEnrollmentContactOf(stage)`, [`ENROLLMENT_CONTACT_PURPOSES`](../../data-catalog/11-datasets.md), [`CONTACT_PURPOSE_LABEL`](../../data-catalog/11-datasets.md), [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate), [`useContactRecipientsStore.overrides`](../../data-catalog/10-stores.md#contactrecipientsstate) | 입력: 단계에 맞는 연락 목적(기본값)을 골라 템플릿으로 연락 내용을 작성하고 기록한다. |

## 검색·필터 조건

- 「検索（氏名・カナ・会員番号）」 — [`FunnelRow.name`](../../data-catalog/01-member.md#funnelrow) / `nameKana` / `mbrno` 부분 일치 (쿼리 `q`)
- 「入会状態」 / 단계 타일 — [`FunnelRow.stage`](../../data-catalog/01-member.md#funnelrow) ([`FunnelStageKey`](../../code-catalog/01-member.md#funnelstagekey)) (쿼리 `stage`)
- 「滞留（7日以上）のみ」 — [`FunnelRow.isStalled`](../../data-catalog/01-member.md#funnelrow) (쿼리 `stalled`)
- 정렬 — 회원번호·이름·지사·입회 상태(단계 순서)·진입일·일수·경로

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ 入会受付（顧客一覧） | 이동: `/admin/clients` |
| 顧客詳細 | 이동: `clientDetailPath(mbrno)` |
| 連絡を記録 → 送信する（モックでは記録のみ） | `useContactLogStore.send(draft, context, operator, at)` — 연락 기록 추가(실제 발송 없음) |
| {次の状態} へ進める（記録） | `useMemberFunnelStore.advance(mbrno, next, 'コーディネーター')` — 입회 상태 전이 기록을 `transitions`에 추가. 문의~ID/PASS 통지 단계까지만 |
| {次の状態}（…）へ・業務管理へ依頼 | `useBizMemberRequestStore.receive({ memberNo, memberName, changeType: '入会状態の変更', payload: { joinStatus }, ... channel: 'cdn' })` — 41(입회 등록) 이후 상태는 업무관리에 처리연락표로 의뢰. 미처리 의뢰가 있으면 의뢰 ID·상태만 표시 |

## 목업 특이사항

- 회원 목록은 `useCoosysClientsMerged`(목업 [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)에 각종 오버레이 store를 합친 것)에서 온다. 입회 상태가 바뀐 날짜는 [`useMemberFunnelStore.transitions`](../../data-catalog/10-stores.md#memberfunnelstate) 기록(`funnelEnteredAtOf`)으로 보정한다.
- 체류 임계값 `STALL_THRESHOLD_DAYS` 7일은 화면 주석대로 가값이며, 일수 계산 기준은 `mockNow()`.
- 유입 경로는 현행 데이터에 기록이 없어 LINE WORKS 연결·입회 접수 폼으로 추정하며, 없으면 「—」이다. 실제 구현 시 회원에 유입 경로 항목이 필요하다(추정).
- 「進める」는 코디네이터 측 기록일 뿐이고 41 이후 상태는 업무관리 권한이다(`isBizOnlyJoinStatus`). 실제로는 회원 입회 상태 이력 테이블과 권한 제어가 필요하다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 8개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/EnrollmentContactForm, admin/JoinStatusRequestButton |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | `receive` | admin/JoinStatusRequestButton |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | `records` | `send` | biz/ContactComposer, 화면 본체 |
| [`useContactRecipientsStore`](../../data-catalog/10-stores.md#contactrecipientsstate) | `overrides` | — | admin/EnrollmentContactForm |
| [`useLineWorksStore`](../../data-catalog/10-stores.md#lineworksstate) | `links` | — | 화면 본체 |
| [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate) | `transitions` | `advance` | 화면 본체 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients`, `routes` | — | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate)

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |

### 엔티티·타입 3개

[`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`FunnelRow`](../../data-catalog/01-member.md#funnelrow)

### 목업 레코드 데이터 4개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | lib | `lib/customer-contact.ts` |
| `LW_TALKS` | 7 | [`LwTalk`](../../data-catalog/07-communication.md#lwtalk) | 직접 | `lib/mock-data-lineworks.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 코드값 4개

[`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose) · [`FunnelRoute`](../../code-catalog/01-member.md#funnelroute) · [`FunnelStageKey`](../../code-catalog/01-member.md#funnelstagekey) · [`JoinStatusCode`](../../code-catalog/03-order.md#joinstatuscode)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 22개, 라벨·표시용 상수 15개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `CONTACT_PURPOSES`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `ENROLLMENT_CONTACT_PURPOSES`, `EXECUTABLE_CHANGE_TYPES`¹, `FUNNEL_STAGES`, `MAINLINE_STAGES`¹, `MEMBER_APP_REQUEST_KINDS`¹, `NANNY_BRANCHES`¹, `ORDER_CARE_CONTENTS`¹, `ORDER_CATEGORIES`¹, `RECEIVED_METHODS`¹, `REPORT_PURPOSES`¹, `REPORT_RECIPIENT`¹, `REQUIRED_TAB_STATUSES`¹, `STAFF_REQUEST_CHANGE_TYPES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `TRANSPORT_MODES`¹

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `CONTACT_PURPOSE_LABEL`, `MEMBER_FACING_STATUS_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`¹, `NANNY_NOTICE_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `REPORT_PURPOSE_LABEL`¹, `REQUEST_CHANNEL_LABEL`¹, `REQUEST_STATUS_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>13개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-links.ts` | `clientDetailPath` | 화면 본체 |
| `lib/contact-recipients.ts` | `recipientOf` | admin/EnrollmentContactForm |
| `lib/customer-contact.ts` | `CONTACT_PURPOSE_LABEL`, `ContactPurpose`, `ContactTemplate`, `renderContactTemplate` | admin/EnrollmentContactForm, biz/ContactComposer |
| `lib/enrollment-contact.ts` | `ENROLLMENT_CONTACT_PURPOSES`, `EnrollmentContactPurpose`, `contactAtLabel`, `defaultEnrollmentContactOf`, `enrollmentContactVars`, `enrollmentTemplatesOf` 외 1 | admin/EnrollmentContactForm, 화면 본체 |
| `lib/line-works.ts` | `effectiveMbrno` | 화면 본체 |
| `lib/member-funnel.ts` | `FUNNEL_STAGES`, `FunnelRoute`, `FunnelRow`, `FunnelStageKey`, `STALL_THRESHOLD_DAYS`, `buildFunnelRows` 외 7 | admin/JoinStatusRequestButton, 화면 본체 |
| `lib/member-request.ts` | `MEMBER_REQUEST_STATUS_LABEL`, `isBizOnlyJoinStatus` | admin/JoinStatusRequestButton, 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | admin/EnrollmentContactForm, admin/JoinStatusRequestButton, 화면 본체 |
| `lib/mock-data-coosys.ts` | `CooSysClient` | admin/EnrollmentContactForm |
| `lib/mock-data-lineworks.ts` | `LW_TALKS` | 화면 본체 |
| `lib/order-new-rules.ts` | `JoinStatusCode` | admin/JoinStatusRequestButton |

</details>

### 포함 파일

<details><summary>16개</summary>

- `pages/admin/MemberFunnel.tsx`
- `components/admin/JoinStatusRequestButton.tsx`
- `components/common/SortableTh.tsx`
- `hooks/useSortableTable.ts`
- `components/common/Pagination.tsx`
- `hooks/usePagination.ts`
- `components/common/DataTable.tsx`
- `components/common/MemberNoLink.tsx`
- `hooks/useUrlSearchState.ts`
- `components/common/Modal.tsx`
- `components/admin/EnrollmentContactForm.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`
- `components/common/DialogSurface.tsx`
- `components/biz/ContactComposer.tsx`

</details>
