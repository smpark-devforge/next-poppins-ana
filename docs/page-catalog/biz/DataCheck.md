# データ整合性チェック — BizDataCheck

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/data-check` |
| 화면 파일 | `pages/biz/DataCheck.tsx` (`BizDataCheck`) |
| 포함 파일 | 화면·컴포넌트 4개, 424줄 |

## 화면 개요

구 시스템 /employee/manage/datacheck를 재현한 데이터 정합성 오류 집계 화면. 카테고리×지점별 미해소 건수를 보여 주고, 오류 코드별로 담당자·기한·대응 내용을 기록해 해소 처리한다. 남은 오류는 마감 처리의 차단 요인이 된다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「未解消の総計」·「期限超過」 | [`buildDataCheckCategories()`](../../data-catalog/11-datasets.md) + [`useBizDataCheckStore.assignments`](../../data-catalog/10-stores.md#bizdatacheckstate) → `withoutResolved`, `dataCheckCount`, `isDataCheckOverdue(assignment, mockNow())`, `dataCheckExecutedAt()` | 집계: 해소된 오류를 뺀 미해소 총 건수와 기한 초과 건수를 계산해 표시하고, 최종 실행 일시를 보여 준다. |
| 카테고리×지점 표 (「カテゴリ名」「優先度」 지점 열 「総計」) | [`DataCheckCategory`](../../data-catalog/05-billing.md#datacheckcategory) (categoryCode, categoryName, priority, errors[].countByBranch), [`BIZ_BRANCHES`](../../data-catalog/11-datasets.md) (code, name) | 집계: 카테고리별·지점별 미해소 건수를 표시하고, 0이 아닌 셀을 클릭하면 상세 패널을 연다. |
| 상세 패널 (지점 / 카테고리) | 선택한 카테고리의 `errors[]` (errorCode, tableName, message, countByBranch[branch]) | 표시: 오류 코드·테이블명·오류 내용·건수를 나열한다. |
| 상세 패널 대응 열 「対応（担当・期限・状態）」 | `useBizDataCheckStore.assignments[dataCheckKey(branch, errorCode)]` ([`DataCheckAssignment.status`](../../data-catalog/09-system.md#datacheckassignment), `assignee`, `dueDate`, `note`, `updatedAt`), [`DATA_CHECK_STATUS_LABEL`](../../data-catalog/11-datasets.md) | 변경: 담당자·기한을 입력하면 즉시 저장되고(담당자가 들어가면 상태가 対応中로 바뀜), 대응 내용을 넣고 해소하면 解消 상태와 대응 기록을 표시한다. |

## 검색·필터 조건

- 카테고리×지점 셀 선택으로 상세 대상 지정 (URL 쿼리 없음)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 건수 셀 클릭 | 상세 패널을 연다(화면 상태 `selected`만 변경) |
| 担当者 / 期限 입력 | `useBizDataCheckStore.assign(key, { assignee \| dueDate, updatedAt })` — 배정 기록 갱신, 담당자 지정 시 open→in-progress |
| 解消にする | `useBizDataCheckStore.resolve(key, note, updatedAt)` — 대응 내용 필수, 상태를 resolved로 바꿔 집계에서 제외 |
| CSV をダウンロード | `dataCheckCsvRows` + [`DATA_CHECK_CSV_COLUMNS`](../../data-catalog/11-datasets.md)로 `exportToCsv` (파일명 datacheck-카테고리-지점-YYYYMMDD.csv) |
| 閉じる | 상세 패널을 닫는다 |

## 목업 특이사항

- 오류 카테고리와 지점별 건수([`buildDataCheckCategories`](../../data-catalog/11-datasets.md), [`BIZ_BRANCHES`](../../data-catalog/11-datasets.md))는 목업 생성 데이터이다. 실제로는 정합성 체크 배치의 실행 결과 테이블에서 와야 한다.
- 배정·해소 기록은 zustand persist(`biz-data-check`)로 브라우저에만 저장되며, 키는 '지점코드+오류코드' 단위이다(개별 레코드 단위가 아님).
- 해소 처리는 실제 데이터를 고치지 않고 기록만 남긴다. 미해소 오류는 마감 처리([`buildClosingExceptions`](../../data-catalog/11-datasets.md)의 `dataCheckAssignments`)와 홈 큐 집계에 쓰인다.
- 일시는 `mockNow()` 기준 문자열(YYYY/MM/DD HH:mm)로 기록된다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizDataCheckStore`](../../data-catalog/10-stores.md#bizdatacheckstate) | `assignments` | `assign`, `resolve` | 화면 본체 |

### 엔티티·타입 1개

[`DataCheckCategory`](../../data-catalog/05-billing.md#datacheckcategory)

### 코드값 1개

[`DataCheckStatus`](../../code-catalog/09-system.md#datacheckstatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 2개</summary>

**마스터·설정 상수**: `BIZ_BRANCHES`

**라벨·표시용**: `DATA_CHECK_CSV_COLUMNS`, `DATA_CHECK_STATUS_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>5개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-data-check.ts` | `DATA_CHECK_CSV_COLUMNS`, `assignmentOf`, `dataCheckCsvRows`, `dataCheckKey`, `withoutResolved` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-biz.ts` | `BIZ_BRANCHES`, `DataCheckCategory`, `buildDataCheckCategories`, `dataCheckCount`, `dataCheckExecutedAt` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/biz/DataCheck.tsx`
- `components/common/DataTable.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
