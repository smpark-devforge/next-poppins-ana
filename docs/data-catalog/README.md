# 차기 포핀즈 목업 Data Catalog

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 화면 소스·목업)

## 이 문서는

차기 포핀즈 시스템 목업(화면 소스)이 다루는 데이터를 TypeScript 소스에서 자동 추출해 정리한 데이터 카탈로그입니다. 엔티티(인터페이스·객체 타입), 필드와 타입, 코드값(열거형), 목업 데이터셋, 상태 저장소(store)와, 각 엔티티를 어느 앱 화면이 쓰는지를 담았습니다.

- **기준이 아닙니다.** 원본 README의 우선순위는 ① 설계서 → ② 차기 DB 정의(`db/schema.sql`) → ③ 화면 소스입니다. 이 카탈로그는 ③을 정리한 것이므로, 테이블·컬럼 이름은 반드시 DB 정의를 따르세요.
- **「차기 DB 후보(추정)」** 는 엔티티 필드 이름(camelCase→snake_case)과 `db/schema.sql` 컬럼 이름의 일치, 엔티티↔테이블 이름 유사도로 기계적으로 고른 것입니다. 확인되지 않은 참고 정보입니다.
- **필드 표는 물리명(소스의 필드 이름)과 논리명(일본어 항목명)을 함께 싣습니다.** 목업 소스에는 코멘트가 없어 논리명을 다음 순서로 찾았고, 어디서 왔는지는 「논리명 출처」 열에 적었습니다. ① 수동 지정(`.claude/skills/update-catalogs/field-glossary.json`) ② 차기 DB 후보 테이블의 컬럼 코멘트(`DB`) ③ 그 엔티티를 쓰는 소스의 라벨 맵·표 열 정의(`화면`) ④ 같은 이름 컬럼의 DB 코멘트가 한 뜻으로 모이는 경우(`DB 사전`) ⑤ 두 곳 이상의 라벨 맵이 같은 라벨을 쓰는 경우(`화면 라벨(공통)`). 찾지 못한 필드는 비워 두었습니다(핵심 엔티티 필드 2583개 중 702개, 27%에 논리명이 있습니다). 모두 추정이므로 확정 전에 설계서·DB 정의와 대조하세요.
- 목업 소스는 코멘트가 제거된 상태라, 엔티티별 업무 설명은 넣지 않았습니다. 도메인 개요는 파일·화면 구성으로부터 정리한 것입니다.

## 추출 범위와 방법

| 대상 | 위치 (`frontend/src/`) |
|---|---|
| 공통 타입 | `types/`, `models/`, `tier/` |
| 도메인 로직·목업 데이터·마스터 | `lib/` (`lib/master/` 포함) |
| 상태 저장소 | `store/` |
| 데이터 조회 훅 | `hooks/data/` |

- TypeScript 컴파일러 API로 `export`된 `interface`/`type`을 파싱했습니다(store는 비공개 State 타입도 포함). 화면 컴포넌트(`pages/`, `components/`)의 Props 타입은 제외했습니다.
- **사용 앱**: 엔티티 이름이 `pages/<앱>`·`components/<앱>` 소스에 직접 나타나는 앱입니다(간접 사용은 세지 않음).
- **핵심 엔티티**: 데이터 필드가 2개 이상이고, `types/`·`models/`·`lib/mock-*`·`lib/master/`에 정의되었거나, 목업 데이터셋·store·DB 후보가 있거나, 다른 핵심 엔티티 2개 이상에서 참조되는 것.
- **ID 기반 관계(추정)**: `odrno`·`mbrno`·`clientId`·`staffCode` 같은 키 필드 이름으로 키 소유 엔티티에 연결한 관계입니다. 엔티티 상세의 「ID 참조」「ID로 피참조」와 필드 표의 🔗 표시, [엔티티 관계](12-relations.md) 문서에 있습니다.
- 코드값(열거형)의 값별 표시명·라벨 맵·차기 DB CHECK 대응은 [코드 카탈로그](../code-catalog/README.md)에 따로 정리했습니다.
- 앱 이름: 사용자(`/ai-agent`), 내니(`/nanny`), 코디네이트(`/admin`), 업무관리(`/biz`), 법인(`/corp`), DX(`/dx`), 실버(`/silver`), 공통UI(`components/common` 등).

## 규모

| 구분 | 수 |
|---|--:|
| 스캔한 소스 파일 | 587 |
| 엔티티(객체 타입) | 889 (핵심 342) |
| 코드값(열거형) | 311 |
| 목업 데이터셋·상수 | 563 |
| 상태 저장소(store) | 92 (영속화 77) |
| ID 기반 관계 (추정) | 115 |
| 차기 DB 후보가 붙은 엔티티 | 28 / 참조 테이블 270 |

## 문서 목록

| 문서 | 핵심 엔티티 | 기타 타입 | 코드값 | 개요 |
|---|--:|--:|--:|---|
| [회원·가족 (ユーザー/会員)](01-member.md) | 59 | 115 | 45 | 사용자 앱(/ai-agent)의 회원·가족 프로필, 자녀, 장소, 회원 상태·탈퇴, 회원이 보는 의뢰·예약 뷰 모델을 다룹니다. |
| [내니·스태프 (ナニー/ワーカー)](02-nanny.md) | 41 | 69 | 28 | 내니 앱(/nanny)과 코디네이트 앱의 내니 프로필·스킬 태그·스케줄·연수·채용·급여명세·이동 등을 다룹니다. |
| [오더·의뢰·매칭 (オーダー/依頼/マッチング)](03-order.md) | 53 | 119 | 75 | 코디네이트 앱(/admin)의 오더 관리, 회원 의뢰, 매칭 후보·추천, 실적(결과) 입력, 정기 오더, 이레귤러 대응을 다룹니다. |
| [법인·자치체 (法人/自治体)](04-corporate.md) | 29 | 46 | 9 | 법인 My 페이지(/corp)·법인 계약·명부·법인 요금, 자치체 계약·청구·보조율을 다룹니다. |
| [청구·입금·정산 (請求/入金/精算)](05-billing.md) | 81 | 96 | 66 | 업무 관리 앱(/biz)의 청구서·정정, 입금·미수금·독촉, 쿠폰 정산, 내니 보수(リワード)·지급, 마감·회계 연계를 다룹니다. |
| [서비스·요금 마스터 (マスタ)](06-master.md) | 25 | 22 | 19 | 서비스 계층·상품·요금표·옵션·오더 종별·쿠폰·자치체 등 마스터 데이터와 그 유효 버전 계산을 다룹니다. |
| [커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)](07-communication.md) | 28 | 39 | 36 | 공지·연락·문의·고객의 소리·감사 메시지·다이렉트 메시지·재해 연락·서류·미디어를 다룹니다. |
| [경영 대시보드·분석 (DX)](08-dashboard.md) | 9 | 11 | 5 | 경영 대시보드(/dx)와 업무 관리 리포트의 KPI·차트·퍼널 집계 모델을 다룹니다. |
| [운영·시스템 공통](09-system.md) | 17 | 30 | 28 | 인증·권한·승인 워크플로·외부 연계 잡·감사 로그·데이터 삭제·저장 뷰·네비게이션 등 공통 기반을 다룹니다. |
| [상태 저장소 (store)](10-stores.md) | | | | store 92개의 영속화 키·상태 타입·시드 |
| [목업 데이터셋·상수](11-datasets.md) | | | | 목업 데이터 563개의 건수·타입 |
| [엔티티 관계](12-relations.md) | | | | ID 기반 관계(추정) 115개·타입 참조 관계, 키 매핑 규칙 |
| [data-catalog.json](data-catalog.json) | | | | 위 전체의 기계 판독용 JSON |

