# クーポン管理 — BizCoupons

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/coupons` |
| 화면 파일 | `pages/biz/Coupons.tsx` (`BizCoupons`) |
| URL 쿼리 키 | `paper`, `pstate`, `tab` |
| 포함 파일 | 화면·컴포넌트 22개, 2,429줄 |

## 화면 개요

오더에서 사용된 쿠폰(할인권·이용권)을 오더×권종 단위로 추적해 확정(나니 신고·사진·CDN 확정·전자권 대조)까지 관리하고, 종이 권의 도착 기록, 권 회사별 채권 소비(입금 대사), 발행처 청구서 작성, 권종 마스터 확인까지 처리하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 적용 승인한 권 큐 「実績報告から適用承認した券」 (화면 최상단, 항목이 있을 때만) | [`useCouponSettlementStore.items`](../../data-catalog/10-stores.md#couponsettlementstate) (code, odrno, issuer, faceValue, settled, revokedAt, source), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate) (nannyResult) | 표시: 실적 보고에서 적용 승인된 권을 오더 링크·발행처·코드·액면과 함께 나열하고, 원래 수령 보고가 바뀌었으면 재확인을 요구한다. 행마다 입금 명세 번호를 입력해 정산 기록할 수 있다. |
| 헤더 KPI 「未確定」 + 경고 배너 | `useCouponPipeline()` → `CouponPipelineRow[]` (state, reasonKind), `couponPendingCount`, `couponPipelineCounts` | 집계: 확정 전 건수를 표시하고, 오더 매수가 0으로 덮어써진 의심 행(`reasonKind === 'overwritten-zero'`)과 예정·수령 매수 불일치 행(`discrepancy`) 건수를 경고로 띄운다. |
| 탭 「確定前の一覧」 — 전자권 CSV 대조 「電子券の CSV で照合する」 | `FileImportPanel` (fixedKind `electronic-voucher`), [`useIntegrationJobStore.jobs`](../../data-catalog/10-stores.md#integrationjobstate), [`useBizCouponStore.voucherObservations`](../../data-catalog/10-stores.md#bizcouponstate), `buildVoucherCorrections(pipelineRows, voucherObservations)` → [`VoucherCorrectionRow`](../../data-catalog/05-billing.md#vouchercorrectionrow) | 입력: 전자권 CSV를 읽어 미리보기 후 취입하면 권번호(없으면 회원번호·이용일·액면)로 대조해 관측값을 저장한다. 전자권 측 수정이 필요한 행은 CSV로 내보낸다. |
| 탭 「確定前の一覧」 — 쿠폰 파이프라인 표 | [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) (odrno, useDay, clientName, memberNo, name, medium, origin, declared, received, receiptState, confirmed, confirmedBy, electronicObserved, photos, state, reason), 액면 `couponByName(name).amount` | 표시: 실제 오더([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)+[`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate))에서 오더×권종 행을 만들어 예정·수령·확정 매수, 전자권 대조, 권 사진 유무, 상태와 「次にやること」를 보여 준다. 사진은 다이얼로그로 촬영 일시·나니 주석을 표시한다. |
| 탭 「紙の到着」 | `buildPaperArrivalRows(pipelineRows, useBizCouponStore.paperArrivals)` → [`PaperArrivalRow`](../../data-catalog/05-billing.md#paperarrivalrow) (expected, arrival.receivedCount/arrivedOn/postedOn, state, photoCount, photoReason) | 입력: 나니가 받은 종이 권의 도착 예정 매수를 보여 주고, 도착 매수·도착일·우송일을 기록하거나 기록을 취소한다. 상태는 未着/到着/不一致. |
| 탭 「券会社別債権・消込」 — 권 회사별 합계 카드 | `couponReceivablesOf({overlays, confirmations})` → [`CouponReceivable`](../../data-catalog/05-billing.md#couponreceivable) (couponCode, issuer, couponTypeName, faceValueYen, memberNo, useDay), [`useBizCouponStore.payments.clearedCodes`](../../data-catalog/10-stores.md#bizcouponstate), `receivableTotals` | 집계: 확정 매수 기준 채권(1장=1코드) 중 이미 소비된 코드를 빼고 권 회사별 미소비 금액·매수를 합산한다. |
| 탭 「券会社別債権・消込」 — 입금 「券会社からの入金」 | [`useCouponIssuerPaymentStore.payments`](../../data-catalog/10-stores.md#couponissuerpaymentstate) (issuer, receivedOn, amountYen, status, diffYen, clearedCodes), 취입 대장 [`useIntegrationJobStore.jobs`](../../data-catalog/10-stores.md#integrationjobstate) → `ledgerPaymentOptions` | 입력: 권 회사·입금일·금액으로 입금을 등록한다. V-one 소비 결과 취입 대장을 고르면 입금액 합계가 금액에 들어간다. 목록에서 입금을 하나 선택한다. |
| 탭 「券会社別債権・消込」 — 「受領済みのコード」 | 미소비 [`CouponReceivable`](../../data-catalog/05-billing.md#couponreceivable) (선택한 입금의 권 회사로 한정), `selectedFaceYen` | 변경: 입금에 맞출 코드를 체크하면 선택 코드 수·액면 합계와 입금액과의 차액을 보여 주고, 확정 시 소비 처리한다. |
| 탭 「発行元への請求書」 | 전체 [`CouponReceivable`](../../data-catalog/05-billing.md#couponreceivable), `couponIssuerMonths`, `buildCouponIssuerInvoices(receivables, month)` (invoiceNo, issuer, count, totalYen, lines[couponTypeName/faceValueYen/count/subtotalYen]), [`ACCOUNTING_COMPANY_LABEL`](../../data-catalog/11-datasets.md) | 집계: 이용월을 고르면 발행처마다 청구서 1장(액면 합계)을 만들어 목록·상세로 보여 주고, 인쇄와 제출 코드 일람 CSV 출력을 제공한다. |
| 탭 「券種マスタ」 | [`COUPON_TYPES`](../../code-catalog/03-order.md#coupon-types) ([`CouponType.name`](../../data-catalog/05-billing.md#coupontype), `cpntypeCode`, `faceValue`, `issuer`, `medium`, `submissionRequired`, `note`), `needsDualUpdate(medium)` | 표시: 권종별 CPNTYPE 코드(없으면 「マスタ未登録」), 액면, 발행처, 매체(종이/전자/양쪽), 취급(지자체 제출=조성 단가 / 액면을 권 회사에 청구)을 표로 보여 준다. |

## 검색·필터 조건

- 탭 전환: URL 쿼리 `tab` (pipeline / paper / receivables / issuer-invoices / types)
- 파이프라인 상태 필터: URL 쿼리 `pstate` — 「確定前」(기본) / 「予定」「申告待ち」「申告済み（写真待ち）」「照合待ち」「確定待ち」「確定」「予定・実績の不一致」 / 「すべて」 ([`CouponPipelineRow.state`](../../data-catalog/05-billing.md#couponpipelinerow)). 정렬: 「会員」(clientName)・「額面」・「受領」(received), 기본은 useDay 내림차순
- 종이 도착 상태 필터: URL 쿼리 `paper` — 「未着」(기본)/「到着」/「予定・実績の不一致」/「すべて」 ([`PaperArrivalRow.state`](../../data-catalog/05-billing.md#paperarrivalrow))
- 발행처 청구서: 「利用月」 선택 ([`CouponReceivable.useDay`](../../data-catalog/05-billing.md#couponreceivable)의 월)
- 입금 선택 시 미소비 코드를 해당 권 회사([`CouponReceivable.issuer`](../../data-catalog/05-billing.md#couponreceivable))로 한정

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 入金確認・精算 (적용 승인 큐) | `useCouponSettlementStore.settle(code, reference)` — 입금 명세 번호로 권의 정산을 기록 |
| 適用を取り消す (적용 승인 큐) | `useCouponSettlementStore.revoke(code)` — 적용 승인을 취소 |
| この内容を取り込む (전자권 CSV) | [`useIntegrationJobStore.importCsv`](../../data-catalog/10-stores.md#integrationjobstate) 로 취입 대장에 잡을 추가하고, `projectVoucherObservations` 결과를 [`useBizCouponStore.applyVoucherObservations`](../../data-catalog/10-stores.md#bizcouponstate) 로 저장 → 파이프라인 행이 「確定（電子券で確認）」 또는 불일치가 된다 |
| 電子券側への修正依頼CSV | [`buildVoucherCorrections`](../../data-catalog/11-datasets.md) 결과를 `exportToCsv` 로 다운로드(券番号・オーダー番号・会員番号・利用日・券種・電子側変更前枚数・PS確定枚数・修正理由). 데이터 변경 없음 |
| 到着を記録 → 記録する | `validatePaperArrival` 검증 후 `useBizCouponStore.recordPaperArrival(key, {receivedCount, arrivedOn, postedOn, recordedBy, at})` |
| 記録を取り消す (종이 도착) | `useBizCouponStore.undoPaperArrival(key)` |
| 入金を登録 | `useCouponIssuerPaymentStore.addPayment({issuer, receivedOn, amountYen, by, at})` — 미소비(open) 입금을 추가하고 바로 선택 |
| 消込 확정 버튼 (受領済みのコード) | `confirmIssuerPayment` → `reconcileCouponPayment` 로 대사 후 [`useCouponIssuerPaymentStore.markCleared`](../../data-catalog/10-stores.md#couponissuerpaymentstate) (clearedCodes, diffYen)와 [`useBizCouponStore.recordPayment`](../../data-catalog/10-stores.md#bizcouponstate) 를 함께 기록. 소비된 코드는 채권 목록에서 빠진다 |
| この請求書を印刷 / 提出コード一覧CSV | 브라우저 인쇄, `couponIssuerCodeCsvRows` 를 [`COUPON_ISSUER_CODE_CSV_COLUMNS`](../../data-catalog/11-datasets.md) 로 CSV 출력. 데이터 변경 없음 |

## 목업 특이사항

- 파이프라인·채권은 저장된 목록이 아니라 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)·오더 오버레이·회원 오더·적용 확정([`useCouponSettlementStore.confirmations`](../../data-catalog/10-stores.md#couponsettlementstate))·전자권 관측값을 매번 조합해 화면에서 계산한다(`couponPipelineOf`, `couponReceivablesOf`). 실제 구현에서는 오더별 쿠폰 사용 실적 테이블과 상태 관리가 필요하다.
- 입금 소비 결과는 [`useCouponIssuerPaymentStore`](../../data-catalog/10-stores.md#couponissuerpaymentstate)(persist `biz-coupon-issuer-payments`)와 [`useBizCouponStore.payments`](../../data-catalog/10-stores.md#bizcouponstate)(persist `biz-coupons`)에 이중 기록되고, 채권 목록의 소비 판정은 후자의 `clearedCodes`를 쓴다.
- 발행처 청구서는 화면 문구대로 양식·소비세 취급·마감 단위가 미확정인 임시 형태이며, 청구액은 액면 합계, 발행 회사는 `ACCOUNTING_COMPANY_LABEL['family-care']` 고정.
- 권 사진은 메타데이터(촬영 일시)만 있고 실체는 'Storage 접속 후 표시'로 되어 있다. 권종 마스터 [`COUPON_TYPES`](../../code-catalog/03-order.md#coupon-types)는 상수이며 CPNTYPE 미등록 권종은 차기 시스템에서 마스터로 들여올 대상으로 안내된다.
- 기준일은 `mockNow()`(목업 시계)로, 실제로는 서버 시각이 필요하다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 19개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `applyExternalDecisions` | biz/FileImportPanel, useInvoiceIssuance, useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `paperArrivals`, `payments`, `voucherObservations` | `applyVoucherObservations`, `recordPaperArrival`, `undoPaperArrival` | biz/CouponPaperArrivalPanel, biz/FileImportPanel, useCouponPipeline 외 1 |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/FileImportPanel |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | — | `clearPayment`, `importClearing` | biz/FileImportPanel |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponIssuerPaymentStore`](../../data-catalog/10-stores.md#couponissuerpaymentstate) | `payments` | `addPayment` | biz/CouponReceivablesPanel |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations`, `items` | `approve`, `revoke`, `settle` | admin/CouponSettlementPanel, useCouponPipeline, 화면 본체 |
| [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) | `jobs` | `importCsv` | biz/CouponReceivablesPanel, biz/FileImportPanel |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate) | (상태 전체) | — | biz/FileImportPanel |
| [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate) | (상태 전체) | — | biz/FileImportPanel |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | admin/CouponSettlementPanel, biz/FileImportPanel, useCouponPipeline 외 2 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/CouponSettlementPanel |

### 엔티티·타입 13개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CouponChildUsage`](../../data-catalog/03-order.md#couponchildusage) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`CouponPipelineState`](../../data-catalog/05-billing.md#couponpipelinestate) · [`CouponReceivable`](../../data-catalog/05-billing.md#couponreceivable) · [`CouponRow`](../../data-catalog/03-order.md#couponrow) · [`CsvColumn`](../../data-catalog/09-system.md#csvcolumn) · [`IntegrationJob`](../../data-catalog/09-system.md#integrationjob) · [`IntegrationPreview`](../../data-catalog/09-system.md#integrationpreview) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`PaperArrivalRow`](../../data-catalog/05-billing.md#paperarrivalrow) · [`VoucherCorrectionRow`](../../data-catalog/05-billing.md#vouchercorrectionrow)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `COUPON_MASTER_ROWS` | 58 | [`CouponMasterRow`](../../data-catalog/06-master.md#couponmasterrow) | lib | `lib/master/coupon-master.generated.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 4개

[`COUPON_TYPES`](../../code-catalog/03-order.md#coupon-types) · [`CouponPipelineState`](../../code-catalog/05-billing.md#couponpipelinestate) · [`IntegrationKind`](../../code-catalog/09-system.md#integrationkind) · [`PaperArrivalState`](../../code-catalog/05-billing.md#paperarrivalstate)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 13개, 라벨·표시용 상수 7개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `COUPON_TYPES`, `DEFAULT_BILLING_SETTINGS`¹, `FILE_IMPORT_KINDS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`, `CLOSING_SETTING_LABEL`¹, `COUPON_ISSUER_CODE_CSV_COLUMNS`, `COUPON_MEDIUM_LABEL`, `COUPON_PIPELINE_STATE_LABEL`, `INTEGRATION_KIND_LABEL`, `PAPER_ARRIVAL_STATE_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>33개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/accounting-company.ts` | `ACCOUNTING_COMPANY_LABEL` | biz/CouponIssuerInvoicePanel |
| `lib/biz-coupon.ts` | `COUPON_TYPES`, `needsDualUpdate` | 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | biz/FileImportPanel, useInvoiceIssuance |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/clearing-import.ts` | `projectClearingRows`, `validateClearingPreview` | biz/FileImportPanel |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/coupon-issuer-invoice.ts` | `COUPON_ISSUER_CODE_CSV_COLUMNS`, `buildCouponIssuerInvoices`, `couponIssuerCodeCsvRows`, `couponIssuerMonths` | biz/CouponIssuerInvoicePanel |
| `lib/coupon-issuer-payment.ts` | `formatDiffYen`, `ledgerPaymentOptions`, `selectedFaceYen` | biz/CouponReceivablesPanel |
| `lib/coupon-medium.ts` | `COUPON_MEDIUM_LABEL` | biz/CouponPipelinePanel |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf`, `couponReceivablesOf`, `voucherContextFromStores` | biz/FileImportPanel, useCouponPipeline, 화면 본체 |
| `lib/coupon-pipeline.ts` | `COUPON_PIPELINE_STATE_LABEL`, `CouponPipelineRow`, `CouponPipelineState`, `PAPER_ARRIVAL_STATE_LABEL`, `PaperArrivalRow`, `PaperArrivalState` 외 6 | biz/CouponPaperArrivalPanel, biz/CouponPipelinePanel, useCouponPipeline 외 1 |
| `lib/coupon-receivable.ts` | `CouponReceivable`, `receivableTotals` | biz/CouponIssuerInvoicePanel, biz/CouponReceivablesPanel |
| `lib/csv-export.ts` | `CsvColumn`, `exportToCsv` | biz/CouponIssuerInvoicePanel, 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/electronic-voucher.ts` | `VoucherCorrectionRow`, `buildVoucherCorrections`, `projectVoucherObservations`, `validateElectronicVoucherPreview` | biz/FileImportPanel, 화면 본체 |
| `lib/info-tip-placement.ts` | `INFO_TIP_WIDTH`, `infoTipPlacement` | biz/InfoTip |
| `lib/integration-job.ts` | `FILE_IMPORT_KINDS`, `INTEGRATION_KIND_LABEL`, `IntegrationJob`, `IntegrationKind`, `IntegrationPreview`, `parseIntegrationCsv` | biz/FileImportPanel |
| `lib/kintone-approval.ts` | `projectKintoneApprovalDecisions`, `validateKintoneApprovalPreview` | biz/FileImportPanel |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/master/coupon-master.ts` | `couponByName` | admin/CouponSettlementPanel, biz/CouponPipelinePanel |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | biz/CouponPaperArrivalPanel, biz/CouponReceivablesPanel, biz/FileImportPanel 외 3 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | biz/FileImportPanel |
| `lib/municipal-drafts.ts` | `buildMunicipalDrafts` | biz/FileImportPanel |
| `lib/municipal-payment.ts` | `projectMunicipalPaymentRows`, `validateMunicipalPaymentPreview` | biz/FileImportPanel |
| `lib/nanny-app-calendar.ts` | `formatDateKey` | biz/CouponPaperArrivalPanel, biz/CouponReceivablesPanel |
| `lib/order-child-rows.ts` | `childRowsOf` | admin/CouponSettlementPanel |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-items.ts` | `CouponChildUsage`, `CouponRow` | admin/CouponSettlementPanel |
| `lib/payment-mix.ts` | `validatePaygentPreview` | biz/FileImportPanel |
| `lib/payment-result-import.ts` | `paymentErrorsFromImports`, `successfulPaymentsFromImports`, `validateMizuhoFactorPreview` | biz/FileImportPanel |
| `lib/result-operations.ts` | `needsCouponPhoto` | admin/CouponSettlementPanel |

</details>

### 포함 파일

<details><summary>22개</summary>

- `pages/biz/Coupons.tsx`
- `components/admin/CouponSettlementPanel.tsx`
- `components/biz/CouponReceivablesPanel.tsx`
- `hooks/useUrlSearchState.ts`
- `components/common/DataTable.tsx`
- `components/biz/FileImportPanel.tsx`
- `components/biz/CouponIssuerInvoicePanel.tsx`
- `components/biz/CouponPaperArrivalPanel.tsx`
- `components/biz/CouponPipelinePanel.tsx`
- `components/biz/InfoTip.tsx`
- `hooks/useCouponPipeline.ts`
- `components/common/MemberNoLink.tsx`
- `hooks/url-search-state.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useMasterVersions.ts`
- `hooks/useInvoiceIssuance.ts`
- `components/common/DialogSurface.tsx`
- `components/common/Pagination.tsx`
- `components/common/SortableTh.tsx`
- `hooks/usePagination.ts`
- `hooks/useSortableTable.ts`

</details>
