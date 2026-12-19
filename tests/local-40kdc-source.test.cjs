const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
function localSource(){
  const window={};
  vm.runInNewContext(fs.readFileSync(path.join(root,'data/40kdc-local.generated.js'),'utf8'),{window});
  vm.runInNewContext(fs.readFileSync(path.join(root,'data-source-40kdc.js'),'utf8'),{window});
  return window;
}
test('local snapshot is edition-scoped and covers generic, Ultramarines and Deathwatch',()=>{
  const window=localSource(),source=window.WarhammerFortykdcSource;
  assert.equal(window.WARHAMMER_40KDC_LOCAL.edition,'11th');
  for(const faction of ['Space Marines','Ultramarines','Deathwatch','울트라마린'])assert.equal(source.supports(faction),true);
  assert.equal(source.supports('Tyranids'),false);
  const units=source.get('adeptus-astartes','units.json');
  for(const id of ['bladeguard-veteran-squad','marneus-calgar','wardens-of-ultramar','deathwatch-terminator-squad'])assert(units.some(unit=>unit.id===id));
  assert(source.abilities('ballistus-dreadnought').some(ability=>ability.name==='Ballistus Strike'&&ability.description.includes('24"')));
  assert(source.abilities('bladeguard-veteran-squad').some(ability=>ability.name.startsWith('Bladeguard')));
  assert(source.abilities('deathwatch-terminator-squad').some(ability=>ability.name==='Terminatus Assault'));
  assert(source.abilities('marneus-calgar').some(ability=>ability.name==='Master Tactician'));
});
test('local adapter groups both Melta rifle profiles under the same weapon and keeps melee separate',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const start=app.indexOf('function fortykdcKeywordLabel('),end=app.indexOf('function enrichFortykdcUnitLoadouts(',start);
  assert(start>=0&&end>start);
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'')});
  vm.runInContext(app.slice(start,end),context);
  const source=localSource().WarhammerFortykdcSource;
  const units=source.get('adeptus-astartes','units.json'),weapons=source.get('adeptus-astartes','weapons.json');
  const [eradicator]=context.adaptFortykdcUnits(units.filter(unit=>unit.id==='eradicator-squad-with-melta-rifles'),weapons,'adeptus-astartes');
  const melta=eradicator.profiles.filter(profile=>profile.name.startsWith('Melta rifle'));
  assert(melta.some(profile=>profile.name==='Melta rifle'));
  assert(melta.some(profile=>profile.name==='Melta rifle - Hunter'));
  assert(melta.every(profile=>profile.typeName==='Ranged Weapons'));
  const [bladeguard]=context.adaptFortykdcUnits(units.filter(unit=>unit.id==='bladeguard-veteran-squad'),weapons,'adeptus-astartes');
  assert(bladeguard.profiles.some(profile=>profile.name.toLowerCase()==='master-crafted power sword'&&profile.typeName==='Melee Weapons'));
  const sword=bladeguard.profiles.find(profile=>profile.name.toLowerCase()==='master-crafted power sword');
  assert(sword.rosterAliases.includes('Master-crafted power weapon'));
});

