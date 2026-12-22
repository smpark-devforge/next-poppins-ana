// Generate Markdown data catalog from catalog.json
import fs from 'node:fs';
import path from 'node:path';
const WORK = process.env.CATALOG_WORK || '.';
const GEN_DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';

const c = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OUT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });
const SRC_PREFIX = 'frontend/src/';

// ---------- domains
const DOMAINS = [
  { id: '01-member', title: '회원·가족 (ユーザー/会員)', re: /(^|\/)(member|client|family|person|child-tag|visitor-child|ai-agent|ai-nanny-finder|concierge|registered-clients|consent|favorite|preference|withdrawal|silver)/ ,
    intro: '사용자 앱(/ai-agent)의 회원·가족 프로필, 자녀, 장소, 회원 상태·탈퇴, 회원이 보는 의뢰·예약 뷰 모델을 다룹니다.' },
  { id: '02-nanny', title: '내니·스태프 (ナニー/ワーカー)', re: /(^|\/)(nanny|worker|wage|training|recruiting|retention|interview|debut|first-work|staff|team|letter|skill|strength)/ ,
    intro: '내니 앱(/nanny)과 코디네이트 앱의 내니 프로필·스킬 태그·스케줄·연수·채용·급여명세·이동 등을 다룹니다.' },
  { id: '03-order', title: '오더·의뢰·매칭 (オーダー/依頼/マッチング)', re: /(^|\/)(order|request|matching|match|candidate|regular|nomination|approach|offer|staffing|result|irregular|coosys|schedule|calendar|cdn|lineworks-order|assign|mismatch|auto-|pickup|care-report|visit|dashin|inquiry-order|urgent|suggest|tag|work-)/ ,
    intro: '코디네이트 앱(/admin)의 오더 관리, 회원 의뢰, 매칭 후보·추천, 실적(결과) 입력, 정기 오더, 이레귤러 대응을 다룹니다.' },
  { id: '04-corporate', title: '법인·자치체 (法人/自治体)', re: /(^|\/)(corp|corporate|municipal|municipality|employee-discount|contract|plan-contract|contractor|facility|subsidy|entitlement)/ ,
    intro: '법인 My 페이지(/corp)·법인 계약·명부·법인 요금, 자치체 계약·청구·보조율을 다룹니다.' },
  { id: '05-billing', title: '청구·입금·정산 (請求/入金/精算)', re: /(^|\/)(invoice|billing|payment|payer|receivable|payout|reward|coupon|closing|journal|accounting|receipt|red-black|dunning|clearing|settlement|off-system|off-order|premium-transfer|membership-fee|money|monthly-cap|biz-(billing|invoices|receivables|coupon|closing|dunning|incentive|adjustment|red-black|certificates|period|membership)|corrected|electronic-voucher|jsox|kintone|hopepop|addressee|charge|split)/ ,
    intro: '업무 관리 앱(/biz)의 청구서·정정, 입금·미수금·독촉, 쿠폰 정산, 내니 보수(リワード)·지급, 마감·회계 연계를 다룹니다.' },
  { id: '06-master', title: '서비스·요금 마스터 (マスタ)', re: /(^|\/)(master|service|product|price|pricing|tariff|base-price|option|fee|rate|travel-fee|travel-minutes|calc|effective-|work-attribute|time-options|cancel)/ ,
    intro: '서비스 계층·상품·요금표·옵션·오더 종별·쿠폰·자치체 등 마스터 데이터와 그 유효 버전 계산을 다룹니다.' },
  { id: '07-communication', title: '커뮤니케이션·콘텐츠 (お知らせ/連絡/お礼)', re: /(^|\/)(customer-|coordinator-message|consultation|lineworks$|notice|thanks|conversation|direct|inquir|contact|feedback|followup|line-works|document|media|disaster|report|mail|message|praise|testimonial|voice|news|album|photo|illustration|headquarters|letters|events|resources|thread|published)/ ,
    intro: '공지·연락·문의·고객의 소리·감사 메시지·다이렉트 메시지·재해 연락·서류·미디어를 다룹니다.' },
  { id: '08-dashboard', title: '경영 대시보드·분석 (DX)', re: /(^|\/)(dashboard|dx|kpi|metrics|channel|funnel|area-stats|line-works-analysis|biz-reporting|biz-dashboard)/ ,
    intro: '경영 대시보드(/dx)와 업무 관리 리포트의 KPI·차트·퍼널 집계 모델을 다룹니다.' },
  { id: '09-system', title: '운영·시스템 공통', re: /.*/ ,
    intro: '인증·권한·승인 워크플로·외부 연계 잡·감사 로그·데이터 삭제·저장 뷰·네비게이션 등 공통 기반을 다룹니다.' },
];
// dashboard before billing/member since its keywords are specific
const ORDER = ['08-dashboard', '04-corporate', '05-billing', '06-master', '07-communication', '02-nanny', '03-order', '01-member', '09-system'];
const domainOf = (file) => {
  const base = file.replace(/^(lib|store|types|models|hooks\/data|tier)\//, '').replace(/^mock-data-?/, '').replace(/\.tsx?$/, '').replace(/^use([A-Z])/, '$1').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  const special = { 'types/admin.ts': '03-order', 'types/ai-agent.ts': '01-member', 'types/index.ts': '02-nanny', 'types/thanks.ts': '07-communication', 'lib/mock-data.ts': '02-nanny', 'lib/mock-data-admin.ts': '03-order', 'lib/mock-data-biz.ts': '05-billing', 'lib/mock-data-coosys.ts': '03-order' };
  if (special[file]) return special[file];
  for (const b of [base, base.replace(/^biz-/, '')]) for (const id of ORDER) { const d = DOMAINS.find((x) => x.id === id); if (id !== '09-system' && d.re.test(b)) return id; }
  return '09-system';
};

// ---------- relationships / tiers
const entities = c.entities.filter((e) => !(e.file.startsWith('store/') && /State$/.test(e.name)));
const stateTypes = c.entities.filter((e) => e.file.startsWith('store/') && /State$/.test(e.name));
const entNames = new Set(entities.map((e) => e.name));
const enumByName = new Map(c.enums.map((e) => [e.name, e]));
const idents = (t) => [...new Set((t.match(/\b[A-Z][A-Za-z0-9]+\b/g) || []))];

const datasetsFor = (name) => c.datasets.filter((d) => d.type && new RegExp(`\\b${name}\\b`).test(d.type));
const storesFor = (name) => c.stores.filter((s) => {
  const st = stateTypes.find((x) => x.name === s.stateType && x.file === s.file);
  return st && st.fields.some((f) => !f.isFunction && new RegExp(`\\b${name}\\b`).test(f.type));
});

for (const e of entities) {
  e.domain = domainOf(e.file);
  e.datasets = datasetsFor(e.name);
  e.stores = storesFor(e.name);
  e.refs = [...new Set(e.fields.flatMap((f) => idents(f.type)).filter((n) => entNames.has(n) && n !== e.name))];
  e.enumRefs = [...new Set(e.fields.flatMap((f) => idents(f.type)).filter((n) => enumByName.has(n)))];
  const dataFile = /^(types|models)\//.test(e.file) || /^lib\/(mock-|master\/)/.test(e.file);
  const dataFields = e.fields.filter((f) => !f.isFunction).length;
  e.core = dataFields >= 2 && (dataFile || e.datasets.length > 0 || e.stores.length > 0 || e.dbCandidates.length > 0);
}
// referenced-by
for (const e of entities) e.refBy = entities.filter((x) => x.refs.includes(e.name)).map((x) => x.name);
// core also if referenced by 2+ core entities and has 3+ fields
for (const e of entities) if (!e.core && e.fields.filter((f) => !f.isFunction).length >= 3 && e.refBy.filter((n) => entities.find((x) => x.name === n)?.core).length >= 2) e.core = true;
for (const en of c.enums) en.domain = domainOf(en.file);
const readOpt = (f, d) => (fs.existsSync(path.join(WORK, f)) ? JSON.parse(fs.readFileSync(path.join(WORK, f), 'utf8')) : d);
const ID = readOpt('idrels.json', { rels: [], removedTypeRels: [] });
const idRels = ID.rels.map((r) => ({ ...r, oneToOne: !!r.oneToOne }));
for (const e of entities) { e.idRefs = idRels.filter((r) => r.child === e.name); e.idRefBy = idRels.filter((r) => r.parent === e.name); }
const firstEnt = new Map(); for (const e of entities) if (!firstEnt.has(e.name)) firstEnt.set(e.name, e);

// ---------- md helpers
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (s) => '`' + String(s).replace(/`/g, "'") + '`';
const short = (s, n = 90) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const AREA = { member: '사용자', nanny: '내니', admin: '코디네이트', biz: '업무관리', corp: '법인', dx: 'DX', silver: '실버', common: '공통UI', account: '계정' };
const areas = (u) => (u.areas.length ? u.areas.map((a) => AREA[a] || a).join(', ') : '—');
const anchor = (name) => name.toLowerCase();
const fileLink = (f) => code(SRC_PREFIX + f);
const dname = (id) => DOMAINS.find((d) => d.id === id).title;


const entLink = (r, from) => { const t = entities.find((x) => x.name === r); const f = t && t.domain !== from ? `${t.domain}.md` : ''; return `[${r}](${f}#${anchor(r)})`; };
function entitySection(e) {
  const L = [];
  const dup = e.dup ? ' ⚠️동명 타입 있음' : '';
  L.push(`### ${e.name}${dup}`, '');
  const meta = [
    ['소스', fileLink(e.file) + (e.bases.length ? ` (상속/결합: ${e.bases.map(code).join(', ')})` : '')],
    ['사용 화면(앱)', `${areas(e.usage)} — UI 파일 ${e.usage.uiFiles}개, 데이터 계층 참조 ${e.usage.dataRefs}개`],
  ];
  if (e.datasets.length) meta.push(['목업 데이터', e.datasets.map((d) => `${code(d.name)}${d.count != null ? ` (${d.count}건)` : ''} @ ${code(d.file)}`).join('<br>')]);
  if (e.stores.length) meta.push(['상태 저장소', e.stores.map((s) => `${code(s.name)} (${s.storage}${s.persistName ? `: ${code(s.persistName)}` : ''})`).join('<br>')]);
  if (e.dbCandidates.length) meta.push(['차기 DB 후보 (추정)', e.dbCandidates.map((d) => `${code(d.table)} — 일치 컬럼: ${d.hit.join(', ')}`).join('<br>')]);
  if (e.refs.length) meta.push(['참조 엔티티', e.refs.map((r) => entLink(r, e.domain)).join(', ')]);
  if (e.refBy.length) meta.push(['피참조', e.refBy.slice(0, 12).map((r) => entLink(r, e.domain)).join(', ') + (e.refBy.length > 12 ? ` 외 ${e.refBy.length - 12}` : '')]);
  if (e.idRefs.length) meta.push(['ID 참조 (추정)', e.idRefs.map((r) => `${code(r.field)} → ${entLink(r.parent, e.domain)}.${r.parentKey}${r.oneToOne ? ' (1:1)' : ''}`).join('<br>')]);
  if (e.idRefBy.length) meta.push(['ID로 피참조 (추정)', e.idRefBy.slice(0, 15).map((r) => `${entLink(r.child, e.domain)}.${r.field}`).join(', ') + (e.idRefBy.length > 15 ? ` 외 ${e.idRefBy.length - 15}` : '') + ` — [관계 목록](12-relations.md#${anchor(e.name + '-' + e.idRefBy[0].parentKey)})`]);
  L.push('| 항목 | 내용 |', '|---|---|', ...meta.map(([k, v]) => `| ${k} | ${esc(v).replace(/\\\|/g, '\\|')} |`), '');
  const fields = e.fields.filter((f) => !f.isFunction);
  const fns = e.fields.filter((f) => f.isFunction);
  if (fields.length) {
    L.push('| 물리명 | 논리명 | 타입 | 필수 | 논리명 출처 |', '|---|---|---|:-:|---|');
    for (const f of fields) {
      let t = short(f.type, 110);
      const en = enumByName.get(f.type.replace(/\[\]$/, '').replace(/ \| null$/, ''));
      if (en && en.values.length <= 8) t += ` = ${en.values.map((v) => `'${v}'`).join(' / ')}`;
      const idr = e.idRefs.find((r) => r.field === f.name);
      const row = [code(f.name) + (idr ? ` 🔗 ${entLink(idr.parent, e.domain)}.${idr.parentKey}` : ''), esc(f.logicalName || ''), code(t).replace(/\|/g, '\\|'), f.optional ? '' : '●', logicalSourceLabel(f.logicalSource)];
      L.push(`| ${row.join(' | ')} |`);
    }
    L.push('');
  }
  if (fns.length) L.push(`함수 멤버: ${fns.map((f) => code(f.name)).join(', ')}`, '');
  return L.join('\n');
}

const lgStat = { total: 0, resolved: 0 };
for (const e of entities) if (e.core) for (const f of e.fields) if (!f.isFunction && f.name !== '[index]') { lgStat.total++; if (f.logicalName) lgStat.resolved++; }
// where a field's logical name came from (see extract.mjs)
const logicalSourceLabel = (src) => {
  if (!src) return '';
  const [kind, ref] = [src.slice(0, src.indexOf(':') < 0 ? src.length : src.indexOf(':')), src.slice(src.indexOf(':') + 1)];
  if (kind === 'glossary') return '수동 지정';
  if (kind === 'db') return `DB ${code(ref)}`;
  if (kind === 'dbdict') return `DB 사전 ${code(ref)}`;
  if (kind === 'screen') return ref === '*' ? '화면 라벨(공통)' : `화면 ${code(ref.split('/').pop())}`;
  return esc(src);
};

// ---------- domain files
const generatedAt = GEN_DATE;
const header = (title) => `# ${title}\n\n> 생성일 ${generatedAt} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 목업) · [← 카탈로그 목차](README.md)\n`;
const domainStats = [];
for (const d of DOMAINS) {
  const ents = entities.filter((e) => e.domain === d.id).sort((a, b) => (b.core - a.core) || b.usage.uiFiles - a.usage.uiFiles || a.name.localeCompare(b.name));
  const core = ents.filter((e) => e.core);
  const rest = ents.filter((e) => !e.core);
  const ens = c.enums.filter((x) => x.domain === d.id);
  domainStats.push({ d, core: core.length, rest: rest.length, enums: ens.length, files: new Set(ents.map((e) => e.file)).size });
  const L = [header(d.title), d.intro, ''];
  L.push(`- 핵심 엔티티 **${core.length}개** · 기타 타입 ${rest.length}개 · 코드값(열거형) ${ens.length}개`, '');
  L.push('## 핵심 엔티티 목록', '', '| 엔티티 | 필드 수 | 사용 앱 | 목업 데이터 | 차기 DB 후보(추정) | 소스 |', '|---|--:|---|---|---|---|');
  for (const e of core) L.push(`| [${e.name}](#${anchor(e.name)}) | ${e.fields.filter((f) => !f.isFunction).length} | ${areas(e.usage)} | ${e.datasets.length ? e.datasets.map((x) => x.name + (x.count != null ? `(${x.count})` : '')).slice(0, 2).join(', ') : (e.stores.length ? 'store' : '—')} | ${e.dbCandidates[0] ? code(e.dbCandidates[0].table) : '—'} | ${code(e.file)} |`);
  L.push('', '## 핵심 엔티티 상세', '');
  for (const e of core) L.push(entitySection(e));
  if (rest.length) {
    L.push('## 기타 타입 (뷰 모델·계산 결과·입력 폼 등)', '', '화면 표시용 가공 결과나 계산 입력·출력 타입입니다. 필드는 앞 12개까지 표시합니다.', '', '| 타입 | 필드 | 사용 앱 | 소스 |', '|---|---|---|---|');
    for (const e of rest) {
      const fs_ = e.fields.filter((f) => !f.isFunction).map((f) => f.name + (f.optional ? '?' : ''));
      L.push(`| <a id="${anchor(e.name)}"></a>${e.name} | ${esc(fs_.slice(0, 12).join(', ') + (fs_.length > 12 ? ` … (+${fs_.length - 12})` : '') || (e.bases.length ? '= ' + e.bases.join(' & ') : '—'))} | ${areas(e.usage)} | ${code(e.file)} |`);
    }
    L.push('');
  }
  if (ens.length) {
    L.push('## 코드값 (열거형)', '', '| 타입 | 값 | 소스 |', '|---|---|---|');
    for (const x of ens.sort((a, b) => a.name.localeCompare(b.name))) L.push(`| <a id="${anchor(x.name)}"></a>${x.name} | ${esc(x.values.map((v) => `\`${v}\``).join(' / '))} | ${code(x.file)} |`);
    L.push('');
  }
  fs.writeFileSync(path.join(OUT, `${d.id}.md`), L.join('\n'));
}

// ---------- stores
{
  const L = [header('상태 저장소 (Zustand store)'), '목업은 서버 대신 Zustand store에 데이터를 들고 있으며, 일부는 브라우저 저장소에 영속화합니다. 차기 시스템에서 API·DB로 옮겨야 할 "쓰기 데이터"의 후보 목록으로 읽을 수 있습니다.', ''];
  L.push('| Store | 영속화 | 저장 키 | 상태 타입 | 초기 데이터(시드) | 소스 |', '|---|---|---|---|---|---|');
  for (const s of c.stores) L.push(`| ${code(s.name)} | ${s.storage} | ${s.persistName ? code(s.persistName) : '—'} | ${s.stateType ? (stateTypes.some((x) => x.name === s.stateType && x.file === s.file) ? `[${s.stateType}](#${anchor(s.stateType)})` : code(s.stateType)) : '—'} | ${esc(s.seeds.filter((x) => !/^MSG_|_MESSAGE$|LABEL$/.test(x)).slice(0, 5).join(', ') || '—')} | ${code(s.file)} |`);
  L.push('', '## 상태 타입 상세', '');
  for (const st of stateTypes) {
    const data = st.fields.filter((f) => !f.isFunction);
    const fns = st.fields.filter((f) => f.isFunction);
    L.push(`### ${st.name}`, '', `소스 ${fileLink(st.file)}`, '');
    if (data.length) { L.push('| 상태 필드 | 타입 |', '|---|---|'); for (const f of data) L.push(`| ${code(f.name)} | ${code(short(f.type, 120)).replace(/\|/g, '\\|')} |`); L.push(''); }
    if (fns.length) L.push(`액션: ${fns.map((f) => code(f.name)).join(', ')}`, '');
  }
  fs.writeFileSync(path.join(OUT, '10-stores.md'), L.join('\n'));
}

