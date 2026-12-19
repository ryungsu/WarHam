const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

test('data overview and navigator use only the roster-selected detachment', () => {
  const selected = 'Assault Brethren, Ironclad Champions (Assault Mastery)';
  const options = [{ id: 'selected-id', detachment: selected }];
  const items = [
    { name: 'Selected Stratagem', detachment: selected, detachmentId: 'selected-id' },
    { name: 'Other Stratagem', detachment: 'Another Detachment', detachmentId: 'other-id' }
  ];
  const context = vm.createContext({
    detachmentLabel: () => selected,
    rosterDetachmentOptions: () => options,
    factionStratagems: () => items,
    isRosterDetachment: (name, value) => name === value,
    uniqueStratagemItems: values => values,
    currentRosterMeta: { faction: 'Imperium - Ultramarines' },
    translateTerms: value => value === 'Ultramarines' ? '울트라마린' : value,
    norm: value => String(value).toLowerCase(),
    detachmentNameMatches: (a, b) => a === b,
    rosterDetachmentNameCandidates: value => value.split(',').map(part => part.trim()),
    localizedRuleValue: value => value
  });
  const helperStart = source.indexOf('function selectedDetachmentStratagems(');
  const helperEnd = source.indexOf('function stratagemDetachmentOptions(', helperStart);
  const matchStart = source.indexOf('function gameDataDetachmentMatches(');
  const matchEnd = source.indexOf('function externalRuleText(', matchStart);
  assert.ok(helperStart >= 0 && helperEnd > helperStart && matchStart >= 0 && matchEnd > matchStart);
  vm.runInContext(source.slice(helperStart, helperEnd), context);
  vm.runInContext(source.slice(matchStart, matchEnd), context);
  assert.equal(context.selectedDetachmentStratagems().map(item => item.name).join(','), 'Selected Stratagem');
  assert.equal(context.rosterFactionLabel(), '울트라마린');
  assert.equal(context.gameDataDetachmentMatches({ detachments: [] }, { detachment_id: 'selected-id', detachment: selected }, selected), true);
  assert.equal(context.gameDataDetachmentMatches({ detachments: [] }, { detachment_id: 'other-id', detachment: 'Another Detachment' }, selected), false);
});

test('data overview includes collapsed faction rules, detachment abilities and stratagem groups', () => {
  const context=vm.createContext({
    detachmentLabel:()=> 'Gladius Task Force',
    coreStratagems:[{name:'Smokescreen',isCore:true}],
    isCommonStratagem:item=>item.isCore,
    uniqueStratagemItems:items=>items,
    selectedDetachmentStratagems:()=>[{name:'Detachment Stratagem'}],
    renderDataOverviewStratagemRows:items=>items.map(item=>item.name).join(''),
    rosterDetachmentOptions:()=>[{id:'gladius',detachment:'Gladius Task Force'}],
    detachmentNameMatches:(a,b)=>a===b,
    norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),
    stratagemDisplayName:item=>item.name,
    stratagemFieldText:(item,field)=>item[field]||'',
    factionArmyRules:[{name:{ko:'전투 교리',en:'Combat Doctrines'},rules:[{text:{ko:'팩션 규칙 설명'}}]}],
    detachmentRules:[{name:{ko:'신속한 공격',en:'Swift Assault'},rules:[{text:{ko:'편제 능력 설명'}}]}],
    localizedRuleValue:value=>typeof value==='object'?value.ko||value.en:value,
    factionRuleDescription:rule=>rule.rules.map(item=>item.text.ko).join('\n'),
    renderRuleMarkup:value=>value,
    translateTerms:value=>value,
    rosterFactionLabel:()=> 'Ultramarines',
    escapeHtml:value=>String(value),
    stratagemLoadStatus:'연결 완료',
    detachmentRulesStatus:''
  });
  const start=source.indexOf('function renderDataOverviewRuleGroup('),end=source.indexOf('function updateDataDetachmentOverview(',start);
  vm.runInContext(source.slice(start,end),context);
  const html=context.renderDataDetachmentOverview();
  assert.match(html,/data-rule-section="faction"[^>]*><summary>팩션 공통 규칙 <span>1개/);
  assert.match(html,/data-rule-section="detachment"[^>]*><summary>선택 디태치먼트 능력 <span>1개/);
  assert.match(html,/전투 교리.*팩션 규칙 설명/s);
  assert.match(html,/신속한 공격.*편제 능력 설명/s);
  assert(html.indexOf('data-rule-section="faction"')<html.indexOf('data-rule-section="detachment"'));
  assert(html.indexOf('data-rule-section="detachment"')<html.indexOf('data-stratagem-section="common"'));
  assert.match(html,/data-stratagem-section="common"[^>]*><summary>공용 스트라타젬 <span>1개/);
  assert.match(html,/data-stratagem-section="detachment"[^>]*><summary>선택 편제 스트라타젬 <span>1개/);
  assert.doesNotMatch(html,/data-(?:rule|stratagem)-section="(?:faction|common|detachment)" open/);
});

