# パスワード変更 — PasswordChange

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/admin/account/password` (같은 화면: `/dx/account/password`, `/biz/account/password`) |
| 화면 파일 | `pages/account/PasswordChange.tsx` (`PasswordChange`) |
| 포함 파일 | 화면·컴포넌트 1개, 249줄 |

## 화면 개요

로그인 중인 사용자가 현재 비밀번호와 새 비밀번호를 입력해 비밀번호를 변경하는 화면. 관리자(/admin)·DX(/dx)·Biz(/biz) 포털이 같은 컴포넌트를 쓰며 경로로 레이아웃만 바뀐다. 목업에서는 실제로 변경되지 않는다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 「アカウント / パスワード変更」 | [`useAuthStore.user`](../../data-catalog/10-stores.md#authstate) (email), 경로 접두사(/admin, /dx, /biz) | 표시: 로그인 중 사용자의 메일 주소(없으면 demo@poppins.co.jp)를 표시하고, 경로로 포털 레이아웃·홈 경로를 정한다. |
| 입력 폼 「現在のパスワード」「新しいパスワード」「新しいパスワード（確認）」 | 화면 상태 currentPw, newPw, confirmPw, `validate`, `computeStrength` | 입력: 비밀번호를 입력하고, 강도(弱い~非常に強い)와 조건 체크(8자 이상·대소문자·숫자·현재와 다름)를 실시간 표시한다. 확인 입력 불일치 시 오류. |

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| パスワードを更新 | 검증 통과 시 1.2초 대기 후 입력값을 비우고 토스트를 표시할 뿐, 데이터는 바뀌지 않는다(목업) |
| キャンセル / 포털 라벨 | 이동: 포털 홈(`/admin`, `/dx`, `/biz`) |
| 表示 / 隠す | 비밀번호 입력의 표시 여부만 전환 |

## 목업 특이사항

- 화면 주의 문구대로 「パスワードを更新」을 눌러도 비밀번호는 바뀌지 않는다. 실제 구현 시 현재 비밀번호 검증과 해시 갱신을 하는 인증 API가 필요하다.
- 비밀번호 정책(8자 이상, 대·소문자, 숫자, 현재와 다름)은 화면 `validate` 함수에 하드코딩되어 있다. 서버 측에서도 같은 정책 검증이 필요하다(추정).
- `serverError` 표시 영역은 있으나 목업에서 값을 설정하는 곳이 없다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 1개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useAuthStore`](../../data-catalog/10-stores.md#authstate) | `user` | — | 화면 본체 |

### 포함 파일

<details><summary>1개</summary>

- `pages/account/PasswordChange.tsx`

</details>
