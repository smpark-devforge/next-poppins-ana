# 코드 카탈로그 — 법인·자치체 (法人/自治体)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **20개** (열거형 9 · 상수 배열 2 · 인라인 9) · 라벨 있음 8 · DB CHECK 후보 있음 1

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [ChildDecisionKind](#childdecisionkind) | 열거형 타입 | exception-applied, eligibility-ended | ○ | — |
| [CorpNoticeKind](#corpnoticekind) | 열거형 타입 | pre-notice, billing-notice, download-reminder | ○ | — |
| [CorporateTermKey](#corporatetermkey) | 열거형 타입 | limitAge, siblingExemption, ageEvaluationBasis, corporateShare, approvalRequired, seatLimit … (10) | ○ | — |
| [EnrollmentFeePolicy](#enrollmentfeepolicy) | 열거형 타입 | member-pays, corporate-billed, exempt | ○ | — |
| [FacilityType](#facilitytype) | 열거형 타입 | hotel, nursery, afterschool, event-venue, other | ○ | — |
| [MunicipalExportField](#municipalexportfield) | 열거형 타입 | billingMonth, municipalityName, addressee, department, memberNo, clientName … (13) |  | — |
| [MunicipalInvoiceStatus](#municipalinvoicestatus) | 열거형 타입 | draft, submitted, awaiting-payment, cleared | ○ | — |
| [MunicipalReceivableStatus](#municipalreceivablestatus) | 열거형 타입 | awaiting-import |  | — |
| [SubsidyProgram](#subsidyprogram) | 열거형 타입 | kyotaku, tokyo-bs-taiki, tokyo-bs-ichiji, sanzen-sango | ○ | — |
| [BASE_TIME_KINDS](#base-time-kinds) | 상수 배열 | base, extension, dual-care, visitor |  | — |
| [EMPLOYEE_DISCOUNT_TARGET_KINDS](#employee-discount-target-kinds) | 상수 배열 | base, extension, dual-care |  | — |
| [ChildOrderRow.state](#inline-childorderrow-state) | 인라인(필드 직접 정의) | 見込, 確定 |  | — |
| [Contractor.kind](#inline-contractor-kind) | 인라인(필드 직접 정의) | individual, corporate, municipality |  | `admission_cases.entry_route` |
| [ContractorBillingProfile.invoiceUnit](#inline-contractorbillingprofile-invoiceunit) | 인라인(필드 직접 정의) | order, addressee-month, facility-month |  | — |
| [CorporateFeeLedgerRow.status](#inline-corporatefeeledgerrow-status) | 인라인(필드 직접 정의) | recognized, scheduled, refunded |  | — |
| [CorpRosterRow.status](#inline-corprosterrow-status) | 인라인(필드 직접 정의) | enrolled, left, suspended |  | — |
| [EnrollmentCheck.key](#inline-enrollmentcheck-key) | 인라인(필드 직접 정의) | duplicate, rejoin, contract, employee-no, fee |  | — |
| [EnrollmentCheck.level](#inline-enrollmentcheck-level) | 인라인(필드 직접 정의) | ng, warn |  | — |
| [MunicipalInvoiceAttachment.source](#inline-municipalinvoiceattachment-source) | 인라인(필드 직접 정의) | contract, coupon |  | — |
| [ResolvedCorporateCheck.result](#inline-resolvedcorporatecheck-result) | 인라인(필드 직접 정의) | ok, exceeded, exempt-by-sibling | ○ | — |

## 상세

<a id="childdecisionkind"></a>

### ChildDecisionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/corporate-terms.ts` |
| 값 수 | 2 |
| 사용 필드 | [ResolvedCorporateCheck](../data-catalog/04-corporate.md#resolvedcorporatecheck).decision, [ResolveCorporateInput](../data-catalog/04-corporate.md#resolvecorporateinput).decisions, [ChildDecisionRecord](../data-catalog/04-corporate.md#childdecisionrecord).kind |
| 라벨 맵 | `CHILD_DECISION_LABEL` @ `lib/corporate-terms.ts` |

| 코드값 | 표시명 (CHILD_DECISION_LABEL) |
|---|---|
| `exception-applied` | 例外を適用（継続） |
| `eligibility-ended` | 資格終了・請求調整 |

<a id="corpnoticekind"></a>

### CorpNoticeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/corp-notice.ts` |
| 값 수 | 3 |
| 사용 필드 | [CorpNoticeRecord](../data-catalog/04-corporate.md#corpnoticerecord).kind, [DueCorpNotice](../data-catalog/04-corporate.md#duecorpnotice).kind |
| 라벨 맵 | `CORP_NOTICE_LABEL` @ `lib/corp-notice.ts` |

| 코드값 | 표시명 (CORP_NOTICE_LABEL) |
|---|---|
| `pre-notice` | 事前の案内 |
| `billing-notice` | 請求のお知らせ |
| `download-reminder` | ダウンロードの催促 |

<a id="corporatetermkey"></a>

### CorporateTermKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/corporate-terms.ts` |
| 값 수 | 10 |
| 사용 필드 | [CorporateTermDiff](../data-catalog/04-corporate.md#corporatetermdiff).key |
| 라벨 맵 | `CORPORATE_TERM_LABEL` @ `lib/corporate-terms.ts` |

| 코드값 | 표시명 (CORPORATE_TERM_LABEL) |
|---|---|
| `limitAge` | 上限年齢 |
| `siblingExemption` | 兄弟例外 |
| `ageEvaluationBasis` | 判定時点 |
| `corporateShare` | 法人負担（%） |
| `approvalRequired` | 入会承認 |
| `seatLimit` | 契約枠 |
| `seatOverageFeeYen` | 枠超過 1 名あたりの月額 |
| `issueInvoice` | 請求書 |
| `closingDay` | 締日 |
| `addressee` | 宛名 |

<a id="enrollmentfeepolicy"></a>

### EnrollmentFeePolicy

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/corporate-enrollment.ts` |
| 값 수 | 3 |
| 라벨 맵 | `ENROLLMENT_FEE_POLICY_LABEL` @ `lib/corporate-enrollment.ts` |

| 코드값 | 표시명 (ENROLLMENT_FEE_POLICY_LABEL) |
|---|---|
| `member-pays` | 本人が入金 |
| `corporate-billed` | 法人へ請求 |
| `exempt` | 免除 |

<a id="facilitytype"></a>

### FacilityType

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/facility.ts` |
| 값 수 | 5 |
| 사용 필드 | [OrderInvoiceRow](../data-catalog/05-billing.md#orderinvoicerow).facilityType, [Facility](../data-catalog/04-corporate.md#facility).facilityType |
| 라벨 맵 | `FACILITY_TYPE_LABEL` @ `lib/master/facility.ts` |

| 코드값 | 표시명 (FACILITY_TYPE_LABEL) |
|---|---|
| `hotel` | ホテル |
| `nursery` | 保育園 |
| `afterschool` | 学童 |
| `event-venue` | イベント会場 |
| `other` | その他 |

<a id="municipalexportfield"></a>

### MunicipalExportField

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/municipal-export-templates.generated.ts` |
| 값 수 | 13 |
| 사용 필드 | [MunicipalExportColumnDefinition](../data-catalog/04-corporate.md#municipalexportcolumndefinition).field |

| 코드값 |
|---|
| `billingMonth` |
| `municipalityName` |
| `addressee` |
| `department` |
| `memberNo` |
| `clientName` |
| `childNames` |
| `useDay` |
| `usedMinutes` |
| `municipalYenPerHour` |
| `municipalYen` |
| `odrno` |
| `invoiceTotalYen` |

<a id="municipalinvoicestatus"></a>

### MunicipalInvoiceStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 값 수 | 4 |
| 사용 필드 | [MunicipalInvoiceStatusRecord](../data-catalog/04-corporate.md#municipalinvoicestatusrecord).status, [MunicipalInvoiceDraft](../data-catalog/04-corporate.md#municipalinvoicedraft).status |
| 라벨 맵 | `MUNICIPAL_INVOICE_STATUS_LABEL` @ `lib/municipal-invoice.ts` |

| 코드값 | 표시명 (MUNICIPAL_INVOICE_STATUS_LABEL) |
|---|---|
| `draft` | 下書き |
| `submitted` | 提出済 |
| `awaiting-payment` | 入金待ち |
| `cleared` | 消込済 |

<a id="municipalreceivablestatus"></a>

### MunicipalReceivableStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/municipal-receivable.ts` |
| 값 수 | 1 |
| 사용 필드 | [MunicipalReceivableRow](../data-catalog/04-corporate.md#municipalreceivablerow).status |

| 코드값 |
|---|
| `awaiting-import` |

<a id="subsidyprogram"></a>

### SubsidyProgram

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/subsidy-rate.ts` |
| 값 수 | 4 |
| 사용 필드 | [SubsidyRate](../data-catalog/04-corporate.md#subsidyrate).program, [SubsidyRateRow](../data-catalog/04-corporate.md#subsidyraterow).program |
| 라벨 맵 | `SUBSIDY_PROGRAM_LABEL` @ `lib/subsidy-rate.ts`<br>`PROGRAM_CODE_SUFFIX` @ `lib/subsidy-rate.ts` |

| 코드값 | 표시명 (SUBSIDY_PROGRAM_LABEL) | PROGRAM_CODE_SUFFIX |
|---|---|---|
| `kyotaku` | 居宅訪問型保育 | KYOTAKU |
| `tokyo-bs-taiki` | 東京都BS（待機児童） | TAIKI |
| `tokyo-bs-ichiji` | 東京都BS（一時預かり） | ICHIJI |
| `sanzen-sango` | 産前産後支援 | SANZEN |

<a id="base-time-kinds"></a>

### BASE_TIME_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/corp-usage-detail.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `base` |
| `extension` |
| `dual-care` |
| `visitor` |

<a id="employee-discount-target-kinds"></a>

### EMPLOYEE_DISCOUNT_TARGET_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/employee-discount.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `base` |
| `extension` |
| `dual-care` |

<a id="inline-childorderrow-state"></a>

### ChildOrderRow.state

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corp-member-children.ts` |
| 값 수 | 2 |
| 사용 필드 | [ChildOrderRow](../data-catalog/04-corporate.md#childorderrow).state |

| 코드값 |
|---|
| `見込` |
| `確定` |

<a id="inline-contractor-kind"></a>

### Contractor.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/contractor.ts` |
| 값 수 | 3 |
| 사용 필드 | [Contractor](../data-catalog/04-corporate.md#contractor).kind |
| 차기 DB CHECK 후보 (추정) | `admission_cases.entry_route` (入会経路区分) — 일치 3/5, 유사도 0.6 |

| 코드값 | DB(admission_cases.entry_route) |
|---|---|
| `individual` | ○ |
| `corporate` | ○ |
| `municipality` | ○ |

DB에만 있는 값: `gift_card`, `other`

<a id="inline-contractorbillingprofile-invoiceunit"></a>

### ContractorBillingProfile.invoiceUnit

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/contractor.ts` |
| 값 수 | 3 |
| 사용 필드 | [ContractorBillingProfile](../data-catalog/04-corporate.md#contractorbillingprofile).invoiceUnit |

| 코드값 |
|---|
| `order` |
| `addressee-month` |
| `facility-month` |

<a id="inline-corporatefeeledgerrow-status"></a>

### CorporateFeeLedgerRow.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corp-contract-fee.ts` |
| 값 수 | 3 |
| 사용 필드 | [CorporateFeeLedgerRow](../data-catalog/04-corporate.md#corporatefeeledgerrow).status |

| 코드값 |
|---|
| `recognized` |
| `scheduled` |
| `refunded` |

<a id="inline-corprosterrow-status"></a>

### CorpRosterRow.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corp-portal.ts` |
| 값 수 | 3 |
| 사용 필드 | [CorpRosterRow](../data-catalog/04-corporate.md#corprosterrow).status |

| 코드값 |
|---|
| `enrolled` |
| `left` |
| `suspended` |

<a id="inline-enrollmentcheck-key"></a>

### EnrollmentCheck.key

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corporate-enrollment.ts` |
| 값 수 | 5 |
| 사용 필드 | [EnrollmentCheck](../data-catalog/04-corporate.md#enrollmentcheck).key |

| 코드값 |
|---|
| `duplicate` |
| `rejoin` |
| `contract` |
| `employee-no` |
| `fee` |

<a id="inline-enrollmentcheck-level"></a>

### EnrollmentCheck.level

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corporate-enrollment.ts` |
| 값 수 | 2 |
| 사용 필드 | [EnrollmentCheck](../data-catalog/04-corporate.md#enrollmentcheck).level |

| 코드값 |
|---|
| `ng` |
| `warn` |

<a id="inline-municipalinvoiceattachment-source"></a>

### MunicipalInvoiceAttachment.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/municipal-invoice.ts` |
| 값 수 | 2 |
| 사용 필드 | [MunicipalInvoiceAttachment](../data-catalog/04-corporate.md#municipalinvoiceattachment).source |

| 코드값 |
|---|
| `contract` |
| `coupon` |

<a id="inline-resolvedcorporatecheck-result"></a>

### ResolvedCorporateCheck.result

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/corporate-terms.ts` |
| 값 수 | 3 |
| 사용 필드 | [ResolvedCorporateCheck](../data-catalog/04-corporate.md#resolvedcorporatecheck).result |
| 라벨 맵 | `AGE_LIMIT_LABEL` @ `lib/biz-membership.ts` |

| 코드값 | 표시명 (AGE_LIMIT_LABEL) |
|---|---|
| `ok` | 利用可 |
| `exceeded` | 上限超過 |
| `exempt-by-sibling` | 兄弟条件で利用可 |
