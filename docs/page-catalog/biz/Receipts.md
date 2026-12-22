# 領収書発行 — BizReceipts

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/receipts` |
| 화면 파일 | `pages/biz/Receipts.tsx` (`BizReceipts`) |
| URL 쿼리 키 | `tab` |
| 포함 파일 | 화면·컴포넌트 14개, 1,112줄 |

## 화면 개요

청구서·영수증·증명서·연회비 안내 등 회원에게 보내는 장표의 발행·송부 결과를 종류별로 확인하고, 송부에 실패한 장표 처리와 희망 영수증(형제별·입회금·연회비) 발행, 연회비 안내 메일 발송을 하는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「発行済み」「マイページ」「メール送付」「郵送（例外）」「送付失敗」 | `buildDocumentLog(...)`의 [`DocumentLogRow`](../../data-catalog/07-communication.md#documentlogrow) (issued, failed), `countDeliveredDocuments` (mypage/email/post), `openDocumentFailures(rows, useDocumentLogStore.actions)` | 집계: 장표 행 중 발행된 수, 송부 채널별 건수, 아직 처리하지 않은 송부 실패 건수를 센다. |
| 탭 「送付失敗」 — 표 「帳票」「対象」「宛先」「金額」「次の手」 | 실패 행 [`DocumentLogRow`](../../data-catalog/07-communication.md#documentlogrow) (kind, memberNo, memberName, channel, amountYen), 실패 판정 `failedMemberNos`([`buildReceiptRequests()`](../../data-catalog/11-datasets.md)의 [`ReceiptRequest.delivery`](../../data-catalog/05-billing.md#receiptrequest)가 수동 송부이고 우편이 아닌 회원), 처리 기록 [`useDocumentLogStore.actions`](../../data-catalog/10-stores.md#documentlogstate) | 변경: 마이페이지가 아닌 채널로 보내다 실패한 장표를 나열하고, 「送付先を修正」「第2連絡先へ再送」「マイページ通知へ切替」 중 하나를 기록한다. 처리된 건은 하단 「対応済み」에 요약된다. |
| 탭 「領収書」 — 희망 영수증 패널 「希望があった領収書（兄弟別・入会金・年会費）」 | [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) + [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate) (실적 있는 해당 월 오더), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) + [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate), `orderPayerSummary`(회원 부담액), `siblingReceiptParts`, [`useOffSystemSalesStore.sales`](../../data-catalog/10-stores.md#offsystemsalesstate) → `feeReceiptRows`, [`useReceiptIssueStore.records`](../../data-catalog/10-stores.md#receiptissuestate) | 입력/변경: 월과 회원을 골라 아이별로 나눈 영수증(형제별)을 발행하고, 회원번호가 붙은 입회금·연회비 입금(오더 외 매출)에 대해 영수증을 발행한다. 이미 발행된 건은 발행 번호를 표시한다. |
| 탭 「領収書」 목록 「領収書の発行・送付」 | [`ReceiptRequest`](../../data-catalog/05-billing.md#receiptrequest) (memberNo, amount, cleared, delivery), [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate), `differences`, `importedClearings`, `autoClearUndone` → `documentLogPartsOf` | 표시: 입금 소거(消込) 상태에 따라 발행 가능 여부를 판정해 「自動」 발행됨 / 「消込待ち」 / 「残額 ¥…・発行不可」로 보여 준다. 조작 버튼은 없다. |
| 탭 「証明書」 목록 | [`buildCertificateRequests()`](../../data-catalog/11-datasets.md) ([`CertificateRequest`](../../data-catalog/05-billing.md#certificaterequest) memberNo, certificateName, receivedOn, done) + [`useDocumentLogStore.certificateIssues`](../../data-catalog/10-stores.md#documentlogstate) → `withCertificateIssues` | 표시: 수탁증명서·보육료증명서의 발행 여부를 보여 주며, 발행 자체는 「証明書発行の画面」(`/biz/certificates`)으로 이동해서 한다. |
| 탭 「請求書」 목록 + 「見込 N 件（締める前の月）」 | `documentLogInvoices(...)` → `buildOrderInvoices(COOSYS_ORDERS, COOSYS_CLIENTS, ...)`의 [`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow) (id, memberNo, customer, amount, status), `useCalcMasters()`, `useBillingCoupons()`, `useInvoiceIssuance()` | 표시: 기간 확정 후 자동 생성된 청구서를 회원별 송부 채널과 함께 보여 주고, 확정 전 월의 예상(estimated) 청구서는 건수만 표시한다. |
| 메일 송부 대상 표시 (목록의 「交付」 열) | `documentRecipientOf(row, client.email, useContactRecipientsStore.overrides[memberNo])`, `resolveClientByMbrno` | 표시: 메일 송부 행에 실제 보낼 주소와 그 출처(기본 메일/지정 주소)를 보여 준다. |
| 탭 「通知」 — 「年会費のお知らせ（今月送る分）」 | [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) + [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate) + `useEffectiveStatusOverrides()`, `annualFeeNoticeTargets(clients, effectiveFeeDefinitions(FEE_DEFINITIONS, approvals, asOf), mockNow())`, `recipientOf('notice', ...)`, [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) | 표시/변경: 입회월 2개월 전과 연회비 청구월 초에 보낼 대상(단계, 기준일, 청구월, 금액, 수신 주소, 마지막 발송)을 나열하고, 템플릿 기반 메일 작성기로 안내를 보낸다. |
| 탭 「通知」 — 「送信の記録」 | [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) 중 purpose가 `annual-fee-notice`인 기록 (at, memberNo, subject, to, by) | 표시: 보낸 연회비 안내 메일 이력을 최신순으로 보여 준다. |

