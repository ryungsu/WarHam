const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require('node:path').join(__dirname, '..', 'app.js'), 'utf8');
const start = source.indexOf('function unitRuleKeywords(');
const end = source.indexOf('function renderUnitDetachmentAbilities(', start);
assert.ok(start >= 0 && end > start, 'unit targeting helpers exist');
const context = { norm: value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '') };
vm.createContext(context);
vm.runInContext(source.slice(start, end), context);

test('unit stratagem targeting rejects explicit unmatched keywords', () => {
  const infantry = { keywords: ['Infantry', 'Adeptus Astartes'] };
  assert.equal(context.unitMeetsExplicitTarget('One friendly VEHICLE unit from your army.', infantry), false);
  assert.equal(context.unitMeetsExplicitTarget('One friendly INFANTRY unit from your army.', infantry), true);
  assert.equal(context.unitMeetsExplicitTarget('One unit from your army.', infantry), true);
});

test('unit stratagem targeting reads model profile keywords', () => {
  const unit = { profiles: [{ typeName: 'Model', characteristics: [{ name: 'Keywords', value: 'Smoke, Vehicle' }] }] };
  assert.equal(context.unitMeetsExplicitTarget('One SMOKE unit from your army.', unit), true);
  assert.equal(context.unitMeetsExplicitTarget('One PSYKER unit from your army.', unit), false);
});

test('core stratagem targets filter combined keywords, exclusions and vehicle conditions', () => {
  const infantry = { keywords: ['Infantry', 'Grenades', 'Adeptus Astartes'] };
  const vehicle = { keywords: ['Vehicle', 'Walker', 'Smoke'] };
  const tank = { keywords: ['Vehicle', 'Smoke'] };
  assert.equal(context.unitMeetsExplicitTarget('One friendly EXPLOSIVES/GRENADES unit.', infantry), true);
  assert.equal(context.unitMeetsExplicitTarget('That MONSTER/VEHICLE unit.', infantry), false);
  assert.equal(context.unitMeetsExplicitTarget('That MONSTER/VEHICLE unit.', vehicle), true);
  assert.equal(context.unitMeetsExplicitTarget('One friendly SMOKE unit.', infantry), false);
  assert.equal(context.unitMeetsExplicitTarget('One friendly unit (excluding TITANIC units).', { keywords: ['Titanic'] }), false);
  assert.equal(context.unitMeetsExplicitTarget('One friendly unit in strategic reserves (excluding AIRCRAFT).', { keywords: ['Aircraft'] }), false);
  const intervention='One friendly unengaged unit within 12" of an enemy unit. You can only select a VEHICLE unit if it is a CHARACTER/WALKER unit.';
  assert.equal(context.unitMeetsExplicitTarget(intervention, vehicle), true);
  assert.equal(context.unitMeetsExplicitTarget(intervention, tank), false);
});

test('faction keyword in a target must match the selected unit', () => {
  const target='One friendly ADEPTUS ASTARTES unit from your army.';
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Faction: Adeptus Astartes', 'Infantry'] }), true);
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Aeldari', 'Infantry'] }), false);
});

test('attached unit keywords qualify unit targets but not model targets', () => {
  const bodyguard = { keywords: ['Infantry', 'Adeptus Astartes'] };
  const combined = new Set(['infantry', 'adeptusastartes', 'psyker', 'character']);
  assert.equal(context.unitMeetsExplicitTarget('One friendly PSYKER unit.', bodyguard, combined), true);
  assert.equal(context.unitMeetsExplicitTarget('One friendly PSYKER model.', bodyguard, combined), false);
  assert.equal(context.unitMeetsExplicitTarget('One friendly CHARACTER model.', { keywords: ['Character'] }, combined), true);
});

test('adjacent target keywords all apply to the unit', () => {
  assert.equal(context.unitMeetsExplicitTarget('One friendly AELDARI GUARDIANS unit.', { keywords: ['Aeldari', 'Guardians'] }), true);
  assert.equal(context.unitMeetsExplicitTarget('One friendly AELDARI GUARDIANS unit.', { keywords: ['Aeldari'] }), false);
});

test('detachment target markup requires shared and alternative keywords', () => {
  const target='One friendly <k>Adeptus Astartes Infantry/Mounted</k> unit.';
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Adeptus Astartes', 'Infantry'] }), true);
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Adeptus Astartes', 'Mounted'] }), true);
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Adeptus Astartes', 'Vehicle'] }), false);
  assert.equal(context.unitMeetsExplicitTarget(target, { keywords: ['Aeldari', 'Infantry'] }), false);
  assert.equal(context.unitMeetsExplicitTarget('One friendly <k>Dreadnought</k> unit.', { keywords: ['Infantry'] }), false);
});

