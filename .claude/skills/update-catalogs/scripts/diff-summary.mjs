// Summarize what changed between the previous and the regenerated catalogs.
import fs from 'node:fs';
import path from 'node:path';
const [prevDir, docs] = process.argv.slice(2);
const load = (p) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null);
const pd = load(path.join(prevDir, 'data-catalog.json')), nd = load(path.join(docs, 'data-catalog/data-catalog.json'));
const pc = load(path.join(prevDir, 'code-catalog.json')), nc = load(path.join(docs, 'code-catalog/code-catalog.json'));
const list = (a, n = 15) => (a.length ? a.slice(0, n).join(', ') + (a.length > n ? ` … (+${a.length - n})` : '') : '없음');
const setDiff = (a, b) => a.filter((x) => !b.has(x));
console.log('\n=== 변경 요약 ===');
if (!pd) console.log('(이전 data-catalog.json 없음 — 첫 생성)');
else {
  const key = (e) => `${e.name}@${e.file}`;
  const P = new Map(pd.entities.map((e) => [key(e), e])), N = new Map(nd.entities.map((e) => [key(e), e]));
  const added = setDiff([...N.keys()], new Set(P.keys())), removed = setDiff([...P.keys()], new Set(N.keys()));
  const changed = [...N.keys()].filter((k) => P.has(k) && JSON.stringify(P.get(k).fields.map((f) => [f.name, f.type, f.optional])) !== JSON.stringify(N.get(k).fields.map((f) => [f.name, f.type, f.optional])));
  console.log(`[데이터] 엔티티 ${pd.entities.length} → ${nd.entities.length} (핵심 ${pd.entities.filter((e) => e.core).length} → ${nd.entities.filter((e) => e.core).length})`);
  console.log(`  추가: ${list(added.map((k) => k.split('@')[0]))}`);
  console.log(`  삭제: ${list(removed.map((k) => k.split('@')[0]))}`);
  console.log(`  필드 변경: ${list(changed.map((k) => k.split('@')[0]))}`);
  const lg = (e) => e.fields.filter((f) => f.logicalName).length;
  const lgChanged = [...N.keys()].filter((k) => P.has(k) && JSON.stringify(P.get(k).fields.map((f) => f.logicalName || '')) !== JSON.stringify(N.get(k).fields.map((f) => f.logicalName || '')));
  console.log(`  논리명이 있는 필드 ${pd.entities.reduce((s, e) => s + lg(e), 0)} → ${nd.entities.reduce((s, e) => s + lg(e), 0)} (논리명 변경 엔티티: ${list(lgChanged.map((k) => k.split('@')[0]), 10)})`);
  const rk = (r) => `${r.child}.${r.field}->${r.parent}.${r.parentKey}`;
  const pr = new Set((pd.idRelations || []).map(rk)), nr = new Set((nd.idRelations || []).map(rk));
  console.log(`  ID 관계 ${pr.size} → ${nr.size} (추가 ${list(setDiff([...nr], pr), 8)} / 삭제 ${list(setDiff([...pr], nr), 8)})`);
}
if (!pc) console.log('(이전 code-catalog.json 없음 — 첫 생성)');
else {
  const key = (g) => `${g.kind}:${g.name}@${g.file}`;
  const P = new Map(pc.codeGroups.map((g) => [key(g), g])), N = new Map(nc.codeGroups.map((g) => [key(g), g]));
  const added = setDiff([...N.keys()], new Set(P.keys())), removed = setDiff([...P.keys()], new Set(N.keys()));
  const changed = [...N.keys()].filter((k) => P.has(k) && (JSON.stringify(P.get(k).values) !== JSON.stringify(N.get(k).values) || JSON.stringify(P.get(k).labels) !== JSON.stringify(N.get(k).labels)));
  console.log(`[코드] 코드 그룹 ${pc.codeGroups.length} → ${nc.codeGroups.length}`);
  console.log(`  추가: ${list(added.map((k) => k.split('@')[0]))}`);
  console.log(`  삭제: ${list(removed.map((k) => k.split('@')[0]))}`);
  console.log(`  값·라벨 변경: ${list(changed.map((k) => k.split('@')[0]))}`);
  const rows = (c) => Object.fromEntries(c.masterTables.map((t) => [t.name, t.rows.length]));
  const pr = rows(pc), nr = rows(nc);
  const mt = Object.keys({ ...pr, ...nr }).filter((k) => pr[k] !== nr[k]).map((k) => `${k} ${pr[k] ?? 0}→${nr[k] ?? 0}`);
  console.log(`  마스터 테이블 행 수 변경: ${list(mt)}`);
}
