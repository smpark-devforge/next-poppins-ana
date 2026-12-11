// Verify every relative Markdown link (file + #anchor) in data-catalog and code-catalog.
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const ids = {}; const files = [];
for (const d of ['data-catalog', 'code-catalog']) {
  const dir = path.join(root, d); if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const fp = path.join(dir, f); files.push(fp); const t = fs.readFileSync(fp, 'utf8');
    ids[fp] = new Set([...t.matchAll(/^#+ (\S+)/gm)].map((m) => m[1].toLowerCase()).concat([...t.matchAll(/<a id="([^"]+)"/g)].map((m) => m[1])));
  }
}
let bad = 0, tot = 0;
for (const fp of files) {
  const t = fs.readFileSync(fp, 'utf8');
  for (const m of t.matchAll(/\]\(([^)#\s]*)(?:#([\w-]+))?\)/g)) {
    if (/^https?:/.test(m[1])) continue; tot++;
    const tf = m[1] ? path.resolve(path.dirname(fp), m[1]) : fp;
    if (!fs.existsSync(tf) || (m[2] && tf.endsWith('.md') && !ids[tf]?.has(m[2]))) { bad++; if (bad <= 10) console.log('broken:', path.relative(root, fp), m[0]); }
  }
}
console.log(`links: ${tot}, broken: ${bad}`);
if (bad) process.exitCode = 1;
