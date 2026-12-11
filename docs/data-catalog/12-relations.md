# 엔티티 관계 (ID 기반·타입 참조)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

목업 엔티티 사이의 관계를 두 가지로 정리했습니다. 같은 내용이 Astah 파일 `poppins_mockup_ERD.asta`의 도메인별 ER 다이어그램(01〜09)에 그려져 있습니다.

| 종류 | 근거 | 방향 | 수 |
|---|---|---|--:|
| ID 기반 관계 (추정) | 필드 이름이 다른 엔티티의 키와 같음 (예: `ServiceRequest.odrno` → `CooSysOrder.odrno`) | 자식(FK를 가진 쪽) → 부모(키 소유) | 115 |
| 타입 참조 관계 | 필드의 타입이 다른 엔티티 (예: `CooSysOrder.childRows: OrderChildRow[]`) | 부모(필드를 가진 쪽) → 자식(필드의 타입) | 93 |

## ID 기반 관계 (추정)

목업 코드에는 FK가 명시되어 있지 않으므로, 아래 규칙으로 키 소유 엔티티를 정해 기계적으로 연결했습니다. **확정된 관계가 아니며**, 차기 DB 정의(`db/schema.sql`)의 FK와 대조해 확인이 필요합니다.

- 대상은 핵심 엔티티끼리만입니다. CSV 행·입력 폼·에러·선택지 타입(`*CsvRow`, `*Input`, `*Payload`, `*Errors`, `*Option` 등)은 제외했습니다.
- 카디널리티는 부모 `1`(필드가 선택이면 `0..1`) : 자식 `0..*` 입니다. 자식의 PK가 곧 부모 키인 경우는 **1:1** (Astah에서는 식별 관계)로 표시했습니다.
- `staffCode`는 CooSysNanny의 대체키입니다. Astah ER의 FK는 PK(`employeeUid`)를 참조하므로 다이어그램에서는 `employeeUid` 참조로 그려집니다.
- 같은 부모를 두 번 가리키는 경우(`assignedNannyUid`/`secondAssignedNannyUid`, `CooSysNannyCandidate`의 `employeeUid`/`staffCode`) Astah에서는 FK 하나로 합쳐졌습니다.

### 키 매핑 규칙

