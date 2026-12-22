# 従業員管理 — DxEmployees

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/employees` |
| 화면 파일 | `pages/dx/Employees.tsx` (`DxEmployees`) |
| 포함 파일 | 화면·컴포넌트 2개, 572줄 |

## 화면 개요

나니(종업원)의 채용 파이프라인(내정~배속, HRBrain 연동)·고용 계약·소속 이력·단가를 4개 탭으로 조회하는 HR 화면. 모두 참조(read-only) 뷰이며 편집은 HRBrain·HR 마스터 갱신 흐름에서 한다는 전제다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「在籍総数」「稼働中」「採用パイプライン」「契約更新 60 日以内」 | `useCoosysNannies` → [`CooSysNanny.isActive`](../../data-catalog/03-order.md#coosysnanny); 화면 생성 `PIPELINE_ENTRIES`; `buildContractRows` 결과의 `daysUntilRenewal` | 집계: 나니 수, isActive 수, 파이프라인 인원, 갱신까지 0~60일인 계약 수를 계산한다. |
| 탭 「採用パイプライン」 (HRBrain 連携) 단계별 인원 | 화면 상수 `PIPELINE_STAGES` (内定通知→雇用契約書記入→人事面談→ポピンズ基礎研修→クオリティU研修→配属希望調整→初回シャドウイング→アサイン解放), `PIPELINE_ENTRIES` (`PipelineEntry.stage`) | 집계·필터: 8단계별 인원을 세어 보여 주고, 단계를 클릭하면 아래 목록을 그 단계로 거른다(다시 클릭하면 해제). |
| 탭 「採用パイプライン」 입사 예정자 목록 「パイプライン入社予定者一覧」 | `PipelineEntry.staffCode`, `fullName`, `joinDate`, `stage`, `daysInStage`, `branchAssign`, `hrbrainAssignee` | 표시: 스태프 예정 ID·이름·입사 예정일·현 단계·체류 일수(7일 초과 강조)·배속 예정·HRBrain 담당을 나열한다. |
| 탭 「雇用契約」 (employee_contract) | [`CooSysNanny.staffCode`](../../data-catalog/03-order.md#coosysnanny), `nameSei`/`nameMei`, `employeeType`, `joinDate`, `hourlyWage` → `buildContractRows` (contractStart, contractEnd, 서비스 가능 여부 3종, daysUntilRenewal); `EMPLOYEE_TYPE_LABEL` | 표시·필터: 나니 앞 16명의 고용 종별·계약 기간·시급·「チャイケア」「ベビーシッター」「ホテル/イベント」 가능 여부·갱신까지 일수(만료는 「期限切れ」)를 보여 준다. |
| 탭 「所属履歴」 (parent_organization) | [`CooSysNanny.staffCode`](../../data-catalog/03-order.md#coosysnanny), 이름, `joinDate`, `branchName` → `buildOrgHistory` (changes: date, from, to, reason) | 표시·필터: 나니 앞 10명의 입사 시 배속과 이동 이력(일자·이전→이후 소속·이유)을 타임라인으로 보여 준다. |
| 탭 「単価管理」 (employee_unit_cost) | [`CooSysNanny.rank`](../../data-catalog/03-order.md#coosysnanny), `hourlyWage`, `branchName` → `buildUnitCosts` (baseHourly, chaiCareRate, babySitterRate, hotelEventRate, nightShiftRate, branchAddOn) | 집계·필터: 나니 앞 14명의 서비스별 단가를 계산해 표로 보여 주고, 필터 결과의 기본 시급·야간 단가 평균을 표시한다. |

## 검색·필터 조건

- 탭 「採用パイプライン」 단계 카드 클릭 — `PipelineEntry.stage`
- 탭 「雇用契約」 「雇用種別」 — `employeeType` (0~9, `EMPLOYEE_TYPE_LABEL`), 「更新期限」 — 30日以内/60日以内/90日以内/期限切れ (`daysUntilRenewal`)
- 탭 「所属履歴」 「検索 (氏名 / スタッフコード)」 — 이름 부분 일치, staffCode 대소문자 무시 부분 일치
- 탭 「単価管理」 「支社」 — `branchName`(데이터에서 추출), 「ランク」 — `rank` 1~5

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 탭 전환 / 필터 선택 | 로컬 상태만 변경. 데이터 변경 없음 |
| 詳細 (パイプライン) | 핸들러 없음(목업 버튼) |

## 목업 특이사항

- 파이프라인 12명은 화면 안에서 생성한 목업이며, 입사 예정일은 현재 시각 기준으로 계산된다. 화면 문구상 실제 데이터는 HRBrain(12:30/18:30 동기)에서 오고 `/dx/applicants`의 17단계 뒤에 이어진다.
- 계약·이력·단가 탭은 [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md)를 바탕으로 화면에서 가짜 값을 만든다: 계약 종료일·서비스 가능 여부는 인덱스 기반, 이동 이력은 규칙적 생성, 단가는 チャイケア +200·ホテル/イベント +500·夜間 ×1.25·広尾 지사 가산 +100 고정 규칙.
- 화면 문구가 가리키는 기존 테이블: `employee_contract`(67필드) + `employee_business_authorization`, `employee_parent_organization` + `org_master`, `employee_unit_cost` + `service_rate_table`. 실제 구현 시 이 테이블들에서 조회해야 한다.
- `EMPLOYEE_TYPE_LABEL`은 화면 파일 안에 숫자 키로 정의되어 있다(자동 추출에서는 `lib/employment-pay.ts`의 동명 상수로 잡혔으나 이 화면은 import하지 않는다).
- KPI는 `useCoosysNannies` 전체 기준이지만 각 탭 표는 앞 16/10/14명만 쓴다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysNannies` | `hooks/data/useCoosysNannies.ts` | 화면 본체 |

### 엔티티·타입 1개

[`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 0개</summary>

**마스터·설정 상수**: `COOSYS_NANNIES`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>1개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/mock-data-coosys.ts` | `CooSysNanny` | 화면 본체 |

</details>

### 포함 파일

<details><summary>2개</summary>

- `pages/dx/Employees.tsx`
- `components/dashboard/LiveIndicator.tsx`

</details>
