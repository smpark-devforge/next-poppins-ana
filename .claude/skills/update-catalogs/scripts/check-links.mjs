// Verify every relative Markdown link (file + #anchor) in data-catalog, code-catalog and page-catalog.
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const ids = {}; const files = [];
const mdFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? mdFiles(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []);
for (const d of ['data-catalog', 'code-catalog', 'page-catalog']) {
  const dir = path.join(root, d); if (!fs.existsSync(dir)) continue;
  for (const fp of mdFiles(dir)) {
    files.push(fp); const t = fs.readFileSync(fp, 'utf8');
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
