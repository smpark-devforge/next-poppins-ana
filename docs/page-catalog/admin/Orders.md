# オーダー一覧 — AdminOrders

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/orders` |
| 화면 파일 | `pages/admin/Orders.tsx` (`AdminOrders`) |
| URL 쿼리 키 | `branch`, `client`, `cmt`, `coordinator`, `corp`, `double`, `excludeCancel`, `excludeRegular`, `from`, `invoiceMonth`, `irregular`, `irregularCase`, `mbrno`, `method`, `odrno`, `open`, `phone`, `receivedBy`, `regularOnly`, `showOperational`, `staff`, `status`, `svc`, `tab`, `timeFrom`, `timeTo`, `to` |
| 포함 파일 | 화면·컴포넌트 28개, 3,835줄 |

## 화면 개요

코디네이터(CDN)가 전체 오더를 업무 탭(要対応·緊急 등)과 다양한 검색 조건으로 좁혀 보고, 담당 설정·CDN 코멘트·일괄 처리를 하는 오더 관리의 기점 화면. `?tab=drafts`(下書き)와 `?tab=irregular`(イレギュラー) 탭에서는 접수 초안 목록과 イレギュラー 안건 대응 화면을 함께 보여 준다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「オーダー一覧」·오더 번호 검색 | [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder), `resolveClientByMbrno`(정기 오더 범위 표시용 회원 이름) | 필터: 오더 번호를 입력하면 탭·지사·기간 조건을 무시하고 전체 오더에서 번호로 찾는다(`?odrno=`). `?mbrno=&regularOnly=1`로 들어오면 해당 회원의 정기(定例) 오더 범위 문구와 「解除」 버튼을 표시한다. |
| 검색 조건 패널 「検索条件」 | [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.receivedBy`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.receivedMethod`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysClient.phone`](../../data-catalog/03-order.md#coosysclient), [`CooSysClient.corpName`](../../data-catalog/03-order.md#coosysclient), [`COOSYS_BRANCHES`](../../data-catalog/11-datasets.md), [`RECEIVED_METHODS`](../../data-catalog/11-datasets.md), [`ORDER_STATUS_LABEL`](../../data-catalog/11-datasets.md) | 필터: 고객명·전화번호·나니명·법인계약·접수자·고객담당·지사·구분/요금 플랜·접수 방법·오더일·청구월·시작 시각·상태로 좁힌다. 법인·고객담당 후보는 오더의 `mbrno`로 고객을 찾아 만든다. 「該当 n / 全 m 件」으로 건수를 보여 준다. |
| 기본 검색 조건 저장 「この条件を既定にする」 | [`useOrderListDefaultsStore.conditions`](../../data-catalog/10-stores.md#orderlistdefaultsstate), [`useOrderListDefaultsStore.save`](../../data-catalog/10-stores.md#orderlistdefaultsstate), [`useOrderListDefaultsStore.notice`](../../data-catalog/10-stores.md#orderlistdefaultsstate) | 변경: 현재 URL 쿼리의 검색 조건을 이 단말의 기본값으로 저장하고, 다음에 화면을 열 때 URL에 조건이 없으면 저장된 조건을 적용한다. 저장된 조건이 없으면 지사 「広尾」를 기본으로 고정한다. |
| 자주 쓰는 구분 「よく使う区分」 | [`useFavoriteServiceStore.favorites`](../../data-catalog/10-stores.md#favoriteservicestate), [`useFavoriteServiceStore.toggle`](../../data-catalog/10-stores.md#favoriteservicestate) | 필터: 「区分・料金プラン」 옆 ☆로 즐겨찾기에 넣은 서비스 구분을 칩으로 표시하고, 누르면 그 구분으로 좁힌다(`?svc=`). |
| 업무 탭 「要対応」「緊急」「3日前」「指名NG戻し未済」「システム処理中」「ホールド中」「病児・感染症」「確定」「実績確認」「全て」「担当オーダー」 | [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder)(`useOrders` → [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)) + [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), `filterOrdersByTab`, `getTabCount`, [`ORDER_TAB_LABEL`](../../data-catalog/11-datasets.md) | 집계: 지사·기간(또는 청구월)으로 좁힌 오더에서 탭별 건수를 세어 배지로 보여 준다. 「担当オーダー」는 로그인 사용자가 담당했거나 조작한 오더(`collectActivity`/`operatedOdrnosOf`)로 판정한다. 「緊急」이 1건 이상이면 업무 종료 시 0건으로 하라는 업무 규칙 배너를 표시한다. |
| 오더 목록 표 (열 「オーダー」「実施」「顧客」「利用者」「場所」「手配」「注意」「コメント」) | [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.receivedAt`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.endTime`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.childrenInfo`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.homeStation`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.careLocation`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.secondAssignedNannyName`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.isHeld`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.urgencyScore`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.isRegular`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.isSick`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.cdnComment`](../../data-catalog/03-order.md#coosysorder), [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) | 표시: 오더마다 실시 일시·고객과 계약 플랜(`orderPlanLabel`/`priceBookOfOrder`)·자녀·최근 역·수배 상황·담당 체크·긴급도/定例/イレギュラー対応中/お戻し連絡/会員アプリでキャンセル·変更 배지·CDN 코멘트를 표시한다. 오더 목록은 원본 오더에 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)를 덮어쓴(`applyOverlay`) 값이다. 정렬 가능, 30건 단위 페이지. |
| 행 호버 카드 | [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder), [`CooSysClient`](../../data-catalog/03-order.md#coosysclient)(`resolveClientByMbrno`), `useOrderOverlayStore.overlays[odrno].cdnCommentMeta` | 표시: 고객 셀에 마우스를 올리면 `buildOrderHoverSummary`로 만든 오더 요약을 카드로 보여 준다. |
| 「指名NG戻し未済」 탭의 お戻し連絡 필터 / 「要対応」 탭의 コメント 필터 | [`CooSysOrder.returnContactStatus`](../../data-catalog/03-order.md#coosysorder), [`CooSysOrder.nominateType`](../../data-catalog/03-order.md#coosysorder), `useOrderOverlayStore.overlays[odrno].cdnCommentMeta` | 필터: 지명 NG 반환 오더를 연락 상태(未連絡·連絡済·不要)로, 要対応 오더를 코멘트 유무·본인 작성 여부로 좁힌다. 未連絡 상태로 일정 시간 이상 지나면 「（滞留）」 배지를 붙인다. |
| CDN 코멘트 모달 「CDN コメント（履歴と編集）」 | `useOrderOverlayStore.overlays[odrno].cdnComment`, `useOrderOverlayStore.overlays[odrno].logs`, [`useOrderOverlayStore.setCdnComment`](../../data-catalog/10-stores.md#orderoverlaystate), [`useOrderOverlayStore.appendLogs`](../../data-catalog/10-stores.md#orderoverlaystate) | 입력: CDN 간 공유 코멘트를 편집·삭제하고, 오더 로그에 「コメント更新」으로 남긴다. 아래에 로그에서 뽑은 코멘트 이력(`commentHistory`)을 새 순서로 표시한다. |
| 「下書き」 탭 | [`useOrderDraftStore.drafts`](../../data-catalog/10-stores.md#orderdraftstate), [`useOrderDraftStore.discardDraft`](../../data-catalog/10-stores.md#orderdraftstate), [`OrderDraft`](../../data-catalog/03-order.md#orderdraft) | 표시: 저장된 오더 접수 초안을 `DraftList`로 나열한다. 재개하면 `/admin/orders/new?draft=<id>`로 이동하고, 파기하면 store에서 지운다. |
| 「イレギュラー」 탭 (`Irregulars.tsx`의 `IrregularCasesView`) — 상태 집계·분류 칩·안건 표 | [`useIrregularStore.cases`](../../data-catalog/10-stores.md#irregularstate), [`IrregularCase.id`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.category`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.clientName`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.odrno`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.draftId`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.note`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.reportedAt`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.assignee`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.status`](../../data-catalog/03-order.md#irregularcase) | 집계: 접수 중 기록된 イレギュラー 안건을 상태(未対応·対応中·解決済, 라벨은 [`IRREGULAR_STATUS_LABEL`](../../data-catalog/11-datasets.md))별 건수와 분류별 건수로 보여 주고, 상태 탭·분류 칩으로 좁힌 안건을 표로 표시한다. 오래 방치된 안건(`isStaleCase`)은 빨간 선으로 강조한다. 대상이 초안이면 「続きを再開」로 접수 화면으로 이동한다. |
| 「イレギュラー」 탭 — 안건 상세 패널 | [`IrregularCase.comments`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.resolution`](../../data-catalog/03-order.md#irregularcase), [`IrregularCase.reportedBy`](../../data-catalog/03-order.md#irregularcase), [`useIrregularStore.setAssignee`](../../data-catalog/10-stores.md#irregularstate), [`useIrregularStore.addComment`](../../data-catalog/10-stores.md#irregularstate), [`useIrregularStore.resolve`](../../data-catalog/10-stores.md#irregularstate), [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate) | 변경: 담당자를 정하면(「自分が担当」 포함) 対応中으로 진행하고, 대응 메모를 쌓으며, 해결 기록(필수)을 입력해 解決済로 바꾼다. 해결 기록은 사례로 표에도 표시된다. |

## 검색·필터 조건

- 탭 `?tab=`: required(要対応, 기본)·urgent·3days_ago·nominate_ng·system_processing·held·sick·confirmed·resultReview·all·mine, 그리고 drafts(下書き)·irregular(イレギュラー)
- 「オーダー番号で検索」 `?odrno=` → [`CooSysOrder.odrno`](../../data-catalog/03-order.md#coosysorder) (입력 시 탭·지사·기간 조건 무시)
- 「顧客名」 `?client=` → [`CooSysOrder.clientName`](../../data-catalog/03-order.md#coosysorder)·고객 이름(`matchesClientNameQuery`)
- 「お客様電話番号」 `?phone=` → [`CooSysClient.phone`](../../data-catalog/03-order.md#coosysclient)
- 「ナニー名」 `?staff=` → [`CooSysOrder.assignedNannyName`](../../data-catalog/03-order.md#coosysorder) 부분 일치
- 「法人契約」 `?corp=` → 고객의 [`CooSysClient.corpName`](../../data-catalog/03-order.md#coosysclient)
- 「受付者」 `?receivedBy=` → [`CooSysOrder.receivedBy`](../../data-catalog/03-order.md#coosysorder)
- 「顧客担当」 `?coordinator=` → 고객 담당 코디네이터(`coordinatorNameOfMbrno`)
- 「支社」 `?branch=` (기본 広尾, all=指定なし) → `filterByBranch`
- 「区分・料金プラン」 `?svc=` → `matchesServiceCategoryFilter`
- 「受付方法」 `?method=` → [`CooSysOrder.receivedMethod`](../../data-catalog/03-order.md#coosysorder)
- 「オーダー日 (From / To)」 `?from=`·`?to=` (기본 오늘~3개월 후, any=지정 없음) → [`CooSysOrder.orderDate`](../../data-catalog/03-order.md#coosysorder)
- 「請求月」 `?invoiceMonth=` (今月/先月 버튼) → `filterByInvoiceMonth` (지정 시 오더일 조건 대신 적용)
- 「開始時刻 (From / To)」 `?timeFrom=`·`?timeTo=` → [`CooSysOrder.startTime`](../../data-catalog/03-order.md#coosysorder)
- 「ステータス」 `?status=` (쉼표 구분 다중 선택) → [`CooSysOrder.status`](../../data-catalog/03-order.md#coosysorder)
- 「キャンセルを除く」 `?excludeCancel=` (기본 ON) → 취소 계열 상태 제외
- 「レギュラー除く」 `?excludeRegular=` → [`CooSysOrder.isRegular`](../../data-catalog/03-order.md#coosysorder) 제외
- 「運用オーダーを表示」 `?showOperational=` → 야간 대기·임시·연수용 운용 오더 포함(`isOperationalOrder`)
- 「Wポピンズのみ」 `?double=` → 나니 2명 체제 오더(`isDoublePoppins`)
- 「イレギュラー種別のみ（病児等）」 `?irregular=` → 통상 이외 종별(`isIrregular`)
- 「イレギュラー対応中のみ」 `?irregularCase=` → [`useIrregularStore.cases`](../../data-catalog/10-stores.md#irregularstate)에 안건이 있는 오더
- `?mbrno=`·`?regularOnly=` (다른 화면에서 진입) → 특정 회원·정기 오더만
- 「コメントで絞り込み」 `?cmt=` (要対応 탭) → CDN 코멘트 유무·본인 작성
- 「お戻し連絡ステータスで絞り込み」 (指名NG戻し未済 탭, URL 미반영) → [`CooSysOrder.returnContactStatus`](../../data-catalog/03-order.md#coosysorder)
- 「曜日」 체크박스는 비활성(미구현)
- 정렬: 번호·受注·実施日·時間·顧客名·最寄駅·状況·アサイン·緊急度·種別

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ オーダー新規入力 | `/admin/orders/new`(오더 접수 화면)로 이동 |
| CSV ダウンロード | 목업 스텁(`useMockStubAction`), 데이터 변경 없음 |
| 행 클릭 / オーダー番号 | `/admin/orders/:odrno`(오더 상세)로 이동 |
| 실시일 버튼 | `/admin/clients/:mbrno/calendar?date=`(회원 캘린더)로 이동 |
| 🤝 (候補探索) | 매칭이 필요한 오더(`needsMatching`)에서 오더 상세의 수배 탭 후보 탐색(`?tab=arrange&open=candidates`)으로 이동 |
| 담당 체크박스 (担当オーダーに設定 / 解除) | [`useOrderOverlayStore.setHeld`](../../data-catalog/10-stores.md#orderoverlaystate)로 담당 여부를 바꾸고 [`useOrderOverlayStore.appendLogs`](../../data-catalog/10-stores.md#orderoverlaystate)에 「担当設定/担当解除」 로그를 추가. 다른 사람이 담당 중이면 확인 모달(`HeldReleaseConfirmModal`)을 거친다 |
| 担当オーダーに設定 (일괄) | 선택한 오더 중 미담당·본인 담당 건에 [`useOrderOverlayStore.setHeld`](../../data-catalog/10-stores.md#orderoverlaystate) + `appendLogs`, 타인 담당 건은 건너뜀 |
| CSV エクスポート (일괄) | 선택한 오더를 `exportToCsv`로 CSV 출력(데이터 변경 없음) |
| 顧客へ一括メール | 토스트만 표시하는 데모(실제 송신 없음) |
| 保存 / コメントを削除 (CDN コメント) | [`useOrderOverlayStore.setCdnComment`](../../data-catalog/10-stores.md#orderoverlaystate)로 코멘트와 작성자·시각을 저장하고 `appendLogs`에 「コメント更新」 기록. 삭제는 빈 문자열 저장 |
| この条件を既定にする | [`useOrderListDefaultsStore.save`](../../data-catalog/10-stores.md#orderlistdefaultsstate)로 현재 URL 조건을 단말 기본값으로 저장 |
| ☆ / ★ (区分 お気に入り) | [`useFavoriteServiceStore.toggle`](../../data-catalog/10-stores.md#favoriteservicestate)로 서비스 구분 즐겨찾기 추가·해제 |
| 下書き 再開 / 破棄 | `/admin/orders/new?draft=<id>`로 이동 / [`useOrderDraftStore.discardDraft`](../../data-catalog/10-stores.md#orderdraftstate)로 초안 삭제 |
| 自分が担当 / 担当者 입력 (イレギュラー) | [`useIrregularStore.setAssignee`](../../data-catalog/10-stores.md#irregularstate)로 담당자 설정, 상태가 対応中으로 진행 |
| 記録 (イレギュラー 対応メモ) | [`useIrregularStore.addComment`](../../data-catalog/10-stores.md#irregularstate)로 대응 메모 추가 |
| 解決済みにする (イレギュラー) | [`useIrregularStore.resolve`](../../data-catalog/10-stores.md#irregularstate)로 해결 기록을 남기고 解決済로 변경 |

## 목업 특이사항

- 오더 원본은 `useOrders`가 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) 목업 상수를 300ms 지연 후 반환하고, 회원 앱에서 만든 오더([`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate))를 합친 뒤 [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 화면 내 변경분을 덮어쓴다. 실제 구현에서는 오더 목록 API의 서버 측 검색·페이징으로 바꿔야 한다.
- 긴급도(`urgencyScore`)는 화면에서 `currentUrgencyScore`로 현재 시각 기준 재계산한다(要対応 탭 기본 정렬: 受付日 오름차순 / 緊急度 내림차순, 受付3日+1·5日+2·当日前日+5 등).
- 탭 분류·건수, 청구월 판정(`filterByInvoiceMonth`, 계산 마스터 [`CalcMasters`](../../data-catalog/06-master.md#calcmasters) 사용)이 모두 프런트에서 계산된다. 서버 측 조건으로 옮길 필요가 있다.
- 기준일 `MOCK_TODAY`와 `mockNow`는 목업 고정 시계이며, 기본 지사 「広尾」도 하드코딩이다.
- 검색 조건 기본값·즐겨찾기 구분·イレギュラー 안건·초안은 브라우저 저장소(store persist)에 보관된다(단말 단위). 「曜日」 필터는 비활성, 「CSV ダウンロード」「顧客へ一括メール」은 미구현 스텁이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 13개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/Irregulars, 화면 본체 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useMasterVersions |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | useMasterVersions |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | useMasterVersions |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions |
| [`useFavoriteServiceStore`](../../data-catalog/10-stores.md#favoriteservicestate) | `favorites` | `toggle` | 화면 본체 |
| [`useIrregularStore`](../../data-catalog/10-stores.md#irregularstate) | `cases` | `addComment`, `resolve`, `setAssignee` | admin/Irregulars, 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useMasterVersions, 화면 본체 |
| [`useOrderDraftStore`](../../data-catalog/10-stores.md#orderdraftstate) | `drafts` | `discardDraft` | 화면 본체 |
| [`useOrderListDefaultsStore`](../../data-catalog/10-stores.md#orderlistdefaultsstate) | `conditions`, `notice` | `save` | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | `appendLogs`, `setCdnComment`, `setHeld` | useMasterVersions, 화면 본체 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useOrders` | `hooks/data/useOrders.ts` | 화면 본체 |

### 엔티티·타입 7개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`CooSysClient`](../../data-catalog/03-order.md#coosysclient) · [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder) · [`HoverCardPosition`](../../data-catalog/09-system.md#hovercardposition) · [`IrregularCase`](../../data-catalog/03-order.md#irregularcase) · [`OrderDraft`](../../data-catalog/03-order.md#orderdraft) · [`SuggestItem`](../../data-catalog/03-order.md#suggestitem)

### 목업 레코드 데이터 13개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `ORDER_TYPE_MASTER_ROWS` | 730 | [`OrderTypeMasterRow`](../../data-catalog/06-master.md#ordertypemasterrow) | lib | `lib/master/order-type-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 5개

[`IrregularCategory`](../../code-catalog/03-order.md#irregularcategory) · [`IrregularStatus`](../../code-catalog/03-order.md#irregularstatus) · [`OrderDraftOrigin`](../../code-catalog/03-order.md#orderdraftorigin) · [`OrderTab`](../../code-catalog/03-order.md#ordertab) · [`ReturnContactStatus`](../../code-catalog/03-order.md#returncontactstatus)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 30개, 라벨·표시용 상수 23개</summary>

**마스터·설정 상수**: `APPROACH_NOTE_FIELDS`¹, `CANCEL_REASONS`¹, `CDN_TEAM`¹, `CHANGE_CAUSES`¹, `CHANGE_NOTIFY`¹, `COMMENT_FILTERS`, `COOSYS_BRANCHES`, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `CORP_CONTRACTS`¹, `DRAFT_FIELDS`¹, `EMPTY_ORDER_NOTES_RECORD`¹, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `LEGACY_CATEGORY_TO_ODRCL`¹, `MASTER_VERSION_FIELDS`¹, `MATCHING_TERMINAL_STATUSES`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `ORDER_LIST_CONDITION_KEYS`¹, `PRODUCT_ROWS`¹, `RECEIVED_METHODS`, `REQUIRED_TAB_STATUSES`¹, `STAFFING_SETTLED_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹, `WEEKDAYS`¹

**라벨·표시용**: `CANCEL_CHARGE_CATEGORY_LABEL`¹, `CANCEL_NOTIFY_LABEL`¹, `CATEGORY_LABEL`¹, `CHANGE_CAUSE_DESCRIPTION`¹, `CHANGE_NOTIFY_LABEL`¹, `CHANGE_NOTIFY_SHORT_LABEL`¹, `CHILD_CARED_LABEL`¹, `COMMENT_FILTER_LABEL`, `COMPATIBILITY_LABEL`¹, `HOPEPOPEXPT_OPTIONS`¹, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `IRREGULAR_CATEGORY_LABEL`, `IRREGULAR_STATUS_LABEL`, `IRREGULAR_TONE`, `MASTER_VERSION_KIND_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL`, `RETURN_CONTACT_STATUS_LABEL`, `SERVICE_CATEGORY_LABEL`¹, `SUBSIDY_PROGRAM_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>34개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/calc-masters.ts` | `CalcMasters` | useMasterVersions, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-order-history.ts` | `weekdayOf` | 화면 본체 |
| `lib/csv-export.ts` | `exportToCsv` | 화면 본체 |
| `lib/dashboard.ts` | `collectActivity`, `operatedOdrnosOf` | 화면 본체 |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/hover-card-position.ts` | `HoverCardPosition`, `hoverCardPosition` | useRowHoverPreview |
| `lib/irregular-case.ts` | `IRREGULAR_CATEGORY_LABEL`, `IRREGULAR_STATUS_LABEL`, `IrregularCase`, `IrregularCategory`, `IrregularStatus`, `canResolve` 외 4 | admin/Irregulars, 화면 본체 |
| `lib/irregular-tone.ts` | `IRREGULAR_TONE` | 화면 본체 |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/master/order-type-master.ts` | `orderTypeLabel`, `orderTypeOf` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | admin/DraftList, useMasterVersions, admin/Irregulars 외 1 |
| `lib/mock-data-coosys.ts` | `COOSYS_BRANCHES`, `CooSysClient`, `CooSysOrder`, `MOCK_TODAY`, `ORDER_STATUS_LABEL`, `ORDER_TAB_LABEL` 외 7 | 화면 본체 |
| `lib/order-approach.ts` | `formatLogTimestamp` | 화면 본체 |
| `lib/order-cancel.ts` | `isMemberAppCancel` | 화면 본체 |
| `lib/order-change-cause.ts` | `isMemberAppChange` | 화면 본체 |
| `lib/order-child-rows.ts` | `splitOutsideParens` | admin/OrderChildrenLines |
| `lib/order-comment-history.ts` | `COMMENT_FILTERS`, `COMMENT_FILTER_LABEL`, `commentHistory`, `formatCommentMeta`, `matchesCommentFilter`, `toCommentFilter` | 화면 본체 |
| `lib/order-draft.ts` | `OrderDraft`, `OrderDraftOrigin`, `draftSummary`, `isStaleDraft` | admin/DraftList |
| `lib/order-hover-summary.ts` | `buildOrderHoverSummary` | 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/order-list-cells.ts` | `formatNearestStation` | 화면 본체 |
| `lib/order-list-default-conditions.ts` | `conditionsOf`, `defaultConditionsAction`, `withConditions` | 화면 본체 |
| `lib/order-list-filter.ts` | `distinctSorted`, `filterByBranch`, `filterByDateRange`, `filterByInvoiceMonth`, `filterByStartTimeRange`, `invoiceMonthScopeNote` 외 14 | 화면 본체 |
| `lib/order-next-action.ts` | `needsMatching` | 화면 본체 |
| `lib/order-overlay.ts` | `applyOverlay` | 화면 본체 |
| `lib/order-price-book.ts` | `isCorporateOrder`, `priceBookOfOrder` | 화면 본체 |
| `lib/order-return-contact.ts` | `RETURN_CONTACT_STALE_HOURS`, `RETURN_CONTACT_STATUS_LABEL`, `ReturnContactStatus`, `isReturnContactStale`, `resolveReturnContactStatus`, `returnContactApplicable` | 화면 본체 |
| `lib/order-staffing.ts` | `orderStaffingOf`, `staffingProgressLabel` | 화면 본체 |
| `lib/order-status.ts` | `classifyOrderStatusGroup` | 화면 본체 |
| `lib/required-field.ts` | `ATTENTION_STALE` | 화면 본체 |
| `lib/service-category-filter.ts` | `SERVICE_CATEGORY_FILTER_ANY`, `matchesServiceCategoryFilter`, `normalizeServiceCategoryFilter`, `orderPlanLabel`, `serviceCategoryFilterOptions` | 화면 본체 |
| `lib/suggest-filter.ts` | `SuggestItem`, `filterSuggestions` | common/SuggestInput |

</details>

### 포함 파일

<details><summary>28개</summary>

- `pages/admin/Orders.tsx`
- `components/common/PortalIcon.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/OrderNoLink.tsx`
- `hooks/useSortableTable.ts`
- `components/common/Pagination.tsx`
- `hooks/usePagination.ts`
- `components/common/BulkActionBar.tsx`
- `components/common/Toast.tsx`
- `components/common/Modal.tsx`
- `components/common/SuggestInput.tsx`
- `components/admin/HeldReleaseConfirmModal.tsx`
- `hooks/useRowSelection.ts`
- `hooks/useUrlSearchState.ts`
- `hooks/useMasterVersions.ts`
- `pages/admin/Irregulars.tsx`
- `components/admin/DraftList.tsx`
- `hooks/table-density.ts`
- `hooks/useRowHoverPreview.ts`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `components/admin/OrderChildrenLines.tsx`
- `components/common/openable-row.ts`
- `components/common/Icons.tsx`
- `components/common/DialogSurface.tsx`
- `components/common/suggest-input-styles.ts`
- `hooks/url-search-state.ts`
- `components/common/data-table-styles.ts`

</details>