## 검색·필터 조건

- 탭 「送付失敗」「領収書」「証明書」「請求書」「通知」 — URL 쿼리 `tab` (기본 `failed`)
- 형제별 영수증: 「月」(오더 orderDate의 연월), 「会員（その月に利用のある会員）」

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 送付先を修正 → 保存して再送 | `useDocumentLogStore.recordAction({kind:'fix-recipient', detail: email})` 기록과 함께 `useContactRecipientsStore.setRecipient(memberNo, 'receipt', email)`로 영수증 송부 주소를 바꾼다 |
| 第2連絡先へ再送 / マイページ通知へ切替 | `useDocumentLogStore.recordAction({rowId, memberNo, kind, by, at})` — 실패 행에 처리 내용을 기록해 미처리 목록에서 뺀다 |
| 兄弟別で発行する | `useReceiptIssueStore.issue({kind:'sibling', memberNo, month, parts, amountYen, ...})` — 아이별 금액으로 나눈 영수증 기록을 만든다(같은 회원·월은 1회) |
| 領収書を発行 (入会金・年会費) | `useReceiptIssueStore.issue({kind:'fee', memberNo, saleId, title, amountYen, ...})` |
| お知らせを送る / もう一度送る | `ContactComposer`를 열어 `useContactLogStore.send(...)`로 연회비 안내 메일 발송 기록을 남긴다(purpose `annual-fee-notice`, targetKey로 중복 판단) |

## 목업 특이사항

