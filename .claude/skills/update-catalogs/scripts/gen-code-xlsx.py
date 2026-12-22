"""Build code-catalog.xlsx (Google Sheets importable) from code-catalog.json.

Usage: python3 gen-code-xlsx.py <code-catalog.json> <out.xlsx>
"""
import json
import sys

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

SRC, OUT = sys.argv[1], sys.argv[2]
C = json.load(open(SRC, encoding="utf-8"))

DOMAINS = [
    ("01-member", "회원·가족"), ("02-nanny", "내니·스태프"), ("03-order", "오더·의뢰·매칭"),
    ("04-corporate", "법인·자치체"), ("05-billing", "청구·입금·정산"), ("06-master", "서비스·요금 마스터"),
    ("07-communication", "커뮤니케이션·콘텐츠"), ("08-dashboard", "경영 대시보드·분석"), ("09-system", "운영·시스템 공통"),
]
DNAME = dict(DOMAINS)
KIND = {"enum": "열거형 타입", "const": "상수 배열", "inline": "인라인"}

FONT = "Arial"
HEAD_FILL = PatternFill("solid", start_color="1F3864")
HEAD_FONT = Font(name=FONT, bold=True, color="FFFFFF", size=10)
BODY_FONT = Font(name=FONT, size=10)
TITLE_FONT = Font(name=FONT, bold=True, size=14)
NOTE_FONT = Font(name=FONT, size=10, color="595959")
THIN = Side(style="thin", color="D9D9D9")
BORDER = Border(bottom=THIN)

wb = Workbook()


def table(ws, headers, rows, widths, start_row=1):
    for j, h in enumerate(headers, 1):
        c = ws.cell(row=start_row, column=j, value=h)
        c.font, c.fill = HEAD_FONT, HEAD_FILL
        c.alignment = Alignment(vertical="center", wrap_text=True)
    for i, r in enumerate(rows, start_row + 1):
        for j, v in enumerate(r, 1):
            c = ws.cell(row=i, column=j, value=v)
            c.font, c.border = BODY_FONT, BORDER
            c.alignment = Alignment(vertical="top", wrap_text=isinstance(v, str) and len(v) > 40)
    for j, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(j)].width = w
    last = start_row + max(len(rows), 1)
    ws.freeze_panes = ws.cell(row=start_row + 1, column=1)
    ws.auto_filter.ref = f"A{start_row}:{get_column_letter(len(headers))}{last}"
    return last


def as_text(v):
    """Keep code values as text so '01' / '001' survive the import."""
    return "" if v is None else str(v)


# ---------------- 코드그룹 / 코드값 data
groups = C["codeGroups"]
for i, g in enumerate(groups, 1):
    g["gid"] = f"CG{i:04d}"

group_rows, value_rows = [], []
for g in groups:
    db = g["dbCandidates"][0] if g["dbCandidates"] else None
    db_ref = f'{db["table"]}.{db["column"]}' if db else ""
    labels = g["labels"]
    for n, v in enumerate(g["values"], 1):
        sv = as_text(v)
        first = labels[0]["pairs"].get(sv, "") if labels else ""
        others = " / ".join(f'{m["map"]}={m["pairs"][sv]}' for m in labels[1:] if sv in m["pairs"])
        db_flag = ""
        if db:
            db_flag = "○" if sv in set(next(x for x in C["dbCheckCodes"] if x["table"] == db["table"] and x["column"] == db["column"])["values"]) else "—"
        value_rows.append([g["gid"], g["name"], KIND[g["kind"]], DNAME.get(g["domain"], g["domain"]), n, sv, first,
                           labels[0]["map"] if labels else "", others, db_ref, db_flag])
    group_rows.append([g["gid"], g["name"], KIND[g["kind"]], DNAME.get(g["domain"], g["domain"]),
                       None,  # 값 수: formula
                       "○" if labels else "", ", ".join(m["map"] for m in labels),
                       "Y" if g["nullable"] else "",
                       ", ".join(g["usedBy"][:20]) + (f" 외 {len(g['usedBy']) - 20}" if len(g["usedBy"]) > 20 else ""),
                       db_ref, db["logical"] if db else "", db["jaccard"] if db else None, g["file"]])

