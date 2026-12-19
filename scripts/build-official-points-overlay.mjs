import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'data-source-audit/updates/official-2026-12-12');
const snapshotFile = path.join(root, 'data/40kdc-local.generated.js');
const outputFile = path.join(root, 'data/official-points-2026-12-09.js');
const reportFile = path.join(sourceDir, 'point-overlay-report.json');
const normal = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const factionFor = unit => {
  const keywords = unit.faction_keywords || [];
  for (const [keyword, slug] of [['Black Templars', 'black-templars'], ['Blood Angels', 'blood-angels'], ['Dark Angels', 'dark-angels'], ['Space Wolves', 'space-wolves'], ['Deathwatch', 'deathwatch']]) {
    if (keywords.includes(keyword)) return slug;
  }
  return 'space-marines';
};

function tierFor(label) {
  if (label === 'YOUR UNIT COSTS') return {};
  const range = label.match(/^YOUR (\d+)(?:ST|ND|RD|TH) TO (\d+)(?:ST|ND|RD|TH) UNITS COST$/);
  if (range) return { unit_count_min: Number(range[1]), unit_count_max: Number(range[2]) };
  const first = label.match(/^YOUR (\d+)(?:ST|ND|RD|TH) UNIT COSTS$/);
  if (first) return { unit_count_min: Number(first[1]), unit_count_max: Number(first[1]) };
  const later = label.match(/^YOUR (\d+)(?:ST|ND|RD|TH) \+ UNIT COSTS$/);
  if (later) return { unit_count_min: Number(later[1]), unit_count_max: null };
  throw new Error(`알 수 없는 포인트 단계: ${label}`);
}

export function pointsFor(card, unit = {}) {
  return card.sections.flatMap(section => section.rows.flatMap(row => {
    const models = row.label.match(/^(\d+) models?$/);
    if (models) return [{ models: Number(models[1]), cost: row.cost, ...tierFor(section.label) }];
    if (unit.id === 'crusader-squad') {
      const composition = row.label.match(/^1 Sword Brother, (\d+) Neophytes, (\d+) Initiates$/);
      return composition ? [{ models: 1 + Number(composition[1]) + Number(composition[2]), cost: row.cost, ...tierFor(section.label) }] : [];
    }
    if (unit.id === 'wolf-guard-headtakers') {
      const leaders = row.label.match(/^(3|6) Wolf Guard Headtakers(?:, (3|6) Hunting Wolves)?$/);
      if (!leaders) return [];
      const count = Number(leaders[1]), wolves = Number(leaders[2] || 0);
      if (count === 3 && wolves === 3) return []; // 6-model alternative needs a composition-specific cost in the editor.
      return [{ models: count + wolves, cost: row.cost, ...tierFor(section.label) }];
    }
    return [];
  }));
}

