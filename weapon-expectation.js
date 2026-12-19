(function(root){
  'use strict';
  function mean(value){
    const text=String(value??'').trim().replace(/\s+/g,'').toUpperCase();
    if(/^\d+$/.test(text))return Number(text);
    const dice=text.match(/^(\d*)D(\d+)([+-]\d+)?$/);
    if(!dice)return null;
    return Number(dice[1]||1)*(Number(dice[2])+1)/2+Number(dice[3]||0);
  }
  function skill(value){const match=String(value??'').trim().match(/^([2-6])\+$/);return match?Number(match[1]):null;}
  function woundTarget(strength,toughness){
    if(strength>=2*toughness)return 2;
    if(strength>toughness)return 3;
    if(strength===toughness)return 4;
    if(2*strength<=toughness)return 6;
    return 5;
  }
  function success(required){return required==null?null:Math.max(0,Math.min(5,7-required))/6;}
  function abilities(value){
    const keywords=String(value??'').split(/[,;]+/).map(part=>part.trim().replace(/^\[|\]$/g,'').trim().toLowerCase());
    return {lethal:keywords.includes('lethal hits'),twinLinked:keywords.includes('twin-linked')};
  }
  function calculate(profile,toughness,save=null,invulnerable=null,models=1){
    const attacks=mean(profile.A),damage=mean(profile.D),hit=skill(profile.BS??profile.WS),strength=Number(profile.S),ap=Number(profile.AP);
    if(!Number.isInteger(toughness)||toughness<1||attacks==null||damage==null||hit==null||!Number.isFinite(strength)||strength<1||!Number.isFinite(ap))return null;
    const target=woundTarget(strength,toughness),shots=attacks*Math.max(1,Number(models)||1),rules=abilities(profile.Keywords),hitChance=success(hit),baseWoundChance=success(target),woundChance=rules.twinLinked?1-(1-baseWoundChance)**2:baseWoundChance;
    const wounds=shots*(rules.lethal?1/6+(hitChance-1/6)*woundChance:hitChance*woundChance);
    const armour=skill(save),invuln=skill(invulnerable);
    const saveChance=armour==null&&invuln==null?null:Math.max(armour==null?0:success(armour-ap),invuln==null?0:success(invuln));
    return {target,shots,wounds,damage:wounds*(1-(saveChance??0))*damage,applied:rules};
  }
  const api={mean,skill,woundTarget,abilities,calculate};
  root.WarhammerWeaponExpectation=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
