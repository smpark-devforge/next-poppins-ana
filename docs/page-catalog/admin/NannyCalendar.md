# ナニーカレンダー — AdminNannyCalendar

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/nannies/:employeeUid/calendar` |
| 화면 파일 | `pages/admin/NannyCalendar.tsx` (`AdminNannyCalendar`) |
| URL 파라미터 | `employeeUid` |
| URL 쿼리 키 | `date`, `odrno` |
| 포함 파일 | 화면·컴포넌트 1개, 290줄 |

## 화면 개요

시터 한 명(`employeeUid`)의 한 주 일정(배정된 오더와 본인이 등록한 근무 불가 시간)을 보여 주는 화면. 오더 상세에서 `odrno`를 넘겨 들어오면, 검토 중인 오더가 그 시터 일정에 들어갈 수 있는지(시간 겹침·앞뒤 간격)를 함께 보여 준다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 시터 헤더 「COORDINATION SYSTEM / ナニーカレンダー」 | `useNannySchedule(employeeUid)`의 `nanny`([`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny)). [`CooSysNanny.staffCode`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.nameSei`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.nameMei`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.rank`](../../data-catalog/03-order.md#coosysnanny)([`NANNY_RANK_LABEL`](../../data-catalog/11-datasets.md)로 「対応年齢」 표시), [`CooSysNanny.homeStation`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.homeLine`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.hourlyWage`](../../data-catalog/03-order.md#coosysnanny) | 표시: 직원코드·이름·랭크·대응 연령·자택 역(노선)·시급을 보여 준다. 시터가 없으면 「従業員UID … に該当するナニーが見つかりません」과 「ナニー管理へ」 버튼을 보여 준다. |
| 검토 중 오더 적합도 요약 (「検討中: …」) | URL 쿼리 `odrno`로 찾은 `contextOrder`([`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.endTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder))와 `nannyCalendarSchedule`이 계산한 `fit`(`conflict`, `isTight`, `prevDayLongShift`, `before`/`after`, `beforeGapMinutes`/`afterGapMinutes`), [`useNannyAvailabilityStore.entries`](../../data-catalog/10-stores.md#nannyavailabilitystate)에서 구한 본인 NG(`selfNgFor`) | 집계: 같은 시터의 다른 배정과 시간이 겹치면 「時間が重複」, 앞뒤 간격이 `TIGHT_GAP_MINUTES`분 미만이면 「前後がタイト」, 아니면 「空きあり」로 판정하고, 전날 장시간 근무면 「前日ロング勤務」, 본인 근무 불가 시간과 겹치면 「本人NG」를 붙인다. 직전·직후 일정의 시간·회원명·역과 빈 시간(분)을 보여 준다. |
| 주간 일정 「週間予定」 | `useOperationalOrders`의 `orders` 중 [`CooSysOrder.assignedNannyUid`](../../data-catalog/03-order.md#coosysorder)가 이 시터이고 `status`가 '40'·'99'가 아닌 오더(`toScheduleAssignments`), [`useNannyAvailabilityStore.entries`](../../data-catalog/10-stores.md#nannyavailabilitystate)를 `toScheduleNgs`로 바꾼 본인 NG | 표시: 7일 칸마다 본인 NG(「終日」 또는 시간대, 내용은 숨김), 배정 오더(시간·회원명·역), 검토 중 오더의 후보 슬롯, 하루 가동 시간(「稼働 Nh」)을 보여 준다. 가동 8시간 이상인 날은 「ロング」 배지를 단다. |

## 검색·필터 조건

- 표시 주: URL 쿼리 `date` (없으면 검토 중 오더 날짜, 그것도 없으면 오늘)
- 검토 중 오더: URL 쿼리 `odrno`
- 배정 오더는 취소·삭제 상태(`status` '40'·'99')를 뺀다

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ← 前週 / 翌週 | 데이터 변경 없음. URL `date`를 7일 앞뒤로 바꿔 다시 그린다 |
| ← オーダー {odrno} へ戻る | 데이터 변경 없음. 검토 중 오더 상세(`/admin/orders/<odrno>`)로 돌아간다(돌아올 경로를 state로 넘김) |
| 배정 오더 클릭 | 데이터 변경 없음. `/admin/orders/<odrno>`로 이동 |
| ナニー管理へ | 시터를 찾지 못했을 때 `/admin/nannies`로 이동 |

## 목업 특이사항

- `useNannySchedule`은 300ms 지연 뒤 `getNannyByUid` 또는 [`ADMIN_MANAGED_NANNY_BASE`](../../data-catalog/11-datasets.md)에서 시터를 찾는 목업 조회다. 반환하는 `orders`([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md))는 이 화면에서 쓰지 않고, 일정은 `useOperationalOrders` 전체를 받아 화면에서 거른다. 실제로는 시터·기간 조건의 일정 조회 API가 필요하다.
- 적합도 판정(겹침, `TIGHT_GAP_MINUTES` 미만 간격, 전날 장시간 근무, 하루 8시간 이상 「ロング」)은 `lib/nanny-schedule`의 화면 쪽 계산이다. 배정 가능 여부 판단 규칙이라 서버 쪽 규칙으로 옮길지 정해야 한다.
- 본인 NG([`useNannyAvailabilityStore.entries`](../../data-catalog/10-stores.md#nannyavailabilitystate))는 시간대만 보이고 메모 등 내용은 관리자에게 보여 주지 않는다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useNannyAvailabilityStore`](../../data-catalog/10-stores.md#nannyavailabilitystate) | `entries` | — | 화면 본체 |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate), [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate)

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useNannySchedule` | `hooks/data/useNannySchedule.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | 화면 본체 |

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | lib | `lib/mock-data-admin.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 11개, 라벨·표시용 상수 7개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `WEEKDAYS`¹

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `NANNY_RANK_LABEL`, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>3개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/mock-data-coosys.ts` | `NANNY_RANK_LABEL` | 화면 본체 |
| `lib/nanny-app-calendar.ts` | `selfNgFor` | 화면 본체 |
| `lib/nanny-schedule.ts` | `TIGHT_GAP_MINUTES`, `addDays`, `buildWeek`, `nannyCalendarSchedule`, `startOfWeek`, `toScheduleNgs` | 화면 본체 |

</details>

### 포함 파일

<details><summary>1개</summary>

- `pages/admin/NannyCalendar.tsx`

</details>
