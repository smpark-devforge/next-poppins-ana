# 自治体請求 — BizMunicipalBilling

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/municipal-billing` |
| 화면 파일 | `pages/biz/MunicipalBilling.tsx` (`BizMunicipalBilling`) |
| 포함 파일 | 화면·컴포넌트 6개, 714줄 |

## 화면 개요

자치체 보조금 대상 오더를 자치체×이용월 단위 청구서 초안으로 자동 집계하고, 제출 서류 확인 → 제출 → 입금 대기 → 소거(消込)까지 상태를 기록하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「請求書ドラフト」「対象のお子様」「自治体請求合計」「消込済」 | `buildMunicipalDrafts({orders: COOSYS_ORDERS, clients: COOSYS_CLIENTS, overlays, municipalityOverrides, cancelledSubsidySettings, records, masters})` → [`MunicipalInvoiceDraft`](../../data-catalog/04-corporate.md#municipalinvoicedraft) (status, totalYen, details[].childUsrnos), [`useMunicipalInvoiceStore.payments`](../../data-catalog/10-stores.md#municipalinvoicestate) (unallocatedYen) | 집계: 필터 적용 후 초안 수·미완료 수, 아동 수(`childUsrnos` 중복 제외), 청구 합계, 소거 완료 수와 미배분 선수금(前受け) 합계를 표시한다. |
| 탭 「請求書ドラフト」/「判断待ち」 | [`MunicipalInvoiceDraft.status`](../../data-catalog/04-corporate.md#municipalinvoicedraft), `canSubmit`, `municipalPendingCount()` | 필터: 「判断待ち」는 status가 draft이면서 제출 불가(`canSubmit`=false)인 초안만 보여 주고 그 건수를 배지로 표시한다. |
| 필터 바 「請求月」「自治体」 | [`MunicipalInvoiceDraft.billingMonth`](../../data-catalog/04-corporate.md#municipalinvoicedraft), `municipalityCode`/`municipalityName` | 필터: 초안에 존재하는 월·자치체로 선택지를 만들고 목록을 좁힌다. 오더 이용일·실적·계약 구가 바뀌면 자동 재집계된다는 안내를 표시한다. |
| 초안 목록 「請求書ドラフト一覧」 | [`MunicipalInvoiceDraft.municipalityName`](../../data-catalog/04-corporate.md#municipalinvoicedraft), `billingMonth`, `childCount`, `totalYen`, `status`, `details[].cancelledCompensation`, `attentionReasons` | 표시: 초안 카드를 나열하고 상태 배지, 캔슬 보상 포함 건수, 요확인 건수를 보여 준다. 클릭하면 상세를 선택한다. |
| 초안 상세 헤더 + 상세 KPI 「お子様」「請求合計」「制度」「月額上限の消化」 | [`MunicipalInvoiceDraft.addressee`](../../data-catalog/04-corporate.md#municipalinvoicedraft), `department`, `formType`, `submissionMethod`, `updatedAt`/`updatedBy`, `orderCount`, `closeDay`, `memberTypeCodes`, `aggregateCapYen`, `capUsagePercent` | 표시: 청구처·양식·제출 방법·최종 갱신과, 아동·오더 수, 마감일, 제도(회원 유형) 수, 세대×제도 월 상한 대비 소진율(진행 막대)을 보여 준다. |
| 출력 정의 표시 | `municipalExportTemplateOf(formType)` | 표시: 양식(`formType`)에 대응하는 CSV 출력 정의 ID를 보여 주고, 미등록이면 CSV를 낼 수 없다고 경고한다. |
| 입금·소거 「入金・消込」 | [`MunicipalInvoiceDraft.paymentCycle`](../../data-catalog/04-corporate.md#municipalinvoicedraft), `paidYen`, `balanceYen`, `paymentAllocations` ([`MunicipalInvoicePaymentAllocation`](../../data-catalog/04-corporate.md#municipalinvoicepaymentallocation) externalId/paidOn/allocatedYen/jobId/recordedBy) | 표시: 납입 주기로 계산한 입금 예정일, 입금액과 미수/과입금, 입금 배분 내역을 보여 준다. |
| 제출 서류 체크 「提出書類チェック」 | [`MunicipalInvoiceDraft.attachments`](../../data-catalog/04-corporate.md#municipalinvoicedraft) ([`MunicipalInvoiceAttachment`](../../data-catalog/04-corporate.md#municipalinvoiceattachment) label/subject/expiresOn/expiry/received), `attentionReasons`, `claimWarnings`, `submission` | 입력: 계약 대장·보조권 유래의 첨부 요건을 수령 체크하고(draft이고 유효기간 내일 때만), 제출 불가 사유, 자격·이용 한도 경고, 제출 기록을 보여 준다. |
| 명세 표 (「利用日」「お客様・お子様」「オーダー」「実働」「助成単価」「請求額」) | [`MunicipalInvoiceDetail`](../../data-catalog/04-corporate.md#municipalinvoicedetail) (useDay, clientName, childNames, memberNo, odrno, usedMinutes, municipalYenPerHour, subsidyRateCode, cancelledCompensation, municipalYen) | 표시: 오더별 실働 시간·보조 단가(시간당)·청구액과 캔슬 보상 50% 표시, 합계를 보여 준다. 인쇄 시 A4 가로 청구 명세서가 된다. |

## 검색·필터 조건

- 「請求月」 — [`MunicipalInvoiceDraft.billingMonth`](../../data-catalog/04-corporate.md#municipalinvoicedraft) (화면 state)
- 「自治体」 — [`MunicipalInvoiceDraft.municipalityCode`](../../data-catalog/04-corporate.md#municipalinvoicedraft) (화면 state)
- 탭 「判断待ち」 — status=draft && !canSubmit

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 提出済みにする / 入金待ちにする / 消込済みにする | `nextMunicipalInvoiceStatus`로 다음 상태를 정한다. draft에서는 `canSubmit`일 때만 `useMunicipalInvoiceStore.submit({key, municipalityName, billingMonth, method, by, at})`로 제출 기록, 그 외는 `useMunicipalInvoiceStore.setStatus(key, next, operator, at)`. 조작자는 [`useBizOperatorStore.current`](../../data-catalog/10-stores.md#bizoperatorstate) |
| 제출 서류 체크박스 | `useMunicipalInvoiceStore.setAttachmentReceived(key, attachmentId, checked, operator, at)` — 첨부 수령 여부 기록 |
| CSV出力 | `municipalExportColumns`/`municipalExportRows`로 양식별 열 순서의 CSV를 `exportToCsv`로 내려받는다(데이터 변경 없음). 출력 정의가 없으면 비활성 |
| 印刷ビュー | `window.print()`로 선택 초안의 청구 명세서를 인쇄 |
| 自治体・助成単価を確認 | 이동: `/biz/masters?tab=municipality` |
| 오더 번호 | 이동: `/admin/orders/:odrno` |

## 목업 특이사항

- 청구서 초안은 저장되지 않고 매번 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)·[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) 목업과 오더 오버레이([`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)), 자치체 계약 덮어쓰기([`useMunicipalityContractStore.overrides`](../../data-catalog/10-stores.md#municipalitycontractstate)·`cancelledSubsidySettings`), 계산 마스터(`useCalcMasters`)로 화면에서 계산된다. 실제 구현 시 서버 측 집계(배치)와 자치체 청구 테이블이 필요하다.
- 상태·첨부 체크·제출·입금 배분은 [`useMunicipalInvoiceStore.records`](../../data-catalog/10-stores.md#municipalinvoicestate)(zustand persist `biz-municipal-invoices`, 키는 `municipalityCode:billingMonth`)에만 저장된다.
- 입금 예정일은 화면 함수 `expectedPaymentLabel`이 납입 주기(毎月/3か月毎/半期/交付後一括 등)로 계산한다.
- 상태 전이는 draft→submitted→awaiting-payment→cleared 단방향이며, 되돌리기 조작은 없다.
- 기준 시각은 `mockNow()`이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 10개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions |
| [`useMunicipalInvoiceStore`](../../data-catalog/10-stores.md#municipalinvoicestate) | `payments`, `records` | `setAttachmentReceived`, `setStatus`, `submit` | 화면 본체 |
| [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate) | `cancelledSubsidySettings`, `overrides` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useMasterVersions, 화면 본체 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 1개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPAL_EXPORT_TEMPLATE_DEFINITIONS` | 4 | [`MunicipalExportTemplateDefinition`](../../data-catalog/04-corporate.md#municipalexporttemplatedefinition) | lib | `lib/municipal-export-templates.generated.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 10개, 라벨·표시용 상수 2개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `MUNICIPAL_INVOICE_STATUS_LABEL`, `MUNICIPAL_INVOICE_STATUS_TONE`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>10개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/mock-clock.ts` | `mockNow` | useMasterVersions, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | 화면 본체 |
| `lib/municipal-drafts.ts` | `buildMunicipalDrafts` | 화면 본체 |
| `lib/municipal-export-templates.ts` | `municipalExportColumns`, `municipalExportFilename`, `municipalExportRows`, `municipalExportTemplateOf` | 화면 본체 |
| `lib/municipal-invoice.ts` | `MUNICIPAL_INVOICE_STATUS_LABEL`, `MUNICIPAL_INVOICE_STATUS_TONE`, `municipalInvoiceActionLabel`, `municipalPendingCount`, `nextMunicipalInvoiceStatus` | 화면 본체 |

</details>

### 포함 파일

<details><summary>6개</summary>

- `pages/biz/MunicipalBilling.tsx`
- `components/common/DataTable.tsx`
- `components/common/Toast.tsx`
- `hooks/useMasterVersions.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
