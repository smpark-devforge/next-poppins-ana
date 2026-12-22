// Extract page-level data usage from the mockup frontend source.
// For every route in App.tsx: the page file, the UI files it pulls in (pages/components/hooks),
// and the data each uses — stores (state read / actions called), data hooks, datasets, entities,
// code groups and business-logic modules.
// Usage: node extract-pages.mjs <SOURCE_ROOT> <data-catalog.json> <code-catalog.json> <out.json>
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [ROOT, DATA_JSON, CODE_JSON, OUT] = process.argv.slice(2);
const SRC = path.join(ROOT, 'frontend/src');
const rel = (p) => path.relative(SRC, p);
const D = JSON.parse(fs.readFileSync(DATA_JSON, 'utf8'));
const C = JSON.parse(fs.readFileSync(CODE_JSON, 'utf8'));

// ---- name tables from the catalogs
const entityNames = new Set(D.entities.map((e) => e.name));
const datasetByName = new Map(D.datasets.map((d) => [d.name, d]));
const storeByName = new Map(D.stores.map((s) => [s.name, s]));
const codeNames = new Set(C.codeGroups.filter((g) => g.kind !== 'inline').map((g) => g.name));
const stateFields = new Map(); // store name -> Map(field -> isFunction), read from the store file's State type
function stateMembers(file, typeName) {
  const sf = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const out = new Map(); const decls = new Map();
  for (const st of sf.statements) if ((ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st)) && st.name) decls.set(st.name.text, st);
  const isFn = (t) => !!t && (ts.isFunctionTypeNode(t) || (ts.isParenthesizedTypeNode(t) && isFn(t.type)));
  const addMembers = (members) => { for (const m of members) if (m.name) out.set(m.name.getText(sf).replace(/^['"]|['"]$/g, ''), ts.isMethodSignature(m) || (ts.isPropertySignature(m) && isFn(m.type))); };
  const visit = (name, depth = 0) => {
    const d = decls.get(name); if (!d || depth > 4) return;
    if (ts.isInterfaceDeclaration(d)) { addMembers(d.members); for (const h of d.heritageClauses || []) for (const t of h.types) visit(t.expression.getText(sf), depth + 1); }
    else { const t = d.type; const parts = ts.isIntersectionTypeNode(t) ? t.types : [t]; for (const p of parts) { if (ts.isTypeLiteralNode(p)) addMembers(p.members); else if (ts.isTypeReferenceNode(p)) visit(p.typeName.getText(sf), depth + 1); } }
  };
  visit(typeName); return out;
}
for (const s of D.stores) {
  const f = path.join(ROOT, s.file);
  if (s.stateType && fs.existsSync(f)) { const m = stateMembers(f, s.stateType); if (m.size) stateFields.set(s.name, m); }
}

// ---- file helpers
const cache = new Map();
function parse(file) {
  if (!cache.has(file)) cache.set(file, ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
  return cache.get(file);
}
function resolve(from, spec) {
  let base;
  if (spec.startsWith('.')) base = path.resolve(path.dirname(from), spec);
  else if (spec === '@tier-routes') base = path.join(SRC, 'tier/app/routes');
  else if (spec === '@tier-nav') base = path.join(SRC, 'tier/app/nav');
  else if (spec === '@tier-export') base = path.join(SRC, 'tier/app/export-pages');
  else return null;
  for (const c of [base, base + '.ts', base + '.tsx', path.join(base, 'index.ts'), path.join(base, 'index.tsx')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}
const isUi = (f) => { const r = rel(f); return r.startsWith('pages/') || r.startsWith('components/') || (r.startsWith('hooks/') && !r.startsWith('hooks/data/')); };
const kindOf = (f) => {
  const r = rel(f);
  if (r.startsWith('store/')) return 'store';
  if (r.startsWith('hooks/data/')) return 'hook';
  if (r.startsWith('components/ui/') || r.startsWith('components/layout/')) return 'ui-kit';
  if (isUi(f)) return 'ui';
  return 'data'; // lib, types, models, tier, services
};

function importsOf(file) {
  const sf = parse(file); const out = [];
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) && !(ts.isExportDeclaration(st) && st.moduleSpecifier)) continue;
    const spec = st.moduleSpecifier.text; const target = resolve(file, spec); if (!target) continue;
    const names = [];
    const cl = ts.isImportDeclaration(st) ? st.importClause : null;
    if (cl?.name) names.push(cl.name.text);
    if (cl?.namedBindings && ts.isNamedImports(cl.namedBindings)) for (const e of cl.namedBindings.elements) names.push((e.propertyName || e.name).text);
    out.push({ target, names });
  }
  // dynamic import("./x")
  const walk = (n) => { if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) { const t = resolve(file, n.arguments[0].text); if (t) out.push({ target: t, names: [] }); } ts.forEachChild(n, walk); };
  walk(sf);
  return out;
}
// names declared at the top level of a file (const/let/function/class/type/interface/enum)
function localNamesOf(file) {
  const sf = parse(file); const out = new Set();
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) { if (ts.isIdentifier(d.name)) out.add(d.name.text); }
    else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st) || ts.isEnumDeclaration(st)) && st.name) out.add(st.name.text);
  }
  return out;
}
// top-level declaration -> identifiers used in it (to follow an imported function to what it reads)
function declRefsOf(file) {
  const sf = parse(file); const out = new Map();
  const ids = (n) => { const set = new Set(); const w = (x) => { if (ts.isIdentifier(x)) set.add(x.text); ts.forEachChild(x, w); }; w(n); return set; };
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) { if (ts.isIdentifier(d.name)) out.set(d.name.text, d.initializer ? ids(d.initializer) : new Set()); }
    else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name) out.set(st.name.text, ids(st));
  }
  return out;
}
// identifiers reachable from the given entry names through same-file declarations
function reachableIds(file, entries, depth = 4) {
  const refs = declRefsOf(file); const seen = new Set(); const ids = new Set(); let frontier = [...entries];
  for (let i = 0; i <= depth && frontier.length; i++) {
    const next = [];
    for (const n of frontier) { if (seen.has(n)) continue; seen.add(n); ids.add(n); for (const r of refs.get(n) || []) { ids.add(r); if (refs.has(r) && !seen.has(r)) next.push(r); } }
    frontier = next;
  }
  return ids;
}
const importedNamesOf = (file) => new Set(importsOf(file).flatMap((i) => i.names));
function identifiersOf(file) {
  const sf = parse(file); const ids = new Set();
  const walk = (n) => { if (ts.isIdentifier(n)) ids.add(n.text); ts.forEachChild(n, walk); };
  walk(sf); return ids;
}

