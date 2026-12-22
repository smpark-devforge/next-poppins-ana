# 監査ログ — BizAuditLog

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/audit-log` |
| 화면 파일 | `pages/biz/AuditLog.tsx` (`BizAuditLog`) |
| URL 쿼리 키 | `by`, `category`, `q` |
| 포함 파일 | 화면·컴포넌트 6개, 460줄 |

## 화면 개요

소거·독촉·회원 상태·승인·적흑 정정·이레귤러·마감 설정 등 각 화면의 조작 기록을 하나의 시계열로 모아 보여 주는 읽기 전용 감사 로그 화면. 필터와 CSV 출력을 제공한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 CSV 출력 「CSV 出力（表示中 N 件）」 | 필터 결과 `filtered` → `toCsv` | 표시: 현재 표시 중인 건만 BOM 붙은 CSV(`audit-log-YYYY-MM-DD.csv`)로 내려받는다. |
| KPI 「記録の総数」「本日の記録」「表示中」 | `projectAuditTrail(...)` 결과 `entries` (at), `filtered` | 집계: 전체 기록 수, `mockNow()` 날짜로 시작하는 오늘 기록 수, 필터 후 건수를 표시한다. |
| 필터 「区分」「操作者」「対象・操作・理由」 | `entries`의 category·by에서 만든 선택지, `filterAuditTrail(entries, { category, by, text })` | 필터: 구분·조작자 셀렉트와 자유 텍스트로 기록을 좁힌다. 값은 URL 쿼리에 보존된다. |
| 기록 표 (「日時」「操作者」「区分」「対象」「操作」「変更前 ／ 変更後・理由・承認者」) | 감사 항목 `entries[]` (id, at, by, category, target, action, before, after, reason, approver) | 표시: 변경 전후 값, 이유, 승인자·참조를 행별로 보여 준다. 구분은 색 배지로 표시. |
| 기록 원천 (投影 입력) | [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) (clearedPayments, autoClearUndone, differences, issuedReceipts, reminders, paymentErrorActions, memberStatusLog, clearingImportLog, dunningExclusionLog, refundRequests, methodChangeRequests), [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate), [`useBizRedBlackStore.pairs`](../../data-catalog/10-stores.md#bizredblackstate)/`documentNos`, [`useIrregularStore.cases`](../../data-catalog/10-stores.md#irregularstate), `buildClosingAuditLog()`, [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate) (logs 중 「オーダー変更」「請求の調整行を取消」), [`useAiAgentStore.memberViewLog`](../../data-catalog/10-stores.md#aiagentstate), [`useDocumentLogStore.actions`](../../data-catalog/10-stores.md#documentlogstate)/`certificateIssues`, [`useMunicipalInvoiceStore.auditLog`](../../data-catalog/10-stores.md#municipalinvoicestate), [`useOffSystemSalesStore.sales`](../../data-catalog/10-stores.md#offsystemsalesstate), [`useBizCorporateStore.auditLog`](../../data-catalog/10-stores.md#bizcorporatestate), [`useRewardLinesStore.auditLog`](../../data-catalog/10-stores.md#rewardlinesstate), [`useDataDeletionStore.records`](../../data-catalog/10-stores.md#datadeletionstate), [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) (received, tracks, enrollmentFacts) + `memberRequestLedger`, [`useMemberFunnelStore.transitions`](../../data-catalog/10-stores.md#memberfunnelstate), [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) (snapshotConfirmations, locks, reportCancellations), [`useBizSavedViewsStore.requests`](../../data-catalog/10-stores.md#bizsavedviewsstate) | 집계: `projectAuditTrail`이 20여 개 스토어의 조작 기록을 읽기 시점에 공통 형식(감사 항목)으로 사영해 하나의 시계열로 만든다. 회원 화면 열람 기록은 detail 문자열에서 회원번호를 정규식으로 뽑는다. |

## 검색·필터 조건

- 「区分」: `category` (URL 쿼리 `category`, 기본 「全て」)
- 「操作者」: `by` (URL 쿼리 `by`, 기본 「全て」)
- 「対象・操作・理由」: 자유 텍스트 (URL 쿼리 `q`)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| CSV 出力（表示中 N 件） | `toCsv(filtered)`로 CSV를 생성해 다운로드. 데이터 변경 없음 |

## 목업 특이사항

- 화면 문구대로 각 화면의 조작 기록을 읽기 시점에 사영할 뿐이며, 이 화면에서 기록을 바꿀 수 없다. 실제 구현에서는 공통 감사 로그 테이블(일시·조작자·구분·대상·조작·변경 전/후·이유·승인자)에 각 기능이 쓰는 방식이 바람직하다(추정).
- 원천 기록은 모두 브라우저 localStorage에 persist된 zustand 스토어와 목업 생성 함수(`buildClosingAuditLog`, [`buildMemberRequests`](../../data-catalog/11-datasets.md))이다.
- 감사 연도와 '오늘' 판정은 `mockNow()` 기준이다.
- 회원 열람 로그의 회원번호를 문자열 정규식(`会員番号 (\d+)`)으로 추출하고 있어, 실제로는 대상 ID를 구조화된 필드로 가져야 한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 16개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAiAgentStore`](../../data-catalog/10-stores.md#aiagentstate) | `memberViewLog` | — | 화면 본체 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | 화면 본체 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `auditLog` | — | 화면 본체 |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `enrollmentFacts`, `received`, `tracks` | — | 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks`, `reportCancellations`, `snapshotConfirmations` | — | 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `autoClearUndone`, `clearedPayments`, `clearingImportLog`, `differences`, `dunningExclusionLog`, `issuedReceipts`, `memberStatusLog`, `methodChangeRequests` 외 3 | — | 화면 본체 |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `documentNos`, `pairs` | — | 화면 본체 |
| [`useBizSavedViewsStore`](../../data-catalog/10-stores.md#bizsavedviewsstate) | `requests` | — | 화면 본체 |
| [`useDataDeletionStore`](../../data-catalog/10-stores.md#datadeletionstate) | `records` | — | 화면 본체 |
| [`useDocumentLogStore`](../../data-catalog/10-stores.md#documentlogstate) | `actions`, `certificateIssues` | — | 화면 본체 |
| [`useIrregularStore`](../../data-catalog/10-stores.md#irregularstate) | `cases` | — | 화면 본체 |
| [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate) | `transitions` | — | 화면 본체 |
| [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate) | `auditLog` | — | 화면 본체 |
| [`useOffSystemSalesStore`](../../data-catalog/10-stores.md#offsystemsalesstate) | `sales` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | 화면 본체 |
| [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate) | `auditLog` | — | 화면 본체 |

### 코드값 1개

[`AuditCategory`](../../code-catalog/09-system.md#auditcategory)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 10개</summary>

**마스터·설정 상수**: `AUDIT_CSV_HEADER`¹

**라벨·표시용**: `APPROVAL_KIND_LABEL`¹, `APPROVAL_STATUS_LABEL`¹, `DOCUMENT_ACTION_LABEL`¹, `EXTRACT_FREQUENCY_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`¹, `OFF_SYSTEM_SALE_KIND_LABEL`¹, `REPORT_ACTION_LABEL`¹, `REPORT_KIND_LABEL`¹, `REQUEST_CHANNEL_LABEL`¹, `SALES_CORRECTION_CAUSE_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>5개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/audit-trail.ts` | `AuditCategory`, `filterAuditTrail`, `projectAuditTrail`, `toCsv` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/member-request.ts` | `memberRequestLedger`, `seedMemberRequests` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-biz.ts` | `buildClosingAuditLog`, `buildMemberRequests` | 화면 본체 |

</details>

### 포함 파일

<details><summary>6개</summary>

- `pages/biz/AuditLog.tsx`
- `components/common/DataTable.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`

</details>
