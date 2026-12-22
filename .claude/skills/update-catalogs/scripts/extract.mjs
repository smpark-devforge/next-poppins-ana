// Extract a data catalog from the mockup frontend source using the TS compiler API.
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2];            // poppins-code-and-docs
const OUT = process.argv[3];             // output json
const SRC = path.join(ROOT, 'frontend/src');

const DATA_DIRS = ['types', 'models', 'lib', 'store', 'hooks/data', 'tier'];
const UI_DIRS = ['pages', 'components', 'hooks'];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(e.name) && !/\.d\.ts$/.test(e.name) && !/\.test\./.test(e.name)) acc.push(p);
  }
  return acc;
}
const rel = (p) => path.relative(SRC, p);

const dataFiles = [...new Set(DATA_DIRS.flatMap((d) => walk(path.join(SRC, d))))]
  .filter((f) => !(rel(f).startsWith('hooks/') && !rel(f).startsWith('hooks/data/')));
const allFiles = walk(SRC);

const entities = [];   // object-shaped types
const enums = [];      // literal unions
const aliases = [];    // other aliases
const datasets = [];   // mock constants / generators
const stores = [];     // zustand stores

const txt = (node, sf) => node.getText(sf).replace(/\s+/g, ' ').trim();
const isExported = (n) => !!(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Export);

