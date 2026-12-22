# 定例オーダー — AdminRegularOrders

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/regular-orders` |
| 화면 파일 | `pages/admin/RegularOrders.tsx` (`AdminRegularOrders`) |
| 포함 파일 | 화면·컴포넌트 11개, 1,195줄 |

## 화면 개요

월정액 회원의 정기(定例) 오더 계약을 목록·요일×시간 히트맵으로 한눈에 보고, 화면에서 정기 패턴을 새로 등록해 대상 월의 오더를 생성하는 화면. 본 운영에서는 매월 자동 생성을 전제로 하지만 목업에서는 수동 생성만 한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 오더 접수에서 이어받기 배너 「オーダー新規入力から引き継ぎ」 | `loadRegularOrderHandoff`(sessionStorage의 인계 정보: `mbrno`, `clientName`, `orderDate`, `startTime`, `endTime`, `careContents`) | 이동: 오더 신규 입력 화면에서 정기로 넘긴 내용을 배너로 보여 주고, 「この内容でフォームへ」로 신규 등록 폼의 초기값(회원·시간·요일)으로 넣는다. 「破棄」하면 인계 정보를 지운다. |
| 신규 등록 폼 「定例オーダーの新規登録」 | `useCoosysClientsMerged`(회원 [`CooSysClient.mbrno`](../../data-catalog/03-order.md#coosysclient)·`nameSei`·`nameMei`), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md)(`staffCode`, 이름), [`REGULAR_FALLBACK_LABEL`](../../data-catalog/11-datasets.md), [`RegularOrderPattern`](../../data-catalog/03-order.md#regularorderpattern), [`useRegularOrderPatternStore.addPattern`](../../data-catalog/10-stores.md#regularorderpatternstate) | 입력: 회원·요일(매주)·시간·사전 지정 나니·「行けない場合の後続アクション（仮）」를 입력해 정기 패턴을 만든다. `validatePattern`으로 검증하고, 「生成プレビュー」에 2개월 뒤 한 달분 생성 예정 일자 수를 계산해 보여 준다. 나니를 비우면 「枠だけ登録」(타진 없음). |
| 등록된 패턴 표 「登録済みパターン」 | [`useRegularOrderPatternStore.patterns`](../../data-catalog/10-stores.md#regularorderpatternstate), [`RegularOrderPattern.id`](../../data-catalog/03-order.md#regularorderpattern)·`clientName`·`mbrno`·`weekday`·`startTime`·`endTime`·`nannyName`·`fallbackAction`, [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate)·`tracks`(`memberRequestLedger` → `suspensionRequestOf`) | 표시: 이 화면에서 등록한 패턴을 나열하고, 고객이 정지를 신청한 패턴에는 「お客様から停止の申請 ◯から」 배지를 붙인다. 「削除」로 패턴을 지운다. |
| 패널 「定例の設定・オーダー登録」 (`RegularOrderGeneration`) | [`RegularOrderPattern`](../../data-catalog/03-order.md#regularorderpattern), 회원의 자녀(`children.usrno`)·계약(`contracts.memberTypeCode`, `remainingHours`), `useOperationalOrders`, [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`useRegularOrderPatternStore.updatePattern`](../../data-catalog/10-stores.md#regularorderpatternstate), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md) | 변경: 대상 자녀·계약 서비스·돌봄 내용·이용 기간·매회 요청을 설정하고, 대상 월의 해당 요일 날짜 중 이미 등록된 날짜를 제외해 [`buildCdnOrders`](../../data-catalog/11-datasets.md)로 오더를 만들어 [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate)에 추가한다. 서비스 규칙(시간대·인원·이용 상한·필요 서류 만료)을 검사해 오류·경고를 표시한다. |
| KPI 「稼働中」「期限接近 (60日以内)」「一時停止」「月次生成数（稼働中・期限接近）」 | [`RegularOrder.status`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.monthlyVisits`](../../data-catalog/03-order.md#regularorder) (`useRegularOrders` → [`REGULAR_ORDERS`](../../data-catalog/11-datasets.md)) | 집계: 상태별 계약 건수와, 稼働中·期限接近 계약의 월간 방문 횟수 합계를 보여 준다. |
| 검색·필터 행 | [`RegularOrder.clientName`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.nannyName`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.id`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.mbrno`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.status`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.weekdays`](../../data-catalog/03-order.md#regularorder) | 필터: 키워드·상태·요일로 목록과 히트맵을 함께 좁힌다. |
| 히트맵 「曜日・時間別の配置」 | [`RegularOrder.weekdays`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.startTime`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.endTime`](../../data-catalog/03-order.md#regularorder) | 집계: 6시~22시 각 시간대에 걸친 정기 계약 수를 요일별로 세어 색 농도로 표시한다. |
| 정기 오더 목록 표 (열 「REG-ID」「会員」「担当ナニー」「曜日」「時間」「契約サービス」「送迎」「月次件数」「契約期間」「状態」「操作」) | [`RegularOrder.id`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.clientName`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.mbrno`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.nannyName`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.nannyCode`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.weekdays`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.startTime`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.endTime`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.pickupType`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.monthlyVisits`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.contractStart`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.contractEnd`](../../data-catalog/03-order.md#regularorder), [`RegularOrder.status`](../../data-catalog/03-order.md#regularorder) | 표시: 정기 계약마다 회원·담당 나니·요일·시간·계약 서비스(`regularServiceLabel`)·송영·월간 건수·계약 기간·상태를 보여 준다. 계약 종료가 60일 이내이면 종료일을 강조한다. 행에 마우스를 올리면 요약 카드를 띄운다. |

## 검색·필터 조건

- 「検索 (会員 / ナニー / REG-ID)」 → [`RegularOrder.clientName`](../../data-catalog/03-order.md#regularorder)·`nannyName`·`id`·`mbrno` 부분 일치 (URL 미반영)
- 「状態」 → [`RegularOrder.status`](../../data-catalog/03-order.md#regularorder) (稼働中·期限接近·一時停止·終了)
- 「曜日」 → [`RegularOrder.weekdays`](../../data-catalog/03-order.md#regularorder)에 포함

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ 定例オーダー新規登録 | 신규 등록 폼을 연다(인계 정보가 있으면 초기값으로 넣음) |
| この内容で登録する | [`useRegularOrderPatternStore.addPattern`](../../data-catalog/10-stores.md#regularorderpatternstate)으로 `RP-nnn` ID의 정기 패턴을 추가(작성일·작성자 포함) |
| 削除 (登録済みパターン) | [`useRegularOrderPatternStore.removePattern`](../../data-catalog/10-stores.md#regularorderpatternstate)으로 패턴 삭제 |
| 設定を保存 (設定・オーダー登録) | 생성 설정을 sessionStorage 레시피에 저장하고 [`useRegularOrderPatternStore.updatePattern`](../../data-catalog/10-stores.md#regularorderpatternstate)으로 생성 휴지 여부를 반영 |
| 対象日のオーダーを登録 | 확인 체크 후, 선택한 날짜의 오더를 [`buildCdnOrders`](../../data-catalog/11-datasets.md)로 만들어 [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate)에 추가(`isRegular: true`, CDN 코멘트에 정기 표시). 생성된 오더 상세로 가는 링크 표시 |
| この内容でフォームへ / 破棄 (引き継ぎ) | 인계 정보를 폼 초기값으로 사용 / `clearRegularOrderHandoff`로 sessionStorage에서 삭제 |
| 案件 | `/admin/orders?mbrno=<회원>&regularOnly=1&tab=all&branch=all&from=any&to=any`(해당 회원의 정기 오더만 보이는 오더 목록)으로 이동 |
| 編集 / CSV 一括出力 | 목업 스텁(`useMockStubAction`), 데이터 변경 없음 |

## 목업 특이사항

- 정기 계약 목록 [`RegularOrder`](../../data-catalog/03-order.md#regularorder)는 `useRegularOrders`가 [`REGULAR_ORDERS`](../../data-catalog/11-datasets.md) 목업(18건 생성)을 300ms 지연 후 반환한다. 화면에서 등록한 [`RegularOrderPattern`](../../data-catalog/03-order.md#regularorderpattern)은 이 목록에 합쳐지지 않고 별도 표로만 표시된다. 실제 구현에서는 하나의 정기 계약 테이블로 통합해야 한다(추정).
- 「期限接近」 강조 기준 `EXPIRING_SOON_THRESHOLD`는 실제 현재 시각(`Date.now()`)+60일로 계산하고, 생성 프리뷰·오더 생성은 목업 시계 `mockNow`를 쓴다.
- 본 운영에서는 매월 자동으로 오더를 만들고 타진을 보내는 배치가 필요하지만, 목업은 수동 생성만 하며 Kintone 기록·자동 타진을 하지 않는다고 화면에 명시되어 있다.
- 오더 번호는 기존 `061nnnnn` 형식 번호의 최대값+1로 프런트에서 채번한다. 실제로는 서버 채번이 필요하다.
- 「行けない場合の後続アクション」 선택지는 「仮の仕様」(미확정)으로 표시되어 있다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 6개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | — | 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | `setState` | admin/RegularOrderGeneration |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | admin/RegularOrderGeneration |
| [`useRegularOrderPatternStore`](../../data-catalog/10-stores.md#regularorderpatternstate) | `lastNumber`, `patterns` | `addPattern`, `removePattern`, `updatePattern` | admin/RegularOrderGeneration, 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate), [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)

### 데이터 hook 3개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/RegularOrderGeneration |
| `useRegularOrders` | `hooks/data/useRegularOrders.ts` | 화면 본체 |

### 엔티티·타입 3개

[`HoverCardPosition`](../../data-catalog/09-system.md#hovercardposition) · [`RegularOrder`](../../data-catalog/03-order.md#regularorder) · [`RegularOrderPattern`](../../data-catalog/03-order.md#regularorderpattern)

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `KYOTAKU_WARD_RULES` | 6 | [`KyotakuWardRule`](../../data-catalog/06-master.md#kyotakuwardrule) | lib | `lib/service-rules.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 코드값 3개

[`RegularFallbackAction`](../../code-catalog/03-order.md#regularfallbackaction) · [`RegularOrderStatus`](../../code-catalog/03-order.md#regularorderstatus) · [`Weekday`](../../code-catalog/05-billing.md#weekday)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 24개, 라벨·표시용 상수 21개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`¹, `DUAL_CARE_RATE`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `EXECUTABLE_CHANGE_TYPES`¹, `EXTENSION_RATE`¹, `MEMBER_APP_REQUEST_KINDS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `RECEIVED_METHODS`¹, `REGULAR_ORDERS`¹, `REQUIRED_TAB_STATUSES`¹, `SERVICE_RULES_BY_CODE`¹, `STAFF_REQUEST_CHANGE_TYPES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹, `TRAVEL_FEE_BILLINGS`¹, `TRAVEL_FEE_FLAT_EXCEPTIONS`¹, `WEEKDAYS`

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `MEMBER_FACING_STATUS_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`¹, `MEMBER_REQUEST_TYPE_LABEL`¹, `NANNY_NOTICE_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `PAY_KIND_LABEL`¹, `REGULAR_FALLBACK_LABEL`, `REQUEST_CHANNEL_LABEL`¹, `REQUEST_STATUS_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹, `SERVICE_TIER_LABEL`¹, `TAXI_PAYER_LABEL`¹, `TRAVEL_FEE_BILLING_LABEL`¹, `TRAVEL_FEE_BILLING_TITLE`¹, `TRAVEL_FEE_FLAT_EXCEPTION_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>16개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cdn-order-bridge.ts` | `buildCdnOrders`, `nomineesFromStaffCodes` | admin/RegularOrderGeneration |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/contract-approval.ts` | `PENDING_APPROVAL_LABEL`, `pendingForAnyChildCodes`, `usableContracts` | admin/RegularOrderGeneration |
| `lib/hover-card-position.ts` | `HoverCardPosition`, `hoverCardPosition` | useRowHoverPreview |
| `lib/member-regular-orders.ts` | `shortDateOf`, `suspensionRequestOf` | 화면 본체 |
| `lib/member-request.ts` | `memberRequestLedger` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | admin/RegularOrderGeneration, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_NANNIES` | admin/RegularOrderGeneration, 화면 본체 |
| `lib/mock-data-regular-orders.ts` | `RegularOrder`, `RegularOrderStatus`, `WEEKDAYS`, `Weekday`, `regularServiceLabel` | admin/RegularOrderGeneration, 화면 본체 |
| `lib/order-overlay.ts` | `applyOverlay` | admin/RegularOrderGeneration |
| `lib/order-result.ts` | `durationMinutes` | admin/RegularOrderGeneration |
| `lib/regular-order-handoff.ts` | `clearRegularOrderHandoff`, `loadRegularOrderHandoff` | 화면 본체 |
| `lib/regular-order-pattern.ts` | `REGULAR_FALLBACK_LABEL`, `RegularFallbackAction`, `RegularOrderPattern`, `occurrencesInMonth`, `regularGenerationMonth`, `regularGenerationOccurrences` 외 4 | admin/RegularOrderGeneration, 화면 본체 |
| `lib/service-rules.ts` | `careContentAloneViolation`, `childrenLimitViolation`, `dailyCapViolation`, `documentExpiryAlertsOf`, `serviceHoursViolation`, `serviceRulesOf` 외 2 | admin/RegularOrderGeneration |
| `lib/travel-fee.ts` | `DEFAULT_TRAVEL_FEE_BILLING` | admin/RegularOrderGeneration |

</details>

### 포함 파일

<details><summary>11개</summary>

- `pages/admin/RegularOrders.tsx`
- `components/admin/RegularOrderGeneration.tsx`
- `hooks/table-density.ts`
- `components/dashboard/LiveIndicator.tsx`
- `hooks/useRowHoverPreview.ts`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `components/common/SidePanel.tsx`
- `components/common/Toast.tsx`
- `components/common/data-table-styles.ts`
- `components/common/DialogSurface.tsx`

</details>
