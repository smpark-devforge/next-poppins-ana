# イレギュラー対応 — BizIrregulars

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/adjustments` |
| 화면 파일 | `pages/biz/Irregulars.tsx` (`BizIrregulars`) |
| URL 쿼리 키 | `tab` |
| 포함 파일 | 화면·컴포넌트 17개, 1,326줄 |

## 화면 개요

청구·보수·소거 데이터를 대조해 통제 예외를 찾아 해소 화면으로 안내하고, 마감 전후의 조정(발행된 청구서의 적흑(赤黒) 정정 기표와 승인 신청)을 입력하는 업무 관리 화면. `/biz/controls`는 이 화면의 「対応が必要な例外」 탭(`?tab=exceptions`)으로 리다이렉트된다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「統制例外」「実在性」「網羅性」「正確性」 | `detectControlExceptions({orders: COOSYS_ORDERS, clients: COOSYS_CLIENTS, offOrderRewardLines: allRewardLines(useRewardLinesStore.lines), clearedPayments: useBizReceivablesStore.clearedPayments, tariffRegistrations: PS_TARIFF_REGISTRATIONS, approvals: useBizApprovalStore.requests})` → `ControlException[]`, `summarizeControls()` → [`ControlSummary`](../../data-catalog/09-system.md#controlsummary) (total, byObjective, byCode) | 집계: 통제 예외 총수와 통제 목표(실재성·망라성·정확성)별 건수를 표시한다. 0건이 정상. |
| 탭 「対応が必要な例外」 (`?tab=exceptions`, `/biz/controls` 리다이렉트 대상) | [`ControlException`](../../data-catalog/09-system.md#controlexception) (code, detail, odrno, memberNo, staffCode, rewardOrderId, path), `controlDefinition(code).label` | 표시: 예외를 1건씩 통제명·내용·오더·회원·스태프 CD와 함께 나열하고, 예외마다 해소할 화면(`path`)으로 가는 링크를 둔다. |
| 탭 「調整入力」 — 대상 월 「調整したい月」과 「この月の扱い」 | `currentMonth()`, `closedThroughMonth()`, [`useBizPeriodStore.locks`](../../data-catalog/10-stores.md#bizperiodstate) → `closedThroughWithLocks`, `isInvoiceMonthIssued`, `resolveAdjustmentRoute(targetMonth, issued, current)` (kind, termLabel, note, actions, canEditOrderInSystem, reflectsInSystemSales), `FORCED_ENTRY_WARNING` | 입력: 당월부터 6개월 전까지 대상 월을 고르면, 그 월이 미도래/이레귤러(발행 전)/수정(발행 완료) 중 무엇인지와 취할 수 있는 수단, 시스템상 오더 수정 가능 여부·매출 반영 여부를 보여 준다. 마감 완료 월이면 강제 입력 경고를 표시한다. |
| 탭 「調整入力」 — 발행 전 안내 (이레귤러 월) | 없음(고정 안내문) | 이동: 발행 전 금액 수정은 오더 상세/편집(이유 필수·감사 로그)이 정규 경로라고 안내하고 `/admin/orders`로 보낸다. |
| 탭 「調整入力」 — 적흑 정정 기표 폼 「赤黒訂正を起票する」 | `useBillingOrders().invoices` ([`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow)), [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) + [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate) → [`buildInvoiceLines`](../../data-catalog/11-datasets.md) → `redBlackCandidateLines`, `approvedBlackLines(useBizRedBlackStore.pairs, ...)`, `categoryOfOrder`, `accountingCompanyOfOrder`, [`RED_BLACK_MODE_LABEL`](../../data-catalog/11-datasets.md), [`RED_BLACK_CAUSES`](../../data-catalog/11-datasets.md)/[`SALES_CORRECTION_CAUSE_LABEL`](../../data-catalog/11-datasets.md), [`CORRECTION_CLASS_LABEL`](../../data-catalog/11-datasets.md)/[`DEFAULT_CORRECTION_CLASS`](../../data-catalog/11-datasets.md), [`PERIOD_ATTRIBUTION_LABEL`](../../data-catalog/11-datasets.md), `effectiveJournalMappings(JOURNAL_MAPPINGS, approvals, asOf)` | 입력: 「元オーダー番号」로 원 청구서와 명세 행을 불러와 「対象の明細行」「訂正の形」(금액 정정/전액 취소/흑 추가)「正しい金額」「役務提供月」「原因区分」「訂正の区分」「期間帰属」「訂正理由」를 입력하고, `validateRedBlack`로 검증한 뒤 초안 행으로 쌓는다. 서비스 구분·원 금액·원 제공월은 읽기 전용으로 자동 채움. |
| 탭 「調整入力」 — 초안 행 목록·서류 형식 | 초안 `RedBlackInput[]` (originalLineId, lineLabel, mode, originalYen, correctedYen, serviceYm/rebookServiceYm), `correctionDocumentFormOf(draft, {memberSheets: groupInvoicesByMemberMonth(...)})` | 표시: 적(취소)·흑(정) 금액 초안을 보여 주고, 정정을 다음 달 청구서에 실을지(next-invoice) 별도 대변표/차변표를 발행할지 서류 형식을 안내한다. |
| 탭 「調整入力」 — 해당 월의 적흑 쌍 목록 | [`useBizRedBlackStore.pairs`](../../data-catalog/10-stores.md#bizredblackstate) (id, originalOdrno, originalLineId, lineLabel, category, cause, originalYen, correctedYen, period, reason, requestedBy, createdAt, approvalId, targetMonth), 승인 상태 [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) ([`APPROVAL_STATUS_LABEL`](../../data-catalog/11-datasets.md)), `buildCorrectionDocuments(pairs, issuedCorrectionsOf(approvals), useBizRedBlackStore.documentNos, carryovers, ...)` | 표시: 대상 월에 기표된 적흑 쌍의 적/흑/정미 금액, 기간 귀속, 이유, 승인 상태를 보여 주고, 승인된 쌍에는 정정 서류 번호와 결제 정지 신청 링크를 붙인다. |
| 탭 「調整入力」 — 정정 서류 미리보기 (CorrectedInvoicePanel) | [`CorrectionDocument`](../../data-catalog/05-billing.md#correctiondocument) (kindLabel, documentNo, issuedOn, originalInvoiceNo, form, carriedOn, company, lines, originalYen, redYen, blackYen, netYen, causeLabel, correctionClassLabel, approvalId), [`ACCOUNTING_COMPANY_LABEL`](../../data-catalog/11-datasets.md) | 표시: 승인된 정정의 대변표/차변표(또는 다음 달 청구서 게재 안내)를 원 청구서 번호·적/흑/차액·정정 이유와 함께 보여 주고 인쇄할 수 있다. |
| 탭 「調整入力」 — 「よくある起票理由」 | [`ADJUSTMENT_REASONS`](../../data-catalog/11-datasets.md) | 표시: 자주 쓰는 기표 이유를 칩으로 나열한다(입력에 연결되지는 않음). |
| 탭 「統制の一覧」 (`?tab=catalog`) | [`CONTROL_CATALOG`](../../data-catalog/11-datasets.md) ([`ControlDefinition`](../../data-catalog/09-system.md#controldefinition) code/objective/kind/label/description/path), [`CONTROL_KIND_LABEL`](../../data-catalog/11-datasets.md), [`ControlSummary.byCode`](../../data-catalog/09-system.md#controlsummary) | 집계: 통제 7종의 목표·종별(예방/발견)·대조 내용과 통제별 예외 건수, 해소 화면 링크를 표시한다. |

## 검색·필터 조건

- 탭 — URL `?tab=` (exceptions 기본 / entry / catalog). `/biz/controls`는 `?tab=exceptions`로 리다이렉트
- 「調整したい月」 — 적흑 쌍 목록을 [`RedBlackPair.targetMonth`](../../data-catalog/05-billing.md#redblackpair)로 필터하고 조정 경로를 결정 (화면 state)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 解消する画面へ / 통제 일람의 화면 링크 | 이동: 예외·통제 정의의 `path`(예: `/biz/incentives?tab=rewards`) |
| この行を依頼に足す | `validateRedBlack`로 검증 후 화면 state의 초안 배열에 [`RedBlackInput`](../../data-catalog/05-billing.md#redblackinput)을 추가(스토어 변경 없음) |
| 外す | 초안에서 해당 행을 제거 |
| まとめて承認申請（n 行） | `validateRedBlackDraft` 검증 후 `useBizRedBlackStore.create(draft + requestedBy, carryover)` — 적흑 쌍을 기표하고 승인 신청(締め後訂正)을 만든다. 기표자는 [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate), 다음 달 청구서 게재 시 carryover(memberNo, month)를 함께 저장 |
| 訂正の書類を開く / この書類を印刷 / 閉じる | 정정 서류 미리보기 표시·`window.print()`·닫기 (데이터 변경 없음) |
| 決済停止を申請 | 이동: `/biz/collections?tab=errors&stopRef=…&stopMember=…&stopMonth=…&stopYen=…&stopReason=…` (승인된 쌍에만 표시) |
| オーダー一覧を開く | 이동: `/admin/orders` |

## 목업 특이사항

- 통제 예외는 저장되지 않고 매번 화면에서 `detectControlExceptions`로 계산한다([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)·[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) 목업 + 보수 행·소거·요금 등록·승인 데이터). 실제 구현 시 대조 배치와 예외 테이블(또는 뷰)이 필요하다. 같은 로직이 請求・経理 화면의 OBIC 연계 「統制例外」 수에도 쓰인다.
- 적흑 쌍·서류 번호·이월은 zustand persist(`biz-red-black`), 승인 신청은 `biz-approvals`, 기간 잠금은 `biz-period`로 브라우저에만 저장된다. 실제로는 정정 전표·승인 워크플로·회계 기간 잠금 테이블이 필요하다.
- 마감 완료 월 `closedThroughMonth()`와 당월 `currentMonth()`는 `mockNow()` 기준 계산값이며, 잠금([`useBizPeriodStore.locks`](../../data-catalog/10-stores.md#bizperiodstate))으로 보정된다.
- 원 청구서는 수정하지 않고 적(취소)+흑(정정) 쌍으로만 정정하는 설계이며, 승인자는 기표자와 다른 조작자여야 한다고 화면에 안내된다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 15개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | biz/AdjustmentEntryPanel, useInvoiceIssuance, useMasterVersions 외 1 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/AdjustmentEntryPanel |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | biz/AdjustmentEntryPanel, useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings` | — | useBillingOrders, 화면 본체 |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `carryovers`, `documentNos`, `pairs` | `create` | biz/AdjustmentEntryPanel |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useBillingOrders, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/AdjustmentEntryPanel, useBillingOrders, useCouponPipeline 외 1 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useRewardLinesStore`](../../data-catalog/10-stores.md#rewardlinesstate) | `lines` | — | 화면 본체 |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 엔티티·타입 9개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`ControlException`](../../data-catalog/09-system.md#controlexception) · [`ControlSummary`](../../data-catalog/09-system.md#controlsummary) · [`CorrectionDocument`](../../data-catalog/05-billing.md#correctiondocument) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow) · [`RedBlackInput`](../../data-catalog/05-billing.md#redblackinput)

### 목업 레코드 데이터 12개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTROL_CATALOG` | 7 | [`ControlDefinition`](../../data-catalog/09-system.md#controldefinition) | 직접 | `lib/biz-controls.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | 직접 | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `PS_TARIFF_REGISTRATIONS` | 1 | [`PsTariffRegistration`](../../data-catalog/06-master.md#pstariffregistration) | 직접 | `lib/tariff-control.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 4개

[`ApprovalStatus`](../../code-catalog/09-system.md#approvalstatus) · [`CorrectionClass`](../../code-catalog/05-billing.md#correctionclass) · [`PeriodAttribution`](../../code-catalog/05-billing.md#periodattribution) · [`RedBlackMode`](../../code-catalog/05-billing.md#redblackmode)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 16개, 라벨·표시용 상수 12개</summary>

**마스터·설정 상수**: `ADJUSTMENT_REASONS`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `PRODUCT_ROWS`¹, `RED_BLACK_CAUSES`, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `ACCOUNTING_COMPANY_LABEL`, `APPROVAL_STATUS_LABEL`, `CLOSING_SETTING_LABEL`¹, `CONTROL_KIND_LABEL`, `CORRECTION_CLASS_LABEL`, `CORRECTION_DOCUMENT_KIND_LABEL`¹, `DEFAULT_CORRECTION_CLASS`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `INVOICE_LINE_KIND_LABEL`, `PERIOD_ATTRIBUTION_LABEL`, `RED_BLACK_MODE_LABEL`, `SALES_CORRECTION_CAUSE_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>28개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/accounting-company.ts` | `ACCOUNTING_COMPANY_LABEL`, `accountingCompanyOfOrder` | biz/AdjustmentEntryPanel, biz/CorrectedInvoicePanel |
| `lib/biz-adjustment.ts` | `FORCED_ENTRY_WARNING`, `isInvoiceMonthIssued`, `resolveAdjustmentRoute`, `shiftMonth` | biz/AdjustmentEntryPanel |
| `lib/biz-approval.ts` | `APPROVAL_STATUS_LABEL`, `ApprovalStatus` | biz/AdjustmentEntryPanel |
| `lib/biz-billing-system.ts` | `pendingInvoiceOrders`, `withOverlays` | useBillingOrders |
| `lib/biz-closing.ts` | `formatClosingMonth` | biz/AdjustmentEntryPanel |
| `lib/biz-controls.ts` | `CONTROL_CATALOG`, `CONTROL_KIND_LABEL`, `ControlException`, `ControlSummary`, `controlDefinition`, `detectControlExceptions` 외 1 | biz/ControlCatalogPanel, biz/ControlExceptionsPanel, 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `OrderInvoiceRow`, `buildOrderInvoices`, `groupInvoicesByMemberMonth`, `invoiceMonthOf`, `isMemberFacingLayer` 외 1 | biz/AdjustmentEntryPanel, useBillingOrders, useInvoiceIssuance |
| `lib/biz-period.ts` | `closedThroughWithLocks` | biz/AdjustmentEntryPanel |
| `lib/biz-red-black.ts` | `CORRECTION_CLASS_LABEL`, `CorrectionClass`, `DEFAULT_CORRECTION_CLASS`, `PERIOD_ATTRIBUTION_LABEL`, `PeriodAttribution`, `RED_BLACK_CAUSES` 외 16 | biz/AdjustmentEntryPanel |
| `lib/biz-reporting.ts` | `SALES_CORRECTION_CAUSE_LABEL`, `categoryOfOrder` | biz/AdjustmentEntryPanel |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | useBillingOrders |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/corrected-invoice.ts` | `CorrectionDocument`, `buildCorrectionDocuments`, `carryoverLinesOf`, `correctionDocumentFormOf`, `issuedCorrectionsOf` | biz/AdjustmentEntryPanel, biz/CorrectedInvoicePanel |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/journal-mapping.ts` | `JOURNAL_MAPPINGS` | biz/AdjustmentEntryPanel |
| `lib/master-versions.ts` | `asOfDate`, `effectiveJournalMappings` | biz/AdjustmentEntryPanel, useMasterVersions |
| `lib/mock-clock.ts` | `mockNow` | biz/AdjustmentEntryPanel, useBillingOrders, useCouponPipeline 외 2 |
| `lib/mock-data-biz.ts` | `ADJUSTMENT_REASONS`, `closedThroughMonth`, `currentMonth` | biz/AdjustmentEntryPanel |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | biz/AdjustmentEntryPanel, useBillingOrders, 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput`, `INVOICE_LINE_KIND_LABEL`, `buildInvoiceLines` | biz/AdjustmentEntryPanel, useCouponPipeline |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/order-overlay.ts` | `applyOverlay` | biz/AdjustmentEntryPanel |
| `lib/reward-lines.ts` | `allRewardLines` | 화면 본체 |
| `lib/tariff-control.ts` | `PS_TARIFF_REGISTRATIONS` | 화면 본체 |

</details>

### 포함 파일

<details><summary>17개</summary>

- `pages/biz/Irregulars.tsx`
- `components/biz/ControlCatalogPanel.tsx`
- `components/biz/ControlExceptionsPanel.tsx`
- `components/biz/AdjustmentEntryPanel.tsx`
- `hooks/useUrlSearchState.ts`
- `components/common/DataTable.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/OrderNoLink.tsx`
- `components/common/Toast.tsx`
- `hooks/useBillingOrders.ts`
- `components/biz/CorrectedInvoicePanel.tsx`
- `hooks/url-search-state.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`
- `hooks/useMasterVersions.ts`

</details>