test('selected stratagems follow roster detachment order, then use phase', () => {
  const context=vm.createContext({
    norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),
    rosterDetachmentOptions:()=>[{id:'b',detachment:'Second Force'},{id:'a',detachment:'First Force'}],
    detachmentNameMatches:(a,b)=>a===b,
    stratagemFieldText:(item,field)=>item[field]||'',
    stratagemDisplayName:item=>item.name,
    renderDataOverviewStratagemRows:items=>items.map(item=>item.name).join('|'),
    translateTerms:value=>value,
    escapeHtml:value=>value,
  });
  const start=source.indexOf('function dataOverviewStratagemPhase('),end=source.indexOf('function renderDataDetachmentOverview(',start);
  vm.runInContext(source.slice(start,end),context);
  const items=[
    {name:'First Shooting',detachment:'First Force',phases:['Shooting']},
    {name:'Second Fight',detachment:'Second Force',phases:['Fight']},
    {name:'First Command',detachment:'First Force',phases:['Command']},
    {name:'Second Movement',detachment:'Second Force',phases:['Movement']},
  ];
  const html=context.renderDataOverviewDetachmentStratagems(items,'First Force, Second Force');
  assert.match(html,/First Force.*First Command\|First Shooting.*Second Force.*Second Movement\|Second Fight/s);
  assert.equal((html.match(/data-stratagem-detachment-group/g)||[]).length,2);
});

test('keyword roster matches combine attached units and ignore partial keyword names', () => {
  const units=[{rosterName:'Scout Squad'},{rosterName:'Lieutenant',attachedTo:'Scout Squad'},{rosterName:'Smoke Tank'}];
  const data={
    'Scout Squad':{keywords:['Infantry']},
    Lieutenant:{keywords:['Character','Smoke']},
    'Smoke Tank':{keywords:['Smokescreen']}
  };
  const context=vm.createContext({
    norm:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''),
    keywordInfo:raw=>({en:raw}),
    rosterAttachmentParents:()=>new Map([[1,0]]),
    findDataUnit:name=>({unit:data[name]})
  });
  const start=source.indexOf('function rosterUnitsWithKeyword('),end=source.indexOf('function showKeywordToast(',start);
  vm.runInContext(source.slice(start,end),context);
  const result=context.rosterUnitsWithKeyword({units},'Smoke');
  assert.equal(result.matches.length,1);
  assert.equal(result.matches[0].unit.rosterName,'Scout Squad');
  assert.equal(result.matches[0].sources[0],'Lieutenant');
});

test('data overview shows stratagem summary icons before expanding a row', () => {
  const context=vm.createContext({
    stratagemDisplayName:item=>item.name,
    stratagemEnglishSubtitle:()=>'',
    stratagemFieldText:(item,field)=>item[field]||'',
    externalRuleText:value=>value,
    translateTerms:value=>value,
    escapeHtml:value=>String(value),
    stratagemSummaryIcons:()=>'<span class="stratagem-key-icon">이동</span>',
    renderStratagemField:()=>'',
    renderStratagemOriginal:()=>''
  });
  const start=source.indexOf('function renderDataOverviewStratagemRows(');
  const end=source.indexOf('function renderDataOverviewRuleGroup(',start);
  assert.ok(start>=0&&end>start);
  vm.runInContext(source.slice(start,end),context);
  const html=context.renderDataOverviewStratagemRows([{name:'Test Stratagem',cp:1,when:'Movement phase'}]);
  const summary=html.slice(html.indexOf('<summary>'),html.indexOf('</summary>'));
  assert.match(summary,/Test Stratagem/);
  assert.match(summary,/1 CP/);
  assert.match(summary,/data-overview-stratagem-icons[^>]*><span class="stratagem-key-icon">이동/);
  assert.equal((html.match(/class="stratagem-key-icon"/g)||[]).length,1);
});
