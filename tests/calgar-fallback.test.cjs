const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

test('Git version fallback shows only old Calgar rules from their approved IDs',()=>{
  const root=path.join(__dirname,'..'),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const window={};
  vm.runInNewContext(fs.readFileSync(path.join(root,'approved-translations.js'),'utf8'),{window});
  const start=app.indexOf('function fortykdcKeywordLabel('),end=app.indexOf('function enrichFortykdcUnitLoadouts(',start);
  assert.ok(start>=0&&end>start);
  const context=vm.createContext({window});
  vm.runInContext(app.slice(start,end),context);
  const old={id:'marneus-calgar-in-armour-of-antilochus',name:'Marneus Calgar in Armour of Antilochus',profiles:[{name:'Marneus Calgar',M:6,T:6,Sv:2,W:6,Ld:6,OC:1,invuln_sv:4}]};
  const modern={id:'marneus-calgar',name:'Marneus Calgar',aliases:[old.name],profiles:[{name:'Marneus Calgar',M:6,T:6,Sv:2,W:6,Ld:6,OC:1}]};
  const [oldUnit,newUnit]=context.adaptFortykdcUnits([old,modern],[],'adeptus-astartes');
  const abilities=oldUnit.profiles.filter(profile=>profile.typeName==='Abilities');
  assert.deepEqual(abilities.map(profile=>profile.name),[
    'Inspiring Leader','Master Tactician','Honour Guard of Macragge','Leader','Invulnerable Save'
  ]);
  for(const profile of abilities)assert.ok(profile.characteristics[0]?.value,profile.name);
  assert.match(abilities.find(profile=>profile.name==='Honour Guard of Macragge').characteristics[0].value,/Feel No Pain 4\+/);
  assert.match(abilities.find(profile=>profile.name==='Master Tactician').characteristics[0].value,/gain 1CP/);
  assert.equal(newUnit.profiles.some(profile=>profile.typeName==='Abilities'),false);
  assert.equal(newUnit.aliases.includes(old.name),false);
});
