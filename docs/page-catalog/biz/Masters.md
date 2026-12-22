# マスタ・お知らせ管理 — BizMasters

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/masters` |
| 화면 파일 | `pages/biz/Masters.tsx` (`BizMasters`) |
| URL 쿼리 키 | `tab` |
| 포함 파일 | 화면·컴포넌트 15개, 1,885줄 |

## 화면 개요

업무 관리 앱의 자동 처리를 움직이는 마스터(서비스 구분·플랜·요금·계약 서비스·실적 속성·회비·보수·독촉·분개 매핑·자치체 등)를 탭별로 조회하고, 버전(版) 추가를 승인 신청하며, 공지 게재·입금 통지·다이렉트 검지어를 설정하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 공통: 버전 열 「版」 + 버전 추가 폼 「新しい版を追加」 (「項目」「効力発生日」「有効終了日」「理由」) | `useMasterVersions()` (승인 요청 [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate)를 기준일 `asOf`에 적용한 유효 마스터), `pendingMasterVersions(approvals, kind, code)`, [`MasterVersionKind`](../../code-catalog/06-master.md#masterversionkind), [`MASTER_VERSION_FIELDS`](../../data-catalog/11-datasets.md), 행별 현재값 `current` | 변경: 각 마스터 행에서 「版を追加」로 항목·새 값·효력 발생일·종료일·이유를 넣어 승인 신청한다. 승인 대기 중인 버전은 「承認待ち」 배지로 표시하고, 승인되면 효력 발생일부터 유효 마스터에 반영된다. |
| 탭 「マスタ更新・お知らせ」 (tasks) | [`buildMasterTasks()`](../../data-catalog/11-datasets.md) ([`MasterTask`](../../data-catalog/05-billing.md#mastertask) name, system, timing, note) | 표시: 현행 kintone 등에서 하던 마스터 갱신·공지 작업 목록(작업·시스템·타이밍·비고)을 보여 준다. |
| 탭 「お知らせ」 (notices) — `NoticePostingPanel` | [`useNoticeStore.notices`](../../data-catalog/10-stores.md#noticestate) → `noticesForBizDesk` ([`PostedNotice`](../../data-catalog/07-communication.md#postednotice) id, audience/staffAudience, title, important, attachments, startDate, endDate, postedBy), [`NoticeAudience`](../../code-catalog/07-communication.md#noticeaudience), `noticePhaseOf` → [`NoticePhase`](../../code-catalog/07-communication.md#noticephase), `noticeRequestCount`, 첨부 `useNoticeAttachmentObjectUrls` | 입력/표시: 수신처([`NOTICE_AUDIENCE_LABEL`](../../data-catalog/11-datasets.md))·제목·본문·중요·게재 기간으로 공지를 게재하거나 임시 저장하고, 게재 목록에 단계(게재 전/중/종료 등)와 CDN 게재 의뢰 건수를 보인다. |
| 탭 「サービス区分」 (service-categories) | [`SERVICE_CATEGORIES`](../../data-catalog/11-datasets.md) (code, label, divisionCode), 유효 `priceBooks`(category별 label), [`SERVICE_PLANS`](../../data-catalog/11-datasets.md) 중 categoryCode=support | 표시: 서비스 구분별 사업(チャイルドケア/シルバーケア)과 연결된 요금 플랜을 나열하고, 지원 사업(support) 행을 별도로 붙인다. 읽기 전용. |
| 탭 「サービスプラン」 (service-plans) | [`SERVICE_PLANS`](../../data-catalog/11-datasets.md) (planId, name, categoryCode, pricedBy, membershipRequired, validFrom) | 표시: 플랜별 구분·요금 결정 주체(자치체/ポピンズ)·회원 자격 필요 여부·유효 시작일. 읽기 전용. |
| 탭 「料金プラン」 (price-books) | 유효 `priceBooks` (id, label, category, rates.requnikin/requniextkin/baspaytm, legacyPriceCode, validFrom/validTo, source), [`MEMBER_COURSE_PRICE_BOOKS`](../../data-catalog/11-datasets.md), [`SERVICE_CATEGORY_LABEL`](../../data-catalog/11-datasets.md) | 변경: 기본 단가·연장 단가·최저 시간·구 요금 코드·유효 기간을 표시하고, 단가가 있는 플랜만 버전 추가(`price-book`)로 단가·종료일을 바꾼다. 승인 후 청구 명세·청구서·분개 단가에 반영. |
| 탭 「単価の上書き」 (price-overrides) | 유효 `priceOverrides` (code, branchName, corpContractNo, detailCode, priceBookId, factor, rates, validFrom/validTo) | 변경: 지사·법인 계약 번호·세목 조건으로 플랜 단가를 덮어쓰는 예외를 보여 주고 버전 추가(`price-override`)로 단가·배율·종료일을 바꾼다. |
| 탭 「契約者」 (contractors) | [`CONTRACTORS`](../../data-catalog/11-datasets.md) (contractorId, name, kind, corpContractNo, billing.issueInvoice/closingDay/addressee), [`PLAN_CONTRACTS`](../../data-catalog/11-datasets.md)(contractorId→planId) | 표시: 계약자(개인/법인/자치체)별 계약 플랜과 청구 설정(청구서 발행·마감일·수신명). 읽기 전용. |
| 탭 「料金・条件設定」 (contract-services) | 유효 `contractServices` ([`ProductRow`](../../data-catalog/06-master.md#productrow) productId, title, priceBookIds, contractorKind/contractorName, eligibility, costBearers([`CostBearerRule`](../../data-catalog/06-master.md#costbearerrule)), costBearersByBook, entitlements, billingRules, validFrom/validTo), `costSummaryOf`, `formatProductEntitlement`, `formatBillingRules` | 변경: 계약처별 계약 서비스의 비용 부담·이용 범위·청구 룰·유효 기간을 보여 주고, 버전 추가(`contract-service`)로 부담률·이용 범위·플랜별 스폰서 비율 등을 바꾼다. 승인 후 신규 오더의 비용 부담 미리보기·청구서 안분에 반영. |
| 탭 「施設」 (facilities) | [`FACILITIES`](../../data-catalog/11-datasets.md) (facilityId, name, facilityType, contractorId, addressee), [`CONTRACTORS`](../../data-catalog/11-datasets.md) | 표시: 계약자 아래 시설과 시설 앞 청구의 수신명. 읽기 전용. |
| 탭 「実績属性」 (work-attributes) | 유효 `workAttributes` ([`WorkAttribute`](../../data-catalog/06-master.md#workattribute) code, kind([`WORK_ATTRIBUTE_KINDS`](../../code-catalog/06-master.md#work-attribute-kinds)), label, entryPlace, customerEffect, workerEffect, taxKind, source) | 변경: 종류(공제/할증/옵션 등)별로 정렬해 고객·내니 효과와 과세·출처를 보여 주고, 버전 추가(`work-attribute`)로 효과 값·입력 장소를 바꾼다. |
| 탭 「会費」 (membership-fees) | 유효 `feeDefinitions` (code, label, cycle([`FEE_CYCLE_LABEL`](../../data-catalog/11-datasets.md)), appliesTo, tier, amountYen, validFrom/validTo) | 변경: 회비 주기·적용 대상(회원 자격/서비스 등급)·금액·유효 기간을 보여 주고 버전 추가(`membership-fee`)로 금액·종료일을 바꾼다. |
| 탭 「報酬ルール」 (rewards) | 유효 `rewardKinds` (rewardCode, category, name, condition, note, amount, period, evidence, origin, source), `xlsxRewardKinds()` | 변경: 원본 xlsx 보수 종류를 구분·조건·금액·근거 유형과 출처(원본대로/원본 대조 대기/추가)로 보여 주고, 버전 추가(`reward`)로 금액을 바꾼다. 대조 대기 건수를 경고로 표시. |
| 탭 「督促・休会ルール」 (dunning) | 유효 `dunningRules` (code, name, overdueDays, action([`DUNNING_ACTION_LABEL`](../../data-catalog/11-datasets.md)), note) | 변경: 기일 초과 일수별 독촉 메일·전화 리스트·강제 휴회 룰을 보여 주고, 버전 추가(`dunning`)로 기일 초과 일수를 바꾼다. 승인 후 회수 화면 판정에 반영. |
| 탭 「仕訳マッピング」 (journal) | 유효 `journalMappings` (code, side, category([`SalesCategory`](../../code-catalog/05-billing.md#salescategory)/[`PayableCategory`](../../code-catalog/05-billing.md#payablecategory)), payer([`PAYER_LABEL`](../../data-catalog/11-datasets.md)), taxKbn, account, subAccount, source, effectiveFrom) | 변경: 매출(売掛)/지급(買掛) 종별·부담자별 계정과목(가치)을 보여 주고, 버전 추가(`journal`)로 계정과목·보조과목을 바꾼다. |
| 탭 「通知設定」 (notifications) — `PaymentNotificationSettings` | [`usePaymentNotificationStore.preferences`](../../data-catalog/10-stores.md#paymentnotificationstate) ([`PaymentNotificationPreferences`](../../data-catalog/05-billing.md#paymentnotificationpreferences) portalEnabled, recipientName, emailEnabled, email), [`usePaymentNotificationStore.notifications`](../../data-catalog/10-stores.md#paymentnotificationstate) (deliveries channel/destination) | 입력: 입금 통지 경로(포털/메일)와 수신처를 설정하고, 최근 6건의 입금 통지 배신 이력을 표시한다. |
| 탭 「区・自治体」 (municipalities) — `MunicipalityMasterPanel` | [`MUNICIPALITY_MASTER_ROWS`](../../data-catalog/11-datasets.md) (municipalityName, businessName, vendorCode, addressee, formType, closeDay, paymentCycle, extensionRule 등), [`useMunicipalityContractStore.cancelledSubsidySettings`](../../data-catalog/10-stores.md#municipalitycontractstate)/`overrides`, 유효 `subsidyRates`([`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) fiscalYear, 자치체 부담, 고객 부담 기준, 월 상한), [`buildMunicipalReceivables`](../../data-catalog/11-datasets.md), [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)의 자녀 계약 | 변경: 구·사업을 골라 청구 조건을 보고, 캔슬 보상분 조성 청구 포함 여부·조성 단가(버전 추가/행 추가 [`SubsidyProgram`](../../code-catalog/04-corporate.md#subsidyprogram) 승인 신청)·자녀 계약별 청구처 자치체를 설정한다. |
| 탭 「ダイレクト検知語」 (direct-words) — `DirectModerationWordsPanel` | [`useDirectModerationWordsStore.words`](../../data-catalog/10-stores.md#directmoderationwordsstate) (초기값 [`DEFAULT_DIRECT_MODERATION_WORDS`](../../data-catalog/11-datasets.md)) | 변경: 직접 거래 유도 검지어를 추가·삭제·초기화한다. 탭 라벨에 단어 수를 표시. |

## 검색·필터 조건

- 탭 선택 — URL 쿼리 `tab` (기본 tasks, 17개 탭)
- 「区・事業を確認」 — 구·자치체 탭에서 대상 자치체 사업 선택([`MUNICIPALITY_MASTER_ROWS.code`](../../data-catalog/11-datasets.md), 화면 내 상태)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 版を追加 → 承認を申請 | `useBizApprovalStore.submit(masterVersionRequest({ kind, code, field, value, effectiveFrom, effectiveTo }, 현재값, reason, operator))` — `validateMasterVersion` 통과 시 승인 요청 등록(승인 전에는 마스터 불변) |
| 助成単価 「行を追加」 → 承認を申請 | `useBizApprovalStore.submit(...)` — kind `subsidy-rate`, field `row`로 구×연도×제도 단가 행 추가를 신청 |
| お知らせ 「掲載する」/「下書き保存」 | `useNoticeStore.post({ audience, title, body, startDate, endDate, important, status, postedBy, postedAt })` — `validateNoticeInput` 통과 시 등록 |
| 掲載する (목록 행, CDN 의뢰 등) | `useNoticeStore.publish(id, operator, at)` — 게재 의뢰·임시 저장 공지를 게재 상태로 |
| 通知設定を保存 | `usePaymentNotificationStore.updatePreferences(draft)` — 경로 미선택·수신처 공란이면 비활성 |
| キャンセル補償分の助成請求 체크 | `useMunicipalityContractStore.setIncludeCancelled(code, checked)` (고정 제외 사업은 변경 불가) |
| 請求先の区・自治体 선택 (자녀 계약 행) | `useMunicipalityContractStore.setMunicipality(usrno, memberTypeCode, code)` |
| 検知語を追加 / 削除 / 초기화 | [`useDirectModerationWordsStore.addWord`](../../data-catalog/10-stores.md#directmoderationwordsstate) / `removeWord` / `reset` |

## 목업 특이사항

- 서비스 구분·서비스 플랜·계약자·시설 탭은 [`SERVICE_CATEGORIES`](../../data-catalog/11-datasets.md)/[`SERVICE_PLANS`](../../data-catalog/11-datasets.md)/[`CONTRACTORS`](../../data-catalog/11-datasets.md)/[`FACILITIES`](../../data-catalog/11-datasets.md) 상수를 그대로 보여 주는 읽기 전용이다. 나머지 버전 관리 마스터는 상수([`DUNNING_RULES`](../../data-catalog/11-datasets.md), [`JOURNAL_MAPPINGS`](../../data-catalog/11-datasets.md), [`REWARD_KINDS`](../../data-catalog/11-datasets.md), [`PRODUCT_ROWS`](../../data-catalog/11-datasets.md), [`WORK_ATTRIBUTES`](../../data-catalog/11-datasets.md), [`FEE_DEFINITIONS`](../../data-catalog/11-datasets.md), [`PRICE_BOOKS`](../../data-catalog/11-datasets.md), [`PRICE_OVERRIDES`](../../data-catalog/11-datasets.md), [`SUBSIDY_RATES`](../../data-catalog/11-datasets.md))에 승인된 버전을 `resolveMasterVersions`로 덮어써 만든다(`lib/effective-masters`).
- 실제 구현 시 각 마스터 테이블과 별도로 '버전(효력 발생일·종료일·승인 상태)' 이력 테이블과 승인 워크플로가 필요하다. 기준일 `asOf`는 `mockNow()`에서 계산된다.
- 계약 서비스·단가·자치체 조건 등 다수 값이 화면 문구대로 더미/가치(要確認, 未回収, 値未確定, 原本突合待ち)이며 실제 자료로 교체 예정이다.
- 다이렉트 검지어는 sessionStorage persist(`direct-moderation-words`)라 브라우저 세션 한정이다.
- 작업 목록 [`buildMasterTasks()`](../../data-catalog/11-datasets.md)는 현행 업무(kintone 기반)를 정리한 하드코딩 목록이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 12개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `submit` | biz/MasterVersionForm, biz/SubsidyRateRowForm, useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | biz/MunicipalityMasterPanel, biz/NoticePostingPanel, 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useDirectModerationWordsStore`](../../data-catalog/10-stores.md#directmoderationwordsstate) | `words` | `addWord`, `removeWord`, `reset` | biz/DirectModerationWordsPanel, 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions |
| [`useMunicipalityContractStore`](../../data-catalog/10-stores.md#municipalitycontractstate) | `cancelledSubsidySettings`, `overrides` | `setIncludeCancelled`, `setMunicipality` | biz/MunicipalityMasterPanel |
| [`useNoticeStore`](../../data-catalog/10-stores.md#noticestate) | `notices` | `post`, `publish` | biz/NoticePostingPanel |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | useMasterVersions |
| [`usePaymentNotificationStore`](../../data-catalog/10-stores.md#paymentnotificationstate) | `notifications`, `preferences` | `updatePreferences` | biz/PaymentNotificationPanel |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |

### 엔티티·타입 6개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`CostBearerRule`](../../data-catalog/06-master.md#costbearerrule) · [`PaymentNotificationPreferences`](../../data-catalog/05-billing.md#paymentnotificationpreferences) · [`PostedNotice`](../../data-catalog/07-communication.md#postednotice) · [`ProductRow`](../../data-catalog/06-master.md#productrow) · [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate)

### 목업 레코드 데이터 15개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | 직접 | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FACILITIES` | 2 | [`Facility`](../../data-catalog/04-corporate.md#facility) | 직접 | `lib/master/facility.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | 직접 | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | 직접 | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | 직접 | `lib/service-catalog.ts` |
| `SERVICE_PLANS` | 10 | [`ServicePlan`](../../data-catalog/06-master.md#serviceplan) | 직접 | `lib/master/service-plan.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | 직접 | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 9개

[`MasterVersionKind`](../../code-catalog/06-master.md#masterversionkind) · [`NoticeAudience`](../../code-catalog/07-communication.md#noticeaudience) · [`NoticePhase`](../../code-catalog/07-communication.md#noticephase) · [`NoticeStatus`](../../code-catalog/07-communication.md#noticestatus) · [`PayableCategory`](../../code-catalog/05-billing.md#payablecategory) · [`PriceBookId`](../../code-catalog/06-master.md#pricebookid) · [`SalesCategory`](../../code-catalog/05-billing.md#salescategory) · [`SubsidyProgram`](../../code-catalog/04-corporate.md#subsidyprogram) · [`WORK_ATTRIBUTE_KINDS`](../../code-catalog/06-master.md#work-attribute-kinds)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 16개, 라벨·표시용 상수 19개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `MASTER_VERSION_FIELDS`, `MEMBER_COURSE_PRICE_BOOKS`, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NANNY_NOTICE_TAB_DEFINITIONS`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `WORK_ATTRIBUTE_KINDS`

**라벨·표시용**: `COST_METHOD_LABEL`, `DUNNING_ACTION_LABEL`, `ENTITLEMENT_SCOPE_LABEL`¹, `ENTRY_PLACE_LABEL`, `FACILITY_TYPE_LABEL`, `FEE_CYCLE_LABEL`, `INTEGRATION_KIND_LABEL`¹, `MASTER_VERSION_KIND_LABEL`, `NOTICE_AUDIENCE_LABEL`, `NOTICE_PHASE_LABEL`, `PAYABLE_CATEGORY_LABEL`, `PAYER_LABEL`, `REWARD_CATEGORY_LABEL`, `REWARD_EVIDENCE_LABEL`, `SALES_CATEGORY_LABEL`, `SERVICE_CATEGORY_LABEL`, `SERVICE_TIER_LABEL`, `SUBSIDY_PROGRAM_LABEL`, `WORK_ATTRIBUTE_KIND_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>31개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-dunning.ts` | `DUNNING_ACTION_LABEL` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/closing-progress.ts` | `formatClosingDateTime` | biz/NoticePostingPanel |
| `lib/contract-billing-rules.ts` | `formatBillingRules` | 화면 본체 |
| `lib/date-range-picker.ts` | `todayIsoOf` | biz/NoticePostingPanel |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/journal-mapping.ts` | `PAYABLE_CATEGORY_LABEL`, `PayableCategory`, `SALES_CATEGORY_LABEL`, `SalesCategory` | 화면 본체 |
| `lib/master-versions.ts` | `MASTER_VERSION_FIELDS`, `MASTER_VERSION_KIND_LABEL`, `MasterVersionKind`, `asOfDate`, `fieldLabelOf`, `masterVersionRequest` 외 4 | biz/MasterVersionForm, biz/MunicipalityMasterPanel, biz/SubsidyRateRowForm 외 2 |
| `lib/master/contractor.ts` | `CONTRACTORS` | 화면 본체 |
| `lib/master/facility.ts` | `FACILITIES`, `FACILITY_TYPE_LABEL` | 화면 본체 |
| `lib/master/municipality-master.ts` | `MUNICIPALITY_MASTER_ROWS`, `attachmentLabels`, `capacityLabel`, `isMunicipalMemberType`, `municipalitiesFor`, `municipalityContractKey` | biz/MunicipalityMasterPanel |
| `lib/master/plan-contract.ts` | `PLAN_CONTRACTS` | 화면 본체 |
| `lib/master/service-plan.ts` | `SERVICE_PLANS` | 화면 본체 |
| `lib/membership-fee.ts` | `FEE_CYCLE_LABEL` | 화면 본체 |
| `lib/mock-clock.ts` | `mockNow` | biz/NoticePostingPanel, useMasterVersions |
| `lib/mock-data-biz.ts` | `buildMasterTasks` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS`, `SERVICE_CATEGORY_LABEL` | biz/MunicipalityMasterPanel, 화면 본체 |
| `lib/municipal-receivable.ts` | `buildMunicipalReceivables` | biz/MunicipalityMasterPanel |
| `lib/municipal-share.ts` | `CANCEL_COMPENSATION_FIXED_OFF_NOTE`, `isCancelCompensationFixedOffBusiness`, `isNoMunicipalClaim` | biz/MunicipalityMasterPanel |
| `lib/notice-attachments.ts` | `readNoticeAttachmentBlobs` | useNoticeAttachmentObjectUrls |
| `lib/notice-posting.ts` | `NOTICE_AUDIENCE_LABEL`, `NOTICE_PHASE_LABEL`, `NoticeAudience`, `NoticePhase`, `NoticeStatus`, `PostedNotice` 외 6 | biz/NoticePostingPanel |
| `lib/payer-split.ts` | `PAYER_LABEL` | 화면 본체 |
| `lib/payment-notification.ts` | `PaymentNotificationPreferences`, `paymentNotificationSummary` | biz/PaymentNotificationPanel |
| `lib/product-catalog.ts` | `costSummaryOf` | 화면 본체 |
| `lib/product-master.ts` | `COST_METHOD_LABEL`, `CostBearerRule`, `ProductRow`, `SERVICE_TIER_LABEL`, `formatProductEntitlement` | 화면 본체 |
| `lib/reward-master.ts` | `REWARD_CATEGORY_LABEL`, `REWARD_EVIDENCE_LABEL`, `formatRewardAmount`, `xlsxRewardKinds` | 화면 본체 |
| `lib/service-catalog.ts` | `MEMBER_COURSE_PRICE_BOOKS`, `PriceBookId`, `SERVICE_CATEGORIES`, `findPriceBook` | 화면 본체 |
| `lib/service-hierarchy.ts` | `findMemberServiceType` | biz/MunicipalityMasterPanel |
| `lib/subsidy-rate.ts` | `SUBSIDY_PROGRAM_LABEL`, `SUBSIDY_RATES`, `SubsidyProgram`, `SubsidyRate`, `fiscalYearOf`, `parseSubsidyRateRow` 외 2 | biz/MunicipalityMasterPanel, biz/SubsidyRateRowForm |
| `lib/work-attribute-master.ts` | `ENTRY_PLACE_LABEL`, `WORK_ATTRIBUTE_KINDS`, `WORK_ATTRIBUTE_KIND_LABEL`, `formatAttributeEffect` | 화면 본체 |

</details>

### 포함 파일

<details><summary>15개</summary>

- `pages/biz/Masters.tsx`
- `components/common/Toast.tsx`
- `components/biz/MasterVersionForm.tsx`
- `hooks/useMasterVersions.ts`
- `components/common/DataTable.tsx`
- `hooks/useUrlSearchState.ts`
- `components/biz/PaymentNotificationPanel.tsx`
- `components/biz/MunicipalityMasterPanel.tsx`
- `components/biz/DirectModerationWordsPanel.tsx`
- `components/biz/NoticePostingPanel.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `hooks/url-search-state.ts`
- `components/biz/SubsidyRateRowForm.tsx`
- `hooks/useNoticeAttachmentObjectUrls.ts`

</details>
