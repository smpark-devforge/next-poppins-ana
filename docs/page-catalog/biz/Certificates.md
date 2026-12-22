# 証明書発行 — BizCertificates

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/certificates` |
| 화면 파일 | `pages/biz/Certificates.tsx` (`BizCertificates`) |
| 포함 파일 | 화면·컴포넌트 5개, 432줄 |

## 화면 개요

회원이 의뢰한 수탁증명서·회원등록증명서·보육료증명서의 의뢰 현황을 보고, 업무 관리 팀이 발행할 증명서를 발행·인쇄하며 발행 기록을 남기는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「未発行の依頼」 | 병합된 의뢰 행 [`CertificateRequestRow.done`](../../data-catalog/05-billing.md#certificaterequestrow) | 집계: 발행되지 않은 의뢰 건수를 표시한다. |
| 의뢰 현황 표 「依頼状況」 (「受付」「受付経路」「会員」「証明書」「状態」「操作」) | 시드 [`buildCertificateRequests()`](../../data-catalog/11-datasets.md) ([`CertificateRequest`](../../data-catalog/05-billing.md#certificaterequest) memberNo/memberName/certificateName/receivedOn/done) + 회원 의뢰 대장 [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate)·`tracks` → `certificateRequestsFromLedger`, `mergeCertificateRequests`, 발행 기록 [`useDocumentLogStore.certificateIssues`](../../data-catalog/10-stores.md#documentlogstate) → `withCertificateIssuesByRow`, [`REQUEST_CHANNEL_LABEL`](../../data-catalog/11-datasets.md) | 표시: 회원 의뢰 대장 중 `requestType`이 certificate이고 취소·반려·삭제가 아닌 건을 최신순으로 시드 앞에 붙이고, 접수일·접수 경로(`channel`)·회원·증명서명(회원 앱 의뢰는 宛先·用途·部数 `detail` 포함)·발행 상태를 보여 준다. 발행 기록이 있으면 발행 완료로 본다. |
| 증명서 미리보기 (선택한 발행분) | 선택 행의 `certificateName`, `memberName`, `memberNo`, [`CertificateIssueRecord.at`](../../data-catalog/08-dashboard.md#certificateissuerecord), `ACCOUNTING_COMPANY_LABEL['family-care']` | 표시: 발행한 증명서를 증명서 서식(발행일·발행 회사명·고정 증명 문구)으로 보여 주고 브라우저 인쇄를 제공한다. |
| 발행 기록 「発行の記録」 (「発行日時」「会員」「証明書」「発行者」) | [`useDocumentLogStore.certificateIssues`](../../data-catalog/10-stores.md#documentlogstate) → `certificateIssueLog()` ([`CertificateIssueRecord`](../../data-catalog/08-dashboard.md#certificateissuerecord) at/memberNo/memberName/certificateName/by) | 표시: 이 화면에서 발행한 증명서를 발행 일시 내림차순으로 나열한다. |
| 증명서 종류 「証明書の種類」 (「証明書」「発行者」「依頼の受け方」「備考」) | [`CERTIFICATE_TYPES`](../../data-catalog/11-datasets.md) ([`CertificateType.name`](../../data-catalog/08-dashboard.md#certificatetype), `issuer`, `requestRoute`, `note`), [`CERTIFICATE_ISSUER_LABEL`](../../data-catalog/11-datasets.md), `issuedByBizTeam()` | 표시: 증명서 5종과 발행 주체(업무 관리 팀 / 고객 셀프 인쇄), 의뢰 경로를 보여 주고, 업무 관리가 발행하는 종류 수를 집계한다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 発行 | `canIssueCertificate`로 업무 관리 발행 대상인 미발행 의뢰에만 표시. 대장 의뢰(`requestId` 있음)는 `useBizMemberRequestStore.transition(requestId, 'done', {by, at, summary})`로 완료 처리하고(실패 시 중단), `useDocumentLogStore.recordCertificateIssue({rowId, memberNo, memberName, certificateName, by, at})`로 발행 기록을 남긴 뒤 미리보기를 연다. 발행자는 [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) |
| 証明書を見る | 발행 기록이 있는 행의 증명서 미리보기를 연다(데이터 변경 없음) |
| この証明書を印刷 | `window.print()`로 미리보기를 인쇄(데이터 변경 없음) |
| 閉じる | 미리보기를 닫는다 |

## 목업 특이사항

- 의뢰 시드 [`buildCertificateRequests()`](../../data-catalog/11-datasets.md)(4건)와 증명서 종류 [`CERTIFICATE_TYPES`](../../data-catalog/11-datasets.md)는 하드코딩이다. 실제 구현 시 증명서 종류 마스터와 증명서 의뢰 테이블(회원 의뢰와 통합)이 필요하다.
- 발행 기록은 zustand persist(`biz-document-log`), 회원 의뢰 대장은 `biz-member-requests`로 브라우저에만 저장된다. 실제로는 발행 이력 테이블과 의뢰 상태 전이 API가 필요하다.
- 발행 행 식별자는 `certificate:<memberNo>:<certificateName>`(+`:<requestId>`)로 만든 문자열 키(`certificateRowIdOfRow`)다. 시드 행은 같은 회원·같은 증명서를 구분하지 못한다.
- 증명서 본문은 고정 문구이고 PDF 생성 없이 브라우저 인쇄만 한다. 발행 회사는 항상 `family-care`로 고정되어 있다.
- 기준 시각은 `mockNow()`이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 3개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | `transition` | 화면 본체 |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useDocumentLogStore`](../../data-catalog/10-stores.md#documentlogstate) | `certificateIssues` | `recordCertificateIssue` | 화면 본체 |

### 목업 레코드 데이터 1개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CERTIFICATE_TYPES` | 5 | [`CertificateType`](../../data-catalog/08-dashboard.md#certificatetype) | 직접 | `lib/biz-reporting.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 0개, 라벨·표시용 상수 3개</summary>

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`, `CERTIFICATE_ISSUER_LABEL`, `REQUEST_CHANNEL_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>7개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/accounting-company.ts` | `ACCOUNTING_COMPANY_LABEL` | 화면 본체 |
| `lib/biz-certificates.ts` | `certificateRequestTestKey`, `certificateRequestsFromLedger`, `certificateRowIdOfRow`, `ledgerStampOf`, `mergeCertificateRequests`, `withCertificateIssuesByRow` | 화면 본체 |
| `lib/biz-reporting.ts` | `CERTIFICATE_ISSUER_LABEL`, `CERTIFICATE_TYPES`, `canIssueCertificate`, `certificateIssueLog`, `issuedByBizTeam` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/member-request.ts` | `REQUEST_CHANNEL_LABEL` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-biz.ts` | `buildCertificateRequests` | 화면 본체 |

</details>

### 포함 파일

<details><summary>5개</summary>

- `pages/biz/Certificates.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