// store member access: useXStore((s) => s.a), useXStore((s) => ({ a: s.a })), useXStore.getState().a, const { a } = useXStore()
function storeAccessOf(file) {
  const sf = parse(file); const acc = new Map(); // store -> Set(member)
  const add = (s, m) => { if (!acc.has(s)) acc.set(s, new Set()); if (m) acc.get(s).add(m); };
  const membersOfParam = (fn) => {
    const p = fn.parameters[0]; const out = new Set();
    if (!p) return out;
    if (ts.isObjectBindingPattern(p.name)) { for (const el of p.name.elements) out.add((el.propertyName || el.name).getText(sf)); return out; }
    const pn = p.name.getText(sf);
    const w = (n) => { if (ts.isPropertyAccessExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === pn) out.add(n.name.text); ts.forEachChild(n, w); };
    w(fn.body); return out;
  };
  const walk = (n) => {
    if (ts.isCallExpression(n)) {
      const ex = n.expression;
      if (ts.isIdentifier(ex) && storeByName.has(ex.text)) {
        const fn = n.arguments[0];
        if (fn && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) for (const m of membersOfParam(fn)) add(ex.text, m);
        else {
          add(ex.text, null);
          const decl = n.parent;
          if (ts.isVariableDeclaration(decl) && ts.isObjectBindingPattern(decl.name)) for (const el of decl.name.elements) add(ex.text, (el.propertyName || el.name).getText(sf));
        }
      }
      // useXStore.getState().foo / useXStore.getState() destructured
      if (ts.isPropertyAccessExpression(ex) && ex.name.text === 'getState' && ts.isIdentifier(ex.expression) && storeByName.has(ex.expression.text)) {
        const s = ex.expression.text; const par = n.parent;
        if (ts.isPropertyAccessExpression(par)) add(s, par.name.text);
        else if (ts.isVariableDeclaration(par) && ts.isObjectBindingPattern(par.name)) for (const el of par.name.elements) add(s, (el.propertyName || el.name).getText(sf));
        else add(s, null);
      }
    }
    // useXStore.setState(...)
    if (ts.isPropertyAccessExpression(n) && n.name.text === 'setState' && ts.isIdentifier(n.expression) && storeByName.has(n.expression.text)) add(n.expression.text, 'setState');
    ts.forEachChild(n, walk);
  };
  walk(sf); return acc;
}

