# 写真・お手紙 — AdminMedia

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/media` |
| 화면 파일 | `pages/admin/Media.tsx` (`AdminMedia`) |
| URL 쿼리 키 | `kind`, `member`, `nanny`, `odrno`, `open`, `visibility` |
| 포함 파일 | 화면·컴포넌트 13개, 1,107줄 |

## 화면 개요

케어 리포트 사진·직접 사진·나니가 받은 편지·회원 자료 등 앱에 등록된 사진·편지를 일괄 조회하고, 회원 공개를 내리거나 사유를 남겨 삭제하는 관리 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 건수 「該当 N / 全 N 件」 | [`useMediaStore.records`](../../data-catalog/10-stores.md#mediastate) ([`MediaRecord`](../../data-catalog/07-communication.md#mediarecord)), `filterMedia(records, {})` | 집계: 삭제되지 않은 전체 건수와 필터 결과 건수를 표시한다. |
| 필터 「種類」「公開状態」「会員番号」「ナニー」「オーダー番号」 | [`MediaRecord.kind`](../../data-catalog/07-communication.md#mediarecord) ([`MEDIA_KIND_LABEL`](../../data-catalog/11-datasets.md)), `visibility.member`, `memberNo`, `nannyUid`, `odrno`; 나니 선택지는 `useCoosysNannies()` | 필터: `filterMedia`로 종류·공개 상태·회원번호·나니·오더번호를 조건으로 좁힌다. |
| 미디어 목록 표 「種類」「会員」「ナニー」「オーダー」「登録」「公開状態」「保管期限」 | [`MediaRecord.kind`](../../data-catalog/07-communication.md#mediarecord), `memberNo`(+`useCoosysClientsMerged` 이름), `nannyUid`(+나니 이름·staffCode), `odrno`, `createdAt`, `memberVisibilityLabelOf`, `retentionLabelOf`(`retentionUntil`) | 표시: 썸네일과 함께 등록일 내림차순으로 페이지 단위 표시한다. 행 클릭 시 상세(쿼리 `open`). |
| 썸네일 (`MediaThumb`) | `mediaBlobSourceOf(record)` → reader(care-report / direct / letter / resource / static), `blobRef` | 표시: 출처별 리더(`readReportPhoto`, `readDirectPhoto`, `readReceivedLetterPhoto`, `listMemberResourceFiles`)로 이미지 Blob을 읽어 표시한다. 실패 시 「写真を表示できません」. |
| 상세 패널 | [`MediaRecord.kind`](../../data-catalog/07-communication.md#mediarecord), `title`, `memberNo`, `nannyUid`, `odrno`, `createdAt`, `createdBy` ([`MediaCreatedBy`](../../code-catalog/07-communication.md#mediacreatedby)), `visibility`, `publishedAt`, `publishedBy`, `retentionUntil` | 변경: 큰 이미지와 등록자·공개 정보·보관 기한을 표시하고, 회원 공개 내리기·삭제를 받는다. |

## 검색·필터 조건

- 「種類」 — [`MediaRecord.kind`](../../data-catalog/07-communication.md#mediarecord) ([`MediaKind`](../../code-catalog/07-communication.md#mediakind)) (쿼리 `kind`)
- 「公開状態」 — `visibility.member` member(会員に公開) / hidden(非公開) (쿼리 `visibility`)
- 「会員番号」 — [`MediaRecord.memberNo`](../../data-catalog/07-communication.md#mediarecord) (쿼리 `member`)
- 「ナニー」 — [`MediaRecord.nannyUid`](../../data-catalog/07-communication.md#mediarecord) (쿼리 `nanny`)
- 「オーダー番号」 — [`MediaRecord.odrno`](../../data-catalog/07-communication.md#mediarecord) (쿼리 `odrno`)
- 선택 중 항목 — 쿼리 `open`; 정렬은 `createdAt` 내림차순 고정

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 取り下げ | `useMediaStore.setMemberVisibility(id, false, by, at)` — 회원 공개를 해제(회원 공개 중일 때만 표시) |
| 削除 → 削除する | 삭제 사유 필수 입력 후 `useMediaStore.markDeleted(id, reason, by, at)` — `deletedAt`·`deleteReason`·`deletedBy`를 기록하는 논리 삭제, 목록에서 제외 |
| 회원번호·오더번호 링크 | 이동: 회원 상세 / 오더 상세 (`MemberNoLink`, `OrderNoLink`) |

## 목업 특이사항

- 미디어 메타데이터는 [`useMediaStore`](../../data-catalog/10-stores.md#mediastate)(sessionStorage)에, 이미지 본문은 출처별 브라우저 저장소(IndexedDB 등, 추정)에 있다. 실제 구현 시 미디어 메타 테이블 + 오브젝트 스토리지(S3 등)로 바뀌어야 한다.
- 삭제는 물리 삭제가 아닌 논리 삭제(사유·실행자·시각 기록)이며, 실행자 `by`는 [`useAuthStore.user.displayName`](../../data-catalog/10-stores.md#authstate)(없으면 'CDN'), 시각은 `mockNow()`.
- 보관 기한(`retentionUntil`)은 표시만 하며 이 화면에서 기한 경과 자동 삭제는 하지 않는다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 3개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |
| [`useMediaStore`](../../data-catalog/10-stores.md#mediastate) | `records` | `markDeleted`, `setMemberVisibility` | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate), [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | 화면 본체 |
| `useCoosysNannies` | `hooks/data/useCoosysNannies.ts` | 화면 본체 |

### 엔티티·타입 1개

[`MediaRecord`](../../data-catalog/07-communication.md#mediarecord)

### 코드값 2개

[`MediaCreatedBy`](../../code-catalog/07-communication.md#mediacreatedby) · [`MediaKind`](../../code-catalog/07-communication.md#mediakind)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 4개, 라벨·표시용 상수 2개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`¹, `RESOURCE_KINDS`¹

**라벨·표시용**: `MEDIA_KIND_LABEL`, `RESOURCE_KIND_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>10개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/care-report-media.ts` | `readReportPhoto` | 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/direct-photo-media.ts` | `readDirectPhoto` | 화면 본체 |
| `lib/media-registry.ts` | `MEDIA_KIND_LABEL`, `MediaBlobSource`, `MediaCreatedBy`, `MediaKind`, `MediaRecord`, `filterMedia` 외 3 | 화면 본체 |
| `lib/member-album.ts` | `albumGroupDateLabel` | 화면 본체 |
| `lib/member-resource-files.ts` | `listMemberResourceFiles` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/nanny-received-letter-media.ts` | `readReceivedLetterPhoto` | 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |

</details>

### 포함 파일

<details><summary>13개</summary>

- `pages/admin/Media.tsx`
- `components/common/DataTable.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/OrderNoLink.tsx`
- `components/common/Modal.tsx`
- `components/common/Pagination.tsx`
- `components/common/Toast.tsx`
- `hooks/usePagination.ts`
- `hooks/useUrlSearchState.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `components/common/DialogSurface.tsx`
- `hooks/url-search-state.ts`

</details>
