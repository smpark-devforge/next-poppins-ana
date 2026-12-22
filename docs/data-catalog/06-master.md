# 서비스·요금 마스터 (マスタ)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

서비스 계층·상품·요금표·옵션·오더 종별·쿠폰·자치체 등 마스터 데이터와 그 유효 버전 계산을 다룹니다.

- 핵심 엔티티 **25개** · 기타 타입 22개 · 코드값(열거형) 19개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [PriceBook](#pricebook) | 8 | 업무관리 | PRICE_BOOKS(6) | `price_books` | `lib/service-catalog.ts` |
| [CalcMasters](#calcmasters) | 9 | 코디네이트 | buildCalcMasters() | — | `lib/calc-masters.ts` |
| [CostBearerRule](#costbearerrule) | 6 | 업무관리 | COST_METHOD_LABEL(4) | — | `lib/product-master.ts` |
| [EndTimeOption](#endtimeoption) | 2 | 공통UI | buildEndTimeOptions() | — | `lib/time-options.ts` |
| [ProductRow](#productrow) | 25 | 업무관리 | PRODUCT_ROWS | `contract_service_templates` | `lib/product-master.ts` |
| [BasePriceRow](#basepricerow) | 17 | — | BASE_PRICES(10) | `prices` | `lib/master/base-price.ts` |
| [CatalogRow](#catalogrow) | 8 | — | buildCatalogRows() | — | `lib/product-catalog.ts` |
| [ContractFormDef](#contractformdef) | 3 | — | CONTRACT_FORMS(4) | — | `lib/service-hierarchy.ts` |
| [CouponMasterRow](#couponmasterrow) | 5 | — | COUPON_MASTER_ROWS(58) | — | `lib/master/master-types.ts` |
| [KyotakuWardRule](#kyotakuwardrule) | 4 | — | KYOTAKU_WARD_RULES(6) | — | `lib/service-rules.ts` |
| [MemberServiceType](#memberservicetype) | 9 | — | MEMBER_SERVICE_TYPES(18) | — | `lib/service-hierarchy.ts` |
| [MunicipalityMasterRow](#municipalitymasterrow) | 24 | — | MUNICIPALITY_MASTER_ROWS(7) | — | `lib/master/master-types.ts` |
| [OptionMasterRow](#optionmasterrow) | 11 | — | OPTION_MASTER_ROWS(24) | — | `lib/master/master-types.ts` |
| [OrderTypeMasterRow](#ordertypemasterrow) | 9 | — | ORDER_TYPE_MASTER_ROWS(730) | — | `lib/master/master-types.ts` |
| [PriceBookRates](#pricebookrates) | 3 | — | — | — | `lib/service-catalog.ts` |
| [ProductEntitlement](#productentitlement) | 5 | — | — | — | `lib/product-master.ts` |
| [PsTariffRegistration](#pstariffregistration) | 7 | — | PS_TARIFF_REGISTRATIONS(1) | — | `lib/tariff-control.ts` |
| [ServiceCategoryRow](#servicecategoryrow) | 3 | — | SERVICE_CATEGORIES(4) | — | `lib/service-catalog.ts` |
| [ServiceCompany](#servicecompany) | 3 | — | SERVICE_COMPANIES(2) | — | `lib/service-hierarchy.ts` |
| [ServiceDivision](#servicedivision) | 4 | — | SERVICE_DIVISIONS(2) | — | `lib/service-hierarchy.ts` |
| [ServiceDivisionRow](#servicedivisionrow) | 3 | — | — | — | `lib/master/order-type-master.ts` |
| [ServiceMiddleCategory](#servicemiddlecategory) | 4 | — | SERVICE_MIDDLE_CATEGORIES(8) | — | `lib/service-hierarchy.ts` |
| [ServicePlan](#serviceplan) | 9 | — | SERVICE_PLANS(10) | — | `lib/master/service-plan.ts` |
| [ServiceRules](#servicerules) | 10 | — | SERVICE_RULES_BY_CODE(3) | — | `lib/service-rules.ts` |
| [WorkAttribute](#workattribute) | 12 | — | WORK_ATTRIBUTES(5) | `work_attributes` | `lib/work-attribute-master.ts` |

## 핵심 엔티티 상세

### PriceBook

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-catalog.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 2개, 데이터 계층 참조 8개 |
| 목업 데이터 | `PRICE_BOOKS` (6건) @ `lib/service-catalog.ts` |
| 차기 DB 후보 (추정) | `price_books` — 일치 컬럼: valid_from, valid_to |
| 참조 엔티티 | [PriceBookRates](#pricebookrates) |
| 피참조 | [ResolveBillingRateParams](05-billing.md#resolvebillingrateparams), [CalcMasters](#calcmasters), [BillingBaseParams](03-order.md#billingbaseparams) |
| ID로 피참조 (추정) | [PriceOverride](05-billing.md#priceoverride).priceBookId, [CooSysOrder](03-order.md#coosysorder).priceBookId — [관계 목록](12-relations.md#pricebook-id) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `PriceBookId` | ● |  |
| `category` |  | `ServiceCategoryCode = 'nanny' / 'housekeeping' / 'care' / 'nursing'` | ● |  |
| `label` |  | `string` | ● |  |
| `rates` |  | `PriceBookRates` |  |  |
| `legacyPriceCode` |  | `ServiceCategory` |  |  |
| `validFrom` | 有効開始日 | `string` | ● | DB `price_books.valid_from` |
| `validTo` | 有効終了日 | `string` |  | DB `price_books.valid_to` |
| `source` |  | `'kjnkin' \| 'dummy'` | ● |  |

### CalcMasters

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/calc-masters.ts` |
| 사용 화면(앱) | 코디네이트 — UI 파일 1개, 데이터 계층 참조 27개 |
| 목업 데이터 | `buildCalcMasters()` @ `lib/effective-masters.ts` |
| 참조 엔티티 | [ProductRow](#productrow), [WorkAttribute](#workattribute), [PriceBook](#pricebook), [PriceOverride](05-billing.md#priceoverride), [CorpContract](03-order.md#corpcontract), [SeatOverageCharge](05-billing.md#seatoveragecharge), [SubsidyRate](04-corporate.md#subsidyrate) |
| 피참조 | [JournalSummaryInput](05-billing.md#journalsummaryinput), [MunicipalDraftsInput](04-corporate.md#municipaldraftsinput) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `products` |  | `readonly ProductRow[]` |  |  |
| `attributes` |  | `readonly WorkAttribute[]` |  |  |
| `priceBooks` |  | `readonly PriceBook[]` |  |  |
| `priceOverrides` |  | `readonly PriceOverride[]` |  |  |
| `corpContracts` |  | `readonly CorpContract[]` |  |  |
| `corporateBilling` |  | `Readonly<Record<string, { closingDay?: number; addressee?: string; seatOverage?: SeatOverageCharge }>>` |  |  |
| `monthlyCapLedger` |  | `Readonly<Record<string, number>>` |  |  |
| `corpLeaves` |  | `Readonly<Record<string, { contractNo: string; leaveDate: string }>>` |  |  |
| `subsidyRates` |  | `readonly SubsidyRate[]` |  |  |

### CostBearerRule

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/product-master.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 6개 |
| 목업 데이터 | `COST_METHOD_LABEL` (4건) @ `lib/product-master.ts` |
| 피참조 | [ApprovalRequest](09-system.md#approvalrequest), [PlanContract](04-corporate.md#plancontract), [ProductRow](#productrow) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `kind` |  | `'個人' \| '法人' \| '自治体' \| '施設'` | ● |  |
| `name` |  | `string` | ● |  |
| `ratePercent` |  | `number` | ● |  |
| `capAmount` | 上限金額 | `number` |  | DB 사전 `cap_amount` |
| `method` |  | `'rate' \| 'unit_rate' \| 'cap_full' \| 'remainder'` |  |  |
| `unitRateYen` |  | `number` |  |  |

### EndTimeOption

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/time-options.ts` |
| 사용 화면(앱) | 공통UI — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildEndTimeOptions()` @ `lib/time-options.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `time` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |

### ProductRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/product-master.ts` |
| 사용 화면(앱) | 업무관리 — UI 파일 1개, 데이터 계층 참조 13개 |
| 목업 데이터 | `PRODUCT_ROWS` @ `lib/product-master.ts` |
| 상태 저장소 | `useBizCorporateStore` (localStorage: `biz-corporates`) |
| 차기 DB 후보 (추정) | `contract_service_templates` — 일치 컬럼: title, default_price_book_id, membership_required, contract_form, accounting_category, customer_label, valid_from, valid_to, legacy_code |
| 참조 엔티티 | [CostBearerRule](#costbearerrule), [EligibilityRule](#eligibilityrule), [ProductEntitlement](#productentitlement), [ContractBillingRules](04-corporate.md#contractbillingrules) |
| 피참조 | [CalcMasters](#calcmasters), [CorporateRegistration](04-corporate.md#corporateregistration), [CorporateContractWithService](04-corporate.md#corporatecontractwithservice), [ResolveCorporateInput](04-corporate.md#resolvecorporateinput), [CalcMastersState](#calcmastersstate), [CatalogRow](#catalogrow) |
| ID 참조 (추정) | `divisionCode` → [ServiceDivision](#servicedivision).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `productId` |  | `string` | ● |  |
| `title` | 社内名 | `string` | ● | DB `contract_service_templates.title` |
| `divisionCode` 🔗 [ServiceDivision](#servicedivision).code | 事業コード | `'childcare' \| 'silver'` | ● | DB 사전 `division_code` |
| `middleCategory` |  | `ServiceMiddleCategoryCode = 'individual' / 'nonmember' / 'corporate' / 'municipal' / 'hotel' / 'group-childcare' / 'charter' / 'operational'` | ● |  |
| `contractorKind` |  | `'個人' \| '法人'` | ● |  |
| `contractorName` |  | `string` | ● |  |
| `costBearers` |  | `CostBearerRule[]` | ● |  |
| `availableServices` |  | `string[]` | ● |  |
| `eligibility` | 適用資格条件 | `EligibilityRule` |  | DB 사전 `eligibility` |
| `assignRestrictions` |  | `string[]` |  |  |
| `priceBookIds` |  | `PriceBookId[]` | ● |  |
| `defaultPriceBookId` | 既定料金表ID | `PriceBookId` |  | DB `contract_service_templates.default_price_book_id` |
| `membershipRequired` | 会員限定フラグ | `boolean` | ● | DB `contract_service_templates.membership_required` |
| `contractForm` | 契約形態区分 | `ContractForm = 'individual' / 'corporate' / 'municipal' / 'facility'` | ● | DB `contract_service_templates.contract_form` |
| `accountingCategory` | 会計報告区分 | `AccountingCategory = '会員' / '法人' / '支援事業' / '施設' / 'その他'` | ● | DB `contract_service_templates.accounting_category` |
| `customerLabel` | お客様向け表示名 | `string` |  | DB `contract_service_templates.customer_label` |
| `program` |  | `string` |  |  |
| `entitlements` |  | `ProductEntitlement[]` | ● |  |
| `accountingCompany` |  | `AccountingCompany = 'family-care' / 'professional'` |  |  |
| `billingRules` |  | `ContractBillingRules` |  |  |
| `facilityIds` |  | `string[]` |  |  |
| `costBearersByBook` |  | `Partial<Record<PriceBookId, CostBearerRule[]>>` |  |  |
| `validFrom` | 有効開始日 | `string` | ● | DB `contract_service_templates.valid_from` |
| `validTo` | 有効終了日 | `string` |  | DB `contract_service_templates.valid_to` |
| `legacyCode` | 旧コード | `string` |  | DB `contract_service_templates.legacy_code` |

### BasePriceRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/base-price.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `BASE_PRICES` (10건) @ `lib/master/base-price.ts` |
| 차기 DB 후보 (추정) | `prices` — 일치 컬럼: valid_from, valid_to, billing_increment_minutes, rounding, tax_inclusion |
| ID 참조 (추정) | `planId` → [ServicePlan](#serviceplan).planId |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `basePriceId` |  | `string` | ● |  |
| `planId` 🔗 [ServicePlan](#serviceplan).planId |  | `ServicePlanId` | ● |  |
| `validFrom` | 有効開始日 | `string` | ● | DB `prices.valid_from` |
| `validTo` | 有効終了日 | `string` |  | DB `prices.valid_to` |
| `method` |  | `'hourly' \| 'inherit' \| 'municipal-hourly' \| 'contract-only'` | ● |  |
| `baseYenPerHour` |  | `number` |  |  |
| `extensionYenPerHour` |  | `number` |  |  |
| `minimumMinutes` |  | `number` |  |  |
| `inheritFrom` |  | `ServicePlanId` |  |  |
| `municipalYenPerHour` |  | `number` |  |  |
| `memberYenPerHour` |  | `number` |  |  |
| `memberYenPerHourByTier` |  | `Partial<Record<IncomeTier, number>>` |  |  |
| `monthlyCap` |  | `{ yen?: number; hours?: number; per: 'household' \| 'child' }` |  |  |
| `billingIncrementMinutes` | 課金単位分数 | `number` | ● | DB `prices.billing_increment_minutes` |
| `rounding` | 端数処理方法 | `'ceil'` | ● | DB `prices.rounding` |
| `taxInclusion` | 税込区分 | `'inclusive' \| 'exclusive'` | ● | DB `prices.tax_inclusion` |
| `source` |  | `'kjnkin' \| 'dummy'` | ● |  |

### CatalogRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/product-catalog.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildCatalogRows()` @ `lib/product-catalog.ts` |
| 참조 엔티티 | [ProductRow](#productrow) |
| ID 참조 (추정) | `memberTypeCode` → [MemberServiceType](#memberservicetype).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `contractorLabel` |  | `string` | ● |  |
| `costSummary` |  | `string` | ● |  |
| `eligibilityLabel` |  | `string` |  |  |
| `memberTypeCode` 🔗 [MemberServiceType](#memberservicetype).code |  | `string` |  |  |
| `product` |  | `ProductRow` |  |  |
| `middleCategoryName` |  | `string` | ● |  |

### ContractFormDef

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `CONTRACT_FORMS` (4건) @ `lib/service-hierarchy.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `ContractForm = 'individual' / 'corporate' / 'municipal' / 'facility'` | ● |  |
| `name` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |

### CouponMasterRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `COUPON_MASTER_ROWS` (58건) @ `lib/master/coupon-master.generated.ts` |
| ID로 피참조 (추정) | [CouponSuggestion](03-order.md#couponsuggestion).cpnId — [관계 목록](12-relations.md#couponmasterrow-cpnid) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `cpnId` |  | `number` | ● |  |
| `name` |  | `string` | ● |  |
| `amount` |  | `number` | ● |  |
| `electronic` |  | `boolean` | ● |  |
| `note` | 備考 | `string \| null` | ● | DB 사전 `note` |

### KyotakuWardRule

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-rules.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `KYOTAKU_WARD_RULES` (6건) @ `lib/service-rules.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `ward` |  | `string` | ● |  |
| `capacity` | 定員数 | `number \| null` | ● | DB 사전 `capacity` |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `provisional` |  | `true` | ● |  |

### MemberServiceType

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `MEMBER_SERVICE_TYPES` (18건) @ `lib/service-hierarchy.ts` |
| ID 참조 (추정) | `divisionCode` → [ServiceDivision](#servicedivision).code |
| ID로 피참조 (추정) | [ServiceRequest](01-member.md#servicerequest).memberTypeCode, [ContractServiceLine](01-member.md#contractserviceline).memberTypeCode, [MemberAppServiceDef](01-member.md#memberappservicedef).memberTypeCode, [ChildContract](03-order.md#childcontract).memberTypeCode, [RegularOrder](03-order.md#regularorder).memberTypeCode, [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow).memberTypeCode, [CatalogRow](#catalogrow).memberTypeCode — [관계 목록](12-relations.md#memberservicetype-code) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `divisionCode` 🔗 [ServiceDivision](#servicedivision).code | 事業コード | `string` | ● | DB 사전 `division_code` |
| `middleCategory` |  | `ServiceMiddleCategoryCode = 'individual' / 'nonmember' / 'corporate' / 'municipal' / 'hotel' / 'group-childcare' / 'charter' / 'operational'` | ● |  |
| `contractHolder` |  | `ContractHolder = 'individual' / 'corporate' / 'municipal' / 'nonmember'` | ● |  |
| `orderCategories` |  | `string[]` | ● |  |
| `matchingPolicy` |  | `MatchingPolicy = 'coordinator' / 'quick'` | ● |  |
| `legacyServiceCategory` |  | `ServiceCategory` | ● |  |
| `requiredQualifications` |  | `string[]` |  |  |

### MunicipalityMasterRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 4개 |
| 목업 데이터 | `MUNICIPALITY_MASTER_ROWS` (7건) @ `lib/master/municipality-master.generated.ts` |
| ID로 피참조 (추정) | [Contractor](04-corporate.md#contractor).municipalityCode, [ChildContract](03-order.md#childcontract).municipalityCode, [MunicipalInvoiceDraft](04-corporate.md#municipalinvoicedraft).municipalityCode, [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow).municipalityCode, [SubsidyRate](04-corporate.md#subsidyrate).municipalityCode — [관계 목록](12-relations.md#municipalitymasterrow-code) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `municipalityName` |  | `string` | ● |  |
| `businessCode` |  | `'kyotaku' \| 'tokyo-bs'` | ● |  |
| `businessName` |  | `string` | ● |  |
| `addressee` |  | `string` | ● |  |
| `department` | 部署名 | `string` | ● | DB 사전 `department` |
| `address` |  | `string` | ● |  |
| `contactName` |  | `string` | ● |  |
| `vendorCode` |  | `string` | ● |  |
| `formType` |  | `string` | ● |  |
| `closeDay` | 締め日 | `number` | ● | DB 사전 `close_day` |
| `submissionMethod` | 提出方法 | `'郵送' \| '電子'` | ● | DB 사전 `submission_method` |
| `paymentCycle` | 払込周期区分 | `'毎月' \| '半期' \| '年3回' \| '3か月毎' \| '交付後一括'` | ● | DB 사전 `payment_cycle` |
| `capacity` | 定員数 | `number \| null` | ● | DB 사전 `capacity` |
| `capacityFromOctober` |  | `number \| null` | ● |  |
| `requiresHealthCheck` |  | `boolean` | ● |  |
| `healthCheckSubsidy` |  | `boolean` | ● |  |
| `travelSubsidy` |  | `boolean` | ● |  |
| `extensionRule` |  | `string` | ● |  |
| `attachmentRequirements` |  | `string` | ● |  |
| `offerNotice` |  | `string` | ● |  |
| `graduationRule` |  | `string` | ● |  |
| `includeCancelled` |  | `boolean` | ● |  |
| `provisional` |  | `true` | ● |  |

### OptionMasterRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `OPTION_MASTER_ROWS` (24건) @ `lib/master/option-master.generated.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `optCode` |  | `number` | ● |  |
| `name` |  | `string` | ● |  |
| `unitQty` |  | `number` | ● |  |
| `unitKind` | 単位区分 | `OptionUnitKind = 'count' / 'hour'` | ● | DB 사전 `unit_kind` |
| `business` |  | `string` | ● |  |
| `inputLimit` |  | `string \| null` | ● |  |
| `discountable` |  | `boolean \| null` | ● |  |
| `mypageVisibility` |  | `MypageVisibility = '0' / '1' / '2' / '3'` | ● |  |
| `mypageVisibilityLabel` |  | `string` | ● |  |
| `taxKind` | 現行税区分 | `TaxKind = '課税' / '非課税' / 'null'` | ● | DB 사전 `tax_kind` |
| `taxInclusion` | 税込区分 | `'内税' \| '外税'` | ● | DB 사전 `tax_inclusion` |

### OrderTypeMasterRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `ORDER_TYPE_MASTER_ROWS` (730건) @ `lib/master/order-type-master.generated.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `srvkbn` | 現行サービス区分コード | `string` | ● | DB 사전 `srvkbn` |
| `srvName` |  | `string` | ● |  |
| `odrcl` | 現行オーダー種別コード | `string` | ● | DB 사전 `odrcl` |
| `name` |  | `string` | ● |  |
| `displayName` |  | `string \| null` | ● |  |
| `taxKind` | 現行税区分 | `TaxKind = '課税' / '非課税' / 'null'` | ● | DB 사전 `tax_kind` |
| `attr` |  | `OrderTypeAttr = '通常' / '支払固定' / '宿泊'` | ● |  |
| `medicalDeduction` | 医療費控除対象フラグ | `'対象外' \| '控除対象' \| null` | ● | DB 사전 `medical_deduction` |
| `visible` |  | `boolean` | ● |  |

### PriceBookRates

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-catalog.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 피참조 | [PriceOverride](05-billing.md#priceoverride), [PriceBook](#pricebook) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `requnikin` | 基本単価（円/時） | `number` | ● | 화면 `master-versions.ts` |
| `requniextkin` | 延長単価（円/時） | `number` | ● | 화면 `master-versions.ts` |
| `baspaytm` | 最低時間（分） | `number` | ● | 화면 `master-versions.ts` |

### ProductEntitlement

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/product-master.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 5개 |
| 피참조 | [ApprovalRequest](09-system.md#approvalrequest), [EntitlementUsage](04-corporate.md#entitlementusage), [PlanContract](04-corporate.md#plancontract), [ProductRow](#productrow) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `tier` |  | `ServiceTier` |  |  |
| `unit` |  | `'hours' \| 'amount' \| 'count'` | ● |  |
| `granted` | 付与数 | `number` | ● | DB 사전 `granted` |
| `scope` |  | `EntitlementScope = 'corporate' / 'employee' / 'child'` | ● |  |
| `period` |  | `'year' \| 'month'` | ● |  |

### PsTariffRegistration

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/tariff-control.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `PS_TARIFF_REGISTRATIONS` (1건) @ `lib/tariff-control.ts` |
| 피참조 | [ControlInput](09-system.md#controlinput), [TariffControlException](#tariffcontrolexception) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `targetKey` |  | `string` | ● |  |
| `targetLabel` |  | `string` | ● |  |
| `field` |  | `string` | ● |  |
| `value` |  | `string` | ● |  |
| `appliedAt` |  | `string` | ● |  |
| `appliedBy` | 充当者 | `string` | ● | DB 사전 `applied_by` |

### ServiceCategoryRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-catalog.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `SERVICE_CATEGORIES` (4건) @ `lib/service-catalog.ts` |
| ID 참조 (추정) | `divisionCode` → [ServiceDivision](#servicedivision).code |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `ServiceCategoryCode = 'nanny' / 'housekeeping' / 'care' / 'nursing'` | ● |  |
| `label` |  | `string` | ● |  |
| `divisionCode` 🔗 [ServiceDivision](#servicedivision).code | 事業コード | `'childcare' \| 'silver'` | ● | DB 사전 `division_code` |

### ServiceCompany

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SERVICE_COMPANIES` (2건) @ `lib/service-hierarchy.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `shortName` | サービス略称 | `string` | ● | DB 사전 `short_name` |

### ServiceDivision

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SERVICE_DIVISIONS` (2건) @ `lib/service-hierarchy.ts` |
| ID로 피참조 (추정) | [ProductRow](#productrow).divisionCode, [ServiceCategoryRow](#servicecategoryrow).divisionCode, [MemberServiceType](#memberservicetype).divisionCode — [관계 목록](12-relations.md#servicedivision-code) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `companyCode` |  | `string` | ● |  |
| `customerName` | お客様向け事業名 | `string` | ● | DB 사전 `customer_name` |

### ServiceDivisionRow

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/order-type-master.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `srvkbn` | 現行サービス区分コード | `string` | ● | DB 사전 `srvkbn` |
| `name` |  | `string` | ● |  |
| `business` |  | `'BS' \| 'S'` | ● |  |

### ServiceMiddleCategory

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `SERVICE_MIDDLE_CATEGORIES` (8건) @ `lib/service-hierarchy.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `ServiceMiddleCategoryCode = 'individual' / 'nonmember' / 'corporate' / 'municipal' / 'hotel' / 'group-childcare' / 'charter' / 'operational'` | ● |  |
| `name` |  | `string` | ● |  |
| `note` | 備考 | `string` |  | DB 사전 `note` |
| `isOperational` |  | `boolean` |  |  |

### ServicePlan

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/master/service-plan.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `SERVICE_PLANS` (10건) @ `lib/master/service-plan.ts` |
| ID로 피참조 (추정) | [BasePriceRow](#basepricerow).planId, [PlanContract](04-corporate.md#plancontract).planId — [관계 목록](12-relations.md#serviceplan-planid) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `planId` |  | `ServicePlanId` | ● |  |
| `categoryCode` | 質問分類コード | `PlanCategoryCode` | ● | DB 사전 `category_code` |
| `name` |  | `string` | ● |  |
| `pricedBy` |  | `'poppins' \| 'municipality'` | ● |  |
| `membershipRequired` | 会員限定フラグ | `boolean` | ● | DB 사전 `membership_required` |
| `legacyPriceCode` |  | `ServiceCategory` |  |  |
| `sortOrder` | 表示順 | `number` | ● | DB 사전 `sort_order` |
| `validFrom` | 有効開始日 | `string` | ● | DB 사전 `valid_from` |
| `validTo` | 有効終了日 | `string` |  | DB 사전 `valid_to` |

### ServiceRules

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/service-rules.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `SERVICE_RULES_BY_CODE` (3건) @ `lib/service-rules.ts` |
| 참조 엔티티 | [ServiceHoursRule](#servicehoursrule), [BookingDeadlineRule](#bookingdeadlinerule), [UsageCap](#usagecap) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `provisional` |  | `boolean` | ● |  |
| `source` |  | `string` | ● |  |
| `serviceHours` |  | `ServiceHoursRule` |  |  |
| `bookingDeadline` |  | `BookingDeadlineRule` |  |  |
| `maxChildrenPerOrder` |  | `{ limit: number; jointCareException?: boolean }` |  |  |
| `usageCap` |  | `UsageCap` |  |  |
| `shortCertification` |  | `UsageCap` |  |  |
| `careContentRule` |  | `{ disallowedAlone: string[]; label: string }` |  |  |
| `requiredDocument` |  | `{ name: string; note: string }` |  |  |
| `selfServiceLock` |  | `boolean` |  |  |

### WorkAttribute

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 13개 |
| 목업 데이터 | `WORK_ATTRIBUTES` (5건) @ `lib/work-attribute-master.ts` |
| 차기 DB 후보 (추정) | `work_attributes` — 일치 컬럼: customer_effect, worker_effect |
| 참조 엔티티 | [AttributeEffect](#attributeeffect) |
| 피참조 | [ResolveBillingRateParams](05-billing.md#resolvebillingrateparams), [CalcMasters](#calcmasters), [MemberCancelInput](01-member.md#membercancelinput), [PaySlipSource](02-nanny.md#payslipsource), [BillingBaseParams](03-order.md#billingbaseparams), [PayoutSummaryInput](05-billing.md#payoutsummaryinput) |
| ID 참조 (추정) | `rewardCode` → [RewardKind](05-billing.md#rewardkind).rewardCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `kind` |  | `WorkAttributeKind = 'detail' / 'option' / 'surcharge' / 'deduction'` | ● |  |
| `entryPlace` |  | `WorkAttributeEntryPlace = 'intake' / 'result' / 'cancel' / 'off-order'` | ● |  |
| `customerEffect` | お客様効果区分 | `AttributeEffect` |  | DB `work_attributes.customer_effect` |
| `workerEffect` | 提供者効果区分 | `AttributeEffect` |  | DB `work_attributes.worker_effect` |
| `taxKind` | 現行税区分 | `TaxKind = '課税' / '非課税' / 'null'` | ● | DB 사전 `tax_kind` |
| `legacyOrderCategory` |  | `string` |  |  |
| `legacyOrderTypeCodes` |  | `string[]` |  |  |
| `legacyOptionCode` |  | `number` |  |  |
| `rewardCode` 🔗 [RewardKind](05-billing.md#rewardkind).rewardCode | 報酬種別コード | `string` |  | DB 사전 `reward_code` |
| `source` |  | `'transcribed' \| 'dummy' \| 'hearing-2026-11-06'` | ● |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="attributeeffect"></a>AttributeEffect | unit, value | — | `lib/work-attribute-master.ts` |
| <a id="bookingdeadlinerule"></a>BookingDeadlineRule | daysBefore, time, label | — | `lib/service-rules.ts` |
| <a id="calcmastersstate"></a>CalcMastersState | approvals, registeredServices, registeredOverrides, registeredContracts, memberOrders, overlays, clientOverlays, registeredClients, leaves | — | `lib/effective-masters.ts` |
| <a id="childdocumentexpiry"></a>ChildDocumentExpiry | usrno, name, documentName, doc | — | `lib/service-rules.ts` |
| <a id="contractlike"></a>ContractLike | memberTypeCode, remainingHours? | — | `lib/service-hierarchy.ts` |
| <a id="corpbillingsplit"></a>CorpBillingSplit | percent, name, unitRateYen? | — | `lib/product-cost.ts` |
| <a id="corporatefeesources"></a>CorporateFeeSources | stored, approvals, registered, terminations, cleared, differences | — | `lib/effective-corporate-fees.ts` |
| <a id="documentexpiry"></a>DocumentExpiry | expiresOn, state, monthsLeft | — | `lib/service-rules.ts` |
| <a id="effectivecorporatefees"></a>EffectiveCorporateFees | contracts, invoiced, settlements | — | `lib/effective-corporate-fees.ts` |
| <a id="effectivepricingrow"></a>EffectivePricingRow | key, branchCode, branchName, bookId, bookLabel, categoryLabel, requnikin, requniextkin, baspaytm, revised | — | `lib/effective-pricing.ts` |
| <a id="eligibilityrule"></a>EligibilityRule | label, kind | — | `lib/product-master.ts` |
| <a id="fourlayerpath"></a>FourLayerPath | companyName, categoryName, serviceName, orderTypeName? | — | `lib/service-hierarchy.ts` |
| <a id="masterversion"></a>MasterVersion | kind, code, field, value, effectiveFrom, effectiveTo? | — | `lib/master-versions.ts` |
| <a id="ordertypesoptions"></a>OrderTypesOptions | forIntake? | — | `lib/master/order-type-master.ts` |
| <a id="resolvedbaseprice"></a>ResolvedBasePrice | requestedPlanId | — | `lib/master/base-price.ts` |
| <a id="servicecategoryfilteroption"></a>ServiceCategoryFilterOption | value, label | — | `lib/service-category-filter.ts` |
| <a id="servicehierarchypath"></a>ServiceHierarchyPath | companyShortName, divisionName, divisionCustomerName, middleName, typeName | — | `lib/service-hierarchy.ts` |
| <a id="servicehoursrule"></a>ServiceHoursRule | days, start, end, label | — | `lib/service-rules.ts` |
| <a id="tariffcontrolexception"></a>TariffControlException | registration, approvedValue?, approvalId? | — | `lib/tariff-control.ts` |
| <a id="travelfeeinput"></a>TravelFeeInput | billing, confirmedCandidate?, memberCourse, schoolAge? | — | `lib/travel-fee.ts` |
| <a id="travelminutes"></a>TravelMinutes | minutes, label, source | — | `lib/travel-minutes.ts` |
| <a id="usagecap"></a>UsageCap | hours, per, perDay? | — | `lib/service-rules.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="accountingcategory"></a>AccountingCategory | `会員` / `法人` / `支援事業` / `施設` / `その他` | `lib/product-master.ts` |
| <a id="contractform"></a>ContractForm | `individual` / `corporate` / `municipal` / `facility` | `lib/service-hierarchy.ts` |
| <a id="contractholder"></a>ContractHolder | `individual` / `corporate` / `municipal` / `nonmember` | `lib/service-hierarchy.ts` |
| <a id="incometier"></a>IncomeTier | `T1` / `T2` / `T3` / `T4` | `lib/master/base-price.ts` |
| <a id="masterversionkind"></a>MasterVersionKind | `dunning` / `journal` / `reward` / `contract-service` / `work-attribute` / `membership-fee` / `price-book` / `price-override` / `corporate-term` / `subsidy-rate` | `lib/master-versions.ts` |
| <a id="matchingpolicy"></a>MatchingPolicy | `coordinator` / `quick` | `lib/service-hierarchy.ts` |
| <a id="mypagevisibility"></a>MypageVisibility | `0` / `1` / `2` / `3` | `lib/master/master-types.ts` |
| <a id="optionunitkind"></a>OptionUnitKind | `count` / `hour` | `lib/master/master-types.ts` |
| <a id="ordertypeattr"></a>OrderTypeAttr | `通常` / `支払固定` / `宿泊` | `lib/master/master-types.ts` |
| <a id="pricebookid"></a>PriceBookId | `premium` / `standard` / `trial-visitor` / `corp-standard` / `hotel` / `event` / `program` / `hk-course` / `hk-plus` | `lib/service-catalog.ts` |
| <a id="servicecategorycode"></a>ServiceCategoryCode | `nanny` / `housekeeping` / `care` / `nursing` | `lib/service-catalog.ts` |
| <a id="servicemiddlecategorycode"></a>ServiceMiddleCategoryCode | `individual` / `nonmember` / `corporate` / `municipal` / `hotel` / `group-childcare` / `charter` / `operational` | `lib/service-hierarchy.ts` |
| <a id="serviceplanid"></a>ServicePlanId | `premium` / `standard` / `trial-visitor` / `support-standard` / `tokyo-taiki` / `taito-attaka` / `municipal-custom` / `kyotaku` / `hk-course` / `hk-plus` | `lib/master/service-plan.ts` |
| <a id="taxkind"></a>TaxKind | `課税` / `非課税` / `null` | `lib/master/master-types.ts` |
| <a id="travelfeebilling"></a>TravelFeeBilling | `actual` / `fixed` / `none` | `lib/travel-fee.ts` |
| <a id="travelfeetaxkbn"></a>TravelFeeTaxKbn | `課税` / `非課税` | `lib/travel-fee.ts` |
| <a id="usagecapcertification"></a>UsageCapCertification | `standard` / `short` | `lib/service-rules.ts` |
| <a id="workattributeentryplace"></a>WorkAttributeEntryPlace | `intake` / `result` / `cancel` / `off-order` | `lib/work-attribute-master.ts` |
| <a id="workattributekind"></a>WorkAttributeKind | `detail` / `option` / `surcharge` / `deduction` | `lib/work-attribute-master.ts` |
