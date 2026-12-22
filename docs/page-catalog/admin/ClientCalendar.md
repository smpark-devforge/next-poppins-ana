# 会員カレンダー — AdminClientCalendar

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/clients/:mbrno/calendar` |
| 화면 파일 | `pages/admin/ClientCalendar.tsx` (`AdminClientCalendar`) |
| URL 파라미터 | `mbrno` |
| URL 쿼리 키 | `date` |
| 포함 파일 | 화면·컴포넌트 4개, 866줄 |

## 화면 개요

회원 한 명(`mbrno`)의 오더(예약)를 월 달력·목록으로 보여 주는 화면. 운영 담당자가 회원의 예약 현황을 확인하고 오더 상세나 신규 오더 작성으로 이동한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 회원 헤더 「COORDINATION SYSTEM / 会員カレンダー」 | `useCoosysClientsMerged`가 돌려주는 [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) 목록에서 URL의 `mbrno`로 찾은 회원. [`CooSysClient.nameSei`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.nameMei`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.mbrno`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.station`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.phone`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.children`](../../data-catalog/03-order.md#coosysclient)(이름·인원수) | 표시: 회원 이름·회원번호·가까운 역·전화번호·자녀 수와 이름을 한 줄로 보여 준다. 해당 회원이 없으면 「会員番号 … に該当する会員が見つかりません」 빈 화면과 「顧客管理へ」 버튼을 보여 준다. |
| 스태프 주의사항 「スタッフ注意事項」 | [`CooSysClient.notes`](../../data-catalog/03-order.md#coosysclient) | 표시: 값이 있을 때만 경고 띠로 보여 준다. |
| 달력 툴바 (「前月」「翌月」「今日」「月表示」「一覧表示」) | URL 쿼리 `date`, `sessionStorage`의 `client-calendar-<mbrno>` (표시 월 기억) | 이동: 월을 바꾸면 URL `?date=`를 갱신하고, 월 달력과 목록 보기를 전환한다. |
| 월 달력 / 일 목록 (「〇〇の予約」) | `useOperationalOrders`의 `orders`([`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)) 중 [`CooSysOrder.mbrno`](../../data-catalog/03-order.md#coosysorder)가 이 회원인 것. [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.endTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder)([`ORDER_STATUS_LABEL`](../../data-catalog/11-datasets.md)로 표시) | 표시: 날짜 칸마다 예약을 시각·상태와 함께 2건까지 보이고 나머지는 「ほか N件」로 접는다. 날짜를 누르면 그날 예약 목록을 보여 준다. |
| 예약 개요 카드 | [`CooSysOrder.childrenInfo`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder) | 표시: 이 화면에서는 예약을 누르면 오더 상세로 이동하므로, 개요 카드는 `onOpenOrder`가 없을 때(다른 화면에서 쓸 때)만 쓰인다. |

## 검색·필터 조건

- 「キャンセルも表示」 체크박스: 끄면 취소된 오더(`isCancelledOrder`)를 숨긴다 (기본 꺼짐)
- 「お子様で絞り込み」 선택: 오더의 자녀 행(`usrno` 또는 이름)으로 거른다
- 표시 월: URL 쿼리 `date`

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ← オーダー一覧へ | 데이터 변경 없음. `/admin/orders`로 이동 |
| オーダー作成 | 데이터 변경 없음. `/admin/orders/new?mbrno=<회원번호>`로 이동해 이 회원으로 새 오더를 만든다 |
| 예약 항목 클릭 | 데이터 변경 없음. `/admin/orders/<odrno>` 오더 상세로 이동 |
| 顧客管理へ | 회원을 찾지 못했을 때 `/admin/clients`로 이동 |

## 목업 특이사항

- 회원 목록은 `useCoosysClientsMerged`가 목업 회원 데이터에 [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)(신규 등록), [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate)(수정분), 회원 상태 전환 등을 덮어써서 만든다. 실제 구현에서는 회원 단건 조회 API 하나로 바뀌어야 한다.
- 오더는 `useOperationalOrders`가 목업 오더, [`NANNY_APP_OWN_ORDERS`](../../data-catalog/11-datasets.md), [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate)(회원 앱에서 만든 오더)를 합치고 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)를 적용한 것을 전부 받은 뒤 화면에서 `mbrno`로 거른다. 실제로는 회원·기간 조건으로 서버에서 조회해야 한다.
- 마지막으로 본 월을 `sessionStorage`에 저장해 다시 열면 그 월부터 보여 준다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/ClientOrderCalendar |

### 엔티티·타입 1개

[`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)

### 목업 레코드 데이터 2개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 12개, 라벨·표시용 상수 8개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `EMPTY_CRITERIA`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `CHILD_CARED_LABEL`¹, `COMPATIBILITY_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>5개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/client-calendar.ts` | `buildMonthGrid`, `resolveCalendarAnchor`, `shiftMonth` | admin/ClientOrderCalendar |
| `lib/consultation-search.ts` | `isCancelledOrder`, `orderOnDate` | admin/ClientOrderCalendar |
| `lib/mock-clock.ts` | `mockNow` | admin/ClientOrderCalendar |
| `lib/mock-data-coosys.ts` | `CooSysOrder`, `ORDER_STATUS_LABEL` | admin/ClientOrderCalendar |
| `lib/order-child-rows.ts` | `childRowsOf` | admin/ClientOrderCalendar |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/admin/ClientCalendar.tsx`
- `components/common/PortalIcon.tsx`
- `components/admin/ClientOrderCalendar.tsx`
- `components/common/Icons.tsx`

</details>
