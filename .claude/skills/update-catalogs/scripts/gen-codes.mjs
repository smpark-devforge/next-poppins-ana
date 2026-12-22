// Generate code catalog Markdown from codes.json
import fs from 'node:fs';
import path from 'node:path';
const WORK = process.env.CATALOG_WORK || '.';
const GEN_DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';

const C = JSON.parse(fs.readFileSync(path.join(WORK, 'codes.json'), 'utf8'));
const CAT = JSON.parse(fs.readFileSync(process.env.CATALOG_DATA_JSON, 'utf8'));
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const SRC = 'frontend/src/';
const DATE = GEN_DATE;

const DOMAINS = [
  ['01-member', '회원·가족 (ユーザー/会員)'], ['02-nanny', '내니·스태프 (ナニー/ワーカー)'], ['03-order', '오더·의뢰·매칭 (オーダー/依頼/マッチング)'],
  ['04-corporate', '법인·자치체 (法人/自治体)'], ['05-billing', '청구·입금·정산 (請求/入金/精算)'], ['06-master', '서비스·요금 마스터 (マスタ)'],
  ['07-communication', '커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)'], ['08-dashboard', '경영 대시보드·분석 (DX)'], ['09-system', '운영·시스템 공통'],
];
const dTitle = Object.fromEntries(DOMAINS);
const KIND = { enum: '열거형 타입', const: '상수 배열', inline: '인라인(필드 직접 정의)' };

