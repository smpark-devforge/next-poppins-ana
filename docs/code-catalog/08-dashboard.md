# 코드 카탈로그 — 경영 대시보드·분석 (DX)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **8개** (열거형 5 · 상수 배열 0 · 인라인 3) · 라벨 있음 3 · DB CHECK 후보 있음 1

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [CertificateIssuer](#certificateissuer) | 열거형 타입 | biz-team, self-print | ○ | — |
| [MyTaskReason](#mytaskreason) | 열거형 타입 | 担当設定, 自分が受付, 操作済み |  | — |
| [PriorityTaskKind](#prioritytaskkind) | 열거형 타입 | urgent, ready |  | — |
| [ReportKind](#reportkind) | 열거형 타입 | preliminary, final | ○ | `invoice_documents.document_stage` |
| [SalesCorrectionCause](#salescorrectioncause) | 열거형 타입 | payment-error, overbilling, coupon-missed, expired-ticket | ○ | — |
| [CdnTeamMember.tone](#inline-cdnteammember-tone) | 인라인(필드 직접 정의) | emerald, amber, gray |  | — |
| [Insight.type](#inline-insight-type) | 인라인(필드 직접 정의) | bottleneck, opportunity, action |  | — |
| [SalesCorrection.source](#inline-salescorrection-source) | 인라인(필드 직접 정의) | kintone, ps-red-black |  | — |

## 상세

<a id="certificateissuer"></a>

### CertificateIssuer

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 값 수 | 2 |
| 사용 필드 | [CertificateType](../data-catalog/08-dashboard.md#certificatetype).issuer |
| 라벨 맵 | `CERTIFICATE_ISSUER_LABEL` @ `lib/biz-reporting.ts` |

| 코드값 | 표시명 (CERTIFICATE_ISSUER_LABEL) |
|---|---|
| `biz-team` | 業務管理が発行 |
| `self-print` | お客さまがご自身で印刷 |

<a id="mytaskreason"></a>

### MyTaskReason

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/dashboard.ts` |
| 값 수 | 3 |
| 사용 필드 | [MyTask](../data-catalog/08-dashboard.md#mytask).reason |

| 코드값 |
|---|
| `担当設定` |
| `自分が受付` |
| `操作済み` |

<a id="prioritytaskkind"></a>

### PriorityTaskKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/dashboard.ts` |
| 값 수 | 2 |
| 사용 필드 | [PriorityTask](../data-catalog/08-dashboard.md#prioritytask).kind |

| 코드값 |
|---|
| `urgent` |
| `ready` |

<a id="reportkind"></a>

### ReportKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 값 수 | 2 |
| 사용 필드 | [ReportMailInput](../data-catalog/07-communication.md#reportmailinput).kind |
| 라벨 맵 | `REPORT_KIND_LABEL` @ `lib/biz-reporting.ts`<br>`REPORT_PURPOSE_OF_KIND` @ `lib/report-mail.ts`<br>`CONTACT_PURPOSE_OF_REPORT` @ `lib/report-mail.ts` |
| 차기 DB CHECK 후보 (추정) | `invoice_documents.document_stage` (帳票段階区分 [仮置き]) — 일치 2/2, 유사도 1 |

| 코드값 | 표시명 (REPORT_KIND_LABEL) | REPORT_PURPOSE_OF_KIND | CONTACT_PURPOSE_OF_REPORT | DB(invoice_documents.document_stage) |
|---|---|---|---|---|
| `preliminary` | 速報 | sales-flash | sales-flash-report | ○ |
| `final` | 確報 | sales-final | sales-final-report | ○ |

<a id="salescorrectioncause"></a>

### SalesCorrectionCause

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 값 수 | 4 |
| 사용 필드 | [RedBlackInput](../data-catalog/05-billing.md#redblackinput).cause, [SalesCorrection](../data-catalog/08-dashboard.md#salescorrection).cause, [RefundRequest](../data-catalog/05-billing.md#refundrequest).cause |
| 라벨 맵 | `SALES_CORRECTION_CAUSE_LABEL` @ `lib/biz-reporting.ts` |

| 코드값 | 표시명 (SALES_CORRECTION_CAUSE_LABEL) |
|---|---|
| `payment-error` | 入金額の誤り |
| `overbilling` | 過剰請求 |
| `coupon-missed` | クーポン受付漏れ |
| `expired-ticket` | クーポンの期限切れ |

<a id="inline-cdnteammember-tone"></a>

### CdnTeamMember.tone

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/dashboard.ts` |
| 값 수 | 3 |
| 사용 필드 | [CdnTeamMember](../data-catalog/08-dashboard.md#cdnteammember).tone |

| 코드값 |
|---|
| `emerald` |
| `amber` |
| `gray` |

<a id="inline-insight-type"></a>

### Insight.type

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-dashboard.ts` |
| 값 수 | 3 |
| 사용 필드 | [Insight](../data-catalog/08-dashboard.md#insight).type |

| 코드값 |
|---|
| `bottleneck` |
| `opportunity` |
| `action` |

<a id="inline-salescorrection-source"></a>

### SalesCorrection.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 값 수 | 2 |
| 사용 필드 | [SalesCorrection](../data-catalog/08-dashboard.md#salescorrection).source |

| 코드값 |
|---|
| `kintone` |
| `ps-red-black` |
