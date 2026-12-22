# ナニー管理 — AdminNannies

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/nannies` |
| 화면 파일 | `pages/admin/Nannies.tsx` (`AdminNannies`) |
| 포함 파일 | 화면·컴포넌트 20개, 3,530줄 |

## 화면 개요

시터(ナニー) 명부를 조건으로 찾고, 상세 패널에서 기본정보·자격·스킬·성장·고객 평가·대화를 확인하며 운영 플래그·메모·Thanks·보수 랭크 승격 신청을 다루는 관리자 화면. 별도 탭에서 다음 달 근무 불가(NG) 등록 현황을 관리한다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 공개 프로필 초회 신청 대기열 「公開プロフィールの初回申請」 | [`useNannyPublicProfileStore.profiles`](../../data-catalog/10-stores.md#nannypublicprofilestate)의 `initialReview`(`status`, `version`, `submittedAt`, `content.intro`, `content.policy`, `content.strengths`) | 표시·변경: 심사 중(`pending`) 신청 건수를 보여 주고, 열면 신청 내용을 확인해 승인·공개하거나 반려한다. |
| 조건 검색·시터 상담 (`NannyConsultationSearch`) | [`ConsultationCriteria`](../../data-catalog/07-communication.md#consultationcriteria)([`EMPTY_CRITERIA`](../../data-catalog/11-datasets.md)가 초기값), `useOperationalOrders`의 [`CooSysOrder`](../../data-catalog/03-order.md#coosysorder), [`useNannyAvailabilityStore.entries`](../../data-catalog/10-stores.md#nannyavailabilitystate), [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`useNannyFlagsStore.dashinStop`](../../data-catalog/10-stores.md#nannyflagsstate), [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md) | 필터·입력: 문장으로 쓴 조건을 해석하거나 날짜·월령·필요 자격 등을 직접 넣어, 시터마다 조건 일치 여부와 불일치 이유를 평가한다. 후보를 골라 상담 메모와 함께 저장하거나 오더 작성으로 넘긴다. 관리 항목(이름·코드 등) 검색 입력도 이 안에 들어간다. |
| 집계 카드 「全体」「稼働中」「待機中」「休業中」「平均ランク」 | `useNannies`가 돌려주는 [`AdminNanny`](../../data-catalog/03-order.md#adminnanny) 목록의 [`AdminNanny.status`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.rank`](../../data-catalog/03-order.md#adminnanny) | 집계: 상태별 인원과 랭크 평균을 계산한다. |
| 시터 목록 표 「ナニー一覧」 탭 | [`AdminNanny.staffCode`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.employeeId`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.name`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.nameKana`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.employeeType`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.rank`](../../data-catalog/03-order.md#adminnanny)(`formatNannyRankLabel`), [`AdminNanny.yearsOfService`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.nearestStation`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.lineName`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.hourlyRate`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.rating`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.totalVisits`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.trainingCompletion`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.completionRate`](../../data-catalog/03-order.md#adminnanny), [`useNannySignStore.nannySigns`](../../data-catalog/10-stores.md), [`useNannyFlagsStore.debutSupport`](../../data-catalog/10-stores.md#nannyflagsstate) | 표시: 「氏名」「雇用・稼働」「ランク」「最寄駅」「時給」「評価」「訪問」「研修」「AI」「操作」 열을 보여 준다. 충실도 50% 미만이면 「充実度低」, 방문 30회 미만이면 「新人」 배지를 단다. 행마다 상세 열기, 캘린더 이동, 데뷔 지원 토글이 있다. |
| 시터 상세 패널 「ナニー詳細」 헤더 | [`AdminNanny.staffCode`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.employeeId`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.joinedDate`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.branch`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.rank`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.status`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.autoMatchingEnabled`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.acceptsSickChild`](../../data-catalog/03-order.md#adminnanny), 보낸 Thanks 수([`mockThanksMessages`](../../data-catalog/11-datasets.md) + [`useSentThanksStore.sent`](../../data-catalog/10-stores.md#sentthanksstate)) | 표시: 시터 식별 정보와 상태 배지(「自動マッチ」「病児対応」), Thanks 보낸 횟수를 보여 준다. |
| 「概要」 탭 | [`AdminNanny`](../../data-catalog/03-order.md#adminnanny)(`businessCategory`, `hourlyRate` 등), 「初稼働日（導出）」([`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) + [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)로 구한 첫 유급 근무일), 보수 랭크 `grade`(`cumulativePaidHours`, [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate)의 승인된 랭크), 「直近の案件」(`nannyRecentClients`: [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) + [`useMemberOrderStore.orders`](../../data-catalog/10-stores.md#memberorderstate)), [`useNannyMemoStore.memos`](../../data-catalog/10-stores.md#nannymemostate), [`useNannyFlagsStore.dashinStop`](../../data-catalog/10-stores.md#nannyflagsstate)/`directStop`/`directStopLog`, 「スタッフ記号」([`useNannySignStore.nannySigns`](../../data-catalog/10-stores.md)) | 표시·변경: 「基本情報」「連絡先」「住所」「緊急連絡・本人情報」「勤務可能エリア」「勤務形態」, 최근 12개월 누적 가동 시간과 다음 랭크까지 남은 시간을 보여 준다. 메모 추가·삭제, 스태프 기호 입력, 「設定フラグ」(派遣 정지·Direct 정지)를 여기서 바꾼다. |
| 「資格・経歴」 탭 | [`AdminNanny.qualifications`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.experiences`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.technicalSkills`](../../data-catalog/03-order.md#adminnanny), 본인 앱 등록 내용([`useNannyPersonalProfileStore.profiles`](../../data-catalog/10-stores.md), [`useNannyTravelStore.profiles`](../../data-catalog/10-stores.md)를 `selfRegistrationView`로 합침), [`useConsentStore.records`](../../data-catalog/10-stores.md#consentstate)(시터 초회 동의) | 표시: 「保有資格」「経験」「技術スキル」와 「本人がアプリで登録した内容」(경험·자격·스킬·이동 가능 역, 갱신 일시), 「初回同意」(동의일·판·AI 이용 가부), 「特記事項」을 보여 준다. |
| 「スキル分析」「成長推移」 탭 | [`AdminNanny.skills`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.rating`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.completionRate`](../../data-catalog/03-order.md#adminnanny), 스킬 출처 구분(`skillTagTiers`: 본인 등록/코디네이터 등록) | 표시: 스킬 레이더와 스킬 확충 제안, 성장 추이를 보여 준다. |
| 「お客様の声」 탭 | [`mockVoices`](../../data-catalog/11-datasets.md)(`clientName`, `date`, `rating`, `comment`) | 표시: 고객 평가 목록을 보여 준다. |
| 「会話」 탭 | [`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate)의 Direct 메시지를 `summarizeDirectThreads`로 묶은 스레드(`odrno`, `relatedClientName`, `relatedDate`, `count`, `latest`), [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate)(회원 쪽 Direct 정지) | 표시: 이 시터와 회원 사이의 오더별 Direct 대화 스레드를 보여 준다. |
| Thanks 송신 「Thanks 送信」/「送信済み」 | [`THANKS_TEMPLATES`](../../data-catalog/11-datasets.md)(운영자용), [`ThanksMessage`](../../data-catalog/07-communication.md#thanksmessage), [`useSentThanksStore.sent`](../../data-catalog/10-stores.md#sentthanksstate) | 입력·변경: 템플릿을 골라 시터에게 Thanks를 보내고, 보낸 목록을 보여 준다. |
| 「翌月の NG 登録」 탭 | [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md), [`useNannyAvailabilityStore.entries`](../../data-catalog/10-stores.md#nannyavailabilitystate)(`nextMonthNgRegistrationList`), [`useNannyNgNudgeStore.records`](../../data-catalog/10-stores.md#nannyngnudgestate) | 집계·변경: 다음 달 NG를 등록한 날 수와 미등록 인원, 마감일 경과 여부를 보여 주고, 미등록 시터에게 연락한 기록(「声掛けを記録」)을 남긴다. |

## 검색·필터 조건

- 「氏名・スキル」: [`AdminNanny.name`](../../data-catalog/03-order.md#adminnanny) 또는 [`AdminNanny.skills`](../../data-catalog/03-order.md#adminnanny) 부분 일치
- 「フリガナ」: [`AdminNanny.nameKana`](../../data-catalog/03-order.md#adminnanny)
- 「スタッフコード」: [`AdminNanny.staffCode`](../../data-catalog/03-order.md#adminnanny)
- 「従業員ID」: [`AdminNanny.employeeId`](../../data-catalog/03-order.md#adminnanny)
- 「最寄駅」「沿線」: [`AdminNanny.nearestStation`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.lineName`](../../data-catalog/03-order.md#adminnanny)
- 「時給(以下)」: [`AdminNanny.hourlyRate`](../../data-catalog/03-order.md#adminnanny) 상한
- 「ランク(以上)」: [`AdminNanny.rank`](../../data-catalog/03-order.md#adminnanny) 하한
- 「雇用形態」: [`AdminNanny.employeeType`](../../data-catalog/03-order.md#adminnanny)
- 「稼働状況」: 기본 「稼働のみ」([`AdminNanny.status`](../../data-catalog/03-order.md#adminnanny) = active)
- 「自動マッチ」: [`AdminNanny.autoMatchingEnabled`](../../data-catalog/03-order.md#adminnanny), 병아 대응 [`AdminNanny.acceptsSickChild`](../../data-catalog/03-order.md#adminnanny)
- 「資格1」「資格2 (AND)」「経験1」「経験2 (AND)」「技術1」「技術2 (AND)」: [`AdminNanny.qualifications`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.experiences`](../../data-catalog/03-order.md#adminnanny), [`AdminNanny.technicalSkills`](../../data-catalog/03-order.md#adminnanny)
- 상담 조건([`ConsultationCriteria`](../../data-catalog/07-communication.md#consultationcriteria)): 날짜·기간, 월령(0~216개월), 필요 자격, 신생아·야간 등 선호, 「条件不一致の理由も見る」

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 데뷔 지원 토글 (목록 행) | [`useNannyFlagsStore.setDebutSupport`](../../data-catalog/10-stores.md#nannyflagsstate)로 데뷔 지원 여부를 바꾼다 |
| 캘린더 아이콘 (목록 행) | 데이터 변경 없음. `/admin/nannies/<employeeUid>/calendar`로 이동 |
| 派遣 정지 토글 (「設定フラグ」) | [`useNannyFlagsStore.setDashinStop`](../../data-catalog/10-stores.md#nannyflagsstate) / `clearDashinStop` |
| Direct 정지 / 재개 (「設定フラグ」) | [`useNannyFlagsStore.setDirectStop`](../../data-catalog/10-stores.md#nannyflagsstate) / `clearDirectStop`, 이력은 `directStopLog` |
| メモ 追加 / ✕ | [`useNannyMemoStore.addMemo`](../../data-catalog/10-stores.md#nannymemostate) / `deleteMemo` |
| スタッフ記号 입력 | [`useNannySignStore.setNannySign`](../../data-catalog/10-stores.md) |
| 보수 랭크 승격 신청 (누적 시간 도달 시) | [`useBizApprovalStore.submit`](../../data-catalog/10-stores.md#bizapprovalstate)로 `nanny-wage` 종류의 「ランク」 변경 승인 요청을 낸다. 승인 대기 중이면 「（昇格 承認待ち）」 표시 |
| Thanks 送信 | `SendThanksModal`에서 보내면 [`useSentThanksStore.send`](../../data-catalog/10-stores.md#sentthanksstate)로 기록한다 |
| 申請内容を承認・公開（デモ）/ 差し戻す（デモ） | [`useNannyPublicProfileStore`](../../data-catalog/10-stores.md#nannypublicprofilestate)의 `approveInitial` / `returnInitial`(반려 이유 포함) |
| 声掛けを記録 | [`useNannyNgNudgeStore.add`](../../data-catalog/10-stores.md#nannyngnudgestate)로 대상 월·연락한 사람·일시를 기록한다(시터에게 보내지 않음) |
| この条件で検索 / 相談を保存 / 候補と条件をオーダー入力へ引き継ぐ | 상담 조건·선택 후보·메모를 `sessionStorage`(`nanny-consultation`)에 저장하고, 인계 시 `/admin/orders/new?consultation=1`로 이동해 오더 입력에서 이어 쓴다 |
| CSV ダウンロード | 저장하지 않음(목업 안내만 표시) |

## 목업 특이사항

- 목록은 `useNannies`가 300ms 지연 뒤 [`mockAdminNannies`](../../data-catalog/11-datasets.md)를 돌려주는 목업이고, 모든 조건을 화면에서 거른다. 상담 검색은 [`COOSYS_NANNIES`](../../data-catalog/11-datasets.md)를 별도로 같은 조건으로 걸러 후보 코드를 만든다. 실제로는 목록용 [`AdminNanny`](../../data-catalog/03-order.md#adminnanny)와 마스터 [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny)를 하나의 시터 모델·검색 API로 합쳐야 한다.
- 초가동일, 누적 유급 가동 시간, 보수 랭크 도달, 최근 고객, Direct 스레드를 모두 화면에서 [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md)와 오버레이를 합쳐 계산한다. 실제로는 실적 데이터 기반 서버 집계가 필요하다.
- 「スキルレーダー」 값은 특정 스킬 보유 여부로 90/30 등 고정값을 넣고 평가·충실도에서 환산한다. 「AI 育成提案」「AI フィードバック分析」 문구와 「お客様の声」([`mockVoices`](../../data-catalog/11-datasets.md))는 하드코딩이다.
- 목록의 나이 표시(`fakeAge`)와 「AI」 점수(`aiScore`)는 화면 안 임시 계산 함수로, 실제 데이터가 아니다.
- 공개 프로필 심사는 「このブラウザー内の申請デモ」로, 실제 심사 권한·접수와 연결되어 있지 않다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 17개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | admin/NannyNgRegistrationTab, admin/NannyPublicProfileReview, admin/SendThanksModal 외 1 |
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `submit` | 화면 본체 |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | 화면 본체 |
| [`useConsentStore`](../../data-catalog/10-stores.md#consentstate) | `records` | — | 화면 본체 |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | 화면 본체 |
| [`useNannyAvailabilityStore`](../../data-catalog/10-stores.md#nannyavailabilitystate) | `entries` | — | admin/NannyConsultationSearch, admin/NannyNgRegistrationTab, admin/NannyProfileButton |
| [`useNannyFlagsStore`](../../data-catalog/10-stores.md#nannyflagsstate) | `dashinStop`, `debutSupport`, `directStop`, `directStopLog` | `clearDashinStop`, `clearDirectStop`, `setDashinStop`, `setDebutSupport`, `setDirectStop` | admin/NannyConsultationSearch, 화면 본체 |
| [`useNannyMemoStore`](../../data-catalog/10-stores.md#nannymemostate) | `memos` | `addMemo`, `deleteMemo` | 화면 본체 |
| [`useNannyNgNudgeStore`](../../data-catalog/10-stores.md#nannyngnudgestate) | `records` | `add` | admin/NannyNgRegistrationTab |
| [`useNannyPersonalProfileStore`](../../data-catalog/10-stores.md) | `profiles` | — | 화면 본체 |
| [`useNannyPublicProfileStore`](../../data-catalog/10-stores.md#nannypublicprofilestate) | `profiles` | `setState` | admin/NannyPublicProfileReview |
| [`useNannySignStore`](../../data-catalog/10-stores.md) | `nannySigns`, `setNannySign` | — | 화면 본체 |
| [`useNannyTravelStore`](../../data-catalog/10-stores.md) | `profiles` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | admin/NannyConsultationSearch, 화면 본체 |
| [`useSentThanksStore`](../../data-catalog/10-stores.md#sentthanksstate) | `sent` | `send` | 화면 본체 |
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

데이터 hook·lib 안에서만 쓰는 store: [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate), [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate), [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate)

### 데이터 hook 3개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | admin/NannyProfileButton |
| `useNannies` | `hooks/data/useNannies.ts` | admin/NannyProfileButton, 화면 본체 |
| `useOperationalOrders` | `hooks/data/useOperationalOrders.ts` | admin/NannyConsultationSearch |

### 엔티티·타입 6개

[`AdminNanny`](../../data-catalog/03-order.md#adminnanny) · [`ConsultationCriteria`](../../data-catalog/07-communication.md#consultationcriteria) · [`HoverCardPosition`](../../data-catalog/09-system.md#hovercardposition) · [`NannyRecentPhoto`](../../data-catalog/02-nanny.md#nannyrecentphoto) · [`ThanksMessage`](../../data-catalog/07-communication.md#thanksmessage) · [`ThanksSender`](../../data-catalog/07-communication.md#thankssender)

### 목업 레코드 데이터 25개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `ADMIN_MANAGED_NANNY_BASE` | 7 | [`CooSysNanny`](../../data-catalog/03-order.md#coosysnanny) | 직접 | `lib/mock-data-admin.ts` |
| `GRADE_LADDER` | 6 | [`GradeStep`](../../data-catalog/02-nanny.md#gradestep) | lib | `lib/worker-grade.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `mockAdminClients` | 7 | [`AdminClient`](../../data-catalog/03-order.md#adminclient) | lib | `lib/mock-data-admin.ts` |
| `mockAdminVoices` | 6 | [`AdminVoice`](../../data-catalog/03-order.md#adminvoice) | lib | `lib/mock-data-admin.ts` |
| `mockAlerts` | 3 | [`Alert`](../../data-catalog/02-nanny.md#alert) | lib | `lib/mock-data.ts` |
| `mockApprovedTestimonials` | 4 | [`ApprovedTestimonial`](../../data-catalog/03-order.md#approvedtestimonial) | lib | `lib/mock-data-admin.ts` |
| `mockCompanyNews` | 4 | [`CompanyNews`](../../data-catalog/02-nanny.md#companynews) | lib | `lib/mock-data.ts` |
| `mockDonutData` | 4 | [`DonutSegment`](../../data-catalog/02-nanny.md#donutsegment) | lib | `lib/mock-data.ts` |
| `mockEnrichedVoices` | 9 | [`EnrichedVoice`](../../data-catalog/03-order.md#enrichedvoice) | lib | `lib/mock-data-admin.ts` |
| `mockKpiData` | 4 | [`KpiData`](../../data-catalog/02-nanny.md#kpidata) | lib | `lib/mock-data.ts` |
| `mockLetters` | 5 | [`Letter`](../../data-catalog/02-nanny.md#letter) | lib | `lib/mock-data.ts` |
| `mockOrders` | 8 | [`MatchingOrder`](../../data-catalog/03-order.md#matchingorder) | lib | `lib/mock-data-admin.ts` |
| `mockPublishedContent` | 4 | [`PublishedContent`](../../data-catalog/03-order.md#publishedcontent) | lib | `lib/mock-data-admin.ts` |
| `mockThanksMessages` | 24 | [`ThanksMessage`](../../data-catalog/07-communication.md#thanksmessage) | 직접 | `lib/mock-data-thanks.ts` |
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |
| `mockVoices` | 3 | [`CustomerVoice`](../../data-catalog/02-nanny.md#customervoice) | 직접 | `lib/mock-data.ts` |
| `mockWeeklyChart` | 12 | [`ChartDataPoint`](../../data-catalog/02-nanny.md#chartdatapoint) | lib | `lib/mock-data.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `NANNY_APP_SEED_NG` | 3 | [`NannyNgEntry`](../../data-catalog/02-nanny.md#nannyngentry) | lib | `lib/mock-data-nanny-app.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `SERVICE_CATEGORIES` | 4 | [`ServiceCategoryRow`](../../data-catalog/06-master.md#servicecategoryrow) | lib | `lib/service-catalog.ts` |
| `THANKS_TEMPLATES` | 9 | [`ThanksTemplate`](../../data-catalog/07-communication.md#thankstemplate) | 직접 | `types/thanks.ts` |

### 코드값 2개

[`NannyStatus`](../../code-catalog/03-order.md#nannystatus) · [`Preference`](../../code-catalog/07-communication.md#preference)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 32개, 라벨·표시용 상수 18개</summary>

**마스터·설정 상수**: `CDN_TEAM`¹, `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`¹, `COOSYS_NANNIES`, `COOSYS_ORDERS`, `EMPTY_CRITERIA`, `EMPTY_ORDER_NOTES_RECORD`¹, `ENTITLEMENT_SCOPE_VALUES`¹, `ENTRY_PLACE_VALUES`¹, `FINDER_AGE_RANGE`¹, `FINDER_CONSTRAINT_KEYS`¹, `FINDER_GENDER_VALUES`¹, `FINDER_PET_VALUES`¹, `FINDER_RANK_RANGE`¹, `FINDER_VOCAB_MAX`¹, `MASTER_VERSION_FIELDS`¹, `MEMBER_COURSE_PRICE_BOOKS`¹, `MEMBER_NANNY_ROSTER`, `mockAdminNannies`¹, `mockDataByPeriod`¹, `mockProfile`¹, `mockUploadResult`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_APP_SEED_APPROACHES`¹, `NANNY_BRANCHES`¹, `NOTE_FIELD_OF`¹, `PRODUCT_ROWS`¹, `RECEIVED_METHODS`¹, `REQUIRED_TAB_STATUSES`¹, `STATION_ADDRESS`¹, `STATIONS`¹, `STORED_ORDER_NOTE_KEYS`¹

**라벨·표시용**: `AVAILABLE_SERVICES_PLACEHOLDER`¹, `CHANNEL_LABEL`¹, `COMPATIBILITY_LABEL`¹, `COST_METHOD_LABEL`¹, `DIRECT_SUSPENSION_SCOPE_LABEL`, `ENTITLEMENT_SCOPE_LABEL`¹, `INVOICE_ADJUSTMENT_KIND_LABEL`¹, `MASTER_VERSION_KIND_LABEL`¹, `NANNY_RANK_LABEL`, `NOMINATE_TYPE_LABEL`¹, `OPERATIONAL_ORDER_KIND_LABEL`¹, `ORDER_STATUS_LABEL`¹, `ORDER_TAB_LABEL`¹, `SENDER_TYPE_LABEL`¹, `SENDER_TYPE_TONE`¹, `SERVICE_CATEGORY_LABEL`¹, `SERVICE_TIER_LABEL`¹, `SUBSIDY_PROGRAM_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>38개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/ai-nanny-finder.ts` | `createFinderQueryParser` | admin/NannyConsultationSearch |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-member-portal.ts` | `consentView` | 화면 본체 |
| `lib/consultation-query.ts` | `consultationFromQuery` | admin/NannyConsultationSearch |
| `lib/consultation-search.ts` | `ConsultationCriteria`, `EMPTY_CRITERIA`, `Preference`, `criteriaError`, `evaluateConsultation`, `loadConsultation` | admin/NannyConsultationSearch |
| `lib/dashin-stop.ts` | `dashinStopChange`, `dashinStopOf` | admin/NannyConsultationSearch, 화면 본체 |
| `lib/debut-support.ts` | `debutSupportOf` | 화면 본체 |
| `lib/direct-message-window.ts` | `DIRECT_SUSPENSION_SCOPE_LABEL` | 화면 본체 |
| `lib/direct-thread-summary.ts` | `personStopsFrom`, `summarizeDirectThreads` | 화면 본체 |
| `lib/first-work.ts` | `FIRST_WORK_DEFINITION_NOTE`, `firstPaidWorkDateOf` | 화면 본체 |
| `lib/hover-card-position.ts` | `HoverCardPosition`, `hoverCardPosition` | useRowHoverPreview |
| `lib/master-versions.ts` | `asOfDate` | 화면 본체 |
| `lib/member-nanny-roster.ts` | `MEMBER_NANNY_ROSTER`, `staffCodeForUid` | 화면 본체 |
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `lib/mock-clock.ts` | `mockNow` | admin/NannyNgRegistrationTab, admin/NannyPublicProfileReview, admin/SendThanksModal 외 1 |
| `lib/mock-data-admin.ts` | `ADMIN_MANAGED_NANNY_BASE` | admin/NannyConsultationSearch, admin/NannyProfileButton, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_NANNIES`, `COOSYS_ORDERS`, `NANNY_RANK_LABEL`, `formatDateTime` | admin/NannyConsultationSearch, admin/NannyNgRegistrationTab, admin/NannyProfileButton 외 2 |
| `lib/mock-data-nanny-app.ts` | `NANNY_APP_CURRENT_STAFF_CODE`, `getNannyAppOrderByOdrno` | 화면 본체 |
| `lib/mock-data-thanks.ts` | `countThanksByNannyId`, `getThanksByNannyId`, `mockThanksMessages` | 화면 본체 |
| `lib/mock-data.ts` | `mockVoices` | 화면 본체 |
| `lib/nanny-admin-adapter.ts` | `formatNannyRankLabel` | 화면 본체 |
| `lib/nanny-app-schedule-nudge.ts` | `buildNgNudgeRecord`, `nextMonthNgRegistrationList`, `ngNudgeLogOf` | admin/NannyNgRegistrationTab |
| `lib/nanny-profile-ng.ts` | `profileForbiddenMembers`, `profileNgSchedule` | admin/NannyProfileButton |
| `lib/nanny-profile-photos.ts` | `NannyRecentPhoto`, `readRecentProfilePhoto`, `recentPhotosOf` | nanny/NannyRecentPhotos |
| `lib/nanny-recent-clients.ts` | `nannyRecentClientOrdersPath`, `nannyRecentClients` | 화면 본체 |
| `lib/nanny-self-registration.ts` | `formatRegisteredAt`, `nannyConsentRecordOf`, `selfRegistrationView` | 화면 본체 |
| `lib/nanny-skill-tags.ts` | `skillTagTiers` | 화면 본체 |
| `lib/order-approach.ts` | `formatLogTimestamp` | 화면 본체 |
| `lib/order-links.ts` | `orderDetailPath` | 화면 본체 |
| `lib/order-overlay.ts` | `applyOverlay` | 화면 본체 |
| `lib/product-master.ts` | `assignGateQualifications` | 화면 본체 |
| `lib/thanks-send.ts` | `buildSentThanks`, `cdnThanksSender`, `withSentThanks` | admin/SendThanksModal, 화면 본체 |
| `lib/worker-grade.ts` | `GRADE_NOTE`, `approvedGradeOf`, `cumulativePaidHours`, `defaultGradeOf`, `gradeLabelOf`, `gradeRequest` 외 2 | 화면 본체 |
| `styles/auto-grow-textarea.css` | — | common/AutoGrowTextarea |
| `styles/nanny-profile-photos.css` | — | nanny/NannyRecentPhotos |
| `styles/nanny-public-profile-review.css` | — | admin/NannyPublicProfileReview |
| `types/admin.ts` | `AdminNanny`, `NannyStatus` | 화면 본체 |
| `types/thanks.ts` | `THANKS_TEMPLATES`, `ThanksMessage`, `ThanksSender`, `formatSender` | admin/SendThanksModal, 화면 본체 |

</details>

### 포함 파일

<details><summary>20개</summary>

- `pages/admin/Nannies.tsx`
- `components/common/PortalIcon.tsx`
- `components/admin/NannyConsultationSearch.tsx`
- `components/admin/NannyNgRegistrationTab.tsx`
- `hooks/table-density.ts`
- `components/common/SidePanel.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `hooks/useRowHoverPreview.ts`
- `components/admin/SendThanksModal.tsx`
- `hooks/useMockStubAction.tsx`
- `components/common/DataTable.tsx`
- `components/common/openable-row.ts`
- `components/admin/NannyPublicProfileReview.tsx`
- `components/common/Icons.tsx`
- `components/admin/NannyProfileButton.tsx`
- `components/common/DialogSurface.tsx`
- `components/common/Toast.tsx`
- `components/common/data-table-styles.ts`
- `components/nanny/NannyRecentPhotos.tsx`
- `components/common/AutoGrowTextarea.tsx`

</details>
