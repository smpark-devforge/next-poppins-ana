# 경영 대시보드·분석 (DX)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

경영 대시보드(/dx)와 업무 관리 리포트의 KPI·차트·퍼널 집계 모델을 다룹니다.

- 핵심 엔티티 **9개** · 기타 타입 11개 · 코드값(열거형) 5개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [Insight](#insight) | 4 | DX | mockInsights(3) | — | `lib/mock-data-dashboard.ts` |
| [MyTask](#mytask) | 2 | 코디네이트 | buildMyTasks() | — | `lib/dashboard.ts` |
| [PriorityTask](#prioritytask) | 4 | 코디네이트 | buildPriorityTasks() | — | `lib/dashboard.ts` |
| [CertificateIssueRecord](#certificateissuerecord) | 6 | — | store | — | `lib/biz-reporting.ts` |
| [CertificateType](#certificatetype) | 4 | — | CERTIFICATE_TYPES(5) | — | `lib/biz-reporting.ts` |
| [DxNavGroup](#dxnavgroup) | 2 | — | DX_NAV_GROUPS(4) | — | `lib/dx-nav.ts` |
| [MyInquiries](#myinquiries) | 3 | — | buildMyInquiries() | — | `lib/dashboard.ts` |
| [SalesCorrection](#salescorrection) | 8 | — | SALES_CORRECTION_SOURCE_LABEL(2), buildSalesCorrections() | — | `lib/biz-reporting.ts` |
| [SalesRow](#salesrow) | 3 | — | buildSalesRows() | — | `lib/biz-reporting.ts` |

## 핵심 엔티티 상세

### Insight

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-dashboard.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockInsights` (3건) @ `lib/mock-data-dashboard.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `icon` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `type` |  | `'bottleneck' \| 'opportunity' \| 'action'` | ● |  |

### MyTask

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/dashboard.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildMyTasks()` @ `lib/dashboard.ts` |
| 참조 엔티티 | [CooSysOrder](03-order.md#coosysorder) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `order` |  | `CooSysOrder` | ● |  |
| `reason` |  | `MyTaskReason = '担当設定' / '自分が受付' / '操作済み'` | ● |  |

### PriorityTask

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/dashboard.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPriorityTasks()` @ `lib/dashboard.ts` |
| 참조 엔티티 | [CooSysOrder](03-order.md#coosysorder) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `order` |  | `CooSysOrder` | ● |  |
| `kind` |  | `PriorityTaskKind = 'urgent' / 'ready'` | ● |  |
| `isMine` |  | `boolean` | ● |  |
| `reason` |  | `string` | ● |  |

### CertificateIssueRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 상태 저장소 | `useDocumentLogStore` (localStorage: `biz-document-log`) |
| 피참조 | [AuditSources](09-system.md#auditsources) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `rowId` |  | `string` | ● |  |
| `memberNo` | 会員番号 | `string` | ● | DB 사전 `member_no` |
| `memberName` |  | `string` | ● |  |
| `certificateName` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |

### CertificateType

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CERTIFICATE_TYPES` (5건) @ `lib/biz-reporting.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `name` |  | `string` | ● |  |
| `issuer` |  | `CertificateIssuer = 'biz-team' / 'self-print'` | ● |  |
| `requestRoute` |  | `string` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### DxNavGroup

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/dx-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `DX_NAV_GROUPS` (4건) @ `lib/dx-nav.ts` |
| 참조 엔티티 | [DxNavItem](#dxnavitem) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `title` |  | `string` | ● |  |
| `items` |  | `DxNavItem[]` | ● |  |

### MyInquiries

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/dashboard.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildMyInquiries()` @ `lib/dashboard.ts` |
| 참조 엔티티 | [Inquiry](07-communication.md#inquiry) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `handedOver` |  | `Inquiry[]` | ● |  |
| `staleRows` |  | `Inquiry[]` | ● |  |
| `staleCount` |  | `number` | ● |  |

### SalesCorrection

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `SALES_CORRECTION_SOURCE_LABEL` (2건) @ `lib/biz-reporting.ts`<br>`buildSalesCorrections()` @ `lib/mock-data-biz.ts` |
| 피참조 | [AccountingFormInput](05-billing.md#accountingforminput), [SalesCorrectionCauseRow](#salescorrectioncauserow) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `category` |  | `string` | ● |  |
| `amount` |  | `number` | ● |  |
| `reason` |  | `string` | ● |  |
| `cause` |  | `SalesCorrectionCause = 'payment-error' / 'overbilling' / 'coupon-missed' / 'expired-ticket'` |  |  |
| `source` |  | `'kintone' \| 'ps-red-black'` |  |  |
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` |  |  |
| `reasonBody` |  | `string` |  |  |
| `recognitionMonth` |  | `string` |  |  |

### SalesRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/biz-reporting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildSalesRows()` @ `lib/mock-data-biz.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `category` | サービス区分 | `string` | ● | 화면 `biz-saved-views.ts` |
| `systemSales` | システム売上 | `number` | ● | 화면 `biz-saved-views.ts` |
| `payment` | 支払 | `number` | ● | 화면 `biz-saved-views.ts` |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="extracteditem"></a>ExtractedItem | text, sourceMessageIds | 코디네이트 | `lib/line-works-analysis.ts` |
| <a id="orderintent"></a>OrderIntent | date?, startTime?, endTime?, childName?, note, sourceMessageIds | 코디네이트 | `lib/line-works-analysis.ts` |
| <a id="activityentry"></a>ActivityEntry | odrno | — | `lib/dashboard.ts` |
| <a id="cdnteammember"></a>CdnTeamMember | name, role, presence, tone | — | `lib/dashboard.ts` |
| <a id="dashboardsummary"></a>DashboardSummary | closingTargetMonth, daysUntilClosing, lockedTargetMonth, confirmedResults, totalResults, closingBlockers, dataCheckErrors, pendingMemberRequests, totalMemberRequests, unclearedPayments, totalPayments, importedPayments … (+13) | — | `lib/biz-dashboard.ts` |
| <a id="dxnavitem"></a>DxNavItem | label, path | — | `lib/dx-nav.ts` |
| <a id="letterfolder"></a>LetterFolder | clientName, letters | — | `lib/dashboard.ts` |
| <a id="reconciledsalesrow"></a>ReconciledSalesRow | correctionAmount, psCorrectionAmount, accountingSales, hasDivergence | — | `lib/biz-reporting.ts` |
| <a id="salescorrectioncauserow"></a>SalesCorrectionCauseRow | category, amount, reason, source, odrno? | — | `lib/biz-reporting.ts` |
| <a id="salesinvoicerow"></a>SalesInvoiceRow | = Pick<OrderInvoiceRow, 'odrno' \| 'layer' \| 'amount' \| 'usedOn'> & Partial<Pick<OrderInvoiceRow, 'billingMonth' \| 'facilityType'>> | — | `lib/biz-reporting.ts` |
| <a id="salesorderfact"></a>SalesOrderFact | usedOn, category | — | `lib/biz-reporting.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="certificateissuer"></a>CertificateIssuer | `biz-team` / `self-print` | `lib/biz-reporting.ts` |
| <a id="mytaskreason"></a>MyTaskReason | `担当設定` / `自分が受付` / `操作済み` | `lib/dashboard.ts` |
| <a id="prioritytaskkind"></a>PriorityTaskKind | `urgent` / `ready` | `lib/dashboard.ts` |
| <a id="reportkind"></a>ReportKind | `preliminary` / `final` | `lib/biz-reporting.ts` |
| <a id="salescorrectioncause"></a>SalesCorrectionCause | `payment-error` / `overbilling` / `coupon-missed` / `expired-ticket` | `lib/biz-reporting.ts` |
