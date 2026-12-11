# 코드 카탈로그 — 내니·스태프 (ナニー/ワーカー)

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

- 코드 그룹 **46개** (열거형 28 · 상수 배열 2 · 인라인 16) · 라벨 있음 11 · DB CHECK 후보 있음 6

## 목록

| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |
|---|---|---|:-:|---|
| [BoardPostState](#boardpoststate) | 열거형 타입 | 掲載, 掲載前, 不可 |  | — |
| [BoardSetting](#boardsetting) | 열거형 타입 | 通常, 不可, 即掲示 |  | — |
| [BoardStateLabel](#boardstatelabel) | 열거형 타입 | お仕事掲示板, 即承諾, 打診 |  | — |
| [CalendarOrderKind](#calendarorderkind) | 열거형 타입 | approach, confirmed, result-pending, result-done |  | — |
| [CourseStatus](#coursestatus) | 열거형 타입 | completed, in_progress, available, locked | ○ | — |
| [DateFilterPeriod](#datefilterperiod) | 열거형 타입 | this-week, last-week, this-month, last-month | ○ | — |
| [FollowUpStatus](#followupstatus) | 열거형 타입 | not-started, in-progress, resolved | ○ | — |
| [FunnelStage](#funnelstage) | 열거형 타입 | applied, screened, interview1, offered, debuted, retained_3m … (8) | ○ | — |
| [GradeCode](#gradecode) | 열거형 타입 | N-1, N-2, N-3, SN-1, SN-2, SN-3 |  | — |
| [GradeTrack](#gradetrack) | 열거형 타입 | nanny, super |  | — |
| [LetterMood](#lettermood) | 열거형 타입 | happy, playful, calm, grateful | ○ | — |
| [NannyCapabilityLevel](#nannycapabilitylevel) | 열거형 타입 | premium, standard, basic |  | — |
| [NannyNoticeKind](#nannynoticekind) | 열거형 타입 | confirmed, closed, released, deadline, received, coupon … (9) |  | — |
| [NannyOrderAttribute](#nannyorderattribute) | 열거형 타입 | overnight |  | — |
| [NannyTabKey](#nannytabkey) | 열거형 타입 | home, calendar, work, direct, menu |  | — |
| [NannyWorkSort](#nannyworksort) | 열거형 타입 | deadline, date-asc, date-desc, walk | ○ | — |
| [OfferResolution](#offerresolution) | 열거형 타입 | confirmed-by-me, confirmed-by-other, declined-by-me, released-by-cdn, withdrawn, withdrawn-by-change |  | — |
| [OfferUrgency](#offerurgency) | 열거형 타입 | expired, urgent, soon, normal |  | — |
| [PayoutEmployment](#payoutemployment) | 열거형 타입 | contractor, direct | ○ | — |
| [PayoutRoute](#payoutroute) | 열거형 타입 | accounting, human-resources | ○ | — |
| [RecruitChannel](#recruitchannel) | 열거형 타입 | 主婦ジョブ, 自社サイト, 紹介, スカウト, リファラル |  | — |
| [RetentionRiskLevel](#retentionrisklevel) | 열거형 타입 | critical, high, medium, low, safe | ○ | — |
| [TagCategory](#tagcategory) | 열거형 타입 | skill, experience, quality |  | `letter_extractions.category` |
| [TagSource](#tagsource) | 열거형 타입 | auto, manual |  | `payment_applications.method` |
| [UrgentState](#urgentstate) | 열거형 타입 | open, volunteered, confirmed, passed |  | — |
| [UserRole](#userrole) | 열거형 타입 | nanny, admin |  | — |
| [WageTargetGroup](#wagetargetgroup) | 열거형 타입 | all, qualified, super-nanny, listed | ○ | — |
| [WorkSegmentKey](#worksegmentkey) | 열거형 타입 | offers, board, urgent, orders |  | — |
| [ADVANCE_KINDS](#advance-kinds) | 상수 배열 | 同行交通費, 代理買物, その他 |  | — |
| [DISASTER_STATUS_OPTIONS](#disaster-status-options) | 상수 배열 | 無事, 要支援, 連絡不可の可能性 |  | — |
| [Alert.type](#inline-alert-type) | 인라인(필드 직접 정의) | danger, warning, positive |  | — |
| [AssignedOrderAction.kind](#inline-assignedorderaction-kind) | 인라인(필드 직접 정의) | cancelled, returned, reported, report, direct, preparation |  | — |
| [BoardSearchFilters.sick](#inline-boardsearchfilters-sick) | 인라인(필드 직접 정의) | all, only, exclude |  | — |
| [CompanyNews.category](#inline-companynews-category) | 인라인(필드 직접 정의) | award, event, service, info | ○ | — |
| [KpiData.changeDirection](#inline-kpidata-changedirection) | 인라인(필드 직접 정의) | up, down |  | `cancellation_fee_rules.rounding` |
| [KpiData.color](#inline-kpidata-color) | 인라인(필드 직접 정의) | burgundy, error, warning, success |  | — |
| [Letter.ocrStatus](#inline-letter-ocrstatus) | 인라인(필드 직접 정의) | processed, processing, pending |  | `letters.ocr_status` |
| [NannyChildSummary.illustration](#inline-nannychildsummary-illustration) | 인라인(필드 직접 정의) | young, boy, girl, unknown |  | — |
| [NannyCourse.type](#inline-nannycourse-type) | 인라인(필드 직접 정의) | required, optional |  | — |
| [NannyResultEntry.status](#inline-nannyresultentry-status) | 인라인(필드 직접 정의) | draft, submitted |  | `work_records.status` |
| [NannyRetentionRisk.thanksTrend](#inline-nannyretentionrisk-thankstrend) | 인라인(필드 직접 정의) | up, flat, down |  | `cancellation_fee_rules.rounding` |
| [NannyRetentionRisk.tier](#inline-nannyretentionrisk-tier) | 인라인(필드 직접 정의) | premium, standard, basic |  | — |
| [NannyStrength.source](#inline-nannystrength-source) | 인라인(필드 직접 정의) | praise, self, roster |  | — |
| [NannyTab.badge](#inline-nannytab-badge) | 인라인(필드 직접 정의) | offers, notices |  | — |
| [OfferListFilters.people](#inline-offerlistfilters-people) | 인라인(필드 직접 정의) | , 1, 2, 3plus |  | — |
| [SelfRegistrationView.stationSource](#inline-selfregistrationview-stationsource) | 인라인(필드 직접 정의) | demo, self |  | — |

## 상세

<a id="boardpoststate"></a>

### BoardPostState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-board.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderStatusBoard](../data-catalog/03-order.md#orderstatusboard).boardState |

| 코드값 |
|---|
| `掲載` |
| `掲載前` |
| `不可` |

<a id="boardsetting"></a>

### BoardSetting

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-board.ts` |
| 값 수 | 3 |
| 사용 필드 | [OrderStatusBoard](../data-catalog/03-order.md#orderstatusboard).boardSetting |

| 코드값 |
|---|
| `通常` |
| `不可` |
| `即掲示` |

<a id="boardstatelabel"></a>

### BoardStateLabel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-board.ts` |
| 값 수 | 3 |
| 사용 필드 | [BoardItem](../data-catalog/02-nanny.md#boarditem).state |

| 코드값 |
|---|
| `お仕事掲示板` |
| `即承諾` |
| `打診` |

<a id="calendarorderkind"></a>

### CalendarOrderKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-calendar.ts` |
| 값 수 | 4 |
| 사용 필드 | [CalendarOrderItem](../data-catalog/02-nanny.md#calendarorderitem).kind |

| 코드값 |
|---|
| `approach` |
| `confirmed` |
| `result-pending` |
| `result-done` |

<a id="coursestatus"></a>

### CourseStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-nanny-training.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyCourse](../data-catalog/02-nanny.md#nannycourse).status |
| 라벨 맵 | `statusConfig` @ `pages/nanny/Training.tsx` |

| 코드값 | 표시명 (statusConfig) |
|---|---|
| `completed` | 修了 |
| `in_progress` | 受講中 |
| `available` | 受講可能 |
| `locked` | 準備中 |

<a id="datefilterperiod"></a>

### DateFilterPeriod

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 4 |
| 사용 필드 | [KpiDataSet](../data-catalog/02-nanny.md#kpidataset).period |
| 라벨 맵 | `periodLabels` @ `components/dashboard/DateFilter.tsx` |

| 코드값 | 표시명 (periodLabels) |
|---|---|
| `this-week` | 今週 |
| `last-week` | 先週 |
| `this-month` | 今月 |
| `last-month` | 先月 |

<a id="followupstatus"></a>

### FollowUpStatus

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-rating-alert.ts` |
| 값 수 | 3 |
| 사용 필드 | [CooSysOrder](../data-catalog/03-order.md#coosysorder).nannyFollowUpStatus, [OrderOverlay](../data-catalog/03-order.md#orderoverlay).nannyFollowUp |
| 라벨 맵 | `FOLLOW_UP_STATUS_LABEL` @ `lib/nanny-rating-alert.ts` |

| 코드값 | 표시명 (FOLLOW_UP_STATUS_LABEL) |
|---|---|
| `not-started` | 未着手 |
| `in-progress` | 対応中 |
| `resolved` | 解消 |

<a id="funnelstage"></a>

### FunnelStage

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 값 수 | 8 |
| 사용 필드 | [Applicant](../data-catalog/02-nanny.md#applicant).currentStage |
| 라벨 맵 | `stageLabel` @ `pages/dx/Recruiting.tsx` |

| 코드값 | 표시명 (stageLabel) |
|---|---|
| `applied` | 応募 |
| `screened` | 書類通過 |
| `interview1` | 面接 |
| `offered` | 内定 |
| `debuted` | デビュー |
| `retained_3m` | 3ヶ月継続 |
| `retained_6m` | 6ヶ月継続 |
| `retained_1y` | 1年継続 |

<a id="gradecode"></a>

### GradeCode

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/worker-grade.ts` |
| 값 수 | 6 |
| 사용 필드 | [GradeStep](../data-catalog/02-nanny.md#gradestep).code |

| 코드값 |
|---|
| `N-1` |
| `N-2` |
| `N-3` |
| `SN-1` |
| `SN-2` |
| `SN-3` |

<a id="gradetrack"></a>

### GradeTrack

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/worker-grade.ts` |
| 값 수 | 2 |
| 사용 필드 | [GradeStep](../data-catalog/02-nanny.md#gradestep).track |

| 코드값 |
|---|
| `nanny` |
| `super` |

<a id="lettermood"></a>

### LetterMood

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 4 |
| 사용 필드 | [Letter](../data-catalog/02-nanny.md#letter).mood |
| 라벨 맵 | `moodEmoji` @ `components/profile/LetterGrid.tsx`<br>`MOOD_EMOJI` @ `pages/admin/Dashboard.tsx`<br>`moodConfig` @ `pages/nanny/LetterDetail.tsx` |

| 코드값 | 표시명 (moodEmoji) | MOOD_EMOJI | moodConfig |
|---|---|---|---|
| `happy` | 😊 | 😊 | 楽しい雰囲気 |
| `playful` | 🎈 | 🎈 | 元気な様子 |
| `calm` | 🌿 | 🌿 | 穏やかな時間 |
| `grateful` | 💖 | 💖 | 感謝の言葉 |

<a id="nannycapabilitylevel"></a>

### NannyCapabilityLevel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyProfile](../data-catalog/02-nanny.md#nannyprofile).role |

| 코드값 |
|---|
| `premium` |
| `standard` |
| `basic` |

<a id="nannynoticekind"></a>

### NannyNoticeKind

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-notice.ts` |
| 값 수 | 9 |
| 사용 필드 | [NannyNotice](../data-catalog/02-nanny.md#nannynotice).kind |

| 코드값 |
|---|
| `confirmed` |
| `closed` |
| `released` |
| `deadline` |
| `received` |
| `coupon` |
| `changed` |
| `cancelled` |
| `withdrawn` |

<a id="nannyorderattribute"></a>

### NannyOrderAttribute

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-status.ts` |
| 값 수 | 1 |

| 코드값 |
|---|
| `overnight` |

<a id="nannytabkey"></a>

### NannyTabKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-nav.ts` |
| 값 수 | 5 |
| 사용 필드 | [NannyTab](../data-catalog/02-nanny.md#nannytab).key |

| 코드값 |
|---|
| `home` |
| `calendar` |
| `work` |
| `direct` |
| `menu` |

<a id="nannyworksort"></a>

### NannyWorkSort

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-work-list.ts` |
| 값 수 | 4 |
| 라벨 맵 | `NANNY_WORK_SORT_LABELS` @ `lib/nanny-work-list.ts` |

| 코드값 | 표시명 (NANNY_WORK_SORT_LABELS) |
|---|---|
| `deadline` | 返答期限が近い順 |
| `date-asc` | お仕事の日付が近い順 |
| `date-desc` | お仕事の日付が遠い順 |
| `walk` | 訪問先の駅から徒歩が短い順 |

<a id="offerresolution"></a>

### OfferResolution

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-offer.ts` |
| 값 수 | 6 |
| 사용 필드 | [ResolvedOffer](../data-catalog/02-nanny.md#resolvedoffer).resolution |

| 코드값 |
|---|
| `confirmed-by-me` |
| `confirmed-by-other` |
| `declined-by-me` |
| `released-by-cdn` |
| `withdrawn` |
| `withdrawn-by-change` |

<a id="offerurgency"></a>

### OfferUrgency

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-offer.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyOffer](../data-catalog/02-nanny.md#nannyoffer).urgency |

| 코드값 |
|---|
| `expired` |
| `urgent` |
| `soon` |
| `normal` |

<a id="payoutemployment"></a>

### PayoutEmployment

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/worker-engagement.ts` |
| 값 수 | 2 |
| 사용 필드 | [PayoutSummaryRow](../data-catalog/05-billing.md#payoutsummaryrow).employment |
| 라벨 맵 | `PAYOUT_EMPLOYMENT_LABEL` @ `lib/payout-summary.ts` |

| 코드값 | 표시명 (PAYOUT_EMPLOYMENT_LABEL) |
|---|---|
| `contractor` | 業務委託 |
| `direct` | 直接雇用 |

<a id="payoutroute"></a>

### PayoutRoute

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/worker-engagement.ts` |
| 값 수 | 2 |
| 사용 필드 | [PayoutSummaryRow](../data-catalog/05-billing.md#payoutsummaryrow).route, [PayoutMonthTotals](../data-catalog/05-billing.md#payoutmonthtotals).byRoute |
| 라벨 맵 | `PAYOUT_ROUTE_LABEL` @ `lib/payout-summary.ts` |

| 코드값 | 표시명 (PAYOUT_ROUTE_LABEL) |
|---|---|
| `accounting` | 経理（振込） |
| `human-resources` | 人事（給与） |

<a id="recruitchannel"></a>

### RecruitChannel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-recruiting.ts` |
| 값 수 | 5 |
| 사용 필드 | [Applicant](../data-catalog/02-nanny.md#applicant).channel, [ChannelStats](../data-catalog/02-nanny.md#channelstats).channel |

| 코드값 |
|---|
| `主婦ジョブ` |
| `自社サイト` |
| `紹介` |
| `スカウト` |
| `リファラル` |

<a id="retentionrisklevel"></a>

### RetentionRiskLevel

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/mock-data-retention.ts` |
| 값 수 | 5 |
| 사용 필드 | [NannyRetentionRisk](../data-catalog/02-nanny.md#nannyretentionrisk).riskLevel |
| 라벨 맵 | `RISK_LEVEL_CONFIG` @ `lib/mock-data-retention.ts` |

| 코드값 | 표시명 (RISK_LEVEL_CONFIG) |
|---|---|
| `critical` | 🔴 緊急 |
| `high` | 🟠 高 |
| `medium` | 🟡 中 |
| `low` | 🟢 低 |
| `safe` | ✅ 安定 |

<a id="tagcategory"></a>

### TagCategory

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 3 |
| 사용 필드 | [SkillTag](../data-catalog/02-nanny.md#skilltag).category |
| 차기 DB CHECK 후보 (추정) | `letter_extractions.category` (タグ分類区分) — 일치 3/3, 유사도 1 |

| 코드값 | DB(letter_extractions.category) |
|---|---|
| `skill` | ○ |
| `experience` | ○ |
| `quality` | ○ |

<a id="tagsource"></a>

### TagSource

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 2 |
| 사용 필드 | [SkillTag](../data-catalog/02-nanny.md#skilltag).source |
| 차기 DB CHECK 후보 (추정) | `payment_applications.method` (充当方法) — 일치 2/2, 유사도 1<br>`accounting_export_lines.mapping_method` (科目付与方法) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(payment_applications.method) |
|---|---|
| `auto` | ○ |
| `manual` | ○ |

<a id="urgentstate"></a>

### UrgentState

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-urgent.ts` |
| 값 수 | 4 |
| 사용 필드 | [UrgentItem](../data-catalog/02-nanny.md#urgentitem).state |

| 코드값 |
|---|
| `open` |
| `volunteered` |
| `confirmed` |
| `passed` |

<a id="userrole"></a>

### UserRole

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 2 |

| 코드값 |
|---|
| `nanny` |
| `admin` |

<a id="wagetargetgroup"></a>

### WageTargetGroup

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/wage-revision.ts` |
| 값 수 | 4 |
| 라벨 맵 | `WAGE_TARGET_GROUP_LABEL` @ `lib/wage-revision.ts` |

| 코드값 | 표시명 (WAGE_TARGET_GROUP_LABEL) |
|---|---|
| `all` | 全員 |
| `qualified` | 資格取得者（保育士） |
| `super-nanny` | スーパーナニー |
| `listed` | スタッフCD指定（CSV取込） |

<a id="worksegmentkey"></a>

### WorkSegmentKey

| 항목 | 내용 |
|---|---|
| 종류 | 열거형 타입 |
| 소스 | `frontend/src/lib/nanny-app-nav.ts` |
| 값 수 | 4 |
| 사용 필드 | [WorkSegment](../data-catalog/02-nanny.md#worksegment).key |

| 코드값 |
|---|
| `offers` |
| `board` |
| `urgent` |
| `orders` |

<a id="advance-kinds"></a>

### ADVANCE_KINDS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/nanny-app-result.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `同行交通費` |
| `代理買物` |
| `その他` |

<a id="disaster-status-options"></a>

### DISASTER_STATUS_OPTIONS

| 항목 | 내용 |
|---|---|
| 종류 | 상수 배열 |
| 소스 | `frontend/src/lib/nanny-disaster.ts` |
| 값 수 | 3 |

| 코드값 |
|---|
| `無事` |
| `要支援` |
| `連絡不可の可能性` |

<a id="inline-alert-type"></a>

### Alert.type

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 3 |
| 사용 필드 | [Alert](../data-catalog/02-nanny.md#alert).type |

| 코드값 |
|---|
| `danger` |
| `warning` |
| `positive` |

<a id="inline-assignedorderaction-kind"></a>

### AssignedOrderAction.kind

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-order-detail.ts` |
| 값 수 | 6 |
| 사용 필드 | [AssignedOrderAction](../data-catalog/02-nanny.md#assignedorderaction).kind |

| 코드값 |
|---|
| `cancelled` |
| `returned` |
| `reported` |
| `report` |
| `direct` |
| `preparation` |

<a id="inline-boardsearchfilters-sick"></a>

### BoardSearchFilters.sick

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-board-search.ts` |
| 값 수 | 3 |
| 사용 필드 | [BoardSearchFilters](../data-catalog/02-nanny.md#boardsearchfilters).sick, [OfferListFilters](../data-catalog/02-nanny.md#offerlistfilters).sick |

| 코드값 |
|---|
| `all` |
| `only` |
| `exclude` |

<a id="inline-companynews-category"></a>

### CompanyNews.category

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data.ts` |
| 값 수 | 4 |
| 사용 필드 | [CompanyNews](../data-catalog/02-nanny.md#companynews).category |
| 라벨 맵 | `CATEGORY_LABEL` @ `components/nanny/NannyCompanyNews.tsx` |

| 코드값 | 표시명 (CATEGORY_LABEL) |
|---|---|
| `award` | 表彰 |
| `event` | イベント |
| `service` | サービス |
| `info` | ご案内 |

<a id="inline-kpidata-changedirection"></a>

### KpiData.changeDirection

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 2 |
| 사용 필드 | [KpiData](../data-catalog/02-nanny.md#kpidata).changeDirection |
| 차기 DB CHECK 후보 (추정) | `cancellation_fee_rules.rounding` (端数処理方法) — 일치 2/3, 유사도 0.67<br>`prices.rounding` (端数処理方法) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(cancellation_fee_rules.rounding) |
|---|---|
| `up` | ○ |
| `down` | ○ |

DB에만 있는 값: `half_up`

<a id="inline-kpidata-color"></a>

### KpiData.color

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 4 |
| 사용 필드 | [KpiData](../data-catalog/02-nanny.md#kpidata).color |

| 코드값 |
|---|
| `burgundy` |
| `error` |
| `warning` |
| `success` |

<a id="inline-letter-ocrstatus"></a>

### Letter.ocrStatus

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/types/index.ts` |
| 값 수 | 3 |
| 사용 필드 | [Letter](../data-catalog/02-nanny.md#letter).ocrStatus |
| 차기 DB CHECK 후보 (추정) | `letters.ocr_status` (OCR状態 [仮置き]) — 일치 3/4, 유사도 0.75 |

| 코드값 | DB(letters.ocr_status) |
|---|---|
| `processed` | ○ |
| `processing` | ○ |
| `pending` | ○ |

DB에만 있는 값: `failed`

<a id="inline-nannychildsummary-illustration"></a>

### NannyChildSummary.illustration

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-work-summary.ts` |
| 값 수 | 4 |
| 사용 필드 | [NannyChildSummary](../data-catalog/02-nanny.md#nannychildsummary).illustration |

| 코드값 |
|---|
| `young` |
| `boy` |
| `girl` |
| `unknown` |

<a id="inline-nannycourse-type"></a>

### NannyCourse.type

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-nanny-training.ts` |
| 값 수 | 2 |
| 사용 필드 | [NannyCourse](../data-catalog/02-nanny.md#nannycourse).type |

| 코드값 |
|---|
| `required` |
| `optional` |

<a id="inline-nannyresultentry-status"></a>

### NannyResultEntry.status

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-app-result.ts` |
| 값 수 | 2 |
| 사용 필드 | [NannyResultEntry](../data-catalog/02-nanny.md#nannyresultentry).status |
| 차기 DB CHECK 후보 (추정) | `work_records.status` (状態) — 일치 2/3, 유사도 0.67 |

| 코드값 | DB(work_records.status) |
|---|---|
| `draft` | ○ |
| `submitted` | ○ |

DB에만 있는 값: `confirmed`

<a id="inline-nannyretentionrisk-thankstrend"></a>

### NannyRetentionRisk.thanksTrend

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-retention.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyRetentionRisk](../data-catalog/02-nanny.md#nannyretentionrisk).thanksTrend |
| 차기 DB CHECK 후보 (추정) | `cancellation_fee_rules.rounding` (端数処理方法) — 일치 2/3, 유사도 0.5<br>`prices.rounding` (端数処理方法) — 일치 2/3, 유사도 0.5 |

| 코드값 | DB(cancellation_fee_rules.rounding) |
|---|---|
| `up` | ○ |
| `flat` | — |
| `down` | ○ |

DB에만 있는 값: `half_up`

<a id="inline-nannyretentionrisk-tier"></a>

### NannyRetentionRisk.tier

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/mock-data-retention.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyRetentionRisk](../data-catalog/02-nanny.md#nannyretentionrisk).tier |

| 코드값 |
|---|
| `premium` |
| `standard` |
| `basic` |

<a id="inline-nannystrength-source"></a>

### NannyStrength.source

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-strengths.ts` |
| 값 수 | 3 |
| 사용 필드 | [NannyStrength](../data-catalog/02-nanny.md#nannystrength).source |

| 코드값 |
|---|
| `praise` |
| `self` |
| `roster` |

<a id="inline-nannytab-badge"></a>

### NannyTab.badge

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-app-nav.ts` |
| 값 수 | 2 |
| 사용 필드 | [NannyTab](../data-catalog/02-nanny.md#nannytab).badge |

| 코드값 |
|---|
| `offers` |
| `notices` |

<a id="inline-offerlistfilters-people"></a>

### OfferListFilters.people

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-work-list.ts` |
| 값 수 | 4 |
| 사용 필드 | [OfferListFilters](../data-catalog/02-nanny.md#offerlistfilters).people |

| 코드값 |
|---|
| `` |
| `1` |
| `2` |
| `3plus` |

<a id="inline-selfregistrationview-stationsource"></a>

### SelfRegistrationView.stationSource

| 항목 | 내용 |
|---|---|
| 종류 | 인라인(필드 직접 정의) |
| 소스 | `frontend/src/lib/nanny-self-registration.ts` |
| 값 수 | 2 |
| 사용 필드 | [SelfRegistrationView](../data-catalog/02-nanny.md#selfregistrationview).stationSource, [NannyTravelProfile](../data-catalog/02-nanny.md#nannytravelprofile).source |

| 코드값 |
|---|
| `demo` |
| `self` |
