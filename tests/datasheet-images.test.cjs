const test=require('node:test');
const assert=require('node:assert/strict');
const photos=require('../datasheet-images.js');
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');

test('roster unit photos resolve by BSData ID even if the display name changes',()=>{
  const ids=['1117-cda-7f74-196b','8da0-4570-c3c-819f','a10b-fbfe-b1fa-6f0c','596f-dbdc-41e7-088a','ce15-e87e-7cff-b129','b793-b77e-9e49-d397','5dc7-aa6c-7053-cede','1c00-9398-b9e7-446a','b007-fc7b-8e4a-b017'];
  for(const id of ids)assert.ok(photos.unitPhoto({id,name:'번역된 이름'}),id);
  assert.equal(photos.unitPhoto({id:'unregistered',name:'Scout Squad'}),null);
});

test('40kdc fallback uses the BSData cross reference',()=>{
  const unit={id:'40kdc-wardens-of-ultramar',externalRefs:[{namespace:'bsdata',id:'b793-b77e-9e49-d397'}]};
  assert.ok(photos.unitPhoto(unit)?.src.includes('wardensofultramar'));
  assert.ok(photos.modelPhoto(unit,{id:'40kdc:wardens-of-ultramar:Ancient Gadriel'})?.src.includes('gadriel'));
});

test('Leviathan character photos map only to their own datasheet IDs',()=>{
  const apothecary=photos.unitPhoto({id:'c6e9-c0c8-5f13-5771',name:'번역된 이름'});
  const librarian=photos.unitPhoto({id:'2468-24f5-ad9b-8388',name:'번역된 이름'});
  assert.match(apothecary.src,/vhgz0xhamyjqkuh6\.jpg$/);
  assert.match(librarian.src,/dscym9cnmsuv7yev\.jpg$/);
  assert.notEqual(apothecary.src,librarian.src);
  assert.equal(photos.unitPhoto({id:'unknown',name:'Apothecary Biologis'}),null);
});

test('Bladeguard and Heavy Intercessor photos match their squad IDs',()=>{
  const bladeguard=photos.unitPhoto({id:'7044-bf1-f949-c32d'});
  const heavyIntercessors=photos.unitPhoto({id:'7324-e591-939b-b675'});
  assert.match(bladeguard.src,/kfcwyavdgzcdnen9\.jpg/);
  assert.match(heavyIntercessors.src,/ci1p3nfpg6ymcphd\.jpg$/);
  assert.notEqual(bladeguard.src,heavyIntercessors.src);
});

test('roster support and Eradicator variants keep distinct photos',()=>{
  const techmarine=photos.unitPhoto({id:'e671-cd3a-2b03-3954'});
  const melta=photos.unitPhoto({id:'c570-c6ba-c9dc-5a44'});
  const heavyBolter=photos.unitPhoto({id:'3bc7-8328-a080-3958'});
  assert.match(techmarine.src,/xjazcuajxjpawlp9\.jpg/);
  assert.match(melta.src,/skmuhktjnbbltuwm\.jpg$/);
  assert.match(heavyBolter.src,/carouselc1-tbkdwx5uca\.png/);
  assert.notEqual(melta.src,heavyBolter.src);
});

test('Calgar armour versions do not share a photo',()=>{
  const gravis=photos.unitPhoto({id:'5380-5757-2c46-31cc'});
  const antilochus=photos.unitPhoto({id:'a136-76f7-34d1-8035'});
  assert.match(gravis.src,/MarneusCalgar01\.webp/);
  assert.match(antilochus.src,/calgarwhite-dpynpeqhin\.jpg/);
  assert.notEqual(gravis.src,antilochus.src);
});

test('Aggressor cutout is used while its original photo remains available',()=>{
  const id='129d-2da5-66f3-f4ec';
  const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/datasheet-image-manifest.json'),'utf8'));
  const entry=manifest.units.find(unit=>unit.id===id);
  assert.ok(fs.existsSync(path.join(__dirname,'..',entry.photo.localPath)));
  assert.ok(fs.existsSync(path.join(__dirname,'..',entry.photo.cutoutPath)));
  const context={};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../datasheet-images.generated.js'),'utf8'),context);
  assert.equal(context.DatasheetImageFiles.units[id].src,entry.photo.cutoutPath);
});

test('the currently loaded Ultramarines roster has a photo for every known datasheet',()=>{
  const ids=[
    'e671-cd3a-2b03-3954','a10b-fbfe-b1fa-6f0c','78eb-9334-f5c0-6095',
    '7324-e591-939b-b675','8da0-4570-c3c-819f','129d-2da5-66f3-f4ec',
    'c6e9-c0c8-5f13-5771','5dc7-aa6c-7053-cede','7044-bf1-f949-c32d',
    '5380-5757-2c46-31cc','1c00-9398-b9e7-446a','3bc7-8328-a080-3958',
    'c570-c6ba-c9dc-5a44','3e14-2a-d358-6ada','1d94-b3c8-9205-827e',
    '1117-cda-7f74-196b'
  ];
  const context={};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../datasheet-images.generated.js'),'utf8'),context);
  for(const id of ids){
    assert.ok(photos.unitPhoto({id}),id);
    const local=context.DatasheetImageFiles.units[id]?.src;
    assert.ok(local,`${id}: local photo missing from generated map`);
    assert.ok(fs.existsSync(path.join(__dirname,'..',local)),`${id}: local photo file missing`);
  }
});

test('all six Warden model profiles have distinct matching photos',()=>{
  const unit={id:'b793-b77e-9e49-d397'};
  const profileIds=['573d-8756-1e35-cf4a','5173-1bed-74c4-ffb2','a30b-90b6-2243-ce94','e646-c5f2-321e-00f4','1f8a-7e49-a77e-e62a','1158-893e-94e3-8af1'];
  const srcs=profileIds.map(id=>photos.modelPhoto(unit,{id})?.src);
  assert.equal(srcs.filter(Boolean).length,6);
  assert.equal(new Set(srcs).size,6);
  assert.equal(photos.modelPhoto(unit,{id:'unknown',name:'Ancient Gadriel'}),null);
});
test('weapon assignment names open the matching Warden model photo',()=>{
  const source=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
  const context=vm.createContext({DatasheetImages:photos,normalizeMatchName:name=>String(name).toLowerCase().trim(),escapeHtml:value=>String(value)});
  vm.runInContext(source.slice(source.indexOf('function renderWeaponModelNames('),source.indexOf('function renderProfiles(')),context);
  const unit={id:'b793-b77e-9e49-d397',profiles:[{id:'573d-8756-1e35-cf4a',name:'Ancient Gadriel',typeName:'Model'}]};
  const markup=context.renderWeaponModelNames([{name:'Ancient Gadriel',count:1}],unit);
  assert.match(markup,/data-unit-photo=.*gadriel/);
  assert.match(markup,/Ancient Gadriel · 1개체/);
});