// URL query keys: searchParams.get('x'), useUrlFlag('x'), useUrlText('x'), params.set('x', ...)
function queryKeysOf(file) {
  const sf = parse(file); const keys = new Set();
  const walk = (n) => {
    if (ts.isCallExpression(n) && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) {
      const ex = n.expression; const name = ts.isIdentifier(ex) ? ex.text : ts.isPropertyAccessExpression(ex) ? ex.name.text : '';
      const obj = ts.isPropertyAccessExpression(ex) ? ex.expression.getText(sf) : '';
      if (/^useUrl[A-Z]/.test(name) || (/^(get|getAll|has)$/.test(name) && /search|param|query|sp\b|qs/i.test(obj))) keys.add(n.arguments[0].text);
    }
    ts.forEachChild(n, walk);
  };
  walk(sf); return keys;
}

// ---- routes from App.tsx
function routes() {
  const app = path.join(SRC, 'App.tsx'); const sf = parse(app);
  const comp = new Map(); // const Name = lazy(() => import('./pages/x').then(m => ({ default: m.Export })))
  for (const imp of importsOf(app)) for (const n of imp.names) comp.set(n, { file: imp.target, exportName: n });
  const walkLazy = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer && /^lazy\(/.test(n.initializer.getText(sf))) {
      const t = n.initializer.getText(sf);
      const m = t.match(/import\(\s*["']([^"']+)["']\s*\)/); const ex = t.match(/default:\s*m\.(\w+)/);
      if (m) { const f = resolve(app, m[1]); if (f) comp.set(n.name.text, { file: f, exportName: ex ? ex[1] : 'default' }); }
    }
    ts.forEachChild(n, walkLazy);
  };
  walkLazy(sf);
  const out = [];
  const walk = (n) => {
    if (ts.isJsxSelfClosingElement(n) && n.tagName.getText(sf) === 'Route') {
      const attr = (k) => n.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(sf) === k);
      const pa = attr('path'); const el = attr('element');
      if (pa && pa.initializer && ts.isStringLiteral(pa.initializer)) {
        const p = pa.initializer.text; const et = el ? el.initializer.getText(sf) : '';
        const nav = et.match(/<Navigate\s+to=\{?["'`]([^"'`]+)["'`]/);
        const tags = [...et.matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]).filter((t) => t !== 'Navigate' && comp.has(t));
        const c = tags.length ? comp.get(tags[tags.length - 1]) : null;
        if (!out.some((r) => r.path === p)) out.push({ path: p, component: tags[tags.length - 1] || null, file: c ? rel(c.file) : null, exportName: c?.exportName || null, redirect: nav ? nav[1] : null, params: [...p.matchAll(/:(\w+)/g)].map((m) => m[1]) });
      }
    }
    ts.forEachChild(n, walk);
  };
  walk(sf);
  return out;
}

// ---- per-page analysis
function analyzePage(pageFile) {
  // closure over UI files (pages/components/hooks), not into ui-kit/layout
  const ui = []; const seen = new Set(); const parent = new Map();
  const q = [pageFile];
  while (q.length) {
    const f = q.shift(); if (seen.has(f)) continue; seen.add(f); ui.push(f);
    for (const imp of importsOf(f)) {
      const k = kindOf(imp.target);
      // follow UI imports, but stop at another routed page (it has its own entry)
      if (k === 'ui' && !seen.has(imp.target) && !(routeFiles.has(rel(imp.target)) && imp.target !== pageFile)) {
        if (!parent.has(imp.target)) parent.set(imp.target, f); q.push(imp.target);
      }
    }
  }
  const stores = new Map(); const hooks = new Map(); const datasets = new Map(); const entities = new Map(); const codes = new Map(); const libs = new Map(); const queryKeys = new Set();
  const via = (m, key, f, extra) => { if (!m.has(key)) m.set(key, { name: key, via: new Set(), ...extra }); m.get(key).via.add(rel(f)); return m.get(key); };
  const scanDataNames = (ids, f, hop) => {
    for (const id of ids) {
      if (datasetByName.has(id)) { const e = via(datasets, id, f, { hop }); if (hop === 'direct') e.hop = 'direct'; }
      if (entityNames.has(id)) via(entities, id, f);
      if (codeNames.has(id)) via(codes, id, f);
    }
  };
  const hookFiles = new Set(); const libFiles = new Set(); const usedFrom = new Map(); // data file -> names the page imports from it
  const localNames = new Set();
  for (const f of ui) {
    // only names this file imports: a same-named local declaration is not the catalog's entity/dataset
    const imported = importedNamesOf(f);
    for (const n of localNamesOf(f)) if (!imported.has(n)) localNames.add(n);
    const ids = [...identifiersOf(f)].filter((id) => imported.has(id));
    scanDataNames(ids, f, 'direct');
    for (const [s, ms] of storeAccessOf(f)) { const e = via(stores, s, f, { members: new Set() }); for (const m of ms) e.members.add(m); }
    for (const k of queryKeysOf(f)) queryKeys.add(k);
    for (const imp of importsOf(f)) {
      const k = kindOf(imp.target);
      if (k === 'hook' || k === 'data') { if (!usedFrom.has(imp.target)) usedFrom.set(imp.target, new Set()); for (const n of imp.names) usedFrom.get(imp.target).add(n); }
      if (k === 'hook') { for (const n of imp.names) if (/^use[A-Z]/.test(n)) via(hooks, n, f, { file: rel(imp.target) }); hookFiles.add(imp.target); }
      if (k === 'data') { const e = via(libs, rel(imp.target), f, { names: new Set() }); for (const n of imp.names) e.names.add(n); libFiles.add(imp.target); }
      if (k === 'store') for (const n of imp.names) if (storeByName.has(n) && !stores.has(n)) via(stores, n, f, { members: new Set() });
    }
  }
  // one hop into data hooks and lib modules: datasets / entities they read
  for (const f of [...hookFiles, ...libFiles]) {
    // only what the imported functions/constants actually reach (not everything the module defines)
    const imported = importedNamesOf(f); const rf = path.relative(ROOT, f);
    const ids = [...reachableIds(f, usedFrom.get(f) || [])].filter((id) => imported.has(id) || datasetByName.get(id)?.file === rf);
    for (const id of ids) {
      if (datasetByName.has(id)) { const d = datasetByName.get(id); if (!datasets.has(id)) { via(datasets, id, f, { hop: 'lib' }); } else if (datasets.get(id).hop !== 'direct') datasets.get(id).via.add(rel(f)); void d; }
    }
    for (const imp of importsOf(f)) if (kindOf(imp.target) === 'store') for (const n of imp.names) if (storeByName.has(n) && !stores.has(n)) via(stores, n, f, { members: new Set(), indirect: true });
  }
  const hash = crypto.createHash('sha1'); for (const f of ui) hash.update(rel(f) + '\0' + fs.readFileSync(f));
  const ser = (m, fn = (x) => x) => [...m.values()].map((x) => fn({ ...x, via: [...x.via].sort() })).sort((a, b) => a.name.localeCompare(b.name));
  return {
    uiFiles: ui.map(rel),
    localNames: [...localNames].sort(),
    lines: ui.reduce((n, f) => n + fs.readFileSync(f, 'utf8').split('\n').length, 0),
    sourceHash: hash.digest('hex').slice(0, 12),
    stores: ser(stores, (x) => {
      const sf = stateFields.get(x.name); const ms = [...(x.members || [])].sort();
      return { name: x.name, file: storeByName.get(x.name).file, indirect: !!x.indirect, via: x.via,
        reads: ms.filter((m) => m !== 'setState' && !(sf?.get(m))), actions: ms.filter((m) => m === 'setState' || sf?.get(m)), wholeState: x.members?.size === 0 };
    }),
    hooks: ser(hooks),
    datasets: ser(datasets, (x) => { const d = datasetByName.get(x.name); return { ...x, file: d.file, kind: d.kind, count: d.count, type: d.type }; }),
    entities: ser(entities),
    codeGroups: ser(codes),
    libs: ser(libs, (x) => ({ ...x, names: [...x.names].sort() })),
    queryKeys: [...queryKeys].sort(),
  };
}

const R = routes();
const routeFiles = new Set(R.map((r) => r.file).filter(Boolean));
const pages = {};
for (const r of R) if (r.file && !pages[r.file]) pages[r.file] = analyzePage(path.join(SRC, r.file));
fs.writeFileSync(OUT, JSON.stringify({ routes: R, pages }, null, 1));
const apps = {}; for (const r of R) { const a = r.path.split('/')[1] || '(root)'; apps[a] = (apps[a] || 0) + 1; }
console.log(`routes: ${R.length}, pages: ${Object.keys(pages).length}`, apps);
