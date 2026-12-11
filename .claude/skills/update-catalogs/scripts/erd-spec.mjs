import fs from 'node:fs';
import path from 'node:path';
const WORK = process.env.CATALOG_WORK || '.';
const GEN_DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';
const j = JSON.parse(fs.readFileSync(path.join(WORK,'pass1/data-catalog.json'),'utf8'));
const core = j.entities.filter(e=>e.core);
const byName = new Map(); for (const e of core) if(!byName.has(e.name)) byName.set(e.name,e);
const enums = new Set(j.enums.map(e=>e.name));
const rels=[]; 
for (const e of byName.values()) for (const f of e.fields) { if (f.isFunction) continue;
  for (const r of e.refs) if (byName.has(r) && new RegExp(`\\b${r}\\b`).test(f.type)) {
    const many = /\[\]|Array<|Record</.test(f.type);
    rels.push({ parent: e.name, child: r, field: f.name, many, optional: f.optional }); } }
// dedupe parent-child
const seen=new Set(); const R=rels.filter(r=>{const k=r.parent+'>'+r.child; if(seen.has(k)||r.parent===r.child) return false; seen.add(k); return true;});
const inRel = new Set(R.flatMap(r=>[r.parent,r.child]));
const dt = (t) => { const b=t.replace(/\s*\|\s*(null|undefined)\b/g,'').trim();
  if (/\[\]$|^Array</.test(b)) return 'JSON';
  if (/^string$/.test(b) || /^'[^']*'(\s*\|\s*'[^']*')*$/.test(b) || /^"[^"]*"(\s*\|\s*"[^"]*")*$/.test(b) || enums.has(b)) return 'VARCHAR';
  if (/^number$/.test(b) || /^\d+(\s*\|\s*\d+)*$/.test(b)) return 'NUMERIC';
  if (/^boolean$/.test(b)) return 'BOOLEAN';
  if (/^Date$/.test(b)) return 'TIMESTAMP';
  return 'JSON'; };
const camel = s => s[0].toLowerCase()+s.slice(1);
const ents=[...inRel].map(n=>{const e=byName.get(n); const fs_=e.fields.filter(f=>!f.isFunction && f.name!=='[index]');
  const pkCands=['id', camel(n)+'Id', 'odrno', 'code', 'key'];
  const pk = fs_.find(f=>pkCands.includes(f.name) && !f.optional) || fs_.find(f=>/Id$|no$/.test(f.name) && !f.optional && dt(f.type)!=='JSON');
  return { name:n, domain:e.domain, file:e.file, pk: pk?pk.name:null,
    attrs: fs_.map(f=>({name:f.name, dataType:dt(f.type), nullable:!!f.optional, pk: pk&&f.name===pk.name}))};});
fs.writeFileSync(path.join(WORK,'erd-spec.json'), JSON.stringify({ents, rels:R},null,1));
const by={}; for(const e of ents) by[e.domain]=(by[e.domain]||0)+1;
console.log(ents.length, R.length, by, 'noPK', ents.filter(e=>!e.pk).length);
const cross=R.filter(r=>byName.get(r.parent).domain!==byName.get(r.child).domain).length; console.log('cross-domain rels',cross);
