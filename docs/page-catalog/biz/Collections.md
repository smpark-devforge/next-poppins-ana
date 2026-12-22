# 督促・利用停止 — BizCollections

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/collections` |
| 화면 파일 | `pages/biz/Collections.tsx` (`BizCollections`) |
| URL 쿼리 키 | `stopMember`, `stopMonth`, `stopReason`, `stopRef`, `stopYen`, `tab` |
| 포함 파일 | 화면·컴포넌트 17개, 1,777줄 |

## 화면 개요

미입금 회원에 대해 독촉 룰이 자동 실행한 결과(메일 독촉·전화 대상·강제 휴회)를 확인하고, 전화 독촉 기록·결제 NG 대응·환불/회수 방법 변경/결제 정지 신청을 처리하는 업무 관리 화면. `/biz/payment-errors`는 이 화면의 「決済NG・返金」 탭(`?tab=errors`)으로 리다이렉트된다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「未入金合計」「電話督促の対象」「強制休会中」「督促対象の顧客数」「決済NGの残件」 | [`buildUnpaidMembers()`](../../data-catalog/11-datasets.md) (unpaidAmount, unpaidMonths, statusCode) 중 입금 소거되지 않은 회원, `phoneCollectionTargets`, `resolveMemberStatus`, `applyDunningRules`, `usePaymentErrors()` | 집계: 미입금 합계, 전화 독촉 대상 수, 강제 휴회 중인 회원 수, 독촉 제외를 뺀 독촉 대상 수, 결제 NG 잔여 건수를 계산한다. |
| 탭 「自動実行ログ」 — 표 「実行」「ルール」「会員」「未入金」「超過」「状態」「判断」 | `useMasterVersions().dunningRules`, `applyDunningRules(openMembers, dunningRules)` → 독촉 실행 항목(action, ruleName), 회원 표시 상태([`useBizReceivablesStore.memberStatusOverrides`](../../data-catalog/10-stores.md#bizreceivablesstate) + `effectiveClearedPayments(buildIncomingPayments(), {clearedPayments, differences, autoClearUndone})` + 룰 휴회), [`useBizReceivablesStore.dunningExclusions`](../../data-catalog/10-stores.md#bizreceivablesstate) | 표시/변경: 회원별로 룰이 실행한 조치(메일 독촉·전화 리스트·강제 휴회·유지)를 보여 주고, 입금 소거로 자동 해제된 회원도 함께 표시한다. 회원을 사유와 함께 독촉 대상에서 제외하거나 되돌린다. 룰 이름을 누르면 「督促ルール」 탭으로 이동한다. |
| 탭 「電話督促」 — 표 「会員」「未入金」「月数」「これまでの督促」「記録」 | `phoneCollectionTargets(openMembers, dunningExclusions)`, [`useBizReceivablesStore.reminders`](../../data-catalog/10-stores.md#bizreceivablesstate) (회원별 mail/phone 독촉 기록) | 변경: 메일을 2회 보내도 반응이 없는 회원을 나열하고, 걸 때마다 「架電を記録」으로 전화 독촉 횟수를 쌓는다. |
| 탭 「未回収債権」 — 표 「会員」「未入金」「滞納」「督促」「状態」 | `sortByArrears(openMembers)`, [`useBizReceivablesStore.reminders`](../../data-catalog/10-stores.md#bizreceivablesstate), 표시 상태 displayStatus | 표시: 미회수 채권을 체납 월수가 많은 순으로 보여 주고 독촉 횟수와 강제 휴회 여부를 함께 표시한다. |
| 탭 「決済NG・返金」 — 「返金依頼」 프레임 | [`useBizReceivablesStore.refundRequests`](../../data-catalog/10-stores.md#bizreceivablesstate), 입력 `RefundRequestInput` (memberNo, amountYen, cause, sourceReference, note), 회원 선택지는 결제 NG 목록 | 입력: 결제 NG 회원을 골라 환불액·원인 구분·매출 정정/입금 번호·사유를 입력해 환불 의뢰를 기표하고, 기표된 의뢰 목록(번호, 종류, 예정일, 상태)을 보여 준다. |
| 탭 「決済NG・返金」 — 「経理への申請」 (회수 방법 변경 의뢰, V-one 출력) | [`useBizReceivablesStore.methodChangeRequests`](../../data-catalog/10-stores.md#bizreceivablesstate), 입력 `PaymentMethodChangeRequestInput` (memberNo, from, to, reason), 현재 결제수단 `usePaymentMethodRegister()`, [`buildVoneChangeRequestRows`](../../data-catalog/11-datasets.md), [`VONE_CHANGE_REQUEST_COLUMNS`](../../data-catalog/11-datasets.md) | 입력/이동: 회원의 회수 방법(신용카드↔계좌송금 등) 변경 의뢰를 기표하고, 환불·변경 의뢰를 경리용 V-one 변경 의뢰 CSV로 내보낸 뒤 송부 완료로 표시한다. |
| 탭 「決済NG・返金」 — 「決済停止・再引落の申請（経理宛）」 | [`useBizReceivablesStore.paymentStopRequests`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useBizPeriodStore.locks`](../../data-catalog/10-stores.md#bizperiodstate) → `closedThroughWithLocks` (마감된 대상 월), 입력: 種別・決済手段・会員番号・会員名・対象月・金額・元番号・理由 | 입력/이동: 마감된 월을 대상으로 결제 정지·재인출 신청을 등록하고, 미송부 신청을 CSV로 내보내 송부 완료 처리한다. |
| 탭 「決済NG・返金」 — 「決済NGの対応状況」 표 「会員」「手段」「NG理由」「金額」「再決済」「次にやること」「記録」 | `usePaymentErrors()` → [`ImportedPaymentErrorCase`](../../data-catalog/05-billing.md#importedpaymenterrorcase) (memberNo, memberName, channel, reason, amount, retriesThisMonth, source.filename, switchGuided). 원천: [`buildPaymentErrors()`](../../data-catalog/11-datasets.md) + [`useIntegrationJobStore.jobs`](../../data-catalog/10-stores.md#integrationjobstate)(결제 결과 파일 취입) − 소거 완료. [`useBizReceivablesStore.paymentErrorActions`](../../data-catalog/10-stores.md#bizreceivablesstate), `nextStepForPaymentError`, `CREDIT_RETRY_LIMIT_PER_MONTH`, [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) | 표시/변경: 결제 NG 건마다 이번 달 재결제 횟수(신용카드는 월 상한 대비)와 다음 할 일을 계산해 보여 주고, 연락 메일 작성·20일 입금 확인 기록·대응 기록·강제 휴회를 실행한다. 취입 파일에서 온 건은 「取込 파일명」, 목업 건은 「サンプル」 배지. |
| 탭 「決済NG・返金」 — 「強制休会中（手動で実行）」「連絡の送信記録」 | [`useBizReceivablesStore.memberStatusOverrides`](../../data-catalog/10-stores.md#bizreceivablesstate)(91 상태) + `memberStatusLog`(reason, by, at), `canReactivateWith`, [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) (purpose `payment-error`) | 변경/표시: 수동으로 강제 휴회한 회원과 사유를 보여 주고 입금 소거 후에만 해제할 수 있다. 결제 NG 연락 메일 송신 기록을 최신순으로 보여 준다. |
| 탭 「督促ルール」 — 표 「コード」「ルール」「アクション」「説明」 | `useMasterVersions().dunningRules` (code, name, overdueDays, action, note) | 표시: 독촉·휴회 룰과 경과 일수 임계값을 보여 주고, 편집은 「マスタで編集する」(`/biz/masters`)로 이동한다. |

## 검색·필터 조건

- 탭 「自動実行ログ」「電話督促」「未回収債権」「決済NG・返金」「督促ルール」 — URL 쿼리 `tab` (기본 `log`, `/biz/payment-errors`는 `tab=errors`)
- 결제 NG 표 정렬: 「会員」(memberName), 「NG理由」(reason), 「金額」(amount), 「再決済」(이번 달 재결제 횟수)
- 결제 NG 표 페이지네이션: 기본 20건(5/10/20/50)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 督促対象から除外 → 除外する / 督促対象に戻す | `useBizReceivablesStore.excludeFromDunning(memberNo, reason, operator)` (사유 필수, 감사 로그) / `undoDunningExclusion(memberNo, operator)` |
| 架電を記録 | `useBizReceivablesStore.recordReminder(memberNo, 'phone')` — 전화 독촉 횟수 +1 |
| 返金依頼 → 起票 | `useBizReceivablesStore.createRefundRequest(refundDraft)` — 의뢰 번호와 환불 예정일(refundDueOn)이 발급된다 |
| 回収方法の変更依頼 → 起票 | `useBizReceivablesStore.createMethodChangeRequest({memberNo, from, to, reason})` — 결과는 支払方法一覧 등 결제수단 표시에 반영된다 |
| V-one 変更依頼 CSV 출력 | `exportToCsv('vone-change-requests.csv')` 후 `useBizReceivablesStore.markVoneRequestsSent(requestIds)` |
| 申請を登録 / 決済停止 CSV 출력 | `useBizReceivablesStore.createPaymentStopRequest(draft, closedThrough, operator)` / `markPaymentStopsSent(ids)` |
| 連絡する / もう一度連絡する | 다음 단계에 맞는 템플릿으로 `ContactComposer`를 열어 `useContactLogStore.send(...)` (purpose `payment-error`)로 송신 기록 |
| 20日確認を記録 / 再決済を依頼した / 振込への切替を案内した | `useBizReceivablesStore.recordPaymentErrorAction(memberNo, 'confirm-on-20th'\|'retry'\|'switch-to-transfer')` |
| 強制休会 (사유 입력) | `useBizReceivablesStore.suspendMember(memberNo, operator, reason)` — 회원 상태를 91로 덮어쓰고 상태 로그에 기록 |
| 解除する | `useBizReceivablesStore.reactivateMember(memberNo, operator)` — 입금 소거가 끝난 경우에만 가능 |

## 목업 특이사항

- 미입금 회원 [`buildUnpaidMembers()`](../../data-catalog/11-datasets.md), 입금 [`buildIncomingPayments()`](../../data-catalog/11-datasets.md), 결제 NG [`buildPaymentErrors()`](../../data-catalog/11-datasets.md)는 목업 고정값이다. 결제 NG는 결제 결과 파일 취입([`useIntegrationJobStore.jobs`](../../data-catalog/10-stores.md#integrationjobstate))분과 합쳐지며, 실제로는 결제대행(페이젠트 등) 결과 연동 테이블이 필요하다.
- 독촉 '자동 실행'은 실제 배치가 아니라 화면 렌더링 시 `applyDunningRules`로 룰을 적용해 결과를 계산한 것이다. 실제 구현 시 독촉 배치와 실행 이력 테이블이 필요하다.
- 회원 상태(강제 휴회 91)는 원본을 바꾸지 않고 `memberStatusOverrides`에 덮어쓰며, 입금 소거되면 자동 해제된 것으로 표시한다.
- 독촉 룰 임계값(3일·7일·30일)은 화면 문구상 「仮の値」이다. 신용카드 재결제는 월 1회까지(`CREDIT_RETRY_LIMIT_PER_MONTH`).
- 채권·독촉·의뢰 기록은 zustand persist(`biz-receivables`), 연락 기록은 `biz-contact-log`로 브라우저에만 저장된다. 경리 연계는 CSV 출력(V-one 변경 의뢰, 결제 정지 신청)으로 대신한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 13개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | biz/PaymentStopRequestPanel |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `autoClearUndone`, `clearedPayments`, `differences`, `dunningExclusions`, `memberStatusLog`, `memberStatusOverrides`, `methodChangeRequests`, `paymentErrorActions` 외 3 | `createMethodChangeRequest`, `createPaymentStopRequest`, `createRefundRequest`, `excludeFromDunning`, `markPaymentStopsSent`, `markVoneRequestsSent`, `reactivateMember`, `recordPaymentErrorAction` 외 3 | biz/PaymentStopRequestPanel, usePaymentErrors, usePaymentMethodRegister 외 1 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions, usePaymentMethodRegister |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | `records` | `send` | biz/ContactComposer, 화면 본체 |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) | `jobs` | — | usePaymentErrors |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useMasterVersions |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions, usePaymentMethodRegister |

### 엔티티·타입 3개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`ImportedPaymentErrorCase`](../../data-catalog/05-billing.md#importedpaymenterrorcase)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | 직접 | `lib/customer-contact.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 7개

[`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose) · [`DunningActionKind`](../../code-catalog/05-billing.md#dunningactionkind) · [`PaymentChannel`](../../code-catalog/05-billing.md#paymentchannel) · [`PaymentErrorActionKind`](../../code-catalog/05-billing.md#paymenterroractionkind) · [`PaymentStopChannel`](../../code-catalog/05-billing.md#paymentstopchannel) · [`PaymentStopKind`](../../code-catalog/05-billing.md#paymentstopkind) · [`SalesCorrectionCause`](../../code-catalog/08-dashboard.md#salescorrectioncause)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 9개, 라벨·표시용 상수 9개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_ORDERS`¹, `CORP_CONTRACTS`¹, `MEMBER_STATUS`¹, `NANNY_APP_OWN_ORDERS`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `DUNNING_ACTION_LABEL`, `PAYMENT_CHANNEL_LABEL`, `PAYMENT_ERROR_STEP_LABEL`, `PAYMENT_STOP_CHANNEL_LABEL`, `PAYMENT_STOP_CSV_COLUMNS`, `PAYMENT_STOP_STATUS_LABEL`, `RECEIVABLE_REQUEST_STATUS_LABEL`, `SALES_CORRECTION_CAUSE_LABEL`, `VONE_CHANGE_REQUEST_COLUMNS`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>19개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-dunning.ts` | `DUNNING_ACTION_LABEL`, `DunningActionKind`, `applyDunningRules`, `phoneCollectionTargets`, `resolveMemberStatus`, `ruleSuspendedMemberNos` 외 1 | 화면 본체 |
| `lib/biz-period.ts` | `closedThroughWithLocks` | biz/PaymentStopRequestPanel |
| `lib/biz-receivables.ts` | `ACTIVE_MEMBER_STATUS`, `CREDIT_RETRY_LIMIT_PER_MONTH`, `PAYMENT_ERROR_STEP_LABEL`, `SUSPENDED_MEMBER_STATUS`, `countRetryablePaymentErrors`, `creditRetriesThisMonth` 외 5 | 화면 본체 |
| `lib/biz-reporting.ts` | `SALES_CORRECTION_CAUSE_LABEL`, `SalesCorrectionCause` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable, 화면 본체 |
| `lib/csv-export.ts` | `exportToCsv` | biz/PaymentStopRequestPanel, 화면 본체 |
| `lib/customer-contact.ts` | `CONTACT_TEMPLATES`, `ContactPurpose`, `ContactTemplate`, `renderContactTemplate`, `templateForPaymentStep` | biz/ContactComposer, 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/mock-clock.ts` | `mockNow` | biz/PaymentStopRequestPanel, useMasterVersions, 화면 본체 |
| `lib/mock-data-biz.ts` | `PAYMENT_CHANNEL_LABEL`, `PaymentChannel`, `buildIncomingPayments`, `buildPaymentErrors`, `buildUnpaidMembers`, `closedThroughMonth` | biz/PaymentStopRequestPanel, usePaymentErrors, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS` | usePaymentErrors |
| `lib/payment-method-effective.ts` | `paymentMethodRegister`, `switchedToTransfer` | usePaymentErrors, usePaymentMethodRegister |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |
| `lib/payment-result-import.ts` | `ImportedPaymentErrorCase`, `mergePaymentErrors`, `paymentErrorsFromImports` | usePaymentErrors |
| `lib/payment-stop-request.ts` | `PAYMENT_STOP_CHANNEL_LABEL`, `PAYMENT_STOP_CSV_COLUMNS`, `PAYMENT_STOP_STATUS_LABEL`, `PaymentStopChannel`, `PaymentStopKind`, `PaymentStopRequestInput` 외 2 | biz/PaymentStopRequestPanel |
| `lib/receivable-change-request.ts` | `PaymentMethodChangeRequestInput`, `RECEIVABLE_REQUEST_STATUS_LABEL`, `RefundRequestInput`, `VONE_CHANGE_REQUEST_COLUMNS`, `buildVoneChangeRequestRows` | 화면 본체 |

</details>

### 포함 파일

<details><summary>17개</summary>

- `pages/biz/Collections.tsx`
- `components/biz/ContactComposer.tsx`
- `components/biz/PaymentStopRequestPanel.tsx`
- `components/common/Toast.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/SortableTh.tsx`
- `components/common/Pagination.tsx`
- `hooks/useSortableTable.ts`
- `hooks/usePagination.ts`
- `hooks/useUrlSearchState.ts`
- `hooks/useMasterVersions.ts`
- `hooks/usePaymentMethodRegister.ts`
- `hooks/usePaymentErrors.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`

</details>
