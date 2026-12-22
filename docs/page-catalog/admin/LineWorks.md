# LINE WORKS 連携 — AdminLineWorks

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/line-works` |
| 화면 파일 | `pages/admin/LineWorks.tsx` (`AdminLineWorks`) |
| 포함 파일 | 화면·컴포넌트 6개, 399줄 |

## 화면 개요

LINE WORKS 토크(고객과 컨시어지의 대화) 목록을 보고 회원 연결 여부·최신 메시지·신규 오더 의사를 확인한 뒤 토크 상세로 이동하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 동기화 바 「LINE WORKS 更新状況」 (`LineWorksSyncBar`) | [`useLineWorksSyncStore.checkedAt`](../../data-catalog/10-stores.md#syncstate), `busy`, `error`, `message`, `refresh` | 변경: 마지막 확인 시각과 확인 상태를 표시하고 「トーク一覧を確認」으로 토크 목록을 다시 읽는다. |
| 집계 타일 「トーク」「会員と紐付け済み」「未紐付け」 | [`useLineWorksSyncStore.talks`](../../data-catalog/10-stores.md#syncstate) ([`LwTalk`](../../data-catalog/07-communication.md#lwtalk)), [`useLineWorksStore.links`](../../data-catalog/10-stores.md#lineworksstate), `effectiveMbrno` | 집계: 전체 토크 수와 회원번호가 연결된/안 된 토크 수를 센다. |
| 검색 조건 「検索条件」 | [`LwTalk.displayName`](../../data-catalog/07-communication.md#lwtalk), [`LwTalk.lwUserId`](../../data-catalog/07-communication.md#lwtalk), 유효 회원번호(`effectiveMbrno`), [`LwLinkFilter`](../../code-catalog/07-communication.md#lwlinkfilter) | 필터: `searchTalks`로 상대 이름·LINE WORKS ID·회원번호 부분 일치와 연결 상태로 목록을 좁힌다. |
| 토크 목록 표 「相手」「紐付け」「最終メッセージ」「最終日時」 | [`LwTalk.displayName`](../../data-catalog/07-communication.md#lwtalk), `lwUserId`, `messages` ([`LwMessage.text`](../../data-catalog/07-communication.md#lwmessage), `at`), `latestMessageOf`, `detectOrderIntent(recentMessages(...))` | 표시: 상대·연결 회원번호(또는 「未紐付け」)·최신 메시지·일시를 표시하고, 최근 메시지에서 의뢰+일시 표현을 감지하면 「新規オーダー」 배지를 붙인다. 행 클릭 시 토크 상세로 이동. |

## 검색·필터 조건

- 「相手・会員番号検索」 — [`LwTalk.displayName`](../../data-catalog/07-communication.md#lwtalk) / `lwUserId` / 유효 회원번호 부분 일치 (URL 쿼리 없음, 로컬 상태)
- 「紐付け状態」 — [`LwLinkFilter`](../../code-catalog/07-communication.md#lwlinkfilter) all / linked(紐付け済み) / unlinked(未紐付け)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| トーク一覧を確認 | [`useLineWorksSyncStore.refresh`](../../data-catalog/10-stores.md#syncstate) — 토크 목록(`talks`)을 다시 읽고 `checkedAt['all']`을 갱신 |
| 토크 행 클릭 | 이동: `/admin/line-works/:talkId` |

## 목업 특이사항

- 화면에 「外部API未接続」으로 표시되듯 LINE WORKS API와 연결되어 있지 않다. `refresh`는 샘플 데이터 [`LW_TALKS`](../../data-catalog/11-datasets.md)를 다시 복사할 뿐이며(`sampleReader`), 실제 구현 시 LINE WORKS 메시지 수집 API·저장 테이블이 필요하다.
- 회원 연결은 [`LwTalk.initialMbrno`](../../data-catalog/07-communication.md#lwtalk)(초기값) 위에 [`useLineWorksStore.links`](../../data-catalog/10-stores.md#lineworksstate)(persist `admin-line-works`)의 덮어쓰기를 얹어 판정한다(`effectiveMbrno`).
- 「新規オーダー」 배지는 `detectOrderIntent`의 정규식 판정(의뢰 표현+일시 표현이 있는 고객 메시지)이며 AI 호출은 아니다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 2개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useLineWorksStore`](../../data-catalog/10-stores.md#lineworksstate) | `links` | — | 화면 본체 |
| [`useLineWorksSyncStore`](../../data-catalog/10-stores.md#syncstate) | `busy`, `checkedAt`, `error`, `message`, `talks` | `refresh` | admin/LineWorksSyncBar, 화면 본체 |

### 코드값 1개

[`LwLinkFilter`](../../code-catalog/07-communication.md#lwlinkfilter)

### 업무 로직 모듈

<details><summary>3개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/line-works-analysis.ts` | `detectOrderIntent` | 화면 본체 |
| `lib/line-works.ts` | `LwLinkFilter`, `effectiveMbrno`, `latestMessageOf`, `recentMessages`, `searchTalks` | 화면 본체 |

</details>

### 포함 파일

<details><summary>6개</summary>

- `pages/admin/LineWorks.tsx`
- `components/admin/LineWorksSyncBar.tsx`
- `components/common/DataTable.tsx`
- `components/common/openable-row.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
