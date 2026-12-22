# ホーム — DxHome

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx` |
| 화면 파일 | `pages/dx/Home.tsx` (`DxHome`) |
| 포함 파일 | 화면·컴포넌트 3개, 732줄 |

## 화면 개요

DX 앱(운영관리·경영 포털)의 입구 화면. 연수·고객의 소리·체험담·정보발신 데이터에서 간단한 KPI를 계산해 보여 주고, 각 기능 화면으로 이동하는 카드와 중요사항·AI 인사이트를 나열한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 경영 대시보드 배너 「経営ダッシュボード」 | 없음 (고정 문구) | 이동: 클릭하면 `/dx/executive`로 이동한다. |
| KPI 행 「研修平均修了率」「お客様の声」「承認済 体験談」「採用ファネル」「離職リスク高」 | `useTrainingCourses` → [`TrainingCourse.completedCount`](../../data-catalog/03-order.md#trainingcourse), `totalTarget`; `useEnrichedVoices` → [`EnrichedVoice.sentiment`](../../data-catalog/03-order.md#enrichedvoice); `useApprovedTestimonials` (건수); `usePublishedContent` → [`PublishedContent.status`](../../data-catalog/03-order.md#publishedcontent) | 집계: 코스별 수료율(completedCount/totalTarget) 평균, 고객의 소리 건수와 개선 기회(sentiment가 improvement·neutral) 건수, 승인 체험담 건수, 공개 완료(status=published) 콘텐츠 건수를 계산한다. 채용 퍼널(86명)·이직 리스크(12명)는 하드코딩. |
| 퀵 카드 8개 「採用ファネル分析」「応募者一覧」「研修管理」「離職予兆ダッシュボード」「AIコンシェルジュ分析」「お客様の声」「請求・経理」「情報発信」 | 위에서 계산한 수료율·개선 기회 건수·공개 건수 | 이동: 각 DX 화면(`/dx/recruiting`, `/dx/applicants`, `/dx/training`, `/dx/retention`, `/dx/ai-insights`, `/dx/voices`, `/dx/export`)과 업무관리 앱 `/biz`로 이동한다. 카드 하단 수치 일부만 데이터에서 계산하고 나머지는 고정 문구. |
| 본일의 중요사항 「本日の重要事項」 | 화면 내 하드코딩 배열 (tag HIGH/MID/INFO, title, detail, area, path) | 표시: 중요도 태그와 함께 5건을 나열하고, 클릭하면 해당 화면 경로로 이동한다. |
| DX 인사이트 「DX インサイト」 (AI生成) | 화면 내 하드코딩 배열 (tag 採用/体験/需給/財務, body) | 표시: AI 생성 인사이트라는 체의 고정 문장 4건을 보여 준다. |
| 시스템 설정 링크 「設定」 | 없음 | 이동: `/dx/settings`로 이동한다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 経営ダッシュボード / 각 퀵 카드 / 중요사항 행 / 設定 | 데이터 변경 없음. 해당 화면으로 이동만 한다. |

## 목업 특이사항

- KPI 중 「採用ファネル」 86명·통과율 60%, 「離職リスク高」 12명, 퀵 카드의 「進行中 18 名」「2 家族 進行中」 등은 하드코딩이다. 실제로는 채용 퍼널·이직 리스크·AI 컨시어지 집계 API에서 와야 한다.
- 「本日の重要事項」「DX インサイト」는 전부 고정 문구다. 실제 구현 시 알림/태스크 집계와 AI 인사이트 생성 결과 저장소가 필요하다(추정).
- 4개 hook은 `mock-data-admin.ts`의 목업 배열([`mockTrainingCourses`](../../data-catalog/11-datasets.md), [`mockEnrichedVoices`](../../data-catalog/11-datasets.md), [`mockApprovedTestimonials`](../../data-catalog/11-datasets.md), [`mockPublishedContent`](../../data-catalog/11-datasets.md))을 반환한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 4개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useApprovedTestimonials` | `hooks/data/useApprovedTestimonials.ts` | 화면 본체 |
| `useEnrichedVoices` | `hooks/data/useEnrichedVoices.ts` | 화면 본체 |
| `usePublishedContent` | `hooks/data/usePublishedContent.ts` | 화면 본체 |
| `useTrainingCourses` | `hooks/data/useTrainingCourses.ts` | 화면 본체 |

### 목업 레코드 데이터 4개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |

### 포함 파일

<details><summary>3개</summary>

- `pages/dx/Home.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/Icons.tsx`

</details>
