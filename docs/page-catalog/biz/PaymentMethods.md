# 支払方法一覧 — BizPaymentMethods

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/payment-methods` |
| 화면 파일 | `pages/biz/PaymentMethods.tsx` (`BizPaymentMethods`) |
| 포함 파일 | 화면·컴포넌트 6개, 367줄 |

## 화면 개요

회원별 결제수단(계좌이체·신용카드·계좌송금)의 등록 상태를 한눈에 보고, 신용카드 회원을 계좌이체(口座振替)로 전환하도록 유도한 진행 상태를 기록하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 결제수단 구성 KPI 「決済手段の構成（KPI）」 | [`PAYMENT_MIX_BASELINE`](../../data-catalog/11-datasets.md) (directDebitPercent, creditPercent, otherPercent), `DIRECT_DEBIT_FEE_NOTE` | 표시: 계좌이체·신용카드·기타(송금 등) 비율과 수수료 메모를 「仮値」 배지와 함께 보여 준다. 값은 상수이며 목록에서 집계하지 않는다. |
| 목록 표 「会員」「支払方法」「状態」「反映」「備考」 | `usePaymentMethodRegister()` → [`EffectivePaymentMethodEntry`](../../data-catalog/05-billing.md#effectivepaymentmethodentry) (memberNo, memberName, kind, state, reflectedAt, note). 원천: [`buildPaymentMethods()`](../../data-catalog/11-datasets.md)의 [`PaymentMethodEntry`](../../data-catalog/05-billing.md#paymentmethodentry), [`useBizReceivablesStore.methodChangeRequests`](../../data-catalog/10-stores.md#bizreceivablesstate) ([`PaymentMethodChangeRequest`](../../data-catalog/05-billing.md#paymentmethodchangerequest)), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) + [`useRegisteredClientsStore.clients`](../../data-catalog/10-stores.md#registeredclientsstate) + [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate), [`useMemberPaymentRegistrationStore.byMember`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) ([`MemberDebitApplication`](../../data-catalog/01-member.md#memberdebitapplication)) | 표시: 기본 결제수단 목록에 회원별 최신 결제수단 변경 요청을 덮어쓰고(切替手続き中/有効), 계약이 있는데 등록 정보가 없는 회원은 「登録情報なし」로 추가하며, 회원 앱에서 계좌이체를 신청한 회원은 「登録手続き中」으로 바꿔 보여 준다. |
| 전환 유도 열 「切替誘導（口座振替へ）」 | [`useBizPaymentSwitchStore.statuses`](../../data-catalog/10-stores.md#bizpaymentswitchstate) (memberNo → [`SwitchStatus`](../../code-catalog/05-billing.md#switchstatus): 未案内/案内済/登録待ち/完了), `isSwitchGuideTarget`, `isSwitchCue` | 변경: 신용카드이면서 「未登録」이 아닌 회원에게만 안내 상태 선택 상자를 보여 주고, 카드가 「エラー」「有効期限切れ」이면 「切替の契機」 배지를 붙인다. |
| 안내 「口座振替の登録の流れ」 | 없음(고정 문구) | 표시: 마이페이지 → 야마토 시스템 → 금융기관 사이트에서 계좌를 등록하고 결과가 다음 날 자동 반영된다는 업무 흐름을 설명한다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 切替誘導 상태 선택 (未案内/案内済/登録待ち/完了) | `useBizPaymentSwitchStore.setStatus(memberNo, status)` — 회원별 계좌이체 전환 안내 진행 상태를 저장 |

## 목업 특이사항

- KPI 비율 [`PAYMENT_MIX_BASELINE`](../../data-catalog/11-datasets.md)(65/23/12%)은 「仮値」 하드코딩이며 목록 데이터와 연동되지 않는다. 실제로는 결제 실적(결제대행 데이터)에서 집계해야 한다.
- 기본 결제수단 6건은 [`buildPaymentMethods()`](../../data-catalog/11-datasets.md)의 목업 고정값이다. 실제 구현 시 회원별 결제수단 등록 테이블(카드/계좌 등록 결과 연동 포함)이 필요하다.
- 표시 행은 기본값 + 결제수단 변경 요청 + 회원 앱 계좌이체 신청을 화면 안에서 합성한 결과다(`paymentMethodRegister`, `withMemberDebitApplications`). 같은 회원의 요청은 id 순으로 가장 마지막 것만 반영한다.
- 전환 안내 상태는 zustand persist(`biz-payment-switch`)로 브라우저에만 저장된다. 실제로는 회원별 안내 이력 테이블이 필요하다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 5개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizPaymentSwitchStore`](../../data-catalog/10-stores.md#bizpaymentswitchstate) | `statuses` | `setStatus` | 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `methodChangeRequests` | — | usePaymentMethodRegister |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | usePaymentMethodRegister |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | usePaymentMethodRegister |

### 코드값 1개

[`SwitchStatus`](../../code-catalog/05-billing.md#switchstatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 2개, 라벨·표시용 상수 3개</summary>

**마스터·설정 상수**: `COOSYS_CLIENTS`¹, `PAYMENT_MIX_BASELINE`

**라벨·표시용**: `PAYMENT_CHANNEL_LABEL`¹, `RECEIVABLE_REQUEST_STATUS_LABEL`¹, `SWITCH_STATUS_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>6개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/mock-data-biz.ts` | `PAYMENT_METHOD_LABEL` | 화면 본체 |
| `lib/payment-method-effective.ts` | `paymentMethodRegister` | usePaymentMethodRegister |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |
| `lib/payment-mix.ts` | `DIRECT_DEBIT_FEE_NOTE`, `PAYMENT_MIX_BASELINE`, `SWITCH_STATUS_LABEL`, `SwitchStatus`, `isSwitchCue`, `isSwitchGuideTarget` | 화면 본체 |

</details>

### 포함 파일

<details><summary>6개</summary>

- `pages/biz/PaymentMethods.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `hooks/usePaymentMethodRegister.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
