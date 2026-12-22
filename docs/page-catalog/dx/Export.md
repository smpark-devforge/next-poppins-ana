# 外部発信管理 — DxExport

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/export` |
| 화면 파일 | `pages/dx/Export.tsx` (`DxExport`) |
| 포함 파일 | 화면·컴포넌트 6개, 730줄 |

## 화면 개요

승인된 체험담을 공식 사이트·Instagram·팸플릿·PR 채널로 발신하기 위해, 체험담 라이브러리와 발신 이력을 보고 채널별 AI 캡션 초안을 작성하는 화면. 실제 발신은 홍보 담당 승인 흐름에 맡기고 이 화면은 초안 저장만 한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「承認済み体験談」「公開済みコンテンツ」「累計リーチ」「今月の発信」 | `useApprovedTestimonials` (건수), `usePublishedContent` → [`PublishedContent.status`](../../data-catalog/03-order.md#publishedcontent), `reach` | 집계: 승인 체험담 건수, status=published 건수, reach 합계, 발신 콘텐츠 전체 건수를 계산한다. |
| 탭 「体験談ライブラリ」 | [`ApprovedTestimonial.nannyName`](../../data-catalog/03-order.md#approvedtestimonial), `clientName`, `rating`, `comment`, `approvedDate` | 표시: 체험담 카드(나니·고객·별점·코멘트·승인일)를 나열하고 「下書きを作成」으로 초안 모달을 연다. |
| 탭 「発信履歴」 표 「コンテンツ」「チャネル」「ステータス」「日付」「リーチ」 | [`PublishedContent.testimonialId`](../../data-catalog/03-order.md#publishedcontent), `channel` ([`PublishChannel`](../../code-catalog/03-order.md#publishchannel)), `status` (published/scheduled/draft), `publishedDate`, `reach`; `testimonialId`로 조인한 [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial); [`CHANNEL_LABEL`](../../data-catalog/11-datasets.md) | 표시: testimonialId로 체험담을 찾아 나니—고객·코멘트 앞 40자를 보여 주고, 채널·상태(公開済/予約済/下書き)·일자·리치를 표시한다. |
| 탭 「コンテンツ作成」 「発信コンテンツ作成」 | [`CHANNEL_LABEL`](../../data-catalog/11-datasets.md) (채널 버튼), [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) (선택 목록), 고정 미리보기 문구 | 입력: 채널·체험담·배포 예정일시를 고르는 폼 모양이지만 값이 상태에 연결되어 있지 않고, 미리보기 캡션도 고정 문장이다. |
| 탭 「コンテンツ作成」 「一括エクスポート」 | 없음 | 표시: 「CSV」「PDF（印刷用）」「SNS用画像セット」 버튼만 있고 동작은 없다. |
| 초안 작성 모달 「下書きを作成」 STEP 1 채널 선택 / STEP 2 내용 편집 | 선택한 [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) (comment, nannyName, clientName, parentAgeGroup, childAge, region), [`PublishChannel`](../../code-catalog/03-order.md#publishchannel), `generateDraftCaption(testimonial, channel)` | 입력: 채널을 고르면 `generateDraftCaption`이 코멘트 속 나니·고객 이름을 마스킹하고 보호자 연령대·자녀 연령·지역 프로필을 붙여 채널별 캡션을 만든다. 본문을 편집하고 승인 담당자 메모를 입력한다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ✏️ 下書きを作成 | 선택 체험담을 로컬 상태에 넣고 초안 모달을 연다 |
| 채널 선택 / 🔄 AIで再生成 | `generateDraftCaption(selectedTestimonial, channel)`으로 초안 본문을 (재)생성해 로컬 상태 `draftBody`에 넣는다 |
| 💾 下書きを保存 (모달) | 채널 선택·본문이 있을 때만 활성. 토스트만 띄우고 모달을 닫는다. 발신 이력에 추가하지 않는다 |
| 💾 下書きを保存 (コンテンツ作成 탭) | 토스트만 표시. 데이터 변경 없음 |
| 📋 コピー / 👀 プレビュー / CSV / PDF / SNS用画像セット | 핸들러 없음(목업 버튼) |

## 목업 특이사항

- 초안 저장은 안내 문구(발신 이력에 '下書き'로 추가)와 달리 아무것도 저장하지 않는다. 실제로는 [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent)(status=draft, 채널, 본문, 메모, 체험담 ID)를 생성하고 홍보 담당 승인 워크플로가 필요하다.
- 「AI生成」 캡션은 실제 AI가 아니라 `lib/testimonial-caption.ts`의 템플릿 문자열 조합(이름 마스킹 + 프로필 문구 + 채널별 머리말·해시태그)이다.
- 「今月の発信」은 기간으로 거르지 않고 [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) 전체 건수를 표시한다. 「累計リーチ」는 reach 단순 합계.
- 「コンテンツ作成」 탭의 폼은 상태에 연결되지 않은 정적 UI이며, 배포 예정일 기본값도 2025-04-10으로 하드코딩되어 있다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useApprovedTestimonials` | `hooks/data/useApprovedTestimonials.ts` | 화면 본체 |
| `usePublishedContent` | `hooks/data/usePublishedContent.ts` | 화면 본체 |

### 엔티티·타입 1개

[`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial)

### 목업 레코드 데이터 2개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |

### 코드값 1개

[`PublishChannel`](../../code-catalog/03-order.md#publishchannel)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 0개, 라벨·표시용 상수 1개</summary>

**라벨·표시용**: `CHANNEL_LABEL`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>4개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-data-admin.ts` | `CHANNEL_LABEL`, `PublishChannel` | 화면 본체 |
| `lib/testimonial-caption.ts` | `generateDraftCaption` | 화면 본체 |
| `types/admin.ts` | `ApprovedTestimonial` | 화면 본체 |

</details>

### 포함 파일

<details><summary>6개</summary>

- `pages/dx/Export.tsx`
- `components/common/StatusBadge.tsx`
- `components/common/Modal.tsx`
- `components/common/Toast.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/DialogSurface.tsx`

</details>
