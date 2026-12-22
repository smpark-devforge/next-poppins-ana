# 実績一覧 — AdminResults

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/results` |
| 화면 파일 | `pages/admin/Results.tsx` (`AdminResults`) |
| URL 쿼리 키 | `client`, `kpi`, `open` |
| 포함 파일 | 화면·컴포넌트 27개, 3,205줄 |

## 화면 개요

나니가 배정된 오더의 실적(실제 근무) 상태를 실적 대기·나니 보고·확인 완료로 나누어 검색하는 화면. 월차 경리·매출 분석용 실적 검색과, 본부 확인이 필요한 나니 보고(대응 내용·쿠폰 수령)로 가는 입구를 겸한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 확인 필요 목록 「対応・受領の確認が必要」 (`PendingOperationsReviews`) | `useOperationalOrders`([`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder)·`clientName`·`orderDate`·`assignedNannyName`), `useOrderOverlayStore.overlays[odrno].nannyResult`([`NannyResultEntry.operations`](../../data-catalog/02-nanny.md#nannyresultentry)·`couponReceipts`·`coupons`), `useOrderOverlayStore.overlays[odrno].operationsReviews` | 표시: 검색 조건과 관계없이, 나니가 제출한 실적 중 대응 내용 변경이나 쿠폰 수령이 있어 본부 확인이 끝나지 않은 오더(`isPendingOperationsReview`)를 10건까지 나열하고 사유(내용 변경·쿠폰 수령 n장 등)를 요약한다. 행을 누르면 오더 상세의 실적 탭으로 이동한다. |
| 관련 화면 링크 | 없음(링크만) | 이동: 「クーポンの確定前の一覧」(`/biz/coupons?tab=pipeline`)과 「実績督促（ナニーへの連絡）」(`/biz/closing?tab=reminders`)으로 이동한다. |
| KPI 「実績待ち」「ナニー報告」「確認済」 | [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.result`](../../data-catalog/03-order.md#coosysorder), `useOrderOverlayStore.overlays[odrno].nannyResult`, `useOrderOverlayStore.overlays[odrno].operationsReviews` | 집계: 검색 결과를 `resultListStatusOf`로 분류해 건수를 센다. 실시일이 지났는데 보고가 없으면 実績待ち, 나니 보고가 있고 본부 실적이 저장되지 않았으면 ナニー報告, 실적 완료 상태이거나 보고가 확인되었으면 確認済. 카드를 누르면 그 분류만 목록에 남긴다(`?kpi=`). |
| 검색 조건 패널 「検索条件」(간이/상세) | [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderCategory`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.cdnLastOperator`](../../data-catalog/03-order.md#coosysorder), `useCoosysClientsMerged`, `useCoosysNannies` | 필터: 회원명·나니명·오더 시작일·구분/요금 플랜·종별·상태·W포핀즈·イレギュラー로 좁힌다. 🔍 버튼은 회원 검색(`ClientSearchModal`)·나니 검색(`NannySearchModal`) 모달에서 고른 이름을 입력란에 넣는다. 「該当 n / 全 m 件」 표시. |
| 실적 목록 표 (열 「実施日」「時間」「オーダー番号」「会員」「ナニー」「種別」「実働」「状態」「操作」) | [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.endTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.mbrno`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.result.actualStart`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.result.actualEnd`](../../data-catalog/03-order.md#coosysorder), [`RESULT_LIST_STATUS_LABEL`](../../data-catalog/11-datasets.md) | 표시: 나니가 배정된 오더(`resultListOrders`)만 실시 일시·회원·나니·종별(`orderTypeLabel`)·실근무 시간(실적 시작~종료)·실적 상태(予定·実績待ち·ナニー報告·確認済·キャンセル)로 보여 준다. 정렬 가능, 30건 단위 페이지. 행 클릭 시 오더 상세로 이동. |
| 행 호버 카드 | [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder)·`startTime`·`endTime`·`assignedNannyName`·`status`·`nannyCount`·`cdnLastOperator` | 표시: 요금 플랜(`orderPlanLabel`)·나니·상태·최종 담당 CDN과 함께 기본 요금 개산(시간 수 × 4,500엔 × 나니 수)을 보여 준다. |
| Thanks 송신 모달 (`SendThanksModal`) | [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md)(`employeeUid`, `staffCode`), [`CooSysOrder.assignedNannyUid`](../../data-catalog/03-order.md#coosysorder), [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate), [`useSentThanksStore.send`](../../data-catalog/10-stores.md#sentthanksstate) | 입력: 배정 나니에게 해당 오더(번호·회원명·실시일)를 연결한 감사 메시지를 템플릿에서 골라 보내고 [`useSentThanksStore`](../../data-catalog/10-stores.md#sentthanksstate)에 기록한다. |

## 검색·필터 조건

- 「会員名」 `?client=` → [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder) 부분 일치 (지정 시 검색 패널을 연 상태로 표시)
- 「ナニー名」 → [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder) 부분 일치
- 「オーダー開始 From / To」 → [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder)
- 「区分・料金プラン」 → `matchesServiceCategoryFilter`
- 「Wポピンズのみ」 → `isDoublePoppins`, 「イレギュラーのみ」 → `isIrregular`
- 상세: 「最終担当 (CDN)」 → [`CooSysOrder.cdnLastOperator`](../../data-catalog/03-order.md#coosysorder), 「オーダー種別」 → [`CooSysOrder.orderCategory`](../../data-catalog/03-order.md#coosysorder), 「ステータス」 → [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder)
- 상세: 「オーダー終了 From/To」「顧客担当」「受付担当」「法人内コード」「法人名」「法人名 (カナ)」은 입력만 받고 필터링하지 않음
- KPI `?kpi=` (awaiting·reported·done) → 실적 상태
- 검색 패널 열림 `?open=`
- 정렬: 実施日·時間·オーダー番号·会員·ナニー·種別·状態

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 行 클릭 / オーダー番号 | `/admin/orders/:odrno`(오더 상세, 번호 링크는 실적 탭)로 이동 |
| 確認する (確認が必要 목록) | `/admin/orders/:odrno?tab=result`로 이동해 확인 처리 |
| 会員の画面 ↗ | 회원 앱의 방문 상세 화면(`/ai-agent/visits/...`)을 회원 보기 모드로 새 탭에서 연다(열람만) |
| Thanks を送る | `SendThanksModal`에서 보낸 메시지를 [`useSentThanksStore.send`](../../data-catalog/10-stores.md#sentthanksstate)로 저장 |
| 条件クリア | 모든 검색 조건과 KPI 필터 초기화 |
| CSV 一括出力 / 詳細 | 목업 스텁 또는 동작 없음, 데이터 변경 없음 |

## 목업 특이사항

- 오더 원본은 `useOperationalOrders`([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) + 나니 앱 자체 오더 [`NANNY_APP_OWN_ORDERS`](../../data-catalog/11-datasets.md) + 회원 앱 오더 [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate)에 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)를 덮어씀)이며, 실적 상태 분류·KPI 집계가 모두 프런트 계산이다. 실제로는 실적 테이블 기반 서버 검색이 필요하다.
- 호버 카드의 「基本料金（概算）」은 시급 4,500엔 하드코딩에 시(hour) 단위만으로 계산한 개산치다.
- 상세 검색의 오더 종료·고객 담당·접수 담당·법인 조건은 화면에 「試作では絞り込みません」로 명시된 미구현 항목이다.
- 자동 추출상 [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate)·[`useResultReturnStore`](../../data-catalog/10-stores.md)·[`useMediaStore`](../../data-catalog/10-stores.md#mediastate)가 잡히지만, 이는 같은 파일([`ResultOperationsReview.tsx`](../../data-catalog/03-order.md#resultoperationsreview))의 다른 컴포넌트가 쓰는 것으로 이 화면은 `PendingOperationsReviews`(목록)만 사용한다. 확인·반려·쿠폰 정산 처리는 오더 상세 실적 탭에서 한다(추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 7개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/SendThanksModal |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations`, `items` | `approve`, `revoke`, `settle` | admin/CouponSettlementPanel |
| [`useMediaStore`](../../data-catalog/10-stores.md#mediastate) | — | `markDeleted`, `register` | nanny/CareReportEditor |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | `reviewOperations` | admin/CouponSettlementPanel, admin/ResultOperationsReview, 화면 본체 |
| [`useResultReturnStore`](../../data-catalog/10-stores.md) | `request` | — | admin/ResultOperationsReview |
| [`useSentThanksStore`](../../data-catalog/10-stores.md#sentthanksstate) | — | `send` | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate), [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate), [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)

### 데이터 hook 3개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |
| `useCoosysNannies` | `hooks/data/useCoosysNannies.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/CouponSettlementPanel, admin/ResultOperationsReview, 화면 본체 |

### 엔티티·타입 14개

[`CareReport`](../../data-catalog/03-order.md#carereport) · [`ClientSearchTarget`](../../data-catalog/01-member.md#clientsearchtarget) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`CouponChildUsage`](../../data-catalog/03-order.md#couponchildusage) · [`CouponRow`](../../data-catalog/03-order.md#couponrow) · [`HoverCardPosition`](../../data-catalog/09-system.md#hovercardposition) · [`NannyPhotoLedgerContext`](../../data-catalog/02-nanny.md#nannyphotoledgercontext) · [`NannyResultEntry`](../../data-catalog/02-nanny.md#nannyresultentry) · [`NannySearchTarget`](../../data-catalog/02-nanny.md#nannysearchtarget) · [`OrderOverlay`](../../data-catalog/03-order.md#orderoverlay) · [`ResultOperationsReview`](../../data-catalog/03-order.md#resultoperationsreview) · [`ThanksMessage`](../../data-catalog/07-communication.md#thanksmessage) · [`ThanksRecipient`](../../data-catalog/07-communication.md#thanksrecipient) · [`ThanksSender`](../../data-catalog/07-communication.md#thankssender)

### 목업 레코드 데이터 7개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `COUPON_MASTER_ROWS` | 58 | [`CouponMasterRow`](../../data-catalog/06-master.md#couponmasterrow) | lib | `lib/master/coupon-master.generated.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `ORDER_TYPE_MASTER_ROWS` | 730 | [`OrderTypeMasterRow`](../../data-catalog/06-master.md#ordertypemasterrow) | lib | `lib/master/order-type-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `THANKS_TEMPLATES` | 9 | [`ThanksTemplate`](../../data-catalog/07-communication.md#thankstemplate) | 직접 | `types/thanks.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 29개, 라벨·표시용 상수 18개</summary>

**마스터·설정 상수**: `ADVANCE_KINDS`¹, `CARE_CONTENTS`¹, `CDN_TEAM`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`¹, `COUPON_GROUPS`¹, `COUPON_TYPES`¹, `DELAY_REASONS`¹, `DUAL_CARE_RATE`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `EXTENSION_RATE`¹, `IMPRESSIONS`¹, `LEGACY_CATEGORY_TO_ODRCL`¹, `LEGACY_COUPON_NAME_TO_ID`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `OPERATION_CATEGORIES`¹, `ORDER_OPTION_TYPES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `SELF_RATING_GRADES`¹, `SELF_RATING_POINTS`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹, `WEEKDAYS`¹

**라벨·표시용**: `CATEGORY_LABEL`¹, `CHILD_CARED_LABEL`¹, `COMPATIBILITY_LABEL`¹, `COUPON_MEDIUM_LABEL`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`¹, `PAY_KIND_LABEL`¹, `PREMIUM_ONLY_OPTIONS`¹, `RESULT_LIST_STATUS_LABEL`, `SENDER_TYPE_LABEL`¹, `SENDER_TYPE_TONE`¹, `SERVICE_CATEGORY_LABEL`¹, `TAXI_PAYER_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>29개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/care-report-media.ts` | `deleteReportPhoto`, `readReportPhoto`, `storeReportPhoto`, `transcribeReportPhoto` | nanny/CareReportEditor |
| `lib/care-report.ts` | `CareReport`, `hasCareReportContent` | nanny/CareReportEditor |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-order-history.ts` | `weekdayOf` | 화면 본체 |
| `lib/client-search.ts` | `ClientSearchTarget`, `searchClients` | admin/ClientSearchModal |
| `lib/coupon-medium.ts` | `COUPON_MEDIUM_LABEL`, `mediumOfCoupon` | admin/ResultOperationsReview |
| `lib/hover-card-position.ts` | `HoverCardPosition`, `hoverCardPosition` | useRowHoverPreview |
| `lib/master/coupon-master.ts` | `couponByName` | admin/CouponSettlementPanel |
| `lib/master/order-type-master.ts` | `orderTypeLabel` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath`, `memberViewPath` | common/DialogSurface, 화면 본체 |
| `lib/member-visit-view.ts` | `orderVisitId` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | admin/ResultOperationsReview, admin/SendThanksModal, nanny/CareReportEditor 외 1 |
| `lib/mock-data-coosys.ts` | `COOSYS_NANNIES`, `CooSysOrder`, `ORDER_STATUS_LABEL` | 화면 본체 |
| `lib/nanny-app-result.ts` | `NannyResultEntry`, `submittedNannyResult` | admin/ResultOperationsReview, 화면 본체 |
| `lib/nanny-photo-ledger.ts` | `NANNY_PHOTO_DELETE_REASON`, `NannyPhotoLedgerContext`, `careReportMediaInput`, `nannyActorOf` | nanny/CareReportEditor |
| `lib/nanny-search.ts` | `NannySearchTarget`, `searchNannies` | admin/NannySearchModal |
| `lib/order-approach.ts` | `formatLogTimestamp` | admin/ResultOperationsReview |
| `lib/order-child-rows.ts` | `childRowsOf` | admin/CouponSettlementPanel |
| `lib/order-items.ts` | `CouponChildUsage`, `CouponRow` | admin/CouponSettlementPanel |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/order-list-filter.ts` | `isDoublePoppins`, `isIrregular` | 화면 본체 |
| `lib/order-overlay.ts` | `OrderOverlay` | 화면 본체 |
| `lib/order-result.ts` | `durationMinutes` | 화면 본체 |
| `lib/result-list-status.ts` | `RESULT_LIST_STATUS_LABEL`, `ResultListKpi`, `formatWorkedMinutes`, `matchesResultListKpi`, `resultListOrders`, `resultListStatusOf` 외 1 | 화면 본체 |
| `lib/result-operations.ts` | `couponOrigin`, `currentOperationsReview`, `isPendingOperationsReview`, `needsCouponPhoto`, `operationsSource` | admin/CouponSettlementPanel, admin/ResultOperationsReview, 화면 본체 |
| `lib/service-category-filter.ts` | `SERVICE_CATEGORY_FILTER_ANY`, `matchesServiceCategoryFilter`, `normalizeServiceCategoryFilter`, `orderPlanLabel`, `serviceCategoryFilterOptions` | 화면 본체 |
| `lib/thanks-send.ts` | `ThanksRecipient`, `buildSentThanks`, `cdnThanksSender`, `thanksRecipientOf` | admin/SendThanksModal, 화면 본체 |
| `styles/auto-grow-textarea.css` | — | common/AutoGrowTextarea |
| `types/thanks.ts` | `THANKS_TEMPLATES`, `ThanksMessage`, `ThanksSender`, `formatSender` | admin/SendThanksModal |

</details>

### 포함 파일

<details><summary>27개</summary>

- `pages/admin/Results.tsx`
- `components/admin/ResultOperationsReview.tsx`
- `components/common/PortalIcon.tsx`
- `hooks/useUrlSearchState.ts`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/SortableTh.tsx`
- `components/common/OrderNoLink.tsx`
- `hooks/useSortableTable.ts`
- `components/common/Pagination.tsx`
- `hooks/usePagination.ts`
- `hooks/table-density.ts`
- `hooks/useRowHoverPreview.ts`
- `components/admin/ClientSearchModal.tsx`
- `components/admin/NannySearchModal.tsx`
- `components/admin/SendThanksModal.tsx`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `components/common/openable-row.ts`
- `components/admin/CouponSettlementPanel.tsx`
- `components/nanny/CareReportEditor.tsx`
- `components/common/Icons.tsx`
- `hooks/url-search-state.ts`
- `components/common/Modal.tsx`
- `components/common/Toast.tsx`
- `components/common/data-table-styles.ts`
- `components/common/AutoGrowTextarea.tsx`
- `components/common/DialogSurface.tsx`

</details>
