# 請求・支払状況一覧 — BizBilling

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/billing` |
| 화면 파일 | `pages/biz/Billing.tsx` (`BizBilling`) |
| 포함 파일 | 화면·컴포넌트 4개, 336줄 |

## 화면 개요

서비스 구분(개인·BS법인·자치체·호텔 등)별로 개인/법인·자치체 청구서의 발행 방식과 당월 확인 진척을 한눈에 보는 업무 관리 화면. 요금표·청구서 일람 화면으로 가는 입구 역할도 한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「当月の確認済み」 | [`buildSegmentProgress()`](../../data-catalog/11-datasets.md) → [`SegmentProgress`](../../data-catalog/05-billing.md#segmentprogress) (targetCount, doneCount) | 집계: 전 구분의 확인 완료 건수/대상 건수 합계를 「n / m 件」으로 표시한다. |
| 발행 방식 KPI 카드 「システム発行」「システム発行＋編集」「Excel手作成」「手作業を含む区分」 | `countByIssueMethod()` ([`BILLING_SEGMENTS`](../../data-catalog/11-datasets.md)의 [`BillingSegment.personal`](../../data-catalog/05-billing.md#billingsegment)·`corporate`를 [`IssueMethod`](../../code-catalog/05-billing.md#issuemethod)별로 카운트), `manualIssueSegments()` | 집계: 발행 방식별 건수(개인·법인 양쪽을 각각 셈)와, 수작업(manual 또는 system-edited)을 포함하는 구분 수를 표시한다. |
| 구분 목록 표 (「区分」「個人請求」「法人・自治体請求」「締切」「担当」「当月の進捗」) | [`BILLING_SEGMENTS`](../../data-catalog/11-datasets.md) ([`BillingSegment.name`](../../data-catalog/05-billing.md#billingsegment), `personal`, `corporate`, `note`), [`ISSUE_METHOD_LABEL`](../../data-catalog/11-datasets.md), [`SegmentProgress`](../../data-catalog/05-billing.md#segmentprogress) (deadline, owner, targetCount, doneCount) | 표시: 구분마다 개인/법인·자치체 청구의 발행 방식 배지와 비고, 마감·담당자, 당월 진척(완료/대상, 잔여 건수)을 보여 준다. 진척은 구분 이름(`segmentName`)으로 매칭한다. |
| 하단 안내문 | 없음(고정 문구) | 표시: 「個別様式」 구분은 자치체 지정 양식을 템플릿으로 가지고 기간 확정 후 자동 생성한다는 운영 방침을 안내한다. |

## 검색·필터 조건

- 「手作業を含む区分だけ表示」 토글 — `manualIssueSegments()`로 personal/corporate 중 하나라도 `manual`·`system-edited`인 구분만 표시 (URL 쿼리 없음, 화면 state)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 料金表・請求書一覧・請求の仕組み | 이동: `/biz/billing/system`(BillingSystem 화면)으로 이동. 데이터 변경 없음 |

## 목업 특이사항

- 구분 정의 [`BILLING_SEGMENTS`](../../data-catalog/11-datasets.md)(15건)와 발행 방식은 `lib/biz-billing.ts`의 하드코딩 상수다. 실제 구현 시 청구 구분 마스터(발행 방식·양식)로 관리해야 한다.
- 당월 진척 [`buildSegmentProgress()`](../../data-catalog/11-datasets.md)는 고정 시드 난수로 대상/완료 건수를 만들고, 마감·담당자도 함수 안에 하드코딩되어 있다. 실제로는 청구 확인 작업 실적 집계와 담당자 배정 데이터에서 와야 한다.
- 이 화면은 store를 쓰지 않는 읽기 전용 화면이며 조작으로 바뀌는 데이터가 없다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 목업 레코드 데이터 1개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | 직접 | `lib/biz-billing.ts` |

### 코드값 1개

[`IssueMethod`](../../code-catalog/05-billing.md#issuemethod)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 0개, 라벨·표시용 상수 1개</summary>

**라벨·표시용**: `ISSUE_METHOD_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>3개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-billing.ts` | `BILLING_SEGMENTS`, `ISSUE_METHOD_LABEL`, `IssueMethod`, `countByIssueMethod`, `manualIssueSegments` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/mock-data-biz.ts` | `buildSegmentProgress` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/biz/Billing.tsx`
- `components/common/DataTable.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
