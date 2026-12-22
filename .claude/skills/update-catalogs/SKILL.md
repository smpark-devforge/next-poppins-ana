---
name: update-catalogs
description: 포핀즈 목업 소스(poppins-code-and-docs)로부터 docs/data-catalog(데이터 카탈로그, 필드 물리명·논리명 포함), docs/code-catalog(코드 카탈로그, xlsx 포함), docs/page-catalog(화면별 사용 데이터·활용 카탈로그)를 다시 생성해 최신화하고, 이전 판과 무엇이 바뀌었는지 요약한다. "카탈로그 최신화", "데이터 카탈로그 업데이트", "코드 카탈로그 다시 만들어", "화면 카탈로그", "페이지별 사용 데이터", "목업 새 판 반영", "필드 논리명 고쳐/추가해", "update catalogs" 같은 요청이나, poppins-code-and-docs가 새 판으로 바뀌었을 때 사용한다.
---

# 데이터·코드·화면 카탈로그 최신화

`docs/data-catalog/`, `docs/code-catalog/`, `docs/page-catalog/`는 **전부 자동 생성물**입니다. 목업 소스 `poppins-code-and-docs`의 `frontend/src`(TypeScript)와 `db/schema.sql`을 파싱해 만듭니다. 이 스킬은 생성 파이프라인 전체를 다시 돌리고 변경 내용을 보고합니다.

데이터 카탈로그의 필드 표는 **물리명(소스의 필드 이름)·논리명(일본어 항목명)·타입·필수·논리명 출처**를 싣습니다. 목업 소스에는 코멘트가 없으므로 논리명은 DB 컬럼 코멘트와 화면 라벨에서 추정하고, 사람이 정한 값은 `field-glossary.json`에 둡니다(아래 「논리명 바로잡기」).

## 실행

```bash
.claude/skills/update-catalogs/scripts/run.sh [SOURCE_ROOT] [DOCS_DIR]
```

- `SOURCE_ROOT`의 기본값은 환경변수 `POPPINS_SRC`, 없으면 이 저장소 옆의 `../poppins-code-and-docs`입니다. 사용자가 다른 경로를 말하면 그 경로를 넘깁니다.
- `DOCS_DIR`의 기본값은 이 저장소의 `docs/`입니다.
- 생성일은 오늘 날짜입니다. 바꾸려면 `CATALOG_DATE=YYYY-MM-DD`를 지정합니다.
- 판(edition)은 원본 `README.ko.md`의 「YYYY-MM-DD 판」에서 읽습니다.
- python3와 `openpyxl`이 필요합니다. 없으면 시작할 때 알려 주고 멈춥니다.
- 처음 실행할 때 `scripts/`에 `typescript`를 npm으로 설치합니다. `node_modules/`는 git에서 제외되어 있습니다.
- 몇십 초 걸립니다. 출력이 길므로 끝부분(`links:`와 `=== 변경 요약 ===`)을 확인합니다.

## 절차

1. **원본 확인**: `SOURCE_ROOT`에 `db/schema.sql`과 `frontend/src`가 있는지, `README.ko.md`의 판 날짜가 무엇인지 확인합니다. 원본이 git 저장소이면 `git -C <SOURCE_ROOT> log -1 --oneline`도 확인해 보고에 넣습니다.
2. **덮어쓰기 주의**: 세 폴더는 통째로 지우고 다시 만듭니다. 실행 전에 `git status docs/`를 확인합니다. 커밋되지 않은 수동 편집이 있으면 사용자에게 알리고, 진행할지 물어봅니다.
3. **실행**: 위 명령을 실행합니다.
4. **검증**:
   - `links: N, broken: 0`이어야 합니다. 깨진 링크가 있으면 출력된 예시를 보고 원인을 찾아 생성기를 고칩니다. 문서를 손으로 고치지 않습니다.
   - `git diff --stat docs/`로 변경 규모를 확인합니다.
   - `extract.mjs`가 출력한 `logical names { fields, resolved, bySource }`와 `docs/data-catalog/README.md`의 논리명 비율(핵심 엔티티 필드 중 논리명이 있는 비율)을 확인합니다. 이전보다 크게 떨어졌다면 라벨 맵 판정이나 DB 후보 판정이 깨졌을 수 있으니 원인을 봅니다.
   - 새로 붙은 논리명을 출처별(`DB`, `화면`, `DB 사전`, `화면 라벨(공통)`)로 몇 개씩 뽑아 뜻이 맞는지 훑어봅니다. 목업 견본 값(사람 이름·문장)이 논리명으로 들어갔다면 `isLabel`·라벨 맵 조건을 고칩니다.
   - `page-catalog:` 줄의 `noted`/`stale`과 「요약 재확인 필요」「요약 없음」 목록을 확인합니다. 목록에 화면이 있으면 아래 「화면 데이터 활용 요약」 절차로 고칩니다.
