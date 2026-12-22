# 研修管理 — DxTraining

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/training` |
| 화면 파일 | `pages/dx/Training.tsx` (`DxTraining`) |
| 포함 파일 | 화면·컴포넌트 4개, 612줄 |

## 화면 개요

나니 연수 코스의 수료율, 개최 예정 연수, 나니별 참가 예정을 3개 탭으로 관리하는 화면. 수료율 탭만 hook 데이터를 쓰고 나머지 두 탭은 화면 내 상수다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 탭 「修了率管理」 KPI 「研修コース数」「必須コース」「任意コース」「期限間近 (14日)」「平均修了率」 | `useTrainingCourses` → [`TrainingCourse.type`](../../data-catalog/03-order.md#trainingcourse), `deadline`, `completedCount`, `totalTarget` | 집계: 코스 수, type(required/optional)별 수, 마감이 오늘+14일 이내인 코스 수, 전체 completedCount/totalTarget 합으로 평균 수료율을 계산한다. |
| 탭 「修了率管理」 코스 표 | [`TrainingCourse.name`](../../data-catalog/03-order.md#trainingcourse), `type`, `deadline`, `totalTarget`, `enrolledCount`, `completedCount` | 표시: 코스명·구분(必須/任意)·기한(14일 이내면 「間近」)·대상·수강 중·수료 인원과 수료율 진행 막대(80%/50% 기준 색)를 보여 준다. |
| 수강 현황 모달 「受講状況: <コース名>」 | `useTrainingEnrollments` → [`TrainingEnrollment.nannyName`](../../data-catalog/03-order.md#trainingenrollment), `status` ([`TrainingEnrollStatus`](../../code-catalog/03-order.md#trainingenrollstatus): completed/in_progress/not_started/expired), `completedDate` | 표시: 나니별 수강 상태와 수료일을 나열한다. 선택한 코스로 필터링하지 않고 전체 수강 목록을 그대로 보여 준다. |
| 탭 「開催予定」 KPI + 표 | 화면 상수 `SCHEDULED` (id, date, time, name, venue, instructor, capacity, applied, mandatory) | 표시·집계: 앞으로의 연수 건수·필수·만석(applied≥capacity)·여석 있음을 세고, 개최일·시간·연수명·회장·강사·정원·신청·잔여석을 표로 보여 준다. |
| 탭 「参加予定」 KPI + 표 | 화면 상수 `PARTICIPATIONS` (id, nannyCode, nannyName, trainingId, trainingName, date, status 確定/申込中/キャンセル, mandatory) | 표시·집계: 참가 예정 합계·확정·신청 중·필수 참가 건수를 세고, 참가 ID·나니 코드/이름·연수 ID/이름·개최일·상태를 표로 보여 준다. |

## 검색·필터 조건

- 탭 「開催予定」 검색 「研修名・講師で検索...」 — `SCHEDULED.name`, `instructor` 부분 일치
- 탭 「参加予定」 검색 「ナニー名・コード・研修名で検索...」 — `PARTICIPATIONS.nannyName`, `nannyCode`, `trainingName` 부분 일치

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| ＋ 新規開催を登録 | 핸들러 없음(목업 버튼). 데이터 변경 없음 |
| 受講状況 | 선택 코스를 로컬 상태에 넣고 수강 현황 모달을 연다 |
| 詳細 (開催予定) / 編集 (参加予定) | 핸들러 없음(목업 버튼) |

## 목업 특이사항

- 「開催予定」「参加予定」 탭의 데이터는 화면 하드코딩이다. 화면 문구에 기존 테이블 `kensyu` + `kensyu_schedule`이 언급되어 있으며, 실제로는 연수 일정·참가 신청 테이블에서 와야 한다.
- 수강 현황 모달은 코스 ID로 필터링하지 않는다. 실제 구현 시 코스별 수강 이력(나니×코스) 조회 API가 필요하다.
- 「期限間近」 판정 기준은 화면 로드 시각 +14일(`URGENT_THRESHOLD`)이며, `deadline`은 'YYYY/MM/DD' 문자열을 Date로 변환해 비교한다.
- hook은 [`mockTrainingCourses`](../../data-catalog/11-datasets.md)(5건), [`mockTrainingEnrollments`](../../data-catalog/11-datasets.md)(7건) 목업 배열을 반환한다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useUiScaleStore`](../../data-catalog/10-stores.md#uiscalestate) | `scale` | — | common/DialogSurface |

### 데이터 hook 2개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useTrainingCourses` | `hooks/data/useTrainingCourses.ts` | 화면 본체 |
| `useTrainingEnrollments` | `hooks/data/useTrainingEnrollments.ts` | 화면 본체 |

### 엔티티·타입 1개

[`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse)

### 목업 레코드 데이터 2개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `mockTrainingCourses` | 5 | [`TrainingCourse`](../../data-catalog/03-order.md#trainingcourse) | lib | `lib/mock-data-admin.ts` |
| `mockTrainingEnrollments` | 7 | [`TrainingEnrollment`](../../data-catalog/03-order.md#trainingenrollment) | lib | `lib/mock-data-admin.ts` |

### 코드값 1개

[`TrainingEnrollStatus`](../../code-catalog/03-order.md#trainingenrollstatus)

### 업무 로직 모듈

<details><summary>2개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/member-view-mode.ts` | `isMemberAppPath` | common/DialogSurface |
| `types/admin.ts` | `TrainingCourse`, `TrainingEnrollStatus` | 화면 본체 |

</details>

### 포함 파일

<details><summary>4개</summary>

- `pages/dx/Training.tsx`
- `components/dashboard/LiveIndicator.tsx`
- `components/common/Modal.tsx`
- `components/common/DialogSurface.tsx`

</details>
