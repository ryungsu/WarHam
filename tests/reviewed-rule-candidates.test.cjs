const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const rules = source.slice(source.indexOf('function correctRuleStatTranslation('), source.indexOf('function keywordInfo('));
const local = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/40kdc-local.generated.js'), 'utf8'), local);
const abilities = local.window.WARHAMMER_40KDC_LOCAL.abilitiesByUnitId;
const librarian = abilities.librarian;
const brutalis = abilities['brutalis-dreadnought'];
const context = vm.createContext({
  textKey: value => String(value).trim().toLowerCase(),
  approvedRuleTranslation: () => '',
  v2RuleTranslations: new Map(),
  v2DraftRuleTranslations: new Map(),
  ruleFeedKey: () => '',
  abilityTextTranslations: new Map(),
  translateTerms: value => value,
  metadataText: value => value,
});
vm.runInContext(rules, context);
vm.runInContext(source.slice(source.indexOf('function residualEnglishPhrases('), source.indexOf('function renderTranslationReview(')), context);

test('the five visible rule candidates use reviewed 11th edition source text', () => {
  const cases = [
    [librarian, 'Librarian (psyker level 1)', /사이킥 능력 항목/],
    [librarian, 'Psychic Hood (Psychic)', /고통 경감 4\+ \(Feel No Pain 4\+\)/],
    [librarian, 'Veil of Time (psychic level 1)', /전진 굴림 결과를 6으로/],
    [librarian, 'Force Dome (psychic level 1)', /무적 방어 4\+ \(InSv 4\+\)/],
    [brutalis, 'Brutalis Charge (Once per phase, per unit)', /CP 비용이 1 감소/],
  ];
  for (const [list, name, expected] of cases) {
    const ability = list.find(item => item.name === name);
    assert.ok(ability, name);
    const translation = context.translateRulesText(ability.name, ability.description, { id: ability.id });
    assert.match(translation, expected, name);
    assert.doesNotMatch(translation, /\b(?:this unit|if you do|this phase|psychic abilities listed)\b/i, name);
    assert.equal(context.residualEnglishPhrases(translation).length, 0, `${name} remains in review`);
  }
  const changed = context.translateRulesText('Force Dome (psychic level 1)', 'This ability now gives a 5+ save.');
  assert.equal(changed, 'This ability now gives a 5+ save.');
});

test('four current roster rule candidates receive complete Korean translations', () => {
  const cases = [
    ['assault-intercessor-squad', 'Targeted Intercession', /근접 공격은 위력\(S\)이 1 높아지고 AP가 1 개선/],
    ['intercessor-squad', 'Tactical Mainstay', /교전 중이거나 전투 충격 상태여도 액션을 시작/],
    ['aggressor-squad', 'Close-quarters Firestorm', /9인치 이내에 있는 적 유닛.*위력\(S\)이 1 높아/],
    ['eradicator-squad-with-heavy-bolters', 'Overlapping Destruction', /헤비 볼터 무기는 폭발 1\(Blast 1\)/]
  ];
  for (const [unitId, name, expected] of cases) {
    const ability = abilities[unitId]?.find(item => item.name === name);
    assert.ok(ability, `${unitId}: ${name}`);
    const result = context.translateRulesText(name, ability.description, { id: ability.id });
    assert.match(result, expected, name);
    assert.equal(context.residualEnglishPhrases(result).length, 0, `${name} remains in review`);
  }
});

test('every current Damaged ability uses the reviewed Korean rule text', () => {
  const rows = Object.values(abilities).flat().filter(item => item.name === 'Damaged');
  assert(rows.length > 20);
  for (const ability of rows) {
    const translated = context.translateRulesText(ability.name, ability.description, { id: ability.id });
    assert.match(translated, /손상 X\(Damaged X\)/);
    assert.match(translated, /남은 운드가 X 이하/);
    assert.match(translated, /공격 명중 굴림에 -1/);
  }
  assert.equal(context.translateRulesText('Damaged', 'Damaged now has a different effect.'), 'Damaged now has a different effect.');
});

test('every current Deadly Demise ability includes the full Korean resolution sequence', () => {
  const rows = Object.values(abilities).flat().filter(item => item.name === 'Deadly Demise');
  assert(rows.length > 30);
  for (const ability of rows) {
    const translated = context.translateRulesText(ability.name, ability.description, { id: ability.id });
    assert.match(translated, /치명적 최후 X\(Deadly Demise X\)/);
    assert.match(translated, /비상 하차 이동이 끝난 후 D6 하나/);
    assert.match(translated, /6이 나오면/);
    assert.match(translated, /6인치 이내에 있는 각 유닛은 X만큼의 모탈 운드/);
    assert.match(translated, /각 유닛마다 따로 굴립니다/);
  }
  assert.equal(context.translateRulesText('Deadly Demise', 'The rule has changed.'), 'The rule has changed.');
});