export function buildOverlay({ cards, units }) {
  const byFaction = new Map();
  for (const card of cards) byFaction.set(`${card.faction}:${normal(card.name)}`, card);
  const patch = {}, changed = [], unmatched = [], invalid = [];
  for (const unit of units) {
    const faction = factionFor(unit);
    const card = byFaction.get(`${faction}:${normal(unit.name)}`) || byFaction.get(`space-marines:${normal(unit.name)}`);
    if (!card) { unmatched.push({ id: unit.id, name: unit.name, faction }); continue; }
    const points = pointsFor(card, unit);
    const models = new Set(points.map(row => row.models));
    if (!points.length || (unit.points || []).some(row => !models.has(row.models))) {
      invalid.push({ id: unit.id, name: unit.name, points });
      continue;
    }
    if (JSON.stringify(points) !== JSON.stringify(unit.points || [])) {
      patch[unit.id] = points;
      changed.push({ id: unit.id, name: unit.name, faction: card.faction, before: unit.points, after: points });
    }
  }
  return { patch, changed, unmatched, invalid };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cards = JSON.parse(fs.readFileSync(path.join(sourceDir, 'official-points.json'), 'utf8')).cards;
  const source = fs.readFileSync(snapshotFile, 'utf8');
  const payload = JSON.parse(source.match(/window\.WARHAMMER_40KDC_LOCAL = (.*);\s*$/s)?.[1] || 'null');
  if (!payload?.catalogue?.['adeptus-astartes']?.['units.json']) throw new Error('로컬 유닛 데이터 없음');
  const result = buildOverlay({ cards, units: payload.catalogue['adeptus-astartes']['units.json'] });
  if (result.invalid.length) throw new Error(`공식 포인트 모델 수 연결 실패 ${result.invalid.length}건`);
  const errata = {
    'auto-boltstorm-gauntlets-aggressor-squad': { removeKeyword: 'close-quarters' },
    'twin-bolt-rifle': { addKeyword: 'assault' },
    'multi-melta-land-raider-crusader': { damage: 'D3+2' },
    'twin-bolt-rifle-outrider-squad': { ballisticSkill: 3 },
    'plasma-cannon': { strengthByProfile: { Standard: 7, Supercharge: 8 } },
    'twin-heavy-bolter': { addKeyword: 'rapid-fire', keywordValue: 2 },
    'plasma-pistol-death-company-captain-with-jump-pack': { addKeywordByProfile: { Supercharge: 'close-quarters' } },
    'plasma-pistol-chief-librarian-mephiston': { addKeywordByProfile: { Supercharge: 'hazardous' } },
    'combi-weapon-deathwatch-veterans': { addKeywordByProfile: { Damnatus: 'melta' }, removeKeywordByProfile: { Purgatus: 'melta' }, keywordValue: 2 },
    'onslaught-gatling-cannon-suboden-khan': { armourPenetration: -1, excludedDevastatingWoundsTargets: ['Monster', 'Vehicle'] },
    'master-crafted-bolt-carbine-lieutenant-in-phobos-armour': { strength: 5, armourPenetration: -1, addKeyword: 'assault', addKeywordExtra: 'rapid-fire', keywordValue: 1 },
  };
  const wargearCosts = {
    'deathwatch-terminator-squad': { 'Storm Shield': 10, 'Cyclone Missile Launcher': 10, 'Chainfist': 5, 'Plasma cannon': 10 },
  };
  const js = `/* Official points: 9 December 2026; Wahapedia weapon profiles: 15 December 2026. */\n` +
    `(function (global) { const snapshot = global.WARHAMMER_40KDC_LOCAL; if (!snapshot) return; const changes = ${JSON.stringify(result.patch)};` +
    ` for (const unit of snapshot.catalogue?.['adeptus-astartes']?.['units.json'] || []) if (changes[unit.id]) unit.points = changes[unit.id];` +
    ` const wargearCosts = ${JSON.stringify(wargearCosts)}; for (const unit of snapshot.catalogue?.['adeptus-astartes']?.['units.json'] || []) if (wargearCosts[unit.id]) unit.officialWargearCosts = wargearCosts[unit.id];` +
    ` const weapons = snapshot.catalogue?.['adeptus-astartes']?.['weapons.json'] || []; const errata = ${JSON.stringify(errata)};` +
    ` for (const weapon of weapons) { const change = errata[weapon.id]; if (!change) continue; for (const profile of weapon.profiles || []) {` +
    ` if (change.ballisticSkill !== undefined) profile.stats.BS = change.ballisticSkill; if (change.damage !== undefined) profile.stats.D = change.damage; if (change.strength !== undefined) profile.stats.S = change.strength; if (change.armourPenetration !== undefined) profile.stats.AP = change.armourPenetration; if (change.strengthByProfile?.[profile.name] !== undefined) profile.stats.S = change.strengthByProfile[profile.name];` +
    ` if (change.removeKeyword) profile.keywords = (profile.keywords || []).filter(item => item.keyword_id !== change.removeKeyword);` +
    ` const removeForProfile=change.removeKeywordByProfile?.[profile.name]; if (removeForProfile) profile.keywords=(profile.keywords||[]).filter(item=>item.keyword_id!==removeForProfile); const additions=[change.addKeyword,change.addKeywordExtra,change.addKeywordByProfile?.[profile.name]].filter(Boolean); for(const keyword of additions) if (!(profile.keywords||[]).some(item=>item.keyword_id===keyword)) (profile.keywords ||= []).push({keyword_id:keyword,...(['melta','rapid-fire'].includes(keyword)?{parameters:{value:change.keywordValue}}:{})}); if(change.excludedDevastatingWoundsTargets) for(const item of profile.keywords||[]) if(item.keyword_id==='devastating-wounds') item.parameters={excluded_target_keywords:change.excludedDevastatingWoundsTargets};` +
    ` } }` +
    ` for (const unit of snapshot.catalogue?.['adeptus-astartes']?.['units.json'] || []) if (['chief-librarian-tigurius','kaius-konorius'].includes(unit.id) && !unit.keywords?.includes('Imperium')) (unit.keywords ||= []).push('Imperium');` +
    ` snapshot.officialPointsUpdate = '2026-12-09'; snapshot.officialErrataUpdate = '2026-12-15'; })(typeof window !== 'undefined' ? window : globalThis);\n`;
  fs.writeFileSync(outputFile, js);
  fs.writeFileSync(reportFile, JSON.stringify({ source: 'https://40k-rules.warhammer-community.com/en', updateLog: 'https://40k-rules.warhammer-community.com/en/update-log', date: '2026-12-09', changed: result.changed, unmatched: result.unmatched, invalid: result.invalid, errata, wargearCosts }, null, 2) + '\n');
  console.log(JSON.stringify({ outputFile, changed: result.changed.length, unmatched: result.unmatched.length, invalid: result.invalid.length, errata: Object.keys(errata).length }));
}
