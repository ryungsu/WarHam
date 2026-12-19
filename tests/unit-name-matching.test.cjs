const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const start=app.indexOf('const sessionUnitMatches=new Map();');
const end=app.indexOf('function matchFailureDetails(',start);
const translations=vm.runInNewContext(app.slice(app.indexOf('const translations = new Map(['),app.indexOf('const statTranslations = '))+'\ntranslations');
const local={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','data/40kdc-local.generated.js'),'utf8'),local);
const sourceLandSpeeders=local.window.WARHAMMER_40KDC_LOCAL.catalogue['adeptus-astartes']['units.json'].filter(unit=>/land speeder/i.test(unit.name));
function matcher(){
  const units=sourceLandSpeeders.map(unit=>({edition:'11판',id:unit.id,name:unit.name,aliases:unit.aliases||[]}));
  const context=vm.createContext({
    db:{edition:'11판',units},currentRosterMeta:{faction:'Ultramarines'},
    norm:s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),
    tr:s=>translations.get(s)||s,translateTerms:s=>translations.get(s)||s,
    translations,v2LabelTranslations:new Map(),
    escapeHtml:s=>String(s)
  });
  vm.runInContext(app.slice(start,end),context);
  return context;
}

test('Korean, English and bilingual Land Speeder names match the same datasheet',()=>{
  const context=matcher();
  for(const name of ['Land Speeder','랜드 스피더','랜드스피더','랜드 스피더 (Land Speeder)']){
    assert.equal(context.findDataUnit(name)?.unit?.id,'land-speeder',name);
  }
  assert.equal(context.findDataUnit('랜드 스피더 벤전스')?.unit?.id,'land-speeder-vengeance');
  assert.equal(context.findDataUnit('어설트 포스 랜드 스피더')?.unit?.id,'assault-force-land-speeder');
  assert.notEqual(context.findDataUnit('랜드 스피더 토네이도')?.unit?.id,'land-speeder');
});

test('a mistaken manual match can be returned to automatic matching',()=>{
  const context=matcher();
  const name='랜드 스피더';
  context.setUnitMatch(name,'11판::land-speeder-vengeance');
  assert.equal(context.findDataUnit(name)?.unit?.id,'land-speeder-vengeance');
  assert.match(context.renderUnitMatchActions(name),/data-unit-match-reset/);
  context.setUnitMatch(name,'');
  assert.equal(context.findDataUnit(name)?.unit?.id,'land-speeder');
  assert.doesNotMatch(context.renderUnitMatchActions(name),/data-unit-match-reset/);
});
