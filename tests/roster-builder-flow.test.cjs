const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('detachment selection exposes unit editing without an extra step', () => {
  assert.match(app, /rosterBuilderSelectedDetachment=Number\(pick\.dataset\.builderDetachment\);renderBuilderDetachments\(\);\$\("builder-unit-step"\)\.hidden=false;renderBuilderUnitCatalog\(\)/);
  assert.doesNotMatch(html, /id="builder-(next|previous|review|progress)/);
  assert.doesNotMatch(app, /showBuilderStage|let builderStage=/);
});

test('one apply click generates and saves one draft, then navigates once', () => {
  const registrations = app.match(/\$\("builder-apply"\)\.addEventListener\("click"/g) || [];
  assert.equal(registrations.length, 1);
  const handlerSource = app.slice(app.lastIndexOf('$("builder-apply").addEventListener("click"'));
  const counts = { render: 0, remember: 0, resize: 0, navigation: 0, scroll: 0 };
  const elements = {
    'builder-apply': { disabled: false, addEventListener(_event, callback) { this.callback = callback; } },
    'builder-limit': { value: '1000' },
    'builder-detachment-manual': { value: '' },
    roster: { value: '' },
    'roster-builder': { open: true },
    'roster-import-panel': { open: false },
    'roster-preset-status': { textContent: '' },
    summary: { scrollIntoView() { counts.scroll++; } },
  };
  vm.runInNewContext(handlerSource, {
    $: id => elements[id],
    rosterBuilderUnits: [{ models: 1, unit: { name: 'Test Squad' }, points: 100, weapons: ['Test Rifle'], enhancement: null }],
    rosterBuilderFaction: 'Space Marines',
    rosterBuilderDetachments: [{ detachment: 'Test Detachment' }],
    rosterBuilderSelectedDetachment: 0,
    rosterBuilderTotal: () => 100,
    builderDetachmentCost: () => 2,
    builderEnhancementCost: () => 0,
    resizeRoster: () => counts.resize++,
    rememberRecentRoster: () => counts.remember++,
    render: () => counts.render++,
    document: { querySelector: () => ({ click: () => counts.navigation++ }) },
  });
  elements['builder-apply'].callback();
  assert.deepEqual(counts, { render: 1, remember: 1, resize: 1, navigation: 1, scroll: 1 });
  assert.match(elements.roster.value, /Test Squad/);
  assert.match(elements.roster.value, /Test Rifle/);
  assert.equal(elements['roster-builder'].open, false);
});
