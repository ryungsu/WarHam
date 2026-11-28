const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

test('PC fallback restores Ballistus Strike from the exact 11th edition datasheet',()=>{
  const root=path.join(__dirname,'..'),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const window={};
  vm.runInNewContext(fs.readFileSync(path.join(root,'approved-translations.js'),'utf8'),{window});
  const start=app.indexOf('function enrichFallbackAbilityProfiles('),end=app.indexOf('const CORE_RULES_FILE=',start);
  assert.ok(start>=0&&end>start);
  const context=vm.createContext({window,norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'')});
  vm.runInContext(app.slice(start,end),context);
  const ballistus={id:'40kdc-ballistus-dreadnought',name:'Ballistus Dreadnought',profiles:[],
    externalRefs:[{namespace:'game-datacards',id:'6bf98fa4-49c6-5958-a542-888f09955ffb'}]};
  const other={id:'40kdc-other',name:'Other',profiles:[],externalRefs:[{namespace:'game-datacards',id:'different'}]};
  const cards=[{datasheets:[
    {id:'6bf98fa4-49c6-5958-a542-888f09955ffb',source:'40k-10e',abilities:{other:[{name:{en:'Wrong edition'},description:{en:'wrong'}}]}},
    {id:'6bf98fa4-49c6-5958-a542-888f09955ffb',source:'40k-11e',abilities:{other:[{
      name:{en:'Ballistus Strike'},description:{en:'This unit’s ranged attacks that target an enemy unit within 24" of this unit have <k>[Sustained Hits 1]</k>.',ko:'GDC 번역'}
    }]}}
  ]}];
  const [linked,untouched]=context.enrichFallbackAbilityProfiles([ballistus,other],cards);
  const rule=linked.profiles.find(profile=>profile.name==='Ballistus Strike');
  assert.ok(rule);
  assert.equal(rule.id,'167c-25a9-9fed-9d96');
  assert.match(rule.descriptionKo,/지속 명중 1/);
  assert.match(rule.characteristics[0].value,/SUSTAINED HITS 1/);
  assert.equal(untouched.profiles.length,0);
});