# ---------------- README sheet (first)
ws = wb.active
ws.title = "README"
ws["A1"] = "차기 포핀즈 목업 코드 카탈로그"
ws["A1"].font = TITLE_FONT
notes = [
    f"생성일 {C['generatedAt']} · 출처 {C['source']}",
    "목업 소스에서 자동 생성한 코드값(공통코드) 목록입니다. 기준 문서가 아니며, 우선순위는 설계서 → db/schema.sql → 화면 소스입니다.",
    "「DB CHECK 후보」는 값 집합의 유사도로 고른 추정입니다. 이 파일은 docs/code-catalog와 같은 원본(code-catalog.json)에서 만들며, 손으로 고친 내용은 다음 최신화 때 덮어써집니다.",
]
for i, t in enumerate(notes, 2):
    ws.cell(row=i, column=1, value=t).font = NOTE_FONT

ws["A6"] = "시트 안내"
ws["A6"].font = Font(name=FONT, bold=True, size=11)
sheet_guide = [
    ("코드그룹", "코드 그룹 1행씩: 종류·도메인·값 수·라벨 맵·사용 필드·DB CHECK 후보"),
    ("코드값", "코드값 1행씩: 코드그룹ID로 코드그룹 시트와 연결. 표시명·DB 존재 여부"),
    ("DB_CHECK", "차기 DB(schema.sql)의 CHECK 코드 컬럼과 목업 대응 후보"),
    ("M_*", "마스터 코드 테이블(목업 리터럴 데이터) 테이블당 1시트"),
]
for i, (a, b) in enumerate(sheet_guide, 7):
    ws.cell(row=i, column=1, value=a).font = Font(name=FONT, bold=True, size=10)
    ws.cell(row=i, column=2, value=b).font = BODY_FONT

ws["A12"] = "도메인별 집계"
ws["A12"].font = Font(name=FONT, bold=True, size=11)
hdr = ["도메인", "코드 그룹", "열거형", "상수 배열", "인라인", "코드값 수", "라벨 있음", "DB 후보 있음"]
for j, h in enumerate(hdr, 1):
    c = ws.cell(row=13, column=j, value=h)
    c.font, c.fill = HEAD_FONT, HEAD_FILL
NG = len(group_rows) + 1  # last data row in 코드그룹
NV = len(value_rows) + 1  # last data row in 코드값
for i, (_, name) in enumerate(DOMAINS, 14):
    G = f"코드그룹!$D$2:$D${NG}"
    ws.cell(row=i, column=1, value=name)
    ws.cell(row=i, column=2, value=f"=COUNTIF({G},A{i})")
    ws.cell(row=i, column=3, value=f'=COUNTIFS({G},A{i},코드그룹!$C$2:$C${NG},"열거형 타입")')
    ws.cell(row=i, column=4, value=f'=COUNTIFS({G},A{i},코드그룹!$C$2:$C${NG},"상수 배열")')
    ws.cell(row=i, column=5, value=f'=COUNTIFS({G},A{i},코드그룹!$C$2:$C${NG},"인라인")')
    ws.cell(row=i, column=6, value=f"=COUNTIF(코드값!$D$2:$D${NV},A{i})")
    ws.cell(row=i, column=7, value=f'=COUNTIFS({G},A{i},코드그룹!$F$2:$F${NG},"○")')
    ws.cell(row=i, column=8, value=f'=COUNTIFS({G},A{i},코드그룹!$J$2:$J${NG},"?*")')
tot = 14 + len(DOMAINS)
ws.cell(row=tot, column=1, value="합계").font = Font(name=FONT, bold=True, size=10)
for j in range(2, 9):
    col = get_column_letter(j)
    c = ws.cell(row=tot, column=j, value=f"=SUM({col}14:{col}{tot - 1})")
    c.font = Font(name=FONT, bold=True, size=10)
for r in ws.iter_rows(min_row=14, max_row=tot - 1):
    for c in r:
        c.font = BODY_FONT
