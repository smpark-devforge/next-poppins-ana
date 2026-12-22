# 新規入力 — AdminOrderNew

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/orders/new` |
| 화면 파일 | `pages/admin/OrderNew.tsx` (`AdminOrderNew`) |
| URL 쿼리 키 | `consultation`, `date`, `draft`, `inquiry`, `mbrno` |
| 포함 파일 | 화면·컴포넌트 42개, 10,291줄 |

## 화면 개요

CDN(코디네이터)가 전화·LINE WORKS 등으로 받은 의뢰를 오더로 신규 등록하는 화면. 「基本情報」「マッチング」 두 단계 폼으로 회원·일시·아이·서비스·연락사항과 매칭 방식·지명을 입력하고, 입력 중에는 초안을 자동 저장하며 등록 시 일정 행 수만큼 [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)를 생성한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 메모 패널 「新規入力」 우측 `OrderMemoPanel` | 자유 메모 텍스트, [`MemoInterpreter`](../../data-catalog/03-order.md#memointerpreter), [`MemoContext`](../../data-catalog/03-order.md#memocontext), [`MemoProposal`](../../data-catalog/03-order.md#memoproposal), [`MemoInterpretationResult`](../../data-catalog/03-order.md#memointerpretationresult) | 입력 — 통화 메모를 붙여넣으면 메모 해석기(`lib/order-memo-interpret.ts`)가 일시·아이·장소·송영·요망 등을 제안하고, 선택한 항목을 폼 필드에 반영한다. 읽지 못한 부분은 연락사항에 덧붙인다. |
| 인계 배너 (입회 전 상담 「入会前の相談を引き継ぎました」, LINE WORKS 배너) | [`LineworksOrderHandoff`](../../data-catalog/03-order.md#lineworksorderhandoff)(sessionStorage), 상담 기준(`consultation`), [`useInquiryLogStore.entries`](../../data-catalog/10-stores.md#inquirylogstate) | 표시 — URL 쿼리(`consultation=1`, `mbrno`, `inquiry`)로 들어오면 상담·LINE WORKS·문의 로그의 날짜·시간·메모를 폼 초기값과 「CDN 連絡事項」에 채우고 출처를 배너로 보여 준다. |
| ① 의뢰자(회원) 검색 「① 依頼者（会員）検索」 / 「会員情報（自動取得）」 | `useCoosysClientsMerged` → [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)([`CooSysClient.mbrno`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.nameSei`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.nameMei`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.station`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.corpName`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.corpContractNo`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.joinStatus`](../../data-catalog/03-order.md#coosysclient)), `usePaymentMethodRegister`, [`ClientSearchTarget`](../../data-catalog/01-member.md#clientsearchtarget), 「受付方法（実経路）」 [`ReceivedMethod`](../../code-catalog/03-order.md#receivedmethod), 「連絡方法／連絡先」, 「交通費請求」 [`TravelFeeBilling`](../../code-catalog/06-master.md#travelfeebilling) | 입력·표시 — `ClientSearchModal`로 이름·가나·전화번호 검색해 회원을 고르면 회원번호·고객명·최근역·법인명·법인계약No·지불방법(「お支払い情報」)을 자동 표시하고, 입회 상태·결제수단 미등록 경고를 띄운다. 접수 방법·연락 방법·교통비 청구 방식을 입력한다. |
| 회원 이력 (「過去のご利用」, 응대 이력 모달, 배정 메모) | `useOrders` → [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)([`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.careLocation`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.pickupDetail`](../../data-catalog/03-order.md#coosysorder)), `useClientInteractions` → [`InteractionEvent`](../../data-catalog/01-member.md#interactionevent), [`useClientAssignNoteStore.notes`](../../data-catalog/10-stores.md) | 표시·입력 — 선택 회원의 과거 오더 최대 10건을 보여 주고 「複製」로 아이·장소·송영·요망을 폼에 복사(`applyPastOrder`)하거나 `PastOrderModal`로 내용을 본다. `ClientInteractionsModal`에서 LINE WORKS·AI 에이전트·접수 기록을 시계열로 확인한다. |
| ② 이용 일시 「② 利用日時」 (「開始日時 *」「終了日時 *」「日程を追加」) | `orderDate`/`endDate`/`startTime`/`endTime`, 추가 일정 `ScheduleRow[]`(행별 대상 아이 `childUsrnos`), [`RangeSelection`](../../data-catalog/09-system.md#rangeselection) | 입력 — 시작·종료 일시를 넣고 「日程を追加」로 일정 행을 늘린다. 일정 행 하나가 오더 1건이 된다. 날짜 넘김·심야대(22:00〜05:00) 포함 시 경고를 낸다. |
| ③ 대상 아이 「③ 対象のお子様（サービスを受ける人）」 / 「同伴ビジター」 | [`CooSysClient.children`](../../data-catalog/03-order.md#coosysclient)(`usrno`, 이름, `contracts`), `sickChildUsrnos`·`infectedChildUsrnos`·`sickChildConditions`, [`VisitorRow`](../../data-catalog/03-order.md#visitorrow)(이름·후리가나·나이·성별), [`MedicationRequestRef`](../../data-catalog/03-order.md#medicationrequestref) | 입력 — 서비스 받을 아이를 체크하고 체조(병아·감염) 상태를 고르면 `MedicalCheckModal`로 증상을 확인한다. 동반 비지터 정보를 행으로 추가한다. 과거 투약 의뢰 첨부를 참조 표시한다. |
| ④ 서비스 선택 「④ サービスの選択（契約サービス ／ オーダー種別）」 / ⑤ 「ナニー人数」「イレギュラー」 | [`MEMBER_SERVICE_TYPES`](../../data-catalog/11-datasets.md), [`SERVICE_DIVISIONS`](../../data-catalog/11-datasets.md), [`ORDER_TYPE_MASTER_ROWS`](../../data-catalog/11-datasets.md)(`odrcl`), [`ORDER_CATEGORIES`](../../code-catalog/03-order.md#order-categories), [`CostSplitLine`](../../data-catalog/01-member.md#costsplitline), [`IrregularCase`](../../data-catalog/03-order.md#irregularcase), [`IrregularCategory`](../../code-catalog/03-order.md#irregularcategory) | 입력 — 「サービス大区分」을 고르면 선택한 아이들이 계약한 「契約サービス」만 칩으로 보여 주고(미계약은 검색으로 강제 선택), 「細目・オーダー種別」을 고른다. 「費用負担プレビュー」로 비용 분담을 보여 준다. 나니 인원(1/2)과 이레귤러 분류를 입력하면 [`useIrregularStore`](../../data-catalog/10-stores.md#irregularstate)에 이레귤러 건이 생성된다. |
| ⑥〜⑩ 「⑥ お世話場所」「⑦ お世話の希望内容（12 種類）」「⑧ オプション」「⑨ 送迎詳細」「⑩ クーポン」 | `careLocation`(自宅/実家/その他)·역, [`ORDER_CARE_CONTENTS`](../../data-catalog/11-datasets.md), [`OptionRow`](../../data-catalog/03-order.md#optionrow)([`OPTION_MASTER_ROWS`](../../data-catalog/11-datasets.md)), [`ChildPickup`](../../data-catalog/03-order.md#childpickup)·송영 타입·「出発地」「経由地」「到着地」·[`TRANSPORT_MODES`](../../code-catalog/03-order.md#transport-modes), [`CouponRow`](../../data-catalog/03-order.md#couponrow)([`COUPON_MASTER_ROWS`](../../data-catalog/11-datasets.md)) | 입력 — 돌봄 장소(과거 장소 후보 제시), 희망 내용 12종 칩, 옵션 행·쿠폰 행 편집기(`OptionRowsEditor`, `CouponRowsEditor`), 송영 경로와 교통수단(`TransportModeModal`)을 입력한다. 프리미엄 옵션은 세대 계약 코드로 허용 여부를 판정한다. |
| ⑪ 연락사항·비고 「⑪ 連絡事項・備考」 | [`OrderNotes`](../../data-catalog/03-order.md#ordernotes): 「⑥ お客様からのご要望」`customerRequest`, 「① CDN 連絡事項」`cdnComment`, 「② アサイン注意事項」`assignNote`, 「③ 打診スタッフへ」`approachNote`, 「④ 承諾スタッフへ」`acceptedNote`, 「⑤ スタッフへの注意事項」`staffCautionNote`, [`PiiDetectionResult`](../../data-catalog/09-system.md#piidetectionresult) | 입력 — 공개 범위별(고객·타진 나니·확정 나니·사내)로 묶어 입력한다. 나니에게 보이는 문면은 개인정보 포함 여부를 검사해 `PiiWarning`으로 경고한다. |
| 2-1 매칭 방식 「2-1. マッチング方式（自動/手動）」 / 「2-1-1. 打診するナニーを選ぶ」 | [`MatchingMode`](../../code-catalog/03-order.md#matchingmode)(auto/manual), 「オーダー打診タイミング」(一斉/順次), 「掲示板」 [`BoardSettingOption`](../../code-catalog/03-order.md#boardsettingoption)(通常/不可/即掲示), `useNannyCandidates` → [`MatchingCandidate`](../../data-catalog/03-order.md#matchingcandidate), [`MatchingCandidateFilters`](../../data-catalog/03-order.md#matchingcandidatefilters), [`useMatchingWeightsStore.weights`](../../data-catalog/10-stores.md#matchingweightsstate), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`useNannyFlagsStore.dashinStop`](../../data-catalog/10-stores.md#nannyflagsstate)·`debutSupport`, [`FinderResult`](../../data-catalog/01-member.md#finderresult) | 필터·표시 — 자동이면 이력·상성·이동시간 가중치로 계산한 점수순 미리보기를, 수동이면 12축 상세 조건(`CandidateFilterPanel`)과 AI 나니 찾기(`AiNannyFinderPanel`)로 후보표(`CandidateTable`: 상성·최종 방문·방문 횟수·공석)를 보여 주고 지명 리스트에 추가한다. |
| 2-2 지명 「2-2. 指名」 | [`NominateType`](../../code-catalog/05-billing.md#nominatetype), `nominatedNannyCodes` → `useCoosysNannies` [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny)([`CooSysNanny.staffCode`](../../data-catalog/03-order.md#coosysnanny)), 이력 나니(`findHistoryNannyCodes`) | 입력 — 지명 리스트(최대 인원 제한)를 구성하고 순위를 위·아래로 바꾼다(순위=타진 우선순). `NannySearchModal`로 스태프 검색 추가, 「このリストを消化した後は？」에서 리스트 소진 후 처리를 [`HOPEPOPEXPT_OPTIONS`](../../data-catalog/11-datasets.md)(지명 7패턴) 중 하나로 골라 [`NominateType`](../../code-catalog/05-billing.md#nominatetype)으로 저장한다. |
| 등록 완료 패널 「オーダーを N 件登録しました」 / 「入力サマリ」 모달 | 등록된 [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder) 목록, 입력 요약 | 표시·이동 — 등록 후 오더 번호를 보여 주고 상세·목록으로 이동하거나 같은 회원으로 계속 등록한다. 요약 모달은 기본정보·돌봄 내용·지명/매칭·연락사항을 모아 보여 준다. |

## 검색·필터 조건

- URL 쿼리: `mbrno`(회원 미리 선택), `date`(이용일 초기값), `draft`(초안 복원), `inquiry`(문의 로그 연결·접수 방법 유추), `consultation=1`(입회 전 상담 인계)
- 회원 검색: 이름·가나·전화번호 (`ClientSearchModal`)
- 계약 서비스 검색: 미계약 서비스명·상품명 (`searchMemberServiceTypesWithProducts`)
- 오더 종별 검색: 「細目・オーダー種別」 키워드 (`searchOrderTypes`)
- 수동 매칭 후보 필터: 최저 랭크, 상성, 연령대, 최대 이동시간, 방문 이력, 지점, 지역, 다른 오더 중복, 신인 우선, 비활성·동물 NG 제외, 자격·스킬(AND/OR), 스태프 검색, 정렬 키(score 등)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 登録 | 입력 검증 후 [`buildCdnOrders`](../../data-catalog/11-datasets.md)로 일정 행마다 [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)(status '10')를 만들어 [`useMemberOrderStore.addOrder`](../../data-catalog/10-stores.md#memberorderstate)로 추가하고, [`useOrderOverlayStore.appendLogs`](../../data-catalog/10-stores.md#orderoverlaystate)에 「CDN受付で登録」 로그를 남긴다. 문의 로그가 있으면 [`useInquiryLogStore.linkOrder`](../../data-catalog/10-stores.md#inquirylogstate), 이레귤러 건이 있으면 [`useIrregularStore.attachOrder`](../../data-catalog/10-stores.md#irregularstate)로 첫 오더를 연결하고, 현재 초안은 [`useOrderDraftStore.discardDraft`](../../data-catalog/10-stores.md#orderdraftstate)로 삭제한다. |
| 下書きへ保存 | [`useOrderDraftStore.upsertDraft`](../../data-catalog/10-stores.md#orderdraftstate)로 [`OrderDraftPayload`](../../data-catalog/03-order.md#orderdraftpayload)를 저장하고 폼을 비운다(목록 「下書き」 탭에서 재개). 이레귤러 건이면 [`useIrregularStore.saveDraft`](../../data-catalog/10-stores.md#irregularstate)로 저장하고 `/admin/orders?tab=irregular`로 이동한다. |
| (자동 저장) | 입력 내용이 의미 있으면 변경 후 800ms 뒤 [`useOrderDraftStore.upsertDraft`](../../data-catalog/10-stores.md#orderdraftstate)로 자동 저장한다(origin: manual/lineworks/irregular). |
| 破棄 / 本当に破棄 | 두 번 눌러(「本当に破棄」) 확정하면 현재 초안을 [`useOrderDraftStore.discardDraft`](../../data-catalog/10-stores.md#orderdraftstate)로 삭제하고 `/admin/orders`로 이동한다. |
| イレギュラー 분류 선택 / 解除 | [`useIrregularStore.addCase`](../../data-catalog/10-stores.md#irregularstate)(신규)·`updateCase`(분류 변경)·`removeCase`(해제)로 이레귤러 건을 관리한다. |
| マッチングへ | 「基本情報」 단계에서 「マッチング」 단계로 이동(데이터 변경 없음). |
| 詳細を開く / オーダー一覧へ / 続けて同じ会員で登録 | 등록 후 `/admin/orders/:odrno` 또는 회원명·기간으로 필터된 `/admin/orders`로 이동하거나, 회원은 유지하고 일시만 비워 다음 오더를 입력한다. |
| 入力内容を引き継いで定例オーダーへ | 회원·일시·아이·서비스·장소·희망 내용을 sessionStorage(`saveRegularOrderHandoff`)에 넘기고 `/admin/regular-orders?from=order-new`로 이동한다. |

## 목업 특이사항

- 「オーダー打診タイミング」「掲示板」「マッチング方式」은 초안 payload에는 저장되지만 [`buildCdnOrders`](../../data-catalog/11-datasets.md)에 넘기지 않아 등록 오더에는 반영되지 않는다. 화면에도 '試作では打診は送りません'으로 표기되어 실제 타진은 구현되지 않았다.
- 오더 번호는 `generateCdnOrderOdrno`가 [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate) 건수 기반으로 클라이언트에서 채번한다. 실제 구현에서는 서버 채번·트랜잭션(복수 일정 일괄 등록)으로 바뀌어야 한다.
- 현재 시각은 `mockNow()`(목 시계)를 쓰고, 초안·오더·이레귤러는 모두 zustand store(브라우저 저장)에 있다. API/DB 영속화가 필요하다.
- LINE WORKS 인계는 sessionStorage(`loadLineworksOrderHandoff`)로, 오더 상세에서의 복제는 `location.state`로 전달된다.
- 매칭 점수·후보 필터·메모 해석·PII 검출·비용 분담 계산이 모두 화면(lib) 안에서 계산된다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 16개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/ClientAssignNotes, 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `methodChangeRequests` | — | usePaymentMethodRegister |
| [`useClientAssignNoteStore`](../../data-catalog/10-stores.md) | `addNote`, `notes` | — | admin/ClientAssignNotes |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | usePaymentMethodRegister |
| [`useInquiryLogStore`](../../data-catalog/10-stores.md#inquirylogstate) | `entries` | `linkOrder` | 화면 본체 |
| [`useIrregularStore`](../../data-catalog/10-stores.md#irregularstate) | `cases` | `addCase`, `attachOrder`, `removeCase`, `saveDraft`, `updateCase` | 화면 본체 |
| [`useMatchingWeightsStore`](../../data-catalog/10-stores.md#matchingweightsstate) | `weights` | — | 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | `addOrder` | 화면 본체 |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useNannyAvailabilityStore`](../../data-catalog/10-stores.md#nannyavailabilitystate) | `entries` | — | admin/NannyProfileButton |
| [`useNannyFlagsStore`](../../data-catalog/10-stores.md#nannyflagsstate) | `dashinStop`, `debutSupport` | — | admin/AiNannyFinderPanel, admin/CandidateTable, 화면 본체 |
| [`useNannySignStore`](../../data-catalog/10-stores.md) | `nannySigns` | — | admin/CandidateTable |
| [`useOrderDraftStore`](../../data-catalog/10-stores.md#orderdraftstate) | `drafts` | `discardDraft`, `migrateLegacyIfNeeded`, `upsertDraft` | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | `appendLogs` | 화면 본체 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | usePaymentMethodRegister |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useConciergeHistoryStore`](../../data-catalog/10-stores.md), [`useLineWorksStore`](../../data-catalog/10-stores.md#lineworksstate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 6개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useClientInteractions` | `hooks/data/useClientInteractions.ts` | 화면 본체 |
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | admin/NannyProfileButton, 화면 본체 |
| `useCoosysNannies` | `hooks/data/useCoosysNannies.ts` | 화면 본체 |
| `useNannies` | `hooks/data/useNannies.ts` | admin/NannyProfileButton |
| `useNannyCandidates` | `hooks/data/useNannyCandidates.ts` | 화면 본체 |
| `useOrders` | `hooks/data/useOrders.ts` | 화면 본체 |

### 엔티티·타입 38개

[`CdnOrderRowInput`](../../data-catalog/03-order.md#cdnorderrowinput) · [`ChildPickup`](../../data-catalog/03-order.md#childpickup) · [`ClientSearchTarget`](../../data-catalog/01-member.md#clientsearchtarget) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`CostSplitLine`](../../data-catalog/01-member.md#costsplitline) · [`CouponRow`](../../data-catalog/03-order.md#couponrow) · [`CrossOrderApproach`](../../data-catalog/03-order.md#crossorderapproach) · [`EndTimeOption`](../../data-catalog/06-master.md#endtimeoption) · [`FinderConstraint`](../../data-catalog/01-member.md#finderconstraint) · [`FinderPick`](../../data-catalog/01-member.md#finderpick) · [`FinderQueryParser`](../../data-catalog/01-member.md#finderqueryparser) · [`FinderResult`](../../data-catalog/01-member.md#finderresult) · [`FitAnalysis`](../../data-catalog/02-nanny.md#fitanalysis) · [`InteractionEvent`](../../data-catalog/01-member.md#interactionevent) · [`IrregularCase`](../../data-catalog/03-order.md#irregularcase) · [`LineworksOrderHandoff`](../../data-catalog/03-order.md#lineworksorderhandoff) · [`MatchingCandidate`](../../data-catalog/03-order.md#matchingcandidate) · [`MatchingCandidateFilters`](../../data-catalog/03-order.md#matchingcandidatefilters) · [`MedicationRequestRef`](../../data-catalog/03-order.md#medicationrequestref) · [`MemoContext`](../../data-catalog/03-order.md#memocontext) · [`MemoInterpretationResult`](../../data-catalog/03-order.md#memointerpretationresult) · [`MemoInterpreter`](../../data-catalog/03-order.md#memointerpreter) · [`MemoProposal`](../../data-catalog/03-order.md#memoproposal) · [`NannyCandidateOrderContext`](../../data-catalog/03-order.md#nannycandidateordercontext) · [`NannySearchTarget`](../../data-catalog/02-nanny.md#nannysearchtarget) · [`OptionRow`](../../data-catalog/03-order.md#optionrow) · [`OrderChildRow`](../../data-catalog/03-order.md#orderchildrow) · [`OrderDraftPayload`](../../data-catalog/03-order.md#orderdraftpayload) · [`OrderEditableFields`](../../data-catalog/03-order.md#ordereditablefields) · [`OrderLogEntry`](../../data-catalog/03-order.md#orderlogentry) · [`OrderNotes`](../../data-catalog/03-order.md#ordernotes) · [`PiiDetectionResult`](../../data-catalog/09-system.md#piidetectionresult) · [`RangeSelection`](../../data-catalog/09-system.md#rangeselection) · [`ScheduleRow`](../../data-catalog/03-order.md#schedulerow) · [`SuggestItem`](../../data-catalog/03-order.md#suggestitem) · [`VisitorRow`](../../data-catalog/03-order.md#visitorrow)

### 목업 레코드 데이터 28개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | 직접 | `lib/mock-data-admin.ts` |
| `CONTRACT_FORMS` | 4 | [`ContractFormDef`](../../data-catalog/06-master.md#contractformdef) | lib | `lib/service-hierarchy.ts` |
| `COUPON_MASTER_ROWS` | 58 | [`CouponMasterRow`](../../data-catalog/06-master.md#couponmasterrow) | lib | `lib/master/coupon-master.generated.ts` |
| `KYOTAKU_WARD_RULES` | 6 | [`KyotakuWardRule`](../../data-catalog/06-master.md#kyotakuwardrule) | 직접 | `lib/service-rules.ts` |
| `LW_TALKS` | 7 | [`LwTalk`](../../data-catalog/07-communication.md#lwtalk) | lib | `lib/mock-data-lineworks.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | 직접 | `lib/service-hierarchy.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | lib | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockConversations` | 1 | [`Conversation`](../../data-catalog/01-member.md#conversation) | lib | `lib/mock-data-ai-agent.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |
| `NON_MEMBER_PERSONS` | 3 | [`NonMemberPerson`](../../data-catalog/01-member.md#nonmemberperson) | lib | `lib/mock-data-person.ts` |
| `OPTION_MASTER_ROWS` | 24 | [`OptionMasterRow`](../../data-catalog/06-master.md#optionmasterrow) | 직접 | `lib/master/option-master.generated.ts` |
| `ORDER_NEW_SECTIONS` | 2 | [`OrderNewSection`](../../data-catalog/03-order.md#ordernewsection) | 직접 | `lib/order-new-sections.ts` |
| `ORDER_TYPE_MASTER_ROWS` | 730 | [`OrderTypeMasterRow`](../../data-catalog/06-master.md#ordertypemasterrow) | lib | `lib/master/order-type-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `SERVICE_COMPANIES` | 2 | [`ServiceCompany`](../../data-catalog/06-master.md#servicecompany) | lib | `lib/service-hierarchy.ts` |
| `SERVICE_DIVISIONS` | 2 | [`ServiceDivision`](../../data-catalog/06-master.md#servicedivision) | lib | `lib/service-hierarchy.ts` |
| `SERVICE_MIDDLE_CATEGORIES` | 8 | [`ServiceMiddleCategory`](../../data-catalog/06-master.md#servicemiddlecategory) | lib | `lib/service-hierarchy.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 15개

[`AiSource`](../../code-catalog/09-system.md#aisource) · [`ApproachStatus`](../../code-catalog/03-order.md#approachstatus) · [`BoardSettingOption`](../../code-catalog/03-order.md#boardsettingoption) · [`InitialMatchingReason`](../../code-catalog/03-order.md#initialmatchingreason) · [`InteractionSource`](../../code-catalog/01-member.md#interactionsource) · [`IrregularCategory`](../../code-catalog/03-order.md#irregularcategory) · [`MatchingMode`](../../code-catalog/03-order.md#matchingmode) · [`NominateType`](../../code-catalog/05-billing.md#nominatetype) · [`ORDER_CATEGORIES`](../../code-catalog/03-order.md#order-categories) · [`OrderDraftOrigin`](../../code-catalog/03-order.md#orderdraftorigin) · [`OrderNewSectionKey`](../../code-catalog/03-order.md#ordernewsectionkey) · [`RangeMode`](../../code-catalog/09-system.md#rangemode) · [`ReceivedMethod`](../../code-catalog/03-order.md#receivedmethod) · [`TRANSPORT_MODES`](../../code-catalog/03-order.md#transport-modes) · [`TravelFeeBilling`](../../code-catalog/06-master.md#travelfeebilling)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 60개, 라벨·표시용 상수 45개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `CHILD_PICKUP_PLACES`, `CONTACT_METHODS`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`¹, `COUPON_GROUPS`¹, `COUPON_TYPES`¹, `DEFAULT_WEIGHTS`¹, `DRAFT_FIELDS`, `EMPTY_CRITERIA`¹, `EMPTY_ORDER_NOTES`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `FAMILY_CARE_COMPANY`¹, `FINDER_AGE_RANGE`¹, `FINDER_CONSTRAINT_KEYS`¹, `FINDER_GENDER_VALUES`¹, `FINDER_PET_VALUES`¹, `FINDER_RANK_RANGE`¹, `FINDER_VOCAB_MAX`¹, `LEGACY_CATEGORY_TO_ODRCL`¹, `LEGACY_COUPON_NAME_TO_ID`¹, `LEGACY_OPTION_NAME_TO_CODES`¹, `MASTER_VERSION_FIELDS`¹, `MEMBER_COURSE_PRICE_BOOKS`¹, `MEMO_CARE_LOCATIONS`¹, `MEMO_CARE_VOCAB_TARGETS`¹, `MEMO_FIELD_TO_DRAFT_KEY`¹, `MEMO_FIELDS`¹, `MEMO_PICKUP_TYPES`¹, `mockAdminNannies`¹, `MONEY_AFFECTING_FIELDS`¹, `NANNY_APP_OWN_ORDERS`, `NANNY_APP_SEED_APPROACHES`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `ORDER_CARE_CONTENTS`, `ORDER_CATEGORIES`, `ORDER_NEW_READY`¹, `ORDER_NOTE_KEYS`¹, `ORDER_OPTION_TYPES`¹, `PRIOR_GUEST_EPISODES`¹, `PRODUCT_ROWS`¹, `RECEIVED_METHODS`, `REQUIRED_TAB_STATUSES`¹, `RESOURCE_KINDS`¹, `SERVICE_RULES_BY_CODE`¹, `STAFFING_SETTLED_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`, `STORED_ORDER_NOTE_KEYS`¹, `TRANSPORT_MODES`, `TRAVEL_FEE_BILLINGS`, `TRAVEL_FEE_FLAT_EXCEPTIONS`, `URGENT_ALLOWANCE_FROM`¹, `WEEKDAYS`, `WORK_ATTRIBUTE_KINDS`¹

**라벨·표시용**: `ACTOR_LABEL`¹, `ACTOR_TONE`¹, `AVAILABLE_SERVICES_PLACEHOLDER`¹, `CHANNEL_LABEL`¹, `CHILD_CARED_LABEL`, `COMPATIBILITY_LABEL`, `CONTRACT_ROLE_LABEL`, `COST_METHOD_LABEL`¹, `COUPON_MEDIUM_LABEL`, `DIRECT_SUSPENSION_SCOPE_LABEL`, `EDITABLE_FIELD_LABEL`, `ENTITLEMENT_SCOPE_LABEL`¹, `ENTITLEMENT_UNIT_LABEL`¹, `ENTRY_PLACE_LABEL`¹, `HOPEPOPEXPT_OPTIONS`, `INTERACTION_SOURCE_LABEL`, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `IRREGULAR_CATEGORY_LABEL`, `IRREGULAR_STATUS_LABEL`¹, `IRREGULAR_TONE`, `MASTER_VERSION_KIND_LABEL`¹, `MEMBERSHIP_STATUS_LABEL`, `MYPAGE_VISIBILITY_LABEL`¹, `NANNY_RANK_LABEL`, `NOMINATE_TYPE_LABEL`, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_NOTE_LABEL`¹, `ORDER_NOTE_SHORT_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`¹, `PAYMENT_CHANNEL_LABEL`¹, `PAYMENT_STATUS_LABEL`, `PREMIUM_ONLY_OPTIONS`¹, `RECEIVABLE_REQUEST_STATUS_LABEL`¹, `RELATIONSHIP_KIND_LABEL`¹, `RESOURCE_KIND_LABEL`, `SERVICE_CATEGORY_LABEL`¹, `SERVICE_TIER_LABEL`¹, `SOURCE_TONE`, `SPONSOR_KIND_LABEL`, `SUBSIDY_PROGRAM_LABEL`¹, `TRAVEL_FEE_BILLING_LABEL`, `TRAVEL_FEE_BILLING_TITLE`, `TRAVEL_FEE_FLAT_EXCEPTION_LABEL`, `WORK_ATTRIBUTE_KIND_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>86개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/ai-nanny-finder.ts` | `FinderConstraint`, `FinderConstraintKey`, `FinderPick`, `FinderQueryParser`, `FinderResult`, `buildFinderVocab` 외 4 | admin/AiNannyFinderPanel, 화면 본체 |
| `lib/ai-source.ts` | `AiSource`, `aiFallbackNote` | admin/AiNannyFinderPanel, admin/OrderMemoPanel |
| `lib/candidate-explain.ts` | `SCORE_TOTAL_LABEL`, `assignBlockReason`, `buildCandidateFunnel`, `explainScore`, `historyServiceSummary` | admin/CandidateTable, 화면 본체 |
| `lib/candidate-sort-labels.ts` | `ASIS_SORT_LABEL_WITH_NOMINATION`, `ASIS_SORT_UNSUPPORTED_NOTE` | admin/CandidateFilterPanel, admin/CandidateTable |
| `lib/cdn-order-bridge.ts` | `CdnOrderRowInput`, `buildCdnOrders`, `nomineesFromStaffCodes` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-assign-notes.ts` | `assignNotesOfMember` | admin/ClientAssignNotes |
| `lib/client-calendar.ts` | `shiftMonth` | common/DateRangePicker |
| `lib/client-interactions.ts` | `INTERACTION_SOURCE_LABEL`, `InteractionEvent`, `InteractionSource`, `countBySource`, `filterInteractions` | admin/ClientInteractionsModal |
| `lib/client-links.ts` | `clientDetailPath` | admin/order-detail/ArrangeTopCards |
| `lib/client-order-history.ts` | `formatDateWithWeekday` | admin/PastOrderModal, 화면 본체 |
| `lib/client-payment.ts` | `PAYMENT_STATUS_LABEL`, `deriveClientPayments`, `paymentWarning` | 화면 본체 |
| `lib/client-profile-card.ts` | `buildClientProfileCard` | admin/order-detail/ArrangeTopCards, admin/order-detail/shared |
| `lib/client-search.ts` | `ClientSearchTarget`, `requiredNannyCount`, `searchClients` | admin/ClientSearchModal, 화면 본체 |
| `lib/client-summary.ts` | `buildContractServiceLines` | 화면 본체 |
| `lib/consultation-search.ts` | `consultationSummary`, `loadConsultation` | 화면 본체 |
| `lib/contact-method.ts` | `CONTACT_METHODS`, `ContactMethod`, `DEFAULT_CONTACT_METHOD`, `contactMethodOf` | 화면 본체, admin/order-detail/OverviewTab |
| `lib/contract-approval.ts` | `PENDING_APPROVAL_LABEL`, `commonUsableContractCodes`, `pendingApprovalCodes`, `usableContracts` | 화면 본체 |
| `lib/coupon-medium.ts` | `COUPON_MEDIUM_LABEL`, `mediumOfCoupon` | admin/CouponRowsEditor, admin/order-detail/OverviewTab |
| `lib/dashin-stop.ts` | `dashinStopBlockReason`, `dashinStopOf`, `withoutDashinStopped` | admin/CandidateTable, 화면 본체 |
| `lib/date-range-picker.ts` | `RangeMode`, `RangeSelection`, `buildTwoMonthGrids`, `effectiveRange`, `initialAnchor`, `isRangeComplete` 외 3 | common/DateRangePicker, 화면 본체 |
| `lib/debut-support.ts` | `debutCoordinatorNameOf`, `debutSupportOfCandidate`, `withoutDebutSupport` | admin/CandidateTable, 화면 본체 |
| `lib/direct-message-window.ts` | `DIRECT_SUSPENSION_SCOPE_LABEL` | admin/ClientInteractionsModal |
| `lib/entitlement-usage.ts` | `entitlementUsageOf`, `formatUsage` | 화면 본체 |
| `lib/hopepopexpt.ts` | `HOPEPOPEXPT_OPTIONS`, `NOMINATE_TYPE_LABEL`, `NominateType`, `hopepopexptDescription`, `hopepopexptLabel` | admin/CandidateTable, 화면 본체, admin/order-detail/OverviewTab |
| `lib/inquiry-order-intake.ts` | `inquiryIdToLink`, `receivedMethodFromInquiry` | 화면 본체 |
| `lib/irregular-case.ts` | `IRREGULAR_CATEGORY_LABEL`, `IrregularCase`, `IrregularCategory`, `canDiscardCase` | 화면 본체, admin/order-detail/OverviewTab |
| `lib/irregular-tone.ts` | `IRREGULAR_TONE` | 화면 본체, admin/order-detail/OverviewTab |
| `lib/lineworks-order-handoff.ts` | `LineworksOrderHandoff`, `clearLineworksOrderHandoff`, `handoffTalkIdFor`, `loadLineworksOrderHandoff` | 화면 본체 |
| `lib/master-versions.ts` | `asOfDate` | 화면 본체 |
| `lib/master/coupon-master.ts` | `couponLabel`, `resolveCoupon` | admin/CouponRowsEditor, admin/order-detail/OverviewTab |
| `lib/master/option-master.ts` | `OPTION_MASTER_ROWS`, `cdnOnlyOptions`, `mypageVisibleOptions`, `optionBlockReason`, `unitLabelOf` | admin/OptionRowsEditor |
| `lib/master/order-type-master.ts` | `displayNameOf`, `findOrderType`, `orderTypeLabel`, `orderTypeOf`, `orderTypesOf`, `resolveOrderTypeByHealth` 외 1 | admin/ChildRowsPanel, admin/WorkDetailChips, 화면 본체 외 1 |
| `lib/matching-candidates.ts` | `DEFAULT_CANDIDATE_LIMIT`, `MatchingCandidate`, `MatchingCandidateFilters`, `areaOfStation`, `buildMatchingCandidates`, `groupAreasByPref` | admin/AiNannyFinderPanel, admin/CandidateFilterPanel, admin/CandidateTable 외 1 |
| `lib/member-app-urgent-request.ts` | `isUrgentRequestDate` | 화면 본체 |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/member-resource-files.ts` | `RESOURCE_KIND_LABEL` | admin/MedicalCheckModal |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | admin/ClientAssignNotes, 화면 본체 |
| `lib/mock-data-admin.ts` | `ADMIN_MANAGED_NANNY_BASE` | admin/AssignedNannySummary, admin/NannyProfileButton |
| `lib/mock-data-coosys.ts` | `COMPATIBILITY_LABEL`, `COOSYS_NANNIES`, `CooSysClient`, `CooSysNanny`, `CooSysOrder`, `NANNY_RANK_LABEL` 외 10 | admin/AiNannyFinderPanel, admin/AssignedNannySummary, admin/CandidateTable 외 8 |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_OWN_ORDERS` | 화면 본체 |
| `lib/mock-data-person.ts` | `costSharingRuleFor`, `entitlementsOfClient`, `membershipOfClient`, `relationshipOfChild` | 화면 본체 |
| `lib/nanny-app-board.ts` | `isNominateTypeEligibleForBoard` | 화면 본체 |
| `lib/nanny-compatibility.ts` | `applyCustomerNg` | 화면 본체 |
| `lib/nanny-contact-history.ts` | `buildNannyContactHistory` | admin/order-detail/ArrangeTopCards |
| `lib/nanny-profile-ng.ts` | `profileForbiddenMembers`, `profileNgSchedule` | admin/NannyProfileButton |
| `lib/nanny-schedule.ts` | `FitAnalysis`, `TIGHT_GAP_MINUTES`, `addDays`, `analyzeFit`, `formatFitHint`, `hasTravelShortage` 외 2 | admin/AiNannyFinderPanel, admin/CandidateTable, 화면 본체 |
| `lib/nanny-search.ts` | `NannySearchTarget`, `searchNannies` | admin/NannySearchModal |
| `lib/nomination.ts` | `MAX_NOMINATIONS`, `buildApproachDefaultNote`, `buildNominationRowInfo`, `defaultNominationCodes`, `findHistoryNannyCodes`, `moveNomination` 외 2 | admin/AiNannyFinderPanel, 화면 본체 |
| `lib/order-approach.ts` | `ApproachState`, `ApproachStatus`, `CrossOrderApproach`, `findCrossOrderApproaches`, `formatLogTimestamp`, `negotiationLoadCount` | admin/AiNannyFinderPanel, admin/CandidateTable, 화면 본체 외 1 |
| `lib/order-attachments.ts` | `MedicationRequestRef`, `medicationRequestAttachmentsOf` | admin/MedicalCheckModal, 화면 본체 |
| `lib/order-child-rows.ts` | `CHILD_CARED_LABEL`, `VISITOR_NAME_REQUIRED_MESSAGE`, `appendVisitorChildRow`, `childPickupLabel`, `childRowsOf`, `childTimeLabel` 외 6 | admin/ChildRowsPanel |
| `lib/order-contract-service.ts` | `membershipRequiredForContract`, `planLabelOfContract` | 화면 본체 |
| `lib/order-draft.ts` | `DRAFT_FIELDS`, `OrderDraftOrigin`, `OrderDraftPayload`, `isDraftMeaningful`, `nextDraftId`, `normalizeDraftPayload` | 화면 본체 |
| `lib/order-duplicate.ts` | `buildDuplicationDraft`, `duplicateSourceOf` | 화면 본체 |
| `lib/order-edit.ts` | `EDITABLE_FIELD_LABEL`, `OrderEditableFields`, `hasMaskedRequest`, `nannyFacingRequest` | admin/ChildRowsPanel, admin/InlineFieldEdit, admin/order-detail/OverviewTab |
| `lib/order-items.ts` | `COUPON_COUNT_MAX`, `CouponRow`, `NO_ITEM_ROWS_LABEL`, `OptionRow`, `buildCouponSuggestions`, `canUsePremiumOptions` 외 5 | admin/CouponRowsEditor, admin/OptionRowsEditor, 화면 본체 외 1 |
| `lib/order-matching-policy.ts` | `AUTO_APPROACH_LIMIT`, `isPremiumOrder` | admin/CandidateTable, 화면 본체 |
| `lib/order-memo-apply.ts` | `buildMemoDraftPayload`, `countMemoApplied` | admin/OrderMemoPanel, 화면 본체 |
| `lib/order-memo-interpret.ts` | `MemoContext`, `MemoInterpretationResult`, `MemoInterpreter`, `MemoProposal`, `createMemoInterpreter` | admin/OrderMemoPanel, 화면 본체 |
| `lib/order-new-next-action.ts` | `nextActionOf`, `nextActionText` | 화면 본체 |
| `lib/order-new-rules.ts` | `BoardSettingOption`, `InitialMatchingReason`, `MatchingMode`, `ORDER_CARE_CONTENTS`, `ORDER_CATEGORIES`, `ScheduleRow` 외 15 | admin/TransportModeModal, common/TimeSelect, 화면 본체 |
| `lib/order-new-sections.ts` | `ORDER_NEW_SECTIONS`, `OrderNewSectionKey`, `countSectionErrors` | 화면 본체 |
| `lib/order-notes.ts` | `OrderNotes` | admin/OrderNoteGroup |
| `lib/order-overlay.ts` | `OrderLogEntry`, `applyOverlay` | 화면 본체, admin/order-detail/ArrangeTopCards, admin/order-detail/shared |
| `lib/order-staffing.ts` | `orderStaffingOf`, `staffingProgressLabel` | admin/AssignedNannySummary |
| `lib/payment-method-effective.ts` | `paymentMethodRegister`, `registeredPaymentMethodLabel`, `registeredPaymentMethodOf` | usePaymentMethodRegister, 화면 본체 |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |
| `lib/person-model.ts` | `CONTRACT_ROLE_LABEL`, `CostSplitLine`, `MEMBERSHIP_STATUS_LABEL`, `SPONSOR_KIND_LABEL`, `entitlementRemaining`, `splitCost` | person/CostSplitLines, 화면 본체 |
| `lib/pickup-route.ts` | `pickupRouteOf` | admin/order-detail/OverviewTab |
| `lib/pii-detection.ts` | `PiiDetectionResult`, `detectPii`, `hasPiiRisk` | admin/OrderMemoPanel, admin/PiiWarning, 화면 본체 |
| `lib/product-eligibility.ts` | `eligibilityBlockReasonOf` | 화면 본체 |
| `lib/product-master.ts` | `productOf`, `searchMemberServiceTypesWithProducts` | 화면 본체 |
| `lib/profiling-options.ts` | `parseProfilingOptionAnswer` | admin/order-detail/shared |
| `lib/regular-order-handoff.ts` | `saveRegularOrderHandoff` | 화면 본체 |
| `lib/service-hierarchy.ts` | `MEMBER_SERVICE_TYPES`, `divisionsOf`, `findMemberServiceType`, `findMiddleCategory`, `isOperationalMemberType`, `legacyServiceCategoryOf` 외 3 | 화면 본체 |
| `lib/service-rules.ts` | `KYOTAKU_WARD_RULES`, `bookingDeadlineViolation`, `careContentAloneViolation`, `childrenLimitViolation`, `dailyCapViolation`, `documentExpiryOf` 외 4 | 화면 본체 |
| `lib/speech-input.ts` | `SPEECH_AUTO_END_MESSAGE`, `getSpeechRecognitionCtor`, `microphonePermission`, `speechErrorMessage` | admin/MemoVoiceInput |
| `lib/suggest-filter.ts` | `SuggestItem`, `filterSuggestions` | common/SuggestInput |
| `lib/time-options.ts` | `EndTimeOption`, `buildEndTimeOptions`, `buildStartTimeOptions`, `normalizeTimeInput` | common/TimeSelect |
| `lib/travel-fee.ts` | `DEFAULT_TRAVEL_FEE_BILLING`, `MSG_TRAVEL_FEE_EXCEPTION`, `TRAVEL_FEE_BILLINGS`, `TRAVEL_FEE_BILLING_LABEL`, `TRAVEL_FEE_BILLING_TITLE`, `TRAVEL_FEE_FLAT_EXCEPTIONS` 외 7 | 화면 본체, admin/order-detail/OverviewTab |
| `lib/visitor-child.ts` | `CHILD_PICKUP_PLACES`, `ChildPickup`, `VisitorRow`, `emptyChildPickup`, `emptyVisitorRow`, `invalidVisitorCount` 외 4 | admin/ChildRowsPanel, 화면 본체 |
| `lib/work-attribute-master.ts` | `detailOfOrderType`, `orderTypeCodeOfDetail`, `workAttributesOf` | admin/WorkDetailChips |
| `models/order-new.ts` | `getOrderNewFieldErrors` | 화면 본체 |
| `types/admin.ts` | `ServiceCategory` | admin/CandidateTable |

</details>

### 포함 파일

<details><summary>42개</summary>

- `pages/admin/OrderNew.tsx`
- `components/admin/NannyProfileButton.tsx`
- `components/admin/OrderNoteGroup.tsx`
- `components/common/PortalIcon.tsx`
- `components/common/Panel.tsx`
- `components/person/CostSplitLines.tsx`
- `components/common/Toast.tsx`
- `components/common/Modal.tsx`
- `components/admin/ClientSearchModal.tsx`
- `components/admin/NannySearchModal.tsx`
- `components/admin/MedicalCheckModal.tsx`
- `components/admin/PastOrderModal.tsx`
- `components/admin/OptionRowsEditor.tsx`
- `components/admin/CouponRowsEditor.tsx`
- `components/admin/ClientInteractionsModal.tsx`
- `components/admin/TransportModeModal.tsx`
- `components/common/TimeSelect.tsx`
- `components/common/DateRangePicker.tsx`
- `components/admin/WorkDetailChips.tsx`
- `components/admin/AiNannyFinderPanel.tsx`
- `components/admin/OrderMemoPanel.tsx`
- `components/admin/PiiWarning.tsx`
- `components/admin/CandidateFilterPanel.tsx`
- `components/admin/CandidateTable.tsx`
- `pages/admin/order-detail/shared.tsx`
- `hooks/usePaymentMethodRegister.ts`
- `components/common/SidePanel.tsx`
- `components/common/Icons.tsx`
- `components/common/DialogSurface.tsx`
- `pages/admin/order-detail/OverviewTab.tsx`
- `components/common/SuggestInput.tsx`
- `components/admin/MemoVoiceInput.tsx`
- `hooks/useFloatingMemo.ts`
- `components/common/DataTable.tsx`
- `components/admin/AssignedNannySummary.tsx`
- `components/admin/ChildRowsPanel.tsx`
- `components/admin/InlineFieldEdit.tsx`
- `pages/admin/order-detail/ArrangeTopCards.tsx`
- `components/common/suggest-input-styles.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `components/admin/ClientAssignNotes.tsx`

</details>
