# スタッフ向けお知らせ — AdminStaffNotices

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/staff-notices` |
| 화면 파일 | `pages/admin/StaffNotices.tsx` (`AdminStaffNotices`) |
| 포함 파일 | 화면·컴포넌트 11개, 961줄 |

## 화면 개요

스태프(전 스태프·코디네이터·나니) 대상 공지를 목록으로 보고, 상세를 확인하며, 첨부를 포함한 신규 공지를 작성(초안·즉시·예약)하는 화면. 나니 대상 공지는 업무관리팀에 게재 의뢰가 된다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 집계 타일 「公開中」「下書き」「平均既読率」「今月配信数」 | 목록 행([`useNoticeStore.notices`](../../data-catalog/10-stores.md#noticestate) 중 `staffAudience`가 있는 [`PostedNotice`](../../data-catalog/07-communication.md#postednotice) + 화면 상수 `NOTICES`) | 집계: 상태별 건수와 전체 건수를 센다. 「平均既読率」은 고정값 83%. |
| 대상 필터 버튼 「全て」「全スタッフ」「コーディネータ」「ナニー」 | 행의 `audience` ([`PostedNotice.staffAudience`](../../data-catalog/07-communication.md#postednotice)) | 필터: 발송 대상별로 목록을 좁힌다. |
| 공지 목록 표 「ID」「公開日」「タイトル」「対象」「区分」「状態」「既読率」 | [`PostedNotice.id`](../../data-catalog/07-communication.md#postednotice), `startDate`, `title`, `staffAudience`, `category`, 상태(`noticePhaseOf`로 산출), 상수 행의 `views`/`total` | 표시: 공지를 나열하고 게재 기간과 오늘 날짜로 상태(下書き/掲載依頼中/配信予約/公開中/アーカイブ)를 판정한다. 열람률은 상수 행에만 있다. 행 클릭 시 상세 패널. |
| 상세 사이드 패널 | `staffNoticeReadingOf(posted, id)` → period, postedBy, postedAt, body, attachments ([`NoticeAttachment`](../../data-catalog/07-communication.md#noticeattachment)), `useNoticeAttachmentObjectUrls` | 표시: 번호·대상·구분·상태·게재 기간·작성자·본문·첨부 링크를 표시한다. 상수 행은 본문이 없어 「本文は登録されていません」. |
| 신규 작성 모달 「スタッフ向けお知らせ — 新規作成」 | 입력: title, staffAudience, category(`StaffCategory`), body, important, 발송 타이밍(draft/now/scheduled), scheduledAt, endDate, 첨부 파일; 참고 표시 [`NANNY_NOTICE_TAB_DEFINITIONS`](../../data-catalog/11-datasets.md) | 입력: 공지 내용과 게재 종료일·발송 타이밍을 입력하고 PDF/이미지 첨부를 추가한다. 나니 앱 공지 탭 구분 정의를 안내로 보여 준다. |

## 검색·필터 조건

- 발송 대상 「全て」「全スタッフ」「コーディネータ」「ナニー」 — 행의 `audience` (로컬 상태, URL 쿼리 없음)

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ 新規作成 | 작성 모달을 연다 |
| 今すぐ配信 / 予約登録 / 下書き保存 | `staffNoticeInputError`로 검증 후, 첨부가 있으면 `storeNoticeAttachments`로 저장하고 `useNoticeStore.post({ audience: 'nanny', title, body, startDate, endDate, important, status, postedBy, postedAt, category, staffAudience, attachments })`. 상태는 `staffNoticeStatusOf`: 초안=draft, 코디네이터 대상=published, 그 외=requested(업무관리팀 게재 의뢰) |
| ファイルを選択 | `validateNoticeAttachment`로 형식·개수를 검사하고 폼의 첨부 목록에 추가 |
| 편집 버튼 (행) | 목업 스텁(`useMockStubAction`) — 동작 없음 |

## 목업 특이사항

- 기존 공지 4건(`NOTICES`)과 열람률(views/total), 「平均既読率」 83%는 화면 하드코딩이다. 실제 구현 시 공지 테이블과 스태프별 열람 기록이 필요하다.
- 작성한 공지는 [`useNoticeStore`](../../data-catalog/10-stores.md#noticestate)(persist `notice-posting`)에 저장되고 첨부는 브라우저 IndexedDB에 저장된다(`notice-attachments`). 실제로는 파일 스토리지(S3 등)로 바뀌어야 한다.
- 저장 시 `audience`는 항상 'nanny', 작성자 `postedBy`는 고정 문자열 'コーディネーター'이며 로그인 사용자를 쓰지 않는다.
- 상태는 저장값이 아니라 `noticePhaseOf(notice, today)`로 게재 시작/종료일과 `mockNow()` 기준 오늘을 비교해 계산한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 2개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useNoticeStore`](../../data-catalog/10-stores.md#noticestate) | `notices` | `post` | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 엔티티·타입 2개

[`NoticeAttachment`](../../data-catalog/07-communication.md#noticeattachment) · [`PostedNotice`](../../data-catalog/07-communication.md#postednotice)

### 목업 레코드 데이터 1개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `CLOSING_STEPS` | 5 | [`ClosingStep`](../../data-catalog/05-billing.md#closingstep) | lib | `lib/closing-progress.ts` |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 4개</summary>

**마스터·설정 상수**: `NANNY_NOTICE_TAB_DEFINITIONS`

**라벨·표시용**: `NOTICE_AUDIENCE_LABEL`¹, `NOTICE_PHASE_LABEL`¹, `STATUS_LABEL`, `STATUS_TONE`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>7개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/closing-progress.ts` | `formatClosingDateTime` | 화면 본체 |
| `lib/date-range-picker.ts` | `todayIsoOf` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | 화면 본체 |
| `lib/notice-attachments.ts` | `NOTICE_ATTACHMENT_ACCEPT`, `NoticeAttachment`, `readNoticeAttachmentBlobs`, `storeNoticeAttachments`, `validateNoticeAttachment` | useNoticeAttachmentObjectUrls, 화면 본체 |
| `lib/notice-posting.ts` | `COMPANY_NEWS_CATEGORY`, `NANNY_NOTICE_TAB_DEFINITIONS`, `PostedNotice`, `StaffCategory`, `noticePhaseOf`, `staffNoticeInputError` 외 2 | 화면 본체 |

</details>

### 포함 파일

<details><summary>11개</summary>

- `pages/admin/StaffNotices.tsx`
- `components/common/Modal.tsx`
- `components/common/SidePanel.tsx`
- `components/common/openable-row.ts`
- `components/common/Toast.tsx`
- `hooks/useMockStubAction.tsx`
- `hooks/useNoticeAttachmentObjectUrls.ts`
- `components/common/DataTable.tsx`
- `components/common/DialogSurface.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