for r in ws.iter_rows(min_row=14, max_row=tot, min_col=2, max_col=8):
    for c in r:
        c.number_format = "#,##0"
ws.cell(row=tot + 1, column=1, value="집계는 코드그룹·코드값 시트를 COUNTIF로 세는 수식입니다.").font = NOTE_FONT
ws.column_dimensions["A"].width = 24
ws.column_dimensions["B"].width = 14
for col in "CDEFGH":
    ws.column_dimensions[col].width = 12

# ---------------- 코드그룹
ws = wb.create_sheet("코드그룹")
headers = ["코드그룹ID", "코드 그룹", "종류", "도메인", "값 수", "라벨", "라벨 맵", "null 허용", "사용 필드", "DB CHECK 후보", "DB 논리명", "유사도", "소스"]
table(ws, headers, group_rows, [11, 34, 12, 18, 7, 6, 30, 8, 50, 34, 22, 7, 46])
for i in range(2, NG + 1):
    c = ws.cell(row=i, column=5, value=f"=COUNTIF(코드값!$A$2:$A${NV},A{i})")
    c.number_format = "#,##0"
    ws.cell(row=i, column=12).number_format = "0.00"
ws["L1"].comment = Comment("목업 코드값 집합과 DB CHECK 값 집합의 Jaccard 유사도(0.5 이상만 후보).", "update-catalogs")

# ---------------- 코드값
ws = wb.create_sheet("코드값")
headers = ["코드그룹ID", "코드 그룹", "종류", "도메인", "순번", "코드값", "표시명", "표시명 출처(라벨 맵)", "다른 라벨", "DB CHECK 후보", "DB에 존재"]
table(ws, headers, value_rows, [11, 34, 12, 18, 6, 30, 30, 30, 40, 34, 9])
ws["K1"].comment = Comment("DB CHECK 후보 컬럼의 허용값에 이 코드값이 있으면 ○, 없으면 —.", "update-catalogs")

# ---------------- DB_CHECK
back = {}
for g in groups:
    for d in g["dbCandidates"]:
        back.setdefault(f'{d["table"]}.{d["column"]}', []).append(g["name"])
ws = wb.create_sheet("DB_CHECK")
rows = []
for s in sorted(C["dbCheckCodes"], key=lambda s: (s["table"], s["column"])):
    k = f'{s["table"]}.{s["column"]}'
    rows.append([s["table"], s["column"], s.get("logical", ""), len(s["values"]), ", ".join(s["values"]), ", ".join(back.get(k, []))])
table(ws, ["테이블", "컬럼", "논리명", "값 수", "허용값", "목업 대응 후보(추정)"], rows, [34, 26, 26, 7, 70, 40])

# ---------------- master tables
used_names = set()
for t in C["masterTables"]:
    name = ("M_" + t["name"].replace("_ROWS", "").replace("_MASTER", ""))[:31]
    while name in used_names:
        name = name[:29] + "_2"
    used_names.add(name)
    ws = wb.create_sheet(name)
    cols = [c for c in t["rows"][0].keys() if any(not isinstance(r.get(c), (dict, list)) and r.get(c) is not None for r in t["rows"])]
    data = []
    for r in t["rows"]:
        row = []
        for c in cols:
            v = r.get(c)
            row.append(v if isinstance(v, (int, float)) and not isinstance(v, bool) and c not in ("srvkbn", "odrcl", "code") else as_text(v) if not isinstance(v, bool) else ("TRUE" if v else "FALSE"))
        data.append(row)
    table(ws, cols, data, [max(10, min(40, max(len(str(c)) + 2, *(len(str(x)) * 1.6 for x in col)))) for c, col in zip(cols, zip(*data))])
    ws.cell(row=len(data) + 3, column=1, value=f"소스: {t['file']} · 코드 {t['keyField']} · 명칭 {t['nameField']}").font = NOTE_FONT

wb.save(OUT)
print(f"wrote {OUT}: groups={len(group_rows)} values={len(value_rows)} db_check={len(C['dbCheckCodes'])} masters={len(C['masterTables'])}")
