# 処理連絡票 — BizMemberRequests

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/member-requests` |
| 화면 파일 | `pages/biz/MemberRequests.tsx` (`BizMemberRequests`) |
| URL 쿼리 키 | `channel`, `status`, `type` |
| 포함 파일 | 화면·컴포넌트 16개, 1,371줄 |

## 화면 개요

신규 회원의 입회 상태를 51번(마이페이지 열람만 가능)에서 61번(입금 완료·오더 가능)으로 전환할지 판정·실행하고, 회원정보 변경·휴회·퇴회·데이터 삭제 등 각 경로로 들어온 의뢰를 접수·진행·완료 처리하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「61番へ変更 N 件」 | 신규 등록 행의 `resolveStatusTransition(r).canOrder`, 등록 트랙 상태(`memberRequestLedger`) | 집계: 오더 가능(61번)으로 바꿀 수 있지만 아직 완료되지 않은 신규 등록 건수를 센다. |
| 신규 등록 표 「新規登録（ステータス遷移の判定）」 — 「受付」「会員」「種別」「つけられる状態」「不足している条件」「状態」 | [`buildMemberRequests()`](../../data-catalog/11-datasets.md) ([`MemberRequest`](../../data-catalog/05-billing.md#memberrequest) memberNo, memberName, requestType, receivedOn, followCallDone, initialPaymentConfirmed, feeExempt, corporateApprovalRequired) + [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate) → `receivedEnrollmentRows`, `useEffectiveCorporateContracts()` ([`CorporateContract`](../../data-catalog/05-billing.md#corporatecontract)), [`useMemberFunnelStore.transitions`](../../data-catalog/10-stores.md#memberfunnelstate), [`useBizMemberRequestStore.enrollmentFacts`](../../data-catalog/10-stores.md#bizmemberrequeststate) → `resolveStatusTransition` (status, canOrder, blockers) | 표시/변경: 「新規登録」으로 시작하는 의뢰마다 붙일 수 있는 상태 번호와 부족한 조건(팔로우 콜·초기 입금·법인 승인 등)을 보여 주고, 조건이 다 갖춰지면 61번으로 바꾸는 버튼을 낸다. 법인 승인의 대리 기록과 입금 확인 기록도 여기서 남긴다. |
| 신규 등록 표 「法人入会のチェック」 열 | [`EnrollmentCandidate`](../../data-catalog/04-corporate.md#enrollmentcandidate) (memberNo, corpContractNo 등), 회원 목록 [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) (mbrno, 이름·카나, phone, joinStatus), 법인 계약 `corporateContractsForMembers(useBizCorporateStore.registered)` + [`useBizCorporateStore.terminations`](../../data-catalog/10-stores.md#bizcorporatestate) → 이번 달 유효 여부, [`useBizMemberRequestStore.enrollments`](../../data-catalog/10-stores.md#bizmemberrequeststate) | 변경: 법인 소속 입회 후보에 대해 사내 코드·입회일을 입력해 법인 입회를 확정하고, 확정 내역(입회금 법인 청구액 포함)을 보여 준다. |
| 「51版会員リスト CSV」 | 아직 확정되지 않은 [`EnrollmentCandidate`](../../data-catalog/04-corporate.md#enrollmentcandidate), 회원·법인 계약 정보, 초기 입금 여부 → `enrollmentListRows`, [`ENROLLMENT_LIST_CSV_COLUMNS`](../../data-catalog/11-datasets.md) | 이동: 법인 입회 대상자 목록을 CSV로 내보낸다(법인 확인용, 추정). |
| 변경 의뢰 상태 탭·필터 「情報変更・退会休会（受付経路）」 | `memberRequestLedger(seedMemberRequests(requests), useBizMemberRequestStore.received, useBizMemberRequestStore.tracks)` 중 신규 등록·법인 입회가 아닌 행, `statusTabCounts`, `filterRequestRows` | 필터: 상태 탭(未完了/未対応/対応中/保留/完了/却下・取り下げ/すべて/削除済み)별 건수를 보여 주고 접수 경로·의뢰 종류로 좁힌다. |
| 의뢰 접수 폼 「会員番号」「会員名」「受付経路」「変更の種類」「依頼の内容（メモ）」 | 입력 draft (memberNo, memberName, channel, changeType, note), `memberNameOfNo`(회원번호로 이름 자동 입력), [`STAFF_REQUEST_CHANGE_TYPES`](../../data-catalog/11-datasets.md), [`REQUEST_CHANNEL_LABEL`](../../data-catalog/11-datasets.md) | 입력: 전화(CDN·트랜스코스모스)·HP 문의·메일·채팅·스프레드시트·사무실로 받은 변경 의뢰를 등록한다. |
| 변경 의뢰 표 「受付」「会員」「内容」「受付経路」「状態」「対応」 | 원장 행 (receivedAt, subject.memberNo/memberName, changeType, note, channel, requester, status, history, payload, links.inquiryId), `changeRouteOf(changeType)` (본인 셀프 변경 가능 여부), `lastUpdateOf` | 표시/변경: 의뢰 내용과 접수 경로, 마이페이지에서 본인이 바꿀 수 있는 항목인지를 나란히 보여 주고, 상태 전환 조작과 의뢰 종류별 실행 버튼을 낸다. |
| 의뢰 종류별 실행 (「対応」 열과 펼침 패널) | 입회 상태 변경 `payload.joinStatus` + `activationBlockers`, 법인 회원 퇴직/휴회/복회 `payload.corpContractNo`·leaveDate·suspendFrom·resumeOn, 회원정보 변경 [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) + [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate), 휴회·퇴회 `WithdrawalPanel`(미수금·장래 오더 사전 확인), 데이터 삭제 `DataDeletionPanel` | 변경: 종류에 맞는 처리를 실행하고 의뢰를 완료로 기록한다. 실행할 수 없는 종류는 「顧客詳細で対応」(`/admin/clients?open=회원번호`)로 이동시킨다. |

## 검색·필터 조건

- 신규 등록 표 정렬: 「受付」(receivedOn), 「会員」(memberName), 「種別」(requestType)
- 상태 탭 — URL 쿼리 `status` (기본 `all`)
- 「受付経路」 — URL 쿼리 `channel` (기본 `all`)
- 「種類」(requestType) — URL 쿼리 `type` (기본 `all`)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 61番へ変更する (신규 등록 「状態」 열) | `useMemberFunnelStore.advance(memberNo, '61', operator)` 후 `useBizMemberRequestStore.complete(fixedRequestKey(memberNo,'—'), ...)`로 입회 완료 기록 |
| 代理承認を記録 / 입금 확인 기록 | `useBizMemberRequestStore.recordEnrollmentFact(memberNo, 'corporateApproval'\|'payment', {at, by, via, channel})` — 부족 조건을 해소 |
| 確定する (法人入会) | `useBizMemberRequestStore.confirmEnrollment(id, {corpInternalCode, joinDate, feeClaimYen?})`, `useMemberFunnelStore.advance(id,'61')`, `useClientOverlayStore.linkCorpContract(memberNo, corpContractNo)`, 등록 의뢰 `complete` |
| 公開する (의뢰 접수) | `useBizMemberRequestStore.receive({...draft, receivedAt, receivedBy})` — 원장에 새 의뢰 추가(검증 실패 시 오류 표시) |
| 상태 전환 (RequestStatusControls) | `useBizMemberRequestStore.transition(requestId, to, {by, at, note})` — 대응중·보류·완료·각하·삭제 등으로 상태 이동 |
| 入会状態を NN にする | `useMemberFunnelStore.advance(memberNo, joinStatus)` + `complete(request.key, ...)` |
| 退職を記録 / 休会を記録 / 復会を記録 | [`useCorporateRosterStore.recordLeave`](../../data-catalog/10-stores.md#corporaterosterstate) / `recordSuspension` / `recordResumption` (contractNo, 날짜, requestId) + `complete` |
| 変更を実行 (MemberChangeExecutor) | `useClientOverlayStore.applyMemberChange(memberNo, input, client)` — 회원정보 변경을 오버레이로 반영 + `complete` |
| 休会にする / 退会の手続きをする | `useBizReceivablesStore.processWithdrawal(memberNo, outcome{status 91\|92, scheduledWithdrawOn}, by, reason)` + `complete` |
| 削除する（論理削除） / 前後の件数 CSV | `useDataDeletionStore.record({scope, key, memberNos, before, after, reason, at, by})` + `complete`, 보고용 전후 건수 CSV 출력 |

## 목업 특이사항

- 기본 의뢰 [`buildMemberRequests()`](../../data-catalog/11-datasets.md)는 목업 고정값이며, 접수 의뢰·진행 이력·입회 사실·법인 입회 확정은 [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate)(persist `biz-member-requests`)에 브라우저 저장된다. 실제로는 의뢰 원장 테이블과 상태 이력 테이블이 필요하다.
- 입회 상태 51→61 전환 판정(`resolveStatusTransition`, `activationBlockers`)은 팔로우 콜 완료·초기 입금 확인·법인 승인 등 화면 안 규칙으로 계산된다. 실제 구현 시 서버 측 검증으로 옮겨야 한다.
- 회원 상태 변경은 원본 회원 데이터([`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md))를 바꾸지 않고 [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)(입회 상태)·[`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate)(회원정보·법인 계약 연결)·[`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate)(법인 소속 퇴직/휴회) 같은 오버레이 스토어에 쌓아 덮어쓴다.
- 퇴회는 최근 월 이용이 있으면 일단 휴회(91)로 하고 예정일에 퇴회(92)하도록 예약한다(`withdrawalOutcome`).
- 베이비시터(ナニー) 통지 의뢰는 「従業員管理で反映（手作業）」, 증명서 의뢰는 증명서 발행 화면에서 발행하면 완료되는 것으로 안내만 한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 11개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useEffectiveCorporateContracts |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `terminations` | — | useEffectiveCorporateContracts, 화면 본체 |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `enrollmentFacts`, `enrollments`, `received`, `tracks` | `complete`, `confirmEnrollment`, `receive`, `recordEnrollmentFact`, `transition` | biz/CorporateEnrollmentActions, biz/RequestStatusControls, 화면 본체 |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `methodChangeRequests` | `processWithdrawal` | biz/WithdrawalPanel, usePaymentErrors |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | `applyMemberChange`, `linkCorpContract` | biz/CorporateEnrollmentActions, biz/DataDeletionPanel, 화면 본체 |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | — | `recordLeave`, `recordResumption`, `recordSuspension` | 화면 본체 |
| [`useDataDeletionStore`](../../data-catalog/10-stores.md#datadeletionstate) | `records` | `record` | biz/DataDeletionPanel |
| [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) | `jobs` | — | usePaymentErrors |
| [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate) | `transitions` | `advance` | biz/CorporateEnrollmentActions, 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/DataDeletionPanel, biz/WithdrawalPanel |

### 엔티티·타입 6개

[`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CorporateContract`](../../data-catalog/05-billing.md#corporatecontract) · [`EnrollmentCandidate`](../../data-catalog/04-corporate.md#enrollmentcandidate) · [`EnrollmentClientRef`](../../data-catalog/04-corporate.md#enrollmentclientref) · [`EnrollmentContractRef`](../../data-catalog/04-corporate.md#enrollmentcontractref) · [`ImportedPaymentErrorCase`](../../data-catalog/05-billing.md#importedpaymenterrorcase)

### 목업 레코드 데이터 5개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | 직접 | `lib/membership-fee.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |

### 코드값 8개

[`DataDeletionScope`](../../code-catalog/09-system.md#datadeletionscope) · [`EXECUTABLE_CHANGE_TYPES`](../../code-catalog/09-system.md#executable-change-types) · [`JoinStatusCode`](../../code-catalog/03-order.md#joinstatuscode) · [`MemberRequestStatus`](../../code-catalog/01-member.md#memberrequeststatus) · [`MemberRequestType`](../../code-catalog/01-member.md#memberrequesttype) · [`RequestChannel`](../../code-catalog/01-member.md#requestchannel) · [`RequestStatusTab`](../../code-catalog/01-member.md#requeststatustab) · [`WithdrawalKind`](../../code-catalog/01-member.md#withdrawalkind)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 14개, 라벨·표시용 상수 11개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `DATA_DELETION_CATEGORIES`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `EXECUTABLE_CHANGE_TYPES`, `MEMBER_STATUS`, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `STAFF_REQUEST_CHANGE_TYPES`, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `AGE_EVALUATION_BASIS_LABEL`¹, `CHANGE_ROUTE_LABEL`, `CORPORATE_TERM_LABEL`¹, `DATA_DELETION_CSV_COLUMNS`, `ENROLLMENT_FEE_POLICY_LABEL`, `ENROLLMENT_LIST_CSV_COLUMNS`, `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`, `NANNY_NOTICE_KIND_LABEL`, `REQUEST_CHANNEL_LABEL`, `REQUEST_STATUS_TAB_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>22개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-membership.ts` | `CHANGE_ROUTE_LABEL`, `CorporateContract`, `MEMBER_STATUS`, `activationBlockers`, `changeRouteOf`, `resolveStatusTransition` | useEffectiveCorporateContracts, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | biz/DataDeletionPanel, 화면 본체 |
| `lib/corporate-enrollment.ts` | `ENROLLMENT_FEE_POLICY_LABEL`, `ENROLLMENT_LIST_CSV_COLUMNS`, `EnrollmentCandidate`, `EnrollmentClientRef`, `EnrollmentContractRef`, `enrollmentChecks` 외 3 | biz/CorporateEnrollmentActions, 화면 본체 |
| `lib/corporate-terms.ts` | `applyApprovedCorporateTerms`, `isContractActiveInMonth` | useEffectiveCorporateContracts, 화면 본체 |
| `lib/csv-export.ts` | `exportToCsv` | biz/DataDeletionPanel, 화면 본체 |
| `lib/data-deletion.ts` | `DATA_DELETION_CSV_COLUMNS`, `DataDeletionScope`, `countsLabel`, `dataDeletionPreview`, `dataDeletionReportRows`, `deletedMemberNosOf` 외 1 | biz/DataDeletionPanel |
| `lib/master/contractor.ts` | `corporateContractsForMembers` | 화면 본체 |
| `lib/member-funnel.ts` | `stageDef`, `stageOfJoinStatus` | 화면 본체 |
| `lib/member-info-change.ts` | `EXECUTABLE_CHANGE_TYPES`, `ExecutableChangeType`, `MemberChangeInput`, `describeMemberChange`, `isExecutableChangeType`, `validateMemberChange` | biz/MemberChangeExecutor, 화면 본체 |
| `lib/member-regular-orders.ts` | `regularStopSummaryOf` | 화면 본체 |
| `lib/member-request.ts` | `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`, `MemberRequestStatus`, `MemberRequestType`, `NANNY_NOTICE_KIND_LABEL`, `REQUEST_CHANNEL_LABEL` 외 16 | biz/RequestStatusControls, 화면 본체 |
| `lib/member-withdrawal.ts` | `WithdrawalKind`, `withdrawalOutcome`, `withdrawalPrechecks` | biz/WithdrawalPanel |
| `lib/membership-fee.ts` | `FEE_DEFINITIONS` | biz/CorporateEnrollmentActions |
| `lib/mock-clock.ts` | `mockNow` | biz/CorporateEnrollmentActions, biz/DataDeletionPanel, biz/WithdrawalPanel 외 1 |
| `lib/mock-data-biz.ts` | `buildCorporateContracts`, `buildMemberRequests`, `buildPaymentErrors`, `buildUnpaidMembers` | biz/WithdrawalPanel, useEffectiveCorporateContracts, usePaymentErrors 외 1 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS`, `CooSysClient` | biz/DataDeletionPanel, biz/MemberChangeExecutor, biz/WithdrawalPanel 외 2 |
| `lib/order-new-rules.ts` | `JoinStatusCode` | 화면 본체 |
| `lib/order-overlay.ts` | `applyOverlay` | biz/DataDeletionPanel, biz/WithdrawalPanel |
| `lib/payment-method-effective.ts` | `switchedToTransfer` | usePaymentErrors |
| `lib/payment-result-import.ts` | `ImportedPaymentErrorCase`, `mergePaymentErrors`, `paymentErrorsFromImports` | usePaymentErrors |
| `styles/biz-member-requests.css` | — | 화면 본체 |

</details>

### 포함 파일

<details><summary>16개</summary>

- `pages/biz/MemberRequests.tsx`
- `components/biz/MemberChangeExecutor.tsx`
- `components/biz/WithdrawalPanel.tsx`
- `components/biz/DataDeletionPanel.tsx`
- `components/biz/CorporateEnrollmentActions.tsx`
- `hooks/useEffectiveCorporateContracts.ts`
- `hooks/useUrlSearchState.ts`
- `components/biz/RequestStatusControls.tsx`
- `hooks/usePaymentErrors.ts`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/SortableTh.tsx`
- `hooks/useSortableTable.ts`
- `hooks/url-search-state.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
