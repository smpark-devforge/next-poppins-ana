// Generate docs/page-catalog: one document per routed page of the selected apps.
// Combines the automatic extraction (extract-pages.mjs) with hand-written usage notes (page-notes/*.json).
// Usage: node gen-pages.mjs <pages.json> <data-catalog.json> <code-catalog.json> <notes dir> <out dir> [apps=admin,biz,dx]
import fs from 'node:fs';
import path from 'node:path';

const [PAGES_JSON, DATA_JSON, CODE_JSON, NOTES, OUT, APPS = 'admin,biz,dx'] = process.argv.slice(2);
const P = JSON.parse(fs.readFileSync(PAGES_JSON, 'utf8'));
const D = JSON.parse(fs.readFileSync(DATA_JSON, 'utf8'));
const C = JSON.parse(fs.readFileSync(CODE_JSON, 'utf8'));
const apps = APPS.split(',');
const DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';

const APP_NAME = { admin: '관리자 앱 (/admin)', nanny: '시터 앱 (/nanny)', 'ai-agent': 'AI 에이전트 (/ai-agent)', biz: '업무 관리 (/biz)', dx: 'DX (/dx)', corp: '법인 My 페이지 (/corp)', silver: '실버 (/silver)' };

// ---- link targets in the other catalogs (paths relative to page-catalog/<app>/)
const entDomain = new Map(); for (const e of D.entities) if (!entDomain.has(e.name)) entDomain.set(e.name, e.domain);
const used = new Map();
const mkId = (s) => { const b = s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); const n = (used.get(b) || 0) + 1; used.set(b, n); return n === 1 ? b : `${b}-${n}`; };
const codeAnchor = new Map(); for (const g of C.codeGroups) { const a = mkId(g.kind === 'inline' ? `inline-${g.name}` : g.name); if (g.kind !== 'inline' && !codeAnchor.has(g.name)) codeAnchor.set(g.name, { domain: g.domain, anchor: a }); }
const storeByName = new Map(D.stores.map((s) => [s.name, s]));
const storesMd = path.join(path.dirname(DATA_JSON), '10-stores.md');
const stateTypeOk = new Set(fs.existsSync(storesMd) ? [...fs.readFileSync(storesMd, 'utf8').matchAll(/^### (\S+)/gm)].map((m) => m[1]) : []);
const datasetNames = new Set(D.datasets.map((d) => d.name));

const DC = '../../data-catalog/'; const CC = '../../code-catalog/';
const entHref = (n) => `${DC}${entDomain.get(n)}.md#${n.toLowerCase()}`;
const codeHref = (n) => { const c = codeAnchor.get(n); return `${CC}${c.domain}.md#${c.anchor}`; };
const storeHref = (n) => { const s = storeByName.get(n); return s?.stateType && stateTypeOk.has(s.stateType) ? `${DC}10-stores.md#${s.stateType.toLowerCase()}` : `${DC}10-stores.md`; };
const code = (s) => `\`${s}\``;
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

// `Name` or `Name.field` inside note text -> link to the catalogs
// names declared inside the page's own files are not linked (they only share a name with a catalog item)
function linkify(text, local = new Set()) {
  return esc(text).replace(/`([A-Za-z_$][\w$]*)((?:\.[\w$]+)*)(\(\))?`/g, (m, n, rest, call) => {
    if (local.has(n)) return m;
    if (entDomain.has(n)) return `[${code(n + rest)}](${entHref(n)})`;
    if (codeAnchor.has(n)) return `[${code(n + rest)}](${codeHref(n)})`;
    if (storeByName.has(n)) return `[${code(n + rest)}](${storeHref(n)})`;
    if (datasetNames.has(n) || datasetNames.has(n + '()')) return `[${code(n + rest + (call || ''))}](${DC}11-datasets.md)`;
    return m;
  });
}

// ---- dataset classification
const LABELISH = /(_LABELS?|_TONES?|_COLORS?|_ICONS?|_CLASS(ES)?|_STYLES?|_OPTIONS|_COLUMNS|_SCHEMA|_MESSAGES?|_TEXTS?|_HINTS?|_DESCRIPTIONS?|_EMOJI|_BADGES?|_TITLES?|_PLACEHOLDERS?)$|^MSG_/;
const elemType = (t) => (t || '').replace(/^readonly\s+/, '').replace(/\[\]$/, '').replace(/^Array<(.+)>$/, '$1').trim();
function dsClass(d) {
  if (LABELISH.test(d.name.replace(/\(\)$/, '')) || /^Record<[^,]+,\s*(string|BadgeTone|[A-Z]\w*Tone)>$/.test(d.type || '')) return 'label';
  if ((d.kind === 'array' || d.kind === 'generator') && entDomain.has(elemType(d.type))) return 'record';
  return 'const';
}

const viaText = (via, page) => {
  const v = via.map((f) => (f === page ? '화면 본체' : f.replace(/^(pages|components|hooks|lib)\//, '').replace(/\.tsx?$/, '')));
  return esc(v.slice(0, 3).join(', ') + (v.length > 3 ? ` 외 ${v.length - 3}` : ''));
};
const list = (xs, n = 8) => (xs.length ? xs.slice(0, n).map(code).join(', ') + (xs.length > n ? ` 외 ${xs.length - n}` : '') : '—');

// ---- notes
function readNotes(file) {
  const f = path.join(NOTES, file.replace(/\.tsx?$/, '.json'));
  if (!fs.existsSync(f)) return null;
  try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error(`WARN: ${f}: ${e.message}`); return null; }
}

const docName = (r) => path.basename(r.file).replace(/\.tsx?$/, '');
const appOf = (r) => r.path.split('/')[1];
const routesOf = (app) => P.routes.filter((r) => appOf(r) === app);

function pageDoc(r, app) {
  const p = P.pages[r.file]; const n = readNotes(r.file);
  const others = P.routes.filter((x) => x.file === r.file && x.path !== r.path).map((x) => x.path);
  const L = [];
  L.push(`# ${n?.title ? `${n.title} — ` : ''}${r.component}`, '');
  L.push(`> 생성일 ${DATE} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 목업) · [← 화면 카탈로그 목차](../README.md)`, '');
  if (n && n.sourceHash !== p.sourceHash) L.push(`> ⚠️ 데이터 활용 요약을 쓴 뒤 화면 소스가 바뀌었습니다(요약 기준 \`${n.sourceHash}\`, 현재 \`${p.sourceHash}\`). 요약 내용을 다시 확인해야 합니다.`, '');
  L.push('| 항목 | 내용 |', '|---|---|');
  L.push(`| URL | ${code(r.path)}${others.length ? ` (같은 화면: ${others.map(code).join(', ')})` : ''} |`);
  L.push(`| 화면 파일 | ${code(r.file)} (${code(r.exportName)}) |`);
  if (r.params.length) L.push(`| URL 파라미터 | ${r.params.map(code).join(', ')} |`);
  if (p.queryKeys.length) L.push(`| URL 쿼리 키 | ${p.queryKeys.map(code).join(', ')} |`);
  L.push(`| 포함 파일 | 화면·컴포넌트 ${p.uiFiles.length}개, ${p.lines.toLocaleString('en-US')}줄 |`, '');

  const LOCAL = new Set(p.localNames || []);
  // hand-written usage
  if (n) {
    L.push('## 화면 개요', '', linkify(n.purpose || '', LOCAL), '');
    if (n.sections?.length) {
      L.push('## 영역별 데이터 활용', '', '| 영역 | 데이터 | 활용 |', '|---|---|---|');
      for (const s of n.sections) L.push(`| ${linkify(s.area, LOCAL)} | ${linkify(s.data, LOCAL)} | ${linkify(s.usage, LOCAL)} |`);
      L.push('');
    }
    if (n.filters?.length) { L.push('## 검색·필터 조건', ''); for (const f of n.filters) L.push(`- ${linkify(f, LOCAL)}`); L.push(''); }
    if (n.actions?.length) {
      L.push('## 조작과 데이터 변경', '', '| 조작 | 바뀌는 데이터 |', '|---|---|');
      for (const a of n.actions) L.push(`| ${linkify(a.label, LOCAL)} | ${linkify(a.effect, LOCAL)} |`);
      L.push('');
    }
    if (n.notes?.length) { L.push('## 목업 특이사항', ''); for (const x of n.notes) L.push(`- ${linkify(x, LOCAL)}`); L.push(''); }
  } else {
    L.push('## 화면 개요', '', '_데이터 활용 요약이 아직 없습니다. 아래 자동 추출 결과만 있습니다._', '');
  }

  // automatic extraction
  L.push('## 사용 데이터 (자동 추출)', '', '화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.', '');
  const direct = p.stores.filter((s) => !s.indirect); const indirect = p.stores.filter((s) => s.indirect);
  if (direct.length) {
    L.push(`### 상태 저장소 (store) ${direct.length}개`, '', '| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |', '|---|---|---|---|');
    for (const s of direct) L.push(`| [${code(s.name)}](${storeHref(s.name)}) | ${s.wholeState ? '(상태 전체)' : list(s.reads)} | ${list(s.actions)} | ${viaText(s.via, r.file)} |`);
    if (indirect.length) L.push('', `데이터 hook·lib 안에서만 쓰는 store: ${indirect.map((s) => `[${code(s.name)}](${storeHref(s.name)})`).join(', ')}`);
    L.push('');
  }
  if (p.hooks.length) {
    L.push(`### 데이터 hook ${p.hooks.length}개`, '', '| hook | 파일 | 사용 위치 |', '|---|---|---|');
    for (const h of p.hooks) L.push(`| ${code(h.name)} | ${code(h.file)} | ${viaText(h.via, r.file)} |`);
    L.push('');
  }
  if (p.entities.length) {
    L.push(`### 엔티티·타입 ${p.entities.length}개`, '', p.entities.map((e) => `[${code(e.name)}](${entHref(e.name)})`).join(' · '), '');
  }
  const ds = p.datasets.map((d) => ({ ...d, cls: dsClass(d) }));
  const rec = ds.filter((d) => d.cls === 'record'); const cst = ds.filter((d) => d.cls === 'const'); const lab = ds.filter((d) => d.cls === 'label');
  if (rec.length) {
    L.push(`### 목업 레코드 데이터 ${rec.length}개`, '', '실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.', '', '| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |', '|---|--:|---|---|---|');
    for (const d of rec) { const t = elemType(d.type); L.push(`| ${code(d.name)} | ${d.count ?? '—'} | [${code(t)}](${entHref(t)}) | ${d.hop === 'direct' ? '직접' : 'lib'} | ${code(d.file.replace('frontend/src/', ''))} |`); }
    L.push('');
  }
  if (p.codeGroups.length) {
    L.push(`### 코드값 ${p.codeGroups.length}개`, '', p.codeGroups.map((g) => `[${code(g.name)}](${codeHref(g.name)})`).join(' · '), '');
  }
  if (cst.length || lab.length) {
    L.push('### 상수·설정과 라벨', '', `<details><summary>마스터·설정 상수 ${cst.length}개, 라벨·표시용 상수 ${lab.length}개</summary>`, '');
    if (cst.length) L.push(`**마스터·설정 상수**: ${cst.map((d) => code(d.name) + (d.hop === 'direct' ? '' : '¹')).join(', ')}`, '');
    if (lab.length) L.push(`**라벨·표시용**: ${lab.map((d) => code(d.name) + (d.hop === 'direct' ? '' : '¹')).join(', ')}`, '');
    L.push('¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.', '', '</details>', '');
  }
  if (p.libs.length) {
    L.push('### 업무 로직 모듈', '', `<details><summary>${p.libs.length}개 모듈</summary>`, '', '| 모듈 | 쓰는 함수·상수 | 사용 위치 |', '|---|---|---|');
    for (const l of p.libs) L.push(`| ${code(l.name)} | ${list(l.names, 6)} | ${viaText(l.via, r.file)} |`);
    L.push('', '</details>', '');
  }
  L.push('### 포함 파일', '', `<details><summary>${p.uiFiles.length}개</summary>`, '', ...p.uiFiles.map((f) => `- ${code(f)}`), '', '</details>', '');
  return L.join('\n');
}

// ---- write
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const idx = []; let noted = 0, stale = 0, total = 0;
for (const app of apps) {
  const rs = routesOf(app); const dir = path.join(OUT, app); fs.mkdirSync(dir, { recursive: true });
  const done = new Set(); const rows = [];
  for (const r of rs) {
    if (!r.file) { rows.push(`| ${code(r.path)} | → ${code(r.redirect || '—')} (리다이렉트) | | | |`); continue; }
    const n = readNotes(r.file); const p = P.pages[r.file];
    if (!done.has(r.file)) { fs.writeFileSync(path.join(dir, docName(r) + '.md'), pageDoc(r, app)); done.add(r.file); total++; if (n) { noted++; if (n.sourceHash !== p.sourceHash) stale++; } }
    rows.push(`| ${code(r.path)} | [${n?.title ? esc(n.title) : r.component}](${app}/${docName(r)}.md) | ${n ? linkify(n.purpose).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') : '_요약 없음_'} | ${p.stores.filter((s) => !s.indirect).length} / ${p.datasets.filter((d) => dsClass(d) === 'record').length} / ${p.entities.length} | ${p.lines.toLocaleString('en-US')} |`);
  }
  idx.push(`## ${APP_NAME[app] || app}`, '', `라우트 ${rs.length}개 (화면 ${done.size}개, 리다이렉트 ${rs.filter((r) => !r.file).length}개)`, '', '| URL | 화면 | 개요 | store / 레코드 데이터 / 엔티티 | 줄 수 |', '|---|---|---|--:|--:|', ...rows, '');
}
const readme = [
  '# 화면(페이지) 카탈로그', '',
  `> 생성일 ${DATE} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 목업) · 관련: [데이터 카탈로그](../data-catalog/README.md) · [코드 카탈로그](../code-catalog/README.md)`, '',
  '목업의 화면(라우트)마다 어떤 데이터를 쓰고, 화면에서 그 데이터가 어떻게 쓰이는지를 정리했습니다. 데이터 카탈로그가 "엔티티를 어느 앱이 쓰는가"를 보여 준다면, 이 카탈로그는 반대로 "이 화면은 어떤 데이터를 쓰는가"를 보여 줍니다.', '',
  '- **기준 문서가 아닙니다.** 우선순위는 ① 설계서 → ② 차기 DB 정의(`db/schema.sql`) → ③ 화면 소스이며, 이 카탈로그는 ③을 정리한 것입니다.',
  `- 현재 대상 앱: ${apps.map((a) => APP_NAME[a] || a).join(', ')}. 화면 ${total}개 중 ${noted}개에 데이터 활용 요약이 있습니다${stale ? ` (그중 ${stale}개는 요약 뒤 소스가 바뀌어 재확인 필요)` : ''}.`, '',
  '## 문서 구성', '',
  '화면 문서는 두 부분으로 되어 있습니다.', '',
  '| 부분 | 내용 | 만드는 방법 |', '|---|---|---|',
  '| 화면 개요 · 영역별 데이터 활용 · 검색·필터 조건 · 조작과 데이터 변경 · 목업 특이사항 | 화면에서 데이터가 어떻게 표시·입력·변경되는지 | 소스를 읽고 쓴 요약(`.claude/skills/update-catalogs/page-notes/`). 생성기가 합쳐 넣음 |',
  '| 사용 데이터 (자동 추출) | store(읽는 상태·액션), 데이터 hook, 엔티티, 목업 레코드 데이터, 코드값, 상수, 업무 로직 모듈 | `App.tsx` 라우트에서 화면 파일을 찾고, 화면·컴포넌트의 import와 호출을 따라가 자동 추출 |', '',
  '- 요약에는 화면 소스의 해시가 함께 저장됩니다. 목업이 바뀌어 해시가 달라지면 화면 문서 맨 위에 ⚠️ 표시가 붙습니다.',
  '- 자동 추출은 화면·컴포넌트 파일이 import한 이름만 셉니다(화면 안에서 직접 정의한 같은 이름은 세지 않고 링크도 걸지 않음). 다른 라우트 화면 파일로는 따라 들어가지 않습니다. lib 모듈과 데이터 hook은, 화면이 import한 함수·상수가 같은 파일 안에서 참조하는 것과 그 모듈이 import한 데이터셋까지 한 단계만 따라갑니다.',
  '- 컴포넌트는 파일 단위로 따라갑니다. 한 파일에 컴포넌트가 여러 개 있으면, 화면이 쓰지 않는 컴포넌트의 store 호출도 자동 추출에 잡힐 수 있습니다. 실제로 화면에서 쓰는지는 위쪽 「영역별 데이터 활용」과 「조작과 데이터 변경」을 기준으로 봅니다.',
  '- store의 「읽는 상태」와 「호출하는 액션」은 store 파일의 State 타입에서 함수형 멤버인지로 나눕니다.',
  '- 「목업 레코드 데이터」는 요소 타입이 데이터 카탈로그 엔티티인 배열·생성 함수입니다. 실제 구현에서 API·DB 조회로 바뀌어야 할 대상입니다.', '',
  ...idx,
].join('\n');
fs.writeFileSync(path.join(OUT, 'README.md'), readme);
// machine-readable copy (for the change summary)
const sel = P.routes.filter((r) => apps.includes(appOf(r)));
const json = { generatedAt: DATE, source: EDITION, apps, routes: sel, pages: Object.fromEntries(sel.filter((r) => r.file).map((r) => { const p = P.pages[r.file]; const n = readNotes(r.file); return [r.file, { ...p, notes: n ? { title: n.title, sourceHash: n.sourceHash, stale: n.sourceHash !== p.sourceHash } : null }]; })) };
fs.writeFileSync(path.join(OUT, 'page-catalog.json'), JSON.stringify(json, null, 1));
const staleList = Object.entries(json.pages).filter(([, p]) => p.notes?.stale).map(([f]) => f);
const missing = Object.entries(json.pages).filter(([, p]) => !p.notes).map(([f]) => f);
console.log(`page-catalog: apps=${apps.join(',')} pages=${total} noted=${noted} stale=${stale}`);
if (staleList.length) console.log('  요약 재확인 필요(소스 변경):', staleList.join(', '));
if (missing.length) console.log('  요약 없음:', missing.join(', '));
