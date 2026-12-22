# AIコンシェルジュ分析 — DxAiInsights

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/ai-insights` |
| 화면 파일 | `pages/dx/AiInsights.tsx` (`DxAiInsights`) |
| 포함 파일 | 화면·컴포넌트 2개, 467줄 |

## 화면 개요

고객 포털(앱)의 AI 컨시어지 대화를 내려다보며 감정·주요 테마·돌봄 희망(お世話の希望) 입력률·경영 인사이트·AI 경유 서비스 의뢰를 정리하는 VoC 분석 화면. 개별 대화로 들어가지 않고 요약과 다음 액션만으로 판단하도록 설계되어 있다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| KPI 「今月のAI会話数」「ポジティブ率」「お世話の希望の入力率」「主要テーマ数」「解約予兆検出」「即時対応推奨」 | `useConversations` (건수), 화면 상수 `CONVERSATION_SNAPSHOTS` (sentiment), `useClientProfilingOverviews` → [`ClientProfilingOverview.overallCompletion`](../../data-catalog/01-member.md#clientprofilingoverview), `status`; 화면 상수 `EMERGING_THEMES`, `EXEC_INSIGHTS` (priority) | 집계: 대화 수(hook 대화 + 스냅샷 수), 스냅샷 중 positive 비율과 concern·negative 건수, 고객별 overallCompletion 평균과 status=profiled 수, 테마 수·HIGH 인사이트 수를 계산한다. 해약 예조 1건·즉시 대응 3건은 하드코딩. |
| 최신 대화 스냅샷 「最新の会話スナップショット」 | 화면 상수 `CONVERSATION_SNAPSHOTS` (id, clientName, clientId, timestamp, when, topicTags, sentiment, summary, aiAction, extractedItems) | 필터·표시: 센티먼트 버튼으로 거르고, 대화 ID·고객·감정·토픽 태그·일시·요약·「AI次アクション」·추출 항목 수를 나열한다. |
| 주요 테마 「主要テーマ (頻出キーワード / 関心領域)」 | 화면 상수 `EMERGING_THEMES` (theme, mentions, trend, sentiment, detail) | 표시: 테마별 언급 수 막대(최대값 대비)·증감률·감정·설명을 보여 준다. |
| 카테고리별 입력률 「カテゴリ別 お世話の希望の入力率」 | [`ClientProfilingOverview.categoryCompletions`](../../data-catalog/01-member.md#clientprofilingoverview) (categoryId, completion); 카테고리 family_structure/childcare_philosophy/schedule_needs/special_requirements/communication_preferences | 집계: 5개 카테고리마다 전 고객의 completion 평균을 계산해 80%/60% 기준 색 막대로 표시한다. |
| 경영 인사이트 「経営判断につながるインサイト」 | 화면 상수 `EXEC_INSIGHTS` (priority HIGH/MID, tag, title, body, action) | 표시: 우선순위·태그·제목·본문·「推奨アクション」을 나열한다. |
| 상위 고객 입력률 「お世話の希望の入力率 (上位顧客)」 | [`ClientProfilingOverview.clientId`](../../data-catalog/01-member.md#clientprofilingoverview), `clientName`, `overallCompletion`, `totalConversations`, `status` (profiled/in_progress/new) | 집계·표시: overallCompletion 내림차순 상위 6명의 고객 코드(CL-…)·이름·입력률·대화 수·상태를 보여 준다. |
| AI 경유 최근 의뢰 「AI コンシェルジュ経由 直近サービス依頼」 | `useServiceRequests` → [`ServiceRequest.id`](../../data-catalog/01-member.md#servicerequest), `requestedDate`, `timeSlot`, `status`, `childNames`, `matchedNannyName`, `requirements` | 표시: 앞에서 3건을 골라 의뢰 ID·일시·상태(確定/完了/申請中/キャンセル)·자녀 이름·담당 나니·요건 태그를 보여 준다. |

## 검색·필터 조건

- 센티먼트 「全て」「ポジティブ」「ニュートラル」「懸念」「ネガティブ」 — `CONVERSATION_SNAPSHOTS.sentiment`. 화면 로컬 상태, URL 쿼리 없음

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| お客様の声 (アンケート) を見る → | `/dx/voices`로 이동 |
| 顧客管理 (하단 링크) | `/admin/clients`로 이동 |

## 목업 특이사항

- 대화 스냅샷·주요 테마·경영 인사이트는 화면 하드코딩이며, KPI 「今月のAI会話数」도 hook 대화 수에 스냅샷 수를 더한 값이다. 실제로는 AI 컨시어지 대화 로그와 그 AI 분석 결과(감정·토픽·요약·다음 액션) 저장소에서 와야 한다.
- 「解約予兆検出」「即時対応推奨」 KPI, 하단 「受諾率 92% / 平均成立時間 4 分」 문구는 하드코딩이다.
- 「直近サービス依頼」는 날짜 정렬 없이 배열 앞 3건을 쓴다. 실제로는 AI 경유 의뢰를 최신순으로 조회해야 한다.
- 카테고리 라벨 `CATEGORY_LABEL`은 화면 파일 안에 정의되어 있다(자동 추출에서는 `lib/order-log.ts`의 동명 상수로 잡혔으나 이 화면은 그것을 import하지 않는다).

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 데이터 hook 3개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useClientProfilingOverviews` | `hooks/data/useClientProfilingOverviews.ts` | 화면 본체 |
| `useConversations` | `hooks/data/useConversations.ts` | 화면 본체 |
| `useServiceRequests` | `hooks/data/useServiceRequests.ts` | 화면 본체 |

### 목업 레코드 데이터 3개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `mockClientProfilingOverviews` | 7 | [`ClientProfilingOverview`](../../data-catalog/01-member.md#clientprofilingoverview) | lib | `lib/mock-data-ai-agent.ts` |
| `mockConversations` | 1 | [`Conversation`](../../data-catalog/01-member.md#conversation) | lib | `lib/mock-data-ai-agent.ts` |
| `mockServiceRequests` | 11 | [`ServiceRequest`](../../data-catalog/01-member.md#servicerequest) | lib | `lib/mock-data-ai-agent.ts` |

### 포함 파일

<details><summary>2개</summary>

- `pages/dx/AiInsights.tsx`
- `components/dashboard/LiveIndicator.tsx`

</details>
