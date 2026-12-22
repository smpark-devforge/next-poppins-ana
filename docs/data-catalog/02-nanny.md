# 내니·스태프 (ナニー/ワーカー)

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 카탈로그 목차](README.md)

내니 앱(/nanny)과 코디네이트 앱의 내니 프로필·스킬 태그·스케줄·연수·채용·급여명세·이동 등을 다룹니다.

- 핵심 엔티티 **41개** · 기타 타입 69개 · 코드값(열거형) 28개

## 핵심 엔티티 목록

| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |
|---|--:|---|---|---|---|
| [ReceivedLetter](#receivedletter) | 7 | 공통UI, 내니 | store | — | `store/nanny-received-letter-store.ts` |
| [Letter](#letter) | 11 | 코디네이트, 공통UI, 내니 | mockLetters(5) | `letters` | `types/index.ts` |
| [NannyNgEntry](#nannyngentry) | 7 | 내니 | NANNY_APP_SEED_NG(3) | — | `lib/mock-data-nanny-app.ts` |
| [Alert](#alert) | 4 | DX | mockAlerts(3) | — | `types/index.ts` |
| [Applicant](#applicant) | 10 | DX | activeApplicants(7) | — | `lib/mock-data-recruiting.ts` |
| [BoardPreset](#boardpreset) | 3 | 내니 | store | — | `lib/nanny-board-presets.ts` |
| [BoardSearchFilters](#boardsearchfilters) | 11 | 내니 | EMPTY_BOARD_SEARCH(11) | — | `lib/nanny-board-search.ts` |
| [ChartDataPoint](#chartdatapoint) | 2 | DX | mockWeeklyChart(12) | — | `types/index.ts` |
| [CompanyNews](#companynews) | 7 | 내니 | mockCompanyNews(4) | — | `lib/mock-data.ts` |
| [CustomerVoice](#customervoice) | 7 | 내니 | mockVoices(3) | — | `types/index.ts` |
| [DonutSegment](#donutsegment) | 3 | DX | mockDonutData(4) | — | `types/index.ts` |
| [KpiData](#kpidata) | 6 | DX | mockKpiData(4) | — | `types/index.ts` |
| [MyOrderList](#myorderlist) | 2 | 내니 | buildMyOrderList() | — | `lib/nanny-app-orders.ts` |
| [NannyNotice](#nannynotice) | 8 | 내니 | NANNY_NOTICES(8), buildNannyNotices() | — | `lib/nanny-app-notice.ts` |
| [NannyProfile](#nannyprofile) | 11 | 내니 | mockProfile(10) | — | `types/index.ts` |
| [NannyRetentionRisk](#nannyretentionrisk) | 15 | DX | nannyRetentionRisks(7) | — | `lib/mock-data-retention.ts` |
| [OfferListFilters](#offerlistfilters) | 4 | 내니 | EMPTY_OFFER_LIST_FILTERS(4) | — | `lib/nanny-work-list.ts` |
| [PaySlip](#payslip) | 9 | 내니 | buildPaySlips() | — | `lib/nanny-payslip.ts` |
| [ResolvedOffer](#resolvedoffer) | 4 | 내니 | buildResolvedOffers() | — | `lib/nanny-app-offer.ts` |
| [SkillTag](#skilltag) | 5 | 공통UI | — | — | `types/index.ts` |
| [UrgentItem](#urgentitem) | 6 | 내니 | buildUrgentList() | — | `lib/nanny-app-urgent.ts` |
| [ChannelStats](#channelstats) | 9 | — | channelStats(5) | — | `lib/mock-data-recruiting.ts` |
| [DashinStopOverride](#dashinstopoverride) | 2 | — | store | — | `store/nanny-flags-store.ts` |
| [DirectStopLogEntry](#directstoplogentry) | 5 | — | store | — | `store/nanny-flags-store.ts` |
| [DisasterCheckIn](#disastercheckin) | 2 | — | store | — | `lib/nanny-disaster.ts` |
| [GradeStep](#gradestep) | 5 | — | GRADE_LADDER(6) | — | `lib/worker-grade.ts` |
| [Interviewer](#interviewer) | 8 | — | interviewers(4) | — | `lib/mock-data-recruiting.ts` |
| [KpiDataSet](#kpidataset) | 5 | — | mockDataByPeriod(4) | — | `types/index.ts` |
| [MonthlyTrend](#monthlytrend) | 4 | — | monthlyTrend(6) | — | `lib/mock-data-recruiting.ts` |
| [NannyCourse](#nannycourse) | 14 | — | NANNY_COURSES(8) | — | `lib/mock-data-nanny-training.ts` |
| [NannyMemo](#nannymemo) | 5 | — | store | — | `store/nanny-memo-store.ts` |
| [NannyPublicProfile](#nannypublicprofile) | 6 | — | NANNY_PUBLIC_PROFILE_BASELINE(3) | — | `lib/nanny-public-profile.ts` |
| [NannyTab](#nannytab) | 6 | — | NANNY_TABS(5), NANNY_MENU_MAIN_ITEMS | — | `lib/nanny-app-nav.ts` |
| [NannyTravelProfile](#nannytravelprofile) | 5 | — | DEMO_TRAVEL | — | `lib/nanny-travel.ts` |
| [NgNudgeRecord](#ngnudgerecord) | 4 | — | store | — | `lib/nanny-app-schedule-nudge.ts` |
| [OfferNotices](#offernotices) | 4 | — | — | — | `lib/mock-data-nanny-app.ts` |
| [OrderStateMeta](#orderstatemeta) | 4 | — | ORDER_STATE_META(5), ORDER_ATTRIBUTE_META(1) | — | `lib/nanny-app-status.ts` |
| [PastComment](#pastcomment) | 3 | — | — | — | `types/index.ts` |
| [RetentionRiskFactor](#retentionriskfactor) | 4 | — | — | — | `lib/mock-data-retention.ts` |
| [UploadResult](#uploadresult) | 4 | — | mockUploadResult(4) | — | `types/index.ts` |
| [WorkSegment](#worksegment) | 3 | — | WORK_SEGMENTS(4) | — | `lib/nanny-app-nav.ts` |

## 핵심 엔티티 상세

### ReceivedLetter

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/nanny-received-letter-store.ts` |
| 사용 화면(앱) | 공통UI, 내니 — UI 파일 4개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useReceivedLetterStore` (sessionStorage: `nanny-received-letters`) |
| ID 참조 (추정) | `nannyUid` → [CooSysNanny](03-order.md#coosysnanny).employeeUid |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `nannyUid` 🔗 [CooSysNanny](03-order.md#coosysnanny).employeeUid |  | `number` | ● |  |
| `photoId` |  | `string` | ● |  |
| `receivedAt` |  | `string` | ● |  |
| `sender` |  | `string` | ● |  |
| `note` | 備考 | `string` | ● | DB 사전 `note` |
| `savedAt` |  | `string` | ● |  |

### Letter

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | 코디네이트, 공통UI, 내니 — UI 파일 3개, 데이터 계층 참조 3개 |
| 목업 데이터 | `mockLetters` (5건) @ `lib/mock-data.ts` |
| 차기 DB 후보 (추정) | `letters` — 일치 컬럼: ocr_text, created_at, mood, ocr_status |
| 참조 엔티티 | [SkillTag](#skilltag) |
| 피참조 | [LetterFolder](08-dashboard.md#letterfolder) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `imageUrl` |  | `string` |  |  |
| `ocrText` | OCR原文 | `string` | ● | DB `letters.ocr_text` |
| `createdAt` | 作成日時 | `string` | ● | DB `letters.created_at` |
| `generatedTags` |  | `SkillTag[]` | ● |  |
| `clientName` |  | `string` |  |  |
| `childName` |  | `string` |  |  |
| `summary` |  | `string` |  |  |
| `highlights` | 当日要点 | `string[]` |  | DB 사전 `highlights` |
| `mood` | 雰囲気区分 | `LetterMood = 'happy' / 'playful' / 'calm' / 'grateful'` |  | DB `letters.mood` |
| `ocrStatus` | OCR状態 | `'processed' \| 'processing' \| 'pending'` |  | DB `letters.ocr_status` |

### NannyNgEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-nanny-app.ts` |
| 사용 화면(앱) | 내니 — UI 파일 2개, 데이터 계층 참조 8개 |
| 목업 데이터 | `NANNY_APP_SEED_NG` (3건) @ `lib/mock-data-nanny-app.ts` |
| 상태 저장소 | `useNannyAvailabilityStore` (sessionStorage: `nanny-availability-storage`) |
| 피참조 | [CalendarDayCell](#calendardaycell) |
| ID 참조 (추정) | `nannyUid` → [CooSysNanny](03-order.md#coosysnanny).employeeUid |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `nannyUid` 🔗 [CooSysNanny](03-order.md#coosysnanny).employeeUid |  | `number` | ● |  |
| `date` |  | `string` | ● |  |
| `allDay` | 終日フラグ | `boolean` | ● | DB 사전 `all_day` |
| `startTime` | 開始時刻 | `string` |  | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` |  | DB 사전 `end_time` |
| `note` | 備考 | `string` |  | DB 사전 `note` |

### Alert

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockAlerts` (3건) @ `lib/mock-data.ts` |
| 피참조 | [KpiDataSet](#kpidataset) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `description` |  | `string` | ● |  |
| `type` |  | `'danger' \| 'warning' \| 'positive'` | ● |  |

### Applicant

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `activeApplicants` (7건) @ `lib/mock-data-recruiting.ts` |
| 참조 엔티티 | [FunnelStage](01-member.md#funnelstage) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `channel` |  | `RecruitChannel = '主婦ジョブ' / '自社サイト' / '紹介' / 'スカウト' / 'リファラル'` | ● |  |
| `appliedAt` |  | `string` | ● |  |
| `currentStage` |  | `FunnelStage = 'applied' / 'screened' / 'interview1' / 'offered' / 'debuted' / 'retained_3m' / 'retained_6m' / 'retained_1y'` | ● |  |
| `interviewerId` |  | `string` |  |  |
| `interviewerName` |  | `string` |  |  |
| `averageRating` |  | `number` |  |  |
| `totalVisits` |  | `number` |  |  |
| `dropReason` |  | `string` |  |  |

### BoardPreset

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-board-presets.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useNannyBoardPresetsStore` (memory) |
| 참조 엔티티 | [BoardSearchFilters](#boardsearchfilters) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `filters` |  | `BoardSearchFilters` | ● |  |

### BoardSearchFilters

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-board-search.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `EMPTY_BOARD_SEARCH` (11건) @ `lib/nanny-board-search.ts` |
| 피참조 | [BoardPreset](#boardpreset) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `minAgeMonths` |  | `string` | ● |  |
| `maxAgeMonths` |  | `string` | ● |  |
| `station` |  | `string` | ● |  |
| `maxTravelMinutes` |  | `string` | ● |  |
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `startTime` | 開始時刻 | `string` | ● | DB 사전 `start_time` |
| `endTime` | 終了時刻 | `string` | ● | DB 사전 `end_time` |
| `endNextDay` |  | `boolean` | ● |  |
| `category` |  | `string` | ● |  |
| `sick` |  | `"all" \| "only" \| "exclude"` | ● |  |

### ChartDataPoint

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockWeeklyChart` (12건) @ `lib/mock-data.ts` |
| 피참조 | [KpiDataSet](#kpidataset) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `value` |  | `number` | ● |  |

### CompanyNews

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockCompanyNews` (4건) @ `lib/mock-data.ts` |
| 참조 엔티티 | [NoticeAttachment](07-communication.md#noticeattachment) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `summary` |  | `string` | ● |  |
| `date` |  | `string` | ● |  |
| `category` |  | `'award' \| 'event' \| 'service' \| 'info'` | ● |  |
| `isNew` |  | `boolean` |  |  |
| `attachments` |  | `NoticeAttachment[]` |  |  |

### CustomerVoice

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 3개 |
| 목업 데이터 | `mockVoices` (3건) @ `lib/mock-data.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `rating` | ナニー評価区分 | `number` | ● | DB 사전 `rating` |
| `comment` |  | `string` | ● |  |
| `clientName` |  | `string` | ● |  |
| `date` |  | `string` | ● |  |
| `isNew` |  | `boolean` |  |  |
| `canRequestTestimonial` |  | `boolean` |  |  |

### DonutSegment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockDonutData` (4건) @ `lib/mock-data.ts` |
| 피참조 | [KpiDataSet](#kpidataset) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `percentage` |  | `number` | ● |  |
| `color` |  | `string` | ● |  |

### KpiData

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockKpiData` (4건) @ `lib/mock-data.ts` |
| 피참조 | [KpiDataSet](#kpidataset) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `label` |  | `string` | ● |  |
| `value` |  | `string` | ● |  |
| `changeText` |  | `string` | ● |  |
| `changeDirection` |  | `'up' \| 'down'` | ● |  |
| `isPositive` |  | `boolean` | ● |  |
| `color` |  | `'burgundy' \| 'error' \| 'warning' \| 'success'` | ● |  |

### MyOrderList

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-orders.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildMyOrderList()` @ `lib/nanny-app-orders.ts` |
| 참조 엔티티 | [CooSysOrder](03-order.md#coosysorder) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `upcoming` | これからのお仕事 | `CooSysOrder[]` | ● | 화면 `Orders.tsx` |
| `finished` | 終了したお仕事 | `CooSysOrder[]` | ● | 화면 `Orders.tsx` |

### NannyNotice ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-notice.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 3개 |
| 목업 데이터 | `NANNY_NOTICES` (8건) @ `lib/mock-data-notices.ts`<br>`buildNannyNotices()` @ `lib/nanny-app-notice.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `kind` |  | `NannyNoticeKind` | ● |  |
| `odrno` |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `body` | 本文 | `string` | ● | DB 사전 `body` |
| `typeCode` |  | `number` |  |  |
| `legacyBodyText` |  | `string` |  |  |

### NannyProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockProfile` (10건) @ `lib/mock-data.ts` |
| 참조 엔티티 | [SkillTag](#skilltag) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `userId` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `role` |  | `NannyCapabilityLevel = 'premium' / 'standard' / 'basic'` | ● |  |
| `experienceMonths` |  | `number` | ● |  |
| `avatarUrl` |  | `string` |  |  |
| `completionRate` |  | `number` | ● |  |
| `totalVisits` |  | `number` | ● |  |
| `averageRating` |  | `number` | ● |  |
| `repeatClients` |  | `number` | ● |  |
| `completedTrainings` |  | `number` | ● |  |
| `skillTags` |  | `SkillTag[]` | ● |  |

### NannyRetentionRisk

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-retention.ts` |
| 사용 화면(앱) | DX — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `nannyRetentionRisks` (7건) @ `lib/mock-data-retention.ts` |
| 참조 엔티티 | [RetentionRiskFactor](#retentionriskfactor) |
| ID 참조 (추정) | `nannyId` → [AdminNanny](03-order.md#adminnanny).id (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `nameKana` |  | `string` |  |  |
| `joinedDate` |  | `string` | ● |  |
| `yearsOfService` |  | `number` | ● |  |
| `tier` |  | `'premium' \| 'standard' \| 'basic'` | ● |  |
| `riskScore` |  | `number` | ● |  |
| `riskLevel` |  | `RetentionRiskLevel = 'critical' / 'high' / 'medium' / 'low' / 'safe'` | ● |  |
| `factors` |  | `RetentionRiskFactor[]` | ● |  |
| `visitTrend` |  | `{ month: string; count: number }[]` | ● |  |
| `ratingTrend` |  | `{ month: string; rating: number }[]` | ● |  |
| `daysSinceLastVisit` |  | `number` | ● |  |
| `thanksTrend` |  | `'up' \| 'flat' \| 'down'` | ● |  |
| `recommendedActions` |  | `string[]` | ● |  |
| `selfReportedConcern` |  | `string` |  |  |

### OfferListFilters

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-work-list.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `EMPTY_OFFER_LIST_FILTERS` (4건) @ `lib/nanny-work-list.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `from` |  | `string` | ● |  |
| `to` |  | `string` | ● |  |
| `people` |  | `'' \| '1' \| '2' \| '3plus'` | ● |  |
| `sick` |  | `'all' \| 'only' \| 'exclude'` | ● |  |

### PaySlip

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-payslip.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildPaySlips()` @ `lib/nanny-payslip.ts` |
| 참조 엔티티 | [PayslipLineView](#paysliplineview) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `yearMonth` | 対象月 | `string` | ● | 화면 라벨(공통) |
| `workedHours` |  | `number` | ● |  |
| `baseYen` |  | `number` | ● |  |
| `allowanceYen` |  | `number` | ● |  |
| `deductionYen` |  | `number` | ● |  |
| `transportYen` |  | `number` | ● |  |
| `advanceYen` |  | `number` | ● |  |
| `totalYen` |  | `number` | ● |  |
| `lines` |  | `PayslipLineView[]` | ● |  |

### ResolvedOffer

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-offer.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 1개 |
| 목업 데이터 | `buildResolvedOffers()` @ `lib/nanny-app-offer.ts` |
| 참조 엔티티 | [CooSysOrder](03-order.md#coosysorder) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `at` |  | `string` | ● |  |
| `resolution` |  | `OfferResolution = 'confirmed-by-me' / 'confirmed-by-other' / 'declined-by-me' / 'released-by-cdn' / 'withdrawn' / 'withdrawn-by-change'` | ● |  |
| `order` |  | `CooSysOrder` | ● |  |

### SkillTag

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | 공통UI — UI 파일 1개, 데이터 계층 참조 0개 |
| 피참조 | [NannyProfile](#nannyprofile), [Letter](#letter), [UploadResult](#uploadresult) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `category` |  | `TagCategory = 'skill' / 'experience' / 'quality'` | ● |  |
| `source` |  | `TagSource = 'auto' / 'manual'` | ● |  |
| `confidenceScore` |  | `number` |  |  |

### UrgentItem

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-urgent.ts` |
| 사용 화면(앱) | 내니 — UI 파일 1개, 데이터 계층 참조 0개 |
| 목업 데이터 | `buildUrgentList()` @ `lib/nanny-app-urgent.ts` |
| 참조 엔티티 | [CooSysOrder](03-order.md#coosysorder) |
| ID 참조 (추정) | `odrno` → [CooSysOrder](03-order.md#coosysorder).odrno (1:1) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `odrno` 🔗 [CooSysOrder](03-order.md#coosysorder).odrno |  | `string` | ● |  |
| `order` |  | `CooSysOrder` | ● |  |
| `state` |  | `UrgentState = 'open' / 'volunteered' / 'confirmed' / 'passed'` | ● |  |
| `blocked` |  | `boolean` | ● |  |
| `dashinStopped` |  | `boolean` | ● |  |
| `canVolunteer` |  | `boolean` | ● |  |

### ChannelStats

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `channelStats` (5건) @ `lib/mock-data-recruiting.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `channel` |  | `RecruitChannel = '主婦ジョブ' / '自社サイト' / '紹介' / 'スカウト' / 'リファラル'` | ● |  |
| `applied` | 応募 | `number` | ● | 화면 `mock-data-recruiting.ts` |
| `debuted` | デビュー | `number` | ● | 화면 `mock-data-recruiting.ts` |
| `retained_3m` |  | `number` | ● |  |
| `retained_6m` |  | `number` | ● |  |
| `debutRate` |  | `number` | ● |  |
| `retention6mRate` |  | `number` | ● |  |
| `avgRating` |  | `number` | ● |  |
| `costPerHire` |  | `number` | ● |  |

### DashinStopOverride

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/nanny-flags-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 상태 저장소 | `useNannyFlagsStore` (sessionStorage) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `stopped` |  | `boolean` | ● |  |
| `reason` |  | `string` |  |  |

### DirectStopLogEntry

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/nanny-flags-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useNannyFlagsStore` (sessionStorage) |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `action` |  | `'stop' \| 'resume'` | ● |  |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |
| `reason` |  | `string` | ● |  |

### DisasterCheckIn ⚠️동명 타입 있음

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-disaster.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useDisasterStore` (sessionStorage: `disaster-contact`) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `status` | 状態 | `DisasterStatus` | ● | DB 사전 `status` |
| `comment` |  | `string` | ● |  |

### GradeStep

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/worker-grade.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `GRADE_LADDER` (6건) @ `lib/worker-grade.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `code` |  | `GradeCode = 'N-1' / 'N-2' / 'N-3' / 'SN-1' / 'SN-2' / 'SN-3'` | ● |  |
| `track` |  | `GradeTrack = 'nanny' / 'super'` | ● |  |
| `label` |  | `string` | ● |  |
| `minHours` |  | `number` | ● |  |
| `hourlyWage` |  | `number` |  |  |

### Interviewer

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `interviewers` (4건) @ `lib/mock-data-recruiting.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `name` |  | `string` | ● |  |
| `role` |  | `string` | ● |  |
| `totalInterviewed` |  | `number` | ● |  |
| `debuted` |  | `number` | ● |  |
| `retained3m` |  | `number` | ● |  |
| `retained6m` |  | `number` | ● |  |
| `avgRatingOfHires` |  | `number` | ● |  |

### KpiDataSet

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 2개 |
| 목업 데이터 | `mockDataByPeriod` (4건) @ `lib/mock-data.ts` |
| 참조 엔티티 | [KpiData](#kpidata), [ChartDataPoint](#chartdatapoint), [DonutSegment](#donutsegment), [Alert](#alert) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `period` |  | `DateFilterPeriod = 'this-week' / 'last-week' / 'this-month' / 'last-month'` | ● |  |
| `kpis` |  | `KpiData[]` | ● |  |
| `weeklyChart` |  | `ChartDataPoint[]` | ● |  |
| `donutData` |  | `DonutSegment[]` | ● |  |
| `alerts` |  | `Alert[]` | ● |  |

### MonthlyTrend

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `monthlyTrend` (6건) @ `lib/mock-data-recruiting.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `month` |  | `string` | ● |  |
| `applied` | 応募 | `number` | ● | 화면 `mock-data-recruiting.ts` |
| `debuted` | デビュー | `number` | ● | 화면 `mock-data-recruiting.ts` |
| `retained6m` |  | `number` | ● |  |

### NannyCourse

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-nanny-training.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `NANNY_COURSES` (8건) @ `lib/mock-data-nanny-training.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `title` |  | `string` | ● |  |
| `category` |  | `string` | ● |  |
| `type` |  | `'required' \| 'optional'` | ● |  |
| `status` | 状態 | `CourseStatus = 'completed' / 'in_progress' / 'available' / 'locked'` | ● | DB 사전 `status` |
| `progress` |  | `number` |  |  |
| `duration` |  | `string` | ● |  |
| `deadline` |  | `string` |  |  |
| `completedDate` |  | `string` |  |  |
| `description` |  | `string` | ● |  |
| `benefit` |  | `string` |  |  |
| `modules` |  | `number` | ● |  |
| `completedModules` |  | `number` | ● |  |
| `image` |  | `string` | ● |  |

### NannyMemo

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/store/nanny-memo-store.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 상태 저장소 | `useNannyMemoStore` (localStorage: `nanny-memo-storage`) |
| ID 참조 (추정) | `nannyId` → [AdminNanny](03-order.md#adminnanny).id |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `id` |  | `string` | ● |  |
| `nannyId` 🔗 [AdminNanny](03-order.md#adminnanny).id |  | `string` | ● |  |
| `text` |  | `string` | ● |  |
| `author` |  | `string` | ● |  |
| `createdAt` | 作成日時 | `string` | ● | DB 사전 `created_at` |

### NannyPublicProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-public-profile.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 3개 |
| 목업 데이터 | `NANNY_PUBLIC_PROFILE_BASELINE` (3건) @ `lib/mock-nanny-public-profiles.ts` |
| 상태 저장소 | `useNannyPublicProfileStore` (sessionStorage) |
| 참조 엔티티 | [NannyProfileContent](#nannyprofilecontent) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `demo` |  | `boolean` |  |  |
| `draft` | 下書き | `NannyProfileContent` | ● | 화면 라벨(공통) |
| `published` |  | `NannyProfileContent & { at: string }` |  |  |
| `firstPublication` |  | `{ kind: 'legacy-published' } \| { kind: 'approved'; scope: 'demo'; requestId: string; at: string; by: { uid: s…` |  |  |
| `initialReview` |  | `{ id: string; version: number; status: 'pending' \| 'returned' \| 'approved'; content: NannyProfileContent; sub…` |  |  |
| `updatedAt` |  | `string` | ● |  |

### NannyTab

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `NANNY_TABS` (5건) @ `lib/nanny-app-nav.ts`<br>`NANNY_MENU_MAIN_ITEMS` @ `lib/nanny-app-nav.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `NannyTabKey = 'home' / 'calendar' / 'work' / 'direct' / 'menu'` | ● |  |
| `label` |  | `string` | ● |  |
| `navLabel` |  | `string` |  |  |
| `icon` |  | `string` | ● |  |
| `path` |  | `string` | ● |  |
| `badge` |  | `'offers' \| 'notices'` |  |  |

### NannyTravelProfile

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-travel.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 5개 |
| 목업 데이터 | `DEMO_TRAVEL` @ `store/nanny-travel-store.ts` |
| 참조 엔티티 | [VisitStation](#visitstation), [UsualWindow](#usualwindow) |
| 피참조 | [MatchingCandidateFilters](03-order.md#matchingcandidatefilters), [DiscoveryCandidate](01-member.md#discoverycandidate) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `stations` |  | `VisitStation[]` | ● |  |
| `areas` |  | `string[]` | ● |  |
| `windows` |  | `UsualWindow[]` | ● |  |
| `source` |  | `'demo' \| 'self'` | ● |  |
| `updatedAt` |  | `string` | ● |  |

### NgNudgeRecord

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-schedule-nudge.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 상태 저장소 | `useNannyNgNudgeStore` (sessionStorage: `nanny-ng-nudge-storage`) |
| ID 참조 (추정) | `staffCode` → [CooSysNanny](03-order.md#coosysnanny).staffCode |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `staffCode` 🔗 [CooSysNanny](03-order.md#coosysnanny).staffCode | スタッフコード | `string` | ● | 화면 라벨(공통) |
| `targetMonth` | 対象月 | `string` | ● | 화면 라벨(공통) |
| `at` |  | `string` | ● |  |
| `by` |  | `string` | ● |  |

### OfferNotices

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-nanny-app.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `customerToNanny` |  | `string` | ● |  |
| `staffToNanny` |  | `string` | ● |  |
| `staffToAccepted` |  | `string` | ● |  |
| `clientNotices` |  | `string[]` | ● |  |

### OrderStateMeta

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-status.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `ORDER_STATE_META` (5건) @ `lib/nanny-app-status.ts`<br>`ORDER_ATTRIBUTE_META` (1건) @ `lib/nanny-app-status.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `icon` |  | `string` | ● |  |
| `label` |  | `string` | ● |  |
| `tone` |  | `BadgeTone` | ● |  |
| `hint` |  | `string` |  |  |

### PastComment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `nannyName` | ナニー名 | `string` | ● | 화면 라벨(공통) |
| `date` |  | `string` | ● |  |
| `comment` |  | `string` | ● |  |

### RetentionRiskFactor

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/mock-data-retention.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 피참조 | [NannyRetentionRisk](#nannyretentionrisk) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `factor` |  | `string` | ● |  |
| `weight` |  | `number` | ● |  |
| `severity` |  | `number` | ● |  |
| `description` |  | `string` | ● |  |

### UploadResult

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/types/index.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 1개 |
| 목업 데이터 | `mockUploadResult` (4건) @ `lib/mock-data.ts` |
| 참조 엔티티 | [SkillTag](#skilltag) |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `ocrText` | OCR原文 | `string` | ● | DB 사전 `ocr_text` |
| `generatedTags` |  | `SkillTag[]` | ● |  |
| `previousCompletion` |  | `number` | ● |  |
| `newCompletion` |  | `number` | ● |  |

### WorkSegment

| 항목 | 내용 |
|---|---|
| 소스 | `frontend/src/lib/nanny-app-nav.ts` |
| 사용 화면(앱) | — — UI 파일 0개, 데이터 계층 참조 0개 |
| 목업 데이터 | `WORK_SEGMENTS` (4건) @ `lib/nanny-app-nav.ts` |

| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |
|---|---|---|:-:|---|
| `key` |  | `WorkSegmentKey = 'offers' / 'board' / 'urgent' / 'orders'` | ● |  |
| `label` |  | `string` | ● |  |
| `path` |  | `string` | ● |  |

## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)

화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.

| 타입 | 필드 | 사용 앱 | 소스 |
|---|---|---|---|
| <a id="nannyresultentry"></a>NannyResultEntry | operations?, couponReceipts?, careReport?, input, delayReason, transportFrom, transportTo, advanceKind, advanceReason, advanceHasReceipt, advanceReceiptPhotos?, options … (+11) | 코디네이트, 내니 | `lib/nanny-app-result.ts` |
| <a id="fitanalysis"></a>FitAnalysis | conflict, before, after, beforeGapMinutes, afterGapMinutes, isTight, prevDayLongShift | 코디네이트 | `lib/nanny-schedule.ts` |
| <a id="nannyphotoledgercontext"></a>NannyPhotoLedgerContext | memberNo, nannyUid | 내니 | `lib/nanny-photo-ledger.ts` |
| <a id="assignedorderaction"></a>AssignedOrderAction | kind, stateLabel, label, description, href?, confirmCancel?, directHref?, directMessage? | 내니 | `lib/nanny-order-detail.ts` |
| <a id="calendarorderitem"></a>CalendarOrderItem | kind, odrno, date, startTime, endTime, clientName, station | 내니 | `lib/nanny-app-calendar.ts` |
| <a id="directmessage"></a>DirectMessage | photo?, careEvent?, at, sender, text, flagged?, hidden? | 코디네이트, 내니 | `lib/nanny-direct.ts` |
| <a id="familydiscoverypreference"></a>FamilyDiscoveryPreference | station, line, area, windows, skills | 사용자 | `lib/nanny-travel.ts` |
| <a id="nannyoffer"></a>NannyOffer | odrno, at, deadline, remainingMinutes, urgency, canRespond, overdue, order, reasons, origin? | 내니 | `lib/nanny-app-offer.ts` |
| <a id="nannyprofilecontent"></a>NannyProfileContent | intro, policy, strengths, photoUrl?, recentPhotos? | 사용자, 내니 | `lib/nanny-public-profile.ts` |
| <a id="nannyrecentphoto"></a>NannyRecentPhoto | staffCode, id | 내니 | `lib/nanny-profile-photos.ts` |
| <a id="usualwindow"></a>UsualWindow | days, start, end | 사용자, 내니 | `lib/nanny-travel.ts` |
| <a id="boarditem"></a>BoardItem | odrno, order, travelMinutes, chargeYen, state | 내니 | `lib/nanny-app-board.ts` |
| <a id="bulknginput"></a>BulkNgInput | from, to, weekdays, note | 내니 | `lib/nanny-app-calendar.ts` |
| <a id="calendardaycell"></a>CalendarDayCell | date, day, weekday, inMonth, isToday, orders, ngEntries, hasAllDayNg | 내니 | `lib/nanny-app-calendar.ts` |
| <a id="couponguidanceline"></a>CouponGuidanceLine | code, name, declared | 내니 | `lib/nanny-coupon-guidance.ts` |
| <a id="nannyalbumconversationphoto"></a>NannyAlbumConversationPhoto | orderId, orderDate, photoId, sender, at | 내니 | `lib/nanny-album.ts` |
| <a id="nannychildphotoref"></a>NannyChildPhotoRef | name, ageDisplay?, photo? | 내니 | `lib/nanny-child-photos.ts` |
| <a id="nannysearchtarget"></a>NannySearchTarget | staffCode, nameSei, nameMei, nameSeiKana, nameMeiKana, homeStation, branchName | 코디네이트 | `lib/nanny-search.ts` |
| <a id="nginput"></a>NgInput | date, allDay, startTime, endTime | 내니 | `lib/nanny-app-calendar.ts` |
| <a id="offerlistnoticestate"></a>OfferListNoticeState | offerNotice | 내니 | `lib/nanny-app-offer.ts` |
| <a id="visitmaptarget"></a>VisitMapTarget | query, precise | 내니 | `lib/nanny-visit-map.ts` |
| <a id="visitstation"></a>VisitStation | line, station, roundTripYen? | 내니 | `lib/nanny-travel.ts` |
| <a id="wagecsvrow"></a>WageCsvRow | staffCode, name, currentWage, newWage, effectiveFrom, deltaYen | 업무관리 | `lib/wage-revision.ts` |
| <a id="acceptedplacedetails"></a>AcceptedPlaceDetails | pickupRoute?, childPickups, otherLocation? | — | `lib/nanny-app-offer.ts` |
| <a id="adminnannyprofile"></a>AdminNannyProfile | id, employeeId, status, completionRate, tagCount, recentAssignments, qualifications, experiences, technicalSkills, workAreas, workStyles, businessCategory … (+11) | — | `lib/nanny-admin-adapter.ts` |
| <a id="agerange"></a>AgeRange | min, max | — | `lib/nanny-board-age.ts` |
| <a id="boardagesource"></a>BoardAgeSource | client, ageDisplayAsOf? | — | `lib/nanny-board-age.ts` |
| <a id="capturedphoto"></a>CapturedPhoto | id, capturedAt | — | `lib/nanny-app-result.ts` |
| <a id="couponguidance"></a>CouponGuidance | paper, electronic, other | — | `lib/nanny-coupon-guidance.ts` |
| <a id="debutsupportcandidatesource"></a>DebutSupportCandidateSource | staffCode, newokKbn | — | `lib/debut-support.ts` |
| <a id="debutsupportsource"></a>DebutSupportSource | staffCode, joinDate | — | `lib/debut-support.ts` |
| <a id="derivedcompatibility"></a>DerivedCompatibility | compatibility, sampleCount | — | `lib/nanny-compatibility.ts` |
| <a id="disastercheckinerrors"></a>DisasterCheckInErrors | status? | — | `lib/nanny-disaster.ts` |
| <a id="firstworksourceorder"></a>FirstWorkSourceOrder | odrno, orderDate, assignedNannyUid?, result? | — | `lib/first-work.ts` |
| <a id="gradesourceorder"></a>GradeSourceOrder | orderDate, assignedNannyUid?, result? | — | `lib/worker-grade.ts` |
| <a id="nannybreadcrumbtarget"></a>NannyBreadcrumbTarget | label, to, state?, ariaLabel, testId? | — | `lib/nanny-app-nav.ts` |
| <a id="nannychildsummary"></a>NannyChildSummary | age, gender, genderLabel, illustration | — | `lib/nanny-work-summary.ts` |
| <a id="nannycontacthistoryrow"></a>NannyContactHistoryRow | at, actorLabel, actorTone, operator, action, detail | — | `lib/nanny-contact-history.ts` |
| <a id="nannyrecentclientrow"></a>NannyRecentClientRow | mbrno, clientName, lastDate, weekday, count, firstOnly | — | `lib/nanny-recent-clients.ts` |
| <a id="nannyresulterrors"></a>NannyResultErrors | base, message?, impression?, careContents?, advanceReason?, followup? | — | `lib/nanny-app-result.ts` |
| <a id="nannyresultwarnings"></a>NannyResultWarnings | dualCareMinutes?, transport? | — | `lib/nanny-app-result.ts` |
| <a id="nannyscheduledata"></a>NannyScheduleData | nanny, orders | — | `hooks/data/useNannySchedule.ts` |
| <a id="nannystrength"></a>NannyStrength | label, evidence, source | — | `lib/nanny-strengths.ts` |
| <a id="nannyteam"></a>NannyTeam | id, clientId, name, ids, updatedAt | — | `store/nanny-team-store.ts` |
| <a id="nextmonthngsummary"></a>NextMonthNgSummary | year, month, totalDays, registeredDays, unregisteredDays | — | `lib/nanny-app-schedule-nudge.ts` |
| <a id="nextworkview"></a>NextWorkView | date, dateText, time, overnight, spoken | — | `lib/nanny-app-home.ts` |
| <a id="ngregistrationlist"></a>NgRegistrationList | year, month, deadline, pastDeadline, rows, unregisteredCount | — | `lib/nanny-app-schedule-nudge.ts` |
| <a id="ngregistrationrow"></a>NgRegistrationRow | staffCode, name, registeredDays, unregistered | — | `lib/nanny-app-schedule-nudge.ts` |
| <a id="offerclientview"></a>OfferClientView | disclosed, clientName, phone, address, station | — | `lib/nanny-app-offer.ts` |
| <a id="offerservicename"></a>OfferServiceName | text, masked | — | `lib/nanny-app-offer.ts` |
| <a id="passwordchangeerrors"></a>PasswordChangeErrors | current?, next?, confirm? | — | `lib/nanny-password.ts` |
| <a id="passwordchangeinput"></a>PasswordChangeInput | current, next, confirm | — | `lib/nanny-password.ts` |
| <a id="paysliplineview"></a>PayslipLineView | kind, label, yen, ref, evidence? | — | `lib/nanny-payslip.ts` |
| <a id="payslipsource"></a>PaySlipSource | nanny, orders, rewardLines, attributes? | — | `lib/nanny-payslip.ts` |
| <a id="previousresultpick"></a>PreviousResultPick | careContents, options, fromDateLabel | — | `lib/nanny-app-result-copy.ts` |
| <a id="profilengmember"></a>ProfileNgMember | mbrno, name | — | `lib/nanny-profile-ng.ts` |
| <a id="profilengschedulerow"></a>ProfileNgScheduleRow | id, label | — | `lib/nanny-profile-ng.ts` |
| <a id="returnedorderevidence"></a>ReturnedOrderEvidence | original, closedAt? | — | `lib/nanny-order-detail.ts` |
| <a id="scheduleassignment"></a>ScheduleAssignment | odrno, date, startTime, endTime, clientName, station, minutes | — | `lib/nanny-schedule.ts` |
| <a id="scheduleday"></a>ScheduleDay | date, weekday, isFocus, assignments, ngs, totalMinutes, isLongShift | — | `lib/nanny-schedule.ts` |
| <a id="scheduleng"></a>ScheduleNg | id, date, allDay, startTime?, endTime? | — | `lib/nanny-schedule.ts` |
| <a id="selfregistrationvalue"></a>SelfRegistrationValue | value, differs | — | `lib/nanny-self-registration.ts` |
| <a id="selfregistrationview"></a>SelfRegistrationView | experienceLabel, qualifications, skills, stations, stationSource, updatedAt, registered | — | `lib/nanny-self-registration.ts` |
| <a id="skilltagtiers"></a>SkillTagTiers | own, cdn | — | `lib/nanny-skill-tags.ts` |
| <a id="todayboard"></a>TodayBoard | todayOrders, nextOrder?, pendingOffers, resultPending, week, month | — | `lib/nanny-app-home.ts` |
| <a id="wagehistoryentry"></a>WageHistoryEntry | staffCode, wage, effectiveFrom, approvalId | — | `lib/wage-revision.ts` |
| <a id="wageimpact"></a>WageImpact | rows, totalMonthlyDeltaYen | — | `lib/wage-revision.ts` |
| <a id="wageimpactrow"></a>WageImpactRow | staffCode, name, currentWage, newWage, recentHours, monthlyDeltaYen | — | `lib/wage-revision.ts` |
| <a id="wagerevisionbatch"></a>WageRevisionBatch | newWage, effectiveFrom, staffCodes | — | `lib/wage-revision.ts` |

## 코드값 (열거형)

| 타입 | 값 | 소스 |
|---|---|---|
| <a id="boardpoststate"></a>BoardPostState | `掲載` / `掲載前` / `不可` | `lib/nanny-app-board.ts` |
| <a id="boardsetting"></a>BoardSetting | `通常` / `不可` / `即掲示` | `lib/nanny-app-board.ts` |
| <a id="boardstatelabel"></a>BoardStateLabel | `お仕事掲示板` / `即承諾` / `打診` | `lib/nanny-app-board.ts` |
| <a id="calendarorderkind"></a>CalendarOrderKind | `approach` / `confirmed` / `result-pending` / `result-done` | `lib/nanny-app-calendar.ts` |
| <a id="coursestatus"></a>CourseStatus | `completed` / `in_progress` / `available` / `locked` | `lib/mock-data-nanny-training.ts` |
| <a id="datefilterperiod"></a>DateFilterPeriod | `this-week` / `last-week` / `this-month` / `last-month` | `types/index.ts` |
| <a id="followupstatus"></a>FollowUpStatus | `not-started` / `in-progress` / `resolved` | `lib/nanny-rating-alert.ts` |
| <a id="funnelstage"></a>FunnelStage | `applied` / `screened` / `interview1` / `offered` / `debuted` / `retained_3m` / `retained_6m` / `retained_1y` | `lib/mock-data-recruiting.ts` |
| <a id="gradecode"></a>GradeCode | `N-1` / `N-2` / `N-3` / `SN-1` / `SN-2` / `SN-3` | `lib/worker-grade.ts` |
| <a id="gradetrack"></a>GradeTrack | `nanny` / `super` | `lib/worker-grade.ts` |
| <a id="lettermood"></a>LetterMood | `happy` / `playful` / `calm` / `grateful` | `types/index.ts` |
| <a id="nannycapabilitylevel"></a>NannyCapabilityLevel | `premium` / `standard` / `basic` | `types/index.ts` |
| <a id="nannynoticekind"></a>NannyNoticeKind | `confirmed` / `closed` / `released` / `deadline` / `received` / `coupon` / `changed` / `cancelled` / `withdrawn` | `lib/nanny-app-notice.ts` |
| <a id="nannyorderattribute"></a>NannyOrderAttribute | `overnight` | `lib/nanny-app-status.ts` |
| <a id="nannytabkey"></a>NannyTabKey | `home` / `calendar` / `work` / `direct` / `menu` | `lib/nanny-app-nav.ts` |
| <a id="nannyworksort"></a>NannyWorkSort | `deadline` / `date-asc` / `date-desc` / `walk` | `lib/nanny-work-list.ts` |
| <a id="offerresolution"></a>OfferResolution | `confirmed-by-me` / `confirmed-by-other` / `declined-by-me` / `released-by-cdn` / `withdrawn` / `withdrawn-by-change` | `lib/nanny-app-offer.ts` |
| <a id="offerurgency"></a>OfferUrgency | `expired` / `urgent` / `soon` / `normal` | `lib/nanny-app-offer.ts` |
| <a id="payoutemployment"></a>PayoutEmployment | `contractor` / `direct` | `lib/worker-engagement.ts` |
| <a id="payoutroute"></a>PayoutRoute | `accounting` / `human-resources` | `lib/worker-engagement.ts` |
| <a id="recruitchannel"></a>RecruitChannel | `主婦ジョブ` / `自社サイト` / `紹介` / `スカウト` / `リファラル` | `lib/mock-data-recruiting.ts` |
| <a id="retentionrisklevel"></a>RetentionRiskLevel | `critical` / `high` / `medium` / `low` / `safe` | `lib/mock-data-retention.ts` |
| <a id="tagcategory"></a>TagCategory | `skill` / `experience` / `quality` | `types/index.ts` |
| <a id="tagsource"></a>TagSource | `auto` / `manual` | `types/index.ts` |
| <a id="urgentstate"></a>UrgentState | `open` / `volunteered` / `confirmed` / `passed` | `lib/nanny-app-urgent.ts` |
| <a id="userrole"></a>UserRole | `nanny` / `admin` | `types/index.ts` |
| <a id="wagetargetgroup"></a>WageTargetGroup | `all` / `qualified` / `super-nanny` / `listed` | `lib/wage-revision.ts` |
| <a id="worksegmentkey"></a>WorkSegmentKey | `offers` / `board` / `urgent` / `orders` | `lib/nanny-app-nav.ts` |