// ---- clean label maps (drop CSS/tone maps)
const cssLike = (v) => /(^|\s)(bg|text|border|ring|from|to|hover|focus|shadow|px|py|rounded|font)-/.test(v) || /^#[0-9a-f]{3,8}$/i.test(v);
const isLabelMap = (m) => {
  const css = m.pairs.filter(([, v]) => cssLike(v)).length;
  if (css * 2 >= m.pairs.length) return false;
  if (/CLASS|TONE|STYLE|COLOR|BORDER|VARIANT|ICON/i.test(m.name) && !/LABEL/i.test(m.name)) return false;
  return true;
};
for (const g of C.groups) g.labelMaps = g.labelMaps.filter(isLabelMap);
// ---- DB match: drop numeric-only code sets
const numeric = (g) => g.values.every((v) => /^-?\d+$/.test(String(v)));
for (const g of C.groups) { if (numeric(g)) g.db = []; g.db = g.db.filter((d) => d.jaccard >= 0.5); }
// ---- domain fallback
const entDomain = new Map(CAT.entities.map((e) => [e.name, e.domain]));
for (const g of C.groups) {
  if (!g.domain) {
    const u = g.usedBy?.[0]?.split('.')[0];
    g.domain = (u && entDomain.get(u)) || '09-system';
  }
}
// ---- anchors
const used = new Map();
const mkId = (s) => { const b = s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); const n = (used.get(b) || 0) + 1; used.set(b, n); return n === 1 ? b : `${b}-${n}`; };
for (const g of C.groups) g.anchor = mkId(g.kind === 'inline' ? `inline-${g.name}` : g.name);

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (s) => '`' + String(s).replace(/`/g, "'").replace(/\|/g, '\\|') + '`';
const entLink = (ef) => { const [e, f] = ef.split('.'); const d = entDomain.get(e); return d ? `[${e}](../data-catalog/${d}.md#${e.toLowerCase()}).${f}` : ef; };
const header = (t) => `# ${t}\n\n> 생성일 ${DATE} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 목업) · [← 코드 카탈로그 목차](README.md)\n`;
const glink = (g, from) => `[${g.kind === 'inline' ? g.name : g.name}](${g.domain === from ? '' : g.domain + '.md'}#${g.anchor})`;

function section(g) {
  const L = [`<a id="${g.anchor}"></a>`, '', `### ${g.name}`, ''];
  const meta = [['종류', KIND[g.kind] + (g.nullable ? ' (null 허용)' : '')], ['소스', code(SRC + g.file)], ['값 수', g.values.length]];
  if (g.usedBy.length) meta.push(['사용 필드', g.usedBy.slice(0, 15).map(entLink).join(', ') + (g.usedBy.length > 15 ? ` 외 ${g.usedBy.length - 15}` : '')]);
  if (g.labelMaps.length) meta.push(['라벨 맵', g.labelMaps.map((m) => `${code(m.name)} @ ${code(m.file)}`).join('<br>')]);
  if (g.db.length) meta.push(['차기 DB CHECK 후보 (추정)', g.db.map((d) => `${code(d.table + '.' + d.column)}${d.logical ? ` (${esc(d.logical)})` : ''} — 일치 ${d.overlap}/${d.dbValues.length}, 유사도 ${d.jaccard}`).join('<br>')]);
  L.push('| 항목 | 내용 |', '|---|---|', ...meta.map(([k, v]) => `| ${k} | ${v} |`), '');
  const maps = g.labelMaps.slice(0, 3);
  const db = g.db[0] ? new Set(g.db[0].dbValues) : null;
  const head = ['코드값', ...maps.map((m, i) => (i === 0 ? `표시명 (${m.name})` : m.name))];
  if (db) head.push(`DB(${g.db[0].table}.${g.db[0].column})`);
  L.push(`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`);
  for (const v of g.values) {
    const row = [code(v), ...maps.map((m) => esc((m.pairs.find(([k]) => k === String(v)) || [])[1] || ''))];
    if (db) row.push(db.has(String(v)) ? '○' : '—');
    L.push(`| ${row.join(' | ')} |`);
  }
  if (db) { const extra = g.db[0].dbValues.filter((x) => !g.values.map(String).includes(x)); if (extra.length) L.push('', `DB에만 있는 값: ${extra.map(code).join(', ')}`); }
  L.push('');
  return L.join('\n');
}

// ---- domain files
const stats = [];
for (const [id, title] of DOMAINS) {
  const gs = C.groups.filter((g) => g.domain === id);
  const order = { enum: 0, const: 1, inline: 2 };
  gs.sort((a, b) => order[a.kind] - order[b.kind] || a.name.localeCompare(b.name));
  stats.push({ id, title, n: gs.length, labeled: gs.filter((g) => g.labelMaps.length).length, db: gs.filter((g) => g.db.length).length });
  const L = [header(`코드 카탈로그 — ${title}`)];
  L.push(`- 코드 그룹 **${gs.length}개** (열거형 ${gs.filter((g) => g.kind === 'enum').length} · 상수 배열 ${gs.filter((g) => g.kind === 'const').length} · 인라인 ${gs.filter((g) => g.kind === 'inline').length}) · 라벨 있음 ${stats.at(-1).labeled} · DB CHECK 후보 있음 ${stats.at(-1).db}`, '');
  L.push('## 목록', '', '| 코드 그룹 | 종류 | 값 | 라벨 | DB CHECK 후보(추정) |', '|---|---|---|:-:|---|');
  for (const g of gs) {
    const vals = g.values.map(String); const vs = vals.slice(0, 6).join(', ') + (vals.length > 6 ? ` … (${vals.length})` : '');
    L.push(`| [${g.name}](#${g.anchor}) | ${KIND[g.kind]} | ${esc(vs)} | ${g.labelMaps.length ? '○' : ''} | ${g.db[0] ? code(g.db[0].table + '.' + g.db[0].column) : '—'} |`);
  }
  L.push('', '## 상세', '');
  for (const g of gs) L.push(section(g));
  fs.writeFileSync(path.join(OUT, `${id}.md`), L.join('\n'));
}

// ---- master code tables
{
  const L = [header('마스터 코드 테이블'), '목업 소스에 리터럴로 들어 있는 마스터 데이터(코드 + 명칭) 전체입니다. 운용 데이터가 아니라 목업 기준의 견본·이행 후보 값입니다.', ''];
  const MT = C.masterTables.map((t) => (t.name === 'ORDER_TYPE_MASTER_ROWS' ? { ...t, keyField: 'srvkbn+odrcl', nameField: 'name' } : t));
  L.push('| 테이블(상수) | 행 수 | 코드 | 명칭 | 요소 타입 | 소스 |', '|---|--:|---|---|---|---|');
  for (const t of MT) L.push(`| [${t.name}](#${t.name.toLowerCase().replace(/_/g, '-')}) | ${t.rows.length} | ${code(t.keyField)} | ${code(t.nameField)} | ${t.elemType ? code(t.elemType) : '—'} | ${code(t.file)} |`);
  L.push('');
  for (const t of MT) {
    const cols = t.columns.filter((c) => t.rows.some((r) => r[c] !== undefined && typeof r[c] !== 'object')).slice(0, 10);
    L.push(`<a id="${t.name.toLowerCase().replace(/_/g, '-')}"></a>`, '', `## ${t.name}`, '', `소스 ${code(SRC + t.file)} · ${t.rows.length}행${t.columns.length > cols.length ? ` · 컬럼 ${t.columns.length}개 중 ${cols.length}개 표시` : ''}`, '');
    L.push(`| ${cols.join(' | ')} |`, `|${cols.map(() => '---').join('|')}|`);
    for (const r of t.rows) L.push(`| ${cols.map((c) => esc(r[c] === undefined ? '' : r[c] === null ? '—' : r[c])).join(' | ')} |`);
    L.push('');
  }
  fs.writeFileSync(path.join(OUT, '20-master-code-tables.md'), L.join('\n'));
}

// ---- DB CHECK reverse view
{
  const L = [header('차기 DB CHECK 코드값과 목업 대응'), '`db/schema.sql`의 CHECK 제약(`컬럼 = ANY (ARRAY[...])`)에 정의된 코드값 집합과, 값이 겹치는 목업 코드 그룹입니다. 대응은 값 집합의 유사도(Jaccard ≥ 0.5, 숫자만으로 된 코드는 제외)로 고른 **추정**입니다.', ''];
  const back = new Map();
  for (const g of C.groups) for (const d of g.db) { const k = `${d.table}.${d.column}`; (back.get(k) || back.set(k, []).get(k)).push(g); }
  const matched = C.dbSets.filter((s) => back.has(`${s.table}.${s.column}`)).length;
  L.push(`- CHECK 코드 컬럼 ${C.dbSets.length}개 중 목업 대응 후보가 있는 것 ${matched}개`, '');
  L.push('| 테이블.컬럼 | 논리명 | 값 | 목업 대응 후보 |', '|---|---|---|---|');
  for (const s of C.dbSets.slice().sort((a, b) => (a.table + a.column).localeCompare(b.table + b.column))) {
    const gs = back.get(`${s.table}.${s.column}`) || [];
    L.push(`| ${code(s.table + '.' + s.column)} | ${esc(s.logical)} | ${esc(s.values.join(', '))} | ${gs.map((g) => glink(g, null)).join(', ') || '—'} |`);
  }
  L.push('');
  fs.writeFileSync(path.join(OUT, '21-db-check-codes.md'), L.join('\n'));
}

// ---- README
{
  const G = C.groups;
  const L = ['# 차기 포핀즈 목업 코드 카탈로그', '', `> 생성일 ${DATE} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 목업) · 관련: [데이터 카탈로그](../data-catalog/README.md)`, ''];
  L.push('## 이 문서는', '', '목업이 쓰는 코드값(상태·구분·종별 등 공통코드)을 소스에서 자동 추출해, 코드 그룹별로 값·표시명(라벨)·사용 필드·차기 DB CHECK 제약과의 대응을 정리한 카탈로그입니다.', '',
    '- **기준이 아닙니다.** 우선순위는 설계서 → 차기 DB 정의(`db/schema.sql`) → 화면 소스이며, 이 카탈로그는 화면 소스를 정리한 것입니다.',
    '- 목업의 코드값은 영문 키(`pending`)와 일본어 값(`自宅`)이 섞여 있습니다. 차기 DB는 대부분 영문 키를 쓰므로, 일본어 값 코드는 DB 후보가 잘 붙지 않습니다.',
    '- 「DB CHECK 후보」와 「라벨 맵」 대응은 기계적으로 고른 **추정**입니다.', '');
  L.push('## 추출 대상', '', '| 종류 | 설명 | 수 |', '|---|---|--:|',
    `| 열거형 타입 | \`type X = 'a' \\| 'b'\` 형태의 export된 리터럴 유니온 | ${G.filter((g) => g.kind === 'enum').length} |`,
    `| 상수 배열 | \`X_OPTIONS = ['a','b'] as const\` 처럼 이름이 *OPTIONS/*KINDS/*TYPES/*STATUSES 등인 문자열 배열 | ${G.filter((g) => g.kind === 'const').length} |`,
    `| 인라인 | 엔티티 필드에 직접 쓴 리터럴 유니온 (같은 값 집합은 하나로 묶음) | ${G.filter((g) => g.kind === 'inline').length} |`,
    `| 라벨 맵 | \`Record<코드타입, string>\` 등 코드→표시명 객체 (CSS 클래스·톤 맵 제외) | ${C.labelMaps.filter(isLabelMap).length} |`,
    `| 마스터 코드 테이블 | \`lib/master/\` 등의 코드+명칭 리터럴 배열 | ${C.masterTables.length} |`,
    `| 차기 DB CHECK 코드 | \`schema.sql\`의 \`= ANY (ARRAY[...])\` 제약 | ${C.dbSets.length} |`, '');
  L.push('## 문서 목록', '', '| 문서 | 코드 그룹 | 라벨 있음 | DB 후보 있음 |', '|---|--:|--:|--:|');
  for (const s of stats) L.push(`| [${s.title}](${s.id}.md) | ${s.n} | ${s.labeled} | ${s.db} |`);
  L.push(`| [마스터 코드 테이블](20-master-code-tables.md) | ${C.masterTables.length} 테이블 | | |`, `| [차기 DB CHECK 코드값과 목업 대응](21-db-check-codes.md) | ${C.dbSets.length} 컬럼 | | |`, '| [code-catalog.xlsx](code-catalog.xlsx) | 스프레드시트판 (Google 스프레드시트·Excel) | | |', '| [code-catalog.json](code-catalog.json) | 기계 판독용 | | |', '');
  L.push('## 코드 그룹 색인 (열거형·상수 배열)', '', '인라인 코드는 각 도메인 문서에 있습니다.', '', '| 코드 그룹 | 도메인 | 값 수 | 라벨 | DB CHECK 후보(추정) |', '|---|---|--:|:-:|---|');
  for (const g of G.filter((g) => g.kind !== 'inline').sort((a, b) => a.name.localeCompare(b.name)))
    L.push(`| ${glink(g, null)} | ${dTitle[g.domain].split(' (')[0]} | ${g.values.length} | ${g.labelMaps.length ? '○' : ''} | ${g.db[0] ? code(g.db[0].table + '.' + g.db[0].column) : '—'} |`);
  L.push('', '## 주의', '', '- 같은 이름의 코드 타입이 여러 파일에 있으면 앵커에 `-2` 등이 붙습니다.', '- 이용 조건은 원본 사본과 같습니다. 개발 참여자 범위 밖으로 공유하지 마세요.', '');
  fs.writeFileSync(path.join(OUT, 'README.md'), L.join('\n'));
}

fs.writeFileSync(path.join(OUT, 'code-catalog.json'), JSON.stringify({
  generatedAt: DATE, source: `poppins-code-and-docs/frontend/src (${EDITION})`,
  codeGroups: C.groups.map((g) => ({ name: g.name, kind: g.kind, domain: g.domain, file: SRC + g.file, values: g.values, nullable: !!g.nullable, usedBy: g.usedBy, labels: g.labelMaps.map((m) => ({ map: m.name, file: SRC + m.file, pairs: Object.fromEntries(m.pairs) })), dbCandidates: g.db.map((d) => ({ table: d.table, column: d.column, logical: d.logical, overlap: d.overlap, jaccard: d.jaccard })) })),
  masterTables: C.masterTables.map((t) => ({ name: t.name, file: SRC + t.file, keyField: t.keyField, nameField: t.nameField, rows: t.rows })),
  dbCheckCodes: C.dbSets,
}, null, 1));
console.log(stats.map((s) => `${s.id}: ${s.n} groups, labeled ${s.labeled}, db ${s.db}`).join('\n'));