// ---------- datasets
{
  const L = [header('목업 데이터셋·상수'), '목업이 화면에 표시하는 견본 데이터, 마스터 상수, 라벨 맵입니다. "건수"는 소스의 리터럴 요소 수입니다(계산으로 만드는 것은 —).', ''];
  const groups = {};
  for (const d of c.datasets) (groups[domainOf(d.file)] ||= []).push(d);
  for (const dm of DOMAINS) {
    const ds = groups[dm.id]; if (!ds) continue;
    L.push(`## ${dm.title}`, '', '| 이름 | 종류 | 건수 | 타입 / 첫 요소의 키 | 소스 |', '|---|---|--:|---|---|');
    for (const d of ds) L.push(`| ${code(d.name)} | ${d.kind} | ${d.count ?? '—'} | ${esc(d.type ? code(short(d.type, 80)) : d.keys ? 'keys: ' + d.keys.join(', ') : '—')} | ${code(d.file)} |`);
    L.push('');
  }
  fs.writeFileSync(path.join(OUT, '11-datasets.md'), L.join('\n'));
}

// ---------- relations
{
  const ERD = readOpt('erd-spec.json', { rels: [] });
  ERD.removedTypeRels = ID.removedTypeRels || [];
  ERD.rels = ERD.rels.filter((t) => !ERD.removedTypeRels.some((x) => x.parent === t.parent && x.field === t.field));
  const link = (n) => { const t = firstEnt.get(n); return t ? `[${n}](${t.domain}.md#${anchor(n)})` : n; };
  const L = [header('엔티티 관계 (ID 기반·타입 참조)'),
    '목업 엔티티 사이의 관계를 두 가지로 정리했습니다. 같은 내용이 Astah 파일 `poppins_mockup_ERD.asta`의 도메인별 ER 다이어그램(01〜09)에 그려져 있습니다.', '',
    '| 종류 | 근거 | 방향 | 수 |', '|---|---|---|--:|',
    `| ID 기반 관계 (추정) | 필드 이름이 다른 엔티티의 키와 같음 (예: \`ServiceRequest.odrno\` → \`CooSysOrder.odrno\`) | 자식(FK를 가진 쪽) → 부모(키 소유) | ${idRels.length} |`,
    `| 타입 참조 관계 | 필드의 타입이 다른 엔티티 (예: \`CooSysOrder.childRows: OrderChildRow[]\`) | 부모(필드를 가진 쪽) → 자식(필드의 타입) | ${ERD.rels.length} |`, '',
    '## ID 기반 관계 (추정)', '',
    '목업 코드에는 FK가 명시되어 있지 않으므로, 아래 규칙으로 키 소유 엔티티를 정해 기계적으로 연결했습니다. **확정된 관계가 아니며**, 차기 DB 정의(`db/schema.sql`)의 FK와 대조해 확인이 필요합니다.', '',
    '- 대상은 핵심 엔티티끼리만입니다. CSV 행·입력 폼·에러·선택지 타입(`*CsvRow`, `*Input`, `*Payload`, `*Errors`, `*Option` 등)은 제외했습니다.',
    '- 카디널리티는 부모 `1`(필드가 선택이면 `0..1`) : 자식 `0..*` 입니다. 자식의 PK가 곧 부모 키인 경우는 **1:1** (Astah에서는 식별 관계)로 표시했습니다.',
    '- `staffCode`는 CooSysNanny의 대체키입니다. Astah ER의 FK는 PK(`employeeUid`)를 참조하므로 다이어그램에서는 `employeeUid` 참조로 그려집니다.',
    '- 같은 부모를 두 번 가리키는 경우(`assignedNannyUid`/`secondAssignedNannyUid`, `CooSysNannyCandidate`의 `employeeUid`/`staffCode`) Astah에서는 FK 하나로 합쳐졌습니다.', '',
    '### 키 매핑 규칙', '', '| 자식 필드 이름 | 부모 엔티티.키 | 관계 수 |', '|---|---|--:|'];
  const rules = {};
  for (const r of idRels) { const k = `${r.parent}.${r.parentKey}`; (rules[k] ||= { fields: new Set(), n: 0 }); rules[k].fields.add(r.field); rules[k].n++; }
  for (const [k, v] of Object.entries(rules).sort((a, b) => b[1].n - a[1].n)) L.push(`| ${[...v.fields].map(code).join(', ')} | ${link(k.split('.')[0])}.${k.split('.')[1]} | ${v.n} |`);
  L.push('');
  const groups = {};
  for (const r of idRels) (groups[`${r.parent}.${r.parentKey}`] ||= []).push(r);
  for (const [k, rs] of Object.entries(groups).sort((a, b) => b[1].length - a[1].length)) {
    const [p, key] = k.split('.');
    L.push(`### ${p}-${key}`, '', `부모: ${link(p)} · 키 ${code(key)} · 도메인 ${dname(firstEnt.get(p).domain)}`, '', '| 자식 엔티티 | 필드 | 필수 | 카디널리티 | 자식 도메인 |', '|---|---|:-:|---|---|');
    for (const r of rs) L.push(`| ${link(r.child)} | ${code(r.field)} | ${r.optional ? '' : '●'} | ${r.oneToOne ? '1 : 0..1 (1:1)' : `${r.optional ? '0..1' : '1'} : 0..*`} | ${dname(firstEnt.get(r.child).domain).split(' (')[0]} |`);
    L.push('');
  }
  L.push('## 타입 참조 관계', '', '필드 타입이 다른 핵심 엔티티를 담고 있는 관계입니다(포함·구성 관계). 배열이면 `1 : 0..*`, 단일 객체면 `1 : 0..1`입니다.', '', '| 부모 엔티티 | 필드 | 자식 엔티티 | 카디널리티 |', '|---|---|---|---|');
  for (const r of ERD.rels.slice().sort((a, b) => a.parent.localeCompare(b.parent))) L.push(`| ${link(r.parent)} | ${code(r.field)} | ${link(r.child)} | ${r.many ? '1 : 0..*' : '1 : 0..1'} |`);
  if (ERD.removedTypeRels?.length) L.push('', `ID 기반 관계와 방향이 반대로 겹쳐 ERD에서 뺀 타입 참조: ${ERD.removedTypeRels.map((r) => code(`${r.parent}.${r.field} → ${r.child}`)).join(', ')}`);
  L.push('');
  fs.writeFileSync(path.join(OUT, '12-relations.md'), L.join('\n'));
}