5. **보고**: 스크립트가 출력한 「변경 요약」을 바탕으로 사용자에게 알립니다.
   - 원본 판, 엔티티·코드 그룹 수의 변화
   - 추가·삭제·필드 변경된 엔티티, 바뀐 ID 관계
   - 논리명이 있는 필드 수의 변화와 논리명이 바뀐 엔티티
   - 값·라벨이 바뀐 코드 그룹, 마스터 테이블 행 수 변화
   - 화면 카탈로그: 대상 앱의 화면 수, 요약이 있는 화면 수, 소스가 바뀌어 요약을 다시 봐야 하는 화면
   - 변경이 없으면 "변경 없음(생성일만 갱신)"이라고 알립니다.
   - 커밋은 사용자가 요청할 때만 합니다.

## 논리명 바로잡기

사용자가 "이 필드 논리명은 ○○", "논리명이 틀렸다", "비어 있는 논리명을 채워 줘"라고 하면 문서를 직접 고치지 않고 `.claude/skills/update-catalogs/field-glossary.json`에 적은 뒤 파이프라인을 다시 실행합니다.

```json
{
  "entities": { "CooSysOrder": { "childrenInfo": "お子様情報" } },
  "fields": { "homeStationToHomeMin": "最寄駅から自宅までの所要時間（分）" }
}
```

- `entities.<엔티티>.<필드>`: 그 엔티티에만 적용하며, 모든 출처보다 우선합니다.
- `fields.<필드>`: 같은 이름의 필드 전체에 적용합니다. 차기 DB 후보 테이블과 그 엔티티의 화면 라벨로 찾지 못했을 때 쓰입니다. 같은 이름이라도 엔티티마다 뜻이 다를 수 있으면 `entities` 쪽에 적습니다.
- 논리명은 설계서·`db/schema.sql`의 표기를 따릅니다(일본어). 출처 열에는 「수동 지정」으로 표시됩니다.
- 이 파일은 생성물이 아니므로 재생성해도 남습니다. 바꾼 뒤에는 변경 요약의 「논리명 변경 엔티티」에 해당 엔티티가 나오는지 확인합니다.

논리명을 찾는 순서는 다음과 같습니다(`extract.mjs`의 「logical names」 블록).

1. 수동 지정 (`field-glossary.json`의 `entities`)
2. 차기 DB 후보 테이블의 컬럼 코멘트 (`DB table.column`)
3. 그 엔티티를 쓰는 소스의 라벨 맵·표 열 정의 (`화면 파일명`)
4. 수동 지정 (`field-glossary.json`의 `fields`)
5. 같은 이름 컬럼의 DB 코멘트가 한 뜻으로 모이는 경우 (`DB 사전 column`)
6. 라벨 맵 두 곳 이상이 같은 라벨을 쓰는 경우 (`화면 라벨(공통)`)

찾지 못하면 비워 둡니다. 비어 있는 것을 추측으로 채우지 않습니다.

## 화면 데이터 활용 요약 (page-notes/)

화면 카탈로그(`docs/page-catalog/`)는 두 부분으로 만듭니다.

