# オーダー詳細 — AdminOrderDetail

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/orders/:odrno` |
| 화면 파일 | `pages/admin/OrderDetail.tsx` (`AdminOrderDetail`) |
| URL 파라미터 | `odrno` |
| URL 쿼리 키 | `open`, `premiumTransfer`, `tab` |
| 포함 파일 | 화면·컴포넌트 65개, 12,160줄 |

## 화면 개요

주문 1건([`CooSysOrder`](../../data-catalog/03-order.md#coosysorder))의 개요·자녀·연락사항·대화·수배(매칭/타진/확정)·실적·청구/지급 명세·처리이력을 탭으로 모아 보고, CDN 담당자가 수배·변경·취소·실적 입력까지 처리하는 관리자 주문 상세 화면. 원본 주문에 `useOrderOverlayStore.overlays[odrno]`를 `applyOverlay`로 겹쳐 현재 상태를 만든다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더·요약 셀 「オーダー詳細」(실시일・時間・ステータス・アサイン・緊急度・受注日時) | `useOrderDetail`(→ [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder), [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.endTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.urgencyScore`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.receivedAt`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.isHeld`](../../data-catalog/03-order.md#coosysorder) | 표시: URL의 `odrno`로 주문과 회원을 조회하고 오버레이를 겹쳐 주문번호·고객명·일시·상태([`ORDER_STATUS_LABEL`](../../data-catalog/11-datasets.md), 2명 수배 시 진행 라벨 병기)·배정 나니·긴급도를 보여준다. 일시 셀을 누르면 일시 변경 모달이 열린다. |
| 배너 영역(취소 완료 「キャンセル完了」・최종 변경・회원 앱 신청・미회신 연락 알림・고객 나니 희망) | [`CooSysOrder.cancel`](../../data-catalog/03-order.md#coosysorder)(reason, category, chargePercent, compensationPercent, nannyConfirmedAt), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 `edit`, [`useMemberRequestActionStore.actions`](../../data-catalog/10-stores.md#memberrequestactionstate), [`useRequestThreadStore.threads`](../../data-catalog/10-stores.md#requestthreadstate), [`CooSysOrder.nannyPreferenceMode`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.requestedNannies`](../../data-catalog/03-order.md#coosysorder) | 표시: 취소 내용과 요율, 마지막 주문 변경 요약, 회원 앱에서 온 변경·취소 신청, 미회신 고객 메시지 건수, 고객의 나니 희망 순위를 조건부로 띄운다. 미회신 알림은 「連絡事項」 탭으로 이동시킨다. |
| 수배·매칭 탭 「手配・マッチング」 - 후보 탐색(MatchingTab) | `useNannyCandidates`(→ [`MatchingCandidate`](../../data-catalog/03-order.md#matchingcandidate)), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md), `useOrders`, `useOperationalOrders`, [`NANNY_APP_OWN_ORDERS`](../../data-catalog/11-datasets.md), [`useMatchingWeightsStore.weights`](../../data-catalog/10-stores.md#matchingweightsstate), [`MatchingCandidate.rank`](../../data-catalog/03-order.md#matchingcandidate), [`MatchingCandidate.compatibility`](../../data-catalog/03-order.md#matchingcandidate), [`MatchingCandidate.travelTimeMin`](../../data-catalog/03-order.md#matchingcandidate), [`MatchingCandidate.historyCount`](../../data-catalog/03-order.md#matchingcandidate), [`MatchingCandidate.score`](../../data-catalog/03-order.md#matchingcandidate), [`FitAnalysis`](../../data-catalog/02-nanny.md#fitanalysis), [`FinderResult`](../../data-catalog/01-member.md#finderresult) | 필터·집계: 후보 목록에 과거 주문 인상(impressions)으로 상성을 재계산하고 고객 NG를 반영한 뒤 `weightedScore`로 점수를 매겨, 필터·정렬 후 상위 20명을 표시한다. 상태 보드, 긴급 안건 게시, 「引き続き探す」, 지명 나니, AI 나니 파인더 패널도 같은 탭에 있다. |
| 수배·매칭 탭 - 배정 카드·배정 상황표 「アサイン状況」 | [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 `approach`(ApproachState), [`NANNY_APP_SEED_APPROACHES`](../../data-catalog/11-datasets.md), [`AssignStatusRow`](../../data-catalog/03-order.md#assignstatusrow)(staffCode, name, status, autoRelease), [`CooSysNanny.phone`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.lineId`](../../data-catalog/03-order.md#coosysnanny), [`useNannyFlagsStore.dashinStop`](../../data-catalog/10-stores.md#nannyflagsstate) | 표시·변경: 타진 상태를 시드 타진과 합치고 자동 해제(`resolveAutoRelease`)를 적용해 후보별 상태(타진 중/승낙/사퇴/확정)를 표로 보여준다. 행에서 승낙 대행, 사퇴 대행, 전화 확정, 단건 타진, 연락 기록을 한다. 타진 정지 나니는 차단 사유를 표시한다. |
| 수배·매칭 탭 - 고객 카드·기록(AssignTab, ArrangeClientCard) | [`CooSysClient.phone`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.email`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.branchName`](../../data-catalog/03-order.md#coosysclient), [`useFamilyProfileRecordStore.records`](../../data-catalog/10-stores.md), [`mockFamilyProfiles`](../../data-catalog/11-datasets.md), [`OrderLogEntry`](../../data-catalog/03-order.md#orderlogentry), [`useNannySignStore.nannySigns`](../../data-catalog/10-stores.md), [`useClientAssignNoteStore.notes`](../../data-catalog/10-stores.md) | 표시·입력: 고객 연락처와 가족 프로필 카드, 배정 이력 타임라인, 「プレミアム優先の振替」 체크리스트, 「候補打診 NG 戻し履歴」, 「同顧客のオーダー履歴」, 「お戻し連絡ステータス」, 「低評価アラート・フォロー記録」을 표시하고 고객 연락 기록을 입력한다. |
| 개요 탭 「概要」(OverviewTab) | [`CooSysOrder.serviceCategory`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderCategory`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.receivedMethod`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.contactMethod`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.careLocation`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.childrenInfo`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.homeStation`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.pickup`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.optionRows`](../../data-catalog/03-order.md#coosysorder)([`OptionRow`](../../data-catalog/03-order.md#optionrow)), [`CooSysOrder.coupons`](../../data-catalog/03-order.md#coosysorder)([`CouponRow`](../../data-catalog/03-order.md#couponrow)), [`CooSysOrder.staffNotes`](../../data-catalog/03-order.md#coosysorder), [`IrregularCase`](../../data-catalog/03-order.md#irregularcase), [`useIrregularStore.cases`](../../data-catalog/10-stores.md#irregularstate) | 표시·입력: 기본 정보, 자녀/장소, 옵션·쿠폰(청구에 영향)을 보여주고 항목별 인라인 편집을 받는다. 인라인 편집은 변경 확인 모달을 거쳐 `setOrderEdit`로 저장된다. 진행 중인 이레귤러 대응과 수배 상황 카드도 표시한다. |
| 자녀 탭 「お子様」(ChildrenTab) | [`useFamilyProfileRecordStore.records`](../../data-catalog/10-stores.md), [`mockFamilyProfiles`](../../data-catalog/11-datasets.md), [`CooSysClient.children`](../../data-catalog/03-order.md#coosysclient)([`CooSysChild.usrno`](../../data-catalog/03-order.md#coosyschild), [`CooSysChild.name`](../../data-catalog/03-order.md#coosyschild), [`CooSysChild.allergies`](../../data-catalog/03-order.md#coosyschild), [`CooSysChild.diseases`](../../data-catalog/03-order.md#coosyschild)) | 표시·변경: 고객 앱에서 입력한 가족 프로필(알레르기·배려사항·보육 방침)과 회원 마스터 자녀 정보를 나눠 표시한다. 「マスタ情報を編集」으로 자녀 마스터를 고치면 [`useClientOverlayStore.patchChild`](../../data-catalog/10-stores.md#clientoverlaystate)로 저장된다. |
| 연락사항 탭 「連絡事項」(RequestThreadPanel, NotesTab) | [`useRequestThreadStore.threads`](../../data-catalog/10-stores.md#requestthreadstate)([`RequestThread`](../../data-catalog/01-member.md#requestthread)), [`OrderNotes`](../../data-catalog/03-order.md#ordernotes)(customerRequest, cdn, assign, approach, accepted, staffCaution), [`CooSysOrder.nannyVisibleRequest`](../../data-catalog/03-order.md#coosysorder), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 `attachments`([`OrderAttachment`](../../data-catalog/03-order.md#orderattachment)) | 표시·입력: 회원 앱 예약 상세의 고객 메시지 스레드에 회신([`useRequestThreadStore.reply`](../../data-catalog/10-stores.md#requestthreadstate))하고, 공개 범위별 4그룹(고객 요망/사내 인계/타진 시/확정 후)의 연락사항을 인라인 편집한다. 첨부 파일 추가·삭제·나니 공유·보류는 `setAttachments`로 저장된다. |
| 대화 탭 「会話」(DirectTab) | [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 `directMessages`([`DirectMessage`](../../data-catalog/02-nanny.md#directmessage)), `directHidden`, `directSuspended`, [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate), [`useNannyFlagsStore.directStop`](../../data-catalog/10-stores.md#nannyflagsstate), [`NannyResultEntry`](../../data-catalog/02-nanny.md#nannyresultentry), [`DirectMessageWindow`](../../data-catalog/07-communication.md#directmessagewindow) | 표시·변경: 배정 확정 후에만 고객–나니 대화 스레드와 수신 가능 기간(開始前/受付中/終了/停止中)을 보여준다. 주문·회원·나니 단위 정지 중 가장 좁은 범위를 적용하며, 관리자가 대화 정지·재개, 메시지 숨김·해제를 한다. |
| 실적 탭 「実績」(ResultTab) | [`CooSysOrder.result`](../../data-catalog/03-order.md#coosysorder)([`OrderResult`](../../data-catalog/03-order.md#orderresult)/[`OrderResultInput`](../../data-catalog/03-order.md#orderresultinput): actualStart, actualEnd, transportYen, advanceYen, payKind), [`NannyResultEntry`](../../data-catalog/02-nanny.md#nannyresultentry)(나니 앱 보고), [`useMediaStore.records`](../../data-catalog/10-stores.md#mediastate)([`MediaRecord`](../../data-catalog/07-communication.md#mediarecord)), [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) | 입력·변경: 나니 보고가 있으면 그 값을, 없으면 예정 시간과 직전 교통비로 초기값을 만들어 실적 시간·2인 동시 돌봄·실비·인계사항을 입력하고 지급 예상액을 계산한다. 저장 시 `setResult`와 처리 이력이 기록되며, 청구서 발행 후 금액 변경은 막는다. 보육 리포트 사진은 회원 공개를 내릴 수 있다([`useMediaStore.setMemberVisibility`](../../data-catalog/10-stores.md#mediastate)). |
| 청구지급 탭 「請求支払」(BillingTab) | [`CalcMasters`](../../data-catalog/06-master.md#calcmasters)(priceBooks, priceOverrides, attributes), [`useMemberPaymentRegistrationStore.byMember`](../../data-catalog/10-stores.md#memberpaymentregistrationstate), [`useBizCouponStore.voucherObservations`](../../data-catalog/10-stores.md#bizcouponstate), [`useCouponSettlementStore.items`](../../data-catalog/10-stores.md#couponsettlementstate), [`CooSysClient.corpName`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.corpContractNo`](../../data-catalog/03-order.md#coosysclient) | 집계·표시: 요금표로 기본요금을 계산하고 다자녀 배율·병아 수당·긴급 수당·방문자 요금·교통비를 더해 소계·소비세·합계를 낸다. 청구 상태(料金の計算・OBIC連携), 청구처 안분, 법인/개인 안분, 같은 고객의 이번 달 누적과 과거 지급 이력을 보여준다. |
| 청구 명세 탭 「請求明細」/「個人請求明細」・「法人請求明細」・지급 명세 탭 「支払明細」 | [`InvoiceLine`](../../data-catalog/03-order.md#invoiceline)(lineKind, useDay, staffName, planTime, actualTime, baseFeeYen, taxKbn, totalInclYen), `orderInvoiceLines`, [`useBizReceivablesStore.clearedPayments`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useBizReceivablesStore.differences`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useBizPeriodStore.locks`](../../data-catalog/10-stores.md#bizperiodstate), [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate), [`CooSysNanny.hourlyWage`](../../data-catalog/03-order.md#coosysnanny), [`CooSysNanny.employeeType`](../../data-catalog/03-order.md#coosysnanny) | 집계·변경: 확정 후 주문 1건의 청구 명세를 행 단위 외세로 계산하고, 법인 계약이 있으면 합계만 부담 비율로 개인/법인에 나눈다. 업무관리 청구서 상태를 함께 보이며, 「請求明細」에서 청구 조정을 추가·삭제(`addInvoiceAdjustment`/`removeInvoiceAdjustment`)한다. 지급 명세는 승인된 시급 개정 이력으로 그날의 시급을 구해 계산하고, 급여계 고용이나 지급 대상 외 실적이면 안내만 표시한다. |
| 처리 이력 탭 「処理履歴」(LogTab) | [`OrderLogEntry`](../../data-catalog/03-order.md#orderlogentry)(at, operator, action, detail), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 `logs`, [`useMemberRequestActionStore.actions`](../../data-catalog/10-stores.md#memberrequestactionstate), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md) | 표시·필터: 주문에서 생성한 기본 이력과 오버레이 이력·자동 해제 이력·회원 앱 신청 이력을 합쳐 시간순으로 보여준다. 행위 주체를 분류하고 현행 시스템 처리 코드([`ACTION_ORDACT_CODE`](../../data-catalog/11-datasets.md))를 병기한다. |

## 검색·필터 조건

- 탭 선택: URL 쿼리 `tab`(overview/children/notes/direct/arrange/result/billing/invoice/invoice-corp/payslip/log, `assign`·`matching`은 arrange로 치환). 미지정 시 매칭이 필요하면 「手配・マッチング」, 아니면 다음 할 일(`nextActionForOrder`)의 탭
- URL 쿼리 `open=candidates`: 수배 탭의 후보 탐색을 열고 스크롤
- URL 쿼리 `premiumTransfer`: 프리미엄 우선 대체의 대체 원본 주문번호
- 후보 필터(수배 탭): 최저 랭크(`rank`), 상성(`compatibility`), 연령대(`age`), 최대 이동 시간(`travelTimeMin`), 이력 유무(`historyCount`), 지사(`branchName`), 지역(`startStation`), 다른 주문 유무(`hasOtherOrder`), 비활동 제외(`isInactive`), 동물 NG 제외(`okAnimals` 대 [`CooSysClient.pets`](../../data-catalog/03-order.md#coosysclient)), 자격(`qualifications`), 스킬·경험(AND/OR), 이름·스태프 코드 검색
- 후보 정렬: 점수·상성·랭크·이동 시간·이력 수·거절 수·연령·교통비·스태프 코드·기존 순서, 신규 나니 우선 옵션
- 처리 이력 필터: 분류 칩 「すべて」/타진/연락/변경/기타(`logCategory`), 「主体・操作者」(`operator`), 「詳細検索」(`detail`·`action` 부분 일치)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 担当にする / 担当中（解除） | `setHeld`로 담당 표시를 바꾸고 `appendLogs`에 担当設定/担当解除를 기록. 다른 사람이 담당 중이면 확인 모달을 거친다 |
| キャンセル → キャンセルを実行 | 사유·통지·도착 여부·진단서로 타이밍 구분과 고객 차지율·나니 수당률을 계산해 `setCancel`로 저장하고 `appendLogs`에 기록 |
| 編集 / 日時を変更 / 인라인 편집 → この変更を保存しますか | 변경 항목 차분을 확인한 뒤 `setOrderEdit`로 저장(CDN 코멘트는 `setCdnComment`). 금액 영향 변경은 청구서 발행 후 차단, 변경 원인 필수 검사, 타진 메모 자동 추기, `appendLogs`에 オーダー変更 기록 |
| マッチング開始 / 打診（打診の確認） | 선택한 후보에 `approachCandidates`로 타진 상태를 만들어 `setApproach`로 저장하고 スタッフ打診 이력을 남긴다. 이미 타진한 사람은 건너뜀 |
| 承諾の代行入力 / 電話で確定 / 直接アサイン | `setApproach`와 `setAssignment`로 확정 나니(`assignedNannyUid`, `assignedNannyName`)와 상태를 반영. 2명 수배는 1/2명 결정 진행으로 처리 |
| 辞退の代行 / アサイン解除 | `ProxyDeclineModal`·`ReleaseReasonModal`의 사유로 타진 상태를 갱신(`setApproach`)하고, 해제 시 `setAssignment`로 다음 상태(자동/수동/보류)를 정한다 |
| 自動マッチング停止・再開 / ボード上書き | `setAssignment`로 자동 매칭 상태를 바꾸고 `setBoardOverride`로 상태 보드를 수동 지정 |
| 緊急案件に出す / 緊急案件の確定 | `setUrgentPosting`, `confirmUrgentCandidate`로 긴급 게시와 지원자 확정을 저장 |
| 引き続き探す | `setKeepSearching`으로 계속 탐색 표시를 켜고 끔 |
| お戻し連絡ステータス 저장 / 低評価フォロー 저장 | `setReturnContact`, `setNannyFollowUp`(해제는 `clearNannyFollowUp`)으로 저장 |
| アサイン連絡・お客様連絡 기록 | `appendLogs`에 アサイン連絡/会員連絡 이력을 추가 |
| 返信（お客様との連絡） | [`useRequestThreadStore.reply`](../../data-catalog/10-stores.md#requestthreadstate)로 컨시어지 회신 메시지를 스레드에 추가 |
| 첨부 추가·삭제·ナニーに渡す・ナニーに渡さない | `setAttachments`로 주문 첨부 목록과 공유 상태를 갱신 |
| この会話を停止する / 再開 / メッセージ非表示 | `suspendDirect`, `resumeDirect`, `hideDirectMessage`, `unhideDirectMessage` |
| 実績の保存 | `setResult`로 실적을 저장하고 実績入力 이력 추가. 청구서 발행 후 금액 변경은 저장하지 않음 |
| 保育レポート写真の取り下げ | [`useMediaStore.setMemberVisibility`](../../data-catalog/10-stores.md#mediastate)로 회원 공개를 끔 |
| 請求調整の追加・削除 | `addInvoiceAdjustment`, `removeInvoiceAdjustment`(기간 잠금 [`useBizPeriodStore.locks`](../../data-catalog/10-stores.md#bizperiodstate) 확인) |
| イレギュラー対応を記録 | [`useIrregularStore.addCase`](../../data-catalog/10-stores.md#irregularstate)로 이레귤러 케이스를 등록 |
| マスタ情報を編集（お子様） | [`useClientOverlayStore.patchChild`](../../data-catalog/10-stores.md#clientoverlaystate)로 회원 자녀 마스터를 수정 |
| この内容で複製 | 취소된 주문의 자녀·장소·송영·요망을 넘겨 신규 주문 화면으로 이동(일시·옵션·쿠폰은 비움) |
| CSV 出力（処理履歴） | 목업 스텁(`useMockStubAction`)으로 실제 동작 없음 |

## 목업 특이사항

- 모든 변경은 [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate)의 주문별 오버레이에만 쌓이고 원본 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)는 그대로다. 실제 구현에서는 주문·타진·배정·실적·취소·변경 이력을 각각 API/DB에 저장해야 한다.
- `useOrderDetail`은 300ms 지연 후 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) → 나니 앱 주문 → [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate) 순으로 찾는 목업 조회다.
- 타진 상태는 [`NANNY_APP_SEED_APPROACHES`](../../data-catalog/11-datasets.md) 시드와 합쳐지고, 자동 해제·자동 해제 이력은 화면에서 `MOCK_TODAY` 기준으로 매번 계산된다(저장되지 않음).
- 청구 탭의 병아 수당·긴급 수당(각 1500엔), 긴급도 5 초과 판정, 소비세 10%, 인출일 「毎月27日」이 화면 코드에 하드코딩되어 있다.
- 후보 점수·상성 재계산과 상위 20명 제한, 청구/지급 명세 계산이 모두 클라이언트에서 이루어진다. 실제 구현에서는 서버 측 매칭·요금 계산으로 옮겨야 한다(추정).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 26개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/ClientAssignNotes, 화면 본체 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useInvoiceIssuance, useMasterVersions, 화면 본체 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `locks` | — | admin/InvoiceAdjustmentPanel, useInvoiceIssuance, 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings`, `methodChangeRequests` | — | usePaymentMethodRegister, admin/order-detail/BizInvoiceStatus |
| [`useClientAssignNoteStore`](../../data-catalog/10-stores.md) | `addNote`, `notes` | — | admin/ClientAssignNotes |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | `patchChild` | useMasterVersions, usePaymentMethodRegister, 화면 본체 |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations`, `items` | `approve`, `revoke`, `settle` | admin/CouponSettlementPanel, useCouponPipeline |
| [`useFamilyProfileRecordStore`](../../data-catalog/10-stores.md) | `records` | — | 화면 본체, admin/order-detail/ChildrenTab |
| [`useIrregularStore`](../../data-catalog/10-stores.md#irregularstate) | `cases` | `addCase` | 화면 본체 |
| [`useMatchingWeightsStore`](../../data-catalog/10-stores.md#matchingweightsstate) | `weights` | — | 화면 본체 |
| [`useMediaStore`](../../data-catalog/10-stores.md#mediastate) | `records` | `markDeleted`, `register`, `setMemberVisibility` | nanny/CareReportEditor, admin/order-detail/ResultTab |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | usePaymentMethodRegister |
| [`useMemberRequestActionStore`](../../data-catalog/10-stores.md#memberrequestactionstate) | `actions` | — | 화면 본체 |
| [`useNannyAvailabilityStore`](../../data-catalog/10-stores.md#nannyavailabilitystate) | `entries` | — | admin/NannyProfileButton, 화면 본체 |
| [`useNannyFlagsStore`](../../data-catalog/10-stores.md#nannyflagsstate) | `dashinStop`, `debutSupport`, `directStop` | — | admin/AiNannyFinderPanel, admin/CandidateTable, 화면 본체 |
| [`useNannySignStore`](../../data-catalog/10-stores.md) | `nannySigns` | — | admin/CandidateTable, admin/order-detail/AssignTab |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | `addInvoiceAdjustment`, `appendLogs`, `clearNannyFollowUp`, `confirmUrgentCandidate`, `hideDirectMessage`, `removeInvoiceAdjustment`, `resumeDirect`, `reviewOperations` 외 15 | admin/CouponSettlementPanel, admin/InvoiceAdjustmentPanel, admin/ResultOperationsReview 외 3 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions, usePaymentMethodRegister |
| [`useRequestThreadStore`](../../data-catalog/10-stores.md#requestthreadstate) | `threads` | `reply` | 화면 본체 |
| [`useResultReturnStore`](../../data-catalog/10-stores.md) | `request` | — | admin/ResultOperationsReview |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 6개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | admin/NannyProfileButton |
| `useNannies` | `hooks/data/useNannies.ts` | admin/NannyProfileButton |
| `useNannyCandidates` | `hooks/data/useNannyCandidates.ts` | 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/CouponSettlementPanel, admin/ResultOperationsReview, 화면 본체 |
| `useOrderDetail` | `hooks/data/useOrderDetail.ts` | 화면 본체 |
| `useOrders` | `hooks/data/useOrders.ts` | 화면 본체 |

### 엔티티·타입 48개

[`ApproachMeta`](../../data-catalog/03-order.md#approachmeta) · [`AssignStatusRow`](../../data-catalog/03-order.md#assignstatusrow) · [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`CareReport`](../../data-catalog/03-order.md#carereport) · [`ChildCareRange`](../../data-catalog/03-order.md#childcarerange) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`CooSysChild`](../../data-catalog/03-order.md#coosyschild) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`CouponChildUsage`](../../data-catalog/03-order.md#couponchildusage) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`CouponRow`](../../data-catalog/03-order.md#couponrow) · [`CrossOrderApproach`](../../data-catalog/03-order.md#crossorderapproach) · [`DirectMessage`](../../data-catalog/02-nanny.md#directmessage) · [`DirectMessageWindow`](../../data-catalog/07-communication.md#directmessagewindow) · [`DirectSuspension`](../../data-catalog/03-order.md#directsuspension) · [`FinderConstraint`](../../data-catalog/01-member.md#finderconstraint) · [`FinderPick`](../../data-catalog/01-member.md#finderpick) · [`FinderQueryParser`](../../data-catalog/01-member.md#finderqueryparser) · [`FinderResult`](../../data-catalog/01-member.md#finderresult) · [`FitAnalysis`](../../data-catalog/02-nanny.md#fitanalysis) · [`HeaderDeductions`](../../data-catalog/03-order.md#headerdeductions) · [`InvoiceAdjustmentInput`](../../data-catalog/05-billing.md#invoiceadjustmentinput) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`InvoiceLine`](../../data-catalog/03-order.md#invoiceline) · [`IrregularCase`](../../data-catalog/03-order.md#irregularcase) · [`MatchingCandidate`](../../data-catalog/03-order.md#matchingcandidate) · [`MediaRecord`](../../data-catalog/07-communication.md#mediarecord) · [`MismatchSignal`](../../data-catalog/03-order.md#mismatchsignal) · [`NannyCandidateOrderContext`](../../data-catalog/03-order.md#nannycandidateordercontext) · [`NannyPhotoLedgerContext`](../../data-catalog/02-nanny.md#nannyphotoledgercontext) · [`NannyResultEntry`](../../data-catalog/02-nanny.md#nannyresultentry) · [`OptionRow`](../../data-catalog/03-order.md#optionrow) · [`OrderAttachment`](../../data-catalog/03-order.md#orderattachment) · [`OrderChildRow`](../../data-catalog/03-order.md#orderchildrow) · [`OrderEditableFields`](../../data-catalog/03-order.md#ordereditablefields) · [`OrderEditRecord`](../../data-catalog/03-order.md#ordereditrecord) · [`OrderFieldDiff`](../../data-catalog/03-order.md#orderfielddiff) · [`OrderLogEntry`](../../data-catalog/03-order.md#orderlogentry) · [`OrderNotes`](../../data-catalog/03-order.md#ordernotes) · [`OrderResult`](../../data-catalog/03-order.md#orderresult) · [`OrderResultHandover`](../../data-catalog/03-order.md#orderresulthandover) · [`OrderResultInput`](../../data-catalog/03-order.md#orderresultinput) · [`PiiDetectionResult`](../../data-catalog/09-system.md#piidetectionresult) · [`RequestThread`](../../data-catalog/01-member.md#requestthread) · [`ResultOperationsReview`](../../data-catalog/03-order.md#resultoperationsreview) · [`SuggestItem`](../../data-catalog/03-order.md#suggestitem)

### 목업 레코드 데이터 34개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | 직접 | `lib/mock-data-admin.ts` |
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `COUPON_MASTER_ROWS` | 58 | [`CouponMasterRow`](../../data-catalog/06-master.md#couponmasterrow) | lib | `lib/master/coupon-master.generated.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | lib | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockClientProfilingOverviews` | 7 | [`ClientProfilingOverview`](../../data-catalog/01-member.md#clientprofilingoverview) | lib | `lib/mock-data-ai-agent.ts` |
| `mockConversations` | 1 | [`Conversation`](../../data-catalog/01-member.md#conversation) | lib | `lib/mock-data-ai-agent.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockFamilyProfiles` | 2 | [`FamilyProfile`](../../data-catalog/01-member.md#familyprofile) | 직접 | `lib/mock-data-ai-agent.ts` |
| `mockNannyLetters` | 4 | [`NannyLetter`](../../data-catalog/01-member.md#nannyletter) | lib | `lib/mock-data-ai-agent.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockRecommendations` | 3 | [`NannyRecommendation`](../../data-catalog/01-member.md#nannyrecommendation) | lib | `lib/mock-data-ai-agent.ts` |
| `mockServiceRequests` | 11 | [`ServiceRequest`](../../data-catalog/01-member.md#servicerequest) | lib | `lib/mock-data-ai-agent.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `mockVisitRecords` | 5 | [`VisitRecord`](../../data-catalog/01-member.md#visitrecord) | lib | `lib/mock-data-ai-agent.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |
| `OPTION_MASTER_ROWS` | 24 | [`OptionMasterRow`](../../data-catalog/06-master.md#optionmasterrow) | 직접 | `lib/master/option-master.generated.ts` |
| `ORDER_TYPE_MASTER_ROWS` | 730 | [`OrderTypeMasterRow`](../../data-catalog/06-master.md#ordertypemasterrow) | lib | `lib/master/order-type-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 24개

[`AiSource`](../../code-catalog/09-system.md#aisource) · [`ApproachStatus`](../../code-catalog/03-order.md#approachstatus) · [`ASSIGN_METHOD_OPTIONS`](../../code-catalog/03-order.md#assign-method-options) · [`ASSIGN_PROCESS_OPTIONS`](../../code-catalog/03-order.md#assign-process-options) · [`ASSIGN_RESULT_OPTIONS`](../../code-catalog/03-order.md#assign-result-options) · [`CancelNotify`](../../code-catalog/03-order.md#cancelnotify) · [`CancelReason`](../../code-catalog/03-order.md#cancelreason) · [`ChangeCause`](../../code-catalog/03-order.md#changecause) · [`ChangeNotify`](../../code-catalog/03-order.md#changenotify) · [`DirectSuspensionScope`](../../code-catalog/07-communication.md#directsuspensionscope) · [`DirectWindowPhase`](../../code-catalog/07-communication.md#directwindowphase) · [`FollowUpStatus`](../../code-catalog/02-nanny.md#followupstatus) · [`InvoiceAdjustmentKind`](../../code-catalog/05-billing.md#invoiceadjustmentkind) · [`InvoiceStatus`](../../code-catalog/05-billing.md#invoicestatus) · [`IrregularCategory`](../../code-catalog/03-order.md#irregularcategory) · [`LogCategory`](../../code-catalog/03-order.md#logcategory) · [`NominateType`](../../code-catalog/05-billing.md#nominatetype) · [`ORDER_CATEGORIES`](../../code-catalog/03-order.md#order-categories) · [`OrderStatus`](../../code-catalog/03-order.md#orderstatus) · [`PayKind`](../../code-catalog/03-order.md#paykind) · [`ProxyDeclineReason`](../../code-catalog/03-order.md#proxydeclinereason) · [`ReleaseReason`](../../code-catalog/03-order.md#releasereason) · [`ReturnContactStatus`](../../code-catalog/03-order.md#returncontactstatus) · [`TaxiPayer`](../../code-catalog/03-order.md#taxipayer)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 77개, 라벨·표시용 상수 65개</summary>

**마스터·설정 상수**: `ADJUSTMENT_REASONS`¹, `ADVANCE_KINDS`¹, `APPROACH_NOTE_FIELDS`¹, `BILLING_INFO_BLANKS`¹, `BILLING_UNIT_MINUTES`¹, `BIZ_BRANCHES`¹, `CANCEL_REASONS`, `CARE_CONTENTS`¹, `CDN_TEAM`¹, `CHANGE_CAUSES`, `CHANGE_NOTIFY`, `CHILD_PICKUP_PLACES`, `CONTACT_METHODS`, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `COUPON_GROUPS`¹, `COUPON_TYPES`¹, `DEFAULT_BILLING_SETTINGS`¹, `DEFAULT_ORDER_ORIGIN`¹, `DEFAULT_WEIGHTS`¹, `DELAY_REASONS`¹, `DIRECT_EXTENSION_CHOICES`¹, `DUAL_CARE_RATE`¹, `EMPTY_ORDER_NOTES`, `EMPTY_ORDER_NOTES_RECORD`¹, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `EXTENSION_RATE`¹, `FINDER_AGE_RANGE`¹, `FINDER_CONSTRAINT_KEYS`¹, `FINDER_GENDER_VALUES`¹, `FINDER_PET_VALUES`¹, `FINDER_RANK_RANGE`¹, `FINDER_VOCAB_MAX`¹, `IMPRESSIONS`¹, `INVOICE_LAYERS`¹, `LEGACY_CATEGORY_TO_ODRCL`¹, `LEGACY_COUPON_NAME_TO_ID`¹, `LEGACY_OPTION_NAME_TO_CODES`¹, `MASTER_VERSION_FIELDS`¹, `MATCHING_TERMINAL_STATUSES`¹, `MEMBER_NANNY_ROSTER`¹, `MEMBER_ROSTER`¹, `MOCK_MEMBER_VISIT_REPORT_SAMPLE`¹, `mockAdminNannies`¹, `MONEY_AFFECTING_FIELDS`¹, `NANNY_APP_OWN_ORDERS`, `NANNY_APP_SEED_APPROACHES`, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`, `OPERATION_CATEGORIES`¹, `ORDER_CARE_CONTENTS`¹, `ORDER_CATEGORIES`, `ORDER_NOTE_KEYS`, `ORDER_OPTION_TYPES`¹, `PRODUCT_ROWS`¹, `PROFILING_CATEGORIES_TEMPLATE`¹, `REASON_PRIORITY`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `RESOURCE_KINDS`¹, `SELF_RATING_GRADES`¹, `SELF_RATING_POINTS`¹, `STAFFING_SETTLED_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹, `THREAD_CATEGORIES`, `TRANSPORT_MODES`¹, `TRAVEL_FEE_BILLINGS`, `TRAVEL_FEE_FLAT_EXCEPTIONS`¹, `WEEKDAYS`¹, `WEIGHT_AXES`¹, `WORK_ATTRIBUTE_KINDS`¹

**라벨·표시용**: `ACTION_ORDACT_CODE`¹, `ACTOR_LABEL`, `ACTOR_TONE`, `ASSIGN_METHOD_OPTIONS`, `ASSIGN_PROCESS_OPTIONS`, `ASSIGN_RESULT_OPTIONS`, `BILLING_INFO_FIELD_LABEL`¹, `CANCEL_CHARGE_CATEGORY_LABEL`, `CANCEL_NOTIFY_LABEL`, `CATEGORY_LABEL`, `CHANGE_CAUSE_DESCRIPTION`, `CHANGE_NOTIFY_LABEL`, `CHANGE_NOTIFY_SHORT_LABEL`¹, `CHANNEL_LABEL`¹, `CHILD_CARED_LABEL`, `CLOSING_SETTING_LABEL`¹, `COMPATIBILITY_LABEL`, `COUPON_MEDIUM_LABEL`, `COUPON_PIPELINE_STATE_LABEL`¹, `DIRECT_SUSPENSION_SCOPE_LABEL`, `EDITABLE_FIELD_LABEL`, `EMPLOYEE_TYPE_LABEL`, `ENTRY_PLACE_LABEL`¹, `FOLLOW_UP_STATUS_LABEL`, `HOPEPOPEXPT_OPTIONS`¹, `INVOICE_ADJUSTMENT_KIND_LABEL`, `INVOICE_LINE_KIND_LABEL`, `IRREGULAR_CATEGORY_LABEL`, `IRREGULAR_STATUS_LABEL`¹, `IRREGULAR_TONE`, `MASTER_VERSION_KIND_LABEL`¹, `MEDIA_KIND_LABEL`¹, `MYPAGE_VISIBILITY_LABEL`¹, `NANNY_RANK_LABEL`, `NOMINATE_TYPE_LABEL`, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_KIND_LABEL`¹, `ORDER_NOTE_LABEL`, `ORDER_NOTE_SHORT_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`¹, `PAPER_ARRIVAL_STATE_LABEL`¹, `PAY_KIND_LABEL`, `PAYER_CARD_LABEL`, `PAYMENT_CHANNEL_LABEL`¹, `PERIOD_EXCEPTION_LABEL`¹, `PERIOD_EXCEPTION_TONE`¹, `PREMIUM_ONLY_OPTIONS`¹, `PROXY_DECLINE_REASON_LABEL`, `RECEIVABLE_REQUEST_STATUS_LABEL`¹, `RELEASE_REASON_LABEL`, `RELEASE_REASON_ORDACT_CODE`¹, `RESOURCE_KIND_LABEL`¹, `RETURN_CONTACT_STATUS_LABEL`, `SERVICE_CATEGORY_LABEL`¹, `STATUS_LABEL`, `SUBSIDY_PROGRAM_LABEL`¹, `TAX_KBN_OPTIONS`¹, `TAXI_PAYER_LABEL`, `THREAD_SCOPE_LABEL`, `TRAVEL_FEE_BILLING_LABEL`, `TRAVEL_FEE_BILLING_TITLE`¹, `TRAVEL_FEE_FLAT_EXCEPTION_LABEL`¹, `WAGE_TARGET_GROUP_LABEL`¹, `WORK_ATTRIBUTE_KIND_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>118개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/ai-nanny-finder.ts` | `FinderConstraint`, `FinderConstraintKey`, `FinderPick`, `FinderQueryParser`, `FinderResult`, `buildFinderVocab` 외 4 | admin/AiNannyFinderPanel, 화면 본체, admin/order-detail/MatchingTab |
| `lib/ai-source.ts` | `AiSource`, `aiFallbackNote` | admin/AiNannyFinderPanel |
| `lib/approach-meta.ts` | `approachMetaFor` | 화면 본체 |
| `lib/assign-status.ts` | `ASSIGN_METHOD_OPTIONS`, `ASSIGN_PROCESS_OPTIONS`, `ASSIGN_RESULT_OPTIONS`, `AUTO_RELEASE_ENABLED`, `AssignMethod`, `AssignProcess` 외 6 | admin/NominatedNanniesPanel, 화면 본체, admin/order-detail/AssignStatusTable 외 1 |
| `lib/auto-matching-toggle.ts` | `autoMatchingLogDetail`, `autoMatchingState`, `releaseToAutoMatching`, `resumeAutoMatchingPatch`, `stopAutoMatchingPatch` | 화면 본체, admin/order-detail/MatchingTab |
| `lib/biz-adjustment.ts` | `isOrderInvoiceIssued` | admin/InvoiceAdjustmentPanel, 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `InvoiceStatus`, `MemberInvoiceAbsence`, `buildOrderInvoices`, `memberInvoiceAbsenceOf` | useInvoiceIssuance, admin/order-detail/BizInvoiceStatus |
| `lib/biz-period.ts` | `LOCKED_MONEY_EDIT_MESSAGE` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters`, `findProductIn` | admin/InvoiceAdjustmentPanel, useMasterVersions |
| `lib/candidate-explain.ts` | `SCORE_TOTAL_LABEL`, `assignBlockReason`, `directAssignWarnings`, `explainScore`, `riskyApproachTargets`, `sickNgApproachTargets` | admin/CandidateTable, 화면 본체, admin/order-detail/MatchingTab |
| `lib/candidate-sort-labels.ts` | `ASIS_SORT_LABEL_HISTORY_ONLY`, `ASIS_SORT_LABEL_WITH_NOMINATION`, `ASIS_SORT_UNSUPPORTED_NOTE` | admin/CandidateFilterPanel, admin/CandidateTable, admin/order-detail/MatchingTab |
| `lib/candidate-sort.ts` | `compareAsisHistoryThenNew` | 화면 본체 |
| `lib/care-report-media.ts` | `deleteReportPhoto`, `readReportPhoto`, `storeReportPhoto`, `transcribeReportPhoto` | nanny/CareReportEditor |
| `lib/care-report.ts` | `CareReport`, `hasCareReportContent` | nanny/CareReportEditor |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-assign-notes.ts` | `assignNotesOfMember` | admin/ClientAssignNotes |
| `lib/client-links.ts` | `clientDetailPath` | admin/order-detail/ArrangeTopCards |
| `lib/client-order-history.ts` | `clientOrderHistory`, `historyCalendarMonth`, `weekdayOf` | 화면 본체, admin/order-detail/AssignTab |
| `lib/client-overlay.ts` | `ChildPatch`, `describeChildPatch` | admin/ChildMasterEditModal |
| `lib/client-profile-card.ts` | `buildClientProfileCard`, `familyProfileOfMember` | 화면 본체, admin/order-detail/ArrangeTopCards, admin/order-detail/ChildrenTab 외 2 |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance |
| `lib/contact-method.ts` | `CONTACT_METHODS`, `contactMethodOf` | 화면 본체, admin/order-detail/OverviewTab |
| `lib/contract-billing-rules.ts` | `needsTaxi` | admin/InvoiceAdjustmentPanel |
| `lib/coordinator-message.ts` | `publicCoordinatorMessage` | 화면 본체 |
| `lib/coupon-medium.ts` | `COUPON_MEDIUM_LABEL`, `mediumOfCoupon` | admin/CouponRowsEditor, admin/ResultOperationsReview, admin/order-detail/OverviewTab |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow` | useCouponPipeline |
| `lib/dashin-stop.ts` | `dashinStopBlockReason`, `dashinStopOf`, `withoutDashinStoppedCodes` | admin/CandidateTable, 화면 본체 |
| `lib/debut-support.ts` | `debutCoordinatorNameOf`, `debutSupportOfCandidate` | admin/CandidateTable |
| `lib/direct-message-window.ts` | `DIRECT_SUSPENSION_SCOPE_LABEL`, `DirectMessageWindow`, `DirectSuspensionScope`, `DirectWindowPhase`, `formatDirectMessageAt`, `resolveDirectMessageWindow` 외 1 | 화면 본체, admin/order-detail/DirectTab |
| `lib/direct-photo-media.ts` | `readDirectPhoto` | common/DirectMessagePhoto |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/employment-pay.ts` | `EMPLOYEE_TYPE_LABEL`, `PAYROLL_SCOPE_NOTE`, `isPayrollEmployment` | 화면 본체 |
| `lib/hopepopexpt.ts` | `NOMINATE_TYPE_LABEL`, `NominateType` | admin/CandidateTable, admin/order-detail/OverviewTab |
| `lib/invoice-adjustment.ts` | `INVOICE_ADJUSTMENT_KIND_LABEL`, `InvoiceAdjustmentInput`, `InvoiceAdjustmentKind`, `InvoiceAdjustmentTaxKbn`, `buildInvoiceAdjustment`, `validateInvoiceAdjustment` | admin/InvoiceAdjustmentPanel |
| `lib/invoice-beneficiaries.ts` | `beneficiarySharesOf` | admin/order-detail/BeneficiaryBreakdown |
| `lib/irregular-case.ts` | `IRREGULAR_CATEGORY_LABEL`, `IrregularCase`, `IrregularCategory`, `irregularCaseOf` | admin/IrregularRecordModal, 화면 본체, admin/order-detail/OverviewTab 외 1 |
| `lib/irregular-tone.ts` | `IRREGULAR_TONE` | admin/order-detail/OverviewTab, admin/order-detail/ResultTab |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/master/coupon-master.ts` | `couponByName`, `couponLabel`, `resolveCoupon` | admin/CouponRowsEditor, admin/CouponSettlementPanel, admin/order-detail/OverviewTab |
| `lib/master/option-master.ts` | `OPTION_MASTER_ROWS`, `cdnOnlyOptions`, `mypageVisibleOptions`, `optionBlockReason`, `unitLabelOf` | admin/OptionRowsEditor |
| `lib/master/order-type-master.ts` | `displayNameOf`, `orderTypeLabel`, `orderTypesOf` | admin/ChildRowsPanel, admin/order-detail/OverviewTab |
| `lib/match-reasons.ts` | `buildMatchReasons`, `forNanny` | 화면 본체 |
| `lib/matching-candidates.ts` | `MatchingCandidate`, `areaOfStation`, `groupAreasByPref` | admin/AiNannyFinderPanel, admin/CandidateFilterPanel, admin/CandidateTable 외 1 |
| `lib/matching-weights.ts` | `scoreComponentsOf`, `weightedScore` | 화면 본체 |
| `lib/media-registry.ts` | `MediaRecord`, `filterMedia` | admin/order-detail/result-media |
| `lib/member-app-thread.ts` | `RequestThread`, `THREAD_CATEGORIES`, `THREAD_MESSAGE_MAX`, `THREAD_SCOPE_LABEL`, `canSendThreadMessage`, `formatThreadTimestamp` 외 2 | 화면 본체, admin/order-detail/RequestThreadPanel |
| `lib/member-nanny-roster.ts` | `staffCodeForUid` | 화면 본체, admin/order-detail/AssignTab |
| `lib/member-order-bridge.ts` | `nominatedStaffCodes` | 화면 본체 |
| `lib/member-payment-method.ts` | `withMemberDebitApplications` | usePaymentMethodRegister |
| `lib/member-resource-files.ts` | `listMemberResourceFiles` | useMemberResourceObjectUrls |
| `lib/member-view-mode.ts` | `isMemberAppPath`, `memberViewPath` | common/DialogSurface, admin/order-detail/ResultTab |
| `lib/member-visit-view.ts` | `orderVisitId` | admin/order-detail/ResultTab |
| `lib/mismatch-signals.ts` | `MismatchSignal`, `finderMismatchInput`, `mismatchSignals` | admin/MismatchSignalsBanner, admin/order-detail/MatchingTab |
| `lib/mock-clock.ts` | `mockNow` | admin/ClientAssignNotes, admin/InvoiceAdjustmentPanel, admin/ResultOperationsReview 외 7 |
| `lib/mock-data-admin.ts` | `ADMIN_MANAGED_NANNY_BASE` | admin/AssignedNannySummary, admin/NannyProfileButton, 화면 본체 |
| `lib/mock-data-ai-agent.ts` | `mockFamilyProfiles` | 화면 본체, admin/order-detail/ChildrenTab |
| `lib/mock-data-biz.ts` | `closedThroughMonth` | admin/InvoiceAdjustmentPanel, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COMPATIBILITY_LABEL`, `COOSYS_CLIENTS`, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `CooSysChild`, `CooSysClient` 외 15 | admin/AiNannyFinderPanel, admin/AssignedNannySummary, admin/CandidateTable 외 19 |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_CURRENT_STAFF_CODE`, `NANNY_APP_OWN_ORDERS`, `NANNY_APP_SEED_APPROACHES`, `findPreviousNannyResult` | 화면 본체, admin/order-detail/ResultTab |
| `lib/nanny-app-calendar.ts` | `selfNgFor` | 화면 본체 |
| `lib/nanny-app-offer.ts` | `offerSecretsOf`, `withNannySeedApproach` | 화면 본체 |
| `lib/nanny-app-result.ts` | `NannyResultEntry`, `nannyReportToResultInput`, `submittedNannyResult` | admin/ResultOperationsReview, 화면 본체, admin/order-detail/DirectTab 외 1 |
| `lib/nanny-app-urgent.ts` | `canPostUrgent`, `formatUrgentConfirmLogDetail`, `formatUrgentPostLogDetail`, `isUrgentPostingSuggested`, `urgentStateOf` | 화면 본체 |
| `lib/nanny-compatibility.ts` | `applyCustomerNg`, `deriveCompatibilityFromImpressions` | 화면 본체 |
| `lib/nanny-contact-history.ts` | `buildNannyContactHistory` | admin/order-detail/ArrangeTopCards |
| `lib/nanny-direct.ts` | `DirectMessage`, `buildDirectThread` | admin/order-detail/DirectTab |
| `lib/nanny-photo-ledger.ts` | `NANNY_PHOTO_DELETE_REASON`, `NannyPhotoLedgerContext`, `careReportMediaInput`, `nannyActorOf` | nanny/CareReportEditor |
| `lib/nanny-profile-ng.ts` | `profileForbiddenMembers`, `profileNgSchedule` | admin/NannyProfileButton |
| `lib/nanny-rating-alert.ts` | `FOLLOW_UP_STATUS_LABEL`, `FollowUpStatus`, `followUpResponderRequired`, `formatFollowUpLogDetail`, `isLowRatingAlert` | 화면 본체, admin/order-detail/AssignTab |
| `lib/nanny-schedule.ts` | `FitAnalysis`, `TIGHT_GAP_MINUTES`, `analyzeFitForNanny`, `formatFitHint`, `hasTravelShortage` | admin/AiNannyFinderPanel, admin/CandidateTable, 화면 본체 외 1 |
| `lib/nomination.ts` | `MAX_NOMINATIONS` | admin/AiNannyFinderPanel |
| `lib/order-approach.ts` | `ApproachMeta`, `ApproachState`, `ApproachStatus`, `CONFIRMED_ORDER_STATUS`, `CrossOrderApproach`, `INSTANT_ACCEPT_LABEL` 외 9 | admin/AiNannyFinderPanel, admin/CandidateTable, admin/InvoiceAdjustmentPanel 외 6 |
| `lib/order-attachments.ts` | `OrderAttachment`, `acceptedNoteWarning`, `addAttachment`, `attachmentDecisionLog`, `attachmentSourceOf`, `attachmentVisibilityOf` 외 4 | 화면 본체, admin/order-detail/NotesTab |
| `lib/order-billing.ts` | `HeaderDeductions`, `applyHeaderDeductions`, `calcBillingBase`, `corpSplit`, `findCorpContract`, `multiChildRate` | 화면 본체, admin/order-detail/BillingTab |
| `lib/order-board-override.ts` | `boardOverrideControls`, `boardOverrideLogEntry` | 화면 본체, admin/order-detail/MatchingTab |
| `lib/order-cancel.ts` | `CANCEL_CHARGE_CATEGORY_LABEL`, `CANCEL_NOTIFY_LABEL`, `CANCEL_REASONS`, `CancelNotify`, `CancelReason`, `chargeCategoryOf` 외 5 | 화면 본체 |
| `lib/order-change-cause.ts` | `CAUSE_REQUIRED_MESSAGE`, `CHANGE_CAUSES`, `CHANGE_CAUSE_DESCRIPTION`, `CHANGE_NOTIFY`, `CHANGE_NOTIFY_LABEL`, `ChangeCause` 외 10 | 화면 본체 |
| `lib/order-child-rows.ts` | `CHILD_CARED_LABEL`, `VISITOR_NAME_REQUIRED_MESSAGE`, `appendVisitorChildRow`, `caredVisitorCount`, `childPickupLabel`, `childRowsOf` 외 9 | admin/ChildRowsPanel, admin/CouponSettlementPanel, 화면 본체 외 1 |
| `lib/order-duplicate.ts` | `duplicateFromDetailLink` | 화면 본체 |
| `lib/order-edit.ts` | `EDITABLE_FIELD_LABEL`, `NOTE_FIELD_OF`, `OrderEditableFields`, `OrderFieldDiff`, `buildOrderDiff`, `describeOrderDiff` 외 4 | admin/ChildRowsPanel, admin/InlineFieldEdit, 화면 본체 외 3 |
| `lib/order-invoice.ts` | `ConfirmedCouponInput`, `INVOICE_LINE_KIND_LABEL`, `InvoiceLine`, `buildPayslipLines`, `customerTravelFeeInput`, `inclusiveTaxYen` 외 5 | useCouponPipeline, 화면 본체, admin/order-detail/BeneficiaryBreakdown 외 2 |
| `lib/order-items.ts` | `COUPON_COUNT_MAX`, `CouponChildUsage`, `CouponRow`, `NO_ITEM_ROWS_LABEL`, `OptionRow`, `buildCouponSuggestions` 외 6 | admin/CouponRowsEditor, admin/CouponSettlementPanel, admin/OptionRowsEditor 외 2 |
| `lib/order-keep-searching.ts` | `canKeepSearching`, `formatKeepSearchingLogDetail`, `keepSearchingRecordShown` | 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/order-log.ts` | `ACTOR_LABEL`, `ACTOR_TONE`, `CATEGORY_LABEL`, `GENERATED_LOG_LABEL`, `LogCategory`, `actionOrdactCode` 외 3 | admin/order-detail/AssignTab, admin/order-detail/LogTab |
| `lib/order-matching-policy.ts` | `isPremiumOrder` | admin/CandidateTable |
| `lib/order-member-request.ts` | `describeMemberRequestAction`, `isMemberRequestActionOpen`, `memberRequestActionLogEntry`, `memberRequestActionOf` | 화면 본체 |
| `lib/order-member-type.ts` | `resolveOrderMemberTypeCode` | 화면 본체 |
| `lib/order-new-rules.ts` | `ORDER_CATEGORIES` | 화면 본체 |
| `lib/order-next-action.ts` | `needsMatching`, `nextActionForOrder` | 화면 본체 |
| `lib/order-notes.ts` | `EMPTY_ORDER_NOTES`, `ORDER_NOTE_KEYS`, `ORDER_NOTE_LABEL`, `OrderNotes`, `orderNotesOf` | admin/OrderNoteGroup, 화면 본체, admin/order-detail/NotesTab |
| `lib/order-origin.ts` | `resolveOrderOrigin` | 화면 본체 |
| `lib/order-overlay.ts` | `DirectSuspension`, `OrderEditRecord`, `OrderLogEntry`, `applyOverlay`, `directMessageKey` | 화면 본체, admin/order-detail/ArrangeTopCards, admin/order-detail/AssignTab 외 3 |
| `lib/order-payers.ts` | `PAYER_CARD_LABEL`, `orderInvoiceLines`, `orderPayerSummary` | 화면 본체, admin/order-detail/BillingTab |
| `lib/order-price-book.ts` | `isCorporateOrder`, `priceBookOfOrder`, `pricedByOfOrder` | admin/order-detail/BillingTab |
| `lib/order-release.ts` | `PROXY_DECLINE_REASON_LABEL`, `ProxyDeclineReason`, `RELEASE_REASON_LABEL`, `ReleaseReason`, `buildAutoReleaseLogEntries`, `formatProxyDeclineLogDetail` 외 5 | admin/ProxyDeclineModal, admin/ReleaseReasonModal, 화면 본체 |
| `lib/order-request-thread.ts` | `buildConciergeReply`, `copiedClientMessageIds`, `nannyRequestWithMessage`, `requestThreadOf`, `unansweredClientCount` | 화면 본체, admin/order-detail/RequestThreadPanel |
| `lib/order-result.ts` | `ChildCareRange`, `MAX_HANDOVERS`, `OrderResult`, `OrderResultHandover`, `OrderResultInput`, `PAY_KIND_LABEL` 외 15 | 화면 본체, admin/order-detail/ResultTab |
| `lib/order-return-contact.ts` | `RETURN_CONTACT_STATUS_LABEL`, `ReturnContactStatus`, `formatReturnContactLogDetail`, `resolveReturnContactStatus`, `returnContactApplicable`, `returnContactApproverRequired` | 화면 본체, admin/order-detail/AssignTab |
| `lib/order-staffing.ts` | `assignmentPatchAfterConfirm`, `assignmentPatchAfterRelease`, `isStaffingOpen`, `orderStaffingOf`, `releaseTargetStaffCode`, `staffingProgressLabel` | admin/AssignedNannySummary, 화면 본체 |
| `lib/order-status-board.ts` | `buildOrderStatusBoard` | 화면 본체, admin/order-detail/MatchingTab |
| `lib/payment-method-effective.ts` | `paymentMethodRegister`, `registeredPaymentMethodLabel`, `registeredPaymentMethodOf` | usePaymentMethodRegister, admin/order-detail/BillingTab |
| `lib/payment-method-sources.ts` | `paymentMembers` | usePaymentMethodRegister |
| `lib/pickup-route.ts` | `pickupRouteOf` | admin/order-detail/OverviewTab |
| `lib/pii-detection.ts` | `PiiDetectionResult`, `detectPii`, `hasPiiRisk` | admin/PiiWarning, admin/order-detail/RequestThreadPanel |
| `lib/premium-transfer.ts` | `buildTransferChecklist`, `formatPremiumTransferLogDetail` | 화면 본체, admin/order-detail/AssignTab |
| `lib/profiling-options.ts` | `parseProfilingOptionAnswer` | admin/order-detail/shared |
| `lib/required-field.ts` | `UNSET_VALUE_TEXT` | 화면 본체 |
| `lib/result-clock.ts` | `clockPart`, `resultClock`, `resultDay` | admin/order-detail/ResultTab |
| `lib/result-operations.ts` | `couponOrigin`, `currentOperationsReview`, `isPendingOperationsReview`, `needsCouponPhoto`, `operationsSource` | admin/CouponSettlementPanel, admin/ResultOperationsReview |
| `lib/suggest-filter.ts` | `SuggestItem`, `filterSuggestions` | common/SuggestInput |
| `lib/travel-fee.ts` | `MSG_TRAVEL_FEE_EXCEPTION`, `TRAVEL_FEE_BILLINGS`, `TRAVEL_FEE_BILLING_LABEL`, `chargesTravelFee`, `hasTravelFeeFlatException`, `travelFeeBillingDisabled` 외 5 | 화면 본체, admin/order-detail/BillingTab, admin/order-detail/OverviewTab |
| `lib/visitor-child.ts` | `CHILD_PICKUP_PLACES`, `VISITOR_FEE_YEN`, `emptyChildPickup`, `maxVisitors`, `visitorFeeYen` | admin/ChildRowsPanel, admin/order-detail/BillingTab |
| `lib/wage-revision.ts` | `wageAt`, `wageHistoryFromApprovals` | 화면 본체 |
| `lib/work-attribute-master.ts` | `dualCareRateOf`, `extensionRateOf` | admin/order-detail/ResultTab |
| `styles/auto-grow-textarea.css` | — | common/AutoGrowTextarea |
| `types/admin.ts` | `ServiceCategory` | admin/CandidateTable |

</details>

### 포함 파일

<details><summary>65개</summary>

- `pages/admin/OrderDetail.tsx`
- `components/common/PortalIcon.tsx`
- `components/common/Modal.tsx`
- `components/common/Toast.tsx`
- `pages/admin/order-detail/BizInvoiceStatus.tsx`
- `pages/admin/order-detail/InvoiceLinesTable.tsx`
- `pages/admin/order-detail/AssignStatusTable.tsx`
- `pages/admin/order-detail/MatchingTab.tsx`
- `components/admin/IrregularRecordModal.tsx`
- `components/admin/ReleaseReasonModal.tsx`
- `components/admin/ProxyDeclineModal.tsx`
- `components/admin/HeldReleaseConfirmModal.tsx`
- `hooks/useMockStubAction.tsx`
- `pages/admin/order-detail/shared.tsx`
- `pages/admin/order-detail/DirectTab.tsx`
- `pages/admin/order-detail/OverviewTab.tsx`
- `pages/admin/order-detail/NotesTab.tsx`
- `pages/admin/order-detail/RequestThreadPanel.tsx`
- `pages/admin/order-detail/ArrangeStatusCard.tsx`
- `pages/admin/order-detail/ChildrenTab.tsx`
- `components/admin/ChildMasterEditModal.tsx`
- `pages/admin/order-detail/ResultTab.tsx`
- `pages/admin/order-detail/LogTab.tsx`
- `pages/admin/order-detail/PendingAssignNotice.tsx`
- `pages/admin/order-detail/BillingTab.tsx`
- `components/admin/InvoiceAdjustmentPanel.tsx`
- `pages/admin/order-detail/BeneficiaryBreakdown.tsx`
- `pages/admin/order-detail/AssignTab.tsx`
- `pages/admin/order-detail/ArrangeTopCards.tsx`
- `hooks/useMasterVersions.ts`
- `hooks/useCouponPipeline.ts`
- `components/common/Icons.tsx`
- `components/common/DialogSurface.tsx`
- `hooks/useInvoiceIssuance.ts`
- `components/common/Panel.tsx`
- `components/common/DataTable.tsx`
- `components/admin/NannyProfileButton.tsx`
- `components/admin/NominatedNanniesPanel.tsx`
- `components/admin/MismatchSignalsBanner.tsx`
- `pages/admin/order-detail/KeepSearchingPanel.tsx`
- `components/admin/CandidateFilterPanel.tsx`
- `components/admin/CandidateTable.tsx`
- `components/admin/AiNannyFinderPanel.tsx`
- `components/common/DirectMessagePhoto.tsx`
- `components/admin/AssignedNannySummary.tsx`
- `components/admin/OptionRowsEditor.tsx`
- `components/admin/CouponRowsEditor.tsx`
- `components/admin/ChildRowsPanel.tsx`
- `components/admin/InlineFieldEdit.tsx`
- `components/admin/OrderNoteGroup.tsx`
- `hooks/useMemberResourceObjectUrls.ts`
- `components/admin/PiiWarning.tsx`
- `components/nanny/CareReportEditor.tsx`
- `components/admin/ResultOperationsReview.tsx`
- `pages/admin/order-detail/result-media.ts`
- `hooks/usePaymentMethodRegister.ts`
- `components/common/OrderNoLink.tsx`
- `components/admin/ClientAssignNotes.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `components/common/SidePanel.tsx`
- `components/common/SuggestInput.tsx`
- `components/common/AutoGrowTextarea.tsx`
- `components/admin/CouponSettlementPanel.tsx`
- `components/common/suggest-input-styles.ts`

</details>