// ---------- README
{
  const core = entities.filter((e) => e.core);
  const L = [`# 차기 포핀즈 목업 Data Catalog`, '', `> 생성일 ${generatedAt} · 출처 \`poppins-code-and-docs/frontend/src\` (${EDITION} 화면 소스·목업)`, ''];
  L.push('## 이 문서는', '',
    '차기 포핀즈 시스템 목업(화면 소스)이 다루는 데이터를 TypeScript 소스에서 자동 추출해 정리한 데이터 카탈로그입니다. 엔티티(인터페이스·객체 타입), 필드와 타입, 코드값(열거형), 목업 데이터셋, 상태 저장소(store)와, 각 엔티티를 어느 앱 화면이 쓰는지를 담았습니다.', '',
    '- **기준이 아닙니다.** 원본 README의 우선순위는 ① 설계서 → ② 차기 DB 정의(`db/schema.sql`) → ③ 화면 소스입니다. 이 카탈로그는 ③을 정리한 것이므로, 테이블·컬럼 이름은 반드시 DB 정의를 따르세요.',
    '- **「차기 DB 후보(추정)」** 는 엔티티 필드 이름(camelCase→snake_case)과 `db/schema.sql` 컬럼 이름의 일치, 엔티티↔테이블 이름 유사도로 기계적으로 고른 것입니다. 확인되지 않은 참고 정보입니다.',
    `- **필드 표는 물리명(소스의 필드 이름)과 논리명(일본어 항목명)을 함께 싣습니다.** 목업 소스에는 코멘트가 없어 논리명을 다음 순서로 찾았고, 어디서 왔는지는 「논리명 출처」 열에 적었습니다. ① 수동 지정(\`.claude/skills/update-catalogs/field-glossary.json\`) ② 차기 DB 후보 테이블의 컬럼 코멘트(\`DB\`) ③ 그 엔티티를 쓰는 소스의 라벨 맵·표 열 정의(\`화면\`) ④ 같은 이름 컬럼의 DB 코멘트가 한 뜻으로 모이는 경우(\`DB 사전\`) ⑤ 두 곳 이상의 라벨 맵이 같은 라벨을 쓰는 경우(\`화면 라벨(공통)\`). 찾지 못한 필드는 비워 두었습니다(핵심 엔티티 필드 ${lgStat.total}개 중 ${lgStat.resolved}개, ${Math.round(lgStat.resolved / lgStat.total * 100)}%에 논리명이 있습니다). 모두 추정이므로 확정 전에 설계서·DB 정의와 대조하세요.`,
    '- 목업 소스는 코멘트가 제거된 상태라, 엔티티별 업무 설명은 넣지 않았습니다. 도메인 개요는 파일·화면 구성으로부터 정리한 것입니다.', '');
  L.push('## 추출 범위와 방법', '',
    '| 대상 | 위치 (`frontend/src/`) |', '|---|---|',
    '| 공통 타입 | `types/`, `models/`, `tier/` |', '| 도메인 로직·목업 데이터·마스터 | `lib/` (`lib/master/` 포함) |', '| 상태 저장소 | `store/` |', '| 데이터 조회 훅 | `hooks/data/` |', '',
    '- TypeScript 컴파일러 API로 `export`된 `interface`/`type`을 파싱했습니다(store는 비공개 State 타입도 포함). 화면 컴포넌트(`pages/`, `components/`)의 Props 타입은 제외했습니다.',
    '- **사용 앱**: 엔티티 이름이 `pages/<앱>`·`components/<앱>` 소스에 직접 나타나는 앱입니다(간접 사용은 세지 않음).',
    '- **핵심 엔티티**: 데이터 필드가 2개 이상이고, `types/`·`models/`·`lib/mock-*`·`lib/master/`에 정의되었거나, 목업 데이터셋·store·DB 후보가 있거나, 다른 핵심 엔티티 2개 이상에서 참조되는 것.',
    '- **ID 기반 관계(추정)**: `odrno`·`mbrno`·`clientId`·`staffCode` 같은 키 필드 이름으로 키 소유 엔티티에 연결한 관계입니다. 엔티티 상세의 「ID 참조」「ID로 피참조」와 필드 표의 🔗 표시, [엔티티 관계](12-relations.md) 문서에 있습니다.',
    '- 코드값(열거형)의 값별 표시명·라벨 맵·차기 DB CHECK 대응은 [코드 카탈로그](../code-catalog/README.md)에 따로 정리했습니다.',
    '- 앱 이름: 사용자(`/ai-agent`), 내니(`/nanny`), 코디네이트(`/admin`), 업무관리(`/biz`), 법인(`/corp`), DX(`/dx`), 실버(`/silver`), 공통UI(`components/common` 등).', '');
  L.push('## 규모', '', '| 구분 | 수 |', '|---|--:|',
    `| 스캔한 소스 파일 | ${c.counts.files} |`, `| 엔티티(객체 타입) | ${entities.length} (핵심 ${core.length}) |`, `| 코드값(열거형) | ${c.enums.length} |`,
    `| 목업 데이터셋·상수 | ${c.datasets.length} |`, `| 상태 저장소(store) | ${c.stores.length} (영속화 ${c.stores.filter((s) => s.persistName).length}) |`,
    `| ID 기반 관계 (추정) | ${idRels.length} |`,
    `| 차기 DB 후보가 붙은 엔티티 | ${entities.filter((e) => e.dbCandidates.length).length} / 참조 테이블 ${c.counts.tables} |`, '');
  L.push('## 문서 목록', '', '| 문서 | 핵심 엔티티 | 기타 타입 | 코드값 | 개요 |', '|---|--:|--:|--:|---|');
  for (const s of domainStats) L.push(`| [${s.d.title}](${s.d.id}.md) | ${s.core} | ${s.rest} | ${s.enums} | ${s.d.intro} |`);
  L.push(`| [상태 저장소 (store)](10-stores.md) | | | | store ${c.stores.length}개의 영속화 키·상태 타입·시드 |`);
  L.push(`| [목업 데이터셋·상수](11-datasets.md) | | | | 목업 데이터 ${c.datasets.length}개의 건수·타입 |`);
  L.push(`| [엔티티 관계](12-relations.md) | | | | ID 기반 관계(추정) ${idRels.length}개·타입 참조 관계, 키 매핑 규칙 |`);
  L.push(`| [data-catalog.json](data-catalog.json) | | | | 위 전체의 기계 판독용 JSON |`, '');
  L.push('## 핵심 엔티티 색인', '', '| 엔티티 | 도메인 | 필드 수 | 사용 앱 | 차기 DB 후보(추정) |', '|---|---|--:|---|---|');
  for (const e of core.slice().sort((a, b) => a.name.localeCompare(b.name))) L.push(`| [${e.name}](${e.domain}.md#${anchor(e.name)}) | ${dname(e.domain).split(' (')[0]} | ${e.fields.filter((f) => !f.isFunction).length} | ${areas(e.usage)} | ${e.dbCandidates[0] ? code(e.dbCandidates[0].table) : '—'} |`);
  L.push('', '## 주의', '',
    '- 같은 이름의 타입이 여러 파일에 정의된 경우 ⚠️ 표시를 붙였습니다. 목업 안에서 모델이 아직 통합되지 않은 지점입니다.',
    '- 이용 조건은 원본 사본(`poppins-code-and-docs/README.ko.md`)과 같습니다. 개발 참여자 범위 밖으로 공유하지 마세요.', '');
  fs.writeFileSync(path.join(OUT, 'README.md'), L.join('\n'));
}

