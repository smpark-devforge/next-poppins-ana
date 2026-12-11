import fs from 'node:fs';
import path from 'node:path';
const WORK = process.env.CATALOG_WORK || '.';
const GEN_DATE = process.env.CATALOG_DATE || new Date().toISOString().slice(0, 10);
const EDITION = process.env.CATALOG_EDITION || '판 미상';
const j=JSON.parse(fs.readFileSync(path.join(WORK,'pass1/data-catalog.json'),'utf8')); const spec=JSON.parse(fs.readFileSync(path.join(WORK,'erd-spec.json'),'utf8'));
const inErd=new Set(spec.ents.map(e=>e.name));
const core=new Map(); for(const e of j.entities) if(e.core && !core.has(e.name)) core.set(e.name,e);
// key field -> [owner, ownerKey]
const MAP={odrno:['CooSysOrder','odrno'], mbrno:['CooSysClient','mbrno'], memberId:['CooSysClient','mbrno'],
 clientId:['AdminClient','id'], staffCode:['CooSysNanny','staffCode'], employeeUid:['CooSysNanny','employeeUid'], nannyUid:['CooSysNanny','employeeUid'],
 assignedNannyUid:['CooSysNanny','employeeUid'], secondAssignedNannyUid:['CooSysNanny','employeeUid'], nannyId:['AdminNanny','id'], recipientNannyId:['AdminNanny','id'],
 usrno:['CooSysChild','usrno'], municipalityCode:['MunicipalityMasterRow','code'], contractorId:['Contractor','contractorId'], facilityId:['Facility','facilityId'],
 planId:['ServicePlan','planId'], priceBookId:['PriceBook','id'], copno:['CorpContract','copno'], corpCode:['CorpContract','copno'], rewardCode:['RewardKind','rewardCode'],
 cpnId:['CouponMasterRow','cpnId'], jobId:['IntegrationJob','id'], approvalId:['ApprovalRequest','id'], draftId:['OrderDraft','draftId'], categoryId:['ProfilingCategory','id'],
 profilingItemId:['ProfilingItem','id'], divisionCode:['ServiceDivision','code'], memberTypeCode:['MemberServiceType','code'], errorCode:['DataCheckError','errorCode'],
 testimonialId:['ApprovedTestimonial','id'], visitId:['VisitRecord','id'], templateId:['ThanksTemplate','id'], basePriceId:['BasePriceRow','basePriceId'], optCode:['OptionMasterRow','optCode']};
const REQ={requestId:['ServiceRequest','id',['MemberRequestAction','RequestThread']]};
const EXCL=/(CsvRow|FieldErrors|Errors|Input|Payload|Example|Option)$/;
const rels=[];
for(const e of core.values()){ if(EXCL.test(e.name)) continue;
  for(const f of e.fields){ if(f.isFunction) continue;
    let m=MAP[f.name]; if(REQ[f.name] && REQ[f.name][2].includes(e.name)) m=REQ[f.name];
    if(!m) continue; const [owner,ok]=m; if(owner===e.name || !core.has(owner)) continue;
    rels.push({parent:owner, parentKey:ok, child:e.name, field:f.name, optional:f.optional}); } }
const newEnts=[...new Set(rels.flatMap(r=>[r.parent,r.child]))].filter(n=>!inErd.has(n));
console.log('rels',rels.length,'new entities',newEnts.length); console.log(newEnts.map(n=>n+'('+core.get(n).domain+')').join(', '));
const byP={}; for(const r of rels) (byP[r.parent+'.'+r.parentKey]||=[]).push(r.child+'.'+r.field); console.log(byP);
// 1:1 = the child's own key (PK heuristic) is the referencing field
// only entities already in the type-reference ERD set carry an inferred PK (same rule as the Astah ERD)
const erdPk=new Map(spec.ents.map(e=>[e.name,e.pk]));
for(const r of rels) r.oneToOne = erdPk.has(r.child) && erdPk.get(r.child)===r.field;
// type-reference relations that run opposite to an ID relation (wrapper view models) are dropped
const removedTypeRels=spec.rels.filter(t=>rels.some(r=>r.child===t.parent&&r.parent===t.child));
fs.writeFileSync(path.join(WORK,'idrels.json'),JSON.stringify({rels,newEnts,removedTypeRels},null,1));
