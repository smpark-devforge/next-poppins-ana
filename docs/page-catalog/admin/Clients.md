# 顧客管理 — AdminClients

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/clients` |
| 화면 파일 | `pages/admin/Clients.tsx` (`AdminClients`) |
| URL 쿼리 키 | `mbrno`, `open` |
| 포함 파일 | 화면·컴포넌트 38개, 5,211줄 |

## 화면 개요

회원(고객) 목록을 검색해 상세 패널에서 기본정보·회원자격·계약·돌봄 희망·이용 이력을 보고 고치는 관리자 화면. 같은 화면의 탭에서 회원 문의, 회원 공지, 재해 시 연락도 다룬다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 목록 상단 집계 「総顧客数」「月極契約」「スポット」 | `useAdminClientsMerged`가 돌려주는 [`AdminClient`](../../data-catalog/03-order.md#adminclient) 목록의 [`AdminClient.contractType`](../../data-catalog/03-order.md#adminclient) | 집계: 전체 건수와 계약 종류(「月極」「スポット」)별 건수를 센다. 헤더의 「全 N 件登録」도 같은 목록 건수다. |
| 고객 목록 표 「顧客一覧」 탭 (「会員」 범위) | [`AdminClient.name`](../../data-catalog/03-order.md#adminclient), [`AdminClient.mbrno`](../../data-catalog/03-order.md#adminclient), [`AdminClient.area`](../../data-catalog/03-order.md#adminclient), [`AdminClient.childInfo`](../../data-catalog/03-order.md#adminclient), [`AdminClient.lastUsed`](../../data-catalog/03-order.md#adminclient), 연락처 셀(`ClientContactActions`: [`useContactRecipientsStore.overrides`](../../data-catalog/10-stores.md#contactrecipientsstate), [`useLineWorksStore.links`](../../data-catalog/10-stores.md#lineworksstate)), 계약 서비스 셀([`buildContractServiceLines`](../../data-catalog/11-datasets.md)), 다음 이용은 `useOperationalOrders`의 [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)(`mbrno`, `orderDate`, `startTime`) | 표시: 「お客様」「連絡先・連絡」「契約サービス」「エリア」「お子様」「次回利用」「最終利用」 열을 보여 준다. 「次回利用」은 오늘 이후의 취소되지 않은 오더 중 가장 빠른 것을 화면에서 골라 오더 상세 링크로 띄운다. 행에 마우스를 올리면 [`AdminClient.contractType`](../../data-catalog/03-order.md#adminclient), [`AdminClient.totalUsage`](../../data-catalog/03-order.md#adminclient) 등을 미리보기 카드로 보여 준다. |
| 비회원 표 「非会員（会員登録なし）」 | [`NON_MEMBER_PERSONS`](../../data-catalog/11-datasets.md) (`NonMemberPersonsTable`) | 표시: 회원 등록 없이 이용한 사람 목록을 보여 준다. |
| 고객 상세 패널 「顧客詳細」 헤더와 「基本情報」 탭 | [`AdminClient`](../../data-catalog/03-order.md#adminclient)(`name`, `mbrno`, `area`, `memberSince`, `contractType`, `activeServices`, `totalUsage`, `rating`, `subsidyApplied`, `ctiCallCount`, `lastCtiDate`), 연결된 [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)(`station`, `postalCode`, `workplace`, `joinStatus`, `children[].usrno`, `children[].allergies`), [`useClientOverlayStore.childPatchLog`](../../data-catalog/10-stores.md#clientoverlaystate), `deriveClientPayments`의 계약별 결제 상태([`PAYMENT_STATUS_LABEL`](../../data-catalog/11-datasets.md)), [`BillingInfo`](../../data-catalog/05-billing.md#billinginfo)(`BillingInfoBlock`), 「お世話場所」(오더의 돌봄 장소), [`useContactRecipientsStore.overrides`](../../data-catalog/10-stores.md#contactrecipientsstate), [`useMemberNannyFavoritesStore.byClient`](../../data-catalog/10-stores.md), [`useConsentStore.records`](../../data-catalog/10-stores.md#consentstate), [`useClientAssignNoteStore.notes`](../../data-catalog/10-stores.md), [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate)(`directSuspended`) | 표시·변경: 기본 항목, 「お子様のマスタ情報」, 「お支払い状況（契約ごと）」, 「請求先情報」, 「CTI通話情報」, 「派遣準備情報」, 「用途別のメール送付先」, 「お気に入りのナニー」「いつものご希望」「初回同意」, 「好み・アサイン注意」, 「設定フラグ」(Direct 정지)를 보여 주고, 자녀 마스터·청구처·메일 수신처·배정 메모·Direct 정지를 그 자리에서 고친다. |
| 「つながり」 탭 | [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)의 관계 정보([`RELATIONSHIP_KIND_LABEL`](../../data-catalog/11-datasets.md)로 표시), 회원 등록 전 이용([`PRIOR_GUEST_EPISODES`](../../data-catalog/11-datasets.md)) | 표시·변경: 기간이 있는 관계(가족 등)와 회원 등록 전 이용 이력을 보여 주고, 「お子様の追加」로 자녀를 추가한다([`useClientOverlayStore.addChild`](../../data-catalog/10-stores.md#clientoverlaystate)). |
| 「会員資格」 탭 | [`CooSysClient.joinStatus`](../../data-catalog/03-order.md#coosysclient)(입회 상태 단계), [`useBizMemberRequestStore.received`](../../data-catalog/10-stores.md#bizmemberrequeststate)/`tracks`, [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) | 표시·변경: 사람×제공 회사 단위의 회원 자격과 입회 상태를 보여 주고, 입회 상태 변경을 업무관리에 의뢰하거나(`JoinStatusRequestButton`) 입회 관련 연락을 보내며 「連絡の記録」를 보여 준다. |
| 「契約・枠」 탭 | 자녀별 계약([`ChildContract`](../../data-catalog/03-order.md#childcontract), `memberTypeCode`, 자치체 코드), 상품 카탈로그 행, [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), 이용 실적 기반 「使った時間と残り」(`EntitlementUsageList`), 이용 범위 「利用枠」 | 표시·변경: 계약 서비스를 자녀 단위로 보여 주고, 카탈로그 행을 눌러 계약 추가(`addContract`), 「終了」로 계약 종료(`endContract`), 계약 서류 입력(`setContractDocument`)을 한다. 확정 실적으로 연도별 사용 시간과 남은 범위를 계산해 보여 준다. |
| 「お世話の希望」 탭 | `familyProfileOfMember`로 구한 [`FamilyProfile`](../../data-catalog/01-member.md#familyprofile)([`useFamilyProfileRecordStore.records`](../../data-catalog/10-stores.md) 우선, 없으면 [`mockFamilyProfiles`](../../data-catalog/11-datasets.md))의 `profilingCategories[].items[].answer`, [`usePreferenceProxyLogStore.entries`](../../data-catalog/10-stores.md) | 입력·변경: 카테고리별 돌봄 희망 답을 보여 주고, 운영자가 대신 고쳐 저장하면 프로필을 저장하고 변경 이력(대리 입력 로그)을 남긴다. 아래에 이 회원의 대리 입력 이력을 보여 준다. |
| 「会話ログ」 탭 | [`mockClientProfilingOverviews`](../../data-catalog/11-datasets.md)(`totalConversations`, `lastInteraction`), [`mockConversations`](../../data-catalog/11-datasets.md)(`messages`, `summary`, `profilingItemsExtracted`) | 표시: AI 에이전트와의 대화 수·최종 대화일·추출 항목 수를 집계하고, 가장 최근 대화를 말풍선으로 미리 보여 준다. |
| 「予約・利用履歴」 탭 | `ClientOrderCalendar`(`useOperationalOrders`의 이 회원 [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)), [`mockServiceRequests`](../../data-catalog/11-datasets.md)(`requestedDate`, `timeSlot`, `childNames`, `matchedNannyName`, `requirements`, `status`) | 표시·이동: 회원 예약을 월 달력으로 보여 주고, 접힌 「アプリからの依頼履歴」에 앱 의뢰 이력을 보여 준다. 의뢰 행을 누르면 실적 목록(`/admin/results?client=`)으로 이동한다. |
| 「会員からの問合せ」 탭 | [`useInquiryLogStore.entries`](../../data-catalog/10-stores.md#inquirylogstate)를 `memberInquiriesOf`로 거른 [`Inquiry`](../../data-catalog/07-communication.md#inquiry)(`id`, `receivedAt`, `fromName`, `mbrno`, `source`, `category`, `content`, `assignedTo`, `status`) | 집계·필터: 「会員問合せ合計」「受付未対応」「対応中」「今月CTI件数」를 세고, 집계 카드를 눌러 상태로 거르며 검색어로 찾는다. 표는 읽기 전용이다. |
| 「会員向けお知らせ」 / 「災害時連絡（会員向け）」 탭 | 화면 안 상수 `CLIENT_NOTICES`, `DISASTER_EVENTS` | 표시: 공지 목록(공개일·제목·카테고리·대상·상태·개봉률)과 재해 이벤트 목록(대상·응답·안부 확인·응답률)을 보여 준다. 공지 작성 폼은 검증만 하고 저장하지 않는다. |

## 검색·필터 조건

- 「会員名 (氏名)」: [`AdminClient.name`](../../data-catalog/03-order.md#adminclient) 또는 [`AdminClient.area`](../../data-catalog/03-order.md#adminclient) 부분 일치
- 「会員名 (カナ)」: [`AdminClient.nameKana`](../../data-catalog/03-order.md#adminclient) 부분 일치
- 「会員番号」: [`AdminClient.mbrno`](../../data-catalog/03-order.md#adminclient) 부분 일치 (URL 쿼리 `mbrno`)
- 「電話番号」: 회원 전화번호 하이픈 무시 부분 일치
- 「支社」: [`AdminClient.branch`](../../data-catalog/03-order.md#adminclient) (広尾/新宿/恵比寿)
- 「サービス区分」: [`CLIENT_CATEGORY_FILTER_OPTIONS`](../../data-catalog/11-datasets.md), 회원의 서비스 구분 코드
- 「契約種別」(상세 검색): [`AdminClient.contractType`](../../data-catalog/03-order.md#adminclient) (月極/スポット/年間)
- 「状態 (複数選択可)」(상세 검색): [`CLIENT_STATUS_FILTER_OPTIONS`](../../data-catalog/11-datasets.md), [`AdminClient.joinStatus`](../../data-catalog/03-order.md#adminclient)를 회원 상태로 바꿔 비교
- 「法人内コード」「法人契約番号」「法人名」「法人名 (カナ)」(상세 검색): [`AdminClient.corpMbr.corpCode`](../../data-catalog/03-order.md#adminclient), [`AdminClient.corpMbr.contractNo`](../../data-catalog/03-order.md#adminclient), [`AdminClient.corpInf.name`](../../data-catalog/03-order.md#adminclient), [`AdminClient.corpInf.nameKana`](../../data-catalog/03-order.md#adminclient)
- 범위 「会員」/「非会員（会員登録なし）」
- 상세 패널 열기: URL 쿼리 `open`(회원번호)
- 문의 탭: 검색어, 집계 카드(合計/受付未対応/対応中/今月CTI)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ 入会受付 | 신규 회원 입력 폼. 저장하면 [`useRegisteredClientsStore.addClient`](../../data-catalog/10-stores.md#registeredclientsstate)로 회원([`CooSysClient`](../../data-catalog/03-order.md#coosysclient), 새 회원번호, 초기 입회 상태)을 추가하고, 법인 회원이면 [`useBizMemberRequestStore.receive`](../../data-catalog/10-stores.md#bizmemberrequeststate)로 업무관리에 「新規登録（法人）」 의뢰를 넣는다. 이후 목록을 그 회원번호로 거른다 |
| 자녀 마스터 편집(「お子様のマスタ情報」) | [`useClientOverlayStore.patchChild`](../../data-catalog/10-stores.md#clientoverlaystate)로 자녀 정보를 고치고 변경 이력(`childPatchLog`)을 남긴다 |
| 請求先情報 保存 | [`useClientOverlayStore.patchBillingInfo`](../../data-catalog/10-stores.md#clientoverlaystate)로 청구처 정보를 덮어쓴다 |
| 用途別のメール送付先 | [`useContactRecipientsStore.setRecipient`](../../data-catalog/10-stores.md#contactrecipientsstate)로 용도별 메일 수신처를 바꾼다 |
| 好み・アサイン注意 추가 | [`useClientAssignNoteStore.addNote`](../../data-catalog/10-stores.md)로 배정 주의 메모를 추가한다 |
| Direct 停止 / 再開 | [`useClientOverlayStore.suspendDirect`](../../data-catalog/10-stores.md#clientoverlaystate)(이유 포함) / `resumeDirect`, 이력은 `directSuspendLog` |
| お子様の追加 | [`useClientOverlayStore.addChild`](../../data-catalog/10-stores.md#clientoverlaystate) |
| 계약 추가 / 「終了」 / 계약 서류 | [`useClientOverlayStore.addContract`](../../data-catalog/10-stores.md#clientoverlaystate) / `endContract` / `setContractDocument` |
| {코드}（{단계}）へ・業務管理へ依頼 | [`useBizMemberRequestStore.receive`](../../data-catalog/10-stores.md#bizmemberrequeststate)로 입회 상태 변경(`join_status_change`) 의뢰를 넣는다. 처리 중 의뢰가 있으면 버튼 대신 상태를 보여 준다 |
| 送信する (입회 연락) | [`useContactLogStore.send`](../../data-catalog/10-stores.md#contactlogstate)로 연락을 보내고 기록한다 |
| お世話の希望 保存 | [`useFamilyProfileRecordStore.save`](../../data-catalog/10-stores.md)로 프로필 저장, [`usePreferenceProxyLogStore.record`](../../data-catalog/10-stores.md)로 대리 입력 이력 기록, 같은 회원이면 [`useAiAgentStore.setState`](../../data-catalog/10-stores.md#aiagentstate)로 회원 앱 쪽 프로필도 갱신 |
| お金の一枚（業務管理） | 데이터 변경 없음. `/biz?member=<회원번호>`로 이동 |
| お知らせ作成 / 編集 | 저장하지 않음(목업 안내 토스트만 표시) |

## 목업 특이사항

- 목록은 `useAdminClientsMerged`가 목업 고객([`mockAdminClients`](../../data-catalog/11-datasets.md)/[`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) 계열)에 신규 등록([`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)), 수정분([`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate)), 상태 전환을 덮어써 만든 뒤 모든 검색 조건을 화면에서 거른다. 실제 구현에서는 검색 조건을 받는 회원 목록 API와 페이지네이션이 필요하다.
- 목록용 [`AdminClient`](../../data-catalog/03-order.md#adminclient)와 상세용 [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)가 따로 있고 `lookupCooSysClientForAdminMerged`로 이어 붙인다. CooSys 데이터가 없으면 「つながり」「会員資格」「契約・枠」 탭을 보여 주지 못한다. 실제로는 하나의 회원 모델로 합쳐야 한다.
- 「次回利用」은 행마다 전체 오더를 걸러 계산한다. 실제로는 서버가 목록 응답에 다음 예약을 담아야 한다.
- 「派遣準備情報」의 인터폰·고정전화·언어, 「災害時情報」 피난 장소, 직업, 「セキュリティ情報」(MFA·최종 로그인 등)는 「未登録」 고정 표시다. 「会員向けお知らせ」「災害時連絡」 탭의 목록·집계 숫자(평균 개봉률 74%, 등록 회원 1245 등)는 하드코딩이다.
- 「会話ログ」와 앱 의뢰 이력은 [`mockConversations`](../../data-catalog/11-datasets.md), [`mockServiceRequests`](../../data-catalog/11-datasets.md), [`mockClientProfilingOverviews`](../../data-catalog/11-datasets.md) 목업에서 [`AdminClient.id`](../../data-catalog/03-order.md#adminclient)로 찾는다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 24개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAiAgentStore`](../../data-catalog/10-stores.md#aiagentstate) | `currentClientId`, `familyProfile`, `isLoaded`, `visitRecords` | `setState` | useDisplayFamilyProfile, useMemberNannyDiscovery, 화면 본체 |
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/ClientAssignNotes, admin/ClientRegisterModal, admin/EnrollmentContactForm 외 2 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices`, `terminations` | — | admin/ClientRegisterModal, useMasterVersions |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `received`, `tracks` | `receive` | admin/ClientRegisterModal, admin/JoinStatusRequestButton |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `methodChangeRequests` | — | usePaymentMethodRegister |
| [`useClientAssignNoteStore`](../../data-catalog/10-stores.md) | `addNote`, `notes` | — | admin/ClientAssignNotes |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `childPatchLog`, `directSuspendLog`, `overlays` | `addChild`, `addContract`, `endContract`, `patchBillingInfo`, `patchChild`, `resumeDirect`, `setContractDocument`, `suspendDirect` | admin/BillingInfoBlock, admin/ContractDocumentForm, admin/PersonDetailTabs 외 4 |
| [`useConsentStore`](../../data-catalog/10-stores.md#consentstate) | `records` | — | useMemberNannyDiscovery, 화면 본체 |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | `records` | `send` | admin/PersonDetailTabs, biz/ContactComposer |
| [`useContactRecipientsStore`](../../data-catalog/10-stores.md#contactrecipientsstate) | `overrides` | `setRecipient` | admin/ClientContactActions, admin/EnrollmentContactForm, 화면 본체 |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | person/EntitlementUsageList, useMasterVersions |
| [`useFamilyProfileRecordStore`](../../data-catalog/10-stores.md) | `records`, `save` | — | 화면 본체 |
| [`useInquiryLogStore`](../../data-catalog/10-stores.md#inquirylogstate) | `entries` | — | 화면 본체 |
| [`useLineWorksStore`](../../data-catalog/10-stores.md#lineworksstate) | `links` | — | admin/ClientContactActions |
| [`useMemberNannyFavoritesStore`](../../data-catalog/10-stores.md) | `byClient` | — | useMemberNannyDiscovery, 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions, useMemberNannyDiscovery |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useNannyAvailabilityStore`](../../data-catalog/10-stores.md#nannyavailabilitystate) | `entries` | — | useMemberNannyDiscovery |
| [`useNannyFlagsStore`](../../data-catalog/10-stores.md#nannyflagsstate) | `dashinStop` | — | useMemberNannyDiscovery |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | admin/PersonDetailTabs, useMasterVersions, useMemberNannyDiscovery |
| [`usePreferenceProxyLogStore`](../../data-catalog/10-stores.md) | `entries`, `record` | — | 화면 본체 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | `addClient` | admin/ClientRegisterModal, useMasterVersions, usePaymentMethodRegister |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useAdminClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/ClientOrderCalendar, 화면 본체 |

### 엔티티·타입 20개

[`AdminClient`](../../data-catalog/03-order.md#adminclient) · [`BillingInfo`](../../data-catalog/05-billing.md#billinginfo) · [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ChatMessage`](../../data-catalog/01-member.md#chatmessage) · [`ChildContract`](../../data-catalog/03-order.md#childcontract) · [`ClientOverlay`](../../data-catalog/01-member.md#clientoverlay) · [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`CooSysChild`](../../data-catalog/03-order.md#coosyschild) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`DashinStopOverride`](../../data-catalog/02-nanny.md#dashinstopoverride) · [`DiscoverySlot`](../../data-catalog/01-member.md#discoveryslot) · [`FamilyProfile`](../../data-catalog/01-member.md#familyprofile) · [`HoverCardPosition`](../../data-catalog/09-system.md#hovercardposition) · [`Inquiry`](../../data-catalog/07-communication.md#inquiry) · [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) · [`OrderLogEntry`](../../data-catalog/03-order.md#orderlogentry) · [`OrderOverlay`](../../data-catalog/03-order.md#orderoverlay) · [`Relationship`](../../data-catalog/01-member.md#relationship) · [`VisitRecord`](../../data-catalog/01-member.md#visitrecord)

### 목업 레코드 데이터 39개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | 직접 | `lib/mock-data-admin.ts` |
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | lib | `lib/customer-contact.ts` |
| `CONTRACT_FORMS` | 4 | [`ContractFormDef`](../../data-catalog/06-master.md#contractformdef) | lib | `lib/service-hierarchy.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `KYOTAKU_WARD_RULES` | 6 | [`KyotakuWardRule`](../../data-catalog/06-master.md#kyotakuwardrule) | lib | `lib/service-rules.ts` |
| `LW_TALKS` | 7 | [`LwTalk`](../../data-catalog/07-communication.md#lwtalk) | 직접 | `lib/mock-data-lineworks.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | 직접 | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockClientProfilingOverviews` | 7 | [`ClientProfilingOverview`](../../data-catalog/01-member.md#clientprofilingoverview) | 직접 | `lib/mock-data-ai-agent.ts` |
| `mockConversations` | 1 | [`Conversation`](../../data-catalog/01-member.md#conversation) | 직접 | `lib/mock-data-ai-agent.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockFamilyProfiles` | 2 | [`FamilyProfile`](../../data-catalog/01-member.md#familyprofile) | 직접 | `lib/mock-data-ai-agent.ts` |
| `mockNannyLetters` | 4 | [`NannyLetter`](../../data-catalog/01-member.md#nannyletter) | lib | `lib/mock-data-ai-agent.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockRecommendations` | 3 | [`NannyRecommendation`](../../data-catalog/01-member.md#nannyrecommendation) | lib | `lib/mock-data-ai-agent.ts` |
| `mockServiceRequests` | 11 | [`ServiceRequest`](../../data-catalog/01-member.md#servicerequest) | 직접 | `lib/mock-data-ai-agent.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `mockVisitRecords` | 5 | [`VisitRecord`](../../data-catalog/01-member.md#visitrecord) | lib | `lib/mock-data-ai-agent.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |
| `NON_MEMBER_PERSONS` | 3 | [`NonMemberPerson`](../../data-catalog/01-member.md#nonmemberperson) | 직접 | `lib/mock-data-person.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `SERVICE_COMPANIES` | 2 | [`ServiceCompany`](../../data-catalog/06-master.md#servicecompany) | lib | `lib/service-hierarchy.ts` |
| `SERVICE_DIVISIONS` | 2 | [`ServiceDivision`](../../data-catalog/06-master.md#servicedivision) | lib | `lib/service-hierarchy.ts` |
| `SERVICE_MIDDLE_CATEGORIES` | 8 | [`ServiceMiddleCategory`](../../data-catalog/06-master.md#servicemiddlecategory) | lib | `lib/service-hierarchy.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 5개

[`BillingInfoField`](../../code-catalog/05-billing.md#billinginfofield) · [`ConciergeMood`](../../code-catalog/01-member.md#conciergemood) · [`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose) · [`JoinStatusCode`](../../code-catalog/03-order.md#joinstatuscode) · [`MembershipStatus`](../../code-catalog/01-member.md#membershipstatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 54개, 라벨·표시용 상수 45개</summary>

**마스터·설정 상수**: `ADJUSTMENT_REASONS`¹, `ALLERGY_TERMS`¹, `APPROACH_TO_TERMS`¹, `BILLING_INFO_BLANKS`, `BILLING_UNIT_MINUTES`¹, `BIZ_BRANCHES`¹, `CDN_TEAM`¹, `CONTACT_PURPOSES`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `EMPTY_CRITERIA`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `EMPTY_PREFERENCE`¹, `ENGLISH_TERMS`¹, `ENROLLMENT_CONTACT_PURPOSES`, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `EXECUTABLE_CHANGE_TYPES`¹, `FAMILY_CARE_COMPANY`¹, `FUNNEL_STAGES`¹, `MAINLINE_STAGES`¹, `MASTER_VERSION_FIELDS`¹, `MEMBER_APP_REQUEST_KINDS`¹, `MEMBER_COURSE_PRICE_BOOKS`¹, `MEMBER_DIRECT_DEMO_ORDERS`, `MEMBER_ROSTER`¹, `MOCK_MEMBER_VISIT_REPORT_SAMPLE`¹, `mockAdminNannies`, `NANNY_APP_OWN_ORDERS`, `NANNY_APP_SEED_APPROACHES`¹, `NANNY_BRANCHES`¹, `NEARBY_CARE_DEMO_AREAS`, `NOTE_FIELD_OF`¹, `ORDER_CARE_CONTENTS`¹, `ORDER_CATEGORIES`¹, `PRIOR_GUEST_EPISODES`, `PRODUCT_ROWS`¹, `PROFILING_CATEGORIES_TEMPLATE`¹, `REASON_PRIORITY`¹, `RECEIVED_METHODS`¹, `REPORT_PURPOSES`¹, `REPORT_RECIPIENT`¹, `REQUIRED_TAB_STATUSES`¹, `SEED_MEMBER_DIRECT_OVERLAYS`¹, `SERVICE_RULES_BY_CODE`¹, `STAFF_REQUEST_CHANGE_TYPES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹, `TRANSPORT_MODES`¹, `WEEKDAYS`¹

**라벨·표시용**: `AGE_BAND_LABELS`¹, `AGE_EVALUATION_BASIS_LABEL`¹, `AVAILABLE_SERVICES_PLACEHOLDER`¹, `BILLING_INFO_FIELD_LABEL`, `CHANNEL_LABEL`¹, `CHILD_CARED_LABEL`¹, `CHILD_DECISION_LABEL`¹, `CLIENT_CATEGORY_FILTER_OPTIONS`, `CLIENT_STATUS_FILTER_OPTIONS`, `COMPATIBILITY_LABEL`¹, `CONTACT_PURPOSE_LABEL`, `CONTRACT_ROLE_LABEL`¹, `CORPORATE_TERM_LABEL`¹, `COST_METHOD_LABEL`¹, `ENROLLMENT_FEE_POLICY_LABEL`, `ENROLLMENT_LIST_CSV_COLUMNS`¹, `ENTITLEMENT_SCOPE_LABEL`, `ENTITLEMENT_UNIT_LABEL`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `MASTER_VERSION_KIND_LABEL`¹, `MEMBER_FACING_STATUS_LABEL`¹, `MEMBER_REQUEST_STATUS_LABEL`, `MEMBER_REQUEST_TYPE_LABEL`¹, `MEMBERSHIP_STATUS_LABEL`, `NANNY_NOTICE_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`¹, `PAYMENT_CHANNEL_LABEL`¹, `PAYMENT_STATUS_LABEL`, `RECEIVABLE_REQUEST_STATUS_LABEL`¹, `RELATIONSHIP_KIND_LABEL`, `REPORT_PURPOSE_LABEL`¹, `REQUEST_CHANNEL_LABEL`¹, `REQUEST_STATUS_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹, `SERVICE_TIER_LABEL`, `SOURCE_TONE`¹, `SPONSOR_KIND_LABEL`, `STATUS_LABEL`, `STATUS_TONE`, `SUBSIDY_PROGRAM_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>65개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/billing-info.ts` | `BILLING_INFO_FIELD_LABEL`, `BillingInfo`, `BillingInfoField`, `baseBillingInfo`, `missingBillingFields`, `validateBillingInfo` | admin/BillingInfoBlock |
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-assign-notes.ts` | `assignNotesOfMember` | admin/ClientAssignNotes |
| `lib/client-calendar.ts` | `buildMonthGrid`, `resolveCalendarAnchor`, `shiftMonth` | admin/ClientOrderCalendar |
| `lib/client-care-places.ts` | `orderCarePlacesOf` | 화면 본체 |
| `lib/client-filters.ts` | `CLIENT_CATEGORY_FILTER_OPTIONS`, `CLIENT_STATUS_FILTER_OPTIONS`, `membershipStatusOfJoinLabel`, `serviceCategoriesOfClient` | 화면 본체 |
| `lib/client-member-inquiries.ts` | `memberInquiriesOf`, `searchMemberInquiries`, `summarizeMemberInquiries` | 화면 본체 |
| `lib/client-member-portal.ts` | `consentOwnerClientId`, `consentView`, `favoriteNannyRows`, `usualPreferenceView` | 화면 본체 |
| `lib/client-overlay.ts` | `ChildPatch`, `ClientOverlay`, `contractMunicipalityBlockReason`, `contractMunicipalityOptions`, `describeChildPatch`, `endedContractsOf` 외 2 | admin/ChildMasterEditModal, admin/PersonDetailTabs, useMemberNannyDiscovery |
| `lib/client-payment.ts` | `PAYMENT_STATUS_LABEL`, `deriveClientPayments`, `paymentWarning` | 화면 본체 |
| `lib/client-profile-card.ts` | `buildClientProfileCard`, `buildPreferenceProxyChanges`, `familyProfileOfMember` | 화면 본체, admin/order-detail/shared |
| `lib/client-summary.ts` | `buildContractServiceLines`, `contractServiceTone` | admin/PersonDetailTabs, 화면 본체 |
| `lib/concierge-mood.ts` | `ConciergeMood` | ai-agent/ConciergeAvatar |
| `lib/consultation-search.ts` | `isCancelledOrder`, `orderOnDate` | admin/ClientOrderCalendar, 화면 본체 |
| `lib/contact-recipients.ts` | `CONTACT_PURPOSES`, `CONTACT_PURPOSE_LABEL`, `recipientOf` | admin/ClientContactActions, admin/EnrollmentContactForm, 화면 본체 |
| `lib/contract-document.ts` | `parseContractDocumentInput` | admin/ContractDocumentForm |
| `lib/corporate-enrollment.ts` | `ENROLLMENT_FEE_POLICY_LABEL`, `enrollmentFeePolicyOf` | admin/ClientRegisterModal |
| `lib/corporate-terms.ts` | `isContractActiveInMonth` | admin/ClientRegisterModal |
| `lib/customer-contact.ts` | `CONTACT_PURPOSE_LABEL`, `ContactPurpose`, `ContactTemplate`, `contactsOfMember`, `renderContactTemplate` | admin/EnrollmentContactForm, admin/PersonDetailTabs, biz/ContactComposer |
| `lib/dashin-stop.ts` | `withoutDashinStopped` | useMemberNannyDiscovery |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/enrollment-contact.ts` | `ENROLLMENT_CONTACT_PURPOSES`, `EnrollmentContactPurpose`, `contactAtLabel`, `defaultEnrollmentContactOf`, `enrollmentContactVars`, `enrollmentTemplatesOf` | admin/EnrollmentContactForm, admin/PersonDetailTabs |
| `lib/entitlement-usage.ts` | `entitlementUsageOf`, `formatUsage` | person/EntitlementUsageList |
| `lib/hover-card-position.ts` | `HoverCardPosition`, `hoverCardPosition` | useRowHoverPreview |
| `lib/join-status-steps.ts` | `joinStepLabelOf` | admin/PersonDetailTabs, 화면 본체 |
| `lib/line-works.ts` | `effectiveMbrno` | admin/ClientContactActions |
| `lib/master-versions.ts` | `asOfDate` | admin/PersonDetailTabs, useMasterVersions |
| `lib/master/contractor.ts` | `corporateContractsForMembers` | admin/ClientRegisterModal |
| `lib/master/municipality-master.ts` | `municipalityByCode` | admin/PersonDetailTabs |
| `lib/member-app-places.ts` | `describePlace`, `savedPlacesOf` | 화면 본체 |
| `lib/member-funnel.ts` | `ReceptionFunnelRoute`, `stageDef`, `stageOfJoinStatus` | admin/ClientRegisterModal, admin/JoinStatusRequestButton, admin/PersonDetailTabs |
| `lib/member-nanny-area-history.ts` | `NEARBY_CARE_DEMO_AREAS`, `areaOfStation` | useMemberNannyDiscovery |
| `lib/member-nanny-discovery.ts` | `DiscoverySlot`, `discoverNannies`, `publicNanny` | useMemberNannyDiscovery |
| `lib/member-order-bridge.ts` | `memberChildNamesOf` | useMemberNannyDiscovery |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/member-preference-match.ts` | `preferenceFromProfile` | useMemberNannyDiscovery |
| `lib/member-request.ts` | `MEMBER_REQUEST_STATUS_LABEL` | admin/JoinStatusRequestButton |
| `lib/member-view-mode.ts` | `emptyFamilyProfileFor`, `isMemberAppPath`, `resolveClientIdForMbrno` | common/DialogSurface, useDisplayFamilyProfile, 화면 본체 |
| `lib/member-visit-view.ts` | `orderVisitId` | useMemberNannyDiscovery |
| `lib/mock-clock.ts` | `mockNow` | admin/ClientAssignNotes, admin/ClientOrderCalendar, admin/ClientRegisterModal 외 5 |
| `lib/mock-data-admin.ts` | `ADMIN_MANAGED_NANNY_BASE`, `mockAdminClients`, `mockAdminNannies` | useDisplayFamilyProfile, useMemberNannyDiscovery, 화면 본체 |
| `lib/mock-data-ai-agent.ts` | `mockClientProfilingOverviews`, `mockConversations`, `mockFamilyProfiles`, `mockServiceRequests` | 화면 본체 |
| `lib/mock-data-biz.ts` | `BILLING_INFO_BLANKS`, `buildClosingSource` | admin/BillingInfoBlock |
| `lib/mock-data-coosys.ts` | `COOSYS_NANNIES`, `COOSYS_ORDERS`, `ChildContract`, `CooSysChild`, `CooSysClient`, `CooSysOrder` 외 4 | admin/BillingInfoBlock, admin/ChildMasterEditModal, admin/ClientAssignNotes 외 9 |
| `lib/mock-data-inquiries.ts` | `Inquiry`, `STATUS_LABEL`, `STATUS_TONE` | 화면 본체 |
| `lib/mock-data-lineworks.ts` | `LW_TALKS` | admin/ClientContactActions |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_OWN_ORDERS`, `NannyNgEntry` | useMemberNannyDiscovery |
| `lib/mock-data-person.ts` | `NON_MEMBER_PERSONS`, `NON_MEMBER_RETENTION_NOTE`, `PRIOR_GUEST_EPISODES`, `ageDisplayFromBirthMonth`, `childRelationshipsOf`, `costSharingRuleFor` 외 2 | admin/PersonDetailTabs, 화면 본체 |
| `lib/mock-member-direct-seed.ts` | `MEMBER_DIRECT_DEMO_ORDERS` | useMemberNannyDiscovery |
| `lib/order-approach.ts` | `formatLogTimestamp` | 화면 본체 |
| `lib/order-child-rows.ts` | `childRowsOf` | admin/ClientOrderCalendar |
| `lib/order-contract-service.ts` | `membershipRequiredForContract` | admin/PersonDetailTabs |
| `lib/order-new-rules.ts` | `JoinStatusCode` | admin/JoinStatusRequestButton |
| `lib/order-overlay.ts` | `OrderLogEntry`, `OrderOverlay`, `applyOverlay` | admin/PersonDetailTabs, useMemberNannyDiscovery, admin/order-detail/shared |
| `lib/payment-method-effective.ts` | `paymentMethodRegister`, `registeredPaymentMethodLabel`, `registeredPaymentMethodOf` | admin/BillingInfoBlock, usePaymentMethodRegister |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |
| `lib/person-model.ts` | `ENTITLEMENT_SCOPE_LABEL`, `ENTITLEMENT_UNIT_LABEL`, `MEMBERSHIP_STATUS_LABEL`, `MembershipStatus`, `RELATIONSHIP_KIND_LABEL`, `Relationship` 외 2 | admin/PersonDetailTabs, person/EntitlementUsageList, person/MembershipBadge 외 1 |
| `lib/product-catalog.ts` | `buildCatalogRows`, `catalogRowBlockReason`, `contractOwnerOfRow`, `searchCatalogRows` | admin/PersonDetailTabs |
| `lib/product-master.ts` | `SERVICE_TIER_LABEL` | person/EntitlementUsageList |
| `lib/profiling-options.ts` | `parseProfilingOptionAnswer`, `toggleProfilingOption` | 화면 본체, admin/order-detail/shared |
| `lib/service-hierarchy.ts` | `dedupeContracts`, `findMemberServiceType`, `formatFourLayerPath`, `fourLayerPathOf` | admin/PersonDetailTabs |
| `lib/service-rules.ts` | `serviceRulesOf` | admin/PersonDetailTabs |
| `types/admin.ts` | `AdminClient` | admin/ClientContactActions, 화면 본체 |
| `types/ai-agent.ts` | `ChatMessage`, `FamilyProfile`, `VisitRecord` | ai-agent/ChatBubble, useDisplayFamilyProfile, useMemberNannyDiscovery |

</details>

### 포함 파일

<details><summary>38개</summary>

- `pages/admin/Clients.tsx`
- `hooks/usePaymentMethodRegister.ts`
- `components/admin/ClientContactActions.tsx`
- `components/admin/ClientOrderCalendar.tsx`
- `components/common/PortalIcon.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/table-density.ts`
- `components/common/SidePanel.tsx`
- `components/common/Modal.tsx`
- `components/common/Toast.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/ai-agent/ChatBubble.tsx`
- `hooks/useRowHoverPreview.ts`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `components/admin/PersonDetailTabs.tsx`
- `components/admin/ClientRegisterModal.tsx`
- `components/admin/ChildMasterEditModal.tsx`
- `components/admin/BillingInfoBlock.tsx`
- `components/admin/ClientAssignNotes.tsx`
- `pages/admin/order-detail/shared.tsx`
- `hooks/useMemberNannyDiscovery.ts`
- `components/common/openable-row.ts`
- `components/person/MembershipBadge.tsx`
- `components/common/Icons.tsx`
- `hooks/url-search-state.ts`
- `components/common/DialogSurface.tsx`
- `components/ai-agent/ConciergeAvatar.tsx`
- `components/common/data-table-styles.ts`
- `components/person/RelationChip.tsx`
- `components/person/EntitlementUsageList.tsx`
- `components/admin/JoinStatusRequestButton.tsx`
- `components/admin/ContractDocumentForm.tsx`
- `components/admin/EnrollmentContactForm.tsx`
- `components/common/Panel.tsx`
- `hooks/useDisplayFamilyProfile.ts`
- `hooks/useMasterVersions.ts`
- `components/biz/ContactComposer.tsx`

</details>
