# 法人会員管理 — BizCorporates

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/corporates` |
| 화면 파일 | `pages/biz/Corporates.tsx` (`BizCorporates`) |
| URL 쿼리 키 | `filter`, `tab` |
| 포함 파일 | 화면·컴포넌트 18개, 2,042줄 |

## 화면 개요

법인 계약의 조항(상한 연령·형제 예외·입회 승인·계약 기간·청구서 설정·플랜)과 이용자의 계약 범위 초과·상한 연령 판정을 관리하고, 법인 계약 등록·조항 변경 신청·해지·갱신 신청과 법인 계약료의 월별 안분(按分)을 다루는 업무 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 법인 계약 등록 「＋ 法人契約を登録」 / 「CSV で一括登録」 / 「登録の下書き」 | [`CorporateRegistrationInput`](../../data-catalog/04-corporate.md#corporateregistrationinput)(① 「法人・基本契約」 ② 「契約サービス」 ③ 「法人独自の上書き」), `useMasterVersions().priceBooks`, [`useBizCorporateStore.drafts`](../../data-catalog/10-stores.md#bizcorporatestate) ([`CorporateRegistrationDraft`](../../data-catalog/04-corporate.md#corporateregistrationdraft)), CSV 헤더 `CORPORATE_CSV_HEADER` | 입력: 3단계 폼으로 법인 계약을 등록하거나 임시 저장하고, CSV를 붙여 넣어 일괄 등록한다. 저장된 임시본은 목록에서 이어서 편집하거나 버린다. |
| 탭 「契約・上限年齢・契約枠」 — KPI 「契約枠の超過」 + 상한 연령 경고 | `resolveCorporateChecks({baseContracts: buildCorporateContracts(), registered, children: buildCorporateChildren(), approvals, decisions, terminations, month, products: contractServices, feeContracts})` → [`ResolvedCorporateContract`](../../data-catalog/04-corporate.md#resolvedcorporatecontract), `seatOverage` | 집계: 유효한 계약의 계약 범위(枠) 초과 인원 합계와, 판단 대기 중 상한 연령 초과 아동 수를 계산해 경고한다. |
| 법인 계약 표 「契約番号」「法人名」「条項」「法人負担」「利用者 / 枠」「請求」「操作」 | [`ResolvedCorporateContract`](../../data-catalog/04-corporate.md#resolvedcorporatecontract) (contractNo, name, limitAge, siblingExemption, ageEvaluationBasis, approvalRequired, contact, term/nextTerm/renewalGap, issueInvoice, closingDay, addressee, endDate, active, contractService.priceBookIds/costBearersByBook/entitlements, corporateShare), `useMasterVersions().priceOverrides`, 승인 신청 [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) ([`ApprovalRequest`](../../data-catalog/09-system.md#approvalrequest)) | 표시/변경: 계약별 조항 배지(승인 대기 중인 조항 표시 포함), 법인 부담률, 이용자 수 대비 枠과 초과 요금, 해지 예정/종료를 보여 주고, 조항 편집·해지·금액 조건 재신청을 연다. 「請求」는 청구 시스템 화면(`/biz/billing/system?tab=invoices&q=법인명`)으로 이동한다. |
| 갱신 필터와 일괄 신청 (법인 계약 표 상단) | `isRenewalWindow(c, today)`, `isRenewalTarget(c, today)` | 필터/변경: 갱신 시기가 된 계약만 보이게 하고, 다음 기 계약을 한 번에 신청한다. |
| 「会員からの申請」 표 「申請日」「会員」「お子様」「契約先」「プラン」「法人番号」 | `corporateApplicationsOf(COOSYS_CLIENTS, useClientOverlayStore.overlays)` (appliedAt, memberName, mbrno, childName, contractorName, planNames, corporateNumber) | 표시: 회원이 마이페이지 등에서 신청한 법인 소속 신청을 보여 준다. |
| 「判断待ち」 표 「判定」「法人」「会員」「お子様」「年齢 / 上限」「下の兄弟」「アクション」 | `resolved.pending` — 아동 판정(child.childName, childAge, hasYoungerSibling, result: ok/exceeded/exempt-by-sibling)과 갱신 누락 [`RenewalGapCheck`](../../data-catalog/04-corporate.md#renewalgapcheck) | 변경: 연령만으로 결정할 수 없는 아동에 대해 예외 적용(계속) 또는 자격 종료를 기록하고, 계약 기간이 끝났는데 다음 기가 없는 계약은 다음 기 신청으로 이어 준다. |
| 「判断の記録」 / 「自動判定の結果」 | `resolved.decided` ([`useBizCorporateStore.decisions`](../../data-catalog/10-stores.md#bizcorporatestate) 기반, 기록자·일시), `resolved.auto` | 표시/변경: 사람이 내린 판단을 되돌리거나 청구 조정 화면으로 이동할 수 있게 하고, 조항대로 이용 가능하다고 자동 판정된 아동을 나열한다. |
| 「半年以内に利用資格が切れる見込み（事前検知）」 표 「法人」「利用者 / お子さま」「年齢 / 上限」「誕生月」「判定時点」「資格切れ」 | `upcomingBreaches(rows, {today, monthsAhead: 6})` — 아동 childAge·birthMonth와 계약 limitAge·ageEvaluationBasis·siblingExemption | 집계: 앞으로 6개월 안에 상한 연령을 넘어 자격이 끊길 아동과 그 시점을 미리 보여 준다. |
| 「請求書の未ダウンロード（公開から N 日以上）」 | `useCorpInvoiceRows` → `publishedCorpInvoices(rows, useBizPeriodStore.locks, ...)`, `undownloadedCorporates(published, {today, locks, downloads: useCorpInvoiceDownloadStore.downloads, settings: useCorpNoticeStore.settings})`, [`useCorpNoticeStore.sent`](../../data-catalog/10-stores.md#corpnoticestate) | 표시/변경: 법인 마이페이지에 공개됐지만 일정 일수가 지나도록 내려받지 않은 청구서(법인, 이용월, 청구서 번호, 청구액, 공개일, 경과일)를 나열하고 다운로드 독촉 메일을 보낸다. |
| 탭 「契約料の按分」 (`CorporateFeeDemo`) — 「法人契約料の自動按分台帳」 | `useEffectiveCorporateFees()` (contracts: [`CorporateFeeContract`](../../data-catalog/04-corporate.md#corporatefeecontract) contractNo/corpName/annualYen/startMonth/endedMonth, invoiced, settlements), `buildCorporateFeeLedger`, `summarizeCorporateFeeContract`, `toJournalEntries`, [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate)·`differences` | 집계/변경: 선택한 법인의 연간 계약료를 월별로 안분해 계상 완료/예정/반려를 보여 주고(연간 계약료, 계상 대상 월, 계상 총액, 반려액), 회계(V-one)로 넘길 분개를 만든다. 계약료 조건을 편집해 저장한다. |

## 검색·필터 조건

- 탭 「契約・上限年齢・契約枠」「契約料の按分」 — URL 쿼리 `tab` (`contracts` \| `fee`)
- 갱신 대상만 — URL 쿼리 `filter=renewal`
- 법인 계약 표 정렬: 「契約番号」(contractNo), 「法人名」(name), 「法人負担」(corporateShare)
- 계약료 안분: 법인 계약 선택(contractNo)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 登録する / 下書き保存 / 金額の条件を申請 (CorporateRegisterForm) | `useBizCorporateStore.registerCorporate(input, operator, existingContractNos, priceBooks)` / `saveDraft({id, input, rateText}, operator)` / `resubmitRegistrationConditions(input, reason, operator, priceBooks)` — 금액 조건은 승인 신청으로 올라가며 승인 전에는 본인 전액 부담 |
| 取り込む (CSV 一括登録) | `useBizCorporateStore.importCorporatesCsv(csv, operator, existingContractNos, priceBooks, source)` |
| 続ける / 破棄 (下書き) | 임시본으로 등록 폼을 다시 열거나 `useBizCorporateStore.discardDraft(id)` |
| 条項を編集 → 承認を申請 | `useBizCorporateStore.requestTermChanges(contract, draft, reason, operator)` — 조항 변경을 승인 신청으로 올리고 승인 전까지 「承認待ち」 표시 |
| 契約を終了 → 終了を記録 | `useBizCorporateStore.terminateContract(contractNo, endDate, operator, reason)` |
| 次期の契約を申請 / 一括申請 | `useBizCorporateStore.requestNextTerms(targets, month, operator)` — 승인 후 다음 기 기간이 붙는다 |
| 例外を適用（継続） / 資格終了 | `useBizCorporateStore.recordDecision({contractNo, childName, kind, by})`. 자격 종료는 청구 조정 입력(`/biz/adjustments?tab=entry`)으로 이동 |
| 取消 (判断の記録) | `useBizCorporateStore.undoDecision(contractNo, childName, operator)` |
| リマインドを送る / もう一度送る (未ダウンロード) | `ContactComposer`로 메일 작성 후 `useCorpNoticeStore.recordSent([{kind:'download-reminder', contractNo, corpName, month}], operator)` |
| 契約料 편집 → 保存 | `useCorporateFeeStore.save(draft, operator, editingContract)` + `useBizCorporateStore.recordFeeEdit(contract, draft, operator)` |

## 목업 특이사항

- 기본 법인 계약 [`buildCorporateContracts()`](../../data-catalog/11-datasets.md)와 이용 아동 `buildCorporateChildren()`은 목업 고정값이며, 등록·해지·판단·조항 변경 신청은 [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate)(persist `biz-corporates`)에 쌓여 `resolveCorporateChecks`가 화면 안에서 합성한다. 실제로는 법인 계약·조항 이력·판정 결과 테이블이 필요하다.
- 상한 연령·형제 예외·계약 범위 판정은 화면 문구상 「毎日自動で判定」이지만 목업에서는 렌더링 시 `mockNow()` 기준으로 계산한다. 실제 구현 시 일 배치로 판정을 저장해야 한다(추정).
- 조항 변경·다음 기 계약·금액 조건은 [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate)(승인 신청)를 통해서만 반영되며, 승인 전에는 「承認待ち」로 표시된다.
- 법인 계약료 안분([`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate), persist `biz-corporate-fees`)은 연간 계약료를 월할 계상하는 데모이며, 회계 연계는 V-one 분개 표시로 대신한다.
- 청구서 미다운로드 판정 일수와 송신 기록은 청구·경리 화면의 「法人への通知」와 같은 [`useCorpNoticeStore`](../../data-catalog/10-stores.md#corpnoticestate)(persist `corp-notices`)를 공유한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 16개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useEffectiveCorporateContracts, useEffectiveCorporateFees, useMasterVersions 외 1 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `decisions`, `drafts`, `registered`, `registeredOverrides`, `registeredServices`, `terminations` | `discardDraft`, `importCorporatesCsv`, `recordDecision`, `recordFeeEdit`, `registerCorporate`, `requestNextTerms`, `requestTermChanges`, `resubmitRegistrationConditions` 외 3 | biz/CorporateRegisterForm, useEffectiveCorporateContracts, useEffectiveCorporateFees 외 3 |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/CorporateFeeDemo, 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | biz/CorpInvoiceUndownloadedPanel |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences` | — | useEffectiveCorporateFees, biz/CorporateFeeDemo |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useCorpInvoiceRows, useMasterVersions, 화면 본체 |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | — | `send` | biz/ContactComposer |
| [`useCorpInvoiceDownloadStore`](../../data-catalog/10-stores.md#corpinvoicedownloadstate) | `downloads` | — | biz/CorpInvoiceUndownloadedPanel |
| [`useCorpNoticeStore`](../../data-catalog/10-stores.md#corpnoticestate) | `sent`, `settings` | `recordSent` | biz/CorpInvoiceUndownloadedPanel |
| [`useCorporateFeeStore`](../../data-catalog/10-stores.md#corporatefeestate) | `contracts` | `save` | useEffectiveCorporateFees, biz/CorporateFeeDemo, 화면 본체 |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useCorpInvoiceRows, useCouponPipeline, useMasterVersions |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 15개

[`ApprovalRequest`](../../data-catalog/09-system.md#approvalrequest) · [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`CorporateContract`](../../data-catalog/05-billing.md#corporatecontract) · [`CorporateFeeContract`](../../data-catalog/04-corporate.md#corporatefeecontract) · [`CorporateRegistrationDraft`](../../data-catalog/04-corporate.md#corporateregistrationdraft) · [`CorporateRegistrationInput`](../../data-catalog/04-corporate.md#corporateregistrationinput) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`EffectiveCorporateFees`](../../data-catalog/06-master.md#effectivecorporatefees) · [`OrderInvoiceRow`](../../data-catalog/05-billing.md#orderinvoicerow) · [`PriceBook`](../../data-catalog/06-master.md#pricebook) · [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) · [`RenewalGapCheck`](../../data-catalog/04-corporate.md#renewalgapcheck) · [`ResolvedCorporateContract`](../../data-catalog/04-corporate.md#resolvedcorporatecontract)

### 목업 레코드 데이터 14개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | 직접 | `lib/customer-contact.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | 직접 | `lib/service-catalog.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 6개

[`AgeEvaluationBasis`](../../code-catalog/05-billing.md#ageevaluationbasis) · [`AgeLimitResult`](../../code-catalog/05-billing.md#agelimitresult) · [`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose) · [`CorporateTermKey`](../../code-catalog/04-corporate.md#corporatetermkey) · [`EntitlementScope`](../../code-catalog/01-member.md#entitlementscope) · [`PriceBookId`](../../code-catalog/06-master.md#pricebookid)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 12개, 라벨·표시용 상수 8개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `CORPORATE_SELECTABLE_PRICE_BOOKS`, `DEFAULT_BILLING_SETTINGS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `AGE_EVALUATION_BASIS_LABEL`, `AGE_EVALUATION_BASIS_NOTE`, `AGE_LIMIT_LABEL`, `APPROVAL_STATUS_LABEL`, `CHILD_DECISION_LABEL`, `CORPORATE_TERM_LABEL`, `ENTITLEMENT_SCOPE_LABEL`, `SERVICE_TIER_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>30개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/billing-rate.ts` | `PriceOverride` | 화면 본체 |
| `lib/biz-approval.ts` | `APPROVAL_STATUS_LABEL`, `ApprovalRequest` | 화면 본체 |
| `lib/biz-billing-system.ts` | `withOverlays` | useCorpInvoiceRows |
| `lib/biz-calendar.ts` | `toDateKey` | biz/CorpInvoiceUndownloadedPanel |
| `lib/biz-invoices.ts` | `OrderInvoiceRow`, `buildOrderInvoices` | useCorpInvoiceRows |
| `lib/biz-membership.ts` | `AGE_EVALUATION_BASIS_LABEL`, `AGE_EVALUATION_BASIS_NOTE`, `AGE_LIMIT_LABEL`, `AgeEvaluationBasis`, `AgeLimitResult`, `CorporateContract` 외 3 | biz/CorporateRegisterForm, useEffectiveCorporateContracts, 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | useCorpInvoiceRows |
| `lib/contract-term.ts` | `formatTerm` | 화면 본체 |
| `lib/corp-contract-fee.ts` | `CONTRACT_MONTHS`, `CorporateFeeContract`, `buildCorporateFeeLedger`, `contractFeeChargeOf`, `contractFeePaymentKey`, `summarizeCorporateFeeContract` 외 1 | biz/CorporateFeeDemo |
| `lib/corp-invoice-reminder.ts` | `corpInvoiceReminderKey`, `lastCorpInvoiceReminder`, `publishedCorpInvoices`, `undownloadedCorporates` | biz/CorpInvoiceUndownloadedPanel |
| `lib/corp-portal.ts` | `corpIssuesInvoice` | biz/CorpInvoiceUndownloadedPanel, useCorpInvoiceRows |
| `lib/corporate-applications.ts` | `corporateApplicationsOf` | 화면 본체 |
| `lib/corporate-registration.ts` | `CORPORATE_CSV_HEADER`, `CORPORATE_SELECTABLE_PRICE_BOOKS`, `CorporateRegistrationInput`, `RateOverrideInput`, `RegistrationRateText`, `registrationApprovalOf` 외 2 | biz/CorporateRegisterForm, 화면 본체 |
| `lib/corporate-terms.ts` | `CHILD_DECISION_LABEL`, `CORPORATE_TERM_LABEL`, `CorporateTermKey`, `MONTH_END_CLOSING_DAY`, `RenewalGapCheck`, `ResolvedCorporateContract` 외 8 | biz/CorporateRegisterForm, useEffectiveCorporateContracts, 화면 본체 |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/customer-contact.ts` | `CONTACT_TEMPLATES`, `ContactPurpose`, `ContactTemplate`, `renderContactTemplate` | biz/ContactComposer, biz/CorpInvoiceUndownloadedPanel |
| `lib/effective-corporate-fees.ts` | `EffectiveCorporateFees`, `corporateFeesOf` | useEffectiveCorporateFees |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/mock-clock.ts` | `mockNow` | biz/CorpInvoiceUndownloadedPanel, biz/CorporateRegisterForm, useCorpInvoiceRows 외 4 |
| `lib/mock-data-biz.ts` | `buildCorporateChildren`, `buildCorporateContracts` | useEffectiveCorporateContracts, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS` | useCorpInvoiceRows, 화면 본체 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/person-model.ts` | `ENTITLEMENT_SCOPE_LABEL`, `EntitlementScope` | biz/CorporateRegisterForm |
| `lib/product-catalog.ts` | `costSummaryOf` | 화면 본체 |
| `lib/product-master.ts` | `formatProductEntitlement` | 화면 본체 |
| `lib/service-catalog.ts` | `PriceBook`, `PriceBookId`, `SERVICE_CATEGORIES` | biz/CorporateRegisterForm, 화면 본체 |

</details>

### 포함 파일

<details><summary>18개</summary>

- `pages/biz/Corporates.tsx`
- `components/common/DataTable.tsx`
- `components/common/SortableTh.tsx`
- `components/common/Toast.tsx`
- `hooks/useSortableTable.ts`
- `hooks/useUrlSearchState.ts`
- `pages/biz/CorporateFeeDemo.tsx`
- `hooks/useMasterVersions.ts`
- `components/biz/CorporateRegisterForm.tsx`
- `components/biz/CorpInvoiceUndownloadedPanel.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`
- `hooks/useEffectiveCorporateFees.ts`
- `hooks/useCorpInvoiceRows.ts`
- `hooks/useEffectiveCorporateContracts.ts`
- `components/biz/ContactComposer.tsx`
- `hooks/useCouponPipeline.ts`

</details>