test('actual 11th-edition common stratagems exclude incompatible unit keywords', () => {
  const translations = { window: {} };
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '..', 'stratagem-translations.js'), 'utf8'), translations);
  const core = translations.window.WARHAMMER_STRATAGEM_TRANSLATIONS.translations.filter(item => item.id.startsWith('core11-'));
  const eligible = keywords => core.filter(item => context.unitMeetsExplicitTarget(item.source.target, { keywords })).map(item => item.source.name);
  const infantry = eligible(['Infantry', 'Adeptus Astartes', 'Grenades']);
  assert(infantry.includes('EXPLOSIVES'));
  assert(!infantry.includes('SMOKESCREEN'));
  assert(!infantry.includes('CRUSHING IMPACT'));
  assert(!infantry.includes('EPIC CHALLENGE'));
  const titanic = eligible(['Vehicle', 'Titanic']);
  assert(!titanic.includes('FIRE OVERWATCH'));
});

test('actual 11th-edition detachment targets distinguish infantry and dreadnoughts', () => {
  const translations = { window: {} };
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '..', 'stratagem-translations.js'), 'utf8'), translations);
  const byName = new Map(translations.window.WARHAMMER_STRATAGEM_TRANSLATIONS.translations.map(item => [item.source?.name, item]));
  const canUse = (name, keywords) => context.unitMeetsExplicitTarget(byName.get(name).source.target, { keywords });
  assert.equal(canUse('Responsive Tactics', ['Adeptus Astartes', 'Infantry']), true);
  assert.equal(canUse('Responsive Tactics', ['Adeptus Astartes', 'Vehicle']), false);
  assert.equal(canUse('Adamantine Terror', ['Adeptus Astartes', 'Dreadnought', 'Vehicle']), true);
  assert.equal(canUse('Adamantine Terror', ['Adeptus Astartes', 'Infantry']), false);
});

test('joined leader and bodyguard contribute keywords to the same unit', () => {
  const first = source.indexOf('function attachedUnitKeywords(');
  const last = source.indexOf('function showUnitStratagems(', first);
  const data = new Map([['Bodyguard', { keywords: ['Infantry'] }], ['Leader', { keywords: ['Character', 'Psyker'] }], ['Tank', { keywords: ['Vehicle'] }]]);
  const scope = { unitRuleKeywords: context.unitRuleKeywords, findDataUnit: name => ({ unit: data.get(name) }) };
  vm.createContext(scope);
  vm.runInContext(source.slice(first, last), scope);
  const units = [{ rosterName: 'Bodyguard' }, { rosterName: 'Leader' }, { rosterName: 'Tank' }];
  const parents = new Map([[1, 0]]);
  assert(scope.attachedUnitKeywords(units, 0, parents).has('psyker'));
  assert(scope.attachedUnitKeywords(units, 1, parents).has('infantry'));
  assert(!scope.attachedUnitKeywords(units, 1, parents).has('vehicle'));
});

test('roster-selected detachment ability remains visible on chapter units', () => {
  const first = source.indexOf('function renderUnitDetachmentAbilities(');
  const last = source.indexOf('function unitStratagemCandidates(', first);
  const scope = {
    detachmentLabel: () => 'Gladius Task Force',
    detachmentRules: [{ name: { en: 'Adaptive Tactics' }, rules: [{ text: { en: 'ADEPTUS ASTARTES units can use this ability.' } }] }],
    detachmentRulesStatus: '',
    localizedRuleValue: value => typeof value === 'object' ? value.en : value,
    factionRuleDescription: rule => rule.rules.map(item => item.text.en).join(' '),
    renderRuleMarkup: value => value,
    translateTerms: value => value,
    escapeHtml: value => String(value)
  };
  vm.createContext(scope);
  vm.runInContext(source.slice(first, last), scope);
  const html = scope.renderUnitDetachmentAbilities({ keywords: ['Ultramarines'] }, { faction: 'Ultramarines', detachment: 'Gladius Task Force' });
  assert.match(html, /Adaptive Tactics/);
  assert.match(html, /ADEPTUS ASTARTES units can use this ability/);
});

test('unit stratagem dialog shows shared summary icons before expanding', () => {
  const first=source.indexOf('function renderUnitStratagemItem(');
  const last=source.indexOf('function showUnitStratagems(',first);
  assert.ok(first>=0&&last>first);
  const scope={
    escapeHtml:value=>String(value),
    stratagemDisplayName:item=>item.name,
    stratagemSummaryIcons:()=>'<span class="stratagem-key-icon">돌격</span>',
    stratagemFieldText:(item,field)=>item[field]||'',
    renderStratagemField:()=>''
  };
  vm.createContext(scope);
  vm.runInContext(source.slice(first,last),scope);
  const html=scope.renderUnitStratagemItem({name:'Crushing Impact',cp:1});
  const summary=html.slice(html.indexOf('<summary>'),html.indexOf('</summary>'));
  assert.match(summary,/Crushing Impact/);
  assert.match(summary,/1 CP/);
  assert.match(summary,/unit-stratagem-icons[^>]*><span class="stratagem-key-icon">돌격/);
  assert.equal((html.match(/class="stratagem-key-icon"/g)||[]).length,1);
});
