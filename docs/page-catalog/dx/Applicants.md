# 応募者一覧 — DxApplicants

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/dx/applicants` |
| 화면 파일 | `pages/dx/Applicants.tsx` (`DxApplicants`) |
| 포함 파일 | 화면·컴포넌트 6개, 643줄 |

## 화면 개요

나니 응모자를 기존 채용 상태 코드 `SAIYOUJYOUTAI` 17값(응모→서류→면접→합격 판정→기초연수→채용 완료, 사퇴·퇴직)에 맞춰 목록으로 보고, 단계별 인원과 응모자 상세를 확인하는 화면.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 단계 그룹 KPI 「応募」「書類選考」「面接」「合否判定」「基礎研修」「採用完了」「辞退・退職」 | 화면 상수 `APPLICANTS` (`Applicant.status`), `RECRUIT_STATUS` (`RecruitStatus` 17값: 01 応募中, 11 書類選考OK, 21 面接予定連絡済, 41 合格・未承認, 61 基礎研修（連絡済）, 91 ID/PASS発行済, 99 辞退, x1 退職 등) | 집계: 상태 코드별 인원을 세어 7개 단계 그룹으로 합산해 표시한다(필터와 무관하게 전체 기준). |
| 필터 「フィルタ」 | `Applicant.nameSei`, `nameMei`, `id`, `status` | 필터: 「氏名・応募ID 検索」 부분 일치와 「ステージ (17 段階)」 상태 코드 단일 선택으로 거르고, 해당 건수/전체 건수를 표시한다. |
| 응모자 표 「応募ID」「応募日」「氏名」「年齢」「最寄駅」「応募経路」「資格」「ステージ」「担当」「最終更新」 | `Applicant.id`, `applyDate`, `nameSei`/`nameMei`, `age`, `homeStation`, `applySource`, `qualifications`, `status`, `recruiter`, `lastUpdate` | 표시: 열 머리글로 정렬(`useSortableTable`)하고 20건 단위로 페이지 나눔(`usePagination`). 행을 클릭하면 오른쪽 상세에 표시한다. |
| 오른쪽 상세 패널 | 선택한 `Applicant` (id, 氏名, status, applyDate, age, homeStation, applySource, recruiter, qualifications, experiences) | 표시: 상태 배지·「応募日」「年齢」「最寄駅」「応募経路」「担当」·「資格」「経験」 태그와 단계 진행 버튼을 보여 준다. |

## 검색·필터 조건

- 「氏名・応募ID 検索」 — `Applicant.nameSei`, `nameMei`, `id` 부분 일치
- 「ステージ (17 段階)」 — `Applicant.status` (`RecruitStatus` 코드) 일치. 「全て」 기본
- 정렬 — 応募ID·応募日·氏名·最寄駅·応募経路·ステージ·担当·最終更新

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 행 클릭 | 로컬 상태 `selected`에 응모자를 넣어 상세 패널에 표시 |
| 次ステージへ進める / 面接予定 / 基礎研修 | 핸들러 없음(목업 버튼). 실제로는 응모자 상태 코드 갱신·면접 일정·연수 등록 처리(추정) |
| CSV ダウンロード / 条件で検索 | 핸들러 없음(목업 버튼). 필터는 입력 즉시 적용된다 |
| 採用ファネル分析 (하단 링크) | `/dx/recruiting`로 이동 |

## 목업 특이사항

- 응모자 25명은 화면 안에서 이름·경로·역·자격 배열을 조합해 생성한 목업이며, 응모일·최종 갱신일은 현재 시각 기준으로 계산된다. 실제로는 응모자 테이블(채용 상태 코드 `SAIYOUJYOUTAI`)에서 와야 한다.
- `Applicant` 타입과 `STATIONS`는 화면 내부 정의다. 자동 추출에서는 `mock-data-coosys.ts`의 `STATIONS`, 채용 퍼널의 `Applicant`로 연결됐지만 이 화면이 그것들을 import하지는 않는다.
- 상태 코드 22(書類選考NG通知済)·53(不合格・連絡済)·x1(退職)은 정의만 있고 목업 데이터 생성 대상(`STATUSES`)에는 없다.
- 단계 진행 버튼이 동작하지 않으므로 상태 전이 규칙(어떤 코드에서 어떤 코드로 갈 수 있는지)은 목업에서 확인할 수 없다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 포함 파일

<details><summary>6개</summary>

- `pages/dx/Applicants.tsx`
- `components/common/SortableTh.tsx`
- `hooks/useSortableTable.ts`
- `components/common/Pagination.tsx`
- `hooks/usePagination.ts`
- `components/dashboard/LiveIndicator.tsx`

</details>
