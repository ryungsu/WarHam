const test=require('node:test');
const assert=require('node:assert/strict');
const calc=require('../weapon-expectation.js');

test('11th-edition strength and toughness thresholds',()=>{
  assert.deepEqual([2,3,4,5,6].map(t=>calc.woundTarget(4,t)),[2,3,4,5,5]);
  assert.equal(calc.woundTarget(4,8),6);
});

test('base expected wounds and post-save damage use attacks, skill, AP and models',()=>{
  const profile={A:'2',BS:'3+',S:'4',AP:'-1',D:'2'};
  const before=calc.calculate(profile,4);
  assert(Math.abs(before.wounds-2/3)<1e-10);
  assert(Math.abs(before.damage-4/3)<1e-10);
  const after=calc.calculate(profile,4,'3+',null,1);
  assert(Math.abs(after.damage-2/3)<1e-10);
  assert(Math.abs(calc.calculate(profile,4,'3+','4+',2).damage-4/3)<1e-10);
});

test('dice averages are supported and unsupported characteristics are withheld',()=>{
  assert.equal(calc.mean('D3+3'),5);
  assert.equal(calc.mean('2D6'),7);
  assert.equal(calc.calculate({A:'D6',WS:'2+',S:'8',AP:'-2',D:'D3+3'},8,'2+').target,4);
  assert.equal(calc.calculate({A:'*',BS:'3+',S:'4',AP:'0',D:'1'},4),null);
});

test('lethal hits and twin-linked combine without rerolling automatic wounds',()=>{
  const base={A:'6',BS:'3+',S:'4',AP:'0',D:'1'};
  const plain=calc.calculate(base,8);
  const lethal=calc.calculate({...base,Keywords:'Lethal Hits'},8);
  const twin=calc.calculate({...base,Keywords:'Twin-linked'},8);
  const both=calc.calculate({...base,Keywords:'Lethal Hits, Twin-linked'},8);
  assert(Math.abs(plain.wounds-2/3)<1e-10);
  assert(Math.abs(lethal.wounds-1.5)<1e-10);
  assert(Math.abs(twin.wounds-11/9)<1e-10);
  assert(Math.abs(both.wounds-23/12)<1e-10);
  assert.deepEqual(both.applied,{lethal:true,twinLinked:true});
});

test('target-limited lethal hits are not applied without a matching target keyword',()=>{
  const base={A:'6',BS:'3+',S:'4',AP:'0',D:'1'};
  const conditional=calc.calculate({...base,Keywords:'Lethal Hits: Vehicle, Twin-linked'},8);
  assert.equal(conditional.applied.lethal,false);
  assert.equal(conditional.applied.twinLinked,true);
});
