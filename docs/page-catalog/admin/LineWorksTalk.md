# LINE WORKS 連携 / トーク — AdminLineWorksTalk

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/line-works/:talkId` |
| 화면 파일 | `pages/admin/LineWorksTalk.tsx` (`AdminLineWorksTalk`) |
| URL 파라미터 | `talkId` |
| 포함 파일 | 화면·컴포넌트 5개, 816줄 |

## 화면 개요

LINE WORKS 토크 하나의 대화를 보고, 회원과 연결·해제하며, 대화에서 신규 오더 의사·금지사항·선호를 추출하고 대화 내용에 질문하는 화면. 추출한 오더 의사를 오더 신규 입력으로 넘긴다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 동기화 바 (`LineWorksSyncBar talkId`) | `useLineWorksSyncStore.checkedAt[talkId]`, `busy`, `error`, `message`, `refresh` | 변경: 이 토크의 마지막 확인 시각을 표시하고 「このトークを確認」으로 해당 토크만 다시 읽는다. |
| 헤더 (상대 이름·ID) | [`useLineWorksSyncStore.talks`](../../data-catalog/10-stores.md#syncstate)에서 `:talkId`로 찾은 [`LwTalk.displayName`](../../data-catalog/07-communication.md#lwtalk), `lwUserId` | 표시: 토크 상대를 표시한다. 토크가 없으면 「トークが見つかりません」과 목록 링크만 보인다. |
| 대화 영역 「トーク」 | [`LwTalk.messages`](../../data-catalog/07-communication.md#lwtalk) ([`LwMessage.id`](../../data-catalog/07-communication.md#lwmessage), `sender`, `text`, `at`), `recentMessages`, `LW_RECENT_LIMIT` | 표시: 기본은 최근 100건만 말풍선으로 표시(고객/「コンシェルジュ」 구분)하고, 그 이전 건수를 안내한다. 근거 메시지로 점프하면 전체 표시로 전환해 강조한다. |
| 회원 연결 「会員紐付け」 | [`useLineWorksStore.links`](../../data-catalog/10-stores.md#lineworksstate), `effectiveMbrno`, [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) ([`CooSysClient.mbrno`](../../data-catalog/03-order.md#coosysclient), `nameSei`, `nameMei`), [`buildContractServiceLines`](../../data-catalog/11-datasets.md) (serviceName, costSummary) | 변경: 연결된 회원의 회원번호·이름·계약 서비스와 요금 요약을 표시하고 고객 상세 링크·연결 해제를 제공한다. 미연결이면 회원 검색 모달로 연결한다. |
| 회원 검색 모달 (`ClientSearchModal`) | [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md)에 [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate)를 `applyClientOverlay`로 덮은 후보 목록 ([`ClientSearchTarget`](../../data-catalog/01-member.md#clientsearchtarget)) | 입력: 고객을 검색·선택해 이 토크에 연결한다. |
| 신규 오더 「新規オーダー」 (AI 判読) | `detectOrderIntent(visibleMessages)` → [`OrderIntent`](../../data-catalog/08-dashboard.md#orderintent) (date, startTime, endTime, childName, note, sourceMessageIds) | 이동: 「AIで判定する」로 최근 대화에서 희망일·시간·자녀를 읽어 표시하고, 회원이 연결되어 있으면 그 내용을 가지고 오더 신규 입력으로 넘어간다. |
| 추출 카드 「してはいけないこと」「好み・喜ばれること」 (AI 抽出) | `extractNgItems`, `extractPreferences` → [`ExtractedItem`](../../data-catalog/08-dashboard.md#extracteditem) (text, sourceMessageIds) | 표시: 최근 대화에서 금지사항·선호를 뽑아 나열하고, 클릭하면 근거 메시지로 이동한다. |
| 대화 질문 「この会話に質問する」 (AI 回答) | `answerFromHistory(talk.messages, q)`, `useLineWorksStore.qaHistory[talkId]` ([`QaEntry.q`](../../data-catalog/07-communication.md#qaentry), `answer`, `sourceMessageIds`, `at`) | 변경: 전체 기간 메시지에서 질문에 답할 고객 메시지를 찾아 답과 근거를 표시하고, 질문 이력(최근 5건 표시, 최대 10건 보관)에 남긴다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| このトークを確認 | `useLineWorksSyncStore.refresh(talkId)` — 해당 토크 스냅샷을 다시 읽고 `checkedAt[talkId]` 갱신 |
| 会員と紐付ける (모달에서 선택) | `useLineWorksStore.linkTalk(talkId, mbrno)` — `links`에 토크→회원번호 저장 |
| 紐付けを解除 | 확인 대화상자 후 `useLineWorksStore.unlinkTalk(talkId)` — `links[talkId]`를 null로 저장(초기 연결도 무효화) |
| AIで判定する | `detectOrderIntent` 결과를 화면 상태에만 보관(저장 없음) |
| この内容で新規オーダー入力へ | `saveLineworksOrderHandoff(sessionStorage, { talkId, mbrno, displayName, note, date, startTime, endTime })` 후 `/admin/orders/new?mbrno=...`로 이동. 회원 미연결 시 비활성 |
| 質問 | `useLineWorksStore.addQaEntry(talkId, { q, answer, sourceMessageIds, at })` — 질문·답 이력 추가 |
| 顧客詳細を開く | 이동: `clientDetailPath(mbrno)` |

## 목업 특이사항

- 「AI 判読」「AI 抽出」「AI 回答」 표시가 있지만 목업에서는 `line-works-analysis`·`line-works-qa`의 정규식/키워드 일치 로직이다. 실제 구현 시 LLM 등 분석 API로 대체될 자리(추정).
- 회원 정보는 [`COOSYS_CLIENTS`](../../data-catalog/11-datasets.md) 목업 상수에서 찾는다. 연결 정보·질문 이력은 persist `admin-line-works`, 토크 본문은 `line-works-view-snapshot`으로 브라우저에만 저장된다.
- 오더 입력으로의 인계는 sessionStorage 키(`LINEWORKS_ORDER_HANDOFF_KEY`)를 통한 화면 간 전달이다. 실제로는 오더 초안 API 또는 쿼리 파라미터로 바꿔야 한다(추정).
- 질문 이력의 시각 `at`은 `mockNow()` 기준 HH:mm만 저장한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 4개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | 화면 본체 |
| [`useLineWorksStore`](../../data-catalog/10-stores.md#lineworksstate) | `links`, `qaHistory` | `addQaEntry`, `linkTalk`, `unlinkTalk` | 화면 본체 |
| [`useLineWorksSyncStore`](../../data-catalog/10-stores.md#syncstate) | `busy`, `checkedAt`, `error`, `message`, `talks` | `refresh` | admin/LineWorksSyncBar, 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 엔티티·타입 5개

[`ClientSearchTarget`](../../data-catalog/01-member.md#clientsearchtarget) · [`ExtractedItem`](../../data-catalog/08-dashboard.md#extracteditem) · [`LwMessage`](../../data-catalog/07-communication.md#lwmessage) · [`OrderIntent`](../../data-catalog/08-dashboard.md#orderintent) · [`QaEntry`](../../data-catalog/07-communication.md#qaentry)

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `LW_TALKS` | 7 | [`LwTalk`](../../data-catalog/07-communication.md#lwtalk) | lib | `lib/mock-data-lineworks.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 9개, 라벨·표시용 상수 8개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`¹, `NANNY_BRANCHES`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `COMPATIBILITY_LABEL`¹, `NANNY_RANK_LABEL`¹, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SERVICE_CATEGORY_LABEL`¹, `SPONSOR_KIND_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>12개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/client-links.ts` | `clientDetailPath` | 화면 본체 |
| `lib/client-overlay.ts` | `applyClientOverlay` | 화면 본체 |
| `lib/client-search.ts` | `ClientSearchTarget`, `searchClients` | admin/ClientSearchModal |
| `lib/client-summary.ts` | `buildContractServiceLines` | 화면 본체 |
| `lib/line-works-analysis.ts` | `ExtractedItem`, `OrderIntent`, `detectOrderIntent`, `extractNgItems`, `extractPreferences` | 화면 본체 |
| `lib/line-works-qa.ts` | `answerFromHistory` | 화면 본체 |
| `lib/line-works.ts` | `LW_RECENT_LIMIT`, `effectiveMbrno`, `recentMessages` | 화면 본체 |
| `lib/lineworks-order-handoff.ts` | `saveLineworksOrderHandoff` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS` | 화면 본체 |
| `lib/mock-data-lineworks.ts` | `LwMessage` | 화면 본체 |

</details>

### 포함 파일

<details><summary>5개</summary>

- `pages/admin/LineWorksTalk.tsx`
- `components/admin/LineWorksSyncBar.tsx`
- `components/admin/ClientSearchModal.tsx`
- `components/common/Modal.tsx`
- `components/common/DialogSurface.tsx`

</details>
