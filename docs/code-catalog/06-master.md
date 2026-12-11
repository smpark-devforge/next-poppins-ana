# 코드 카탈로그 — 서비스·요금 마스터 (マスタ)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **41개** (열거형 19 · 상수 배열 3 · 인라인 19) · 라벨 있음 10 · DB CHECK 후보 있음 7

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [AccountingCategory](#accountingcategory) | 열거형 타입 | 会員, 法人, 支援事業, 施設, その他 |  | — |
| [ContractForm](#contractform) | 열거형 타입 | individual, corporate, municipal, facility |  | — |
| [ContractHolder](#contractholder) | 열거형 타입 | individual, corporate, municipal, nonmember |  | — |
| [IncomeTier](#incometier) | 열거형 타입 | T1, T2, T3, T4 |  | — |
| [MasterVersionKind](#masterversionkind) | 열거형 타입 | dunning, journal, reward, contract-service, work-attribute, membership-fee … (10) | ○ | — |
| [MatchingPolicy](#matchingpolicy) | 열거형 타입 | coordinator, quick |  | — |
| [MypageVisibility](#mypagevisibility) | 열거형 타입 | 0, 1, 2, 3 | ○ | — |
| [OptionUnitKind](#optionunitkind) | 열거형 타입 | count, hour |  | `options.unit_kind` |
| [OrderTypeAttr](#ordertypeattr) | 열거형 타입 | 通常, 支払固定, 宿泊 |  | — |
| [PriceBookId](#pricebookid) | 열거형 타입 | premium, standard, trial-visitor, corp-standard, hotel, event … (9) |  | — |
| [ServiceCategoryCode](#servicecategorycode) | 열거형 타입 | nanny, housekeeping, care, nursing |  | — |
| [ServiceMiddleCategoryCode](#servicemiddlecategorycode) | 열거형 타입 | individual, nonmember, corporate, municipal, hotel, group-childcare … (8) | ○ | — |
| [ServicePlanId](#serviceplanid) | 열거형 타입 | premium, standard, trial-visitor, support-standard, tokyo-taiki, taito-attaka … (10) |  | — |
| [TaxKind](#taxkind) | 열거형 타입 | 課税, 非課税 |  | — |
| [TravelFeeBilling](#travelfeebilling) | 열거형 타입 | actual, fixed, none | ○ | — |
| [TravelFeeTaxKbn](#travelfeetaxkbn) | 열거형 타입 | 課税, 非課税 |  | — |
| [UsageCapCertification](#usagecapcertification) | 열거형 타입 | standard, short |  | — |
| [WorkAttributeEntryPlace](#workattributeentryplace) | 열거형 타입 | intake, result, cancel, off-order | ○ | — |
| [WorkAttributeKind](#workattributekind) | 열거형 타입 | detail, option, surcharge, deduction | ○ | `work_attributes.attribute_kind` |
| [ENTITLEMENT_SCOPE_VALUES](#entitlement-scope-values) | 상수 배열 | corporate, employee, child | ○ | — |
| [ENTRY_PLACE_VALUES](#entry-place-values) | 상수 배열 | intake, result, cancel, off-order | ○ | — |
| [WORK_ATTRIBUTE_KINDS](#work-attribute-kinds) | 상수 배열 | detail, option, surcharge, deduction | ○ | `work_attributes.attribute_kind` |
| [AttributeEffect.unit](#inline-attributeeffect-unit) | 인라인(필드 직접 정의) | perHour, perTime, percentOfBase |  | — |
| [BasePriceRow.method](#inline-basepricerow-method) | 인라인(필드 직접 정의) | hourly, inherit, municipal-hourly, contract-only |  | — |
| [BasePriceRow.source](#inline-basepricerow-source) | 인라인(필드 직접 정의) | kjnkin, dummy |  | — |
| [BasePriceRow.taxInclusion](#inline-basepricerow-taxinclusion) | 인라인(필드 직접 정의) | inclusive, exclusive |  | `fee_prices.tax_inclusion` |
| [CostBearerRule.kind](#inline-costbearerrule-kind) | 인라인(필드 직접 정의) | 個人, 法人, 自治体, 施設 |  | — |
| [CostBearerRule.method](#inline-costbearerrule-method) | 인라인(필드 직접 정의) | rate, unit_rate, cap_full, remainder |  | `subsidy_rules.method` |
| [DocumentExpiry.state](#inline-documentexpiry-state) | 인라인(필드 직접 정의) | expired, expiring, ok |  | — |
| [EligibilityRule.kind](#inline-eligibilityrule-kind) | 인라인(필드 직접 정의) | address-tokyo, self-declared |  | — |
| [MunicipalityMasterRow.businessCode](#inline-municipalitymasterrow-businesscode) | 인라인(필드 직접 정의) | kyotaku, tokyo-bs |  | — |
| [MunicipalityMasterRow.paymentCycle](#inline-municipalitymasterrow-paymentcycle) | 인라인(필드 직접 정의) | 毎月, 半期, 年3回, 3か月毎, 交付後一括 |  | — |
| [MunicipalityMasterRow.submissionMethod](#inline-municipalitymasterrow-submissionmethod) | 인라인(필드 직접 정의) | 郵送, 電子 |  | — |
| [OptionMasterRow.taxInclusion](#inline-optionmasterrow-taxinclusion) | 인라인(필드 직접 정의) | 内税, 外税 |  | — |
| [OrderTypeMasterRow.medicalDeduction](#inline-ordertypemasterrow-medicaldeduction) | 인라인(필드 직접 정의) | 対象外, 控除対象 |  | — |
| [ProductEntitlement.period](#inline-productentitlement-period) | 인라인(필드 직접 정의) | year, month |  | `entitlements.limit_period` |
| [ProductEntitlement.unit](#inline-productentitlement-unit) | 인라인(필드 직접 정의) | hours, amount, count | ○ | `entitlements.unit` |
| [ProductRow.contractorKind](#inline-productrow-contractorkind) | 인라인(필드 직접 정의) | 個人, 法人 |  | — |
| [ProductRow.divisionCode](#inline-productrow-divisioncode) | 인라인(필드 직접 정의) | childcare, silver |  | — |
| [ServiceDivisionRow.business](#inline-servicedivisionrow-business) | 인라인(필드 직접 정의) | BS, S |  | — |
| [WorkAttribute.source](#inline-workattribute-source) | 인라인(필드 직접 정의) | transcribed, dummy, hearing-2026-11-06 |  | — |

## 상세

<a id="accountingcategory"></a>

### AccountingCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 5 |
| 사용 필드 | [PlanContract](../data-catalog/04-corporate.md#plancontract).accountingCategory, [ProductRow](../data-catalog/06-master.md#productrow).accountingCategory |

| 코드값 |
|---|
| `会員` |
| `法人` |
| `支援事業` |
| `施設` |
| `その他` |

<a id="contractform"></a>

### ContractForm

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 값 수 | 4 |
| 사용 필드 | [ProductRow](../data-catalog/06-master.md#productrow).contractForm, [ContractFormDef](../data-catalog/06-master.md#contractformdef).code |

| 코드값 |
|---|
| `individual` |
| `corporate` |
| `municipal` |
| `facility` |

<a id="contractholder"></a>

### ContractHolder

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 값 수 | 4 |
| 사용 필드 | [MemberServiceType](../data-catalog/06-master.md#memberservicetype).contractHolder |

| 코드값 |
|---|
| `individual` |
| `corporate` |
| `municipal` |
| `nonmember` |

<a id="incometier"></a>

### IncomeTier

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/base-price.ts` |
| 값 수 | 4 |
| 사용 필드 | [BasePriceRow](../data-catalog/06-master.md#basepricerow).memberYenPerHourByTier |

| 코드값 |
|---|
| `T1` |
| `T2` |
| `T3` |
| `T4` |

<a id="masterversionkind"></a>

### MasterVersionKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master-versions.ts` |
| 값 수 | 10 |
| 사용 필드 | [MasterVersion](../data-catalog/06-master.md#masterversion).kind |
| 라벨 맵 | `MASTER_VERSION_KIND_LABEL` @ `lib/master-versions.ts` |

| 코드값 | 표시명 (MASTER_VERSION_KIND_LABEL) |
|---|---|
| `dunning` | 督促・休会ルール |
| `journal` | 仕訳マッピング |
| `reward` | 報酬ルール |
| `contract-service` | 契約サービス |
| `work-attribute` | 実績属性 |
| `membership-fee` | 会費 |
| `price-book` | 料金プラン |
| `price-override` | 単価の上書き |
| `corporate-term` | 法人契約の契約期間 |
| `subsidy-rate` | 助成単価 |

<a id="matchingpolicy"></a>

### MatchingPolicy

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 값 수 | 2 |
| 사용 필드 | [MemberServiceType](../data-catalog/06-master.md#memberservicetype).matchingPolicy |

| 코드값 |
|---|
| `coordinator` |
| `quick` |

<a id="mypagevisibility"></a>

### MypageVisibility

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 4 |
| 사용 필드 | [OptionMasterRow](../data-catalog/06-master.md#optionmasterrow).mypageVisibility |
| 라벨 맵 | `MYPAGE_VISIBILITY_LABEL` @ `lib/master/option-master.ts` |

| 코드값 | 표시명 (MYPAGE_VISIBILITY_LABEL) |
|---|---|
| `0` | 表示なし |
| `1` | スタンダードのみ |
| `2` | プレミアムのみ |
| `3` | スタンダード・プレミアム |

<a id="optionunitkind"></a>

### OptionUnitKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [OptionMasterRow](../data-catalog/06-master.md#optionmasterrow).unitKind |
| 차기 DB CHECK 후보 (추정) | `options.unit_kind` (単位区分) — 일치 2/2, 유사도 1 |

| 코드값 | DB(options.unit_kind) |
|---|---|
| `count` | ○ |
| `hour` | ○ |

<a id="ordertypeattr"></a>

### OrderTypeAttr

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderTypeMasterRow](../data-catalog/06-master.md#ordertypemasterrow).attr |

| 코드값 |
|---|
| `通常` |
| `支払固定` |
| `宿泊` |

<a id="pricebookid"></a>

### PriceBookId

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-catalog.ts` |
| 값 수 | 9 |
| 사용 필드 | [AutoMatchingInput](../data-catalog/03-order.md#automatchinginput).priceBookId, [PriceOverride](../data-catalog/05-billing.md#priceoverride).priceBookId, [ResolveBillingRateParams](../data-catalog/05-billing.md#resolvebillingrateparams).priceBookId, [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).priceBookIds, [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).defaultPriceBookId, [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).entitlement, [CorporateRegistrationInput](../data-catalog/04-corporate.md#corporateregistrationinput).overrides, [EffectivePricingRow](../data-catalog/06-master.md#effectivepricingrow).bookId, [PlanContract](../data-catalog/04-corporate.md#plancontract).compat, [CooSysOrder](../data-catalog/03-order.md#coosysorder).priceBookId, [BillingBaseParams](../data-catalog/03-order.md#billingbaseparams).priceBookId, [ProductRow](../data-catalog/06-master.md#productrow).priceBookIds, [ProductRow](../data-catalog/06-master.md#productrow).defaultPriceBookId, [ProductRow](../data-catalog/06-master.md#productrow).costBearersByBook, [PriceBook](../data-catalog/06-master.md#pricebook).id |

| 코드값 |
|---|
| `premium` |
| `standard` |
| `trial-visitor` |
| `corp-standard` |
| `hotel` |
| `event` |
| `program` |
| `hk-course` |
| `hk-plus` |

<a id="servicecategorycode"></a>

### ServiceCategoryCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-catalog.ts` |
| 값 수 | 4 |
| 사용 필드 | [ServiceCategoryRow](../data-catalog/06-master.md#servicecategoryrow).code, [PriceBook](../data-catalog/06-master.md#pricebook).category |

| 코드값 |
|---|
| `nanny` |
| `housekeeping` |
| `care` |
| `nursing` |

<a id="servicemiddlecategorycode"></a>

### ServiceMiddleCategoryCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-hierarchy.ts` |
| 값 수 | 8 |
| 사용 필드 | [PlanContract](../data-catalog/04-corporate.md#plancontract).compat, [ProductRow](../data-catalog/06-master.md#productrow).middleCategory, [ServiceMiddleCategory](../data-catalog/06-master.md#servicemiddlecategory).code, [MemberServiceType](../data-catalog/06-master.md#memberservicetype).middleCategory |
| 라벨 맵 | `MIDDLE_TO_CONTRACT_FORM` @ `lib/service-hierarchy.ts` |

| 코드값 | 표시명 (MIDDLE_TO_CONTRACT_FORM) |
|---|---|
| `individual` | individual |
| `nonmember` | individual |
| `corporate` | corporate |
| `municipal` | municipal |
| `hotel` | facility |
| `group-childcare` | facility |
| `charter` | facility |
| `operational` |  |

<a id="serviceplanid"></a>

### ServicePlanId

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/master/service-plan.ts` |
| 값 수 | 10 |
| 사용 필드 | [BasePriceRow](../data-catalog/06-master.md#basepricerow).planId, [BasePriceRow](../data-catalog/06-master.md#basepricerow).inheritFrom, [ResolvedBasePrice](../data-catalog/06-master.md#resolvedbaseprice).requestedPlanId, [PlanContract](../data-catalog/04-corporate.md#plancontract).planId, [ServicePlan](../data-catalog/06-master.md#serviceplan).planId, [ChildContract](../data-catalog/03-order.md#childcontract).planIds |

| 코드값 |
|---|
| `premium` |
| `standard` |
| `trial-visitor` |
| `support-standard` |
| `tokyo-taiki` |
| `taito-attaka` |
| `municipal-custom` |
| `kyotaku` |
| `hk-course` |
| `hk-plus` |

<a id="taxkind"></a>

### TaxKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 (null 허용) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [OptionMasterRow](../data-catalog/06-master.md#optionmasterrow).taxKind, [OrderTypeMasterRow](../data-catalog/06-master.md#ordertypemasterrow).taxKind, [WorkAttribute](../data-catalog/06-master.md#workattribute).taxKind |

| 코드값 |
|---|
| `課税` |
| `非課税` |

<a id="travelfeebilling"></a>

### TravelFeeBilling

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/travel-fee.ts` |
| 값 수 | 3 |
| 라벨 맵 | `TRAVEL_FEE_BILLING_LABEL` @ `lib/travel-fee.ts`<br>`TRAVEL_FEE_BILLING_TITLE` @ `lib/travel-fee.ts` |

| 코드값 | 표시명 (TRAVEL_FEE_BILLING_LABEL) | TRAVEL_FEE_BILLING_TITLE |
|---|---|---|
| `actual` | 実費 | 確定したナニーの往復実費で請求する |
| `fixed` | 固定 | スタンダード・プレミアムは未就学1,200円・就学児1,320円で請求する |
| `none` | 請求しない | お客様へ交通費を請求しない。ナニーへの実費の支払いは変わらない |

<a id="travelfeetaxkbn"></a>

### TravelFeeTaxKbn

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/travel-fee.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `課税` |
| `非課税` |

<a id="usagecapcertification"></a>

### UsageCapCertification

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/service-rules.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `standard` |
| `short` |

<a id="workattributeentryplace"></a>

### WorkAttributeEntryPlace

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 값 수 | 4 |
| 사용 필드 | [WorkAttribute](../data-catalog/06-master.md#workattribute).entryPlace |
| 라벨 맵 | `ENTRY_PLACE_LABEL` @ `lib/work-attribute-master.ts` |

| 코드값 | 표시명 (ENTRY_PLACE_LABEL) |
|---|---|
| `intake` | 受付 |
| `result` | 実績 |
| `cancel` | 取消 |
| `off-order` | オーダー外 |

<a id="workattributekind"></a>

### WorkAttributeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 값 수 | 4 |
| 사용 필드 | [WorkAttribute](../data-catalog/06-master.md#workattribute).kind |
| 라벨 맵 | `WORK_ATTRIBUTE_KIND_LABEL` @ `lib/work-attribute-master.ts` |
| 차기 DB CHECK 후보 (추정) | `work_attributes.attribute_kind` (実績属性種別) — 일치 3/3, 유사도 0.75 |

| 코드값 | 표시명 (WORK_ATTRIBUTE_KIND_LABEL) | DB(work_attributes.attribute_kind) |
|---|---|---|
| `detail` | 細目 | ○ |
| `option` | オプション | ○ |
| `surcharge` | 加算 | ○ |
| `deduction` | 控除 | — |

<a id="entitlement-scope-values"></a>

### ENTITLEMENT_SCOPE_VALUES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/master-versions.ts` |
| 값 수 | 3 |
| 라벨 맵 | `ENTITLEMENT_SCOPE_LABEL` @ `lib/person-model.ts` |

| 코드값 | 표시명 (ENTITLEMENT_SCOPE_LABEL) |
|---|---|
| `corporate` | 法人全体 |
| `employee` | 従業員ごと |
| `child` | お子様ごと |

<a id="entry-place-values"></a>

### ENTRY_PLACE_VALUES

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/master-versions.ts` |
| 값 수 | 4 |
| 라벨 맵 | `ENTRY_PLACE_LABEL` @ `lib/work-attribute-master.ts` |

| 코드값 | 표시명 (ENTRY_PLACE_LABEL) |
|---|---|
| `intake` | 受付 |
| `result` | 実績 |
| `cancel` | 取消 |
| `off-order` | オーダー外 |

<a id="work-attribute-kinds"></a>

### WORK_ATTRIBUTE_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 값 수 | 4 |
| 라벨 맵 | `WORK_ATTRIBUTE_KIND_LABEL` @ `lib/work-attribute-master.ts` |
| 차기 DB CHECK 후보 (추정) | `work_attributes.attribute_kind` (実績属性種別) — 일치 3/3, 유사도 0.75 |

| 코드값 | 표시명 (WORK_ATTRIBUTE_KIND_LABEL) | DB(work_attributes.attribute_kind) |
|---|---|---|
| `detail` | 細目 | ○ |
| `option` | オプション | ○ |
| `surcharge` | 加算 | ○ |
| `deduction` | 控除 | — |

<a id="inline-attributeeffect-unit"></a>

### AttributeEffect.unit

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 값 수 | 3 |
| 사용 필드 | [AttributeEffect](../data-catalog/06-master.md#attributeeffect).unit |

| 코드값 |
|---|
| `perHour` |
| `perTime` |
| `percentOfBase` |

<a id="inline-basepricerow-method"></a>

### BasePriceRow.method

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/base-price.ts` |
| 값 수 | 4 |
| 사용 필드 | [BasePriceRow](../data-catalog/06-master.md#basepricerow).method |

| 코드값 |
|---|
| `hourly` |
| `inherit` |
| `municipal-hourly` |
| `contract-only` |

<a id="inline-basepricerow-source"></a>

### BasePriceRow.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/base-price.ts` |
| 값 수 | 2 |
| 사용 필드 | [BasePriceRow](../data-catalog/06-master.md#basepricerow).source, [PriceBook](../data-catalog/06-master.md#pricebook).source |

| 코드값 |
|---|
| `kjnkin` |
| `dummy` |

<a id="inline-basepricerow-taxinclusion"></a>

### BasePriceRow.taxInclusion

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/base-price.ts` |
| 값 수 | 2 |
| 사용 필드 | [BasePriceRow](../data-catalog/06-master.md#basepricerow).taxInclusion |
| 차기 DB CHECK 후보 (추정) | `fee_prices.tax_inclusion` (税込区分) — 일치 2/2, 유사도 1<br>`prices.tax_inclusion` (税込区分) — 일치 2/2, 유사도 1<br>`tax_inclusion_defaults.tax_inclusion` (税込区分) — 일치 2/2, 유사도 1 |

| 코드값 | DB(fee_prices.tax_inclusion) |
|---|---|
| `inclusive` | ○ |
| `exclusive` | ○ |

<a id="inline-costbearerrule-kind"></a>

### CostBearerRule.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 4 |
| 사용 필드 | [CostBearerRule](../data-catalog/06-master.md#costbearerrule).kind |

| 코드값 |
|---|
| `個人` |
| `法人` |
| `自治体` |
| `施設` |

<a id="inline-costbearerrule-method"></a>

### CostBearerRule.method

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 4 |
| 사용 필드 | [CostBearerRule](../data-catalog/06-master.md#costbearerrule).method |
| 차기 DB CHECK 후보 (추정) | `subsidy_rules.method` (上限方式区分) — 일치 3/4, 유사도 0.6<br>`cost_sharing_rules.method` (按分方法 [仮置き]) — 일치 3/5, 유사도 0.5 |

| 코드값 | DB(subsidy_rules.method) |
|---|---|
| `rate` | ○ |
| `unit_rate` | — |
| `cap_full` | ○ |
| `remainder` | ○ |

DB에만 있는 값: `fixed`

<a id="inline-documentexpiry-state"></a>

### DocumentExpiry.state

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/service-rules.ts` |
| 값 수 | 3 |
| 사용 필드 | [DocumentExpiry](../data-catalog/06-master.md#documentexpiry).state |

| 코드값 |
|---|
| `expired` |
| `expiring` |
| `ok` |

<a id="inline-eligibilityrule-kind"></a>

### EligibilityRule.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [EligibilityRule](../data-catalog/06-master.md#eligibilityrule).kind |

| 코드값 |
|---|
| `address-tokyo` |
| `self-declared` |

<a id="inline-municipalitymasterrow-businesscode"></a>

### MunicipalityMasterRow.businessCode

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [MunicipalityMasterRow](../data-catalog/06-master.md#municipalitymasterrow).businessCode |

| 코드값 |
|---|
| `kyotaku` |
| `tokyo-bs` |

<a id="inline-municipalitymasterrow-paymentcycle"></a>

### MunicipalityMasterRow.paymentCycle

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 5 |
| 사용 필드 | [MunicipalityMasterRow](../data-catalog/06-master.md#municipalitymasterrow).paymentCycle |

| 코드값 |
|---|
| `毎月` |
| `半期` |
| `年3回` |
| `3か月毎` |
| `交付後一括` |

<a id="inline-municipalitymasterrow-submissionmethod"></a>

### MunicipalityMasterRow.submissionMethod

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [MunicipalityMasterRow](../data-catalog/06-master.md#municipalitymasterrow).submissionMethod |

| 코드값 |
|---|
| `郵送` |
| `電子` |

<a id="inline-optionmasterrow-taxinclusion"></a>

### OptionMasterRow.taxInclusion

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [OptionMasterRow](../data-catalog/06-master.md#optionmasterrow).taxInclusion |

| 코드값 |
|---|
| `内税` |
| `外税` |

<a id="inline-ordertypemasterrow-medicaldeduction"></a>

### OrderTypeMasterRow.medicalDeduction

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/master-types.ts` |
| 값 수 | 2 |
| 사용 필드 | [OrderTypeMasterRow](../data-catalog/06-master.md#ordertypemasterrow).medicalDeduction |

| 코드값 |
|---|
| `対象外` |
| `控除対象` |

<a id="inline-productentitlement-period"></a>

### ProductEntitlement.period

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [ProductEntitlement](../data-catalog/06-master.md#productentitlement).period, [UsageCap](../data-catalog/06-master.md#usagecap).per |
| 차기 DB CHECK 후보 (추정) | `entitlements.limit_period` (上限区切り区分 [仮置き]) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(entitlements.limit_period) |
|---|---|
| `year` | ○ |
| `month` | ○ |

DB에만 있는 값: `day`

<a id="inline-productentitlement-unit"></a>

### ProductEntitlement.unit

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 3 |
| 사용 필드 | [ProductEntitlement](../data-catalog/06-master.md#productentitlement).unit |
| 라벨 맵 | `ENTITLEMENT_UNIT_LABEL` @ `lib/person-model.ts` |
| 차기 DB CHECK 후보 (추정) | `entitlements.unit` (枠単位区分) — 일치 3/3, 유사도 1 |

| 코드값 | 표시명 (ENTITLEMENT_UNIT_LABEL) | DB(entitlements.unit) |
|---|---|---|
| `hours` | 時間 | ○ |
| `amount` | 円 | ○ |
| `count` | 回 | ○ |

<a id="inline-productrow-contractorkind"></a>

### ProductRow.contractorKind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [ProductRow](../data-catalog/06-master.md#productrow).contractorKind |

| 코드값 |
|---|
| `個人` |
| `法人` |

<a id="inline-productrow-divisioncode"></a>

### ProductRow.divisionCode

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/product-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [ProductRow](../data-catalog/06-master.md#productrow).divisionCode, [ServiceCategoryRow](../data-catalog/06-master.md#servicecategoryrow).divisionCode |

| 코드값 |
|---|
| `childcare` |
| `silver` |

<a id="inline-servicedivisionrow-business"></a>

### ServiceDivisionRow.business

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/master/order-type-master.ts` |
| 값 수 | 2 |
| 사용 필드 | [ServiceDivisionRow](../data-catalog/06-master.md#servicedivisionrow).business |

| 코드값 |
|---|
| `BS` |
| `S` |

<a id="inline-workattribute-source"></a>

### WorkAttribute.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/work-attribute-master.ts` |
| 값 수 | 3 |
| 사용 필드 | [WorkAttribute](../data-catalog/06-master.md#workattribute).source |

| 코드값 |
|---|
| `transcribed` |
| `dummy` |
| `hearing-2026-11-06` |