function literalUnion(typeNode, sf) {
  if (!typeNode) return null;
  const parts = ts.isUnionTypeNode(typeNode) ? typeNode.types : [typeNode];
  const vals = [];
  for (const t of parts) {
    if (ts.isLiteralTypeNode(t)) {
      if (t.literal.kind === ts.SyntaxKind.NullKeyword) { vals.push('null'); continue; }
      vals.push(txt(t.literal, sf).replace(/^['"]|['"]$/g, ''));
    } else return null;
  }
  return vals.length >= 1 && (ts.isUnionTypeNode(typeNode) || vals.length === 1) ? vals : null;
}

function membersOf(members, sf) {
  const fields = [];
  for (const m of members) {
    if (ts.isPropertySignature(m) && m.name) {
      const tn = m.type;
      const isFn = tn && ts.isFunctionTypeNode(tn);
      fields.push({
        name: txt(m.name, sf).replace(/^['"]|['"]$/g, ''),
        type: tn ? txt(tn, sf) : 'any',
        optional: !!m.questionToken,
        readonly: !!(m.modifiers || []).find((x) => x.kind === ts.SyntaxKind.ReadonlyKeyword),
        isFunction: !!isFn,
      });
    } else if (ts.isMethodSignature(m)) {
      fields.push({ name: txt(m.name, sf), type: txt(m, sf), optional: !!m.questionToken, isFunction: true });
    } else if (ts.isIndexSignatureDeclaration(m)) {
      fields.push({ name: '[index]', type: txt(m, sf), optional: false });
    }
  }
  return fields;
}

// Expand intersections / type literal for aliases
function objectShape(typeNode, sf) {
  if (!typeNode) return null;
  if (ts.isTypeLiteralNode(typeNode)) return { fields: membersOf(typeNode.members, sf), bases: [] };
  if (ts.isIntersectionTypeNode(typeNode)) {
    const fields = []; const bases = [];
    for (const t of typeNode.types) {
      if (ts.isTypeLiteralNode(t)) fields.push(...membersOf(t.members, sf));
      else bases.push(txt(t, sf));
    }
    if (fields.length || bases.length) return { fields, bases };
  }
  return null;
}

for (const file of dataFiles) {
  const code = fs.readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const r = rel(file);
  const isStore = r.startsWith('store/');

  ts.forEachChild(sf, (n) => {
    const exp = isExported(n);
    if (ts.isInterfaceDeclaration(n) && (exp || isStore)) {
      const bases = (n.heritageClauses || []).flatMap((h) => h.types.map((t) => txt(t, sf)));
      entities.push({ name: n.name.text, file: r, kind: 'interface', exported: exp, bases, fields: membersOf(n.members, sf) });
    } else if (ts.isTypeAliasDeclaration(n) && (exp || isStore)) {
      const lu = literalUnion(n.type, sf);
      if (lu) { enums.push({ name: n.name.text, file: r, values: lu }); return; }
      const shape = objectShape(n.type, sf);
      if (shape) { entities.push({ name: n.name.text, file: r, kind: 'type', exported: exp, ...shape }); return; }
      aliases.push({ name: n.name.text, file: r, type: txt(n.type, sf).slice(0, 300) });
    } else if (ts.isVariableStatement(n)) {
      for (const d of n.declarationList.declarations) {
        if (!ts.isIdentifier(d.name) || !d.initializer) continue;
        const name = d.name.text;
        let init = d.initializer;
        let annotated = d.type ? txt(d.type, sf) : null;
        while (ts.isAsExpression(init) || ts.isSatisfiesExpression?.(init) || ts.isParenthesizedExpression(init)) {
          if (!annotated && (ts.isAsExpression(init) || ts.isSatisfiesExpression?.(init)) && init.type && !/^const$/.test(txt(init.type, sf))) annotated = txt(init.type, sf);
          init = init.expression;
        }
        // zustand store
        if (isStore && /^use\w+Store$/.test(name)) {
          const s = txt(init, sf);
          const stateType = (s.match(/create<\s*([\w.]+)/) || [])[1] || null;
          const persistName = (s.match(/name:\s*['"]([^'"]+)['"]/) || [])[1] || null;
          const storage = /sessionStorage/.test(s) ? 'sessionStorage' : persistName ? 'localStorage' : 'memory';
          const seeds = [...new Set((s.match(/\b(mock[A-Z]\w*|generate[A-Z]\w*|[A-Z][A-Z0-9_]{3,})\b/g) || []))].slice(0, 12);
          stores.push({ name, file: r, stateType, persistName, storage, seeds });
          continue;
        }
        if (!exp) continue;
        let count = null; let kind = null;
        if (ts.isArrayLiteralExpression(init)) { count = init.elements.length; kind = 'array'; }
        else if (ts.isObjectLiteralExpression(init)) { count = init.properties.length; kind = 'object'; }
        else if (ts.isCallExpression(init)) { kind = 'computed'; }
        else continue;
        const isMockish = /^(mock|MOCK|SAMPLE|sample|seed|SEED)|[A-Z_]{4,}|Mock|Seed|MASTER|Master/.test(name) || /mock-|master/.test(r);
        if (!isMockish) continue;
        // element type guess
        let elemType = annotated;
        if (!elemType && kind === 'array' && init.elements[0] && ts.isObjectLiteralExpression(init.elements[0])) elemType = null;
        datasets.push({ name, file: r, kind, count, type: elemType, keys: kind === 'array' && init.elements[0] && ts.isObjectLiteralExpression(init.elements[0]) ? init.elements[0].properties.map((p) => p.name ? txt(p.name, sf) : '…').slice(0, 20) : null });
      }
    } else if (ts.isFunctionDeclaration(n) && exp && n.name && /^(generate|build|create|make)[A-Z]\w*(s|Rows|List|Data|Seed)$/.test(n.name.text) && n.type) {
      datasets.push({ name: n.name.text + '()', file: r, kind: 'generator', count: null, type: txt(n.type, sf) });
    }
  });
}

// ---- usage across UI areas
const areaOf = (r) => {
  const m = r.match(/^(pages|components)\/([^/]+)/);
  if (!m) return null;
  const a = m[2];
  const map = { 'ai-agent': 'member', member: 'member', nanny: 'nanny', admin: 'admin', biz: 'biz', corp: 'corp', dx: 'dx', dashboard: 'dx', silver: 'silver' };
  return map[a] || (m[1] === 'components' ? 'common' : a);
};
const uiTexts = allFiles.filter((f) => /^(pages|components)\//.test(rel(f))).map((f) => ({ r: rel(f), area: areaOf(rel(f)), t: fs.readFileSync(f, 'utf8') }));
const dataTexts = dataFiles.map((f) => ({ r: rel(f), t: fs.readFileSync(f, 'utf8') }));

const nameCount = {};
for (const e of [...entities, ...enums]) nameCount[e.name] = (nameCount[e.name] || 0) + 1;

function usage(name, ownFile) {
  const re = new RegExp(`\\b${name}\\b`);
  const areas = new Set(); const uiFiles = [];
  for (const u of uiTexts) if (re.test(u.t)) { areas.add(u.area); uiFiles.push(u.r); }
  const dataRefs = dataTexts.filter((d) => d.r !== ownFile && re.test(d.t)).map((d) => d.r);
  return { areas: [...areas].sort(), uiFiles: uiFiles.length, uiSample: uiFiles.slice(0, 6), dataRefs: dataRefs.length };
}
for (const e of entities) Object.assign(e, { usage: usage(e.name, e.file), dup: nameCount[e.name] > 1 });
for (const e of enums) Object.assign(e, { usage: usage(e.name, e.file), dup: nameCount[e.name] > 1 });

// ---- DB schema (for heuristic mapping)
const schema = fs.readFileSync(path.join(ROOT, 'db/schema.sql'), 'utf8');
const tables = {};
for (const m of schema.matchAll(/CREATE TABLE public\.(\w+) \(([\s\S]*?)\n\);/g)) {
  const cols = [];
  for (const line of m[2].split('\n')) {
    const c = line.trim().match(/^(\w+)\s+/);
    if (c && !/^(CONSTRAINT|PRIMARY|UNIQUE|CHECK|EXCLUDE|FOREIGN)$/i.test(c[1])) cols.push(c[1]);
  }
  tables[m[1]] = { cols, logical: {} };
}
for (const m of schema.matchAll(/COMMENT ON COLUMN public\.(\w+)\.(\w+) IS '([^']*)'/g)) if (tables[m[1]]) tables[m[1]].logical[m[2]] = m[3];
for (const m of schema.matchAll(/COMMENT ON TABLE public\.(\w+) IS '([^']*)'/g)) if (tables[m[1]]) tables[m[1]].comment = m[2];

const snake = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/([A-Z])([A-Z][a-z])/g, '$1_$2').toLowerCase();
const GENERIC = new Set(['id', 'name', 'status', 'note', 'notes', 'label', 'type', 'created_at', 'updated_at', 'date', 'title', 'description', 'kind', 'amount', 'memo', 'category', 'value', 'body', 'content', 'valid_from', 'valid_to', 'created_by', 'updated_by', 'start_time', 'end_time', 'weekday', 'reason', 'requested_by', 'requested_at', 'address', 'display_name', 'sort_order', 'is_active', 'remarks', 'code', 'emoji', 'summary', 'priority', 'message', 'text', 'url', 'email', 'phone', 'month', 'year', 'count', 'total', 'quantity', 'unit', 'rate', 'price']);
for (const e of entities) {
  const fs_ = e.fields.filter((f) => !f.isFunction).map((f) => snake(f.name));
  if (fs_.length < 2) { e.dbCandidates = []; continue; }
  const cands = [];
  for (const [t, info] of Object.entries(tables)) {
    const set = new Set(info.cols);
    const hit = fs_.filter((f) => set.has(f));
    const strong = hit.filter((h) => !GENERIC.has(h));
    // name similarity bonus
    const en = snake(e.name).replace(/_(row|record|entry|item|data|summary|detail|info)$/, '');
    const nameHit = t === en || t === en + 's' || t === en + 'es' || t.replace(/s$/, '') === en;
    const score = strong.length * 2 + hit.length + (nameHit ? 4 : 0);
    if (strong.length >= 3 || (nameHit && hit.length >= 1)) cands.push({ table: t, hit, score, nameHit });
  }
  cands.sort((a, b) => b.score - a.score);
  e.dbCandidates = cands.slice(0, 3);
}

// ---- logical names (論理名) for entity fields
// The mockup source carries no comments, so logical names are resolved from, in order:
//  glossary (field-glossary.json, manual) > DB candidate table column comment > screen label maps
//  used with the entity > DB column-comment dictionary (dominant meaning only) > screen label agreed by 2+ label maps. Unresolved fields stay blank.
const HAS_JA = /[ぁ-んァ-ヶ一-龠ー々]/;
const cleanLogical = (s) => s.replace(/\s*\[[^\]]*\]\s*/g, '').replace(/（要確認）/g, '').trim();
const KEYISH = new Set(['key', 'field', 'accessor', 'accessorKey', 'dataIndex', 'id', 'name', 'column', 'prop', 'col']);
const LABELISH = ['label', 'header', 'headerName', 'title', 'text', 'name'];
const strVal = (n) => n && (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) ? n.text : null;
const propName = (p) => p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : null;
// a label: short Japanese noun phrase, no digits or sentence punctuation (filters out sample data values)
const isLabel = (v) => !!v && HAS_JA.test(v) && v.length <= 24 && !/[0-9０-９。！？!?]/.test(v);
const labelMaps = []; // { file, text, map: Map(key -> label) }
for (const file of allFiles) {
  const code = fs.readFileSync(file, 'utf8');
  if (!HAS_JA.test(code)) continue;
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const visit = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      // { clientName: '会員名', ... } or { clientName: { label: '会員名' }, ... }
      const props = n.properties.filter(ts.isPropertyAssignment);
      const map = new Map();
      for (const p of props) {
        const k = propName(p); if (!k || !/^[A-Za-z_]\w*$/.test(k)) continue;
        let v = strVal(p.initializer);
        if (!v && ts.isObjectLiteralExpression(p.initializer)) {
          for (const lk of ['label', 'header', 'headerName', 'title']) { const q = p.initializer.properties.find((x) => ts.isPropertyAssignment(x) && propName(x) === lk); if (q && strVal(q.initializer)) { v = strVal(q.initializer); break; } }
        }
        if (isLabel(v)) map.set(k, v);
      }
      // a label map is homogeneous (every entry is a label) and is not a data row inside an array
      if (map.size >= 3 && map.size === n.properties.length && !ts.isArrayLiteralExpression(n.parent) && !LABELISH.some((l) => map.has(l))) labelMaps.push({ file: rel(file), text: code, map });
    }
    if (ts.isArrayLiteralExpression(n)) {
      // [{ key: 'clientName', label: '会員名' }, ...]
      const map = new Map();
      for (const el of n.elements) {
        if (!ts.isObjectLiteralExpression(el)) continue;
        const ps = el.properties.filter(ts.isPropertyAssignment);
        const kp = ps.find((p) => KEYISH.has(propName(p)) && /^[A-Za-z_]\w*$/.test(strVal(p.initializer) || ''));
        if (!kp) continue;
        const lp = LABELISH.map((l) => ps.find((p) => p !== kp && propName(p) === l)).find((p) => p && HAS_JA.test(strVal(p.initializer) || ''));
        if (lp && isLabel(strVal(lp.initializer))) map.set(strVal(kp.initializer), strVal(lp.initializer));
      }
      if (map.size >= 2) labelMaps.push({ file: rel(file), text: code, map });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}
// DB column-comment dictionary: column -> Map(logical -> count)
// global screen labels: field key -> Map(label -> number of label maps using it)
const uiGlobal = new Map();
for (const lm of labelMaps) for (const [k, v] of lm.map) { if (!uiGlobal.has(k)) uiGlobal.set(k, new Map()); const m = uiGlobal.get(k); m.set(v, (m.get(v) || 0) + 1); }
const dbDict = new Map();
for (const [, info] of Object.entries(tables)) for (const [col, lg] of Object.entries(info.logical)) {
  const v = cleanLogical(lg); if (!v) continue;
  if (!dbDict.has(col)) dbDict.set(col, new Map());
  const m = dbDict.get(col); m.set(v, (m.get(v) || 0) + 1);
}
const dominant = (m, minShare) => {
  if (!m) return null;
  const arr = [...m.entries()].sort((a, b) => b[1] - a[1]);
  const total = arr.reduce((s, x) => s + x[1], 0);
  return arr[0][1] / total >= minShare ? arr[0][0] : null;
};
const GLOSSARY_FILE = new URL('../field-glossary.json', import.meta.url);
const glossary = fs.existsSync(GLOSSARY_FILE) ? JSON.parse(fs.readFileSync(GLOSSARY_FILE, 'utf8')) : {};
const gEntity = glossary.entities || {}; const gFields = glossary.fields || {};
const logicalStats = { fields: 0, resolved: 0, bySource: {} };
for (const e of entities) {
  const fieldNames = new Set(e.fields.filter((f) => !f.isFunction).map((f) => f.name));
  const nameRe = new RegExp(`\\b${e.name}\\b`);
  // label maps used with this entity: enough overlap with its fields, and same file mentions the entity (or strong overlap)
  const maps = labelMaps.map((lm) => {
    const ov = [...lm.map.keys()].filter((k) => fieldNames.has(k)).length;
    return { lm, ov, ratio: ov / lm.map.size };
  }).filter((x) => x.ov >= 2 && x.ratio >= 0.4 && (nameRe.test(x.lm.text) || (x.ov >= 3 && x.ratio >= 0.6)))
    .sort((a, b) => b.ov - a.ov || b.ratio - a.ratio);
  const top = e.dbCandidates[0];
  for (const f of e.fields) {
    if (f.isFunction || f.name === '[index]') continue;
    logicalStats.fields++;
    const s = snake(f.name);
    let name = null; let source = null;
    const ge = gEntity[e.name]?.[f.name];
    if (ge) { name = ge; source = 'glossary'; }
    else if (top && tables[top.table].logical[s]) { name = cleanLogical(tables[top.table].logical[s]); source = `db:${top.table}.${s}`; }
    else {
      const hit = maps.find((x) => x.lm.map.has(f.name));
      if (hit) { name = hit.lm.map.get(f.name); source = `screen:${hit.lm.file}`; }
      else if (gFields[f.name]) { name = gFields[f.name]; source = 'glossary'; }
      else {
        const d = dbDict.get(s);
        const total = d ? [...d.values()].reduce((a, b) => a + b, 0) : 0;
        const dv = dominant(d, total >= 3 ? 0.6 : 1);
        if (dv && !(GENERIC.has(s) && total < 3)) { name = dv; source = `dbdict:${s}`; }
        else {
          // consensus only: one label, used by 2+ separate label maps
          const u = uiGlobal.get(f.name);
          if (u && u.size === 1 && [...u.values()][0] >= 2 && !GENERIC.has(s)) { name = [...u.keys()][0]; source = 'screen:*'; }
        }
      }
    }
    if (name) { f.logicalName = name; f.logicalSource = source; logicalStats.resolved++; const k = source.split(':')[0]; logicalStats.bySource[k] = (logicalStats.bySource[k] || 0) + 1; }
  }
}
console.log('logical names', logicalStats);

fs.writeFileSync(OUT, JSON.stringify({ generatedFrom: 'poppins-code-and-docs/frontend/src', counts: { files: dataFiles.length, entities: entities.length, enums: enums.length, aliases: aliases.length, datasets: datasets.length, stores: stores.length, tables: Object.keys(tables).length }, entities, enums, aliases, datasets, stores, tables }, null, 1));
console.log({ files: dataFiles.length, entities: entities.length, enums: enums.length, aliases: aliases.length, datasets: datasets.length, stores: stores.length, tables: Object.keys(tables).length });
