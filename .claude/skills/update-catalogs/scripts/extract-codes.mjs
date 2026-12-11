// Extract code values (enums, label maps, const code arrays, inline unions, master code tables) + DB CHECK sets
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
const WORK = process.env.CATALOG_WORK || '.';
const GEN_DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';

const ROOT = process.argv[2];
const OUT = process.argv[3];
const SRC = path.join(ROOT, 'frontend/src');
const cat = JSON.parse(fs.readFileSync(process.env.CATALOG_DATA_JSON, 'utf8'));
const raw = JSON.parse(fs.readFileSync(path.join(WORK, 'catalog.json'), 'utf8'));

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(e.name) && !/\.d\.ts$/.test(e.name)) acc.push(p);
  }
  return acc;
}
const rel = (p) => path.relative(SRC, p);
const files = walk(SRC);
const strip = (s) => s.replace(/^['"`]|['"`]$/g, '');
const isExported = (n) => !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Export);
const litVal = (n) => {
  if (!n) return undefined;
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isNumericLiteral(n)) return Number(n.text);
  if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (n.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isPrefixUnaryExpression(n) && ts.isNumericLiteral(n.operand)) return -Number(n.operand.text);
  return undefined;
};
const propName = (p, sf) => (p.name ? strip(p.name.getText(sf)) : null);

const labelMaps = [];  // {name,file,keyType,valueKind,pairs:[[k,label]]}
const constArrays = []; // {name,file,values}
const tables = [];      // {name,file,elemType,rows:[{...}]}

