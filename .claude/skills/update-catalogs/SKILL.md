---
name: update-catalogs
description: 포핀즈 목업 소스(poppins-code-and-docs)로부터 docs/data-catalog(데이터 카탈로그)와 docs/code-catalog(코드 카탈로그)를 다시 생성해 최신화하고, 이전 판과 무엇이 바뀌었는지 요약한다. "카탈로그 최신화", "데이터 카탈로그 업데이트", "코드 카탈로그 다시 만들어", "목업 새 판 반영", "update catalogs" 같은 요청이나, poppins-code-and-docs가 새 판으로 바뀌었을 때 사용한다.
---

# 데이터·코드 카탈로그 최신화

`docs/data-catalog/`와 `docs/code-catalog/`는 **전부 자동 생성물**입니다. 목업 소스 `poppins-code-and-docs`의 `frontend/src`(TypeScript)와 `db/schema.sql`을 파싱해 만듭니다. 이 스킬은 생성 파이프라인 전체를 다시 돌리고 변경 내용을 보고합니다.

## 실행

```bash
.claude/skills/update-catalogs/scripts/run.sh [SOURCE_ROOT] [DOCS_DIR]
```

- `SOURCE_ROOT`의 기본값은 환경변수 `POPPINS_SRC`, 없으면 이 저장소 옆의 `../poppins-code-and-docs`입니다. 사용자가 다른 경로를 말하면 그 경로를 넘깁니다.
- `DOCS_DIR`의 기본값은 이 저장소의 `docs/`입니다.
- 생성일은 오늘 날짜입니다. 바꾸려면 `CATALOG_DATE=YYYY-MM-DD`를 지정합니다.
- 판(edition)은 원본 `README.ko.md`의 「YYYY-MM-DD 판」에서 읽습니다.
- 처음 실행할 때 `scripts/`에 `typescript`를 npm으로 설치합니다. `node_modules/`는 git에서 제외되어 있습니다.
- 몇십 초 걸립니다. 출력이 길므로 끝부분(`links:`와 `=== 변경 요약 ===`)을 확인합니다.

## 절차

1. **원본 확인**: `SOURCE_ROOT`에 `db/schema.sql`과 `frontend/src`가 있는지, `README.ko.md`의 판 날짜가 무엇인지 확인합니다. 원본이 git 저장소이면 `git -C <SOURCE_ROOT> log -1 --oneline`도 확인해 보고에 넣습니다.
2. **덮어쓰기 주의**: 두 폴더는 통째로 지우고 다시 만듭니다. 실행 전에 `git status docs/`를 확인합니다. 커밋되지 않은 수동 편집이 있으면 사용자에게 알리고, 진행할지 물어봅니다.
3. **실행**: 위 명령을 실행합니다.
4. **검증**:
   - `links: N, broken: 0`이어야 합니다. 깨진 링크가 있으면 출력된 예시를 보고 원인을 찾아 생성기를 고칩니다. 문서를 손으로 고치지 않습니다.
   - `git diff --stat docs/`로 변경 규모를 확인합니다.
5. **보고**: 스크립트가 출력한 「변경 요약」을 바탕으로 사용자에게 알립니다.
   - 원본 판, 엔티티·코드 그룹 수의 변화
   - 추가·삭제·필드 변경된 엔티티, 바뀐 ID 관계
   - 값·라벨이 바뀐 코드 그룹, 마스터 테이블 행 수 변화
   - 변경이 없으면 "변경 없음(생성일만 갱신)"이라고 알립니다.
   - 커밋은 사용자가 요청할 때만 합니다.

## 파이프라인 (scripts/)

| 순서 | 스크립트 | 입력 → 출력 |
|---|---|---|
| 1 | `extract.mjs` | 목업 소스 → `catalog.json`. 엔티티·열거형·목업 데이터셋·store·사용 앱·DB 후보 |
| 2 | `gen.mjs` (1차) | → `pass1/`. 관계 없이 핵심 엔티티 판정 |
| 3 | `erd-spec.mjs` | → `erd-spec.json`. 타입 참조 관계와 엔티티 PK 추정 |
| 4 | `idrels.mjs` | → `idrels.json`. ID 기반 관계(추정)와 1:1 판정, 역방향 타입 참조 제외 목록 |
| 5 | `gen.mjs` (2차) | → `data-catalog/`. 도메인별 문서, store, 데이터셋, 12-relations, JSON |
| 6 | `extract-codes.mjs` | → `codes.json`. 열거형·상수 배열·인라인 코드, 라벨 맵, 마스터 테이블, DB CHECK |
| 7 | `gen-codes.mjs` | → `code-catalog/` |
| 8 | `check-links.mjs` | 두 카탈로그의 상대 링크·앵커 검증 |
| 9 | `diff-summary.mjs` | 이전 JSON과 새 JSON 비교 요약 |

중간 산출물은 임시 작업 폴더(`catalog-work.*`)에 남으므로, 실행 후 경로를 보고 디버깅에 쓸 수 있습니다.

## 규칙을 바꿀 때

규칙은 모두 생성기 안에 있습니다. 문서를 직접 고치면 다음 실행 때 사라지므로, 아래 위치를 고친 뒤 다시 실행합니다.

- **도메인 분류**(파일 이름 키워드): `gen.mjs`의 `DOMAINS`와 `ORDER`, `domainOf`의 `special`
- **핵심 엔티티 판정**: `gen.mjs`의 `e.core` 계산
- **ID 키 → 소유 엔티티 매핑**: `idrels.mjs`의 `MAP`, `REQ`, `EXCL`
  - 새 키 필드(예: 새 ID 컬럼)가 생기면 여기에 추가합니다.
- **차기 DB 후보 판정**(필드 이름 일치): `extract.mjs`의 `GENERIC`과 후보 조건
- **라벨 맵 판정·DB CHECK 대응 기준**: `gen-codes.mjs`의 `isLabelMap`, Jaccard 기준(0.5)
- **마스터 코드 테이블 대상**: `extract-codes.mjs`의 `masterTables` 필터(파일 경로·KEY·NAME 정규식)

## 하지 않는 것

- **Astah ERD(`poppins_mockup_ERD.asta`)는 갱신하지 않습니다.** ERD에 반영하려면, 「변경 요약」의 추가·삭제 엔티티와 ID 관계를 보고 Astah MCP로 따로 고쳐야 합니다. 필요하면 사용자에게 제안합니다.
- 원본 저장소(`poppins-code-and-docs`)는 읽기만 합니다.
- 카탈로그는 화면 소스를 정리한 것이며 기준 문서가 아닙니다. 우선순위는 설계서 → `db/schema.sql` → 화면 소스입니다. 「추정」으로 표시된 대응(DB 후보, ID 관계, CHECK 대응)은 확정 정보로 보고하지 않습니다.
