# 코드 카탈로그 — 운영·시스템 공통

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **32개** (열거형 28 · 상수 배열 4 · 인라인 0) · 라벨 있음 9 · DB CHECK 후보 있음 3

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [AiClientErrorKind](#aiclienterrorkind) | 열거형 타입 | unauthorized, rejected, rate-limited, unavailable, invalid, timeout … (7) |  | — |
| [AiMode](#aimode) | 열거형 타입 | rules, remote |  | — |
| [AiSource](#aisource) | 열거형 타입 | rules, gemini, rules-fallback | ○ | — |
| [ApprovalDecision](#approvaldecision) | 열거형 타입 | approved, rejected, returned |  | `approval_steps.decision` |
| [ApprovalKind](#approvalkind) | 열거형 타입 | nanny-wage, wage-revision, rate-table, adjustment, closing-correction, closing-settings … (10) | ○ | — |
| [ApprovalStatus](#approvalstatus) | 열거형 타입 | pending, approved, rejected, returned, withdrawn, reverted | ○ | `approval_requests.status` |
| [AuditCategory](#auditcategory) | 열거형 타입 | 取込, 入金消込, 段階消込, 領収書, 督促, 会員状態 … (24) |  | — |
| [BizNavRole](#biznavrole) | 열거형 타입 | do, see, config | ○ | — |
| [BizNavStatus](#biznavstatus) | 열거형 타입 | ready, planned |  | — |
| [ControlExceptionCode](#controlexceptioncode) | 열거형 타입 | payment-without-result, minus-without-work, result-without-invoice, invoice-mismatch, cleared-without-invoice, reward-amount-mismatch … (7) |  | — |
| [ControlKind](#controlkind) | 열거형 타입 | preventive, detective | ○ | — |
| [ControlObjective](#controlobjective) | 열거형 타입 | 実在性, 網羅性, 正確性, 承認・職務分掌, 監査証跡, 期間帰属 |  | — |
| [CouponDemoKind](#coupondemokind) | 열거형 타입 | awaiting-photo, awaiting-match, excess, overwritten-zero, missing |  | — |
| [DataCheckStatus](#datacheckstatus) | 열거형 타입 | open, in-progress, resolved | ○ | `irregular_cases.status` |
| [DataDeletionScope](#datadeletionscope) | 열거형 타입 | member, corporate |  | — |
| [ExtractRequestFrequency](#extractrequestfrequency) | 열거형 타입 | routine, adhoc | ○ | — |
| [GuardDecision](#guarddecision) | 열거형 타입 | loading, login, membership, ok |  | — |
| [IntegrationJobRowStatus](#integrationjobrowstatus) | 열거형 타입 | imported, duplicate, failed |  | — |
| [IntegrationJobStatus](#integrationjobstatus) | 열거형 타입 | success, partial, failed, duplicate |  | — |
| [IntegrationKind](#integrationkind) | 열거형 타입 | v-one, paygent, mizuho-factor, moneytree, municipal-payment, electronic-voucher … (9) | ○ | — |
| [MicrophonePermission](#microphonepermission) | 열거형 타입 | granted, denied, prompt, unknown |  | — |
| [PortalRole](#portalrole) | 열거형 타입 | member, nanny |  | — |
| [ProfileProofreadField](#profileproofreadfield) | 열거형 타입 | intro, policy |  | — |
| [QueueKind](#queuekind) | 열거형 타입 | period, data, payment, coupon, municipal, payout … (12) | ○ | — |
| [QueueTone](#queuetone) | 열거형 타입 | danger, warn |  | — |
| [RangeMode](#rangemode) | 열거형 타입 | single, range |  | — |
| [RequiredTone](#requiredtone) | 열거형 타입 | filled, empty-pre, empty-post |  | — |
| [StatusSemantic](#statussemantic) | 열거형 타입 | ok, warning, error, pending-approval, inactive, info … (7) |  | — |
| [DATA_DELETION_CATEGORIES](#data-deletion-categories) | 상수 배열 | 会員, お子様, オーダー |  | — |
| [EXECUTABLE_CHANGE_TYPES](#executable-change-types) | 상수 배열 | 姓変更, メールアドレス変更, 電話番号変更, オーダー連絡先変更, 勤務先変更, お子様の順番変更 … (9) |  | — |
| [FINDER_GENDER_VALUES](#finder-gender-values) | 상수 배열 | F, M |  | — |
| [FINDER_PET_VALUES](#finder-pet-values) | 상수 배열 | 犬, 猫 |  | — |

## 상세

<a id="aiclienterrorkind"></a>

### AiClientErrorKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/ai-client.ts` |
| 값 수 | 7 |

| 코드값 |
|---|
| `unauthorized` |
| `rejected` |
| `rate-limited` |
| `unavailable` |
| `invalid` |
| `timeout` |
| `failed` |

<a id="aimode"></a>

### AiMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/ai-mode.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `rules` |
| `remote` |

<a id="aisource"></a>

### AiSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/ai-source.ts` |
| 값 수 | 3 |
| 사용 필드 | [FinderQueryParseResult](../data-catalog/01-member.md#finderqueryparseresult).source, [MemoInterpretationResult](../data-catalog/03-order.md#memointerpretationresult).source |
| 라벨 맵 | `SOURCE_LABEL` @ `components/admin/OrderMemoPanel.tsx` |

| 코드값 | 표시명 (SOURCE_LABEL) |
|---|---|
| `rules` | 規則ベースで解釈 |
| `gemini` | Gemini で解釈 |
| `rules-fallback` | 規則ベース |

<a id="approvaldecision"></a>

### ApprovalDecision

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-approval.ts` |
| 값 수 | 3 |
| 사용 필드 | [KintoneApprovalDecision](../data-catalog/05-billing.md#kintoneapprovaldecision).decision |
| 차기 DB CHECK 후보 (추정) | `approval_steps.decision` (判断区分) — 일치 3/3, 유사도 1<br>`approval_requests.status` (状態) — 일치 3/5, 유사도 0.6 |

| 코드값 | DB(approval_steps.decision) |
|---|---|
| `approved` | ○ |
| `rejected` | ○ |
| `returned` | ○ |

<a id="approvalkind"></a>

### ApprovalKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-approval.ts` |
| 값 수 | 10 |
| 사용 필드 | [ApprovalRequest](../data-catalog/09-system.md#approvalrequest).kind, [SubmitInput](../data-catalog/09-system.md#submitinput).kind |
| 라벨 맵 | `APPROVAL_KIND_LABEL` @ `lib/biz-approval.ts` |

| 코드값 | 표시명 (APPROVAL_KIND_LABEL) |
|---|---|
| `nanny-wage` | ナニー単価改定 |
| `wage-revision` | 単価改定（一括） |
| `rate-table` | 料金表マスタ変更 |
| `adjustment` | 調整・イレギュラーオーダー |
| `closing-correction` | 締め後訂正（赤黒） |
| `closing-settings` | 締め処理マスタ変更 |
| `corporate-terms` | 法人契約の条項変更 |
| `master-version` | マスタの版追加 |
| `corporate-registration` | 法人登録の金額の条件 |
| `monthly-payout` | 月次支払の決裁 |

<a id="approvalstatus"></a>

### ApprovalStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-approval.ts` |
| 값 수 | 6 |
| 사용 필드 | [ApprovalRequest](../data-catalog/09-system.md#approvalrequest).status |
| 라벨 맵 | `APPROVAL_STATUS_LABEL` @ `lib/biz-approval.ts` |
| 차기 DB CHECK 후보 (추정) | `approval_requests.status` (状態) — 일치 5/5, 유사도 0.83<br>`approval_steps.decision` (判断区分) — 일치 3/3, 유사도 0.5 |

| 코드값 | 표시명 (APPROVAL_STATUS_LABEL) | DB(approval_requests.status) |
|---|---|---|
| `pending` | 承認待ち | ○ |
| `approved` | 承認済 | ○ |
| `rejected` | 却下 | ○ |
| `returned` | 差戻し | ○ |
| `withdrawn` | 取り下げ | ○ |
| `reverted` | 取消済み | — |

<a id="auditcategory"></a>

### AuditCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/audit-trail.ts` |
| 값 수 | 24 |
| 사용 필드 | [AuditEntry](../data-catalog/09-system.md#auditentry).category |

| 코드값 |
|---|
| `取込` |
| `入金消込` |
| `段階消込` |
| `領収書` |
| `督促` |
| `会員状態` |
| `決済NG対応` |
| `返金・回収方法` |
| `承認` |
| `赤黒訂正` |
| `イレギュラー` |
| `締め設定` |
| `オーダー変更` |
| `会員画面の閲覧` |
| `帳票送付` |
| `自治体請求` |
| `システム外売上` |
| `法人契約` |
| `オーダー外報酬` |
| `データ削除` |
| `処理連絡` |
| `締め処理` |
| `証明書発行` |
| `データ抽出` |

<a id="biznavrole"></a>

### BizNavRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-nav.ts` |
| 값 수 | 3 |
| 사용 필드 | [BizNavItem](../data-catalog/09-system.md#biznavitem).role |
| 라벨 맵 | `BIZ_NAV_ROLE_LABEL` @ `lib/biz-nav.ts` |

| 코드값 | 표시명 (BIZ_NAV_ROLE_LABEL) |
|---|---|
| `do` | ここでやる |
| `see` | 見るだけ |
| `config` | 設定 |

<a id="biznavstatus"></a>

### BizNavStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-nav.ts` |
| 값 수 | 2 |
| 사용 필드 | [BizNavItem](../data-catalog/09-system.md#biznavitem).status |

| 코드값 |
|---|
| `ready` |
| `planned` |

<a id="controlexceptioncode"></a>

### ControlExceptionCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-controls.ts` |
| 값 수 | 7 |
| 사용 필드 | [ControlDefinition](../data-catalog/09-system.md#controldefinition).code, [ControlException](../data-catalog/09-system.md#controlexception).code, [ControlSummary](../data-catalog/09-system.md#controlsummary).byCode |

| 코드값 |
|---|
| `payment-without-result` |
| `minus-without-work` |
| `result-without-invoice` |
| `invoice-mismatch` |
| `cleared-without-invoice` |
| `reward-amount-mismatch` |
| `unapproved-tariff-change` |

<a id="controlkind"></a>

### ControlKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-controls.ts` |
| 값 수 | 2 |
| 사용 필드 | [ControlDefinition](../data-catalog/09-system.md#controldefinition).kind |
| 라벨 맵 | `CONTROL_KIND_LABEL` @ `lib/biz-controls.ts` |

| 코드값 | 표시명 (CONTROL_KIND_LABEL) |
|---|---|
| `preventive` | 予防的統制 |
| `detective` | 発見的統制 |

<a id="controlobjective"></a>

### ControlObjective

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-controls.ts` |
| 값 수 | 6 |
| 사용 필드 | [ControlDefinition](../data-catalog/09-system.md#controldefinition).objective, [ControlSummary](../data-catalog/09-system.md#controlsummary).byObjective |

| 코드값 |
|---|
| `実在性` |
| `網羅性` |
| `正確性` |
| `承認・職務分掌` |
| `監査証跡` |
| `期間帰属` |

<a id="coupondemokind"></a>

### CouponDemoKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-coupon-demo-seed.ts` |
| 값 수 | 5 |

| 코드값 |
|---|
| `awaiting-photo` |
| `awaiting-match` |
| `excess` |
| `overwritten-zero` |
| `missing` |

<a id="datacheckstatus"></a>

### DataCheckStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/biz-data-check-store.ts` |
| 값 수 | 3 |
| 사용 필드 | [DataCheckAssignment](../data-catalog/09-system.md#datacheckassignment).status |
| 라벨 맵 | `DATA_CHECK_STATUS_LABEL` @ `store/biz-data-check-store.ts` |
| 차기 DB CHECK 후보 (추정) | `irregular_cases.status` (状態) — 일치 2/3, 유사도 0.5 |

| 코드값 | 표시명 (DATA_CHECK_STATUS_LABEL) | DB(irregular_cases.status) |
|---|---|---|
| `open` | 未着手 | ○ |
| `in-progress` | 対応中 | — |
| `resolved` | 解消 | ○ |

DB에만 있는 값: `in_progress`

<a id="datadeletionscope"></a>

### DataDeletionScope

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/data-deletion.ts` |
| 값 수 | 2 |
| 사용 필드 | [DataDeletionRecord](../data-catalog/09-system.md#datadeletionrecord).scope |

| 코드값 |
|---|
| `member` |
| `corporate` |

<a id="extractrequestfrequency"></a>

### ExtractRequestFrequency

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/store/biz-saved-views-store.ts` |
| 값 수 | 2 |
| 사용 필드 | [ExtractRequestRecord](../data-catalog/09-system.md#extractrequestrecord).frequency |
| 라벨 맵 | `EXTRACT_FREQUENCY_LABEL` @ `store/biz-saved-views-store.ts` |

| 코드값 | 표시명 (EXTRACT_FREQUENCY_LABEL) |
|---|---|
| `routine` | 定型 |
| `adhoc` | 都度 |

<a id="guarddecision"></a>

### GuardDecision

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/auth-guard-decision.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `loading` |
| `login` |
| `membership` |
| `ok` |

<a id="integrationjobrowstatus"></a>

### IntegrationJobRowStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/integration-job.ts` |
| 값 수 | 3 |
| 사용 필드 | [IntegrationJobRow](../data-catalog/09-system.md#integrationjobrow).status |

| 코드값 |
|---|
| `imported` |
| `duplicate` |
| `failed` |

<a id="integrationjobstatus"></a>

### IntegrationJobStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/integration-job.ts` |
| 값 수 | 4 |
| 사용 필드 | [IntegrationJob](../data-catalog/09-system.md#integrationjob).status |

| 코드값 |
|---|
| `success` |
| `partial` |
| `failed` |
| `duplicate` |

<a id="integrationkind"></a>

### IntegrationKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/integration-job.ts` |
| 값 수 | 9 |
| 사용 필드 | [IntegrationJob](../data-catalog/09-system.md#integrationjob).kind, [PaymentNotification](../data-catalog/05-billing.md#paymentnotification).kind, [ImportInput](../data-catalog/09-system.md#importinput).kind |
| 라벨 맵 | `INTEGRATION_KIND_LABEL` @ `lib/integration-job.ts` |

| 코드값 | 표시명 (INTEGRATION_KIND_LABEL) |
|---|---|
| `v-one` | V-one 消込結果 |
| `paygent` | ペイジェント決済結果 |
| `mizuho-factor` | みずほファクター引落結果 |
| `moneytree` | マネーツリー入金明細（暫定） |
| `municipal-payment` | 自治体入金 |
| `electronic-voucher` | 電子券システム提出状況 |
| `kintone-approval` | kintone 承認結果 |
| `reward-lines` | オーダー外報酬（Excel の結果） |
| `corporate-contractors` | 法人契約の一括登録 |

<a id="microphonepermission"></a>

### MicrophonePermission

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/speech-input.ts` |
| 값 수 | 4 |

| 코드값 |
|---|
| `granted` |
| `denied` |
| `prompt` |
| `unknown` |

<a id="portalrole"></a>

### PortalRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/portal-route-meta.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `member` |
| `nanny` |

<a id="profileproofreadfield"></a>

### ProfileProofreadField

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/profile-proofread-schema.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `intro` |
| `policy` |

<a id="queuekind"></a>

### QueueKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-queue.ts` |
| 값 수 | 12 |
| 사용 필드 | [QueueGroup](../data-catalog/09-system.md#queuegroup).kind |
| 라벨 맵 | `QUEUE_KIND_LABEL` @ `lib/biz-queue.ts` |

| 코드값 | 표시명 (QUEUE_KIND_LABEL) |
|---|---|
| `period` | 期間 |
| `data` | 整合性 |
| `payment` | 入金 |
| `coupon` | クーポン |
| `municipal` | 自治体 |
| `payout` | 支払 |
| `document` | 帳票 |
| `approval` | 承認 |
| `contract` | 契約 |
| `collection` | 督促 |
| `member` | 会員 |
| `notice` | お知らせ |

<a id="queuetone"></a>

### QueueTone

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/biz-queue.ts` |
| 값 수 | 2 |
| 사용 필드 | [QueueGroup](../data-catalog/09-system.md#queuegroup).tone |

| 코드값 |
|---|
| `danger` |
| `warn` |

<a id="rangemode"></a>

### RangeMode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/date-range-picker.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `single` |
| `range` |

<a id="requiredtone"></a>

### RequiredTone

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/required-field.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `filled` |
| `empty-pre` |
| `empty-post` |

<a id="statussemantic"></a>

### StatusSemantic

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/status-tones.ts` |
| 값 수 | 7 |

| 코드값 |
|---|
| `ok` |
| `warning` |
| `error` |
| `pending-approval` |
| `inactive` |
| `info` |
| `neutral` |

<a id="data-deletion-categories"></a>

### DATA_DELETION_CATEGORIES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/data-deletion.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `会員` |
| `お子様` |
| `オーダー` |

<a id="executable-change-types"></a>

### EXECUTABLE_CHANGE_TYPES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/member-info-change.ts` |
| 값 수 | 9 |

| 코드값 |
|---|
| `姓変更` |
| `メールアドレス変更` |
| `電話番号変更` |
| `オーダー連絡先変更` |
| `勤務先変更` |
| `お子様の順番変更` |
| `性別変更` |
| `住所変更` |
| `交通情報変更` |

<a id="finder-gender-values"></a>

### FINDER_GENDER_VALUES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/ai-schemas.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `F` |
| `M` |

<a id="finder-pet-values"></a>

### FINDER_PET_VALUES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/ai-schemas.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `犬` |
| `猫` |