for (const file of files) {
  const r = rel(file);
  const code = fs.readFileSync(file, 'utf8');
  if (!/Record<|as const|\[\s*\{|readonly/.test(code)) continue;
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const visitStmt = (n) => {
    if (!ts.isVariableStatement(n)) return;
    const exp = isExported(n);
    for (const d of n.declarationList.declarations) {
      if (!ts.isIdentifier(d.name) || !d.initializer) continue;
      let init = d.initializer; let typeTxt = d.type ? d.type.getText(sf) : null;
      while (ts.isAsExpression(init) || (ts.isSatisfiesExpression && ts.isSatisfiesExpression(init)) || ts.isParenthesizedExpression(init)) {
        if (!typeTxt && init.type && init.type.getText(sf) !== 'const') typeTxt = init.type.getText(sf);
        init = init.expression;
      }
      const name = d.name.text;
      // label map: Record<K, string | {label}>
      const rec = typeTxt && typeTxt.match(/^(?:Readonly<)?(?:Partial<)?Record<\s*([\w.\[\]'" |]+?)\s*,\s*([\s\S]+)>+$/);
      if (rec && ts.isObjectLiteralExpression(init)) {
        const pairs = [];
        for (const p of init.properties) {
          if (!ts.isPropertyAssignment(p)) continue;
          const k = propName(p, sf); let v = litVal(p.initializer);
          if (v === undefined && ts.isObjectLiteralExpression(p.initializer)) {
            const lp = p.initializer.properties.find((q) => ts.isPropertyAssignment(q) && /^(label|name|title|text|short|displayName)$/.test(propName(q, sf)));
            if (lp) v = litVal(lp.initializer);
          }
          if (typeof v === 'string') pairs.push([k, v]);
        }
        if (pairs.length >= 2 && /^[A-Z]/.test(rec[1].trim()) && !/^string$/.test(rec[1].trim())) labelMaps.push({ name, file: r, exported: exp, keyType: rec[1].trim(), pairs });
        continue;
      }
      if (!exp) continue;
      if (ts.isArrayLiteralExpression(init) && init.elements.length >= 2) {
        const vals = init.elements.map(litVal);
        if (vals.every((v) => typeof v === 'string') && /(OPTIONS|KINDS|TYPES|STATUSES|VALUES|CODES|CATEGORIES|LEVELS|ORDER|STEPS|TABS|PHASES|STAGES|ROLES|MODES)$/.test(name)) {
          constArrays.push({ name, file: r, values: vals });
        } else if (init.elements.every((e) => ts.isObjectLiteralExpression(e))) {
          const rows = init.elements.map((e) => { const o = {}; for (const p of e.properties) if (ts.isPropertyAssignment(p)) { const v = litVal(p.initializer); if (v !== undefined) o[propName(p, sf)] = v; } return o; });
          const elemType = typeTxt ? typeTxt.replace(/^readonly\s+/, '').replace(/\[\]$/, '') : null;
          tables.push({ name, file: r, elemType, rows });
        }
      }
    }
  };
  ts.forEachChild(sf, visitStmt);
}

// ---------- DB CHECK value sets
const schema = fs.readFileSync(path.join(ROOT, 'db/schema.sql'), 'utf8');
const dbSets = [];
let curTable = null;
for (const line of schema.split('\n')) {
  const t = line.match(/^CREATE TABLE public\.(\w+)/); if (t) curTable = t[1];
  if (/^\);/.test(line)) curTable = null;
  if (!curTable || !/CHECK/.test(line)) continue;
  for (const m of line.matchAll(/\(\(?(\w+)\)?(?:::text)? = ANY \(\(?ARRAY\[([^\]]+)\]/g)) {
    const vals = [...m[2].matchAll(/'([^']*)'/g)].map((x) => x[1]);
    if (vals.length >= 2) dbSets.push({ table: curTable, column: m[1], values: vals });
  }
}
const logical = {};
for (const m of schema.matchAll(/COMMENT ON COLUMN public\.(\w+)\.(\w+) IS '([^']*)'/g)) logical[`${m[1]}.${m[2]}`] = m[3];
for (const s of dbSets) s.logical = logical[`${s.table}.${s.column}`] || '';

// ---------- code groups
const domainOfFile = new Map();
for (const e of cat.entities) domainOfFile.set(e.file.replace('frontend/src/', ''), e.domain);
for (const e of cat.enums) domainOfFile.set(e.file.replace('frontend/src/', ''), e.domain);

const groups = [];
for (const en of raw.enums) groups.push({ kind: 'enum', name: en.name, file: en.file, values: en.values.filter((v) => v !== 'null'), nullable: en.values.includes('null'), domain: cat.enums.find((x) => x.name === en.name && x.file === 'frontend/src/' + en.file)?.domain });
for (const a of constArrays) if (!groups.some((g) => g.name === a.name)) groups.push({ kind: 'const', name: a.name, file: a.file, values: a.values });
// inline unions on entity fields, grouped by identical value sets
const inline = new Map();
for (const e of cat.entities) for (const f of e.fields) {
  if (f.isFunction) continue;
  const t = f.type.replace(/\s*\|\s*(null|undefined)\b/g, '').trim();
  if (!/^(['"])[^'"]*\1(\s*\|\s*(['"])[^'"]*\3)+$/.test(t)) continue;
  const vals = [...t.matchAll(/['"]([^'"]*)['"]/g)].map((m) => m[1]);
  const key = vals.join('\u0001');
  if (!inline.has(key)) inline.set(key, { kind: 'inline', name: `${e.name}.${f.name}`, file: e.file.replace('frontend/src/', ''), values: vals, domain: e.domain, fields: [] });
  inline.get(key).fields.push(`${e.name}.${f.name}`);
}
groups.push(...inline.values());

// usage (enum referenced by entity fields)
for (const g of groups) {
  if (g.kind === 'inline') { g.usedBy = g.fields; continue; }
  const re = new RegExp(`\\b${g.name}\\b`);
  g.usedBy = [];
  for (const e of cat.entities) for (const f of e.fields) if (!f.isFunction && re.test(f.type)) g.usedBy.push(`${e.name}.${f.name}`);
  if (!g.domain) g.domain = domainOfFile.get(g.file) || null;
}
// labels
for (const g of groups) {
  const maps = labelMaps.filter((m) => m.keyType === g.name || m.keyType.split('|').map((s) => s.trim()).includes(g.name) || (g.kind === 'const' && m.keyType.includes(g.name)));
  // also maps whose keys exactly cover the values (for inline / const)
  const vset = new Set(g.values.map(String));
  const keyCover = labelMaps.filter((m) => !maps.includes(m) && g.values.length >= 2 && m.pairs.length === vset.size && m.pairs.every(([k]) => vset.has(k)));
  g.labelMaps = [...maps, ...(g.kind !== 'enum' ? keyCover : [])].map((m) => ({ name: m.name, file: m.file, pairs: m.pairs }));
}
// DB match
for (const g of groups) {
  const A = new Set(g.values.map(String));
  const c = [];
  for (const s of dbSets) {
    const B = new Set(s.values); const inter = [...A].filter((x) => B.has(x)).length;
    if (inter < 2) continue;
    const jac = inter / new Set([...A, ...B]).size;
    if (jac >= 0.5 || inter === A.size) c.push({ table: s.table, column: s.column, logical: s.logical, dbValues: s.values, overlap: inter, jaccard: Math.round(jac * 100) / 100 });
  }
  c.sort((a, b) => b.jaccard - a.jaccard || b.overlap - a.overlap);
  g.db = c.slice(0, 3);
}

// master code tables: entity-typed arrays with a code-ish key + name-ish field
const KEY = /^(code|id|\w+Code|\w+Id|cpnId|optCode|odrcl|srvkbn|planId|rewardCode)$/;
const NAME = /^(name|label|displayName|title|srvName|municipalityName|categoryName)$/;
const masterTables = tables.filter((t) => t.rows.length >= 2 && /^(lib\/master\/|lib\/service|lib\/reward|lib\/product|lib\/work-attribute|lib\/worker-grade|lib\/subsidy|lib\/mock-data-biz|types\/)/.test(t.file))
  .map((t) => { const keys = Object.keys(t.rows[0] || {}); const k = keys.find((x) => KEY.test(x)); const n = keys.find((x) => NAME.test(x)); return k && n ? { ...t, keyField: k, nameField: n, columns: keys } : null; })
  .filter(Boolean);

fs.writeFileSync(OUT, JSON.stringify({ groups, labelMaps, dbSets, masterTables }, null, 1));
const by = {}; for (const g of groups) by[g.kind] = (by[g.kind] || 0) + 1;
console.log({ groups: groups.length, by, labelMaps: labelMaps.length, labeled: groups.filter((g) => g.labelMaps.length).length, dbSets: dbSets.length, dbMatched: groups.filter((g) => g.db.length).length, masterTables: masterTables.map((t) => `${t.name}(${t.rows.length}) ${t.keyField}/${t.nameField}`) });