- **자동 추출**: `extract-pages.mjs`가 `App.tsx` 라우트에서 화면 파일을 찾고, 화면·컴포넌트의 import와 호출을 따라가 store(읽는 상태·액션), 데이터 hook, 엔티티, 목업 데이터셋, 코드값, 업무 로직 모듈, URL 쿼리 키를 모읍니다.
- **활용 요약**: 화면 개요, 영역별 데이터 활용, 검색·필터 조건, 조작과 데이터 변경, 목업 특이사항은 소스를 읽고 사람이(또는 Claude가) 쓴 `page-notes/<화면 파일 경로>.json`에서 가져옵니다. 예: `pages/admin/Orders.tsx` → `page-notes/pages/admin/Orders.json`. 생성물이 아니므로 재생성해도 남습니다.

대상 앱은 환경변수 `PAGE_APPS`(쉼표 구분, 기본 `admin,biz,dx`)로 정합니다. 예: `PAGE_APPS=admin,biz,dx,nanny run.sh`.

요약 JSON에는 작성 당시 화면 소스의 `sourceHash`가 들어 있습니다. 목업이 바뀌어 해시가 달라지면 화면 문서에 ⚠️가 붙고 실행 출력의 「요약 재확인 필요」에 나옵니다. 이때와, 대상 앱을 넓혀 「요약 없음」 화면이 생겼을 때는 다음처럼 합니다.

1. 작업 폴더의 `pages.json`에서 그 화면의 자동 추출 결과와 새 `sourceHash`를 확인합니다.
2. 화면 소스를 읽고 요약 JSON을 새로 쓰거나 고칩니다. 형식은 아래와 같습니다. 화면이 많으면 서브에이전트에 몇 개씩 나눠 맡깁니다.
3. `sourceHash`를 새 값으로 바꾸고 파이프라인을 다시 실행합니다.

```json
{
  "page": "pages/admin/Orders.tsx",
  "sourceHash": "pages.json의 값",
  "title": "화면의 일본어 제목",
  "purpose": "무엇을 하는 화면인지 1~2문장",
  "sections": [{ "area": "영역·탭 (일본어 라벨 「」)", "data": "`Entity.field`, `useXStore.member`", "usage": "표시|입력|필터|집계|변경|이동: 설명" }],
  "filters": ["조건 「라벨」 `?key=` → `Entity.field`"],
  "actions": [{ "label": "「버튼」", "effect": "`useXStore.action`으로 무엇이 바뀌는지" }],
  "notes": ["하드코딩·화면 내 계산 등 목업 특이사항"]
}
```

- 한국어로 쓰고, 화면 라벨은 일본어 원문을 「」에 둡니다. 데이터 이름은 백틱으로 감쌉니다. 엔티티·코드 그룹·store·데이터셋 이름이면 생성기가 카탈로그 링크로 바꿉니다.
- 소스에서 확인한 사실만 쓰고, 추정은 "(추정)"으로 표시합니다.

## 파이프라인 (scripts/)

| 순서 | 스크립트 | 입력 → 출력 |
|---|---|---|
| 1 | `extract.mjs` | 목업 소스 → `catalog.json`. 엔티티·열거형·목업 데이터셋·store·사용 앱·DB 후보·필드 논리명(`field-glossary.json` 반영) |
| 2 | `gen.mjs` (1차) | → `pass1/`. 관계 없이 핵심 엔티티 판정 |
| 3 | `erd-spec.mjs` | → `erd-spec.json`. 타입 참조 관계와 엔티티 PK 추정 |
| 4 | `idrels.mjs` | → `idrels.json`. ID 기반 관계(추정)와 1:1 판정, 역방향 타입 참조 제외 목록 |
| 5 | `gen.mjs` (2차) | → `data-catalog/`. 도메인별 문서(필드 표: 물리명·논리명·출처), store, 데이터셋, 12-relations, JSON(`logicalName`, `logicalSource`) |
| 6 | `extract-codes.mjs` | → `codes.json`. 열거형·상수 배열·인라인 코드, 라벨 맵, 마스터 테이블, DB CHECK |
| 7 | `gen-codes.mjs` | → `code-catalog/` |
| 7b | `gen-code-xlsx.py` | `code-catalog.json` → `code-catalog.xlsx`. 스프레드시트판(README·코드그룹·코드값·DB_CHECK·마스터 테이블별 시트). python3와 openpyxl이 필요합니다 |
| 7c | `extract-pages.mjs` | 목업 소스 + 두 카탈로그 JSON → `pages.json`. 라우트, 화면별 포함 파일·store 읽기/액션·hook·엔티티·데이터셋·코드값·lib 모듈·URL 쿼리 키·`sourceHash` |
| 7d | `gen-pages.mjs` | `pages.json` + `page-notes/` → `page-catalog/`. 목차(README), 앱별 화면 문서, `page-catalog.json` |
| 8 | `check-links.mjs` | 세 카탈로그의 상대 링크·앵커 검증(하위 폴더 포함) |
| 9 | `diff-summary.mjs` | 이전 JSON과 새 JSON 비교 요약(논리명 변화 포함) |

