# ホーム — BizHome

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz` |
| 화면 파일 | `pages/biz/Home.tsx` (`BizHome`) |
| 포함 파일 | 화면·컴포넌트 2개, 286줄 |

## 화면 개요

업무 관리 앱의 대시보드. 승인 대기·입금 소거·실적 확정·통제 예외·판단 대기 큐 건수를 KPI로 모아 보여 주고, 마감 설정에서 파생한 월간 캘린더(오늘 할 일·다음 마감)와 자동 처리 기록을 표시한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 회원 검색 「会員番号 / オーダー番号」 | [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md), [`MEMBER_ROSTER`](../../data-catalog/11-datasets.md), `resolveMemberNoFromInput` | 입력: 회원번호(8자리) 또는 오더번호를 받아 회원번호로 변환하고 URL 쿼리 `member`를 설정해 `BizLayout`의 회원 금전 드로어(`MemberMoneyDrawer`)를 연다. |
| KPI 카드 「承認待ち」「入金通知」「確定済みの実績」「イレギュラー対応」「エラー件数」 | `buildDashboardSummary()` 결과 (`pendingApprovals`, `decidableApprovals`, `importedPayments`, `autoClearRate`, `totalPayments`, `unclearedPayments`, `confirmedResults`, `totalResults`, `daysUntilClosing`, `lockedTargetMonth`, `controlExceptions`, `queue.total`) | 집계: 여러 스토어([`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate), [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate), [`useBizDataCheckStore`](../../data-catalog/10-stores.md#bizdatacheckstate), [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) 등)를 `getState()`로 읽어 건수·비율을 계산해 표시하고, 카드 클릭 시 각 화면(/biz/approvals, /biz/payments, /biz/closing, /biz/adjustments?tab=exceptions)으로 이동한다. 확정률은 confirmedResults/totalResults로 화면에서 계산. |
| 월간 캘린더 「月次カレンダー — 今日やること・次の締切」 | [`useClosingSettingsStore.settings`](../../data-catalog/10-stores.md#closingsettingsstate) + [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) → `applyApprovedClosingSettings`, `buildMonthlyCalendar({ today, settings })` (today[], upcoming[]: label/date/endDate/daysLeft/owner/derivedFrom/adjustedFrom/path) | 표시: 승인 완료된 마감 설정 변경을 반영한 설정값에서 마감일·기간 잠금일·발행일 등을 산출해 오늘 할 일과 다음 마감 6건(남은 일수)을 보여 준다. 토·일·공휴일은 다음 영업일로 보정된 사실을 표시한다. |
| 판단 대기 큐 「エラー一覧（今日の判断待ち）」 | `summary.queue.groups` (kind/label/count/tone/path), [`QUEUE_KIND_LABEL`](../../data-catalog/11-datasets.md) | 집계: 기간 예외·데이터 정합성 오류·미소거 입금·쿠폰 차이·지급 문제·문서 실패·판단 가능 승인·법인 계약 판단·전화 독촉·회원 신청·자치체 청구·통지 요청 건수를 종류별로 묶어 표시하고, 클릭하면 해당 화면으로 이동한다. |
| 자동 처리 기록 「自動で動いたこと」 (직근 24시간) | `summary.activities` ([`buildAutoActivities`](../../data-catalog/11-datasets.md): label/at/amount/failed) | 표시: 실적 확정·청구 명세 생성·입금 취입·자동 소거·영수증 발행·회원 상태 변경·결제수단 반영·분개 송신·다음 독촉 규칙 등의 자동 처리 결과를 나열한다. |
| 결제수단 등록부 갱신 (화면 비표시) | `usePaymentMethodRegister()` ([`useBizReceivablesStore.methodChangeRequests`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useRegisteredClientsStore.clients`](../../data-catalog/10-stores.md#registeredclientsstate), [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate), [`useMemberPaymentRegistrationStore.byMember`](../../data-catalog/10-stores.md#memberpaymentregistrationstate)) | 집계: 회원별 유효 결제수단 등록부를 계산하는 hook을 호출만 하고 반환값은 화면에서 쓰지 않는다(구독 목적, 추정). |

## 검색·필터 조건

- 회원 검색: 「会員番号 / オーダー番号」 입력 → URL 쿼리 `member`(회원번호)로 드로어 표시

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 検索 | `resolveMemberNoFromInput`로 회원번호를 구해 URL `member`를 설정. 데이터 변경 없음 |
| KPI 카드 클릭 | 해당 화면으로 이동. 「エラー件数」는 판단 대기 큐로 스크롤 |
| 큐 행 클릭 | `group.path`로 이동 |

## 목업 특이사항

- 모든 KPI는 `buildDashboardSummary()`가 렌더 시점에 각 스토어의 `getState()`와 목업 상수([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md), [`buildPaymentErrors`](../../data-catalog/11-datasets.md), [`buildUnpaidMembers`](../../data-catalog/11-datasets.md) 등)로 계산한다. 실제 구현 시 대시보드 집계 API(또는 집계 뷰)가 필요하다.
- 오늘 날짜는 `mockNow()` 고정값이다.
- 마감 캘린더는 [`useClosingSettingsStore.settings`](../../data-catalog/10-stores.md#closingsettingsstate)에 승인된 변경 신청을 덮어쓴 값(`applyApprovedClosingSettings`)을 쓴다. 실제로는 승인 시 설정 테이블이 갱신되는 구조가 바람직하다(추정).
- 「エラー件数」 카드는 이동 경로가 /biz지만 실제로는 같은 화면의 큐로 스크롤만 한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 6개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `methodChangeRequests` | — | usePaymentMethodRegister |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | usePaymentMethodRegister |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | 화면 본체 |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | usePaymentMethodRegister |

데이터 hook·lib 안에서만 쓰는 store: [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate), [`useBizDataCheckStore`](../../data-catalog/10-stores.md#bizdatacheckstate), [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate), [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate), [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate), [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate), [`useDocumentLogStore`](../../data-catalog/10-stores.md#documentlogstate), [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate), [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate), [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate), [`useNoticeStore`](../../data-catalog/10-stores.md#noticestate), [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate), [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate)

### 목업 레코드 데이터 4개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PS_TARIFF_REGISTRATIONS` | 1 | [`PsTariffRegistration`](../../data-catalog/06-master.md#pstariffregistration) | lib | `lib/tariff-control.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 8개, 라벨·표시용 상수 5개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `MEMBER_ROSTER`, `NANNY_BRANCHES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `CALENDAR_DERIVATION_LABEL`, `CLOSING_SETTING_LABEL`¹, `PAYMENT_CHANNEL_LABEL`¹, `QUEUE_KIND_LABEL`, `RECEIVABLE_REQUEST_STATUS_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>11개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-calendar.ts` | `CALENDAR_DERIVATION_LABEL`, `buildMonthlyCalendar`, `formatCalendarDate` | 화면 본체 |
| `lib/biz-dashboard.ts` | `buildDashboardSummary` | 화면 본체 |
| `lib/biz-queue.ts` | `QUEUE_KIND_LABEL` | 화면 본체 |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | 화면 본체 |
| `lib/member-money.ts` | `resolveMemberNoFromInput` | 화면 본체 |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-biz.ts` | `MEMBER_ROSTER` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_ORDERS` | 화면 본체 |
| `lib/payment-method-effective.ts` | `paymentMethodRegister` | usePaymentMethodRegister |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |

</details>

### 포함 파일

<details><summary>2개</summary>

- `pages/biz/Home.tsx`
- `hooks/usePaymentMethodRegister.ts`

</details>
