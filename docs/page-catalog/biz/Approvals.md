# 申請手続 — BizApprovals

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/approvals` |
| 화면 파일 | `pages/biz/Approvals.tsx` (`BizApprovals`) |
| 포함 파일 | 화면·컴포넌트 11개, 1,584줄 |

## 화면 개요

나니 시급 개정·일괄 단가 개정·요금표 마스터 변경 등을 '신청 → 기표자와 다른 승인자의 판단 → 반영'으로 처리하는 승인 워크플로 화면. 각하·반려·철회·취소 신청도 기록하고, kintone 승인 연계(CSV 송출/결과 취입)를 제공한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 조작자 「操作者」 | [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) | 표시: 현재 조작자를 보여 준다(사이드바 하단에서 전환). 기표자·판단자 판정에 쓰인다. |
| KPI 「承認待ち」「うち自分が判断できる」「判断済み（承認・却下・差戻し・取り下げ）」 | [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) ([`ApprovalRequest.status`](../../data-catalog/09-system.md#approvalrequest), `requestedBy`), `canDecide(r, operator)` | 집계: pending 건수, 그중 기표자가 아니라 판단 가능한 건수, pending 이외 건수를 표시한다. |
| kintone 승인 연계 「kintone 承認連携」 | `buildKintoneApprovalExportRows(requests)`, [`KINTONE_APPROVAL_EXPORT_COLUMNS`](../../data-catalog/11-datasets.md), `FileImportPanel`(fixedKind `kintone-approval`: [`useIntegrationJobStore.importCsv`](../../data-catalog/10-stores.md#integrationjobstate), [`useBizApprovalStore.applyExternalDecisions`](../../data-catalog/10-stores.md#bizapprovalstate)) | 변경: PS 신청 ID를 붙여 신청을 CSV로 내보내고, kintone 승인 결과 CSV를 취입해 같은 신청의 status·decidedBy(`kintone／…`)를 갱신한다. |
| 신청 폼 (「種別」 「ナニー単価改定」「料金表マスタ変更」 / 「対象」「項目」「変更前」「変更後（円）」「理由」「根拠」) | [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md) 앞 20명 (staffCode, nameSei, nameMei, hourlyWage), [`buildBillingRateRows()`](../../data-catalog/11-datasets.md) (brancd, branchName, srvkbn, odrcl, requnikin, requniextkin), [`APPROVAL_KIND_LABEL`](../../data-catalog/11-datasets.md) | 입력: 종류가 nanny-wage면 나니 시급, rate-table이면 지점/서비스/오더 구분의 「請求単価/h」「請求延長単価/h」를 대상으로 변경 전 값을 자동 표시하고 변경 후 값·이유·근거를 받는다. |
| 일괄 단가 개정 폼 (「種別」 「単価改定（一括）」: 「対象の集合」「新単価（円）」「効力発生日」「外部CSV取込」) | `targetNannies(COOSYS_NANNIES, { group })`, [`WAGE_TARGET_GROUP_LABEL`](../../data-catalog/11-datasets.md), `parseWageCsv`, `wageRevisionBatchesFromCsv`, `estimateWageImpact({ orders: COOSYS_ORDERS, nannies, newWage })` | 입력·집계: 대상 집합(또는 스태프CD·신단가·효력일 CSV)으로 대상 나니를 정하고, 직근 3개월 실적 시간으로 월 지급 증가액을 시산해 보여 준다. CSV 모드는 '단가×효력일'마다 신청을 나눈다. |
| 승인 대기 표 「承認待ち」 (「ID」「種別・対象・項目」「変更」「判断」「起票」「理由・根拠」) | pending [`ApprovalRequest`](../../data-catalog/09-system.md#approvalrequest) (id, externalRef, kind, targetLabel, field, from, to, revertOf, requestedBy, requestedAt, reason, evidence), `decisionBlocker`, `withdrawBlocker` | 변경: 판단 가능하면 승인·반려·각하 버튼을, 기표자 본인이면 차단 사유(직무 분장)와 철회 버튼을 보여 준다. 취소 신청은 「取消の申請（AP-xxxx）」 배지로 구분. |
| 판단 완료 표 「判断済み（承認・却下・差戻し・取り下げ）」 (「結果」「起票者」「承認者」「コメント」) | pending 이외 [`ApprovalRequest`](../../data-catalog/09-system.md#approvalrequest) (status, decidedBy, decidedAt, withdrawnAt, revertedBy, comment), `revertBlocker`, [`useBizRedBlackStore.pairs`](../../data-catalog/10-stores.md#bizredblackstate) → `liveRedBlackPairs`, `redBlackRevertBlocker` | 표시·변경: 결과와 판단자를 역순으로 보여 주고, 승인된 건 중 취소 가능한 건에 「取消の申請」 버튼을 단다. 적흑 정정에 쓰인 승인은 취소가 막힌다. |
| 확인 다이얼로그 (申請／一括申請／承認／差戻し／却下／取り下げ／取消の申請) | `ConfirmActionDialog`, 화면 상태 `action`, `actionNote` | 입력: 실행 전 요약을 보여 주고, 반려·각하는 이유 필수, 철회는 이유 임의로 받는다. |

## 검색·필터 조건

- 신청 폼 「種別」: `kind` (nanny-wage / wage-revision / rate-table)에 따라 폼 전환 (URL 쿼리 없음)
- 일괄 개정 「対象の集合」: [`WageTargetGroup`](../../code-catalog/02-nanny.md#wagetargetgroup) (CSV 취입 시 listed)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 申請する（起票者: …） | `useBizApprovalStore.submit({ kind, targetKey, targetLabel, field, from, to, reason, evidence, requestedBy })` — status pending, externalRef `KNT-<id>`로 신청 추가 |
| 一括申請 (wage-revision) | `submit({ kind: 'wage-revision', wageRevision: { effectiveFrom, newWage, staffCodes } ... })` — CSV 모드면 단가×효력일 묶음마다 여러 건 신청 |
| CSV 取込 (일괄 개정) | `parseWageCsv`로 행·오류를 화면 상태에 넣을 뿐, 신청 전까지 반영되지 않음 |
| 承認 / 差戻し / 却下 | `useBizApprovalStore.decide(id, decision, operator, comment)` — 기표자와 같은 조작자는 불가. 취소 신청 승인 시 `applyApprovedReverts`로 원 신청을 reverted로 바꿈 |
| 取り下げ | `useBizApprovalStore.withdraw(id, operator, comment)` — 기표자만 가능, status withdrawn |
| 取消の申請 | `useBizApprovalStore.requestRevert(id, operator)` — 원 신청을 되돌리는 새 신청(revertOf)을 추가. 적흑 정정에 연결된 승인은 차단 |
| kintone 申請 CSV 출력 / 承認結果 CSV 취입 | `exportToCsv(kintone-approval-requests.csv)` / `FileImportPanel` → [`useIntegrationJobStore.importCsv`](../../data-catalog/10-stores.md#integrationjobstate) + [`useBizApprovalStore.applyExternalDecisions`](../../data-catalog/10-stores.md#bizapprovalstate) |

## 목업 특이사항

- 승인 신청은 zustand persist(`biz-approvals`)로 브라우저에만 저장되며, 초기값 [`SEEDED_APPROVALS`](../../data-catalog/11-datasets.md)(AP-0001, AP-0002)가 들어 있다. 실제 구현 시 승인 신청 테이블(종류·대상·항목·변경 전/후·이유·근거·기표자·판단자·상태·취소 원본)이 필요하다.
- 직무 분장(기표자≠승인자) 판정은 `decisionBlocker`가 조작자 이름 문자열 비교로 한다. 실제로는 사용자 ID와 권한으로 판정해야 한다.
- 승인된 값의 반영은 이 화면에서 직접 쓰지 않고, 각 소비처(요금표·시급·마감 설정 등)가 승인 이력을 읽어 덮어쓰는 구조이다(`applyApprovedClosingSettings` 등).
- 대상 후보는 [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md) 앞 20명과 [`buildBillingRateRows()`](../../data-catalog/11-datasets.md) 목업 데이터로 제한되어 있다.
- kintone 연계는 CSV 왕복이며 API 연계는 없다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 18개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `applyExternalDecisions`, `decide`, `requestRevert`, `submit`, `withdraw` | biz/FileImportPanel, useInvoiceIssuance, useMasterVersions 외 1 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | `applyVoucherObservations` | biz/FileImportPanel, useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/FileImportPanel, 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | — | `clearPayment`, `importClearing` | biz/FileImportPanel |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `pairs` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useIntegrationJobStore`](../../data-catalog/10-stores.md#integrationjobstate) | `jobs` | `importCsv` | biz/FileImportPanel |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate) | (상태 전체) | — | biz/FileImportPanel |
| [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate) | (상태 전체) | — | biz/FileImportPanel |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/FileImportPanel, useCouponPipeline, useMasterVersions |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 엔티티·타입 7개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`IntegrationJob`](../../data-catalog/09-system.md#integrationjob) · [`IntegrationPreview`](../../data-catalog/09-system.md#integrationpreview) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`WageCsvRow`](../../data-catalog/02-nanny.md#wagecsvrow)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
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

### 코드값 5개

[`ApprovalDecision`](../../code-catalog/09-system.md#approvaldecision) · [`ApprovalKind`](../../code-catalog/09-system.md#approvalkind) · [`ApprovalStatus`](../../code-catalog/09-system.md#approvalstatus) · [`IntegrationKind`](../../code-catalog/09-system.md#integrationkind) · [`WageTargetGroup`](../../code-catalog/02-nanny.md#wagetargetgroup)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 14개, 라벨·표시용 상수 6개</summary>

**마스터·설정 상수**: `BILLING_UNIT_MINUTES`¹, `BIZ_BRANCHES`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `FILE_IMPORT_KINDS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `APPROVAL_KIND_LABEL`, `APPROVAL_STATUS_LABEL`, `CLOSING_SETTING_LABEL`¹, `INTEGRATION_KIND_LABEL`, `KINTONE_APPROVAL_EXPORT_COLUMNS`, `WAGE_TARGET_GROUP_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>25개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-approval.ts` | `APPROVAL_KIND_LABEL`, `APPROVAL_STATUS_LABEL`, `ApprovalDecision`, `ApprovalKind`, `ApprovalStatus`, `canDecide` 외 4 | 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | biz/FileImportPanel, useInvoiceIssuance |
| `lib/biz-red-black.ts` | `liveRedBlackPairs`, `redBlackRevertBlocker` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/clearing-import.ts` | `projectClearingRows`, `validateClearingPreview` | biz/FileImportPanel |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf`, `voucherContextFromStores` | biz/FileImportPanel, useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/electronic-voucher.ts` | `projectVoucherObservations`, `validateElectronicVoucherPreview` | biz/FileImportPanel |
| `lib/integration-job.ts` | `FILE_IMPORT_KINDS`, `INTEGRATION_KIND_LABEL`, `IntegrationJob`, `IntegrationKind`, `IntegrationPreview`, `parseIntegrationCsv` | biz/FileImportPanel |
| `lib/kintone-approval.ts` | `KINTONE_APPROVAL_EXPORT_COLUMNS`, `approvalExternalRef`, `buildKintoneApprovalExportRows`, `projectKintoneApprovalDecisions`, `validateKintoneApprovalPreview` | biz/FileImportPanel, 화면 본체 |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | biz/FileImportPanel, useCouponPipeline, useMasterVersions 외 1 |
| `lib/mock-data-biz.ts` | `buildBillingRateRows` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS` | biz/FileImportPanel, 화면 본체 |
| `lib/municipal-drafts.ts` | `buildMunicipalDrafts` | biz/FileImportPanel |
| `lib/municipal-payment.ts` | `projectMunicipalPaymentRows`, `validateMunicipalPaymentPreview` | biz/FileImportPanel |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/payment-mix.ts` | `validatePaygentPreview` | biz/FileImportPanel |
| `lib/payment-result-import.ts` | `paymentErrorsFromImports`, `successfulPaymentsFromImports`, `validateMizuhoFactorPreview` | biz/FileImportPanel |
| `lib/wage-revision.ts` | `WAGE_TARGET_GROUP_LABEL`, `WageCsvRow`, `WageTargetGroup`, `estimateWageImpact`, `parseWageCsv`, `targetNannies` 외 1 | 화면 본체 |

</details>

### 포함 파일

<details><summary>11개</summary>

- `pages/biz/Approvals.tsx`
- `components/common/DataTable.tsx`
- `components/common/Toast.tsx`
- `components/biz/FileImportPanel.tsx`
- `components/biz/ConfirmActionDialog.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/useMasterVersions.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`
- `components/common/DialogSurface.tsx`

</details>
