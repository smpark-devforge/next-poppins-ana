# お客様の声 — DxVoices

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/voices` |
| 화면 파일 | `pages/dx/Voices.tsx` (`DxVoices`) |
| 포함 파일 | 화면·컴포넌트 4개, 514줄 |

## 화면 개요

CTI·설문·메일·앱 평가에서 모은 고객의 소리를 감정(긍정/중립/개선 기회)별로 보고, 키워드·개선 영역·소스별 내역을 집계하며, 긍정적인 소리에 체험담 게재를 타진하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「平均評価」「ポジティブ」「改善機会」「今月の総件数」 | `useEnrichedVoices` → [`EnrichedVoice.rating`](../../data-catalog/03-order.md#enrichedvoice), `sentiment` ([`VoiceSentiment`](../../code-catalog/03-order.md#voicesentiment)) | 집계: rating 평균, sentiment=positive 건수·비율, improvement 또는 neutral 건수·비율, 전체 건수를 계산한다. |
| 목록 탭 「すべて」「ポジティブ」「改善機会」 + 소리 카드 | [`EnrichedVoice.sentiment`](../../data-catalog/03-order.md#enrichedvoice), `source` ([`VoiceSource`](../../code-catalog/03-order.md#voicesource)), `rating`, `comment`, `aiSummary`, `improvementArea`, `clientName`, `nannyName`, `date`, `testimonialStatus` ([`TestimonialStatus`](../../code-catalog/03-order.md#testimonialstatus)) | 필터·표시: 탭으로 감정별로 거르고, 감정 배지·소스·별점·코멘트·AI 요약·개선 영역·고객→나니·날짜를 카드로 보여 준다. 클릭하면 상세 모달을 연다. |
| 빈출 키워드 「頻出キーワード」 | [`EnrichedVoice.keywords`](../../data-catalog/03-order.md#enrichedvoice) | 집계: 전체 소리의 키워드 출현 횟수를 세어 상위 10개를 횟수와 함께 표시한다. |
| 개선 기회 요약 「改善機会サマリー」 | [`EnrichedVoice.improvementArea`](../../data-catalog/03-order.md#enrichedvoice), `nannyName`, `date`, `rating` | 표시: improvementArea가 있는 소리만 골라 영역·담당 나니·날짜·별점을 나열한다. |
| 소스별 내역 「ソース別内訳」 | [`EnrichedVoice.source`](../../data-catalog/03-order.md#enrichedvoice) (cti/survey/email/app) | 집계: 소스별 건수와 비율 막대를 표시한다. |
| 상세 모달 「お客様の声 — 詳細」 | 선택한 [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) (comment, clientName, nannyName, date, keywords, aiSummary, improvementArea) | 표시: 코멘트 전문·「お客様」「担当ナニー」「日付」「キーワード」·「AI 分析」·「改善が必要な領域」을 보여 준다. |

## 검색·필터 조건

- 탭 「すべて」「ポジティブ」「改善機会」 — [`EnrichedVoice.sentiment`](../../data-catalog/03-order.md#enrichedvoice) (改善機会 = improvement + neutral). 화면 로컬 상태

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 体験談を打診する | testimonialStatus가 not_requested이고 rating≥4·positive인 소리에만 표시. 화면 로컬 상태 `statusOverrides`에 해당 id를 'pending'으로 덮어써 버튼을 숨긴다. 영속 저장 없음 |
| 소리 카드 클릭 | 상세 모달 열기. 데이터 변경 없음 |

## 목업 특이사항

- 체험담 타진은 화면 로컬 상태만 바꾸며 새로고침하면 원복된다. 실제로는 고객의 소리의 체험담 상태를 갱신하고 고객에게 타진 연락을 보내는 API가 필요하다(추정).
- 감정 분류·키워드·AI 요약·개선 영역은 목업 데이터([`mockEnrichedVoices`](../../data-catalog/11-datasets.md))에 미리 들어 있다. 실제 구현 시 CTI 문자 변환·설문·메일·앱 평가를 수집하고 AI 분석 결과를 저장하는 파이프라인이 필요하다.
- KPI 「今月の総件数」는 기간으로 거르지 않고 전체 건수를 표시한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useEnrichedVoices` | `hooks/data/useEnrichedVoices.ts` | 화면 본체 |

### 엔티티·타입 1개

[`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice)

### 목업 레코드 데이터 1개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |

### 코드값 3개

[`TestimonialStatus`](../../code-catalog/03-order.md#testimonialstatus) · [`VoiceSentiment`](../../code-catalog/03-order.md#voicesentiment) · [`VoiceSource`](../../code-catalog/03-order.md#voicesource)

### 업무 로직 모듈

<details><summary>3개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-data-admin.ts` | `EnrichedVoice`, `VoiceSentiment`, `VoiceSource` | 화면 본체 |
| `types/admin.ts` | `TestimonialStatus` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/dx/Voices.tsx`
- `components/common/Modal.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/DialogSurface.tsx`

</details>
