# 締めの処理設定 — BizClosingSettings

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/closing/settings` |
| 화면 파일 | `pages/biz/ClosingSettings.tsx` (`BizClosingSettings`) |
| 포함 파일 | 화면·컴포넌트 5개, 614줄 |

## 화면 개요

마감일·청구서 발행일·지불기한·급여 이체일·기간 잠금일·J05 배치 실행 시각·야간/심야/조조 단가 차액을 한곳에서 관리하는 마감 처리 마스터 화면. 변경은 바로 반영되지 않고 항목별 승인 신청으로 올라가 경리 매니저 승인 후 반영된다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 변경 이유 「変更理由」 (필수) | 화면 상태 `reason` | 입력: 승인 신청 시 모든 항목 신청에 공통으로 붙는 변경 이유. 비어 있으면 신청할 수 없다. |
| 마감 섹션 「締め」 | 편집값 `settings` (`BillingSettingsInput.closeDay`, `invoiceIssueOffset`, `paymentDueOffset`, `payoutOffset`, `lockDay`, `autoLock`), `pendingClosingSettingKeys(requests)` | 입력: 마감일(15/20/25/월말), 발행일·지불기한·급여 이체일 오프셋, 기간 잠금일(1~15일), 자동 잠금을 편집한다. 승인 대기 중인 항목에는 「承認待ち」 배지를 단다. |
| J05 요금 계산 배치 「J05 料金計算バッチ」 | `settings.j05Schedule` (실행 시각 3개) | 입력: 하루 3회 실행 시각을 편집한다. |
| 단가 차액 「夜間・深夜・早朝の単価差額」 | `settings.nightDiff`, `lateNightDiff`, `earlyMorningDiff` | 입력: J05 요금 계산 때 가산되는 시간대별 단가 차액(엔)을 편집한다. |
| 변경 이력 「変更履歴」 (「変更日時」「変更者」「項目」「旧値」「新値」「承認」) | `closingSettingsHistory(useBizApprovalStore.requests)` + `buildClosingAuditLog()` (at, user, field, from, to, approved) | 표시: 마감 설정 관련 승인 신청 이력과 목업 이력을 합쳐 승인 여부와 함께 보여 준다. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 承認申請 | `validateBillingSettings`로 검증 후, 현재 반영값과의 차이(`closingSettingsDiffs(applied, settings)`)를 항목마다 `closingSettingRequest(diff, reason, operator)`로 만들어 [`useBizApprovalStore.submit`](../../data-catalog/10-stores.md#bizapprovalstate) — 설정값 자체는 바뀌지 않고 승인 신청만 추가 |
| 初期値に戻す | 편집값을 [`DEFAULT_BILLING_SETTINGS`](../../data-catalog/11-datasets.md)로 되돌린다(스토어 변경 없음, 신청 전까지 미저장) |
| パンくず 「締め処理」 / 「バッチ・OBIC連携」 | /biz/closing, /biz/billing/system으로 이동 |

## 목업 특이사항

- 화면 초기값은 [`useClosingSettingsStore.settings`](../../data-catalog/10-stores.md#closingsettingsstate)(persist `closing-settings`)에 승인 완료된 신청을 덮어쓴 값(`applyApprovedClosingSettings`)이다. 승인돼도 `settings` 스토어 자체는 갱신되지 않고 읽을 때마다 승인 이력을 적용한다.
- 화면 문구대로 이 마스터에 대응하는 현행 DB 테이블은 없고(차세대에서 신설 예정), 마감 실행 이력만 `hstclsact`에 기록된다. 실제 구현 시 마감 설정 테이블과 변경 신청(승인) 테이블이 필요하다.
- 승인된 값은 다음 J05/J06 배치 실행부터 유효하며 소급하지 않는다고 안내되지만, 목업에서 배치 연동은 없다.
- 변경 이력의 일부(`buildClosingAuditLog`)는 목업 하드코딩 데이터이다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 3개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | `submit` | 화면 본체 |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | 화면 본체 |

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 1개, 라벨·표시용 상수 1개</summary>

**마스터·설정 상수**: `DEFAULT_BILLING_SETTINGS`

**라벨·표시용**: `CLOSING_SETTING_LABEL`¹

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>4개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings`, `closingSettingRequest`, `closingSettingsDiffs`, `closingSettingsHistory`, `pendingClosingSettingKeys` | 화면 본체 |
| `lib/mock-data-biz.ts` | `buildClosingAuditLog` | 화면 본체 |
| `models/billing-settings.ts` | `BillingSettingsInput`, `DEFAULT_BILLING_SETTINGS`, `validateBillingSettings` | 화면 본체 |

</details>

### 포함 파일

<details><summary>5개</summary>

- `pages/biz/ClosingSettings.tsx`
- `components/common/Toast.tsx`
- `components/common/DataTable.tsx`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`

</details>
