import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { buildOverlay, pointsFor } from '../scripts/build-official-points-overlay.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'data/40kdc-local.generated.js'), 'utf8');
const overlay = fs.readFileSync(path.join(root, 'data/official-points-2026-12-09.js'), 'utf8');
const cards = [{
  faction: 'deathwatch', name: 'DEATHWATCH TERMINATOR SQUAD',
  sections: [
    { label: 'YOUR 1ST TO 2ND UNITS COST', rows: [{ label: '5 models', cost: 190 }, { label: '10 models', cost: 400 }] },
    { label: 'YOUR 3RD + UNIT COSTS', rows: [{ label: '5 models', cost: 230 }, { label: '10 models', cost: 440 }] },
  ],
}];

test('공식 포인트 표의 채용 순서와 모델 수를 보존한다', () => {
  const card = cards.find(item => item.faction === 'deathwatch' && item.name === 'DEATHWATCH TERMINATOR SQUAD');
  assert.deepEqual(pointsFor(card).map(row => [row.models, row.cost, row.unit_count_min, row.unit_count_max]), [
    [5, 190, 1, 2], [10, 400, 1, 2], [5, 230, 3, null], [10, 440, 3, null],
  ]);
});

test('기존 ID에 공식 포인트와 정오표가 적용된다', () => {
  const sandbox = {};
  sandbox.window = sandbox;
  vm.runInNewContext(source, sandbox);
  const before = structuredClone(sandbox.WARHAMMER_40KDC_LOCAL);
  const units = before.catalogue['adeptus-astartes']['units.json'];
  const report = buildOverlay({ cards, units: units.filter(item => item.id === 'deathwatch-terminator-squad') });
  assert.equal(report.invalid.length, 0);
  assert.equal(report.changed.length, 1);
  vm.runInNewContext(overlay, sandbox);
  const snapshot = sandbox.WARHAMMER_40KDC_LOCAL;
  const catalogue = snapshot.catalogue['adeptus-astartes'];
  const unit = id => catalogue['units.json'].find(item => item.id === id);
  const weapon = id => catalogue['weapons.json'].find(item => item.id === id);
  assert.equal(unit('marneus-calgar').points[0].cost, 200);
  assert.equal(unit('outrider-squad').points[0].cost, 90);
  assert.equal(unit('deathwatch-terminator-squad').points[1].cost, 400);
  assert.equal(unit('deathwatch-terminator-squad').officialWargearCosts['Storm Shield'], 10);
  assert.equal(weapon('twin-bolt-rifle-outrider-squad').profiles[0].stats.BS, 3);
  assert.equal(weapon('multi-melta-land-raider-crusader').profiles[0].stats.D, 'D3+2');
  assert.deepEqual(Array.from(weapon('plasma-cannon').profiles, profile => [profile.name, profile.stats.S]), [['Standard', 7], ['Supercharge', 8]]);
  assert.ok(weapon('twin-bolt-rifle').profiles[0].keywords.some(item => item.keyword_id === 'assault'));
  assert.ok(!weapon('auto-boltstorm-gauntlets-aggressor-squad').profiles[0].keywords.some(item => item.keyword_id === 'close-quarters'));
  assert.ok(weapon('twin-heavy-bolter').profiles[0].keywords.some(item => item.keyword_id === 'rapid-fire' && item.parameters?.value === 2));
  assert.ok(weapon('plasma-pistol-death-company-captain-with-jump-pack').profiles[1].keywords.some(item => item.keyword_id === 'close-quarters'));
  assert.ok(weapon('plasma-pistol-chief-librarian-mephiston').profiles[1].keywords.some(item => item.keyword_id === 'hazardous'));
  assert.ok(weapon('combi-weapon-deathwatch-veterans').profiles[0].keywords.some(item => item.keyword_id === 'melta' && item.parameters?.value === 2));
  assert.ok(!weapon('combi-weapon-deathwatch-veterans').profiles[2].keywords.some(item => item.keyword_id === 'melta'));
  assert.equal(weapon('onslaught-gatling-cannon-suboden-khan').profiles[0].stats.AP, -1);
  assert.equal(weapon('master-crafted-bolt-carbine-lieutenant-in-phobos-armour').profiles[0].stats.S, 5);
  assert.equal(snapshot.officialErrataUpdate, '2026-12-15');
  assert.equal(snapshot.officialPointsUpdate, '2026-12-09');
  assert.equal(JSON.stringify(unit('scout-squad').points), JSON.stringify(before.catalogue['adeptus-astartes']['units.json'].find(item => item.id === 'scout-squad').points));
});