| 자식 필드 이름 | 부모 엔티티.키 | 관계 수 |
|---|---|--:|
| `odrno` | [CooSysOrder](03-order.md#coosysorder).odrno | 20 |
| `mbrno`, `memberId` | [CooSysClient](03-order.md#coosysclient).mbrno | 12 |
| `staffCode` | [CooSysNanny](03-order.md#coosysnanny).staffCode | 9 |
| `nannyUid`, `assignedNannyUid`, `secondAssignedNannyUid`, `employeeUid` | [CooSysNanny](03-order.md#coosysnanny).employeeUid | 9 |
| `clientId` | [AdminClient](03-order.md#adminclient).id | 8 |
| `memberTypeCode` | [MemberServiceType](06-master.md#memberservicetype).code | 7 |
| `nannyId`, `recipientNannyId` | [AdminNanny](03-order.md#adminnanny).id | 5 |
| `jobId` | [IntegrationJob](09-system.md#integrationjob).id | 5 |
| `municipalityCode` | [MunicipalityMasterRow](06-master.md#municipalitymasterrow).code | 5 |
| `corpCode`, `copno` | [CorpContract](03-order.md#corpcontract).copno | 3 |
| `approvalId` | [ApprovalRequest](09-system.md#approvalrequest).id | 3 |
| `contractorId` | [Contractor](04-corporate.md#contractor).contractorId | 3 |
| `rewardCode` | [RewardKind](05-billing.md#rewardkind).rewardCode | 3 |
| `divisionCode` | [ServiceDivision](06-master.md#servicedivision).code | 3 |
| `categoryId` | [ProfilingCategory](01-member.md#profilingcategory).id | 2 |
| `visitId` | [VisitRecord](01-member.md#visitrecord).id | 2 |
| `templateId` | [ThanksTemplate](07-communication.md#thankstemplate).id | 2 |
| `priceBookId` | [PriceBook](06-master.md#pricebook).id | 2 |
| `facilityId` | [Facility](04-corporate.md#facility).facilityId | 2 |
| `usrno` | [CooSysChild](03-order.md#coosyschild).usrno | 2 |
| `planId` | [ServicePlan](06-master.md#serviceplan).planId | 2 |
| `requestId` | [ServiceRequest](01-member.md#servicerequest).id | 2 |
| `profilingItemId` | [ProfilingItem](01-member.md#profilingitem).id | 1 |
| `draftId` | [OrderDraft](03-order.md#orderdraft).draftId | 1 |
| `testimonialId` | [ApprovedTestimonial](03-order.md#approvedtestimonial).id | 1 |
| `cpnId` | [CouponMasterRow](06-master.md#couponmasterrow).cpnId | 1 |

### CooSysOrder-odrno

부모: [CooSysOrder](03-order.md#coosysorder) · 키 `odrno` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ServiceRequest](01-member.md#servicerequest) | `odrno` |  | 0..1 : 0..* | 회원·가족 |
| [OrderInvoiceRow](05-billing.md#orderinvoicerow) | `odrno` | ● | 1 : 0..* | 청구·입금·정산 |
| [PeriodException](05-billing.md#periodexception) | `odrno` |  | 0..1 : 0..* | 청구·입금·정산 |
| [SalesCorrection](08-dashboard.md#salescorrection) | `odrno` |  | 0..1 : 0..* | 경영 대시보드·분석 |
| [CorpUsageRow](04-corporate.md#corpusagerow) | `odrno` | ● | 1 : 0..* | 법인·자치체 |
| [CorrectionDocument](05-billing.md#correctiondocument) | `odrno` | ● | 1 : 0..1 (1:1) | 청구·입금·정산 |
| [PaperArrivalRow](05-billing.md#paperarrivalrow) | `odrno` | ● | 1 : 0..* | 청구·입금·정산 |
| [CouponReceivable](05-billing.md#couponreceivable) | `odrno` | ● | 1 : 0..1 (1:1) | 청구·입금·정산 |
| [VoucherCorrectionRow](05-billing.md#vouchercorrectionrow) | `odrno` | ● | 1 : 0..* | 청구·입금·정산 |
| [EmployeeDiscountRow](04-corporate.md#employeediscountrow) | `odrno` | ● | 1 : 0..* | 법인·자치체 |
| [IrregularCase](03-order.md#irregularcase) | `odrno` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [MediaRecord](07-communication.md#mediarecord) | `odrno` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |
| [MemberRequestAction](01-member.md#memberrequestaction) | `odrno` |  | 0..1 : 0..* | 회원·가족 |
| [RequestThread](01-member.md#requestthread) | `odrno` |  | 0..1 : 0..* | 회원·가족 |
| [Inquiry](07-communication.md#inquiry) | `odrno` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |
| [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow) | `odrno` | ● | 1 : 0..* | 법인·자치체 |
| [ResolvedOffer](02-nanny.md#resolvedoffer) | `odrno` | ● | 1 : 0..1 (1:1) | 내니·스태프 |
| [UrgentItem](02-nanny.md#urgentitem) | `odrno` | ● | 1 : 0..1 (1:1) | 내니·스태프 |
| [ApprovedCoupon](05-billing.md#approvedcoupon) | `odrno` | ● | 1 : 0..* | 청구·입금·정산 |
| [CouponConfirmation](05-billing.md#couponconfirmation) | `odrno` | ● | 1 : 0..1 (1:1) | 청구·입금·정산 |

### CooSysClient-mbrno

부모: [CooSysClient](03-order.md#coosysclient) · 키 `mbrno` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [AdminClient](03-order.md#adminclient) | `mbrno` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [FamilyProfile](01-member.md#familyprofile) | `memberId` | ● | 1 : 0..* | 회원·가족 |
| [ChildPatchLogEntry](01-member.md#childpatchlogentry) | `mbrno` | ● | 1 : 0..* | 회원·가족 |
| [DirectSuspendLogEntry](01-member.md#directsuspendlogentry) | `mbrno` | ● | 1 : 0..* | 회원·가족 |
| [PreferenceProxyLogEntry](01-member.md#preferenceproxylogentry) | `mbrno` | ● | 1 : 0..* | 회원·가족 |
| [MemberRequestAction](01-member.md#memberrequestaction) | `mbrno` |  | 0..1 : 0..* | 회원·가족 |
| [RequestThread](01-member.md#requestthread) | `mbrno` |  | 0..1 : 0..* | 회원·가족 |
| [FunnelRow](01-member.md#funnelrow) | `mbrno` | ● | 1 : 0..* | 회원·가족 |
| [CooSysOrder](03-order.md#coosysorder) | `mbrno` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [Inquiry](07-communication.md#inquiry) | `mbrno` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |
| [RegularOrder](03-order.md#regularorder) | `mbrno` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [RegularOrderPattern](03-order.md#regularorderpattern) | `mbrno` | ● | 1 : 0..* | 오더·의뢰·매칭 |

### CooSysNanny-staffCode

부모: [CooSysNanny](03-order.md#coosysnanny) · 키 `staffCode` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [AdminNanny](03-order.md#adminnanny) | `staffCode` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [AssignStatusRow](03-order.md#assignstatusrow) | `staffCode` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [CooSysNannyCandidate](03-order.md#coosysnannycandidate) | `staffCode` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [NgNudgeRecord](02-nanny.md#ngnudgerecord) | `staffCode` | ● | 1 : 0..* | 내니·스태프 |
| [OffOrderRewardLine](05-billing.md#offorderrewardline) | `staffCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [PayoutSummaryRow](05-billing.md#payoutsummaryrow) | `staffCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [PayoutJudgmentRow](05-billing.md#payoutjudgmentrow) | `staffCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord) | `staffCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [DirectStopLogEntry](02-nanny.md#directstoplogentry) | `staffCode` | ● | 1 : 0..* | 내니·스태프 |

### CooSysNanny-employeeUid

부모: [CooSysNanny](03-order.md#coosysnanny) · 키 `employeeUid` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [MediaRecord](07-communication.md#mediarecord) | `nannyUid` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |
| [CooSysOrder](03-order.md#coosysorder) | `assignedNannyUid` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [CooSysOrder](03-order.md#coosysorder) | `secondAssignedNannyUid` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [CooSysNannyCandidate](03-order.md#coosysnannycandidate) | `employeeUid` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [NannyNgEntry](02-nanny.md#nannyngentry) | `nannyUid` | ● | 1 : 0..* | 내니·스태프 |
| [OrderOverlay](03-order.md#orderoverlay) | `assignedNannyUid` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [OrderOverlay](03-order.md#orderoverlay) | `secondAssignedNannyUid` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [Ticket](07-communication.md#ticket) | `nannyUid` | ● | 1 : 0..* | 커뮤니케이션·콘텐츠 |
| [ReceivedLetter](02-nanny.md#receivedletter) | `nannyUid` | ● | 1 : 0..* | 내니·스태프 |

### AdminClient-id

부모: [AdminClient](03-order.md#adminclient) · 키 `id` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [FamilyProfile](01-member.md#familyprofile) | `clientId` | ● | 1 : 0..1 (1:1) | 회원·가족 |
| [Conversation](01-member.md#conversation) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [ServiceRequest](01-member.md#servicerequest) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [VisitRecord](01-member.md#visitrecord) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [ClientProfilingOverview](01-member.md#clientprofilingoverview) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [MemberRequestAction](01-member.md#memberrequestaction) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [RequestThread](01-member.md#requestthread) | `clientId` | ● | 1 : 0..* | 회원·가족 |
| [Inquiry](07-communication.md#inquiry) | `clientId` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |

### MemberServiceType-code

부모: [MemberServiceType](06-master.md#memberservicetype) · 키 `code` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ServiceRequest](01-member.md#servicerequest) | `memberTypeCode` |  | 0..1 : 0..* | 회원·가족 |
| [ContractServiceLine](01-member.md#contractserviceline) | `memberTypeCode` | ● | 1 : 0..* | 회원·가족 |
| [MemberAppServiceDef](01-member.md#memberappservicedef) | `memberTypeCode` | ● | 1 : 0..* | 회원·가족 |
| [ChildContract](03-order.md#childcontract) | `memberTypeCode` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [RegularOrder](03-order.md#regularorder) | `memberTypeCode` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow) | `memberTypeCode` | ● | 1 : 0..* | 법인·자치체 |
| [CatalogRow](06-master.md#catalogrow) | `memberTypeCode` |  | 0..1 : 0..* | 서비스·요금 마스터 |

### AdminNanny-id

부모: [AdminNanny](03-order.md#adminnanny) · 키 `id` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [NannyRecommendation](01-member.md#nannyrecommendation) | `nannyId` | ● | 1 : 0..* | 회원·가족 |
| [VisitRecord](01-member.md#visitrecord) | `nannyId` | ● | 1 : 0..* | 회원·가족 |
| [ThanksMessage](07-communication.md#thanksmessage) | `recipientNannyId` | ● | 1 : 0..* | 커뮤니케이션·콘텐츠 |
| [NannyRetentionRisk](02-nanny.md#nannyretentionrisk) | `nannyId` | ● | 1 : 0..1 (1:1) | 내니·스태프 |
| [NannyMemo](02-nanny.md#nannymemo) | `nannyId` | ● | 1 : 0..* | 내니·스태프 |

### IntegrationJob-id

부모: [IntegrationJob](09-system.md#integrationjob) · 키 `id` · 도메인 운영·시스템 공통

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ElectronicVoucherObservation](05-billing.md#electronicvoucherobservation) | `jobId` | ● | 1 : 0..* | 청구·입금·정산 |
| [MunicipalInvoicePaymentAllocation](04-corporate.md#municipalinvoicepaymentallocation) | `jobId` | ● | 1 : 0..* | 법인·자치체 |
| [PaymentNotification](05-billing.md#paymentnotification) | `jobId` | ● | 1 : 0..* | 청구·입금·정산 |
| [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord) | `jobId` |  | 0..1 : 0..* | 청구·입금·정산 |
| [ClearingImportAuditRecord](05-billing.md#clearingimportauditrecord) | `jobId` | ● | 1 : 0..* | 청구·입금·정산 |

### MunicipalityMasterRow-code

부모: [MunicipalityMasterRow](06-master.md#municipalitymasterrow) · 키 `code` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [Contractor](04-corporate.md#contractor) | `municipalityCode` |  | 0..1 : 0..* | 법인·자치체 |
| [ChildContract](03-order.md#childcontract) | `municipalityCode` |  | 0..1 : 0..* | 오더·의뢰·매칭 |
| [MunicipalInvoiceDraft](04-corporate.md#municipalinvoicedraft) | `municipalityCode` | ● | 1 : 0..* | 법인·자치체 |
| [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow) | `municipalityCode` | ● | 1 : 0..* | 법인·자치체 |
| [SubsidyRate](04-corporate.md#subsidyrate) | `municipalityCode` | ● | 1 : 0..* | 법인·자치체 |

### CorpContract-copno

부모: [CorpContract](03-order.md#corpcontract) · 키 `copno` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [AdminCorpMbr](03-order.md#admincorpmbr) | `corpCode` | ● | 1 : 0..* | 오더·의뢰·매칭 |
| [FamilyProfile](01-member.md#familyprofile) | `corpCode` |  | 0..1 : 0..* | 회원·가족 |
| [BizPricingRow](05-billing.md#bizpricingrow) | `copno` |  | 0..1 : 0..* | 청구·입금·정산 |

### ApprovalRequest-id

부모: [ApprovalRequest](09-system.md#approvalrequest) · 키 `id` · 도메인 운영·시스템 공통

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [RedBlackPair](05-billing.md#redblackpair) | `approvalId` | ● | 1 : 0..* | 청구·입금·정산 |
| [AccountingFormRow](05-billing.md#accountingformrow) | `approvalId` | ● | 1 : 0..* | 청구·입금·정산 |
| [CorrectionDocument](05-billing.md#correctiondocument) | `approvalId` | ● | 1 : 0..* | 청구·입금·정산 |

### Contractor-contractorId

부모: [Contractor](04-corporate.md#contractor) · 키 `contractorId` · 도메인 법인·자치체 (法人/自治体)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [Facility](04-corporate.md#facility) | `contractorId` | ● | 1 : 0..* | 법인·자치체 |
| [PlanContract](04-corporate.md#plancontract) | `contractorId` | ● | 1 : 0..* | 법인·자치체 |
| [ChildContract](03-order.md#childcontract) | `contractorId` |  | 0..1 : 0..* | 오더·의뢰·매칭 |

### RewardKind-rewardCode

부모: [RewardKind](05-billing.md#rewardkind) · 키 `rewardCode` · 도메인 청구·입금·정산 (請求/入金/精算)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [OffOrderRewardLine](05-billing.md#offorderrewardline) | `rewardCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord) | `rewardCode` | ● | 1 : 0..* | 청구·입금·정산 |
| [WorkAttribute](06-master.md#workattribute) | `rewardCode` |  | 0..1 : 0..* | 서비스·요금 마스터 |

### ServiceDivision-code

부모: [ServiceDivision](06-master.md#servicedivision) · 키 `code` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ProductRow](06-master.md#productrow) | `divisionCode` | ● | 1 : 0..* | 서비스·요금 마스터 |
| [ServiceCategoryRow](06-master.md#servicecategoryrow) | `divisionCode` | ● | 1 : 0..* | 서비스·요금 마스터 |
| [MemberServiceType](06-master.md#memberservicetype) | `divisionCode` | ● | 1 : 0..* | 서비스·요금 마스터 |

### ProfilingCategory-id

부모: [ProfilingCategory](01-member.md#profilingcategory) · 키 `id` · 도메인 회원·가족 (ユーザー/会員)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ProfilingItem](01-member.md#profilingitem) | `categoryId` | ● | 1 : 0..* | 회원·가족 |
| [PreferenceProxyLogEntry](01-member.md#preferenceproxylogentry) | `categoryId` | ● | 1 : 0..* | 회원·가족 |

### VisitRecord-id

부모: [VisitRecord](01-member.md#visitrecord) · 키 `id` · 도메인 회원·가족 (ユーザー/会員)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [NannyLetter](01-member.md#nannyletter) | `visitId` | ● | 1 : 0..* | 회원·가족 |
| [MediaRecord](07-communication.md#mediarecord) | `visitId` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |

### ThanksTemplate-id

부모: [ThanksTemplate](07-communication.md#thankstemplate) · 키 `id` · 도메인 커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ThanksMessage](07-communication.md#thanksmessage) | `templateId` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |
| [ContactRecord](07-communication.md#contactrecord) | `templateId` |  | 0..1 : 0..* | 커뮤니케이션·콘텐츠 |

### PriceBook-id

부모: [PriceBook](06-master.md#pricebook) · 키 `id` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [PriceOverride](05-billing.md#priceoverride) | `priceBookId` |  | 0..1 : 0..* | 청구·입금·정산 |
| [CooSysOrder](03-order.md#coosysorder) | `priceBookId` |  | 0..1 : 0..* | 오더·의뢰·매칭 |

### Facility-facilityId

부모: [Facility](04-corporate.md#facility) · 키 `facilityId` · 도메인 법인·자치체 (法人/自治体)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [OrderInvoiceRow](05-billing.md#orderinvoicerow) | `facilityId` |  | 0..1 : 0..* | 청구·입금·정산 |
| [CooSysOrder](03-order.md#coosysorder) | `facilityId` |  | 0..1 : 0..* | 오더·의뢰·매칭 |

### CooSysChild-usrno

부모: [CooSysChild](03-order.md#coosyschild) · 키 `usrno` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ChildPatchLogEntry](01-member.md#childpatchlogentry) | `usrno` | ● | 1 : 0..* | 회원·가족 |
| [OrderChildRow](03-order.md#orderchildrow) | `usrno` |  | 0..1 : 0..* | 오더·의뢰·매칭 |

### ServicePlan-planId

부모: [ServicePlan](06-master.md#serviceplan) · 키 `planId` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [BasePriceRow](06-master.md#basepricerow) | `planId` | ● | 1 : 0..* | 서비스·요금 마스터 |
| [PlanContract](04-corporate.md#plancontract) | `planId` | ● | 1 : 0..* | 법인·자치체 |

### ServiceRequest-id

부모: [ServiceRequest](01-member.md#servicerequest) · 키 `id` · 도메인 회원·가족 (ユーザー/会員)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [MemberRequestAction](01-member.md#memberrequestaction) | `requestId` | ● | 1 : 0..* | 회원·가족 |
| [RequestThread](01-member.md#requestthread) | `requestId` | ● | 1 : 0..* | 회원·가족 |

### ProfilingItem-id

부모: [ProfilingItem](01-member.md#profilingitem) · 키 `id` · 도메인 회원·가족 (ユーザー/会員)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [ChatMessage](01-member.md#chatmessage) | `profilingItemId` |  | 0..1 : 0..* | 회원·가족 |

### OrderDraft-draftId

부모: [OrderDraft](03-order.md#orderdraft) · 키 `draftId` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [IrregularCase](03-order.md#irregularcase) | `draftId` |  | 0..1 : 0..* | 오더·의뢰·매칭 |

### ApprovedTestimonial-id

부모: [ApprovedTestimonial](03-order.md#approvedtestimonial) · 키 `id` · 도메인 오더·의뢰·매칭 (オーダー/依頼/マッチング)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [PublishedContent](03-order.md#publishedcontent) | `testimonialId` | ● | 1 : 0..* | 오더·의뢰·매칭 |

### CouponMasterRow-cpnId

부모: [CouponMasterRow](06-master.md#couponmasterrow) · 키 `cpnId` · 도메인 서비스·요금 마스터 (マスタ)

| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |
|---|---|:-:|---|---|
| [CouponSuggestion](03-order.md#couponsuggestion) | `cpnId` | ● | 1 : 0..* | 오더·의뢰·매칭 |

## 타입 참조 관계

필드 타입이 다른 핵심 엔티티를 담고 있는 관계입니다(포함·구성 관계). 배열이면 `1 : 0..*`, 단일 객체면 `1 : 0..1`입니다.

| 부모 엔티티 | 필드 | 자식 엔티티 | 카디널리티 |
|---|---|---|---|
| [AddresseeInvoice](05-billing.md#addresseeinvoice) | `rows` | [OrderInvoiceRow](05-billing.md#orderinvoicerow) | 1 : 0..* |
| [AddresseeInvoice](05-billing.md#addresseeinvoice) | `seatOverage` | [SeatOverageCharge](05-billing.md#seatoveragecharge) | 1 : 0..1 |
| [AdminClient](03-order.md#adminclient) | `corpMbr` | [AdminCorpMbr](03-order.md#admincorpmbr) | 1 : 0..1 |
| [AdminClient](03-order.md#adminclient) | `corpInf` | [AdminCorpInf](03-order.md#admincorpinf) | 1 : 0..1 |
| [Applicant](02-nanny.md#applicant) | `currentStage` | [FunnelStage](01-member.md#funnelstage) | 1 : 0..1 |
| [ApprovalRequest](09-system.md#approvalrequest) | `corporateRegistration` | [CostBearerRule](06-master.md#costbearerrule) | 1 : 0..* |
| [ApprovalRequest](09-system.md#approvalrequest) | `corporateRegistration` | [ProductEntitlement](06-master.md#productentitlement) | 1 : 0..* |
| [ApprovalRequest](09-system.md#approvalrequest) | `corporateRegistration` | [PriceOverride](05-billing.md#priceoverride) | 1 : 0..* |
| [BoardPreset](02-nanny.md#boardpreset) | `filters` | [BoardSearchFilters](02-nanny.md#boardsearchfilters) | 1 : 0..1 |
| [CalcMasters](06-master.md#calcmasters) | `products` | [ProductRow](06-master.md#productrow) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `attributes` | [WorkAttribute](06-master.md#workattribute) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `priceBooks` | [PriceBook](06-master.md#pricebook) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `priceOverrides` | [PriceOverride](05-billing.md#priceoverride) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `corpContracts` | [CorpContract](03-order.md#corpcontract) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `corporateBilling` | [SeatOverageCharge](05-billing.md#seatoveragecharge) | 1 : 0..* |
| [CalcMasters](06-master.md#calcmasters) | `subsidyRates` | [SubsidyRate](04-corporate.md#subsidyrate) | 1 : 0..* |
| [CatalogRow](06-master.md#catalogrow) | `product` | [ProductRow](06-master.md#productrow) | 1 : 0..1 |
| [ClientOverlay](01-member.md#clientoverlay) | `addedChildren` | [CooSysChild](03-order.md#coosyschild) | 1 : 0..* |
| [ClientOverlay](01-member.md#clientoverlay) | `directSuspended` | [DirectSuspension](03-order.md#directsuspension) | 1 : 0..1 |
| [ClosingExceptions](05-billing.md#closingexceptions) | `exceptions` | [PeriodException](05-billing.md#periodexception) | 1 : 0..* |
| [CompanyNews](02-nanny.md#companynews) | `attachments` | [NoticeAttachment](07-communication.md#noticeattachment) | 1 : 0..* |
| [Contractor](04-corporate.md#contractor) | `billing` | [ContractorBillingProfile](04-corporate.md#contractorbillingprofile) | 1 : 0..1 |
| [Contractor](04-corporate.md#contractor) | `corporateTerms` | [CorporateContractTerms](04-corporate.md#corporatecontractterms) | 1 : 0..1 |
| [Conversation](01-member.md#conversation) | `messages` | [ChatMessage](01-member.md#chatmessage) | 1 : 0..* |
| [CooSysChild](03-order.md#coosyschild) | `contracts` | [ChildContract](03-order.md#childcontract) | 1 : 0..* |
| [CooSysClient](03-order.md#coosysclient) | `children` | [CooSysChild](03-order.md#coosyschild) | 1 : 0..* |
| [CooSysOrder](03-order.md#coosysorder) | `childRows` | [OrderChildRow](03-order.md#orderchildrow) | 1 : 0..* |
| [CooSysOrder](03-order.md#coosysorder) | `cancel` | [CancelRecord](03-order.md#cancelrecord) | 1 : 0..1 |
| [CooSysOrder](03-order.md#coosysorder) | `coupons` | [CouponRow](03-order.md#couponrow) | 1 : 0..* |
| [CooSysOrder](03-order.md#coosysorder) | `optionRows` | [OptionRow](03-order.md#optionrow) | 1 : 0..* |
| [CooSysOrder](03-order.md#coosysorder) | `invoiceAdjustments` | [InvoiceAdjustment](05-billing.md#invoiceadjustment) | 1 : 0..* |
| [CorrectionDocument](05-billing.md#correctiondocument) | `lines` | [CorrectionDocumentLine](05-billing.md#correctiondocumentline) | 1 : 0..* |
| [CouponConfirmation](05-billing.md#couponconfirmation) | `childUsages` | [CouponChildUsage](03-order.md#couponchildusage) | 1 : 0..* |
| [CouponIssuerInvoice](05-billing.md#couponissuerinvoice) | `codes` | [CouponReceivable](05-billing.md#couponreceivable) | 1 : 0..* |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | `overlays` | [OrderOverlay](03-order.md#orderoverlay) | 1 : 0..* |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | `memberOrders` | [CooSysOrder](03-order.md#coosysorder) | 1 : 0..* |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | `confirmations` | [CouponConfirmation](05-billing.md#couponconfirmation) | 1 : 0..* |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | `voucherObservations` | [ElectronicVoucherObservation](05-billing.md#electronicvoucherobservation) | 1 : 0..* |
| [CouponRow](03-order.md#couponrow) | `childUsages` | [CouponChildUsage](03-order.md#couponchildusage) | 1 : 0..* |
| [DataCheckCategory](05-billing.md#datacheckcategory) | `errors` | [DataCheckError](05-billing.md#datacheckerror) | 1 : 0..* |
| [EmployeePersonInfo](01-member.md#employeepersoninfo) | `customerMembership` | [Membership](01-member.md#membership) | 1 : 0..1 |
| [FamilyProfile](01-member.md#familyprofile) | `parentPhoto` | [ParentPhoto](01-member.md#parentphoto) | 1 : 0..1 |
| [FamilyProfile](01-member.md#familyprofile) | `savedPlaces` | [SavedPlace](01-member.md#savedplace) | 1 : 0..* |
| [FamilyProfile](01-member.md#familyprofile) | `children` | [ChildInfo](01-member.md#childinfo) | 1 : 0..* |
| [FamilyProfile](01-member.md#familyprofile) | `profilingCategories` | [ProfilingCategory](01-member.md#profilingcategory) | 1 : 0..* |
| [IntegrationJob](09-system.md#integrationjob) | `rows` | [IntegrationJobRow](09-system.md#integrationjobrow) | 1 : 0..* |
| [KpiDataSet](02-nanny.md#kpidataset) | `kpis` | [KpiData](02-nanny.md#kpidata) | 1 : 0..* |
| [KpiDataSet](02-nanny.md#kpidataset) | `weeklyChart` | [ChartDataPoint](02-nanny.md#chartdatapoint) | 1 : 0..* |
| [KpiDataSet](02-nanny.md#kpidataset) | `donutData` | [DonutSegment](02-nanny.md#donutsegment) | 1 : 0..* |
| [KpiDataSet](02-nanny.md#kpidataset) | `alerts` | [Alert](02-nanny.md#alert) | 1 : 0..* |
| [Letter](02-nanny.md#letter) | `generatedTags` | [SkillTag](02-nanny.md#skilltag) | 1 : 0..* |
| [LwTalk](07-communication.md#lwtalk) | `messages` | [LwMessage](07-communication.md#lwmessage) | 1 : 0..* |
| [MunicipalInvoiceDraft](04-corporate.md#municipalinvoicedraft) | `submission` | [MunicipalInvoiceSubmission](04-corporate.md#municipalinvoicesubmission) | 1 : 0..1 |
| [MunicipalInvoiceDraft](04-corporate.md#municipalinvoicedraft) | `paymentAllocations` | [MunicipalInvoicePaymentAllocation](04-corporate.md#municipalinvoicepaymentallocation) | 1 : 0..* |
| [MunicipalInvoiceStatusRecord](04-corporate.md#municipalinvoicestatusrecord) | `submission` | [MunicipalInvoiceSubmission](04-corporate.md#municipalinvoicesubmission) | 1 : 0..1 |
| [MunicipalInvoiceStatusRecord](04-corporate.md#municipalinvoicestatusrecord) | `paymentAllocations` | [MunicipalInvoicePaymentAllocation](04-corporate.md#municipalinvoicepaymentallocation) | 1 : 0..* |
| [MyInquiries](08-dashboard.md#myinquiries) | `handedOver` | [Inquiry](07-communication.md#inquiry) | 1 : 0..* |
| [MyOrderList](02-nanny.md#myorderlist) | `upcoming` | [CooSysOrder](03-order.md#coosysorder) | 1 : 0..* |
| [MyTask](08-dashboard.md#mytask) | `order` | [CooSysOrder](03-order.md#coosysorder) | 1 : 0..1 |
| [NannyNotice](07-communication.md#nannynotice) | `attachments` | [NoticeAttachment](07-communication.md#noticeattachment) | 1 : 0..* |
| [NannyProfile](02-nanny.md#nannyprofile) | `skillTags` | [SkillTag](02-nanny.md#skilltag) | 1 : 0..* |
| [NannyRetentionRisk](02-nanny.md#nannyretentionrisk) | `factors` | [RetentionRiskFactor](02-nanny.md#retentionriskfactor) | 1 : 0..* |
| [NavGroup](01-member.md#navgroup) | `items` | [NavItem](01-member.md#navitem) | 1 : 0..* |
| [OrderDraft](03-order.md#orderdraft) | `payload` | [OrderDraftPayload](03-order.md#orderdraftpayload) | 1 : 0..1 |
| [OrderDraftPayload](03-order.md#orderdraftpayload) | `optionRows` | [OptionRow](03-order.md#optionrow) | 1 : 0..* |
| [OrderDraftPayload](03-order.md#orderdraftpayload) | `couponRows` | [CouponRow](03-order.md#couponrow) | 1 : 0..* |
| [OrderOverlay](03-order.md#orderoverlay) | `cancel` | [CancelRecord](03-order.md#cancelrecord) | 1 : 0..1 |
| [OrderOverlay](03-order.md#orderoverlay) | `invoiceAdjustments` | [InvoiceAdjustment](05-billing.md#invoiceadjustment) | 1 : 0..* |
| [OrderOverlay](03-order.md#orderoverlay) | `directSuspended` | [DirectSuspension](03-order.md#directsuspension) | 1 : 0..1 |
| [OrderTabContext](03-order.md#ordertabcontext) | `overlays` | [OrderOverlay](03-order.md#orderoverlay) | 1 : 0..* |
| [PaperArrivalRow](05-billing.md#paperarrivalrow) | `arrival` | [CouponReceiptRecord](05-billing.md#couponreceiptrecord) | 1 : 0..1 |
| [PlanContract](04-corporate.md#plancontract) | `costBearers` | [CostBearerRule](06-master.md#costbearerrule) | 1 : 0..* |
| [PlanContract](04-corporate.md#plancontract) | `entitlements` | [ProductEntitlement](06-master.md#productentitlement) | 1 : 0..* |
| [PlanContract](04-corporate.md#plancontract) | `billingRules` | [ContractBillingRules](04-corporate.md#contractbillingrules) | 1 : 0..1 |
| [PostedNotice](07-communication.md#postednotice) | `attachments` | [NoticeAttachment](07-communication.md#noticeattachment) | 1 : 0..* |
| [PriceBook](06-master.md#pricebook) | `rates` | [PriceBookRates](06-master.md#pricebookrates) | 1 : 0..1 |
| [PriceOverride](05-billing.md#priceoverride) | `rates` | [PriceBookRates](06-master.md#pricebookrates) | 1 : 0..1 |
| [PriorityTask](08-dashboard.md#prioritytask) | `order` | [CooSysOrder](03-order.md#coosysorder) | 1 : 0..1 |
| [ProductRow](06-master.md#productrow) | `costBearers` | [CostBearerRule](06-master.md#costbearerrule) | 1 : 0..* |
| [ProductRow](06-master.md#productrow) | `entitlements` | [ProductEntitlement](06-master.md#productentitlement) | 1 : 0..* |
| [ProductRow](06-master.md#productrow) | `billingRules` | [ContractBillingRules](04-corporate.md#contractbillingrules) | 1 : 0..1 |
| [ProfilingCategory](01-member.md#profilingcategory) | `items` | [ProfilingItem](01-member.md#profilingitem) | 1 : 0..* |
| [ReceiveInput](01-member.md#receiveinput) | `payload` | [MemberChangeRequest](01-member.md#memberchangerequest) | 1 : 0..1 |
| [RequestThread](01-member.md#requestthread) | `messages` | [RequestThreadMessage](01-member.md#requestthreadmessage) | 1 : 0..* |
| [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord) | `status` | [OffOrderRewardLine](05-billing.md#offorderrewardline) | 1 : 0..1 |
| [SavedViewDefinition](09-system.md#savedviewdefinition) | `columns` | [CsvColumn](09-system.md#csvcolumn) | 1 : 0..* |
| [ServiceRequest](01-member.md#servicerequest) | `requestedNannies` | [RequestedNanny](01-member.md#requestednanny) | 1 : 0..* |
| [ServiceRequest](01-member.md#servicerequest) | `pendingAction` | [RequestPendingAction](01-member.md#requestpendingaction) | 1 : 0..1 |
| [ServiceRequest](01-member.md#servicerequest) | `orderEvents` | [MemberOrderEvents](01-member.md#memberorderevents) | 1 : 0..1 |
| [ThanksMessage](07-communication.md#thanksmessage) | `sender` | [ThanksSender](07-communication.md#thankssender) | 1 : 0..1 |
| [UploadResult](02-nanny.md#uploadresult) | `generatedTags` | [SkillTag](02-nanny.md#skilltag) | 1 : 0..* |
| [WeightRecommendation](03-order.md#weightrecommendation) | `proposedWeights` | [MatchingWeights](03-order.md#matchingweights) | 1 : 0..1 |
| [WeightTrial](03-order.md#weighttrial) | `baseline` | [MatchingWeights](03-order.md#matchingweights) | 1 : 0..1 |

ID 기반 관계와 방향이 반대로 겹쳐 ERD에서 뺀 타입 참조: `ResolvedOffer.order → CooSysOrder`, `UrgentItem.order → CooSysOrder`
