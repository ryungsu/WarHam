const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const context=vm.createContext({norm:value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')});
vm.runInContext(app.slice(app.indexOf('function classifyAssistantRule('),app.indexOf('function rosterWideAssistantLabel(')),context);
const source={};
vm.runInNewContext(fs.readFileSync(path.join(root,'data/40kdc-local.generated.js'),'utf8'),{window:source});
const abilities=source.WARHAMMER_40KDC_LOCAL.abilitiesByUnitId;
const ability=(unitId,name)=>{
  const found=(abilities[unitId]||[]).find(item=>item.name===name);
  assert(found,`${unitId}: ${name} missing from snapshot`);
  return found;
};
const phase=(unitId,name)=>{const item=ability(unitId,name);return context.classifyAssistantRule(item.name,item.description,item.type);};

test('battle assistant assigns representative 11th-edition rules by actual timing and effect',()=>{
  assert.equal(phase('librarian-in-terminator-armour','Deep Strike'),'전투 전 > 배치');
  assert.equal(phase('captain','Transhuman Strategist'),'전투 > 라운드 시작');
  assert.equal(phase('land-raider','Deadly Demise'),'전투 > 파괴 시');
  assert.equal(phase('land-raider','Damaged'),'전투 > 지속 효과');
  assert.equal(phase('chaplain-on-bike','Litany of Hate'),'전투 > 타격');
  assert.equal(phase('land-raider','Power of the Machine Spirit'),'전투 > 사격');
  assert.equal(phase('iron-father-feirros','Rites of Tempering'),'전투 > 피격·운드 처리');
  assert.equal(phase('wolf-scouts','Hunting Hounds'),'전투 > 지속 효과');
});

test('outgoing wound bonuses do not appear under incoming hit and wound handling',()=>{
  assert.equal(context.classifyAssistantRule('Aim','This unit’s attacks can re-roll wound rolls.'),'전투 > 공격 공통');
  assert.equal(context.classifyAssistantRule('Aim','This unit’s ranged attacks have +1 to wound rolls.'),'전투 > 사격');
  assert.equal(context.classifyAssistantRule('Guard','Attacks that target this unit have -1 to wound rolls.'),'전투 > 피격·운드 처리');
});

test('local Astartes abilities leave no actionable rule in additional confirmation',()=>{
  const unresolved=[];let checked=0;
  for(const [unitId,items] of Object.entries(abilities))for(const item of items){
    if(!item.description||context.isRosterConstructionInfo(item.description)||context.isRosterAttachmentInfo(item.name,item.description))continue;
    checked++;
    if(context.classifyAssistantRule(item.name,item.description,item.type)==='전투 > 추가 확인')unresolved.push(`${unitId}: ${item.name}`);
  }
  assert(checked>600);
  assert.deepEqual(unresolved,[]);
});