중간 산출물은 임시 작업 폴더(`catalog-work.*`)에 남으므로, 실행 후 경로를 보고 디버깅에 쓸 수 있습니다.

## 규칙을 바꿀 때

규칙은 모두 생성기 안에 있습니다. 문서를 직접 고치면 다음 실행 때 사라지므로, 아래 위치를 고친 뒤 다시 실행합니다.

- **도메인 분류**(파일 이름 키워드): `gen.mjs`의 `DOMAINS`와 `ORDER`, `domainOf`의 `special`
- **핵심 엔티티 판정**: `gen.mjs`의 `e.core` 계산
- **ID 키 → 소유 엔티티 매핑**: `idrels.mjs`의 `MAP`, `REQ`, `EXCL`
  - 새 키 필드(예: 새 ID 컬럼)가 생기면 여기에 추가합니다.
- **차기 DB 후보 판정**(필드 이름 일치): `extract.mjs`의 `GENERIC`과 후보 조건
- **필드 논리명 추출 규칙**: `extract.mjs`의 「logical names」 블록(출처 우선순위, `isLabel`, 라벨 맵 판정, DB 사전의 우세 비율 0.6). 개별 필드는 규칙 대신 `field-glossary.json`으로 고칩니다(위 「논리명 바로잡기」).
- **라벨 맵 판정·DB CHECK 대응 기준**: `gen-codes.mjs`의 `isLabelMap`, Jaccard 기준(0.5)
- **마스터 코드 테이블 대상**: `extract-codes.mjs`의 `masterTables` 필터(파일 경로·KEY·NAME 정규식)
- **화면 포함 범위**(어디까지 따라가는가): `extract-pages.mjs`의 `kindOf`, `analyzePage`(다른 라우트 화면에서 멈춤, import한 이름만 셈, lib·hook은 `reachableIds`로 import한 함수가 참조하는 것만 한 단계)
- **데이터셋 분류**(레코드 데이터·상수·라벨): `gen-pages.mjs`의 `LABELISH`, `dsClass`

## 하지 않는 것

- **화면 카탈로그의 활용 요약은 자동으로 다시 쓰지 않습니다.** 소스가 바뀌면 ⚠️만 붙습니다. 고칠지는 사용자에게 알리고 정합니다.
- **Astah ERD(`poppins_mockup_ERD.asta`)는 갱신하지 않습니다.** ERD에 반영하려면, 「변경 요약」의 추가·삭제 엔티티와 ID 관계를 보고 Astah MCP로 따로 고쳐야 합니다. 필요하면 사용자에게 제안합니다.
- 원본 저장소(`poppins-code-and-docs`)는 읽기만 합니다.
- 카탈로그는 화면 소스를 정리한 것이며 기준 문서가 아닙니다. 우선순위는 설계서 → `db/schema.sql` → 화면 소스입니다. 「추정」으로 표시된 대응(DB 후보, ID 관계, CHECK 대응, 필드 논리명)은 확정 정보로 보고하지 않습니다.