- 영수증 요청 [`buildReceiptRequests()`](../../data-catalog/11-datasets.md)와 증명서 요청 [`buildCertificateRequests()`](../../data-catalog/11-datasets.md)는 목업 고정값이며, 송부 실패는 실제 발송 결과가 아니라 '수동 송부이면서 우편이 아님'이라는 조건으로 만들어진다. 실제로는 메일/우편 발송 결과(바운스 등)를 받아야 한다.
- 청구서 목록은 오더·회원 목업과 계산 마스터·쿠폰·발행 설정으로 화면 안에서 매번 계산하며, 탭에는 상한(`INVOICE_TAB_LIMIT`)까지만 나온다. 실제 구현 시 청구서 테이블에서 조회해야 한다.
- 영수증 발행 가능 여부는 입금 소거(`clearedPayments`, `importedClearings`, `differences`)로 판정한다. 잔액이 있으면 발행 불가.
- 처리 기록·영수증 발행·연락 이력·수신 주소 지정은 모두 zustand persist(`biz-document-log`, `biz-receipt-issues`, `biz-contact-log`, `contact-recipients`)로 브라우저에만 저장된다.
- 형제별 영수증은 여러 아이가 함께 이용한 오더를 인원수로 나누고 단수를 첫째에게 몰아준다(화면 문구상 분배 방식은 확인 대기).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 18개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useInvoiceIssuance, useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | useInvoiceIssuance |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `autoClearUndone`, `clearedPayments`, `differences`, `importedClearings` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | biz/AnnualFeeNoticePanel, biz/ManualReceiptPanel, useMasterVersions |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | `records` | `send` | biz/AnnualFeeNoticePanel, biz/ContactComposer, 화면 본체 |
| [`useContactRecipientsStore`](../../data-catalog/10-stores.md#contactrecipientsstate) | `overrides` | `setRecipient` | biz/AnnualFeeNoticePanel, 화면 본체 |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useDocumentLogStore`](../../data-catalog/10-stores.md#documentlogstate) | `actions`, `certificateIssues` | `recordAction` | 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOffSystemSalesStore`](../../data-catalog/10-stores.md#offsystemsalesstate) | `sales` | — | biz/ManualReceiptPanel |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/ManualReceiptPanel, useCouponPipeline, useMasterVersions |
| [`useReceiptIssueStore`](../../data-catalog/10-stores.md#receiptissuestate) | `records` | `issue` | biz/ManualReceiptPanel |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useEffectiveStatusOverrides` | `hooks/data/useClientBridge.ts` | biz/AnnualFeeNoticePanel |

### 엔티티·타입 6개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`DocumentLogInput`](../../data-catalog/07-communication.md#documentloginput) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance)

### 목업 레코드 데이터 11개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | 직접 | `lib/customer-contact.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | 직접 | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 3개

[`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose) · [`DocumentActionKind`](../../code-catalog/07-communication.md#documentactionkind) · [`DocumentKind`](../../code-catalog/07-communication.md#documentkind)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 10개, 라벨·표시용 상수 6개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `ANNUAL_FEE_NOTICE_STAGE_LABEL`, `CLOSING_SETTING_LABEL`¹, `CONTACT_PURPOSE_LABEL`, `DELIVERY_CHANNEL_LABEL`, `DOCUMENT_ACTION_LABEL`, `DOCUMENT_KIND_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>25개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-billing-system.ts` | `withOverlays` | biz/ManualReceiptPanel |
| `lib/biz-invoices.ts` | `InvoiceIssuance` | useInvoiceIssuance |
| `lib/biz-reporting.ts` | `withCertificateIssues` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | biz/AnnualFeeNoticePanel, biz/ManualReceiptPanel |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/contact-recipients.ts` | `CONTACT_PURPOSE_LABEL`, `recipientOf` | biz/AnnualFeeNoticePanel |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/customer-contact.ts` | `CONTACT_TEMPLATES`, `ContactPurpose`, `ContactTemplate`, `lastContactOfTarget`, `renderContactTemplate`, `templateForAnnualFeeStage` | biz/AnnualFeeNoticePanel, biz/ContactComposer |
| `lib/document-log-sources.ts` | `documentLogInvoices`, `documentLogPartsOf` | 화면 본체 |
| `lib/document-log.ts` | `DELIVERY_CHANNEL_LABEL`, `DOCUMENT_KIND_LABEL`, `DocumentKind`, `DocumentLogInput`, `buildDocumentLog`, `countDeliveredDocuments` 외 2 | 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate`, `effectiveFeeDefinitions` | biz/AnnualFeeNoticePanel, useMasterVersions |
| `lib/member-status-bridge.ts` | `applyMemberStatusOverride` | biz/AnnualFeeNoticePanel |
| `lib/membership-fee.ts` | `ANNUAL_FEE_NOTICE_STAGE_LABEL`, `FEE_DEFINITIONS`, `annualFeeNoticeKey`, `annualFeeNoticeTargets` | biz/AnnualFeeNoticePanel |
| `lib/mock-clock.ts` | `mockNow` | biz/AnnualFeeNoticePanel, biz/ManualReceiptPanel, useCouponPipeline 외 2 |
| `lib/mock-data-biz.ts` | `buildCertificateRequests`, `buildReceiptRequests` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | biz/AnnualFeeNoticePanel, biz/ManualReceiptPanel |
| `lib/off-system-sales.ts` | `paidByLabel` | biz/ManualReceiptPanel |
| `lib/order-child-rows.ts` | `childRowsOf`, `isChildCared` | biz/ManualReceiptPanel |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-payers.ts` | `orderPayerSummary` | biz/ManualReceiptPanel |
| `lib/receipt-split.ts` | `feeReceiptRows`, `siblingReceiptParts` | biz/ManualReceiptPanel |

</details>

### 포함 파일

<details><summary>14개</summary>

- `pages/biz/Receipts.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/Toast.tsx`
- `components/biz/ManualReceiptPanel.tsx`
- `components/biz/AnnualFeeNoticePanel.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/useMasterVersions.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useInvoiceIssuance.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `components/biz/ContactComposer.tsx`
- `hooks/url-search-state.ts`

</details>