test('fixed Librarian loadout keeps its Force weapon when the roster omits default gear',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function parseRosterEquipmentItems('),app.indexOf('function looksLikeRosterModelName(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  vm.runInContext(app.slice(app.indexOf('function rosterWithFixedDefaultWeapons('),app.indexOf('function renderProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const rawUnits=source.get('adeptus-astartes','units.json'),rawWeapons=source.get('adeptus-astartes','weapons.json');
  const [unit]=context.adaptFortykdcUnits(rawUnits.filter(item=>item.id==='librarian'),rawWeapons,'adeptus-astartes');
  const composition=source.get('adeptus-astartes','unit-compositions.json').find(item=>item.unit_id==='librarian');
  const byId=new Map(rawWeapons.map(item=>[item.id,item.name]));
  const defaults=composition.models[0].default_weapon_ids.map(id=>byId.get(id));
  assert(defaults.includes('Force weapon'));
  const dataUnit={profiles:unit.profiles,modelGroups:[{name:'Librarian',defaultWeapons:defaults}],wargearOptions:[]};
  const roster=context.rosterWithFixedDefaultWeapons({equipment:'Bolt pistol',modelLoadouts:[]},dataUnit,1);
  const melee=unit.profiles.find(profile=>profile.name==='Force weapon');
  assert.equal(melee.typeName,'Melee Weapons');
  assert.equal(context.weaponLoadoutAssignments(melee,roster,1,unit.profiles).reduce((sum,item)=>sum+item.count,0),1);
  const replaceable=context.rosterWithFixedDefaultWeapons({equipment:'Bolt pistol',modelLoadouts:[]},{...dataUnit,wargearOptions:[{replaces:['Force weapon']}]},1);
  assert.equal(context.weaponLoadoutAssignments(melee,replaceable,1,unit.profiles).length,0);
  const unrelatedChoice=context.rosterWithFixedDefaultWeapons({equipment:'Bolt pistol',modelLoadouts:[]},{...dataUnit,wargearOptions:[{replaces:['Bolt pistol']}]},1);
  assert.equal(context.weaponLoadoutAssignments(melee,unrelatedChoice,1,unit.profiles).length,1);
});

test('single-model inline loadout equips Pyrecannon and does not restore its replaced weapon',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function parseRosterEquipmentItems('),app.indexOf('function looksLikeRosterModelName(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  vm.runInContext(app.slice(app.indexOf('function rosterWithFixedDefaultWeapons('),app.indexOf('function renderProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource,units=source.get('adeptus-astartes','units.json'),weapons=source.get('adeptus-astartes','weapons.json');
  const [unit]=context.adaptFortykdcUnits(units.filter(item=>item.id==='land-speeder'),weapons,'adeptus-astartes');
  const composition=source.get('adeptus-astartes','unit-compositions.json').find(item=>item.unit_id==='land-speeder');
  const names=new Map(weapons.map(item=>[item.id,item.name]));
  const dataUnit={...unit,modelGroups:[{name:'Land Speeder',defaultWeapons:composition.models[0].default_weapon_ids.map(id=>names.get(id))}],wargearOptions:[{replaces:['Onslaught gatling cannon']}]};
  const roster={equipment:'멀티멜타, 스톰퓨리 미사일 발사기, Armoured Impact, Pyrecannon',equipmentLines:[],modelLoadouts:[]};
  const resolved=context.rosterWithFixedDefaultWeapons(roster,dataUnit,1);
  const assignments=name=>context.weaponLoadoutAssignments(unit.profiles.find(profile=>profile.name===name),resolved,1,unit.profiles);
  assert.equal(assignments('Pyrecannon').length,1);
  assert.equal(assignments('Multi-melta')[0]?.count,1);
  assert.equal(assignments('Stormfury missile launcher')[0]?.count,1);
  assert.equal(assignments('Armoured Impact')[0]?.count,1);
  assert.equal(assignments('Onslaught gatling cannon').length,0);
});

test('fixed default equipment is restored by model without restoring replaceable weapons',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  vm.runInContext(app.slice(app.indexOf('function rosterWithFixedDefaultWeapons('),app.indexOf('function renderProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource,units=source.get('adeptus-astartes','units.json'),weapons=source.get('adeptus-astartes','weapons.json');
  const [unit]=context.adaptFortykdcUnits(units.filter(item=>item.id==='scout-squad'),weapons,'adeptus-astartes');
  const composition=source.get('adeptus-astartes','unit-compositions.json').find(item=>item.unit_id==='scout-squad');
  const rawOptions=source.get('adeptus-astartes','wargear-options.json').filter(item=>item.unit_id==='scout-squad');
  const byId=new Map(weapons.map(item=>[item.id,item.name]));
  const dataUnit={profiles:unit.profiles,modelGroups:composition.models.map(model=>({name:model.name,defaultWeapons:model.default_weapon_ids.map(id=>byId.get(id))})),wargearOptions:rawOptions.map(option=>({replaces:option.replaces.map(id=>byId.get(id))}))};
  const roster=context.rosterWithFixedDefaultWeapons({modelLoadouts:[{name:'Scout Sergeant',models:1,items:[{name:'Boltgun',count:1}]},{name:'Scouts',models:4,items:[{name:'Shotgun',count:4}]}]},dataUnit,5);
  const sergeant=roster.modelLoadouts[0].items.map(item=>item.name.toLowerCase()),scouts=roster.modelLoadouts[1].items.map(item=>item.name.toLowerCase());
  assert(sergeant.some(name=>name.includes('bolt pistol')));
  assert(scouts.some(name=>name.includes('bolt pistol')));
  assert(!scouts.some(name=>name.includes('boltgun')));
});

test('every fixed default weapon in the local Astartes catalogue has a display profile',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'')});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const units=source.get('adeptus-astartes','units.json'),weapons=source.get('adeptus-astartes','weapons.json');
  const compositions=source.get('adeptus-astartes','unit-compositions.json'),options=source.get('adeptus-astartes','wargear-options.json');
  const rawUnitById=new Map(units.map(unit=>[unit.id,unit])),weaponIds=new Set(weapons.map(weapon=>weapon.id));
  const adaptedById=new Map(context.adaptFortykdcUnits(units,weapons,'adeptus-astartes').map(unit=>[unit.id.replace(/^40kdc-/,''),unit]));
  let checked=0;
  for(const composition of compositions){
    const replaceable=new Set(options.filter(option=>option.unit_id===composition.unit_id).flatMap(option=>option.replaces||[]));
    for(const model of composition.models||[])for(const id of model.default_weapon_ids||[]){
      if(replaceable.has(id)||!weaponIds.has(id))continue;
      assert(rawUnitById.get(composition.unit_id)?.weapon_ids?.includes(id),`${composition.unit_id}: ${id} missing unit link`);
      assert(adaptedById.get(composition.unit_id)?.profiles?.some(profile=>profile.id.startsWith(`40kdc:${id}:`)&&/weapon/i.test(profile.typeName)),`${composition.unit_id}: ${id} missing weapon profile`);
      checked++;
    }
  }
  assert(checked>400);
});

test('Bladeguard roster power weapons resolve to the current sword profile for every model',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const [unit]=context.adaptFortykdcUnits(source.get('adeptus-astartes','units.json').filter(item=>item.id==='bladeguard-veteran-squad'),source.get('adeptus-astartes','weapons.json'),'adeptus-astartes');
  const weapons=unit.profiles.filter(profile=>/weapon/i.test(profile.typeName));
  const sword=weapons.find(profile=>profile.name==='Master-crafted Power Sword');
  const roster={modelLoadouts:[
    {name:'블레이드가드 베테랑',models:1,items:[{name:'Master-crafted power weapon',count:1}]},
    {name:'Bladeguard Veterans',models:2,items:[{name:'Master-crafted power weapon',count:2}]}
  ]};
  assert.equal(context.weaponRosterItemMatches(sword,'Master-crafted power weapon',weapons),true);
  assert.equal(context.weaponLoadoutAssignments(sword,roster,3,weapons).reduce((sum,item)=>sum+item.count,0),3);
  assert.equal(context.unmatchedRosterWeapons(roster,weapons,unit.profiles).length,0);
  const unrelated={name:'Master-crafted Power Sword',typeName:'Melee Weapons'};
  assert.equal(context.weaponRosterItemMatches(unrelated,'Master-crafted power weapon',[unrelated]),false);
});

test('Aggressor singular roster power fists resolve to the plural source profile',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const [unit]=context.adaptFortykdcUnits(source.get('adeptus-astartes','units.json').filter(item=>item.id==='aggressor-squad'),source.get('adeptus-astartes','weapons.json'),'adeptus-astartes');
  const fists=unit.profiles.find(profile=>profile.name.toLowerCase()==='twin power fists');
  assert.ok(fists);
  const roster={modelLoadouts:[
    {name:'Aggressor Sergeant',models:1,items:[{name:'Twin power fist',count:1}]},
    {name:'Aggressors',models:2,items:[{name:'Twin power fist',count:2}]}
  ]};
  assert.equal(context.weaponLoadoutAssignments(fists,roster,3,unit.profiles).reduce((sum,item)=>sum+item.count,0),3);
  assert.equal(context.unmatchedRosterWeapons(roster,[fists],unit.profiles).length,0);
});

test('Heavy Intercessor Korean heavy bolter resolves without a missing profile',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const [unit]=context.adaptFortykdcUnits(source.get('adeptus-astartes','units.json').filter(item=>item.id==='heavy-intercessor-squad'),source.get('adeptus-astartes','weapons.json'),'adeptus-astartes');
  const bolter=unit.profiles.find(profile=>profile.name.toLowerCase()==='heavy bolter');
  assert.ok(bolter);
  const roster={modelLoadouts:[{name:'Heavy Intercessor',models:1,items:[{name:'중형 볼터',count:1}]}]};
  assert.equal(context.weaponLoadoutAssignments(bolter,roster,1,unit.profiles)[0]?.count,1);
  assert.equal(context.unmatchedRosterWeapons(roster,[bolter],unit.profiles).length,0);
});

test('Eradicator multi-melta equips both standard and Hunter profiles from Korean roster text',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),weaponName:value=>value,translateTerms:value=>value,profileDisplayName:profile=>profile.name});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  vm.runInContext(app.slice(app.indexOf('function normalizeLoadoutText('),app.indexOf('function replaceRosterWeaponChoice(')),context);
  vm.runInContext(app.slice(app.indexOf('function weaponEquippedModelCount('),app.indexOf('function equippedWargearProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const [unit]=context.adaptFortykdcUnits(source.get('adeptus-astartes','units.json').filter(item=>item.id==='eradicator-squad-with-melta-rifles'),source.get('adeptus-astartes','weapons.json'),'adeptus-astartes');
  const weapons=unit.profiles.filter(profile=>/Weapons$/.test(profile.typeName));
  const melta=weapons.filter(profile=>profile.name.startsWith('Multi-melta'));
  const roster={modelLoadouts:[{name:'Eradicator with Multi-melta',models:2,items:[{name:'멀티멜타',count:2}]}]};
  assert.equal(melta.length,2);
  for(const profile of melta)assert.equal(context.weaponLoadoutAssignments(profile,roster,2,weapons)[0]?.count,2,profile.name);
  assert.equal(context.unmatchedRosterWeapons(roster,weapons,unit.profiles).length,0);
});

test('Calgar gauntlets split ranged and melee profiles by each profile range',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'')});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function enrichFortykdcUnitLoadouts(')),context);
  const source=localSource().WarhammerFortykdcSource;
  const [calgar]=context.adaptFortykdcUnits(source.get('adeptus-astartes','units.json').filter(item=>item.id==='marneus-calgar'),source.get('adeptus-astartes','weapons.json'),'adeptus-astartes');
  const gauntlets=calgar.profiles.filter(profile=>profile.name.startsWith('Gauntlets of Ultramar'));
  assert(gauntlets.some(profile=>profile.typeName==='Ranged Weapons'&&profile.characteristics.some(item=>item.name==='BS')));
  assert(gauntlets.some(profile=>profile.typeName==='Melee Weapons'&&profile.characteristics.some(item=>item.name==='WS')));
});