## 핵심 엔티티 색인

| 엔티티 | 도메인 | 필드 수 | 사용 앱 | 차기 DB 후보(추정) |
|---|---|--:|---|---|
| [AccountingFormRow](05-billing.md#accountingformrow) | 청구·입금·정산 | 28 | 업무관리 | `accounting_export_lines` |
| [AddresseeInvoice](05-billing.md#addresseeinvoice) | 청구·입금·정산 | 9 | — | — |
| [AddresseeInvoiceCsvRow](05-billing.md#addresseeinvoicecsvrow) | 청구·입금·정산 | 12 | — | — |
| [AdminClient](03-order.md#adminclient) | 오더·의뢰·매칭 | 28 | 코디네이트 | — |
| [AdminCorpInf](03-order.md#admincorpinf) | 오더·의뢰·매칭 | 3 | — | — |
| [AdminCorpMbr](03-order.md#admincorpmbr) | 오더·의뢰·매칭 | 3 | — | — |
| [AdminNanny](03-order.md#adminnanny) | 오더·의뢰·매칭 | 35 | 코디네이트 | — |
| [AdminVoice](03-order.md#adminvoice) | 오더·의뢰·매칭 | 7 | — | — |
| [Alert](02-nanny.md#alert) | 내니·스태프 | 4 | DX | — |
| [Applicant](02-nanny.md#applicant) | 내니·스태프 | 10 | DX | — |
| [ApprovalRequest](09-system.md#approvalrequest) | 운영·시스템 공통 | 25 | 업무관리 | `approval_requests` |
| [ApprovedCoupon](05-billing.md#approvedcoupon) | 청구·입금·정산 | 14 | — | — |
| [ApprovedTestimonial](03-order.md#approvedtestimonial) | 오더·의뢰·매칭 | 9 | DX | — |
| [AreaWeekStat](03-order.md#areaweekstat) | 오더·의뢰·매칭 | 4 | — | — |
| [AssignStatusRow](03-order.md#assignstatusrow) | 오더·의뢰·매칭 | 7 | 코디네이트 | — |
| [AutoActivity](03-order.md#autoactivity) | 오더·의뢰·매칭 | 7 | — | — |
| [BasePriceRow](06-master.md#basepricerow) | 서비스·요금 마스터 | 17 | — | `prices` |
| [BillingSegment](05-billing.md#billingsegment) | 청구·입금·정산 | 4 | — | — |
| [BizMemberRef](05-billing.md#bizmemberref) | 청구·입금·정산 | 2 | — | — |
| [BizNavGroup](09-system.md#biznavgroup) | 운영·시스템 공통 | 2 | — | — |
| [BizPricingRow](05-billing.md#bizpricingrow) | 청구·입금·정산 | 13 | — | — |
| [BoardPreset](02-nanny.md#boardpreset) | 내니·스태프 | 3 | 내니 | — |
| [BoardSearchFilters](02-nanny.md#boardsearchfilters) | 내니·스태프 | 11 | 내니 | — |
| [CalcMasters](06-master.md#calcmasters) | 서비스·요금 마스터 | 9 | 코디네이트 | — |
| [CancelReasonOption](01-member.md#cancelreasonoption) | 회원·가족 | 2 | — | — |
| [CancelRecord](03-order.md#cancelrecord) | 오더·의뢰·매칭 | 13 | — | — |
| [CatalogRow](06-master.md#catalogrow) | 서비스·요금 마스터 | 8 | — | — |
| [CertificateIssueRecord](08-dashboard.md#certificateissuerecord) | 경영 대시보드·분석 | 6 | — | — |
| [CertificateRequest](05-billing.md#certificaterequest) | 청구·입금·정산 | 3 | — | — |
| [CertificateType](08-dashboard.md#certificatetype) | 경영 대시보드·분석 | 4 | — | — |
| [ChannelStats](02-nanny.md#channelstats) | 내니·스태프 | 9 | — | — |
| [ChartDataPoint](02-nanny.md#chartdatapoint) | 내니·스태프 | 2 | DX | — |
| [ChatMessage](01-member.md#chatmessage) | 회원·가족 | 6 | 사용자 | — |
| [ChildContract](03-order.md#childcontract) | 오더·의뢰·매칭 | 10 | 코디네이트 | — |
| [ChildDecisionRecord](04-corporate.md#childdecisionrecord) | 법인·자치체 | 6 | — | — |
| [ChildInfo](01-member.md#childinfo) | 회원·가족 | 10 | 사용자 | — |
| [ChildPatchLogEntry](01-member.md#childpatchlogentry) | 회원·가족 | 7 | — | — |
| [ChildPhotoSample](01-member.md#childphotosample) | 회원·가족 | 3 | — | — |
| [ChildTagDrafts](01-member.md#childtagdrafts) | 회원·가족 | 3 | — | — |
| [ClearedPaymentRecord](05-billing.md#clearedpaymentrecord) | 청구·입금·정산 | 2 | — | — |
| [ClearingImportAuditRecord](05-billing.md#clearingimportauditrecord) | 청구·입금·정산 | 3 | — | — |
| [ClientOverlay](01-member.md#clientoverlay) | 회원·가족 | 8 | — | — |
| [ClientProfilingOverview](01-member.md#clientprofilingoverview) | 회원·가족 | 8 | — | — |
| [ClosingAuditLogRow](05-billing.md#closingauditlogrow) | 청구·입금·정산 | 6 | — | — |
| [ClosingExceptions](05-billing.md#closingexceptions) | 청구·입금·정산 | 4 | — | — |
| [ClosingHistoryRow](05-billing.md#closinghistoryrow) | 청구·입금·정산 | 9 | — | — |
| [ClosingStep](05-billing.md#closingstep) | 청구·입금·정산 | 2 | — | — |
| [CompanyNews](02-nanny.md#companynews) | 내니·스태프 | 7 | 내니 | — |
| [ConciergeExample](01-member.md#conciergeexample) | 회원·가족 | 3 | — | — |
| [ConsentRecord](01-member.md#consentrecord) | 회원·가족 | 3 | — | — |
| [ConsultationCriteria](07-communication.md#consultationcriteria) | 커뮤니케이션·콘텐츠 | 10 | 코디네이트 | — |
| [ContactNumber](07-communication.md#contactnumber) | 커뮤니케이션·콘텐츠 | 3 | — | — |
| [ContactOverrides](07-communication.md#contactoverrides) | 커뮤니케이션·콘텐츠 | 3 | — | — |
| [ContactRecord](07-communication.md#contactrecord) | 커뮤니케이션·콘텐츠 | 7 | — | — |
| [ContactTemplate](07-communication.md#contacttemplate) | 커뮤니케이션·콘텐츠 | 5 | 업무관리 | — |
| [ContractBillingRules](04-corporate.md#contractbillingrules) | 법인·자치체 | 5 | — | — |
| [ContractFormDef](06-master.md#contractformdef) | 서비스·요금 마스터 | 3 | — | — |
| [Contractor](04-corporate.md#contractor) | 법인·자치체 | 13 | — | — |
| [ContractorBillingProfile](04-corporate.md#contractorbillingprofile) | 법인·자치체 | 4 | — | — |
| [ContractServiceLine](01-member.md#contractserviceline) | 회원·가족 | 5 | — | — |
| [ContractTerminationRecord](04-corporate.md#contractterminationrecord) | 법인·자치체 | 4 | — | — |
| [ControlDefinition](09-system.md#controldefinition) | 운영·시스템 공통 | 6 | — | — |
| [Conversation](01-member.md#conversation) | 회원·가족 | 8 | — | `conversations` |
| [CooSysChild](03-order.md#coosyschild) | 오더·의뢰·매칭 | 9 | 코디네이트 | — |
| [CooSysClient](03-order.md#coosysclient) | 오더·의뢰·매칭 | 27 | 코디네이트, 업무관리, 공통UI | — |
| [CooSysNanny](03-order.md#coosysnanny) | 오더·의뢰·매칭 | 37 | 코디네이트, DX | — |
| [CooSysNannyCandidate](03-order.md#coosysnannycandidate) | 오더·의뢰·매칭 | 29 | — | — |
| [CooSysOrder](03-order.md#coosysorder) | 오더·의뢰·매칭 | 65 | 코디네이트, 업무관리, 공통UI, 사용자, 내니 | `orders` |
| [CorpContract](03-order.md#corpcontract) | 오더·의뢰·매칭 | 3 | — | — |
| [CorpInvoiceDownload](04-corporate.md#corpinvoicedownload) | 법인·자치체 | 2 | — | — |
| [CorpNoticeRecord](04-corporate.md#corpnoticerecord) | 법인·자치체 | 5 | — | — |
| [CorpNoticeSettings](04-corporate.md#corpnoticesettings) | 법인·자치체 | 2 | — | — |
| [CorporateAuditRecord](04-corporate.md#corporateauditrecord) | 법인·자치체 | 8 | — | — |
| [CorporateChild](05-billing.md#corporatechild) | 청구·입금·정산 | 6 | — | — |
| [CorporateContract](05-billing.md#corporatecontract) | 청구·입금·정산 | 15 | 업무관리 | — |
| [CorporateContractTerms](04-corporate.md#corporatecontractterms) | 법인·자치체 | 6 | — | — |
| [CorporateFeeContract](04-corporate.md#corporatefeecontract) | 법인·자치체 | 9 | 업무관리 | — |
| [CorporateLeaveRecord](04-corporate.md#corporateleaverecord) | 법인·자치체 | 5 | — | — |
| [CorporateRegistrationDraft](04-corporate.md#corporateregistrationdraft) | 법인·자치체 | 5 | 업무관리 | — |
| [CorporateSuspensionPeriod](04-corporate.md#corporatesuspensionperiod) | 법인·자치체 | 8 | — | — |
| [CorpUsageRow](04-corporate.md#corpusagerow) | 법인·자치체 | 10 | — | — |
| [CorrectionDocument](05-billing.md#correctiondocument) | 청구·입금·정산 | 19 | 업무관리 | — |
| [CorrectionDocumentLine](05-billing.md#correctiondocumentline) | 청구·입금·정산 | 13 | — | `invoice_lines` |
| [CostBearerRule](06-master.md#costbearerrule) | 서비스·요금 마스터 | 6 | 업무관리 | — |
| [CostSharingRule](01-member.md#costsharingrule) | 회원·가족 | 6 | — | `cost_sharing_rules` |
| [CouponChildUsage](03-order.md#couponchildusage) | 오더·의뢰·매칭 | 3 | 코디네이트 | — |
| [CouponConfirmation](05-billing.md#couponconfirmation) | 청구·입금·정산 | 7 | — | — |
| [CouponIssuerCodeCsvRow](05-billing.md#couponissuercodecsvrow) | 청구·입금·정산 | 9 | — | — |
| [CouponIssuerInvoice](05-billing.md#couponissuerinvoice) | 청구·입금·정산 | 7 | — | — |
| [CouponIssuerPayment](05-billing.md#couponissuerpayment) | 청구·입금·정산 | 6 | — | — |
| [CouponMasterRow](06-master.md#couponmasterrow) | 서비스·요금 마스터 | 5 | — | — |
| [CouponPaymentRecord](05-billing.md#couponpaymentrecord) | 청구·입금·정산 | 7 | — | — |
| [CouponPipelineState](05-billing.md#couponpipelinestate) | 청구·입금·정산 | 5 | 업무관리 | — |
| [CouponReceiptRecord](05-billing.md#couponreceiptrecord) | 청구·입금·정산 | 5 | — | `coupon_receipts` |
| [CouponReceivable](05-billing.md#couponreceivable) | 청구·입금·정산 | 7 | 업무관리 | — |
| [CouponRow](03-order.md#couponrow) | 오더·의뢰·매칭 | 5 | 코디네이트 | — |
| [CouponSuggestion](03-order.md#couponsuggestion) | 오더·의뢰·매칭 | 3 | — | — |
| [CouponType](05-billing.md#coupontype) | 청구·입금·정산 | 7 | — | `coupon_types` |
| [CsvColumn](09-system.md#csvcolumn) | 운영·시스템 공통 | 2 | 업무관리 | — |
| [CustomerVoice](02-nanny.md#customervoice) | 내니·스태프 | 7 | 내니 | — |
| [DashinStopOverride](02-nanny.md#dashinstopoverride) | 내니·스태프 | 2 | — | — |
| [DataCheckAssignment](09-system.md#datacheckassignment) | 운영·시스템 공통 | 5 | — | — |
| [DataCheckCategory](05-billing.md#datacheckcategory) | 청구·입금·정산 | 4 | 업무관리 | — |
| [DataCheckCsvRow](09-system.md#datacheckcsvrow) | 운영·시스템 공통 | 7 | — | — |
| [DataCheckError](05-billing.md#datacheckerror) | 청구·입금·정산 | 4 | — | — |
| [DataDeletionRecord](09-system.md#datadeletionrecord) | 운영·시스템 공통 | 9 | — | — |
| [DataDeletionReportRow](09-system.md#datadeletionreportrow) | 운영·시스템 공통 | 4 | — | — |
| [DataExtractRequest](05-billing.md#dataextractrequest) | 청구·입금·정산 | 4 | — | — |
| [DifferenceRecord](05-billing.md#differencerecord) | 청구·입금·정산 | 3 | — | — |
| [DirectStopLogEntry](02-nanny.md#directstoplogentry) | 내니·스태프 | 5 | — | — |
| [DirectSuspendLogEntry](01-member.md#directsuspendlogentry) | 회원·가족 | 5 | — | — |
| [DirectSuspension](03-order.md#directsuspension) | 오더·의뢰·매칭 | 3 | 코디네이트 | — |
| [DisasterChat](07-communication.md#disasterchat) | 커뮤니케이션·콘텐츠 | 4 | — | — |
| [DisasterCheckIn](02-nanny.md#disastercheckin) | 내니·스태프 | 2 | — | — |
| [DisasterCheckIn](07-communication.md#disastercheckin) | 커뮤니케이션·콘텐츠 | 7 | — | — |
| [DisasterEventRecord](07-communication.md#disastereventrecord) | 커뮤니케이션·콘텐츠 | 5 | — | — |
| [DocPage](09-system.md#docpage) | 운영·시스템 공통 | 4 | — | — |
| [DocsArchiveSection](09-system.md#docsarchivesection) | 운영·시스템 공통 | 3 | — | — |
| [DocsNavGroup](09-system.md#docsnavgroup) | 운영·시스템 공통 | 4 | — | — |
| [DocumentActionRecord](07-communication.md#documentactionrecord) | 커뮤니케이션·콘텐츠 | 6 | — | — |
| [DocumentHistory](01-member.md#documenthistory) | 회원·가족 | 5 | — | — |
| [DonutSegment](02-nanny.md#donutsegment) | 내니·스태프 | 3 | DX | — |
| [DunningExclusionLogEntry](05-billing.md#dunningexclusionlogentry) | 청구·입금·정산 | 3 | — | — |
| [DunningRule](05-billing.md#dunningrule) | 청구·입금·정산 | 5 | — | — |
| [DxNavGroup](08-dashboard.md#dxnavgroup) | 경영 대시보드·분석 | 2 | — | — |
| [ElectronicVoucherObservation](05-billing.md#electronicvoucherobservation) | 청구·입금·정산 | 8 | — | — |
| [EmployeeDiscountRow](04-corporate.md#employeediscountrow) | 법인·자치체 | 8 | — | — |
| [EmployeePersonInfo](01-member.md#employeepersoninfo) | 회원·가족 | 4 | — | — |
| [EndTimeOption](06-master.md#endtimeoption) | 서비스·요금 마스터 | 2 | 공통UI | — |
| [EnrichedVoice](03-order.md#enrichedvoice) | 오더·의뢰·매칭 | 5 | DX | — |
| [EnrollmentFacts](01-member.md#enrollmentfacts) | 회원·가족 | 3 | — | — |
| [EnrollmentListRow](04-corporate.md#enrollmentlistrow) | 법인·자치체 | 7 | — | — |
| [EnrollmentRecord](01-member.md#enrollmentrecord) | 회원·가족 | 5 | — | — |
| [Entitlement](01-member.md#entitlement) | 회원·가족 | 6 | — | `entitlements` |
| [EscalationHours](03-order.md#escalationhours) | 오더·의뢰·매칭 | 3 | 코디네이트 | — |
| [ExternalScopeRow](05-billing.md#externalscoperow) | 청구·입금·정산 | 4 | — | — |
| [ExtractRequestRecord](09-system.md#extractrequestrecord) | 운영·시스템 공통 | 9 | — | — |
| [Facility](04-corporate.md#facility) | 법인·자치체 | 8 | — | — |
| [FamilyProfile](01-member.md#familyprofile) | 회원·가족 | 17 | 사용자 | — |
| [FeedbackCase](07-communication.md#feedbackcase) | 커뮤니케이션·콘텐츠 | 15 | 코디네이트, 공통UI | `feedback_cases` |
| [FeedbackInput](07-communication.md#feedbackinput) | 커뮤니케이션·콘텐츠 | 5 | 사용자 | — |
| [FeeDefinition](05-billing.md#feedefinition) | 청구·입금·정산 | 9 | — | `fee_definitions` |
| [FollowupConversation](07-communication.md#followupconversation) | 커뮤니케이션·콘텐츠 | 6 | 코디네이트, 공통UI, 사용자, 내니 | — |
| [ForbiddenTerm](09-system.md#forbiddenterm) | 운영·시스템 공통 | 2 | — | — |
| [FunnelRow](01-member.md#funnelrow) | 회원·가족 | 10 | 코디네이트 | — |
| [FunnelStage](01-member.md#funnelstage) | 회원·가족 | 5 | DX | — |
| [FunnelTransition](01-member.md#funneltransition) | 회원·가족 | 3 | — | — |
| [GradeStep](02-nanny.md#gradestep) | 내니·스태프 | 5 | — | — |
| [HopepopexptOption](05-billing.md#hopepopexptoption) | 청구·입금·정산 | 4 | — | — |
| [IllustrationAsset](07-communication.md#illustrationasset) | 커뮤니케이션·콘텐츠 | 4 | — | — |
| [ImportedClearingRecord](05-billing.md#importedclearingrecord) | 청구·입금·정산 | 8 | — | — |
| [IncomingPayment](05-billing.md#incomingpayment) | 청구·입금·정산 | 9 | — | — |
| [Inquiry](07-communication.md#inquiry) | 커뮤니케이션·콘텐츠 | 19 | 코디네이트 | — |
| [Insight](08-dashboard.md#insight) | 경영 대시보드·분석 | 4 | DX | — |
| [IntegrationJob](09-system.md#integrationjob) | 운영·시스템 공통 | 11 | 업무관리 | `integration_jobs` |
| [IntegrationJobRow](09-system.md#integrationjobrow) | 운영·시스템 공통 | 2 | — | `integration_jobs` |
| [IntegrationPolicyRow](05-billing.md#integrationpolicyrow) | 청구·입금·정산 | 3 | — | — |
| [Interviewer](02-nanny.md#interviewer) | 내니·스태프 | 8 | — | — |
| [InvoiceAdjustment](05-billing.md#invoiceadjustment) | 청구·입금·정산 | 4 | — | — |
| [InvoiceLine](03-order.md#invoiceline) | 오더·의뢰·매칭 | 17 | 코디네이트 | `invoice_lines` |
| [IrregularCase](03-order.md#irregularcase) | 오더·의뢰·매칭 | 12 | 코디네이트 | `irregular_cases` |
| [JournalMappingRow](05-billing.md#journalmappingrow) | 청구·입금·정산 | 10 | — | — |
| [JournalSummaryRow](05-billing.md#journalsummaryrow) | 청구·입금·정산 | 15 | — | — |
| [JsoxMapRow](05-billing.md#jsoxmaprow) | 청구·입금·정산 | 5 | — | — |
| [KintoneApprovalExportRow](05-billing.md#kintoneapprovalexportrow) | 청구·입금·정산 | 10 | — | — |
| [KpiData](02-nanny.md#kpidata) | 내니·스태프 | 6 | DX | — |
| [KpiDataSet](02-nanny.md#kpidataset) | 내니·스태프 | 5 | — | — |
| [KyotakuWardRule](06-master.md#kyotakuwardrule) | 서비스·요금 마스터 | 4 | — | — |
| [Letter](02-nanny.md#letter) | 내니·스태프 | 11 | 코디네이트, 공통UI, 내니 | `letters` |
| [LwMessage](07-communication.md#lwmessage) | 커뮤니케이션·콘텐츠 | 4 | 코디네이트 | — |
| [LwTalk](07-communication.md#lwtalk) | 커뮤니케이션·콘텐츠 | 5 | — | — |
| [MasterTask](05-billing.md#mastertask) | 청구·입금·정산 | 4 | — | — |
| [MatchingCandidate](03-order.md#matchingcandidate) | 오더·의뢰·매칭 | 3 | 코디네이트 | — |
| [MatchingOrder](03-order.md#matchingorder) | 오더·의뢰·매칭 | 16 | — | — |
| [MatchingWeights](03-order.md#matchingweights) | 오더·의뢰·매칭 | 5 | 코디네이트 | — |
| [MatchReason](03-order.md#matchreason) | 오더·의뢰·매칭 | 7 | — | — |
| [MediaRecord](07-communication.md#mediarecord) | 커뮤니케이션·콘텐츠 | 17 | 코디네이트 | — |
| [MemberAppServiceDef](01-member.md#memberappservicedef) | 회원·가족 | 3 | — | — |
| [MemberAvatar](01-member.md#memberavatar) | 회원·가족 | 3 | — | — |
| [MemberChangeRequest](01-member.md#memberchangerequest) | 회원·가족 | 12 | — | `member_change_requests` |
| [MemberDebitApplication](01-member.md#memberdebitapplication) | 회원·가족 | 5 | — | — |
| [MemberEntryContractExample](01-member.md#memberentrycontractexample) | 회원·가족 | 3 | — | — |
| [MemberEntryState](01-member.md#memberentrystate) | 회원·가족 | 3 | — | — |
| [MemberNavItem](01-member.md#membernavitem) | 회원·가족 | 4 | — | — |
| [MemberNotice](01-member.md#membernotice) | 회원·가족 | 8 | 사용자 | — |
| [MemberOrderEvents](01-member.md#memberorderevents) | 회원·가족 | 3 | — | — |
| [MemberRequest](05-billing.md#memberrequest) | 청구·입금·정산 | 6 | — | — |
| [MemberRequestAction](01-member.md#memberrequestaction) | 회원·가족 | 8 | — | — |
| [MemberRequestTrack](01-member.md#memberrequesttrack) | 회원·가족 | 3 | — | — |
| [MemberSelection](01-member.md#memberselection) | 회원·가족 | 7 | — | — |
| [MemberServiceType](06-master.md#memberservicetype) | 서비스·요금 마스터 | 9 | — | — |
| [Membership](01-member.md#membership) | 회원·가족 | 5 | — | `memberships` |
| [MemberStatusChange](05-billing.md#memberstatuschange) | 청구·입금·정산 | 4 | — | — |
| [MonthGrid](01-member.md#monthgrid) | 회원·가족 | 3 | — | — |
| [MonthlyTrend](02-nanny.md#monthlytrend) | 내니·스태프 | 4 | — | — |
| [MunicipalExportTemplateDefinition](04-corporate.md#municipalexporttemplatedefinition) | 법인·자치체 | 3 | — | — |
| [MunicipalInvoiceAuditRecord](04-corporate.md#municipalinvoiceauditrecord) | 법인·자치체 | 8 | — | — |
| [MunicipalInvoiceDraft](04-corporate.md#municipalinvoicedraft) | 법인·자치체 | 28 | — | — |
| [MunicipalInvoicePaymentAllocation](04-corporate.md#municipalinvoicepaymentallocation) | 법인·자치체 | 6 | — | — |
| [MunicipalInvoiceStatusRecord](04-corporate.md#municipalinvoicestatusrecord) | 법인·자치체 | 7 | — | — |
| [MunicipalInvoiceSubmission](04-corporate.md#municipalinvoicesubmission) | 법인·자치체 | 3 | — | — |
| [MunicipalityMasterRow](06-master.md#municipalitymasterrow) | 서비스·요금 마스터 | 24 | — | — |
| [MunicipalPaymentProjection](04-corporate.md#municipalpaymentprojection) | 법인·자치체 | 3 | — | — |
| [MunicipalReceivableRow](04-corporate.md#municipalreceivablerow) | 법인·자치체 | 21 | — | — |
| [MyInquiries](08-dashboard.md#myinquiries) | 경영 대시보드·분석 | 3 | — | — |
| [MyOrderList](02-nanny.md#myorderlist) | 내니·스태프 | 2 | 내니 | — |
| [MyTask](08-dashboard.md#mytask) | 경영 대시보드·분석 | 2 | 코디네이트 | — |
| [NannyCandidateOrderContext](03-order.md#nannycandidateordercontext) | 오더·의뢰·매칭 | 4 | 코디네이트 | — |
| [NannyCourse](02-nanny.md#nannycourse) | 내니·스태프 | 14 | — | — |
| [NannyDocument](07-communication.md#nannydocument) | 커뮤니케이션·콘텐츠 | 4 | — | — |
| [NannyEvent](07-communication.md#nannyevent) | 커뮤니케이션·콘텐츠 | 22 | 내니 | `worker_events` |
| [NannyLetter](01-member.md#nannyletter) | 회원·가족 | 9 | 사용자 | — |
| [NannyMemo](02-nanny.md#nannymemo) | 내니·스태프 | 5 | — | — |
| [NannyNgEntry](02-nanny.md#nannyngentry) | 내니·스태프 | 7 | 내니 | — |
| [NannyNotice](07-communication.md#nannynotice) | 커뮤니케이션·콘텐츠 | 8 | 내니 | — |
| [NannyNotice](02-nanny.md#nannynotice) | 내니·스태프 | 8 | 내니 | — |
| [NannyNoticeDetail](01-member.md#nannynoticedetail) | 회원·가족 | 3 | 내니 | — |
| [NannyProfile](02-nanny.md#nannyprofile) | 내니·스태프 | 11 | 내니 | — |
| [NannyPublicProfile](02-nanny.md#nannypublicprofile) | 내니·스태프 | 6 | — | — |
| [NannyRecommendation](01-member.md#nannyrecommendation) | 회원·가족 | 7 | — | — |
| [NannyRetentionRisk](02-nanny.md#nannyretentionrisk) | 내니·스태프 | 15 | DX | — |
| [NannyTab](02-nanny.md#nannytab) | 내니·스태프 | 6 | — | — |
| [NannyTravelProfile](02-nanny.md#nannytravelprofile) | 내니·스태프 | 5 | — | — |
| [NavGroup](01-member.md#navgroup) | 회원·가족 | 3 | 공통UI | — |
| [NavItem](01-member.md#navitem) | 회원·가족 | 7 | 공통UI | — |
| [NegativeResolutionRecord](05-billing.md#negativeresolutionrecord) | 청구·입금·정산 | 2 | — | — |
| [NgNudgeRecord](02-nanny.md#ngnudgerecord) | 내니·스태프 | 4 | — | — |
| [NominationCandidate](01-member.md#nominationcandidate) | 회원·가족 | 2 | — | — |
| [NonMemberPerson](01-member.md#nonmemberperson) | 회원·가족 | 6 | — | — |
| [NoticeAttachment](07-communication.md#noticeattachment) | 커뮤니케이션·콘텐츠 | 4 | 코디네이트, 내니 | — |
| [OfferListFilters](02-nanny.md#offerlistfilters) | 내니·스태프 | 4 | 내니 | — |
| [OfferNotices](02-nanny.md#offernotices) | 내니·스태프 | 4 | — | — |
| [OffOrderRewardLine](05-billing.md#offorderrewardline) | 청구·입금·정산 | 12 | — | — |
| [OffSystemSale](05-billing.md#offsystemsale) | 청구·입금·정산 | 12 | 업무관리 | — |
| [OperationRecord](05-billing.md#operationrecord) | 청구·입금·정산 | 2 | — | — |
| [OptionMasterRow](06-master.md#optionmasterrow) | 서비스·요금 마스터 | 11 | — | — |
| [OptionRow](03-order.md#optionrow) | 오더·의뢰·매칭 | 3 | 코디네이트 | — |
| [OrderChargeTier](03-order.md#orderchargetier) | 오더·의뢰·매칭 | 5 | — | — |
| [OrderChildRow](03-order.md#orderchildrow) | 오더·의뢰·매칭 | 12 | 코디네이트 | — |
| [OrderDraft](03-order.md#orderdraft) | 오더·의뢰·매칭 | 6 | 코디네이트 | — |
| [OrderDraftPayload](03-order.md#orderdraftpayload) | 오더·의뢰·매칭 | 47 | 코디네이트 | — |
| [OrderEditableFields](03-order.md#ordereditablefields) | 오더·의뢰·매칭 | 20 | 코디네이트 | — |
| [OrderInvoiceRow](05-billing.md#orderinvoicerow) | 청구·입금·정산 | 20 | 업무관리, 사용자 | — |
| [OrderNewFieldErrors](03-order.md#ordernewfielderrors) | 오더·의뢰·매칭 | 11 | — | — |
| [OrderNewNextAction](03-order.md#ordernewnextaction) | 오더·의뢰·매칭 | 3 | — | — |
| [OrderNewSection](03-order.md#ordernewsection) | 오더·의뢰·매칭 | 2 | — | — |
| [OrderNotes](03-order.md#ordernotes) | 오더·의뢰·매칭 | 6 | 코디네이트 | — |
| [OrderOrigin](03-order.md#orderorigin) | 오더·의뢰·매칭 | 2 | — | — |
| [OrderOverlay](03-order.md#orderoverlay) | 오더·의뢰·매칭 | 31 | 코디네이트 | — |
| [OrderStateMeta](02-nanny.md#orderstatemeta) | 내니·스태프 | 4 | — | — |
| [OrderTabContext](03-order.md#ordertabcontext) | 오더·의뢰·매칭 | 2 | — | — |
| [OrderTypeMasterRow](06-master.md#ordertypemasterrow) | 서비스·요금 마스터 | 9 | — | — |
| [PaperArrivalRow](05-billing.md#paperarrivalrow) | 청구·입금·정산 | 12 | 업무관리 | — |
| [ParentPhoto](01-member.md#parentphoto) | 회원·가족 | 2 | 사용자 | — |
| [PastComment](02-nanny.md#pastcomment) | 내니·스태프 | 3 | — | — |
| [PaymentErrorCase](05-billing.md#paymenterrorcase) | 청구·입금·정산 | 5 | — | — |
| [PaymentMethodChangeRequest](05-billing.md#paymentmethodchangerequest) | 청구·입금·정산 | 9 | — | `payment_method_change_requests` |
| [PaymentMethodEntry](05-billing.md#paymentmethodentry) | 청구·입금·정산 | 4 | — | — |
| [PaymentMixBaseline](05-billing.md#paymentmixbaseline) | 청구·입금·정산 | 5 | — | — |
| [PaymentNotification](05-billing.md#paymentnotification) | 청구·입금·정산 | 6 | — | — |
| [PaymentNotificationPreferences](05-billing.md#paymentnotificationpreferences) | 청구·입금·정산 | 4 | 업무관리 | — |
| [PaymentStopRequest](05-billing.md#paymentstoprequest) | 청구·입금·정산 | 12 | — | `payment_stop_requests` |
| [PaymentStopRow](05-billing.md#paymentstoprow) | 청구·입금·정산 | 11 | — | — |
| [PayoutJudgmentRow](05-billing.md#payoutjudgmentrow) | 청구·입금·정산 | 7 | — | — |
| [PayoutSummaryRow](05-billing.md#payoutsummaryrow) | 청구·입금·정산 | 15 | 업무관리 | — |
| [PaySlip](02-nanny.md#payslip) | 내니·스태프 | 9 | 내니 | — |
| [PeriodException](05-billing.md#periodexception) | 청구·입금·정산 | 10 | 업무관리 | — |
| [PeriodOperationRecord](05-billing.md#periodoperationrecord) | 청구·입금·정산 | 2 | — | — |
| [PlanContract](04-corporate.md#plancontract) | 법인·자치체 | 18 | — | — |
| [PostedNotice](07-communication.md#postednotice) | 커뮤니케이션·콘텐츠 | 15 | 코디네이트, 업무관리 | — |
| [PreferenceProfile](01-member.md#preferenceprofile) | 회원·가족 | 5 | — | — |
| [PreferenceProxyLogEntry](01-member.md#preferenceproxylogentry) | 회원·가족 | 9 | — | — |
| [PriceBook](06-master.md#pricebook) | 서비스·요금 마스터 | 8 | 업무관리 | `price_books` |
| [PriceBookRates](06-master.md#pricebookrates) | 서비스·요금 마스터 | 3 | — | — |
| [PriceOverride](05-billing.md#priceoverride) | 청구·입금·정산 | 9 | 업무관리 | — |
| [PriorityTask](08-dashboard.md#prioritytask) | 경영 대시보드·분석 | 4 | 코디네이트 | — |
| [ProductEntitlement](06-master.md#productentitlement) | 서비스·요금 마스터 | 5 | — | — |
| [ProductRow](06-master.md#productrow) | 서비스·요금 마스터 | 25 | 업무관리 | `contract_service_templates` |
| [ProfilingCategory](01-member.md#profilingcategory) | 회원·가족 | 5 | — | — |
| [ProfilingItem](01-member.md#profilingitem) | 회원·가족 | 8 | 사용자 | — |
| [PsTariffRegistration](06-master.md#pstariffregistration) | 서비스·요금 마스터 | 7 | — | — |
| [PublishedContent](03-order.md#publishedcontent) | 오더·의뢰·매칭 | 6 | — | — |
| [QaEntry](07-communication.md#qaentry) | 커뮤니케이션·콘텐츠 | 4 | 코디네이트 | — |
| [ReceiptIssueRecord](05-billing.md#receiptissuerecord) | 청구·입금·정산 | 10 | 사용자 | — |
| [ReceiptRequest](05-billing.md#receiptrequest) | 청구·입금·정산 | 4 | — | — |
| [ReceivedLetter](02-nanny.md#receivedletter) | 내니·스태프 | 7 | 공통UI, 내니 | — |
| [ReceiveInput](01-member.md#receiveinput) | 회원·가족 | 10 | — | `member_change_requests` |
| [RedBlackPair](05-billing.md#redblackpair) | 청구·입금·정산 | 5 | — | — |
| [RefundRequest](05-billing.md#refundrequest) | 청구·입금·정산 | 11 | — | — |
| [RegularOrder](03-order.md#regularorder) | 오더·의뢰·매칭 | 15 | 코디네이트 | — |
| [RegularOrderPattern](03-order.md#regularorderpattern) | 오더·의뢰·매칭 | 12 | 코디네이트, 사용자 | — |
| [ReportCancellationRecord](05-billing.md#reportcancellationrecord) | 청구·입금·정산 | 4 | — | — |
| [RequestedNanny](01-member.md#requestednanny) | 회원·가족 | 3 | 사용자 | — |
| [RequestPendingAction](01-member.md#requestpendingaction) | 회원·가족 | 3 | — | — |
| [RequestThread](01-member.md#requestthread) | 회원·가족 | 6 | 코디네이트, 사용자 | — |
| [RequestThreadMessage](01-member.md#requestthreadmessage) | 회원·가족 | 6 | — | — |
| [ResolvedOffer](02-nanny.md#resolvedoffer) | 내니·스태프 | 4 | 내니 | — |
| [RetentionRiskFactor](02-nanny.md#retentionriskfactor) | 내니·스태프 | 4 | — | — |
| [RewardKind](05-billing.md#rewardkind) | 청구·입금·정산 | 10 | — | `reward_kinds` |
| [RewardLineAuditRecord](05-billing.md#rewardlineauditrecord) | 청구·입금·정산 | 12 | — | — |
| [RosterSnapshotEntry](04-corporate.md#rostersnapshotentry) | 법인·자치체 | 4 | — | — |
| [RuleChangeEntry](03-order.md#rulechangeentry) | 오더·의뢰·매칭 | 3 | — | — |
| [SalesCorrection](08-dashboard.md#salescorrection) | 경영 대시보드·분석 | 8 | — | — |
| [SalesRow](08-dashboard.md#salesrow) | 경영 대시보드·분석 | 3 | — | — |
| [SavedPlace](01-member.md#savedplace) | 회원·가족 | 8 | 사용자 | — |
| [SavedViewDefinition](09-system.md#savedviewdefinition) | 운영·시스템 공통 | 3 | 업무관리 | — |
| [SavedViewRecord](09-system.md#savedviewrecord) | 운영·시스템 공통 | 3 | — | — |
| [SeatOverageCharge](05-billing.md#seatoveragecharge) | 청구·입금·정산 | 3 | — | — |
| [SegmentProgress](05-billing.md#segmentprogress) | 청구·입금·정산 | 5 | — | — |
| [ServiceCategoryRow](06-master.md#servicecategoryrow) | 서비스·요금 마스터 | 3 | — | — |
| [ServiceCompany](06-master.md#servicecompany) | 서비스·요금 마스터 | 3 | — | — |
| [ServiceDivision](06-master.md#servicedivision) | 서비스·요금 마스터 | 4 | — | — |
| [ServiceDivisionRow](06-master.md#servicedivisionrow) | 서비스·요금 마스터 | 3 | — | — |
| [ServiceMiddleCategory](06-master.md#servicemiddlecategory) | 서비스·요금 마스터 | 4 | — | — |
| [ServicePlan](06-master.md#serviceplan) | 서비스·요금 마스터 | 9 | — | — |
| [ServiceRequest](01-member.md#servicerequest) | 회원·가족 | 21 | 사용자 | — |
| [ServiceRules](06-master.md#servicerules) | 서비스·요금 마스터 | 10 | — | — |
| [SilverApp](01-member.md#silverapp) | 회원·가족 | 11 | — | — |
| [SkillTag](02-nanny.md#skilltag) | 내니·스태프 | 5 | 공통UI | — |
| [SnapshotConfirmationRecord](05-billing.md#snapshotconfirmationrecord) | 청구·입금·정산 | 2 | — | — |
| [SpotIllustrationAsset](07-communication.md#spotillustrationasset) | 커뮤니케이션·콘텐츠 | 5 | — | — |
| [SubsidyRate](04-corporate.md#subsidyrate) | 법인·자치체 | 9 | 업무관리 | — |
| [ThanksMessage](07-communication.md#thanksmessage) | 커뮤니케이션·콘텐츠 | 12 | 코디네이트, 내니 | `thanks_messages` |
| [ThanksSender](07-communication.md#thankssender) | 커뮤니케이션·콘텐츠 | 5 | 코디네이트 | — |
| [ThanksTemplate](07-communication.md#thankstemplate) | 커뮤니케이션·콘텐츠 | 4 | — | — |
| [ThreadCategoryMeta](01-member.md#threadcategorymeta) | 회원·가족 | 3 | — | — |
| [Ticket](07-communication.md#ticket) | 커뮤니케이션·콘텐츠 | 9 | — | — |
| [TrainingCourse](03-order.md#trainingcourse) | 오더·의뢰·매칭 | 7 | DX | — |
| [TrainingEnrollment](03-order.md#trainingenrollment) | 오더·의뢰·매칭 | 3 | — | — |
| [UnpaidMember](05-billing.md#unpaidmember) | 청구·입금·정산 | 5 | — | — |
| [UploadResult](02-nanny.md#uploadresult) | 내니·스태프 | 4 | — | — |
| [UrgentItem](02-nanny.md#urgentitem) | 내니·스태프 | 6 | 내니 | — |
| [VisitRecord](01-member.md#visitrecord) | 회원·가족 | 17 | 사용자 | — |
| [VisitRecord](05-billing.md#visitrecord) | 청구·입금·정산 | 3 | 사용자 | — |
| [VoneChangeRequestRow](05-billing.md#vonechangerequestrow) | 청구·입금·정산 | 10 | — | — |
| [VoucherCorrectionRow](05-billing.md#vouchercorrectionrow) | 청구·입금·정산 | 8 | 업무관리 | — |
| [WeeklyMetric](03-order.md#weeklymetric) | 오더·의뢰·매칭 | 5 | — | — |
| [WeightChangeEntry](03-order.md#weightchangeentry) | 오더·의뢰·매칭 | 6 | 코디네이트 | — |
| [WeightRecommendation](03-order.md#weightrecommendation) | 오더·의뢰·매칭 | 4 | — | — |
| [WeightTrial](03-order.md#weighttrial) | 오더·의뢰·매칭 | 4 | — | — |
| [WorkAttribute](06-master.md#workattribute) | 서비스·요금 마스터 | 12 | — | `work_attributes` |
| [WorkSegment](02-nanny.md#worksegment) | 내니·스태프 | 3 | — | — |

## 주의

- 같은 이름의 타입이 여러 파일에 정의된 경우 ⚠️ 표시를 붙였습니다. 목업 안에서 모델이 아직 통합되지 않은 지점입니다.
- 이용 조건은 원본 사본(`poppins-code-and-docs/README.ko.md`)과 같습니다. 개발 참여자 범위 밖으로 공유하지 마세요.
