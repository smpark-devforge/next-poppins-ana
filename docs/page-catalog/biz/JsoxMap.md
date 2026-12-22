# J-SOX 対応マップ — BizJsoxMap

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/jsox-map` |
| 화면 파일 | `pages/biz/JsoxMap.tsx` (`BizJsoxMap`) |
| 포함 파일 | 화면·컴포넌트 4개, 304줄 |

## 화면 개요

J-SOX 통제 목표별로 대응 화면과 통제 종류(예방적·발견적·증적)를 한 장으로 정리하고, 시스템 범위 밖·확인 필요 영역과 외부 시스템 연계 방침을 보여 주는 참조 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「統制例外（三面対照）」「承認待ち」「統制の数」 | `detectControlExceptions({ orders: COOSYS_ORDERS, clients: COOSYS_CLIENTS, offOrderRewardLines: buildLegacyOffOrderRewardLines(), clearedPayments, tariffRegistrations: PS_TARIFF_REGISTRATIONS, approvals })`, [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) (status), [`JSOX_MAP`](../../data-catalog/11-datasets.md) | 집계: 3면 대조(오더·청구·지급) 통제 예외 건수, status가 pending인 승인 신청 건수, 통제 정의 수를 표시한다. |
| 통제 목표 표 「統制目標と対応画面」 | [`JSOX_MAP`](../../data-catalog/11-datasets.md) (objective, meaning, kind, screen.label/path, basis), [`JSOX_KIND_LABEL`](../../data-catalog/11-datasets.md) | 표시: 통제 목표·의미·종류·대응 화면(링크)·담당 기능을 한 행씩 보여 주고, 대응 화면 링크로 이동한다. |
| 범위 밖 영역 표 「ポピンズシステムの対象外・要確認の範囲」 | [`EXTERNAL_SCOPE`](../../data-catalog/11-datasets.md) (area, handling, status, note) | 표시: 시스템 밖(외부 관리)·확인 필요 영역의 현행 취급과 상태를 보여 준다. |
| 외부 연계 방침 「外部システム連携の方針（Q-51 の回答で確定）」 | [`INTEGRATION_POLICIES`](../../data-catalog/11-datasets.md) (title, policy, source) | 표시: 외부 시스템 연계 방침과 근거를 목록으로 보여 준다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 대응 화면 링크 | `JSOX_MAP[].screen.path`로 이동. 데이터 변경 없음 |

## 목업 특이사항

- [`JSOX_MAP`](../../data-catalog/11-datasets.md)·[`EXTERNAL_SCOPE`](../../data-catalog/11-datasets.md)·[`INTEGRATION_POLICIES`](../../data-catalog/11-datasets.md)는 `lib/jsox-map.ts`의 하드코딩 상수이다. 실제 구현에서도 정적 문서/설정으로 둘지, 관리 가능한 마스터로 둘지 결정이 필요하다.
- 통제 예외 건수는 목업 데이터([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md), [`PS_TARIFF_REGISTRATIONS`](../../data-catalog/11-datasets.md))와 소거 상태로 화면에서 매번 계산한다. 실제로는 통제 예외 탐지 배치/API 결과를 읽어야 한다(추정).
- 기준일은 `mockNow()`이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 2개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments` | — | 화면 본체 |

### 목업 레코드 데이터 6개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `EXTERNAL_SCOPE` | 5 | [`ExternalScopeRow`](../../data-catalog/05-billing.md#externalscoperow) | 직접 | `lib/jsox-map.ts` |
| `INTEGRATION_POLICIES` | 2 | [`IntegrationPolicyRow`](../../data-catalog/05-billing.md#integrationpolicyrow) | 직접 | `lib/jsox-map.ts` |
| `JSOX_MAP` | 9 | [`JsoxMapRow`](../../data-catalog/05-billing.md#jsoxmaprow) | 직접 | `lib/jsox-map.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PS_TARIFF_REGISTRATIONS` | 1 | [`PsTariffRegistration`](../../data-catalog/06-master.md#pstariffregistration) | 직접 | `lib/tariff-control.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 8개, 라벨·표시용 상수 1개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `MEMBER_ROSTER`¹, `NANNY_BRANCHES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `JSOX_KIND_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>7개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-controls.ts` | `detectControlExceptions` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/jsox-map.ts` | `EXTERNAL_SCOPE`, `INTEGRATION_POLICIES`, `JSOX_KIND_LABEL`, `JSOX_MAP` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | 화면 본체 |
| `lib/mock-data-rewards.ts` | `buildLegacyOffOrderRewardLines` | 화면 본체 |
| `lib/tariff-control.ts` | `PS_TARIFF_REGISTRATIONS` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/biz/JsoxMap.tsx`
- `components/common/DataTable.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