test('Terminator shield and Decimus Gravis models show separate roster stat profiles',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const context=vm.createContext({window:{},norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),normalizeLoadoutText:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),rosterBuilderWargearPolicy:{normalizeUnitWargearOptions:(_id,options)=>options}});
  vm.runInContext(app.slice(app.indexOf('function fortykdcKeywordLabel('),app.indexOf('function filterAstartesFallbackUnits(')),context);
  vm.runInContext(app.slice(app.indexOf('function rosterModelStatProfiles('),app.indexOf('function renderProfiles(')),context);
  const source=localSource().WarhammerFortykdcSource,units=source.get('adeptus-astartes','units.json'),weapons=source.get('adeptus-astartes','weapons.json'),compositions=source.get('adeptus-astartes','unit-compositions.json');
  const adapted=context.enrichFortykdcUnitLoadouts(context.adaptFortykdcUnits(units.filter(item=>['deathwatch-terminator-squad','decimus-kill-team'].includes(item.id)),weapons,'adeptus-astartes'),compositions,[],weapons);
  const term=adapted.find(item=>item.id==='40kdc-deathwatch-terminator-squad');
  term.profiles.push({name:'Storm Shield',typeName:'Abilities',characteristics:[{name:'Description',value:source.abilities('deathwatch-terminator-squad').find(item=>item.name==='Storm Shield').description}]});
  const termRows=context.rosterModelStatProfiles({modelLoadouts:[
    {name:'Deathwatch Terminator · Storm Shield + Thunder Hammer',models:1,items:[{name:'Storm Shield',count:1}]},
    {name:'Deathwatch Terminator Sergeant',models:1,items:[{name:'Storm Shield',count:1}]},
    {name:'Deathwatch Terminator · Plasma cannon + Chainfist',models:3,items:[{name:'Plasma cannon',count:3}]}
  ]},term,term.profiles);
  assert.equal(termRows.find(row=>row.characteristics.find(item=>item.name==='W')?.value==='4')?.count,2);
  assert.equal(termRows.find(row=>row.characteristics.find(item=>item.name==='W')?.value==='3')?.count,3);
  const decimus=adapted.find(item=>item.id==='40kdc-decimus-kill-team');
  const decimusRows=context.rosterModelStatProfiles({modelLoadouts:[
    {name:'Kill Team Sergeant',models:1,items:[]},
    {name:'Gravis Veteran',models:1,items:[]},
    {name:'Deathwatch Veteran with Heavy Thunder Hammer and Bolt Pistol',models:3,items:[]}
  ]},decimus,decimus.profiles);
  assert.equal(decimusRows.find(row=>row.profile.name==='Gravis Veteran')?.count,1);
  assert.equal(decimusRows.find(row=>row.profile.name!=='Gravis Veteran')?.count,4);
  const rosterNameRows=context.rosterModelStatProfiles({modelLoadouts:[
    {name:'Kill Team Sergeant',models:1,items:[]},
    {name:'Gravis Veteran',models:1,items:[]},
    {name:'Deathwatch Veteran · Knives and Fists + Special-issue bolt pistol + Deathwatch marksman bolt carbine',models:1,items:[]},
    {name:'Deathwatch Veteran · Bolt pistol + Knives and Fists + Stalker bolt rifle',models:1,items:[]},
    {name:'Deathwatch Veteran · Bolt pistol + 역장 무기 + Astartes shield',models:1,items:[]}
  ]},decimus,decimus.profiles);
  assert.equal(rosterNameRows.reduce((sum,row)=>sum+row.count,0),5);
  assert.equal(rosterNameRows.find(row=>row.profile.name==='Gravis Veteran')?.count,1);
  assert.equal(rosterNameRows.find(row=>row.profile.name!=='Gravis Veteran')?.count,4);
});
test('chapter filter keeps Ultramarines and Deathwatch rosters separate',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const start=app.indexOf('function filterAstartesFallbackUnits('),end=app.indexOf('async function loadFortykdcFallback(',start);
  assert(start>=0&&end>start);
  const context=vm.createContext({
    norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),
    normalizeMatchName:value=>String(value||'').toLowerCase().trim(),
    FORTYKDC_FACTIONS:[['ultramarines','ultramarines'],['deathwatch','deathwatch'],['bloodangels','blood-angels']],
  });
  vm.runInContext(app.slice(start,end),context);
  const source=localSource().WarhammerFortykdcSource;
  const units=source.get('adeptus-astartes','units.json');
  const ultramarines=context.filterAstartesFallbackUnits(units,'Ultramarines');
  const deathwatch=context.filterAstartesFallbackUnits(units,'Deathwatch');
  assert(ultramarines.some(unit=>unit.id==='marneus-calgar'));
  assert(!ultramarines.some(unit=>unit.id==='deathwatch-terminator-squad'));
  assert(deathwatch.some(unit=>unit.id==='deathwatch-terminator-squad'));
  assert(!deathwatch.some(unit=>unit.id==='marneus-calgar'));
  const mixed=context.filterAstartesFallbackUnits(units,'Ultramarines',[
    {rosterName:'Deathwatch Terminator Squad'},
    {rosterName:'Deathwatch Veterans'},
  ]);
  assert(mixed.some(unit=>unit.id==='deathwatch-terminator-squad'));
  assert(mixed.some(unit=>unit.id==='deathwatch-veterans'));
  assert(!mixed.some(unit=>unit.id==='watch-master'));
  const deathwatchUnits=units.filter(unit=>unit.faction_keywords?.includes('Deathwatch'));
  const fullyImported=context.filterAstartesFallbackUnits(units,'Ultramarines',deathwatchUnits.map(unit=>({rosterName:unit.name})));
  assert.equal(fullyImported.filter(unit=>unit.faction_keywords?.includes('Deathwatch')).length,deathwatchUnits.length);
});
test('local loader includes Deathwatch detachment units named in an Ultramarines roster',async()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const start=app.indexOf('const FORTYKDC_BASE='),end=app.indexOf('function enrichFallbackAbilityProfiles(',start);
  assert(start>=0&&end>start);
  const window=localSource();
  const context=vm.createContext({
    window, catalogueLoadToken:1,
    norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),
    normalizeMatchName:value=>String(value||'').toLowerCase().trim(),
    translateTerms:value=>value,
    rosterBuilderWargearPolicy:{normalizeUnitWargearOptions:(_id,options)=>options},
    WarhammerDataCache:{json:()=>{throw Error('unexpected remote request');}},
  });
  vm.runInContext(app.slice(start,end),context);
  const result=await context.loadFortykdcFallback('Ultramarines',1,[
    {rosterName:'Deathwatch Terminator Squad'},
    {rosterName:'Deathwatch Veterans'},
  ]);
  assert(result.units.some(unit=>unit.name==='Deathwatch Terminator Squad'));
  assert(result.units.some(unit=>unit.name==='Deathwatch Veterans'));
  assert(!result.units.some(unit=>unit.name==='Watch Master'));
  assert.equal(result.failed,0);
});
test('core and faction rules stay above keywords while datasheet abilities stay in ability cards',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const start=app.indexOf('function enrichLocalFortykdcAbilities('),end=app.indexOf('const localRosterSignature=',start);
  assert(start>=0&&end>start);
  const window=localSource(),context=vm.createContext({window,norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'')});
  vm.runInContext(app.slice(start,end),context);
  const [calgar]=context.enrichLocalFortykdcAbilities([{id:'40kdc-marneus-calgar',profiles:[],abilities:[]}]);
  const related=calgar.abilities.map(item=>item.name),cards=calgar.profiles.map(item=>item.name);
  for(const name of ['Deep Strike','Leader','Combat Doctrines','Transhuman Strategist']){
    assert(related.includes(name),`${name}: related rule missing`);
    assert(!cards.includes(name),`${name}: rendered as a datasheet ability`);
  }
  for(const name of ['Codex Adept','Master Tactician','Thunderhawk Insertion'])assert(cards.includes(name));
  assert(!related.includes('Codex Adept'));
});