// ---------- json
const slim = {
  generatedAt, source: `poppins-code-and-docs/frontend/src (${EDITION})`,
  entities: entities.map((e) => ({ name: e.name, domain: e.domain, core: e.core, file: SRC_PREFIX + e.file, bases: e.bases, fields: e.fields.map(({ name, type, optional, isFunction, logicalName, logicalSource }) => ({ name, ...(logicalName ? { logicalName, logicalSource } : {}), type, optional, ...(isFunction ? { isFunction } : {}) })), apps: e.usage.areas, uiFiles: e.usage.uiFiles, datasets: e.datasets.map((d) => d.name), stores: e.stores.map((s) => s.name), refs: e.refs, idRefs: e.idRefs.map((r) => ({ field: r.field, parent: r.parent, parentKey: r.parentKey, ...(r.oneToOne ? { oneToOne: true } : {}) })), dbCandidates: e.dbCandidates.map((d) => ({ table: d.table, matchedColumns: d.hit })) })),
  enums: c.enums.map((e) => ({ name: e.name, domain: e.domain, file: SRC_PREFIX + e.file, values: e.values })),
  stores: c.stores.map((s) => ({ ...s, file: SRC_PREFIX + s.file })),
  idRelations: idRels.map(({ parent, parentKey, child, field, optional, oneToOne }) => ({ parent, parentKey, child, field, optional, oneToOne })),
  datasets: c.datasets.map((d) => ({ ...d, file: SRC_PREFIX + d.file })),
};
fs.writeFileSync(path.join(OUT, 'data-catalog.json'), JSON.stringify(slim, null, 1));
console.log(domainStats.map((s) => `${s.d.id}: core ${s.core}, rest ${s.rest}, enums ${s.enums}`).join('\n'));
