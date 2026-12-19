const example = `+++++++++++++++++++++++++++++++++++++++++++++++
- FACTION KEYWORD: Imperium - Adeptus Astartes - Ultramarines
- TOTAL ARMY POINTS: 910pts
- WARLORD: Char1: Captain Titus
- NUMBER OF UNITS: 9
Char1: 1x Captain Titus (100 포인트): 사령관, 명장제조 체인소드, Bolt pistol, Master-crafted Bolter
Char2: 1x Lieutenant (45 포인트): Close combat weapon, Bolt pistol, Master-crafted bolter
Supporting Intercessor Squad
10x Assault Intercessor Squad (150 포인트)
• 1x 강습 인터세서 서전트: Heavy Bolt Pistol, Astartes Chainsword
• 9x Assault Intercessors: 9 with Astartes Chainsword, Heavy Bolt Pistol
5x Intercessor Squad (80 포인트)
• 1x 인터세서 서전트: Bolt pistol, 볼트 소총, Close combat weapon
• 4x 인터세서: 4 with 볼트 소총, Bolt pistol, Close combat weapon
Attached to Lieutenant
1x Ballistus Dreadnought (150 포인트): Armoured Feet, Ballistus Lascannon, Ballistus Missile Launcher, Twin Storm Bolter
1x Brutalis Dreadnought (150 포인트): Twin Icarus ironhail heavy stubber, Brutalis Bolt Rifles, Brutalis Fists, Twin heavy bolter
5x Infernus Squad (85 포인트)
• 4x Infernus Marines: 4 with 파이어블라스터, Bolt pistol, Close combat weapon
• 1x Infernus Sergeant: 파이어블라스터, Bolt pistol, Close combat weapon
5x Infernus Squad (85 포인트)
• 4x Infernus Marines: 4 with 파이어블라스터, Bolt pistol, Close combat weapon
• 1x Infernus Sergeant: 파이어블라스터, Bolt pistol, Close combat weapon
5x Scout Squad (65 포인트)
• 1x Scout Sergeant: Bolt pistol, Close combat weapon, 볼트건
• 4x Scouts: 4 with 볼트건, Bolt pistol, Close combat weapon`;

const translations = new Map([
  ["Imperium", "인류제국"], ["Adeptus Astartes", "아뎁투스 아스타르테스"], ["Ultramarines", "울트라마린"],
  ["Captain Titus", "캡틴 티투스"], ["Lieutenant Titus", "루테넌트 티투스"], ["Lieutenant", "루테넌트"], ["Assault Intercessor Squad", "강습 인터세서 분대"],
  ["Intercessor Squad", "인터세서 분대"], ["Ballistus Dreadnought", "발리스투스 드레드노트"],
  ["Land Speeder Vengeance", "랜드 스피더 벤전스"], ["Assault Force Land Speeder", "어설트 포스 랜드 스피더"], ["Land Speeder", "랜드 스피더"],
  ["Brutalis Dreadnought", "브루탈리스 드레드노트"], ["Infernus Squad", "인페르누스 분대"], ["Scout Squad", "스카웃 분대"],
  ["Bolt pistol", "볼트 피스톨"], ["Heavy Bolt Pistol", "헤비 볼트 피스톨"], ["Astartes Chainsword", "아스타르테스 체인소드"],
  ["Close combat weapon", "근접 무기"], ["Master-crafted Bolter", "명장제 볼터"], ["Master-crafted bolter", "명장제 볼터"],
  ["Armoured Feet", "장갑 발"], ["Ballistus Lascannon", "발리스투스 라스캐논"], ["Ballistus Missile Launcher", "발리스투스 미사일 발사기"],
  ["Twin Storm Bolter", "트윈 스톰 볼터"], ["Brutalis Bolt Rifles", "브루탈리스 볼트 라이플"], ["Brutalis Fists", "브루탈리스 피스트"],
  ["Twin heavy bolter", "트윈 헤비 볼터"], ["Twin Icarus ironhail heavy stubber", "트윈 이카루스 아이언헤일 헤비 스터버"], ["Bolt rifle", "볼트 라이플"], ["Boltgun", "볼트건"],
  ["Titus","티투스"],["Infantry","인팬트리"],["Character","캐릭터"],["Epic Hero","에픽 히어로"],["Imperium","인류제국"],["Tacticus","택티쿠스"],["Grenades","그레네이드"],["Captain","캡틴"],["Faction","진영"],["Leader","지휘관"],["Feel No Pain","고통 경감"]
]);
const statTranslations = new Map([["M","이동"],["T","내구(T)"],["Sv","방어"],["W","운드"],["LD","리더십"],["OC","목표 장악"],["InSv","무적 방어"],["Range","사거리"],["A","공격 횟수"],["BS","탄도 기술"],["WS","무기 기술"],["S","위력(S)"],["AP","관통력"],["D","피해"],["Keywords","특수 규칙"],["Description","설명"],["Abilities","능력"]]);
const profileTypeTranslations = new Map([["Unit","유닛 능력치"],["Model","모델 능력치"],["Ranged Weapons","원거리 무기"],["Melee Weapons","근접 무기"],["Abilities","능력"],["Wargear","장비"]]);
const abilityTranslations = new Map([
  ["Press the Attack","공세"], ["Honour of Ultramar","울트라마르의 명예"], ["Leader","지휘관"], ["Support","지원"], ["Deep Strike","심층 강습"],
  ["Shock Assault","충격 강습"], ["Objective Secured","목표 확보"], ["Hail of Bolts","탄환의 폭풍"],
  ["Ballistus Strike","발리스투스 강타"], ["Brutalis Charge","브루탈리스 돌격"], ["Incendiary Terror","소이탄의 공포"], ["Guerrilla Tactics","게릴라 전술"],
  ["Sustained Hits 1","지속 명중 1"], ["Assault","강습"], ["Heavy","중화기"], ["Pistol","권총"], ["Twin-linked","쌍연결"],
  ["Torrent","분사"], ["Ignores Cover","엄폐 무시"], ["Lethal Hits","치명타 명중"], ["Devastating Wounds","치명적인 상처"],
  ["Precision","정밀 타격"], ["Twin-linked","쌍연결"], ["Blast","폭발"], ["Rapid Fire","속사"], ["Melta","멜타"], ["Lance","랜스"], ["Extra Attacks","추가 공격"]
]);
const keyGlossary = new Map([
  ["battle-shock step",{ko:"배틀쇼크 단계",en:"Battle-shock step",description:"지휘 페이즈에 해당하는 전투 충격 굴림을 처리하는 단계입니다."}],
  ["battle-shock roll",{ko:"배틀쇼크 굴림",en:"Battle-shock roll",description:"전투 충격 규칙에 따라 수행하는 굴림입니다. 결과와 적용 조건은 해당 규칙 본문을 확인하세요."}],
  ["battle-shock test",{ko:"전투 충격 시험",en:"Battle-shock test",description:"전투 충격 규칙에 따라 수행하는 시험입니다. 결과와 적용 조건은 해당 규칙 본문을 확인하세요."}],
  ["explosives",{ko:"폭발물",en:"Explosives",description:"공용 Explosives 스트라타젬의 대상이 될 수 있음을 나타내는 키워드입니다. 사격 페이즈에 사격 가능한 비교전 유닛이 이번 턴에 전진하지 않았다면, Explosives 또는 Grenades 키워드를 가진 모델 하나를 선택해 1 CP로 사용할 수 있습니다. 대상과 효과의 자세한 조건은 스트라타젬 본문을 확인하세요."}],
  ["grenades",{ko:"수류탄",en:"Grenades",description:"공용 Explosives 스트라타젬의 대상이 될 수 있음을 나타내는 키워드입니다. Explosives와 같은 대상 조건으로 사용하며, 자세한 조건과 효과는 스트라타젬 본문을 확인하세요."}],
  ["smoke",{ko:"연막",en:"Smoke",description:"공용 Smokescreen 스트라타젬의 대상이 될 수 있음을 나타내는 키워드입니다. 상대의 사격 페이즈 시작에 Smoke 유닛을 대상으로 1 CP를 사용하면, 그 페이즈 동안 해당 유닛이나 그 유닛의 모델 때문에 완전히 보이지 않는 유닛을 공격할 때 대상이 엄폐 혜택을 받습니다."}],
  ["fights first",{ko:"선제 공격",en:"Fights First",description:"백병전 페이즈에 이 능력이 있는 유닛은 선제 전투 순서에 따라 전투할 유닛으로 선택됩니다."}],
  ["engaged",{ko:"교전 상태",en:"Engaged",description:"아군 모델이 적 모델의 교전 범위 안에 있는 상태를 가리킵니다."}],
  ["mobile",{ko:"기동",en:"Mobile",description:"이 키워드가 있는 모델은 핵심 규칙의 지형 이동 규칙에 따라 밀집 지형을 수평으로 통과할 수 있습니다."}],
  ["feel no pain",{ko:"고통 경감",en:"Feel No Pain",description:"이 능력이 있는 모델이 운드를 잃을 때 D6을 굴립니다. 결과가 괄호의 기준 이상이면 그 운드를 잃지 않습니다."}],
  ["sustained hits",{ko:"지속 명중",en:"Sustained Hits",description:"치명 명중을 기록할 때마다, 이 능력의 숫자만큼 추가 명중을 얻습니다."}],
  ["lethal hits",{ko:"치명타 명중",en:"Lethal Hits",description:"치명 명중을 기록하면 해당 공격은 운드 굴림 없이 자동으로 운드를 입힙니다."}],
  ["devastating wounds",{ko:"치명적인 상처",en:"Devastating Wounds",description:"치명 운드를 기록하면 대상은 이 공격의 피해를 방어 굴림으로 막을 수 없습니다."}],
  ["precision",{ko:"정밀 타격",en:"Precision",description:"공격을 해결하기 시작할 때, 공격 모델 하나 이상에 보이는 캐릭터 모델이 대상 유닛에 있으면 그 캐릭터가 포함된 할당 그룹을 선택할 수 있습니다. 해당 공격이 끝나거나 그 캐릭터 그룹이 파괴될 때까지 그 그룹이 현재 할당 그룹이 됩니다."}],
  ["torrent",{ko:"분사",en:"Torrent",description:"이 무기의 공격은 자동으로 명중합니다."}],
  ["ignores cover",{ko:"엄폐 무시",en:"Ignores Cover",description:"대상은 이 공격에 대해 엄폐 보너스를 받을 수 없습니다."}],
  ["assault",{ko:"강습",en:"Assault",description:"이 무기를 장비한 유닛은 전진한 턴에도 사격할 수 있습니다."}],
  ["heavy",{ko:"중화기",en:"Heavy",description:"유닛이 이번 턴에 제자리에 머물렀다면 이 무기의 명중 굴림에 보너스를 받습니다."}],
  ["pistol",{ko:"권총",en:"Pistol",description:"이 무기를 장비한 유닛은 적과 교전 중이어도 사격할 수 있습니다."}],
  ["twin-linked",{ko:"쌍연결",en:"Twin-linked",description:"이 무기의 운드 굴림을 다시 굴릴 수 있습니다."}],
  ["rapid fire",{ko:"속사",en:"Rapid Fire",description:"대상이 무기 사거리의 절반 안에 있으면 공격 횟수가 증가합니다."}],
  ["blast",{ko:"폭발",en:"Blast",description:"큰 규모의 유닛을 공격할 때 대상 모델 수에 따라 공격 횟수가 늘어납니다."}],
  ["close-quarters",{ko:"근접 사격",en:"Close-Quarters",description:"이 키워드가 있는 무기는 해당 유닛이 교전 중일 때도 사격할 수 있습니다. 적용 조건은 핵심 규칙을 따릅니다."}],
  ["librarius",{ko:"리브라리우스",en:"Librarius",description:"아뎁투스 아스타르테스 PSYKER 유닛은 데이터시트에 표시된 사이커 레벨만큼 매 배틀 라운드에 사이킥 능력을 사용할 수 있습니다. 사용하는 능력들의 사이킥 레벨 합계는 해당 유닛의 사이커 레벨을 넘을 수 없습니다."}],
  ["infiltrators",{ko:"인필트레이터",en:"Infiltrators",description:"배치 시 이 능력이 모든 모델에게 있다면, 상대 배치 구역과 모든 적 유닛에서 수평으로 8인치보다 멀리 떨어진 전장 어디든 배치할 수 있습니다."}],
  ["anti-infantry",{ko:"안티 인팬트리",en:"Anti-Infantry",description:"대상 유닛에 Infantry 키워드가 있으면 괄호의 수치 이상으로 운드 굴림 결과를 개선합니다."}],
  ["anti-monster",{ko:"안티 몬스터",en:"Anti-Monster",description:"대상 유닛에 Monster 키워드가 있으면 괄호의 수치 이상으로 운드 굴림 결과를 개선합니다."}],
  ["anti-vehicle",{ko:"안티 비히클",en:"Anti-Vehicle",description:"대상 유닛에 Vehicle 키워드가 있으면 괄호의 수치 이상으로 운드 굴림 결과를 개선합니다."}],
  ["anti-mounted",{ko:"안티 마운티드",en:"Anti-Mounted",description:"대상 유닛에 Mounted 키워드가 있으면 괄호의 수치 이상으로 운드 굴림 결과를 개선합니다."}],
  ["indirect fire",{ko:"인디렉트 파이어",en:"Indirect Fire",description:"무기의 간접 사격 규칙입니다. 시야와 표적 조건에 관한 세부 규칙을 확인하세요."}],
  ["sustained hits",{ko:"지속 명중",en:"Sustained Hits",description:"치명 명중을 기록할 때마다, 괄호의 숫자만큼 추가 명중을 얻습니다."}]
]);
const phoneticWords = new Map([["bolt","볼트"],["boltgun","볼트건"],["heavy","헤비"],["pistol","피스톨"],["rifle","라이플"],["rifles","라이플"],["bolter","볼터"],["chainsword","체인소드"],["lascannon","라스캐논"],["missile","미사일"],["launcher","런처"],["twin","트윈"],["storm","스톰"],["brutalis","브루탈리스"],["ballistus","발리스투스"],["armoured","아머드"],["feet","피트"],["fist","피스트"],["fists","피스트"],["icarus","이카루스"],["ironhail","아이언헤일"],["stubber","스터버"],["pyreblaster","파이어블래스터"],["master-crafted","마스터크래프티드"],["close","클로즈"],["combat","컴뱃"],["knife","나이프"],["shotgun","샷건"],["sergeant","서전트"],["weapon","웨폰"],["weapons","웨폰"],["flamer","플레이머"],["plasma","플라즈마"],["power","파워"],["sword","소드"],["fury","퓨리"],["autocannon","오토캐논"],["cannon","캐논"],["grenade","그레네이드"],["intercessor","인터세서"],["scout","스카웃"],["infernus","인페르누스"],["astartes","아스타르테스"]]);
const abilityTextTranslations = new Map([
  ["bolter discipline","당신의 사격 페이즈에 다음 중 하나라도 해당하면 이 유닛의 원거리 공격은 명중 굴림에 +1을 받습니다.\n▪ 이 유닛이 목표 마커 범위 안에 있습니다.\n▪ 공격 대상이 목표 마커 범위 안에 있습니다."],
  ["press the attack","이 모델의 유닛에 속한 모델들이 장비한 무기는 [지속 명중 1] 능력을 얻습니다."],
  ["honour of ultramar","이 모델이 근접 공격으로 파괴되었고 이번 페이즈에 아직 싸우지 않았다면, 주사위를 굴립니다. 2+가 나오면 이 모델을 제거하지 않고, 공격 유닛의 공격이 끝난 뒤 싸울 수 있습니다. 이 공격으로 적 모델을 하나 이상 파괴하면 잃은 운드를 D3만큼 회복하고 파괴되지 않습니다. 그렇지 않으면 전장에서 제거합니다."],
  ["shock assault","이 유닛의 모델이 근접 공격으로 적 유닛을 대상으로 할 때마다, 운드 굴림에서 나온 1을 다시 굴릴 수 있습니다. 대상 유닛이 목표 마커 범위 안에 있다면 운드 굴림 전체를 다시 굴릴 수 있습니다."],
  ["objective secured","지휘 페이즈 종료 시 이 유닛이 목표 마커 범위 안에 있고 해당 마커를 지배하고 있다면, 유닛이 마커 범위 안에 모델을 두지 않더라도 상대가 어느 턴의 시작 또는 종료 시점에 그 마커를 지배할 때까지 계속 지배합니다."],
  ["hail of bolts","사격 페이즈에 이 유닛을 사격 대상으로 선택할 때, 시야에 있는 적 유닛을 최대 하나 선택합니다. 해당 유닛을 대상으로 공격하는 동안 이 유닛의 볼트 라이플은 공격 횟수가 2 증가합니다."],
  ["ballistus strike","이 모델이 절반 이하 전력이 아닌 유닛을 대상으로 원거리 공격을 할 때마다 명중 굴림을 다시 굴릴 수 있습니다."],
  ["brutalis charge","이 모델이 돌격 이동을 마칠 때마다 교전 범위 안의 적 유닛 하나를 선택하고 D6을 굴립니다. 2~3이면 치명상 D3, 4~5이면 치명상 3, 6이면 치명상 D3+3을 입힙니다."],
  ["incendiary terror","사격 페이즈에 이 유닛의 사격이 끝난 뒤, 파이어블라스터 공격에 한 번 이상 맞은 적 보병 유닛 하나를 선택할 수 있습니다. 해당 유닛은 전투 충격 시험을 치르며, 시험 결과에 1을 뺍니다."],
  ["guerrilla tactics","상대 턴 종료 시 이 유닛이 모든 적 모델로부터 6인치보다 멀리 떨어져 있다면, 이 유닛을 전장에서 제거하고 전략 예비대로 배치할 수 있습니다."],
  ["support","이 모델은 다음 유닛에 합류할 수 있습니다: 강습 인터세서 분대, 강습 분대, 블레이드가드 베테랑 분대, 커맨드 분대, 컴퍼니 히어로즈, 헬블래스터 분대, 인페르누스 분대, 인터세서 분대, 스턴가드 베테랑 분대, 뱅가드 베테랑 분대 등."],
  ["leader","이 모델은 해당 데이터시트에 표시된 유닛에 합류할 수 있습니다."]
]);
const termTranslations = new Map([
  ["if any of the following apply","다음 중 하나라도 해당하면"],
  ["Adeptus Custodes","아뎁투스 쿠스토데스"],["Lions of the Emperor","황제의 사자들"],["Take and Hold","점령과 유지"],["Incursion","급습"],["Attached Units","부착 유닛"],["Attached Unit","부착 편성"],["BATTLELINE","전열"],["OTHER DATASHEETS","기타 데이터시트"],["Warlord","총사령관"],["Enhancement","강화"],["Attached as","부착 역할"],["Bodyguard","경호 유닛"],["Leader","지휘관"],["Character","캐릭터"],
  ["Shield-Captain in Allarus Terminator Armour","알라루스 터미네이터 아머 실드 캡틴"],["Allarus Custodians","알라루스 커스토디안 분대"],["Custodian Wardens","커스토디안 워든 분대"],["Custodian Guard","커스토디안 가드 분대"],["Blade Champion","블레이드 챔피언"],["Witchseeker Sister Superior","위치시커 시스터 슈페리어"],["Witchseekers","위치시커 분대"],["Witchseeker","위치시커"],["Vaultswords","볼트소드"],["Guardian spear","가디언 스피어"],["Balistus grenade launcher","발리스투스 그레네이드 런처"],["Superior Creation","상급 창조"],["Admonimortis","어드모니모르티스"],["Close combat weapon","근접 무기"],["Sister Superior","시스터 슈페리어"],
  ["Captain Titus","캡틴 티투스"],["Assault Intercessor Squad","강습 인터세서 분대"],["Assault Intercessors","강습 인터세서"],["Intercessor Squad","인터세서 분대"],["Intercessors","인터세서"],["Infernus Squad","인페르누스 분대"],["Infernus Marines","인페르누스 마린"],["Infernus Sergeant","인페르누스 서전트"],["Scout Squad","스카웃 분대"],["Scouts","스카웃"],["Scout Sergeant","스카웃 서전트"],["Ballistus Dreadnought","발리스투스 드레드노트"],["Brutalis Dreadnought","브루탈리스 드레드노트"],["Lieutenant","루테넌트"],["Assault Squad","강습 분대"],["Bladeguard Veteran Squad","블레이드가드 베테랑 분대"],["Command Squad","커맨드 분대"],["Company Heroes","컴퍼니 히어로즈"],["Hellblaster Squad","헬블래스터 분대"],["Sternguard Veteran Squad","스턴가드 베테랑 분대"],["Vanguard Veteran Squad","뱅가드 베테랑 분대"],
  ["Sustained Hits 1","지속 명중 1"],["Lethal Hits","치명타 명중"],["Devastating Wounds","치명적인 상처"],["Ignores Cover","엄폐 무시"],["Twin-linked","쌍연결"],["Torrent","분사"],["Assault","강습"],["Heavy","중화기"],["Pistol","권총"],["Blast","폭발"],["Rapid Fire","속사"],["Melta","멜타"],["Precision","정밀 타격"],["Extra Attacks","추가 공격"],["Oath of Moment","맹세의 순간"],["Objective Secured","목표 확보"],["Feel No Pain","고통 경감"],["Infiltrators","침투"],["Scouts","정찰"],["Below Half-strength","절반 이하 전력"],["Advance","전진"],["Fall Back","후퇴"],["Reinforcements","증원군"],["Leadership characteristic","리더십 능력치"],
  ["Strategic Reserves","전략 예비대"],["Objective marker","목표 마커"],["Command phase","지휘 페이즈"],["Shooting phase","사격 페이즈"],["Melee Weapons","근접 무기"],["Melee attack","근접 공격"],["Melee","근접"],["Ranged Weapons","원거리 무기"],["ranged attack","원거리 공격"],["Hit roll","명중 굴림"],["Wound roll","운드 굴림"],["Charge move","돌격 이동"],["Charge rolls","돌격 굴림"],["Engagement Range","교전 범위"],["Battle-shock test","전투 충격 시험"],["mortal wounds","치명상"],["enemy unit","적 유닛"],["enemy units","적 유닛"],["this unit","이 유닛"],["this model","이 모델"],["models","모델"],["unit","유닛"],["within range","범위 안"],["at the end of","종료 시"],["each time","~할 때마다"],["you can","할 수 있습니다"],["select one","하나를 선택합니다"],["roll one D6","D6 하나를 굴립니다"],["re-roll","다시 굴립니다"],["subtract 1","1을 뺍니다"],["add 1","1을 더합니다"],["destroyed","파괴된"],["not destroyed","파괴되지 않은"]
]);
const SPACE_MARINES_URL="https://raw.githubusercontent.com/BSData/wh40k-11e/main/Imperium%20-%20Space%20Marines.json";
const ULTRAMARINES_URL="https://raw.githubusercontent.com/BSData/wh40k-11e/main/Imperium%20-%20Ultramarines.json";
const BSDATA_BASE="https://raw.githubusercontent.com/BSData/wh40k-11e/main/";
const FORTYKDC_BASE="https://raw.githubusercontent.com/wn-mitch/40kdc-data/main/data/core/";
const FORTYKDC_FACTIONS=[["adeptasororitas","adepta-sororitas"],["adeptuscustodes","adeptus-custodes"],["adeptusmechanicus","adeptus-mechanicus"],["aeldari","aeldari"],["agentsoftheimperium","agents-of-the-imperium"],["astramilitarum","astra-militarum"],["blacktemplars","black-templars"],["bloodangels","blood-angels"],["chaosdaemons","chaos-daemons"],["chaosknights","chaos-knights"],["chaosspacemarines","chaos-space-marines"],["crimsonfists","crimson-fists"],["darkangels","dark-angels"],["deathguard","death-guard"],["deathwatch","deathwatch"],["drukhari","drukhari"],["emperorschildren","emperors-children"],["genestealercults","genestealer-cults"],["greyknights","grey-knights"],["imperialfists","imperial-fists"],["imperialknights","imperial-knights"],["ironhands","iron-hands"],["leaguesofvotann","leagues-of-votann"],["necrons","necrons"],["orks","orks"],["ravenguard","raven-guard"],["salamanders","salamanders"],["spacewolves","space-wolves"],["tauempire","tau-empire"],["thousandsons","thousand-sons"],["tyranids","tyranids"],["ultramarines","ultramarines"],["whitescars","white-scars"],["worldeaters","world-eaters"]];
const fortykdcCache=new Map();
function fortykdcSlugs(faction="") {const key=norm(faction),match=[...FORTYKDC_FACTIONS].sort((a,b)=>b[0].length-a[0].length).find(([alias])=>key.includes(alias)),slugs=[],isAstartes=/adeptusastartes|spacemarines|ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars|crimsonfists/.test(key);if(isAstartes)slugs.push("adeptus-astartes");if(match&&!isAstartes)slugs.push(match[1]);return [...new Set(slugs)];}
async function fetchFortykdcFile(slug,file){const local=window.WarhammerFortykdcSource;if(local?.has(slug,file))return local.get(slug,file);const path=`${slug}/${file}`;return WarhammerDataCache.json([FORTYKDC_BASE+path,`https://cdn.jsdelivr.net/gh/wn-mitch/40kdc-data@main/data/core/${path}`]);}
function fortykdcKeywordLabel(keyword={}){const id=String(keyword.keyword_id||"").toLowerCase(),params=keyword.parameters||{};if(id==="anti")return `Anti-${params.target_keyword||"?"} ${params.threshold||"?"}+`;const names={"sustained-hits":"Sustained Hits","lethal-hits":"Lethal Hits","devastating-wounds":"Devastating Wounds","ignores-cover":"Ignores Cover","twin-linked":"Twin-linked",torrent:"Torrent",assault:"Assault",heavy:"Heavy",pistol:"Pistol",blast:"Blast","rapid-fire":"Rapid Fire",melta:"Melta",precision:"Precision","extra-attacks":"Extra Attacks","indirect-fire":"Indirect Fire"};const base=names[id]||id.split("-").map(x=>x?x[0].toUpperCase()+x.slice(1):"").join(" ");const value=params.value??params.distance??params.threshold;return value!=null?`${base} ${value}${id==="melta"?"":""}`:base;}
function fortykdcProfileType(weapon,profile){return /^(?:melee|근접)$/i.test(String(profile?.range??""))?"Melee Weapons":typeof profile?.range==="number"||/\d+\s*["”″]|ranged/i.test(String(profile?.range??""))?"Ranged Weapons":weapon.type==="melee"?"Melee Weapons":"Ranged Weapons";}
function calgarFallbackRuleProfiles(unit){
  if(unit.id!=="marneus-calgar-in-armour-of-antilochus")return [];
  const rules=[
    ["Inspiring Leader","aa9c-84b5-b51-8755"],
    ["Master Tactician","7370-225b-feb9-5d86"],
    ["Honour Guard of Macragge","5bb-e17c-f1ac-9efc"],
    ["Leader","19d7-a45d-830a-99"]
  ];
  const approved=window.WARHAMMER_APPROVED_TRANSLATIONS?.translations||[];
  const profiles=rules.flatMap(([name,id])=>{
    const record=approved.find(item=>item.id===id&&item.name===name&&item.file==="Imperium - Ultramarines.json"&&item.source);
    return record?[{id,name,typeName:"Abilities",characteristics:[{name:"Description",value:record.source}]}]:[];
  });
  const invuln=unit.profiles?.find(profile=>profile.invuln_sv!=null)?.invuln_sv;
  if(invuln!=null)profiles.push({id:`40kdc:${unit.id}:invuln`,name:"Invulnerable Save",typeName:"Abilities",characteristics:[{name:"Description",value:`${invuln}+`}]});
  return profiles;
}
function adaptFortykdcUnits(rawUnits,rawWeapons,slug){const weapons=new Map((rawWeapons||[]).map(w=>[w.id,w])),origin=slug;return (rawUnits||[]).map(unit=>{const profiles=(unit.profiles||[]).map(p=>({id:`40kdc:${unit.id}:${p.name}`,name:p.name||unit.name,typeName:"Unit",characteristics:[["M",p.M==null?"":`${p.M}\"`],["T",p.T],["Sv",p.Sv==null?"":`${p.Sv}+`],["W",p.W],["LD",p.Ld==null?"":`${p.Ld}+`],["OC",p.OC],["InSv",p.invuln_sv==null?"":`${p.invuln_sv}+`]].filter(([,v])=>v!==""&&v!=null).map(([name,value])=>({name,value:String(value)}))}));for(const id of unit.weapon_ids||[]){const weapon=weapons.get(id);if(!weapon)continue;for(const p of weapon.profiles||[]){const stats=p.stats||{},kw=(p.keywords||[]).map(fortykdcKeywordLabel).filter(Boolean).join(", "),mode=p.name&&norm(p.name)!==norm(weapon.name)?` - ${p.name}`:"";profiles.push({id:`40kdc:${weapon.id}:${p.name}`,name:`${weapon.name}${mode}`,typeName:fortykdcProfileType(weapon,p),characteristics:[{name:"Range",value:typeof p.range==="number"?`${p.range}"`:String(p.range??"")},{name:"A",value:stats.A},{name:stats.WS!=null?"WS":"BS",value:stats.WS!=null?`${stats.WS}+`:stats.BS!=null?`${stats.BS}+`:""},{name:"S",value:stats.S},{name:"AP",value:stats.AP},{name:"D",value:stats.D},{name:"Keywords",value:kw}].filter(c=>c.value!==""&&c.value!=null).map(c=>({...c,value:String(c.value)}))});}}
  // The roster export still calls this Bladeguard loadout a power weapon; the
  // 11th-edition source names the same unit's profile a power sword.
  if(unit.id==="bladeguard-veteran-squad")for(const profile of profiles)if(profile.id?.startsWith("40kdc:master-crafted-power-sword:"))profile.rosterAliases=["Master-crafted power weapon"];
  profiles.push(...calgarFallbackRuleProfiles(unit));
  return {id:`40kdc-${unit.id}`,name:unit.name,edition:"11판",sourceFile:`40kdc-data · ${origin}`,dataSource:"40kdc-data",externalRefs:unit.external_refs||[],aliases:(unit.aliases||[]).filter(alias=>!(unit.id==="marneus-calgar"&&/armour of antilochus/i.test(alias))),points:unit.points?.[0]?.cost||null,pointOptions:(unit.points||[]).map(option=>({models:Number(option.models)||1,modelsMax:Number(option.models_max)||Number(option.models)||1,cost:Number(option.cost)||0,unitCountMin:Number(option.unit_count_min)||1,unitCountMax:option.unit_count_max==null?null:Number(option.unit_count_max)})),modelCount:{min:Number(unit.model_count?.min)||1,max:Number(unit.model_count?.max)||Number(unit.model_count?.min)||1},wargearBudgets:unit.wargear_budgets||[],officialWargearCosts:unit.officialWargearCosts||{},attachmentRole:unit.attachment_role||"",profiles,abilities:[],keywords:[...(unit.keywords||[]),...(unit.faction_keywords||[])],translationStatus:"40kdc 보조 데이터",note:unit.id==="marneus-calgar-in-armour-of-antilochus"?"40kdc 보조 데이터에 칼가 능력을 승인된 BSData 번역으로 보완했습니다.":`BSData에 없는 항목을 보완하는 40kdc 보조 데이터입니다. ${unit.points_provisional?"포인트가 임시 값일 수 있습니다. ":""}영문 규칙 본문은 포함되지 않습니다.`,gameVersion:unit.game_version};});}
function enrichFortykdcUnitLoadouts(units,compositions,options,rawWeapons){const compositionByUnit=new Map((compositions||[]).map(item=>[item.unit_id,item])),weaponById=new Map((rawWeapons||[]).map(item=>[item.id,item]));return units.map(unit=>{const id=unit.id.replace(/^40kdc-/,""),composition=compositionByUnit.get(id);if(!composition)return unit;const weaponName=weaponId=>weaponById.get(weaponId)?.name||weaponId,modelGroups=(composition.models||[]).map(model=>({id:id+":"+model.name,name:model.name,profileName:model.profile_name||"",min:Number(model.min)||0,max:Number(model.max)||99,isLeaderModel:Boolean(model.is_leader_model),defaultWeapons:(model.default_weapon_ids||[]).map(weaponName)}));const rawOptions=(options||[]).filter(option=>option.unit_id===id).map(option=>({id:option.id,replaces:(option.replaces||[]).map(weaponName),replacement:(option.replacement||[]).map(weaponName),replacementChoice:(option.replacement_choice||[]).map(choice=>choice.map(weaponName)),modelConstraint:option.model_constraint||{},isFree:option.is_free!==false,additionalCost:option.additional_cost??null}));const wargearOptions=rosterBuilderWargearPolicy.normalizeUnitWargearOptions(id,rawOptions);return {...unit,modelGroups,wargearOptions,compositionSource:"40kdc-data unit-compositions + wargear-options"};});}
function filterAstartesFallbackUnits(units,faction,rosterUnits=[]){const key=norm(faction),isAstartes=/adeptusastartes|spacemarines|ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars|crimsonfists/.test(key);if(!isAstartes)return units;const chapters=FORTYKDC_FACTIONS.filter(([alias])=>/blacktemplars|bloodangels|crimsonfists|darkangels|deathwatch|imperialfists|ironhands|ravenguard|salamanders|spacewolves|ultramarines|whitescars/.test(alias)),selected=chapters.find(([alias])=>key.includes(alias))?.[0]||"",rosterNames=new Set(rosterUnits.map(item=>normalizeMatchName(item.rosterName||item.name||item)).filter(Boolean));return units.filter(unit=>{const declared=(unit.faction_keywords||unit.factionKeywords||unit.keywords||[]).map(norm),unitChapters=chapters.map(([alias])=>alias).filter(alias=>declared.some(tag=>tag===alias||tag.includes(alias)));return rosterNames.has(normalizeMatchName(unit.name))||(selected?unitChapters.length===0||unitChapters.includes(selected):unitChapters.length===0);});}
async function loadFortykdcFallback(faction,requestToken,rosterUnits=[]){const slugs=fortykdcSlugs(faction);if(!slugs.length)return {units:[],failed:0};const results=await Promise.all(slugs.map(async slug=>{try{const [units,weapons,compositions,wargearOptions]=await Promise.all([fetchFortykdcFile(slug,"units.json"),fetchFortykdcFile(slug,"weapons.json").catch(()=>[]),fetchFortykdcFile(slug,"unit-compositions.json").catch(()=>[]),fetchFortykdcFile(slug,"wargear-options.json").catch(()=>[])]);return {slug,units,weapons,compositions,wargearOptions};}catch(error){return {slug,error};}}));if(requestToken!==catalogueLoadToken)return {units:[],failed:0};const ready=results.filter(x=>x.units),all=ready.flatMap(x=>enrichFortykdcUnitLoadouts(adaptFortykdcUnits(x.units,x.weapons,x.slug),x.compositions,x.wargearOptions,x.weapons));return {units:filterAstartesFallbackUnits(all,faction,rosterUnits),failed:results.length-ready.length};}
function enrichFallbackAbilityProfiles(units,datasets){
  const cards=new Map(datasets.flatMap(source=>source?.datasheets||[]).filter(card=>card.source==="40k-11e"&&card.id).map(card=>[card.id,card]));
  const approved=window.WARHAMMER_APPROVED_TRANSLATIONS?.translations||[];
  const clean=text=>String(text||"").replace(/<[^>]*>/g," ").replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}]+/gu," ").trim().toLowerCase();
  return units.map(unit=>{
    const ref=unit.externalRefs?.find(item=>item.namespace==="game-datacards")?.id,card=cards.get(ref);
    if(!card)return unit;
    const existing=new Set(unit.profiles.filter(profile=>/abilit/i.test(profile.typeName||"")).map(profile=>norm(profile.name)));
    const additions=[];
    for(const [index,ability] of (card.abilities?.other||[]).entries()){
      const name=ability.name?.en||"",english=ability.description?.en||"";
      if(!name||!english||existing.has(norm(name)))continue;
      const match=approved.find(row=>row.name===name&&row.source&&clean(row.source)===clean(english));
      additions.push({id:match?.id||`gdc11:${card.id}:ability:${index}`,name,typeName:"Abilities",characteristics:[{name:"Description",value:match?.source||english}],descriptionKo:String(match?.translation||ability.description?.ko||"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()});
      existing.add(norm(name));
    }
    return additions.length?{...unit,profiles:[...unit.profiles,...additions],note:"40kdc 보조 데이터의 무기·수치와 동일한 11판 데이터시트 ID의 Game Datacards 능력 설명을 연결했습니다."}:unit;
  });
}
async function loadFortykdcFallbackWithAbilities(faction,requestToken){
  const slugs=gameDataCardSlugs({faction});
  const datasetsPromise=Promise.all(slugs.map(async slug=>{
    for(const url of [gameDataCardsBase+slug+".json",`https://cdn.jsdelivr.net/gh/game-datacards/datasources@main/11th/gdc/${slug}.json`])try{return await fetchStratagemJson(url);}catch{}
    return null;
  }));
  const [fallback,datasets]=await Promise.all([loadFortykdcFallback(faction,requestToken),datasetsPromise]);
  if(requestToken!==catalogueLoadToken)return {units:[],failed:0};
  return {...fallback,units:enrichFallbackAbilityProfiles(fallback.units,datasets.filter(Boolean))};
}
const CORE_RULES_FILE="Warhammer 40,000.json";
const CATALOGUE_FILES=["Aeldari - Aeldari Library.json","Aeldari - Craftworlds.json","Aeldari - Drukhari.json","Chaos - Chaos Daemons Library.json","Chaos - Chaos Daemons.json","Chaos - Chaos Knights Library.json","Chaos - Chaos Knights.json","Chaos - Chaos Space Marines.json","Chaos - Death Guard.json","Chaos - Emperor's Children.json","Chaos - Thousand Sons.json","Chaos - Titanicus Traitoris.json","Chaos - World Eaters.json","Genestealer Cults.json","Imperium - Adepta Sororitas.json","Imperium - Adeptus Custodes.json","Imperium - Adeptus Mechanicus.json","Imperium - Adeptus Titanicus.json","Imperium - Agents of the Imperium.json","Imperium - Astra Militarum - Library.json","Imperium - Astra Militarum.json","Imperium - Black Templars.json","Imperium - Blood Angels.json","Imperium - Dark Angels.json","Imperium - Deathwatch.json","Imperium - Grey Knights.json","Imperium - Imperial Fists.json","Imperium - Imperial Knights - Library.json","Imperium - Imperial Knights.json","Imperium - Iron Hands.json","Imperium - Raven Guard.json","Imperium - Salamanders.json","Imperium - Space Marines.json","Imperium - Space Wolves.json","Imperium - Ultramarines.json","Imperium - White Scars.json","Leagues of Votann.json","Necrons.json","Orks.json","T'au Empire.json","Tyranids.json","Unaligned Forces.json"];
const FACTION_ALIASES=[["ultramarines","Imperium - Space Marines.json","Imperium - Ultramarines.json"],["bloodangels","Imperium - Space Marines.json","Imperium - Blood Angels.json"],["darkangels","Imperium - Space Marines.json","Imperium - Dark Angels.json"],["blacktemplars","Imperium - Space Marines.json","Imperium - Black Templars.json"],["spacewolves","Imperium - Space Marines.json","Imperium - Space Wolves.json"],["deathwatch","Imperium - Space Marines.json","Imperium - Deathwatch.json"],["imperialfists","Imperium - Space Marines.json","Imperium - Imperial Fists.json"],["ironhands","Imperium - Space Marines.json","Imperium - Iron Hands.json"],["ravenguard","Imperium - Space Marines.json","Imperium - Raven Guard.json"],["salamanders","Imperium - Space Marines.json","Imperium - Salamanders.json"],["whitescars","Imperium - Space Marines.json","Imperium - White Scars.json"],["adeptusastartes","Imperium - Space Marines.json"],["spacemarines","Imperium - Space Marines.json"],["adeptasororitas","Imperium - Adepta Sororitas.json"],["adeptuscustodes","Imperium - Adeptus Custodes.json"],["adeptusmechanicus","Imperium - Adeptus Mechanicus.json"],["adeptustitanicus","Imperium - Adeptus Titanicus.json"],["astramilitarum","Imperium - Astra Militarum.json","Imperium - Astra Militarum - Library.json"],["imperialknights","Imperium - Imperial Knights.json","Imperium - Imperial Knights - Library.json"],["agents of the imperium","Imperium - Agents of the Imperium.json"],["imperialagents","Imperium - Agents of the Imperium.json"],["greeknights","Imperium - Grey Knights.json"],["chaosspacemarines","Chaos - Chaos Space Marines.json"],["chaosdaemons","Chaos - Chaos Daemons.json","Chaos - Chaos Daemons Library.json"],["chaosknights","Chaos - Chaos Knights.json","Chaos - Chaos Knights Library.json"],["emperorschildren","Chaos - Emperor's Children.json"],["deathguard","Chaos - Death Guard.json"],["thousandsons","Chaos - Thousand Sons.json"],["worldeaters","Chaos - World Eaters.json"],["titanicustraitoris","Chaos - Titanicus Traitoris.json"],["genestealercults","Genestealer Cults.json"],["leaguesofvotann","Leagues of Votann.json"],["craftworlds","Aeldari - Craftworlds.json","Aeldari - Aeldari Library.json"],["aeldari","Aeldari - Craftworlds.json","Aeldari - Aeldari Library.json"],["drukhari","Aeldari - Drukhari.json"],["tauempire","T'au Empire.json"],["necrons","Necrons.json"],["orks","Orks.json"],["tyranids","Tyranids.json"],["unalignedforces","Unaligned Forces.json"]];
const normalizeFactionAlias=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
const KOREAN_FACTION_ALIASES=new Map([
  ["티라니드","Tyranids"],["타이라니드","Tyranids"],["네크론","Necrons"],["오크","Orks"],["아엘다리","Aeldari"],["엘다","Aeldari"],["드루카리","Drukhari"],["다크 엘다","Drukhari"],["타우","T'au Empire"],["타우 제국","T'au Empire"],
  ["진스틸러 컬트","Genestealer Cults"],["진스틸러 컬츠","Genestealer Cults"],["카오스 데몬","Chaos Daemons"],["카오스 데몬즈","Chaos Daemons"],["카오스 나이트","Chaos Knights"],["카오스 스페이스 마린","Chaos Space Marines"],["데스 가드","Death Guard"],["황제의 아이들","Emperor's Children"],["사우전드 선즈","Thousand Sons"],["월드 이터","World Eaters"],
  ["아뎁타 소로리타스","Adepta Sororitas"],["시스터즈 오브 배틀","Adepta Sororitas"],["아뎁투스 쿠스토데스","Adeptus Custodes"],["쿠스토데스","Adeptus Custodes"],["아뎁투스 메카니쿠스","Adeptus Mechanicus"],["기계교","Adeptus Mechanicus"],["아스트라 밀리타룸","Astra Militarum"],["임페리얼 가드","Astra Militarum"],["임페리얼 나이트","Imperial Knights"],["그레이 나이트","Grey Knights"],["인류제국 요원","Agents of the Imperium"],
  ["스페이스 마린","Adeptus Astartes"],["울트라마린","Ultramarines"],["블러드 엔젤","Blood Angels"],["다크 엔젤","Dark Angels"],["블랙 템플러","Black Templars"],["스페이스 울프","Space Wolves"],["데스워치","Deathwatch"],["임페리얼 피스트","Imperial Fists"],["아이언 핸드","Iron Hands"],["레이븐 가드","Raven Guard"],["샐러맨더","Salamanders"],["화이트 스카","White Scars"],["그레이 나이트","Grey Knights"],
  ["리그 오브 보탄","Leagues of Votann"],["보탄","Leagues of Votann"],["언얼라인드 포스","Unaligned Forces"]
].map(([name,faction])=>[normalizeFactionAlias(name),faction]));
const STRATAGEM_DATA_URL="https://raw.githubusercontent.com/pguetschow/warhammer-40k-stratagem-card-generator/main/public/data/";
const STRATAGEM_DATA_URLS=[`${STRATAGEM_DATA_URL}11/cards.json`,`https://cdn.jsdelivr.net/gh/pguetschow/warhammer-40k-stratagem-card-generator@main/public/data/11/cards.json`];
const stratagemJsonCache=new Map();
function fetchStratagemJson(url){
  if(stratagemJsonCache.has(url))return stratagemJsonCache.get(url);
  const request=WarhammerDataCache.json(url).catch(error=>{stratagemJsonCache.delete(url);throw error;});
  stratagemJsonCache.set(url,request);return request;
}
let db = {edition:"11판",source:"BSData 공개 저장소",sourceVersion:"자동 연결 대기",units:[]};
let activeCatalogueKey="";let catalogueLoadToken=0;let coreStratagems=[];let factionStratagemCount=0;let factionDatasets=[];let factionArmyRules=[];let factionDetachmentCatalog=[];let factionEnhancements=[];let detachmentRules=[];let detachmentEnhancements=[];let detachmentRulesStatus="";let stratagemLoadStatus="대기 중";const stratEdition="11";let stratContextKey="";let stratLoadToken=0;let quickStratagemCategory="common";let quickStratagemDetachment="";let quickStratagemRosterKey="";let quickNavCollapsed=(()=>{try{return localStorage.getItem("40k-quick-nav-collapsed")!=="0";}catch{return true;}})();let detachmentPickerExpanded=false;
const APP_STATE_KEY="40k-app-state-v1";
const APP_STATE_BACKUP_KEY="40k-app-state-backup-v1";
let restoredAppState=null;
let appStateRestorePending=false;
let appStateSaveTimer=0;
let appScrollSaveTimer=0;
function validAppState(value){return Boolean(value&&typeof value==="object"&&value.version===1&&typeof value.rosterText==="string"&&value.rosterText.length<=1_500_000);}
function normalizeAppState(value){return {...value,openCards:Array.isArray(value.openCards)?value.openCards.filter(item=>Number.isInteger(item?.index)&&item.index>=0&&typeof item.name==='string'):[],stratagemDetails:Array.isArray(value.stratagemDetails)?value.stratagemDetails.filter(Number.isInteger):[],activeCard:Number.isInteger(value.activeCard?.index)&&value.activeCard.index>=0&&typeof value.activeCard.name==='string'?value.activeCard:null,scrollY:Number.isFinite(Number(value.scrollY))?Math.max(0,Number(value.scrollY)):0};}
function readAppState(){
  for(const key of [APP_STATE_KEY,APP_STATE_BACKUP_KEY])try{const raw=localStorage.getItem(key);if(!raw)continue;const value=JSON.parse(raw);if(validAppState(value))return normalizeAppState(value);}catch{}
  try{const fallback=JSON.parse(sessionStorage.getItem(APP_STATE_KEY)||"null");if(validAppState(fallback))return normalizeAppState(fallback);}catch{}
  const empty={version:1,rosterText:"",view:"roster",openCards:[],activeCard:null,scrollY:0,assistantPhase:"",stratagemCategory:"common",stratagemDetachment:"",stratagemDetails:[],quickAssistantOpen:false,quickStratagemOpen:false,rosterImportOpen:false,rosterBuilderOpen:false};
  try{const recent=readRosterPresets().recent.find(item=>typeof item.text==="string"&&item.text.trim());if(recent)return {...empty,rosterText:recent.text,view:"datasheets"};}catch{}
  return empty;
}
function captureAppState(){
  const existing=restoredAppState||readAppState(),results=$("results"),cards=[...results.querySelectorAll(".card-head[aria-expanded='true']")].map(head=>({index:Number(head.dataset.card),name:parseRoster($("roster").value).units[Number(head.dataset.card)]?.rosterName||""}));
  const visibleCards=[...results.querySelectorAll("[data-unit-card]")].filter(card=>{const rect=card.getBoundingClientRect();return rect.top<innerHeight*.72&&rect.bottom>0;});
  const anchor=visibleCards.find(card=>card.getBoundingClientRect().top>=0)||visibleCards.at(-1),anchorIndex=anchor?Number(anchor.dataset.unitCard):null,parsed=parseRoster($("roster").value);
  return {version:1,rosterText:$("roster").value,view:document.querySelector(".view-tab.active")?.dataset.view||existing.view||"roster",openCards:cards,activeCard:Number.isInteger(anchorIndex)?{index:anchorIndex,name:parsed.units[anchorIndex]?.rosterName||"",top:anchor.getBoundingClientRect().top}:existing.activeCard||null,scrollY:Math.max(0,window.scrollY||0),assistantPhase:$('assistant-page').querySelector("[data-phase].active")?.dataset.phase||existing.assistantPhase||"",quickAssistantPhase,stratagemCategory:quickStratagemCategory,stratagemDetachment:quickStratagemDetachment,detachmentPickerExpanded,stratagemDetails:[...$("stratagem-page").querySelectorAll("details")].map((node,index)=>node.open?index:-1).filter(index=>index>=0),searchText:$("builder-unit-search")?.value||existing.searchText||"",unitCategory:$("builder-unit-category")?.value||existing.unitCategory||"all",quickAssistantOpen:$("quick-assistant").open,quickStratagemOpen:$("quick-stratagem-nav").open,rosterImportOpen:$("roster-import-panel").open,rosterBuilderOpen:$("roster-builder").open};
}
function persistAppStateNow(){try{const next=captureAppState(),old=localStorage.getItem(APP_STATE_KEY);if(old)localStorage.setItem(APP_STATE_BACKUP_KEY,old);localStorage.setItem(APP_STATE_KEY,JSON.stringify(next));restoredAppState=next;}catch{try{sessionStorage.setItem(APP_STATE_KEY,JSON.stringify(captureAppState()));}catch{}}}
function scheduleAppStateSave(){clearTimeout(appStateSaveTimer);appStateSaveTimer=setTimeout(persistAppStateNow,120);}
function restoreStoredScrollPosition(){const state=restoredAppState;if(!state||!appStateRestorePending)return;requestAnimationFrame(()=>{if(!appStateRestorePending)return;if(state.view!=="datasheets"){window.scrollTo({top:state.scrollY,behavior:"instant"});return;}const anchor=state.activeCard,card=anchor&&$("results").querySelector(`[data-unit-card="${anchor.index}"]`);if(card&&(!anchor.name||parseRoster($("roster").value).units[anchor.index]?.rosterName===anchor.name)){const delta=card.getBoundingClientRect().top-(Number(anchor.top)||0);if(Math.abs(delta)>1)window.scrollTo({top:Math.max(0,window.scrollY+delta),behavior:"instant"});}else if(!anchor)window.scrollTo({top:Math.max(0,Number(state.scrollY)||0),behavior:"instant"});});}
function restoreAppStateView(){
  const state=restoredAppState;if(!state)return;
  quickStratagemCategory=["common","faction","mission"].includes(state.stratagemCategory)?state.stratagemCategory:"common";quickStratagemDetachment=typeof state.stratagemDetachment==="string"?state.stratagemDetachment:"";
  detachmentPickerExpanded=Boolean(state.detachmentPickerExpanded);
  quickAssistantPhase=state.quickAssistantPhase||"";$("builder-unit-search").value=state.searchText||"";if(["all","epicHero","character","battleline","transport","infantry","mounted","vehicle","monster","beast","swarm","aircraft","fortification","other"].includes(state.unitCategory))$("builder-unit-category").value=state.unitCategory;
  const view=["roster","datasheets","assistant","game","stratagems"].includes(state.view)?state.view:"roster",button=document.querySelector(`.view-tab[data-view="${view}"]`);if(button)button.click();
  $("roster-import-panel").open=Boolean(state.rosterImportOpen);$("roster-builder").open=Boolean(state.rosterBuilderOpen);
  $("quick-assistant").open=Boolean(state.quickAssistantOpen);$("quick-stratagem-nav").open=Boolean(state.quickStratagemOpen);
  const applyDetails=()=>$("stratagem-page").querySelectorAll("details").forEach((node,index)=>{node.open=state.stratagemDetails.includes(index);});
  applyDetails();requestAnimationFrame(applyDetails);
  if(view==="assistant"&&state.assistantPhase)requestAnimationFrame(()=>$("assistant-page").querySelector(`[data-phase="${CSS.escape(state.assistantPhase)}"]`)?.click());
  appStateRestorePending=true;
  requestAnimationFrame(()=>requestAnimationFrame(restoreStoredScrollPosition));
}
const CHALLENGER_BURST_OF_SPEED={id:"challenger-burst-of-speed",name:"BURST OF SPEED",nameKo:"전력 질주",cp:0,type:"Challenger Stratagem",group:"mission-deck",missionDeck:"challenger",phases:["shooting"],when:"End of your Shooting phase.",target:"One unit from your army (excluding units that made a move this phase).",effect:"Your unit can make a Normal move of up to D6\", and then cannot move again this phase.",restrictions:"",isCore:false};
const sourceRuleDescriptions=new Map();
const sourceRuleDescriptionsById=new Map();
const bsDataFileCache=new Map();
let coreRulesLoadPromise=null;
// Conservative fallback imported from the user-provided 40K issue workbook.
// Existing app glossary entries and approved feed translations take precedence.
const workbook40kTranslations=new Map((window.WH40K_WORKBOOK_GLOSSARY||[]).map(([source,translation])=>[source,translation]));
const v2LabelTranslations=new Map(),v2RuleTranslations=new Map(),v2RuleTranslationsById=new Map(),v2DraftRuleTranslations=new Map();
const DEFAULT_TRANSLATION_FEED="https://script.google.com/macros/s/AKfycbyrM4W4xGOYMgp1MLeiotCNcM4f8HQ2EO0_dx54Y3M8W2G5RRjiX9-XjmKQTa8O45admA/exec";
let v2TranslationFeed=new URLSearchParams(location.search).get("translationFeed")||"";
let currentRosterMeta={};
const $ = (id) => document.getElementById(id);
const norm = (s) => s.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
function indexRuleDescriptions(root){const stack=[root],seen=new WeakSet();while(stack.length){const value=stack.pop();if(!value||typeof value!=="object"||seen.has(value))continue;seen.add(value);if(!Array.isArray(value)&&value.name){const c=(value.characteristics||[]).find(x=>x.name==="Description");let description=c?.["$text"]??c?.text??value.description??value.ruleDescription;if(description&&typeof description==="object")description=description.$text??description.value??"";if(typeof description==="string"&&description.trim()){const clean=description.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();sourceRuleDescriptions.set(textKey(value.name),clean);if(value.id)sourceRuleDescriptionsById.set(value.id,clean);}}if(Array.isArray(value)){for(const item of value)stack.push(item);}else{for(const [key,item] of Object.entries(value))if(key!=="$schema"&&item&&typeof item==="object")stack.push(item);}}}
function sourceDescriptionFor(name){const key=textKey(name);if(sourceRuleDescriptions.has(key))return sourceRuleDescriptions.get(key);const compact=norm(name);for(const [ruleKey,description] of sourceRuleDescriptions)if(norm(ruleKey)===compact)return description;return "";}
function splitEnhancementNames(value=""){return String(value||"").replace(/^\s*(?:enhancements?|강화)\s*:\s*/i,"").split(/\s*[,;]\s*/).map(item=>item.trim()).filter(Boolean);}
function parseRosterModelLoadoutLine(value,defaultCount=1){
  const match=String(value||"").match(/^(\d+)\s*x\s+([^:]+?)(?:\s*:\s*(.*))?$/i);
  if(!match)return null;
  const models=Number(match[1])||Number(defaultCount)||1,items=(match[3]||"").split(/,(?![^()]*\))/).map(raw=>{
    const source=raw.trim(),withCount=source.match(/^(\d+)\s+with\s+(.+)$/i),explicit=source.match(/^(\d+)\s*x\s+(.+)$/i),name=(withCount?.[2]||explicit?.[2]||source).trim(),count=Number(withCount?.[1]||explicit?.[1]||models);
    return {name,count:Math.min(models,count)};
  }).filter(item=>item.name);
  return {name:match[2].trim(),models,items};
}
function parseRosterEquipmentItems(value,modelCount=1){
  const countForAll=Math.max(1,Number(modelCount)||1);
  return String(value||"").split(/,(?![^()]*\))/).map(raw=>{
    const text=raw.trim(),explicit=text.match(/^(\d+)\s*(?:x|with)\s+(.+)$/i),count=Math.min(countForAll,Number(explicit?.[1]||countForAll)),name=(explicit?.[2]||text).trim();
    return name?{name,count}:null;
  }).filter(Boolean);
}
function looksLikeRosterModelName(value=""){return !/\b(?:claws?|talons?|bonesword|lash whip|weapon|launcher|cannon|salvo|limbs?|ovipositor|barbed|chitin|fists?|blade|sword|rending|stinger|venom|spear|flamer|pistol|rifle|bolter|bolt\s?guns?|grenade|shotgun|melta|plasma|lasgun|carbine|knife|knives|sabre|mace|hammer|axe|lance|staff|crozius|shield|banner|standard|relic|auspex|vox|scanner|icon|signum|servo|grenades?)\b|볼터|볼트|권총|체인소드|체인블레이드|명장제조|라스캐논|미사일|런처|피스트|블레이드|소드|플라즈마|라이플|소총|파이어블래스터|파이어블라스터|파이어 블래스터|파이어 블라스터|볼트건|근접무기|샷건|저격|나이프|해머|메이스|방패|깃발|유물|수류탄/i.test(value);}
function parseRoster(text) {
  const lines = text.replace(/\u00a0/g," ").split(/\r?\n/).map((value,index)=>({line:value.replace(/\*\*|__|~~|`/g,"").trim(),index})).filter(x=>x.line);
  const units = [], meta = {};let currentUnit=null,currentModelLoadout=null,attachedGroup="";
  const headerRules = [[/^(?:FACTION(?:\s+KEYWORD)?|팩션|진영(?:\s*키워드)?)\s*:\s*(.+)$/i,"faction"],[/DETACHMENT:\s*(.+)/i,"detachment"],[/FORCE DISPOSITION:\s*(.+)/i,"disposition"],[/TOTAL ARMY POINTS:\s*(\d+)/i,"points"],[/NUMBER OF UNITS:\s*(\d+)/i,"unitCount"],[/WARLORD:\s*(.+)/i,"warlord"]];
  for (const {line, index:sourceLineIndex} of lines) {
    const attachedGroupLine=line.match(/^(?:Attached Unit|합류 유닛|부착 유닛|부착 편성)\s*(\d+)$/i);if(attachedGroupLine){attachedGroup=attachedGroupLine[1];currentUnit=null;continue;}
    if(/^(?:CHARACTERS|BATTLELINE|OTHER DATASHEETS|DEDICATED TRANSPORTS|CHARACTER|전열|기타 데이터시트|전속 수송|캐릭터)$/i.test(line))attachedGroup="";
    const attachedIndex=line.match(/^(?:[•●▪*◦○◆-]\s*)?Attached to index\s*:\s*(\d+)$/i);if(attachedIndex&&currentUnit){currentUnit.attachedToIndex=Number(attachedIndex[1])-1;continue;}
    const directing=line.match(/^(?:[•●▪*◦○◆-]\s*)?(Leading|Supporting)\s+(.+)$/i);if(directing&&currentUnit){currentUnit.attachedTo=directing[2].trim();currentUnit.attachedAs=directing[1].toLowerCase()==='supporting'?'Support':'Leader';continue;}
    const attachedToLine=line.match(/^(?:[•●▪*◦○◆-]\s*)?Attached to\s*:?\s*(.+)$/i);if(attachedToLine&&currentUnit){currentUnit.attachedTo=attachedToLine[1].trim();continue;}
    const attachedRoleLine=line.match(/^(?:[•●▪*◦○◆-]\s*)?Attached as\s*:?\s*(Leader|Bodyguard|Support|리더|경호원|지원)\b/i);if(attachedRoleLine&&currentUnit){currentUnit.attachedAs=attachedRoleLine[1];continue;}
    const unbulletedWithLine=line.match(/^(\d+)\s+with\s+(.+)$/i);if(currentUnit&&currentModelLoadout&&unbulletedWithLine){currentModelLoadout.withVariants||=[];currentModelLoadout.withVariants.push({models:Math.min(currentModelLoadout.models,Number(unbulletedWithLine[1])||1),items:parseRosterEquipmentItems(unbulletedWithLine[2],Number(unbulletedWithLine[1])||1)});continue;}
    const headerLine=line.replace(/^[-•●▪*◦○◆]\s*/,"");
    for (const [re,key] of headerRules) { const m=headerLine.match(re); if(m) meta[key]=m[1].trim(); }
    const detachmentLine=line.match(/^(.+?)\s*\(\s*\d+\s*(?:디태치먼트\s*포인트|detachment\s*points?)\s*\)$/i);if(detachmentLine&&!meta.detachment)meta.detachment=detachmentLine[1].trim();
    const totalLine=line.match(/^\(\s*(\d+)\s*(?:포인트|points?|pts?)\s*\)$/i);if(totalLine&&!meta.points)meta.points=totalLine[1];
    const gameSizeLine=line.match(/^(.+?)\s*\(\s*(\d+)\s*(?:포인트|points?|pts?)\s*\)$/i);if(gameSizeLine&&/^(?:급습|대규모|incursion|strike\s*force|onslaught)$/i.test(gameSizeLine[1].trim()))meta.gameSize=Number(gameSizeLine[2]);
    if(/^(?:점령과 유지|take and hold)$/i.test(line))meta.mission=line;
    if(!units.length){
      const exactAlias=FACTION_ALIASES.find(([alias])=>norm(headerLine)===norm(alias));
      const koreanFaction=KOREAN_FACTION_ALIASES.get(norm(headerLine));
      const candidate=koreanFaction||(exactAlias?headerLine:"");
      const candidateAlias=FACTION_ALIASES.find(([alias])=>norm(alias)===norm(candidate||""));
      if(candidate&&(!meta.faction||/^(?:adeptusastartes|spacemarines)$/.test(norm(meta.faction))&&candidateAlias?.length>2))meta.faction=candidate;
    }
    if(!meta.faction){const embeddedFaction=FACTION_ALIASES.find(([alias])=>norm(headerLine).includes(norm(alias)));if(embeddedFaction)meta.faction=headerLine;}
    const standaloneEnhancement=line.match(/^[•●▪*◦○◆-]?\s*(?:enhancements?|강화)\s*:\s*(.+)$/i);if(currentUnit&&standaloneEnhancement){currentUnit.enhancements.push(...splitEnhancementNames(standaloneEnhancement[1]));continue;}
    const unitLine = line.replace(/^Char\d+:\s*/i, "");
    const armyTitleLine=/^\d+\s*(?:포전|포|points?|pts?)?\s*\(\s*\d+\s*(?:포인트|points?|pts?)\s*\)$/i.test(unitLine);
    if (!armyTitleLine&&/^(?:\d+x\s+)?[^•+\-].*\(\s*\d+\s*(?:포인트|points?|pts?)\s*\)/i.test(unitLine)&&!/^(?:급습|대규모|incursion|strike\s*force|onslaught)\s*\(/i.test(unitLine)&&!/\((?:사본|copy)\)/i.test(unitLine)) {
      const m=unitLine.match(/^(?:(\d+)x\s+)?(.+?)\s*\(\s*(\d+)\s*(?:포인트|points?|pts?)\s*\)\s*(?::\s*(.*))?$/i);
      if (m) {const equipment=m[4]||"",enhancementMatch=equipment.match(/(?:enhancements?|강화)\s*:\s*(.+)$/i);currentUnit={count:Number(m[1]||0),rosterName:m[2].trim(),points:Number(m[3]),equipment:enhancementMatch?equipment.slice(0,enhancementMatch.index).replace(/[,;\s]+$/," ").trim():equipment,equipmentLines:[],modelLoadouts:[],enhancements:enhancementMatch?splitEnhancementNames(enhancementMatch[1]):[],modelCounts:[],sourceLine:line,sourceLineIndex,equipmentLineIndexes:[sourceLineIndex],attachedGroup,attachedAs:"",attachedTo:""};units.push(currentUnit);currentModelLoadout=null;}
    } else if(currentUnit&&/^[•●▪*◦○◆-]\s*/.test(line)) {
      const symbol=line.match(/^([•●▪*◦○◆-])/)[1],item=line.replace(/^[•●▪*◦○◆-]\s*/,""),role=item.match(/^(?:Attached as|합류 방식)\s*:\s*(Leader|Bodyguard|Support|리더|경호원|지원)(?:\s|\(|$)/i);if(role){currentUnit.attachedAs=role[1];continue;}const enhancement=item.match(/^(?:enhancements?|강화)\s*:\s*(.+)$/i);if(enhancement){currentUnit.enhancements.push(...splitEnhancementNames(enhancement[1]));continue;}const withLine=item.match(/^(\d+)\s+with\s+(.+)$/i);if(withLine&&currentModelLoadout){currentModelLoadout.withVariants||=[];currentModelLoadout.withVariants.push({models:Math.min(currentModelLoadout.models,Number(withLine[1])||1),items:parseRosterEquipmentItems(withLine[2],Number(withLine[1])||1)});continue;}currentUnit.equipmentLines.push(item);currentUnit.equipmentLineIndexes.push(sourceLineIndex);
      const parsedGroup=parseRosterModelLoadoutLine(item,currentUnit.count),hasInlineGear=Boolean(item.includes(":"));
      if(parsedGroup&&hasInlineGear){currentUnit.modelLoadouts.push(parsedGroup);currentModelLoadout=parsedGroup;currentUnit.modelCounts.push(parsedGroup.models);continue;}
      if(parsedGroup&&looksLikeRosterModelName(parsedGroup.name)) {parsedGroup.items=[];currentUnit.modelLoadouts.push(parsedGroup);currentModelLoadout=parsedGroup;currentUnit.modelCounts.push(parsedGroup.models);continue;}
      if(parsedGroup&&currentModelLoadout){currentModelLoadout.items.push({name:parsedGroup.name,count:parsedGroup.models});continue;}
      if(parsedGroup&&looksLikeRosterModelName(parsedGroup.name)){currentUnit.modelCounts.push(parsedGroup.models);continue;}
    }
  }
  for(const unit of units){if(!unit.count){const inferred=unit.modelCounts.reduce((sum,n)=>sum+n,0),fallback=Math.max(0,...unit.equipmentLines.map(x=>Number(x.match(/^(\d+)x\s+/i)?.[1]||0)));unit.count=inferred||fallback||1;}delete unit.modelCounts;if(!unit.modelLoadouts.length){unit.modelLoadouts=(unit.equipmentLines||[]).map(line=>parseRosterModelLoadoutLine(line,unit.count)).filter(group=>group?.items?.length);}const expanded=[];for(const group of unit.modelLoadouts){if(!group.withVariants?.length){expanded.push(group);continue;}const variantSets=group.withVariants.map(variant=>new Set(variant.items.map(item=>normalizeLoadoutText(item.name)))),common=new Set([...variantSets[0]].filter(name=>variantSets.every(set=>set.has(name))));group.withVariants.forEach((variant,index)=>{const unique=variant.items.filter(item=>!common.has(normalizeLoadoutText(item.name))).map(item=>item.name),label=unique.length?unique.join(" + "): `장비 구성 ${index+1}`,name=`${group.name} · ${label}`;expanded.push({name,models:variant.models,items:variant.items});});const assigned=group.withVariants.reduce((sum,variant)=>sum+variant.models,0),remaining=Math.max(0,group.models-assigned);if(remaining)expanded.push({name:group.name,models:remaining,items:group.items||[]});}unit.modelLoadouts=expanded;}
  if(rosterChapterFile(meta.faction||"Adeptus Astartes",units)==="Imperium - Ultramarines.json")meta.faction="Ultramarines";
  else if(/^(?:adeptusastartes|spacemarines)$/.test(norm(meta.faction||"")))meta.faction="Adeptus Astartes";
  if(!meta.faction){
    const names=units.map(unit=>norm(unit.rosterName));
    if(names.some(name=>/^(?:captaintitus|wardensofultramar|robouteguilliman)$/.test(name)))meta.faction="Ultramarines";
    else if(names.some(name=>/^(?:scoutsquad|infernussquad|intercessorsquad|assaultintercessorsquad|ballistusdreadnought|brutalisdreadnought)$/.test(name)))meta.faction="Adeptus Astartes";
  }
  if(!meta.points&&units.length)meta.points=String(units.reduce((sum,unit)=>sum+unit.points,0));
  return {meta, units};
}
const sessionUnitMatches=new Map();
const UNIT_NAME_ALIASES={librarian:["라이브러리언","라이브러리안","사서"],"librarian in phobos armour":["라이브러리언 인 포보스 아머","포보스 아머 라이브러리언"],"librarian in terminator armour":["라이브러리언 인 터미네이터 아머","터미네이터 아머 라이브러리언"]};
function findDataUnit(rosterName) {
  if (!db?.units) return null;
  const savedId=sessionUnitMatches.get(unitMatchKey(rosterName)),saved=savedId&&db.units.find(u=>`${u.edition}::${u.id}`===savedId);if(saved)return {unit:saved,confidence:"직접 선택"};
  const needles=unitNameMatchKeys(rosterName);
  const needle=needles[0];
  const namesFor=u=>Array.from(new Set([u.name,...(u.aliases||[]),u.nameKo,tr(u.name||""),translateTerms(u.name||""),...(UNIT_NAME_ALIASES[normalizeMatchName(u.name)]||[])].filter(Boolean)));
  let exact=db.units.find(u=>namesFor(u).some(n=>unitNameMatchKeys(n).some(key=>needles.includes(key))));
  if(exact)return {unit:exact,confidence:normalizeMatchName(exact.name)===needle?"일치":"한글 이름 일치"};
  const uniqueCandidates=new Map();for(const unit of db.units){const score=namesFor(unit).reduce((s,n)=>Math.max(s,matchNameScore(needle,normalizeMatchName(n))),0),key=`${unit.edition}|${unit.id}`,prior=uniqueCandidates.get(key);if(score>=.52&&(!prior||score>prior.score))uniqueCandidates.set(key,{unit,score});}const candidates=[...uniqueCandidates.values()].sort((a,b)=>b.score-a.score);
  // Fuzzy matching may suggest candidates, but only a very strong, clearly
  // separated result is auto-linked. This prevents plausible wrong datasheets.
  if(candidates.length===1&&candidates[0].score>=.94||candidates.length>1&&candidates[0].score>=.94&&candidates[0].score-candidates[1].score>=.14)return {unit:candidates[0].unit,confidence:"높은 이름 유사도"};
  return candidates.length?{candidates:candidates.slice(0,4)}:null;
}
const findDataUnitUncached=findDataUnit;
let unitLookupSource=null;const unitLookupCache=new Map();
findDataUnit=function(name){if(unitLookupSource!==db.units){unitLookupSource=db.units;unitLookupCache.clear();}const key=String(name)+'|'+(sessionUnitMatches.get(unitMatchKey(name))||'')+'|'+translations.size+'|'+v2LabelTranslations.size;if(!unitLookupCache.has(key))unitLookupCache.set(key,findDataUnitUncached(name));return unitLookupCache.get(key);};
function normalizeMatchName(value=""){
  let tokens=String(value).normalize("NFKC").toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  while(tokens.length>1&&["squad","unit","datasheet"].includes(tokens.at(-1)))tokens.pop();
  return tokens.join(" ");
}
function unitNameMatchKeys(value=""){
  const raw=String(value||"").trim(),keys=[normalizeMatchName(raw)];
  // Roster exports sometimes show a Korean label followed by its English
  // datasheet name. Only split mixed-script pairs, never profile variants.
  const pair=raw.match(/^(.+?)\s*[（(]\s*([^()（）]+)\s*[)）]\s*$/);
  if(pair&&/[가-힣]/.test(pair[1])!==/[가-힣]/.test(pair[2]))keys.push(normalizeMatchName(pair[1]),normalizeMatchName(pair[2]));
  return [...new Set(keys.filter(Boolean).flatMap(key=>[key,key.replace(/\s+/g,"")]))];
}
function matchNameScore(a,b){
  if(!a||!b)return 0;
  const edit=similarityScore(a,b),prefix=commonScore(a,b);
  const ta=new Set(a.match(/[\p{L}\p{N}]+/gu)||[]),tb=new Set(b.match(/[\p{L}\p{N}]+/gu)||[]);
  const overlap=[...ta].filter(x=>tb.has(x)).length/Math.max(ta.size,tb.size,1);
  return Math.max(edit*.72+overlap*.28, prefix*.85+overlap*.15);
}
function commonScore(a,b){let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;return i/Math.max(a.length,b.length,1)}
function similarityScore(a,b){if(!a||!b)return 0;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=row;}return 1-prev[b.length]/Math.max(a.length,b.length,1);}
function unitMatchKey(name){return `${db.edition}|${norm(currentRosterMeta.faction||"")}|${norm(name)}`;}
function setUnitMatch(name,id){const key=unitMatchKey(name);if(id)sessionUnitMatches.set(key,id);else sessionUnitMatches.delete(key);}
function renderUnitMatchControl(name){if(!db.units.length)return "";const selected=sessionUnitMatches.get(unitMatchKey(name))||"",options=db.units.map(u=>`<option value="${escapeHtml(`${u.edition}::${u.id}`)}" ${selected===`${u.edition}::${u.id}`?"selected":""}>${escapeHtml(`${tr(u.name)} (${u.name}) · ${u.edition}`)}</option>`).join("");return `<label class="unit-match-control">데이터시트 직접 선택<select data-unit-match="${escapeHtml(name)}"><option value="">자동 매칭 결과 사용</option>${options}</select><small>선택은 현재 편성 분석에만 적용되며 매칭 사전 파일은 만들지 않습니다.</small></label>`;}
function renderUnitMatchActions(name){if(!sessionUnitMatches.has(unitMatchKey(name)))return "";return `<div class="unit-match-actions"><button type="button" data-unit-match-edit="${escapeHtml(name)}">매칭 수정</button><button type="button" data-unit-match-reset="${escapeHtml(name)}">자동 매칭으로 되돌리기</button><div class="unit-match-editor" hidden></div></div>`;}
function matchFailureDetails(meta){
  if(!meta.faction)return "로스터에서 진영명을 인식하지 못했습니다. 상단에 진영명을 포함해 주세요.";
  if(!db.units.length)return "진영 " + meta.faction + "은 인식했지만 카탈로그가 비어 있거나 연결 중입니다. " + ($("data-status")?.textContent||"");
  const editions=Array.from(new Set(db.units.map(u=>u.edition))).join(" · ");
  return "진영 " + meta.faction + "의 " + editions + " 카탈로그는 불러왔지만 이름이 일치하지 않습니다. 언어·별칭·판본 차이일 수 있습니다.";
}
function escapeHtml(s=""){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderRuleMarkup(value=""){
  const tokens=[];let source=String(value??"").replace(/\r/g,"").replace(/<k\b[^>]*>([\s\S]*?)<\/k>/gi,(_,inner)=>{const keyword=inner.replace(/<[^>]*>/g,"").trim(),token=tokens.push(renderKeywordButton(keyword))-1;return `\uE000${token}\uE001`;});
  source=source.replace(/\[([^\[\]]+)\]/g,(match,inner)=>{if(!keywordInfo(inner))return match;const token=tokens.push(renderKeywordButton(inner,true))-1;return `\uE000${token}\uE001`;});
  source=source.replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/gi,(match,tag,inner)=>{const keyword=inner.replace(/<[^>]*>/g,"").trim();if(!keywordInfo(keyword))return match;const token=tokens.push(renderKeywordButton(keyword))-1;return `<${tag}>\uE000${token}\uE001</${tag}>`;});
  source=source.replace(/<br\s*\/?\s*>/gi,"\n").replace(/<(\/?)\s*(b|strong|i|em|u|ul|ol|li|p)\b[^>]*>/gi,(_,slash,tag)=>{const token=tokens.push(`<${slash}${tag.toLowerCase()}>`)-1;return `\uE100${token}\uE101`;}).replace(/<[^>]*>/g,"");
  source=linkBareNumericKeywords(source,tokens);
  return escapeHtml(source).replace(/\uE000(\d+)\uE001/g,(_,index)=>tokens[Number(index)]||"").replace(/\uE100(\d+)\uE101/g,(_,index)=>tokens[Number(index)]||"").replace(/\n/g,"<br>");
}
function tr(s=""){if(v2LabelTranslations.has(textKey(s)))return v2LabelTranslations.get(textKey(s));if(translations.has(s))return translations.get(s);if(abilityTranslations.has(s))return `${abilityTranslations.get(s)} (${s})`;if(profileTypeTranslations.has(s))return `${profileTypeTranslations.get(s)} (${s})`;return translateTerms(s);}
function textKey(s=""){return String(s).normalize("NFKC").replace(/[\u00a0\u2007\u202f]/g," ").replace(/[‐‑‒–—]/g,"-").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g," ").trim().toLowerCase();}
function ruleFeedKey(name,source){const clean=s=>String(s||"").replace(/<[^>]*>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/\s+/g," ").trim();return `${textKey(clean(name))}|${textKey(clean(source))}`;}
function ruleIdentityKey(id){return textKey(id||"");}
function sourceFileKey(file){return textKey(String(file||"").split("/").pop());}
function approvedRuleTranslation(name,source,identity={}){
  const idKey=ruleIdentityKey(identity.id);if(!idKey)return "";
  let candidates=v2RuleTranslationsById.get(idKey)||[];if(!candidates.length)return "";
  const fileKey=sourceFileKey(identity.file);
  if(fileKey){const inFile=candidates.filter(item=>sourceFileKey(item.file)===fileKey);if(inFile.length)candidates=inFile;}
  const kind=textKey(identity.kind||"");
  if(kind){const sameKind=candidates.filter(item=>textKey(item.kind)===kind);if(sameKind.length)candidates=sameKind;}
  const nameKey=textKey(name||"");
  if(nameKey){const sameName=candidates.filter(item=>textKey(item.name)===nameKey);if(sameName.length)candidates=sameName;}
  const unique=new Map(candidates.map(item=>[`${ruleFeedKey(item.name,item.source)}|${item.translation}`,item]));
  if(unique.size!==1)return "";
  return unique.values().next().value.translation;
}
let termTranslationRevision=0,compiledTermTranslationRevision=-1,compiledTermTranslations=[];
const translatedTermResults=new Map();
function translateTerms(s=""){
  if(compiledTermTranslationRevision===termTranslationRevision&&translatedTermResults.has(s))return translatedTermResults.get(s);
  let out=s.replace(/\*\*\^\^([^\^]+)\^\^\*\*/g,"$1").replace(/\^\^([^\^]+)\^\^/g,"$1");
  if(compiledTermTranslationRevision!==termTranslationRevision){
    translatedTermResults.clear();
    const curatedKeys=new Set([...translations,...abilityTranslations,...termTranslations].map(([en])=>textKey(en)));
    const reviewedWorkbookTerms=[...workbook40kTranslations].filter(([en])=>!curatedKeys.has(textKey(en)));
    const pairs=[...new Map([...reviewedWorkbookTerms,...translations,...abilityTranslations,...termTranslations,...v2LabelTranslations].map(([en,ko])=>[textKey(en),[en,ko]])).values()].sort((a,b)=>b[0].length-a[0].length);
    compiledTermTranslations=pairs.map(([en,ko])=>{
      const escaped=en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"\\s+").replace(/-/g,"[-‐‑‒–—]").replace(/'/g,"['’‘]");
      return [new RegExp(`(^|[^\\p{L}\\p{N}])(${escaped})(?=$|[^\\p{L}\\p{N}])`,"giu"),ko];
    });
    compiledTermTranslationRevision=termTranslationRevision;
  }
  for(const [bounded,ko] of compiledTermTranslations)out=out.replace(bounded,(_,prefix)=>`${prefix}${ko}`);
  if(translatedTermResults.size<10000)translatedTermResults.set(s,out);
  return out;
}
function bilingualLabel(s=""){const ko=translateTerms(s);return ko!==s?`${ko} (${s})`:s;}
function correctRuleStatTranslation(source,translated){
  const original=String(source||""),invulnerable=original.match(/\b(\d+)\+\s*InSv\b/i);
  let result=String(translated||"");
  if(result!==original){
    result=result.replace(/운드 굴림/g,"상처 굴림(W)");
    if(/\bwound rolls?\b/i.test(original)&&!/\bhit rolls?\b/i.test(original))result=result.replace(/타격 굴림/g,"상처 굴림(W)");
    result=result.replace(/\bS가/g,"위력(S)이").replace(/\bS(?=를|이|에|\s*\+\d)/g,"위력(S)").replace(/\bT(?=가|를|이|에|\s*\+\d)/g,"내구(T)");
  }
  if(invulnerable){const value=invulnerable[1],incorrect=new RegExp(`${value}\\+\\s*방어력`,"g");result=result.replace(incorrect,`무적 방어 ${value}+`);}
  if(!/\bInSv\b|invulnerable save/i.test(original))return result;
  return result.replace(/무적 방어\s*(\d+)\+|(\d+)\+\s*무적 방어/g,(label,after,before,offset,full)=>{
    if(/^\s*\((?:InSv|Invulnerable Save)\b/i.test(full.slice(offset+label.length)))return label;
    const value=after||before;return `무적 방어 ${value}+ (InSv ${value}+)`;
  });
}
const reviewedRuleText={
    "damaged":"이 능력은 항상 손상 X(Damaged X) 형식으로 표시됩니다. 모델의 남은 운드가 X 이하이면 그 모델은 손상 상태가 됩니다. 손상 상태인 동안 그 모델의 공격 명중 굴림에 -1을 적용합니다.",
    "deadly demise":"탄약고 폭발, 부식성 체액 또는 최후의 발악 때문에 일부 목표물은 파괴된 뒤에도 위험합니다. 이 능력은 항상 치명적 최후 X(Deadly Demise X) 형식으로 표시됩니다. 이 능력을 가진 모델이 파괴될 때마다, 그 안에 탑승한 유닛이 있다면 해당 유닛의 비상 하차 이동이 끝난 후 D6 하나를 굴립니다. 6이 나오면 치명적 최후가 발생합니다. 그 모델에서 6인치 이내에 있는 각 유닛은 X만큼의 모탈 운드를 입습니다. X가 무작위 수치라면 6인치 이내에 있는 각 유닛마다 따로 굴립니다.",
    "librarian (psyker level 1)":"이 모델은 사이킥 능력 항목에 나열된 사이킥 능력을 가집니다.",
    "psychic hood (psychic)":"이 유닛은 사이킥(Psychic) 공격을 상대로 고통 경감 4+ (Feel No Pain 4+)를 가집니다.",
    "veil of time (psychic level 1)":"이 유닛이 전진 이동을 하도록 선택되었을 때 배틀쇼크 상태가 아니라면, D6 하나를 굴려 이 유닛의 사이킥 굴림을 할 수 있습니다. 그렇게 했다면: 결과가 1이면 이 유닛은 배틀쇼크 상태가 됩니다. 이 유닛은 그 전진 굴림 결과를 6으로 바꿀 수 있습니다.",
    "force dome (psychic level 1)":"내 이동 단계에 이 유닛이 배틀쇼크 상태가 아니라면, D6 하나를 굴려 이 유닛의 사이킥 굴림을 할 수 있습니다. 그렇게 했다면: 결과가 1이면 이 유닛은 배틀쇼크 상태가 됩니다. 이 유닛은 다음 내 턴이 시작될 때까지 무적 방어 4+ (InSv 4+)를 가집니다.",
    "brutalis charge (once per phase, per unit)":"이 단계에 해당 스트라타젬을 다른 곳에 사용했더라도, 이 유닛을 Crushing Impact 스트라타젬의 대상으로 지정할 수 있습니다. 그렇게 했다면 이 사용의 CP 비용이 1 감소합니다. 또한 이 사용으로 인해 이 단계에 다른 유닛을 대상으로 해당 스트라타젬을 사용하는 것이 제한되지 않습니다.",
    "codex adept":"이 유닛에는 강습 독트린, 데바스테이터 독트린, 전술 독트린이 모두 활성화됩니다.",
    "master tactician":"내 이동 단계에 이 모델에서 9인치 이내에 있고 이 모델에게 보이는 아군 아뎁투스 아스타르테스 유닛 하나와 전투 독트린 하나를 선택할 수 있습니다. 선택한 독트린은 다음 내 지휘 단계가 시작될 때까지 그 유닛에 활성화됩니다.",
    "thunderhawk insertion":"전투 대형 선언 단계에 아군 그라비스, 포보스 또는 택티쿠스 유닛 하나를 선택할 수 있습니다. 선택한 유닛은 심층 강습(Deep Strike) 능력을 얻습니다.",
    "primarch of the xiii (aura)":"이 유닛에서 6인치 이내에 있는 아군 아뎁투스 아스타르테스 유닛의 공격은 명중 굴림 결과 1과 운드 굴림 결과 1을 다시 굴릴 수 있습니다.",
    "leader of astartes":"이 유닛이 아군 아뎁투스 아스타르테스 인팬트리 유닛에서 3인치 이내에 있는 동안 은밀한 단독 행동(Lone Operative) 능력을 가집니다.",
    "strategium command":"양측 플레이어가 군대 배치를 마쳤을 때 아군 아뎁투스 아스타르테스 유닛을 최대 3개까지 재배치할 수 있습니다. 이때 전략 예비대에 이미 몇 개의 유닛이 있든 관계없이 해당 유닛들을 전략 예비대로 배치할 수 있습니다.",
    "supreme commander":"이 모델을 아미에 편성했다면 반드시 이 모델을 워로드로 지정해야 합니다.",
    "blessings of the omnissiah":"내 이동 단계에서 이 유닛이 이동을 시작하거나 마칠 때, 이 모델에서 3인치 이내에 있는 아군 아뎁투스 아스타르테스 차량 모델 하나를 선택할 수 있습니다. 선택한 차량 모델은 운드 D3을 회복합니다. 또한 다음 내 이동 단계가 시작될 때까지 그 차량 모델의 공격은 명중 굴림과 운드 굴림에 적용되는 수정치를 무시할 수 있습니다.",
    "bladeguard (once per turn, per unit)":"전투 단계에 이 유닛이 싸우도록 선택되거나 적 유닛이 이 유닛을 공격 대상으로 선택했을 때, 다음 중 하나를 선택할 수 있습니다. 이 유닛의 근접 공격 명중 굴림에 +1을 더합니다. 또는 이 유닛을 대상으로 하는 공격의 명중 굴림에 -1을 적용합니다. 이 능력은 유닛당 턴마다 한 번 사용할 수 있습니다.",
    "terminatus assault":"이 유닛은 돌격 굴림을 다시 굴릴 수 있습니다. 이 유닛이 돌격 이동을 마친 뒤, 이 유닛과 교전 중인 각 적 유닛은 배틀쇼크 굴림을 합니다. 해당 적 유닛이 인류제국 또는 카오스 유닛이 아니라면 그 굴림에 -1을 적용합니다.",
    "teleport homer":"전투 시작 시 이 유닛의 텔레포트 호머 토큰 하나를 전장에 배치할 수 있습니다. 이 유닛을 신속 투입(Rapid Ingress) 스트라타젬의 대상으로 지정할 때 그 토큰을 사용할 수 있습니다. 사용하면 해당 스트라타젬의 CP 비용이 1 감소하지만, 이 유닛은 토큰에서 3인치 이내이면서 적 유닛에서 8인치 밖에 배치되어야 합니다. 그 후 토큰을 제거합니다. 적 유닛이 토큰에서 1인치 이내에서 이동을 마쳐도 토큰을 제거합니다.",
    "death to the alien":"이 유닛이 공격할 때 다음 중 하나를 선택할 수 있습니다. 명중 굴림 결과 1을 다시 굴립니다. 또는 공격 대상에게 인류제국과 카오스 키워드가 모두 없다면 명중 굴림을 다시 굴립니다.",
    "storm shield":"이 모델은 무적 방어 4+ (InSv 4+)를 가집니다.",
    "total obliteration":"이 유닛의 원거리 공격은 피해 굴림을 다시 굴릴 수 있습니다.",
    "flexible asset":"이 유닛이 전진 이동 또는 후퇴 이동을 하도록 선택되더라도, 그 이동 때문에 액션을 시작할 자격을 잃지 않습니다.",
    "targeted intercession":"이 턴에 이 유닛이 돌격 이동을 했다면, 이 유닛의 근접 공격은 S가 1 높아지고 AP가 1 개선됩니다.",
    "tactical mainstay":"이 유닛은 교전 중이거나 전투 충격 상태여도 액션을 시작할 수 있습니다. 이 유닛이 액션을 시작해도 사격할 자격을 잃지 않습니다.",
    "close-quarters firestorm":"이 유닛에서 9인치 이내에 있는 적 유닛을 대상으로 하는 이 유닛의 공격은 S가 1 높아집니다.",
    "overlapping destruction":"내 사격 단계에 적 유닛 하나를 선택할 수 있습니다. 그 적 유닛을 대상으로 하는 이 유닛의 헤비 볼터 무기는 폭발 1(Blast 1) 능력을 가집니다."
};
function translateRulesText(profileName,text="",identity={}){
  const key=textKey(profileName);
  const reviewedSourceChecks={
    "damaged":/\bDAMAGED\s+24\.39\b.*Damaged\s+X.*remaining wounds are equal to or less than X.*attacks have -1 to hit rolls/is,
    "deadly demise":/\bDEADLY DEMISE\s+24\.08\b.*Deadly Demise\s+X.*emergency disembark moves.*On a 6.*each unit within 6.*mortal wounds denoted by X/is,
    "librarian (psyker level 1)":/psychic abilities listed in the Psychic Abilities section/i,
    "psychic hood (psychic)":/Feel No Pain 4\+ against psychic attacks/i,
    "veil of time (psychic level 1)":/selected to make an advance move.*not battle-shocked.*psychic roll.*advance roll to a 6/is,
    "force dome (psychic level 1)":/Movement phase.*not battle-shocked.*psychic roll.*4\+ InSv.*next turn/is,
    "brutalis charge (once per phase, per unit)":/Crushing Impact stratagem.*regardless of any other uses.*-1 CP.*other units this phase/is,
    "codex adept":/assault doctrine.*devastator doctrine.*tactical doctrine/is,
    "master tactician":/visible friendly.*within 9.*combat doctrine/is,
    "thunderhawk insertion":/Declare Battle Formations step.*Gravis\/Phobos\/Tacticus/is,
    "primarch of the xiii (aura)":/within 6.*Re-roll hit rolls of 1.*Re-roll wound rolls of 1/is,
    "leader of astartes":/within 3.*Adeptus Astartes Infantry.*Lone Operative/is,
    "strategium command":/deployed their armies.*redeploy up to three.*strategic reserves/is,
    "supreme commander":/must be your\s+WARLORD/i,
    "blessings of the omnissiah":/heals\s+D3\s+wounds/i,
    "bladeguard (once per turn, per unit)":/selected to fight.*enemy unit targets/is,
    "terminatus assault":/re-roll charge rolls.*battle-shock roll/is,
    "teleport homer":/Teleport Homer token.*Rapid Ingress/is,
    "death to the alien":/re-roll hit rolls of 1.*IMPERIUM/is,
    "storm shield":/4\+\s+InSv/i,
    "total obliteration":/ranged attacks can re-roll damage rolls/i,
    "flexible asset":/advance\/fall-back move.*start an action/is,
    "targeted intercession":/made a charge move this turn.*melee attacks have \+1 S and AP/is,
    "tactical mainstay":/Being engaged\/battle-shocked.*eligible to start an action.*eligible to shoot/is,
    "close-quarters firestorm":/attacks that target an enemy unit within 9.*have \+1 S/is,
    "overlapping destruction":/Shooting phase.*select one enemy unit.*Heavy Bolter weapons.*\[Blast 1\]/is
  };
  if(reviewedRuleText[key]&&reviewedSourceChecks[key]?.test(text))return correctRuleStatTranslation(text,reviewedRuleText[key]);
  const approvedById=approvedRuleTranslation(profileName,text,identity);if(approvedById)return correctRuleStatTranslation(text,approvedById);
  const approvedV2=v2RuleTranslations.get(ruleFeedKey(profileName,text));if(approvedV2)return correctRuleStatTranslation(text,approvedV2);
  const savedDraft=v2DraftRuleTranslations.get(ruleFeedKey(profileName,text));if(savedDraft)return correctRuleStatTranslation(text,savedDraft);
  if(key==="leader"&&text.includes("VICTRIX HONOUR GUARD"))return "이 모델은 다음 유닛에 합류할 수 있습니다: 강습 인터세서 분대, 강습 분대, 블레이드가드 베테랑 분대, 커맨드 분대, 컴퍼니 히어로즈, 헬블래스터 분대, 인페르누스 분대, 인터세서 분대, 스턴가드 베테랑 분대, 뱅가드 베테랑 분대, 빅트릭스 의장대, 울트라마르의 수호자.";
  if(key==="support")return "이 모델은 다음 유닛에 합류할 수 있습니다: 강습 인터세서 분대, 강습 분대, 블레이드가드 베테랑 분대, 커맨드 분대, 컴퍼니 히어로즈, 크루세이더 분대, 데스워치 베테랑, 데키무스 킬팀, 포르티스 킬팀, 헬블래스터 분대, 인페르누스 분대, 이너 서클 컴패니언, 인터세서 분대, 스턴가드 베테랑 분대, 소드 브레스런 분대, 택티컬 분대, 뱅가드 베테랑 분대.";
  const exact=abilityTextTranslations.get(key);if(exact)return correctRuleStatTranslation(text,exact);
  const clean=text.replace(/\*\*\^\^([^\^]+)\^\^\*\*/g,"$1").replace(/\^\^([^\^]+)\^\^/g,"$1");return correctRuleStatTranslation(text,translateTerms(clean));
}
function keywordInfo(raw=""){
  const source=keywordText(raw),clean=source.replace(/\*\*/g,"").replace(/[\[\]]/g,"").replace(/\u00a0/g," ").trim(),key=textKey(clean),canonicalKey=textKey(clean.replace(/\s*\(([^()]*)\)\s*/g,(_,inside)=>textKey(inside)===textKey(clean.split("(")[0])?"":" "+inside).trim());
  const englishSuffix=clean.match(/\(([^()]*[A-Za-z][^()]*)\)\s*$/);
  if(englishSuffix){const info=keywordInfo(englishSuffix[1]);if(info)return info;}
  if(/^심층\s*강습$/.test(clean))return keywordInfo("Deep Strike");
  // Translation variants are resolved only as whole keyword names, not prose.
  const aliases=[[/^(?:지속적인 타격|지속 타격|지속 피해|지속 공격|연타)(?=\s*\d)/,"지속 명중"],[/^(?:정밀도|정밀 공격|정밀 사격|정밀)$/,"Precision"],[/^파괴적인 상처/,"치명적인 상처"],[/^(?:치명타|살상타)(?=\s*[:：]|$)/,"치명타 명중"],[/^(?:신속 사격|래피드 파이어)$/,"Rapid Fire"],[/^커버 무시$/,"Ignores Cover"],[/^(?:침투|인필트레이터)$/,"Infiltrators"],[/^(?:간접 사격|인디렉트 파이어)$/,"Indirect Fire"],[/^비히클$/,"차량"]];
  let canonical=clean;for(const [pattern,replacement] of aliases)canonical=canonical.replace(pattern,replacement);
  canonical=canonical.replace(/비히클/g,"차량");
  if(canonical!==clean)return keywordInfo(canonical);
  if(["librarius","librarius psyker","librarius ability"].includes(canonicalKey)||/\blibrarius\b/i.test(clean))return {key:"librarius",ko:"리브라리우스",en:"Librarius",description:"아뎁투스 아스타르테스 PSYKER 유닛은 데이터시트에 표시된 사이커 레벨만큼 매 배틀 라운드에 사이킥 능력을 사용할 수 있습니다. 사용하는 능력들의 사이킥 레벨 합계는 해당 유닛의 사이커 레벨을 넘을 수 없습니다."};
  const devastatingCondition=clean.match(/^(?:devastating\s+wounds|치명적인\s*상처)\s*[:：]\s*non[\s\-‐‑‒–—]*([a-z]+(?:\s*\/\s*[a-z]+)*)$/i)||clean.match(/^치명적인\s*상처\s*[:：]?\s*\(?\s*((?:몬스터|차량|보병|기병|야수)(?:\s*\/\s*(?:몬스터|차량|보병|기병|야수))*)\s*제외\s*\)?$/);
  if(devastatingCondition){const englishTargets={monster:"몬스터",vehicle:"차량",infantry:"보병",mounted:"기병",beast:"야수"},koreanTargets={몬스터:"MONSTER",차량:"VEHICLE",보병:"INFANTRY",기병:"MOUNTED",야수:"BEAST"},targets=devastatingCondition[1].split("/").map(x=>x.trim()),localized=/[가-힣]/.test(targets[0]),targetKo=targets.map(x=>localized?x:(englishTargets[textKey(x)]||x)).join("/"),targetEn=targets.map(x=>localized?(koreanTargets[x]||x):x.toUpperCase()).join("/");return {key:`devastating wounds: non-${targetEn}`,ko:`치명적인 상처 (${targetKo} 제외)`,en:`Devastating Wounds: non-${targetEn}`,description:`치명 운드를 기록하면 대상은 이 공격의 피해를 방어 굴림으로 막을 수 없습니다. 대상 유닛에 ${targetKo} 키워드가 하나도 없을 때만 적용됩니다.`};}
  const conditionalHits=clean.match(/^(lethal\s+hits|sustained\s+hits\s*\d+)\s*[:：]\s*(non[\s\-‐‑‒–—]*)?([a-z]+(?:\s*\/\s*[a-z]+)*)$/i),localizedConditionalHits=clean.match(/^(치명타\s*명중|지속\s*명중\s*(\d+))\s*[:：]?\s*(?:\(\s*)?((?:몬스터|차량|보병|기병|야수)(?:\s*\/\s*(?:몬스터|차량|보병|기병|야수))*)\s*(제외)?\s*\)?$/);
  if(conditionalHits||localizedConditionalHits){const englishTargets={monster:"몬스터",vehicle:"차량",infantry:"보병",mounted:"기병",beast:"야수"},koreanTargets={몬스터:"MONSTER",차량:"VEHICLE",보병:"INFANTRY",기병:"MOUNTED",야수:"BEAST"},isLocalized=Boolean(localizedConditionalHits),base=isLocalized?(localizedConditionalHits[1].startsWith("지속")?`Sustained Hits ${localizedConditionalHits[2]}`:"Lethal Hits"):conditionalHits[1].replace(/\s+/g," ").trim(),targets=(isLocalized?localizedConditionalHits[3].split("/").map(x=>x.trim()):conditionalHits[3].split("/").map(x=>x.trim())),excluded=isLocalized?Boolean(localizedConditionalHits[4]):Boolean(conditionalHits[2]),targetKo=targets.map(x=>isLocalized?x:(englishTargets[textKey(x)]||translateTerms(x.charAt(0)+x.slice(1).toLowerCase()))).join("/"),targetEn=targets.map(x=>isLocalized?(koreanTargets[x]||x.toUpperCase()):x.toUpperCase()).join("/"),sustainedBase=base.match(/^sustained\s+hits\s*(\d+)$/i),isLethal=/^lethal\s+hits$/i.test(base),label=isLethal?"치명타 명중":`지속 명중 ${sustainedBase?.[1]||""}`.trim(),effect=isLethal?"치명 명중을 기록하면 해당 공격은 운드 굴림 없이 자동으로 운드를 입힙니다.":`치명 명중을 기록할 때마다 추가 명중 ${sustainedBase?.[1]||"1"}회를 얻습니다.`,condition=excluded?`${targetKo} 제외`:`${targetKo} 대상`,englishCondition=excluded?`non-${targetEn}`:targetEn;return {key:clean,ko:`${label} (${condition})`,en:`${base}: ${englishCondition}`,description:`${effect} ${excluded?`대상 유닛에 ${targetKo} 키워드가 하나도 없을 때만 적용됩니다.`:`대상 유닛에 ${targetKo} 키워드가 있을 때 적용됩니다.`}`};}
  const sustained=clean.match(/^sustained\s+hits\s*(\d+)$/i)||key.match(/^sustainedhits(\d+)$/i);
  if(sustained){const n=sustained[1];return {key:`sustained hits ${n}`,ko:`지속 명중 ${n}`,en:`Sustained Hits ${n}`,description:`치명 명중을 기록할 때마다 추가 명중 ${n}회를 얻습니다.`};}
  const korean=clean.match(/^지속\s*명중\s*(\d+)$/);
  if(korean){const n=korean[1];return {key:`sustained hits ${n}`,ko:`지속 명중 ${n}`,en:`Sustained Hits ${n}`,description:`치명 명중을 기록할 때마다 추가 명중 ${n}회를 얻습니다.`};}
  const blast=clean.match(/^(?:blast|폭발)\s*(\d+)$/i);
  if(blast){const n=blast[1];return {key:`blast ${n}`,ko:`폭발 ${n}`,en:`Blast ${n}`,description:`대상 유닛의 모델 5개마다 이 무기의 공격 주사위를 ${n}개 추가합니다(소수점 이하는 버림). 아군 유닛과 교전 중인 적 유닛은 이 무기의 대상으로 선택할 수 없습니다.`};}
  const rapidFire=clean.match(/^(?:rapid\s*fire|속사)\s*(\d+)$/i);
  if(rapidFire){const n=rapidFire[1];return {key:`rapid fire ${n}`,ko:`속사 ${n}`,en:`Rapid Fire ${n}`,description:`대상이 이 무기의 사거리 절반 이내에 있으면 공격 주사위를 ${n}개 추가합니다.`};}
  const melta=clean.match(/^(?:melta|멜타)\s*(\d+)$/i);
  if(melta){const n=melta[1];return {key:`melta ${n}`,ko:`멜타 ${n}`,en:`Melta ${n}`,description:`대상이 이 무기의 사거리 절반 이내에 있으면 이 공격을 해결하는 동안 무기의 피해(D)에 ${n}을 더합니다.`};}
  if(/^(?:psychic|사이킥)$/i.test(clean))return {key:"psychic",ko:"사이킥",en:"Psychic",description:"사이킥 공격을 식별하는 키워드입니다. 사이킥 공격에만 적용되는 방어 능력은 해당 공격을 받을 때만 적용합니다."};
  const fnp=clean.match(/^(?:feel\s+no\s+pain|고통\s*경감)\s*\(?\s*(\d+)\s*\+?\s*\)?$/i);
  if(fnp){const n=fnp[1];return {key:`feel no pain ${n}+`,ko:`고통 경감 ${n}+`,en:`Feel No Pain ${n}+`,description:`이 능력이 있는 모델이 운드를 잃을 때마다 D6을 굴립니다. ${n}+가 나오면 그 운드를 잃지 않습니다.`};}
  const scouts=clean.match(/^(?:scouts|스카웃|정찰)\s*(\d+)\s*(?:인치|[”’\u201d\u2019\u2033\u2032\"])?$/i);
  if(scouts){const n=scouts[1];return {key:`scouts ${n}`,ko:`스카웃 ${n}인치`,en:`Scouts ${n}\"`,description:`모든 모델이 이 능력을 가진 유닛은 첫 턴 시작 전에 최대 ${n}인치 이동할 수 있습니다. 아군 수송차량에 탑승 중이면 차량이 대신 이동할 수 있습니다.`};}
  const anti=clean.match(/^anti[\s\-‐‑‒–—]*([a-z][a-z /-]*?)\s*(\d+)\s*\+?$/i);
  const antiNonVehicle=clean.match(/^anti[\s\-‐‑‒–—]*non[\s\-‐‑‒–—]*vehicle\s*(\d+)\s*\+?$/i)||clean.match(/^안티\s*비차량\s*(\d+)\s*\+?$/);
  if(antiNonVehicle){const n=antiNonVehicle[1];return {key:`anti-non-vehicle ${n}`,ko:`안티 비차량 ${n}+`,en:`Anti-non-Vehicle ${n}+`,description:`대상 유닛에 Vehicle 키워드가 없으면, 수정하지 않은 운드 굴림 ${n}+는 치명 운드로 간주됩니다.`};}
  if(anti){const targets=anti[1].split("/").map(x=>x.trim().replace(/\s+/g," ")),n=anti[2],translatedTargets=targets.map(target=>{const base=keyGlossary.get(`anti-${target.toLowerCase()}`);return base?.ko?.replace(/^안티\s*/,"")||translateTerms(target);}),targetKo=translatedTargets.join("/");return {key:`anti-${targets.map(x=>x.toLowerCase()).join("/")} ${n}`,ko:`안티 ${targetKo} ${n}+`,en:`Anti-${targets.join("/")} ${n}+`,description:`대상 유닛에 ${targets.join(" 또는 ")} 키워드 중 하나 이상이 있으면, 수정하지 않은 운드 굴림 ${n}+는 치명 운드로 간주됩니다.`};}
  for(const [k,v] of keyGlossary)if(key===textKey(k)||key===textKey(v.ko))return {key:k,...v};
  const rule=abilityTextTranslations.get(key);
  if(rule){const original=[...abilityTranslations.keys()].find(x=>textKey(x)===key)||clean;return {key:original,ko:abilityTranslations.get(original)||translateTerms(original),en:original,description:rule};}
  const sourceDescription=sourceDescriptionFor(clean);
  if(sourceDescription)return {key:clean,ko:v2LabelTranslations.get(textKey(clean))||translations.get(clean)||abilityTranslations.get(clean)||clean,en:clean,description:v2RuleTranslations.get(ruleFeedKey(clean,sourceDescription))||`공개 데이터 설명 (영문 원문): ${sourceDescription}`};
  const namedUnit=(db?.units||[]).find(unit=>textKey(unit.name||"")===key||textKey(unit.nameKo||"")===key);
  if(namedUnit)return {key:clean,ko:namedUnit.nameKo||tr(namedUnit.name),en:namedUnit.name||clean,description:"이 유닛을 식별하는 데이터시트 키워드입니다. 별도의 공통 규칙 효과는 없으며, 이 이름을 지정한 능력이나 스트라타젬의 적용 대상을 확인할 때 사용합니다."};
  return null;
}
function renderKeywordButton(raw,bracketed=false){
  const source=keywordText(raw),info=keywordInfo(source),translated=tr(source),display=info?`${info.ko} (${info.en})`:translated!==source?`${translated} (${source})`:source;
  return `<button type="button" class="keyword-chip" data-keyword="${escapeHtml(info?.key||source)}">${bracketed?"[":""}${escapeHtml(display)}${bracketed?"]":""}</button>`;
}
function keywordText(raw=""){if(typeof raw==="string")return raw;if(raw&&typeof raw==="object")return String(raw.label??raw.name??raw.keyword??raw.text??fortykdcKeywordLabel(raw)??"");return String(raw??"");}
function linkBareNumericKeywords(source,tokens){
  return source.replace(/(^|[^\p{L}\p{N}\uE000-\uF8FF])((?:고통\s*경감|Feel\s+No\s+Pain)\s*\d+\s*\+|(?:지속\s*명중|연타|Sustained\s+Hits|폭발|Blast|속사|Rapid\s*Fire|멜타|Melta)\s*\d+|(?:Scouts|스카웃|정찰)\s*\d+\s*(?:인치|["″])|치명타\s*명중|살상타|Lethal\s+Hits|치명적인\s*상처|Devastating\s+Wounds|정밀\s*타격|정밀|Precision|선제\s*공격|Fights\s+First|엄폐\s*무시|Ignores\s+Cover|쌍연결|Twin-linked|분사|Torrent|근접\s*사격|Close-Quarters|침투|인필트레이터|Infiltrators|간접\s*사격|인디렉트\s*파이어|Indirect\s+Fire|폭발물|Explosives|연막|Smoke|배틀쇼크\s*(?:굴림|단계)|Battle-shock\s+(?:roll|step|test)|사이킥|Psychic|심층\s*강습\s*\(\s*Deep\s+Strike\s*\)|심층\s*강습|Deep\s+Strike)(?![A-Za-z0-9])/giu,(match,before,word)=>{
    if(!keywordInfo(word))return match;
    const token=tokens.push(renderKeywordButton(word))-1;
    return `${before}\uE000${token}\uE001`;
  });
}
function unitWoundMax(data,count){const wounds=(data.profiles||[]).flatMap(p=>p.characteristics||[]).find(x=>x.name==="W")?.value;const perModel=Number.parseInt(wounds,10);return Number.isFinite(perModel)&&perModel>0?perModel*Math.max(1,count):0;}
const woundState=new Map();
function currentWounds(key,max){if(!max)return 0;const value=woundState.has(key)?Math.min(woundState.get(key),max):max;woundState.set(key,value);return value;}
function datasheetRoleLabel(unit){
  const keywords=(unit.keywords||[]).map(value=>String(value).toLowerCase());
  if(keywords.includes("character"))return "11TH / CHARACTER";
  if(keywords.includes("battleline"))return "11TH / BATTLELINE";
  if(keywords.includes("vehicle"))return "11TH / VEHICLE";
  return "11TH / UNIT";
}
function renderDatasheetPortrait(unit){
  const photo=DatasheetImages.unitPhoto(unit);
  if(!photo)return "";
  const name=unit.nameKo||tr(unit.name);
  return `<button type="button" class="datasheet-portrait${/^https?:/.test(photo.src)?" remote-photo":""}" data-unit-photo="${escapeHtml(photo.src)}" data-unit-photo-name="${escapeHtml(name)}" aria-label="${escapeHtml(name)} 모델 사진 확대" title="모델 사진 확대"><img src="${escapeHtml(photo.src)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.datasheet-portrait').remove()"></button>`;
}
function renderWoundControl(key,max,now){
  // 운드 추적은 현재 데이터시트에서 숨겨 둡니다. 필요할 때 이 블록을 다시 사용합니다.
  /*
  return `<div class="wound-control" aria-label="운드 추적기"><button type="button" class="wound-button" data-wound-action="minus" data-wound-key="${escapeHtml(key)}" data-wound-max="${max}" aria-label="운드 감소">−</button><span class="wound-value" data-wound-value="${escapeHtml(key)}">${max?`${now}/${max}`:"—/—"}</span><button type="button" class="wound-button" data-wound-action="plus" data-wound-key="${escapeHtml(key)}" data-wound-max="${max}" aria-label="운드 증가">+</button></div>`;
  */
  return "";
}
function unitStatIcon(key){const paths={M:'<path d="M3 12h17M14 5l7 7-7 7"/>',T:'<path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/>',Sv:'<path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="m8 12 2.5 2.5L16 9"/>',W:'<path d="M12 2C9 7 5 11 5 16a7 7 0 0 0 14 0c0-5-4-9-7-14z"/>',LD:'<path d="M4 21V3m1 1h13l-3 4 3 4H5"/>',OC:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',InSv:'<path d="m12 2 2.4 6.5L21 11l-6.6 2.5L12 20l-2.4-6.5L3 11l6.6-2.5z"/>',Range:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>',A:'<path d="M5 20 12 4l7 16M8 14h8"/>',BS:'<path d="M4 18 18 4m-9 0h9v9M4 20h5"/>',WS:'<path d="m5 5 14 14M19 5 5 19M12 3v4m0 10v4"/>',S:'<path d="M17 6a5 5 0 0 0-8-1L5 8l11 8-3 3a5 5 0 0 1-7-1"/>',AP:'<path d="M4 20 20 4M7 4h13v13"/><path d="M4 8V4h4"/>',D:'<path d="M5 19V5h8a7 7 0 0 1 0 14z"/><path d="M9 9h4a3 3 0 0 1 0 6H9z"/>'},assets={M:"Move.svg",T:"Toughness.svg",Sv:"Save.svg",W:"Wounds.svg",LD:"Leadership.svg",Range:"Range.svg",A:"Attacks.svg",BS:"BallisticSkill.svg",WS:"WeaponSkill.svg",S:"Strength.svg",AP:"ArmourPenetration.svg",D:"Damage.svg"},fallback=`<svg class="stat-icon stat-icon-fallback" viewBox="0 0 24 24" aria-hidden="true">${paths[key]||paths.T}</svg>`;if(!assets[key])return fallback;const src=`https://cdn.jsdelivr.net/gh/Locequen/40k-Data-Card@master/src/svg/${assets[key]}`;return `<span class="stat-icon-wrap"><img class="stat-icon stat-icon-asset" src="${src}" alt="" loading="lazy" decoding="async" onerror="this.remove();this.nextElementSibling.style.display='block'">${fallback}</span>`;}
function renderUnitSummary(data){const aliases={M:["M","Move"],T:["T","Toughness"],Sv:["Sv","SV","Save"],W:["W","Wounds"],LD:["LD","Leadership"],OC:["OC","Objective Control"],InSv:["InSv","InvSv","Invulnerable Save"]};const p=(data.profiles||[]).find(x=>["unit","model"].includes((x.typeName||"").toLowerCase())&&(x.characteristics||[]).some(c=>Object.values(aliases).flat().includes(c.name)));if(!p)return "";const chars=p.characteristics||[],wanted=["M","T","Sv","W","LD","OC","InSv"].filter(k=>chars.some(c=>aliases[k].includes(c.name)&&c.value!=null&&!/^(?:|[-–—])$/.test(String(c.value).trim())));return `<div class="card-stat-summary"><span class="summary-label">유닛 능력치</span>${wanted.map(k=>{const c=chars.find(x=>aliases[k].includes(x.name)&&x.value!=null&&!/^(?:|[-–—])$/.test(String(x.value).trim())),ko=statTranslations.get(k)||k,english=c.name,changed=c.enhancementOriginal;return `<span class="stat-pill ${changed?"enhanced-stat":""}"><b>${escapeHtml(ko)} <span>(${escapeHtml(english)})</span></b><span class="stat-pill-value">${unitStatIcon(k)}${changed?`<del>${escapeHtml(changed)}</del>`:""}<strong>${escapeHtml(c.value)}</strong>${c.enhancementConditional?`<small>조건부</small>`:""}</span></span>`}).join("")}</div>`;}
const chapterRuleRequirements=new Map([
  ["Templar Vows","blacktemplars"],["Faith-Fuelled Resolve","blacktemplars"],
  ["Legacy of the Angel","bloodangels"],["Wrath of Angels","bloodangels"],["Sanguinius' Fury","bloodangels"],
  ["The Great Wolf Watches","spacewolves"],["Legendary Slayers","spacewolves"],["Master of Wolves","spacewolves"],
  ["Vowed Target","darkangels"],["Black-winged Vigilance","darkangels"],["Vulkan's Quest","salamanders"],["Mastered Doctrines","ultramarines"],
  ["Adaptive Defence","imperialfists"],["Storm-Swift Onslaught","whitescars"],["Masters of Shadow","ravenguard"]
].map(([name,chapter])=>[norm(name),chapter]));
function ruleAppliesToRoster(rule,meta={},unit=null){
  const name=typeof rule==="string"?rule:rule?.name||rule?.baseName||"",key=norm(name),faction=norm(meta?.faction||"");
  if(key==="newrule")return false;
  const chapter=chapterRuleRequirements.get(key);
  if(chapter&&!faction.includes(chapter))return false;
  const source=String(typeof rule==="string"?"":rule?.description||"").replace(/<[^>]*>/g," ");
  const armyRestriction=source.match(/\brestrictions?\s*:\s*your\s+army\s+can\s+include\s+(.+?)\s+units\b/i),requiredChapter=norm(armyRestriction?.[1]||"");
  if(["ultramarines","bloodangels","darkangels","blacktemplars","spacewolves","deathwatch","imperialfists","ironhands","ravenguard","salamanders","whitescars"].includes(requiredChapter)&&!faction.includes(requiredChapter))return false;
  const requiredRosterUnit=source.replace(/\*\*|\^\^/g,"").match(/^\s*if\s+your\s+army\s+includes\s+(?:a|an)\s+(.+?)\s+unit\b/i);
  if(requiredRosterUnit&&Array.isArray(meta?.rosterUnits)&&!meta.rosterUnits.some(item=>norm(item.rosterName||item.name||"")===norm(requiredRosterUnit[1])))return false;
  const selectedDetachments=rosterDetachmentNameCandidates(meta?.detachment||"");
  const selectedDetachmentMatches=name=>selectedDetachments.some(selected=>detachmentNameMatches(selected,name));
  if(key==="missiontactics"&&!selectedDetachmentMatches("Deathwatch Support"))return false;
  const targetKeywords={"legacyoftheangel":["character"],"missiontactics":["killteam"],"blackwingedvigilance":["ravenwing","fly"]}[key];
  if(targetKeywords&&unit?.keywords?.length){const keywords=(unit.keywords||[]).map(norm);if(!targetKeywords.every(target=>keywords.some(keyword=>keyword===target||keyword.endsWith(target))))return false;}
  const owners=(typeof factionDetachmentCatalog!=="undefined"?factionDetachmentCatalog:[]).filter(entry=>(entry.rules||[]).some(item=>norm(localizedRuleValue(item.name,"en")||item.name||"")===key));
  if(owners.length&&!owners.some(entry=>{
    const ownerFaction=norm(entry.faction||entry.sourceFaction||"");
    const factionAllowed=!ownerFaction||ownerFaction==="adeptusastartes"||faction.includes(ownerFaction);
    return factionAllowed&&selectedDetachmentMatches(entry.detachment||localizedRuleValue(entry.name,"en"));
  }))return false;
  return true;
}
const assistantPhases=["전투 전 > 배치","전투 > 라운드 시작","전투 > 어느 단계든","전투 > 지휘","전투 > 이동","전투 > 사격","전투 > 돌격","전투 > 타격","전투 > 공격 공통","전투 > 전투 충격","전투 > 피격·운드 처리","전투 > 파괴 시","전투 > 목표·종료","전투 > 지속 효과","전투 > 추가 확인"];
let quickAssistantPhase="";
const GAME_TRACKER_KEY="40k-game-tracker-v1";
function readGameTracker(){try{const value=JSON.parse(localStorage.getItem(GAME_TRACKER_KEY)||"{}");return {mission:value.mission||"",missionDeck:value.missionDeck||"",deployment:value.deployment||"",ownDisposition:value.ownDisposition||"",opponentDisposition:value.opponentDisposition||"",primary:value.primary||"",secondary:value.secondary||"",rounds:Array.from({length:5},(_,i)=>({us:Number(value.rounds?.[i]?.us)||0,them:Number(value.rounds?.[i]?.them)||0}))};}catch{return {mission:"",missionDeck:"",deployment:"",ownDisposition:"",opponentDisposition:"",primary:"",secondary:"",rounds:Array.from({length:5},()=>({us:0,them:0}))};}}
function writeGameTracker(state){try{localStorage.setItem(GAME_TRACKER_KEY,JSON.stringify(state));}catch{}}
function renderGameTracker(meta){const state=readGameTracker(),mission=state.mission||meta.mission||"",ownDisposition=state.ownDisposition||meta.disposition||"",usTotal=state.rounds.reduce((sum,r)=>sum+r.us,0),themTotal=state.rounds.reduce((sum,r)=>sum+r.them,0),field=(key,label,value,placeholder="")=>`<label class="game-field"><span>${label}</span><input type="text" data-game-field="${key}" value="${escapeHtml(value)}" placeholder="${placeholder}"></label>`;return `<section class="game-tracker" aria-label="미션 및 점수 기록"><div class="game-tracker-heading"><div><p class="eyebrow">BATTLE JOURNAL</p><h3>미션 · 라운드 점수</h3></div><button type="button" class="quiet" data-reset-game>새 게임</button></div><div class="game-mission-grid">${field("mission","미션",mission,"미션 이름 입력")}<label class="game-field"><span>미션 덱</span><select data-game-field="missionDeck"><option value="" ${state.missionDeck!=="challenger"?"selected":""}>사용 안 함</option><option value="challenger" ${state.missionDeck==="challenger"?"selected":""}>Chapter Approved 2025–26 · Challenger</option></select></label>${field("deployment","배치",state.deployment,"배치 방식")}${field("ownDisposition","내 군대 전술",ownDisposition,"예: 점령과 유지")}${field("opponentDisposition","상대 전술",state.opponentDisposition,"상대 로스터에서 입력")}${field("primary","주요 임무",state.primary,"주요 임무 이름")}${field("secondary","보조 임무",state.secondary,"보조 임무 이름")}</div><div class="score-table-wrap"><table class="score-table"><thead><tr><th>라운드</th><th>내 점수</th><th>상대 점수</th></tr></thead><tbody>${state.rounds.map((round,i)=>`<tr><th>${i+1}라운드</th><td><input type="number" min="0" max="99" step="1" inputmode="numeric" data-round-score="${i}" data-player="us" value="${round.us}" aria-label="${i+1}라운드 내 점수"></td><td><input type="number" min="0" max="99" step="1" inputmode="numeric" data-round-score="${i}" data-player="them" value="${round.them}" aria-label="${i+1}라운드 상대 점수"></td></tr>`).join("")}<tr class="score-total"><th>합계</th><td data-score-total="us">${usTotal}</td><td data-score-total="them">${themTotal}</td></tr></tbody></table></div><p class="game-tracker-note">점수와 임무 이름은 이 브라우저에 저장됩니다. Challenger 덱을 선택하면 해당 스트라타젬이 별도 목록에 표시됩니다.</p></section>`;}
function classifyAssistantRule(name,description,typeName=""){
  const n=norm(name),t=norm(description),type=norm(typeName);
  if(t.includes("atthestartofthebattleround")||t.includes("atthestartofthefirstbattleround"))return "전투 > 라운드 시작";
  if(n.startsWith("scouts")||n==="infiltrators"||n==="deepstrike"||t.includes("beforethebattle")||t.includes("duringdeployment")||t.includes("declarebattleformations")||t.includes("atthestartofthebattle")||t.includes("thisunithasdeepstrike")||t.includes("thisunithasscouts")||t.includes("whenthisunitissetup")||t.includes("redeploy"))return "전투 전 > 배치";
  if(t.includes("atthestartofanyphase")||t.includes("atthestartofeachphase")||t.includes("whenyoutargetthisunitwithastratagem"))return "전투 > 어느 단계든";
  if(t.includes("commandphase"))return "전투 > 지휘";
  if(n.includes("advance")||t.includes("advancemove")||t.includes("advanceroll")||t.includes("fallbackmove")||t.includes("ingressmove")||t.includes("movementphase")||t.includes("thisunitmakesamove"))return "전투 > 이동";
  if(n.includes("charge")||t.includes("chargephase")||t.includes("chargemove")||t.includes("chargemovement")||t.includes("chargeroll")||t.includes("heroicintervention"))return "전투 > 돌격";
  if(type.includes("rangedweapon")||type.includes("rangedweapons"))return "전투 > 사격";
  if(type.includes("meleeweapon")||type.includes("meleeweapons"))return "전투 > 타격";
  if(n.includes("battleshock")||t.includes("battleshockphase")||t.includes("battleshocktest")||t.includes("leadershiproll"))return "전투 > 전투 충격";
  if(n==="deadlydemise"||/(?:thismodel|thisunit|bearer|modelinthisunit).{0,45}(?:is)?destroyed|destroyed.{0,35}(?:thismodel|thisunit|bearer)/.test(t))return "전투 > 파괴 시";
  if(n.includes("feelnopain")||/feelnopain|(?:thisunit|thismodel|thebearer).{0,35}(?:losesawound|isselectedas(?:the|a)target|istargeted|issubjecttoanattack)|(?:attack|wound|damage)(?:is)?allocatedto(?:thisunit|thismodel|thebearer)|attacksallocatedto(?:thisunit|thismodel)|(?:attacks?that|enemyunit)(?:.{0,30})?target(?:s)?thisunit|attackismadeagainst(?:thisunit|thismodel)|savingthrow/.test(t)||t.includes("smokescreenstratagem"))return "전투 > 피격·운드 처리";
  if(t.includes("fightphase")||t.includes("fightfirst")||t.includes("fightlast"))return "전투 > 타격";
  if(t.includes("shootingphase")||t.includes("makesashootingattack"))return "전투 > 사격";
  if(t.includes("rangedattacks")||t.includes("rangedweapons")||t.includes("shootingattacks")||t.includes("selectedtoshoot")||t.includes("fireoverwatch"))return "전투 > 사격";
  if(t.includes("meleeattacks")||t.includes("meleeweapons")||t.includes("selectedtofight")||t.includes("fightsfirst"))return "전투 > 타격";
  if(t.includes("thisunitattacks")||t.includes("thisunitsattacks")||t.includes("thismodelsattacks")||t.includes("thatunitsattacks")||t.includes("attacksbythisunit"))return "전투 > 공격 공통";
  if(n.includes("objective")||t.includes("endofyourturn")||t.includes("controllinganobjective")||t.includes("startanaction"))return "전투 > 목표·종료";
  if(n==="damaged"||n==="loneoperative"||n==="hover"||n==="stealth"||n==="librarius"||/^(?:thisunit|thismodel)has(?:a|an)?(?:\d+)?(?:w|t|oc|insv|stealth|loneoperative|fightsfirst|deepstrike|mobile)/.test(t)||t.includes("hasloneoperative")||t.includes("hasstealth")||t.includes("has1oc")||t.includes("have1oc")||t.includes("transportcapacity")||t.includes("psykerlevel")||t.includes("doctrine")||t.includes("detectionrange"))return "전투 > 지속 효과";
  return "전투 > 추가 확인";
}
function isRosterAttachmentInfo(name,description=""){
  const key=norm(name),text=norm(description);
  if(["leader","support","attachedunits","attachedunit","attachedas"].includes(key))return true;
  return /(?:this|that)modelcanbeattachedto|canbeattachedtothefollowingunits?|canattachto(?:thefollowing)?units?|canattachthis(?:model|unit)to|unitcanbeattachedto|이모델은다음유닛에합류할수있습니다|이유닛은다음유닛에합류할수있습니다|유닛에합류할수있습니다|부착할수있습니다/.test(text);
}
function isRosterConstructionInfo(description=""){
  const text=norm(description);
  return text.includes("mustbeyourwarlord")||text.includes("cannotbeyourwarlord")||text.includes("cannotincludemorethanone")||text.includes("replacethisunitsleaderability");
}
function rosterWideAssistantLabel(description=""){
  const text=norm(description);
  const abilityWide=text.includes("friendly")&&text.includes("unitswiththisability")&&(text.includes("atthestartofyourcommandphase")||text.includes("onceperbattle"));
  const armyScope=text.includes("unitsfromyourarmy")||text.includes("unitsofyourarmy")||text.includes("modelsofyourarmy");
  const armyWide=armyScope&&(text.includes("activeforyourarmy")||text.includes("atthestart")||text.includes("selectone")||text.includes("onceperbattle"));
  return armyWide?"군대 공통":abilityWide?"능력 보유 유닛 공통":"";
}
function phasesForStratagem(stratagem){const phases=Array.isArray(stratagem.phases)?stratagem.phases:[stratagem.phases||""];const timing=norm(`${phases.join(" ")} ${stratagem.when||""} ${stratagem.restrictions||""}`),matches=[];for(const [token,phase] of [["command","전투 > 지휘"],["movement","전투 > 이동"],["shooting","전투 > 사격"],["charge","전투 > 돌격"],["fight","전투 > 타격"],["battleshock","전투 > 전투 충격"]])if(timing.includes(token)&&!matches.includes(phase))matches.push(phase);return matches.length?matches:["전투 > 추가 확인"];}
function makeAssistantTasks(parsed){
  const tasks=[];
  const add=(phase,unit,label,detail,source,identity=source)=>tasks.push({phase,unit,label,detail,source,id:norm(`${phase}|${unit}|${label}|${identity}`)});
  for(const [rosterIndex,rosterUnit] of parsed.units.entries()){
    const found=findDataUnit(rosterUnit.rosterName);if(!found||!found.unit)continue;const d=found.unit,effects=unitRuleEffects(d),baseUnit=tr(d.name),sameName=parsed.units.filter(x=>norm(x.rosterName)===norm(rosterUnit.rosterName)),copyNumber=parsed.units.slice(0,rosterIndex+1).filter(x=>norm(x.rosterName)===norm(rosterUnit.rosterName)).length,unit=sameName.length>1?`${baseUnit} ${copyNumber}`:baseUnit;
    for(const p of d.profiles||[]){
      const chars=p.characteristics||[],desc=chars.find(x=>x.name==="Description")?.value||"",type=p.typeName||"",isWeapon=/weapon/i.test(type),isAbility=!isWeapon&&(/abilit/i.test(type)||Boolean(desc));
      if(isAbility){if(!desc||isRosterAttachmentInfo(p.name,desc)||isRosterConstructionInfo(desc))continue;if(effects.length&&/feel\s+no\s+pain/i.test(`${p.name} ${desc}`))continue;const phase=classifyAssistantRule(p.name,desc,type),translated=translateRulesText(p.name,desc,{id:p.id,file:d.sourceFile,kind:/abilit/i.test(type)?"ability":"profile"}),taskUnit=rosterWideAssistantLabel(desc)||unit;add(phase,taskUnit,profileDisplayName(p),translated||"발동 시점과 조건을 원문에서 확인하세요.",p.name,`${p.name}|${desc}`);}
      else if(type.toLowerCase().includes("unit")||type.toLowerCase().includes("model")){const kws=chars.find(x=>x.name==="Keywords")?.value||"";for(const kw of kws.split(/,\s*/).filter(x=>/scouts|infiltrators|deep strike|feel no pain|invulnerable/i.test(x)&&!(effects.length&&/feel\s+no\s+pain/i.test(x))))add(classifyAssistantRule(kw,kw),unit,kw,keywordInfo(kw)?.description||"이 키워드의 배치 또는 방어 조건을 확인하세요.",kw);}
    }
    for(const ability of d.abilities||[]){const name=ability.name||ability.baseName||"규칙",description=ability.description||sourceDescriptionFor(name);if(!ruleAppliesToRoster(ability,{...parsed.meta,rosterUnits:parsed.units},d)||!description||isRosterAttachmentInfo(name,description)||isRosterConstructionInfo(description))continue;if(effects.length&&/feel\s+no\s+pain/i.test(`${name} ${description}`))continue;const taskUnit=rosterWideAssistantLabel(description)||unit;add(classifyAssistantRule(name,description),taskUnit,profileDisplayName({name,typeName:"Abilities"}),translateRulesText(name,description,{id:ability.targetId,file:d.sourceFile,kind:"ability"}),name,`${name}|${description}`);}
    for(const effect of effects)add("전투 > 피격·운드 처리",unit,effect.title,effect.detail,`effect:${effect.title}`);
  }
  const dedup=new Map();for(const task of tasks)dedup.set(task.id,task);return [...dedup.values()];
}
function renderQuickAssistant(parsed){
  const tasks=makeAssistantTasks(parsed),groups=assistantPhases.map(phase=>[phase,tasks.filter(task=>task.phase===phase)]).filter(([,items])=>items.length);
  if(!groups.length){
    $("quick-assistant-count").textContent="0개 규칙";
    const message=!parsed.units.length?"로스터를 열면 해당 유닛의 전투 규칙을 표시합니다.":db.sourceVersion==="불러오는 중"?"유닛 데이터를 연결하는 중입니다…":"현재 로스터에서 연결된 전투 보조 규칙을 찾지 못했습니다. 데이터 연결 상태를 확인해 주세요.";
    return `<p class="quick-assistant-empty">${message}</p><button type="button" class="quick-assistant-open" data-assistant-jump>전투 보조 화면 열기</button>`;
  }
  if(!groups.some(([phase])=>phase===quickAssistantPhase))quickAssistantPhase=groups[0][0];
  const selected=groups.find(([phase])=>phase===quickAssistantPhase)?.[1]||[];
  $("quick-assistant-count").textContent=`${tasks.length}개 규칙`;
  const tabs=groups.map(([phase,items])=>`<button type="button" class="quick-assistant-phase ${phase===quickAssistantPhase?"active":""}" data-quick-phase="${escapeHtml(phase)}">${escapeHtml(phase.split(" > ").at(-1))}<small>${items.length}</small></button>`).join("");
  const rows=selected.map(task=>{const title=`${task.unit} › ${task.label}`;return `<div class="quick-assistant-row" data-quick-phase-row="${escapeHtml(task.phase)}"><button type="button" class="assistant-detail-trigger quick-assistant-detail" data-assistant-detail-title="${escapeHtml(title)}" data-assistant-detail-text="${escapeHtml(task.detail)}"><b>${escapeHtml(task.unit)} <i>›</i> ${escapeHtml(task.label)}</b><span aria-hidden="true">ⓘ</span></button></div>`;}).join("");
  return `<nav class="quick-assistant-phases" aria-label="전투 단계">${tabs}</nav><div class="quick-assistant-rows">${rows}</div><button type="button" class="quick-assistant-open" data-assistant-jump>전체 전투 보조 열기</button>`;
}
function coreStratagemSourceItems(faction){
  const groups=faction?.detachments||{},valid=items=>(Array.isArray(items)?items:[]).filter(item=>item&&typeof item==="object"&&!item.noCp&&item.name);
  return {
    common:valid(groups["(none)"]).map(item=>({...item,isCore:true})),
    challenger:valid(groups.Challenger).map(item=>({...item,isCore:false,missionDeck:"challenger"}))
  };
}
function isChallengerStratagem(stratagem){return stratagem?.missionDeck==="challenger"||/burstofspeed/.test(norm(`${stratagem?.name||""} ${stratagem?.id||""} ${stratagem?.source?.name||""}`))||/challenger/.test(norm(stratagem?.group||stratagem?.type||""));}
function isChallengerDeckSelected(){return readGameTracker().missionDeck==="challenger";}
function challengerDeckStratagems(){if(!isChallengerDeckSelected())return [];const source=coreStratagems.filter(isChallengerStratagem);return source.length?source:[CHALLENGER_BURST_OF_SPEED];}
function isCommonStratagem(stratagem){return !isChallengerStratagem(stratagem)&&(stratagem?.isCore===true||/^core11-/i.test(String(stratagem?.id||""))||norm(stratagem?.group||"")==="core");}
function factionStratagems(){return coreStratagems.filter(stratagem=>!isChallengerStratagem(stratagem)&&!isCommonStratagem(stratagem)&&stratagem.detachment);}
function rosterDetachmentOptions(value=detachmentLabel(),options=factionDetachmentCatalog){const selected=detachmentLabel(value),exact=options.find(option=>detachmentNameMatches(option.detachment,selected));if(exact)return [exact];const selectedKey=norm(selected);return selectedKey?options.filter(option=>{const nameKey=norm(option.detachment);return nameKey&&selectedKey.includes(nameKey);}):[];}
function isRosterDetachment(name,value=detachmentLabel()){return rosterDetachmentOptions(value).some(option=>detachmentNameMatches(option.detachment,name));}
function selectedDetachmentStratagems(value=detachmentLabel()){
  const options=rosterDetachmentOptions(value);
  return uniqueStratagemItems(factionStratagems().filter(item=>isRosterDetachment(item.detachment,value)||options.some(option=>option.id&&option.id===item.detachmentId)));
}
function rosterFactionLabel(){
  const name=String(currentRosterMeta.faction||"").split(/\s+-\s+/).filter(Boolean).at(-1)||"";
  return name?translateTerms(name)||name:"진영 미설정";
}
function stratagemDetachmentOptions(items=factionStratagems()){
  const groups=new Map();for(const item of items){const faction=localizedRuleValue(item.detachmentFaction||item.detachment_faction,"en")||"팩션 미분류",detachment=localizedRuleValue(item.detachment,"en")||String(item.detachment||"");if(!detachment)continue;if(!groups.has(faction))groups.set(faction,new Map());const entries=groups.get(faction);if(!entries.has(norm(detachment)))entries.set(norm(detachment),detachment);}
  return [...groups].flatMap(([faction,detachments])=>[...detachments.values()].map(detachment=>({faction,detachment}))).sort((a,b)=>a.faction.localeCompare(b.faction)||a.detachment.localeCompare(b.detachment));
}
const stratagemTranslationsById=new Map((window.WARHAMMER_STRATAGEM_TRANSLATIONS?.translations||[]).map(item=>[`${String(window.WARHAMMER_STRATAGEM_TRANSLATIONS?.edition||"")}|${String(item.id||"")}`,item]));const stratagemTranslationsByName=new Map((window.WARHAMMER_STRATAGEM_TRANSLATIONS?.translations||[]).filter(item=>item.source?.name).map(item=>[norm(item.source.name),item]));
function stratagemTranslation(stratagem){return stratagemTranslationsById.get(`${stratEdition}|${String(stratagem?.id||"")}`)||stratagemTranslationsByName.get(norm(stratagem?.name||""))||null;}
function stratagemDisplayName(stratagem,fallback={}){return stratagemTranslation(stratagem)?.name||stratagem?.nameKo||fallback[stratagem?.name]||translateTerms(stratagem?.name||"");}
function stratagemEnglishSubtitle(stratagem){const english=stratagemTranslation(stratagem)?.source?.name||stratagem?.name||"";return norm(english)===norm(stratagemDisplayName(stratagem))?"":`<small class="stratagem-title-en">${escapeHtml(english)}</small>`;}
function stratagemFieldText(stratagem,field){const translated=stratagemTranslation(stratagem)?.[field];if(typeof translated==="string"&&translated.trim())return translated;const source=String(stratagem?.[field]??"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();return source?translateRulesText("",source):"";}
function renderStratagemField(label,value){return value?`<p><b class="stratagem-field-label">${escapeHtml(label)}</b> ${renderRuleMarkup(value)}</p>`:"";}
function renderStratagemOriginal(stratagem){const source=stratagemTranslation(stratagem)?.source;if(!source)return "";const fields=[["시점",source.when],["대상",source.target],["효과",source.effect],["추가 효과",source.secondaryEffect],["제한",source.restrictions]].filter(([,value])=>String(value||"").trim());if(!fields.length)return "";return `<details class="stratagem-original"><summary>영어 원문 보기</summary><div>${fields.map(([label,value])=>renderStratagemField(label,value)).join("")}</div></details>`;}
function stratagemIconSvg(icon){const shapes={command:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',movement:'<path d="M3 15h5l3-9 4 12 2-6h4"/><path d="M3 20h18"/>',shooting:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',charge:'<path d="m14 2-9 12h6l-1 8 9-12h-6z"/>',fight:'<path d="m5 4 15 16M19 4 4 19"/><path d="M4 4h4v4M20 4h-4v4M4 20h4v-4M20 20h-4v-4"/>',shock:'<path d="M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6z"/><path d="m13 6-4 7h4l-2 5 5-8h-4z"/>',single:'<circle cx="12" cy="8" r="3"/><path d="M5 21c.4-4 2.8-6 7-6s6.6 2 7 6"/>',group:'<circle cx="9" cy="8" r="2.5"/><circle cx="16" cy="9" r="2"/><path d="M2.5 20c.4-3.5 2.5-5.5 6.5-5.5s6.1 2 6.5 5.5M14 14c4-.5 6.5 1.5 7 5"/>',reroll:'<rect x="4" y="7" width="12" height="12" rx="2"/><circle cx="8" cy="11" r=".8"/><circle cx="12" cy="15" r=".8"/><path d="M15 4a7 7 0 0 1 6 6m0 0-3-1m3 1 1-3"/>',hit:'<circle cx="12" cy="12" r="8"/><path d="m8 12 2.5 2.5L16 9"/>',sustained:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8m0-14.2-2.8 2.8m-8.6 8.6-2.8 2.8"/>',lethal:'<path d="m13 2-9 12h6l-1 8 11-13h-7z"/>',precision:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',devastating:'<path d="m12 2 2 6 6-3-3 6 6 1-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z"/>',defense:'<path d="M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/>',damage:'<path d="m12 2 2.3 6.2L21 6l-2.2 6 4.2 3-6.6.5L17 22l-5-4-5 4 1-6.5-6.6-.5 4.2-3-2.2-6 6.7 2.2z"/>',move:'<path d="M4 16h8l5-8h3l-4 8h4"/><path d="m7 12 3-7 3 7"/>',commandpoints:'<path d="M12 2 20 7v10l-8 5-8-5V7z"/><path d="M8 12h8m-4-4v8"/>',generic:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/>'};return `<svg viewBox="0 0 24 24" aria-hidden="true">${shapes[icon]||shapes.generic}</svg>`;}
function stratagemSummaryIcons(stratagem){
  const when=stratagemFieldText(stratagem,"when"),target=stratagemFieldText(stratagem,"target"),effect=`${stratagemFieldText(stratagem,"effect")} ${stratagemFieldText(stratagem,"secondaryEffect")}`,phaseText=norm(`${(Array.isArray(stratagem.phases)?stratagem.phases:[stratagem.phases||""]).join(" ")} ${when}`),phaseMap=[["command",/command|지휘/,"command","지휘"],["movement",/movement|move|이동/,"movement","이동"],["shooting",/shooting|shoot|사격/,"shooting","사격"],["charge",/charge|돌격/,"charge","돌격"],["fight",/fight|melee|백병전|타격/,"fight","백병전"],["battleshock",/battleshock|배틀쇼크/,"shock","충격"]],phases=phaseMap.filter(([,pattern])=>pattern.test(phaseText)),turnText=norm(when),turn=/opponent|상대의|상대턴/.test(turnText)?"상대 턴":/your|당신|플레이어/.test(turnText)?"내 턴":"공통",phaseBadges=(phases.length?phases:[["any",null,"command","전투"]]).map(phase=>({icon:phase[2],label:phase[3],title:`${turn} · ${phase[3]}${when?` · ${externalRuleText(when)}`:""}`}));
  const targetText=externalRuleText(target),targetKey=norm(targetText),friendlyPos=targetKey.search(/friendly|아군|아군측/),enemyPos=targetKey.search(/enemy|적군|적유닛|적측/),tone=friendlyPos>=0&&(enemyPos<0||friendlyPos<enemyPos)?"friend":enemyPos>=0?"enemy":"neutral",firstClause=targetKey.split(/[.:;]/)[0],multiple=/^(?:all|each|every|allof|모든|각각|모두|전체)/.test(firstClause)||/^(?:oneormore|하나이상의)\s*(?:friendly|enemy|아군|적)/.test(firstClause),targetCount=multiple?"다수":"단일",targetSide=tone==="friend"?"아군":tone==="enemy"?"적군":"유닛",targetIcon=multiple?"group":"single",targetTitle=`대상 · ${targetSide} ${targetCount}${targetText?` · ${targetText}`:""}`;
  const effectKey=norm(effect),positiveReroll=/(reroll|re-roll|다시굴립|재굴림)/.test(effectKey)&&!/(cannot|다시굴릴수없|재굴림할수없)/.test(effectKey),specificEffects=[[positiveReroll,"reroll","재굴림"],[/sustainedhits|지속명중|써스테인드히츠|써스히츠/.test(effectKey),"sustained","지속 명중"],[/lethalhits|치명타명중|리썰히츠|리쏄히츠/.test(effectKey),"lethal","치명타 명중"],[/precision|정밀타격/.test(effectKey),"precision","정밀 타격"],[/devastatingwounds|치명적인상처/.test(effectKey),"devastating","치명상"],[/fightsfirst|선제공격/.test(effectKey),"fight","선제 공격"],[/lance|랜스/.test(effectKey),"charge","랜스"],[/ignorescover|엄폐무시/.test(effectKey),"shooting","엄폐 무시"]].filter(([matched])=>matched).map(([,icon,label])=>[icon,label]);
  const genericEffects=[[/hitroll|명중굴림|명중/.test(effectKey),"hit","명중"],[/save|cover|defen[cs]|방어|엄폐|피해를.*감소/.test(effectKey),"defense","방어"],[/mortalwound|wound|damage|피해|운드|파괴/.test(effectKey),"damage","피해"],[/move|advance|fall.?back|charge|ingress|이동|후퇴|돌격|투입/.test(effectKey),"move","이동"],[/commandpoint|\bcp\b|지휘점수/.test(effectKey),"commandpoints","CP"]].filter(([matched])=>matched).map(([,icon,label])=>[icon,label]),effectBadges=specificEffects.length?specificEffects.slice(0,3):genericEffects.slice(0,1),visibleEffectBadges=effectBadges.length?effectBadges:[["generic","규칙"]];
  const badge=(category,icon,label,title,extra="")=>`<span class="stratagem-key-icon ${category}${extra?` ${extra}`:""}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}">${stratagemIconSvg(icon)}<small>${escapeHtml(label)}</small></span>`,phaseBadgesMarkup=phaseBadges.map(phase=>badge("phase",phase.icon,phase.label,phase.title)).join(""),targetBadge=badge("target",targetIcon,`${targetSide} ${targetCount}`,targetTitle,`target-${tone}`),effectBadgesMarkup=visibleEffectBadges.map(([icon,label])=>badge("effect",icon,label,`효과 · ${label}${effect?` · ${externalRuleText(effect)}`:""}`,`effect-${icon}`)).join("");
  return `${phaseBadgesMarkup}${targetBadge}${effectBadgesMarkup}`;
}
function uniqueStratagemItems(items){const unique=new Map();for(const stratagem of items){const original=stratagemTranslation(stratagem)?.source||{},key=[norm(original.name||stratagem.name||stratagemDisplayName(stratagem)),norm(stratagem.detachment||""),stratagem.cp??stratagem.cost].join("|");if(!unique.has(key))unique.set(key,stratagem);}return [...unique.values()];}
function renderQuickStratagemNav(){
  const count=$("quick-stratagem-count"),content=$("quick-stratagem-content");if(!content)return;
  $("quick-stratagem-faction").textContent=rosterFactionLabel();
  const stratNameKo={"COMMAND RE-ROLL":"지휘 재굴림","EPIC CHALLENGE":"에픽 결투","INSANE BRAVERY":"불굴의 용기","EXPLOSIVES":"폭발물","CRUSHING IMPACT":"분쇄 충격","RAPID INGRESS":"신속 투입","FIRE OVERWATCH":"경계 사격","SMOKESCREEN":"연막","HEROIC INTERVENTION":"영웅적 개입","COUNTEROFFENSIVE":"역습"};
  const rosterDetachment=detachmentLabel(),commonItems=uniqueStratagemItems(coreStratagems.filter(isCommonStratagem)),detachmentItems=selectedDetachmentStratagems(rosterDetachment),missionItems=uniqueStratagemItems(challengerDeckStratagems()),commonCount=commonItems.length;
  if(!missionItems.length&&quickStratagemCategory==="mission")quickStratagemCategory="common";
  count.textContent=coreStratagems.length||missionItems.length?`${commonCount}개 공용 · ${detachmentItems.length}개 현재 편제${missionItems.length?` · ${missionItems.length}개 Challenger`:""}`:stratagemLoadStatus;
  const items=quickStratagemCategory==="common"?commonItems:quickStratagemCategory==="mission"?missionItems:detachmentItems,groups=new Map();
  for(const stratagem of items)for(const phase of phasesForStratagem(stratagem)){if(!groups.has(phase))groups.set(phase,[]);groups.get(phase).push(stratagem);}
  const categoryTabs=`<div class="quick-stratagem-tabs" role="tablist" aria-label="스트라타젬 종류"><button type="button" role="tab" aria-selected="${quickStratagemCategory==="common"}" class="${quickStratagemCategory==="common"?"active":""}" data-stratagem-category="common">공용 <small>${commonCount}</small></button><button type="button" role="tab" aria-selected="${quickStratagemCategory==="faction"}" class="${quickStratagemCategory==="faction"?"active":""}" data-stratagem-category="faction">팩션·편제 <small>${detachmentItems.length}</small></button>${missionItems.length?`<button type="button" role="tab" aria-selected="${quickStratagemCategory==="mission"}" class="${quickStratagemCategory==="mission"?"active":""}" data-stratagem-category="mission">Challenger <small>${missionItems.length}</small></button>`:""}</div>`;
  if(!groups.size){const emptyMessage=stratagemLoadStatus==="대기 중"?"스트라타젬 연결을 기다리는 중입니다.":stratagemLoadStatus==="불러오는 중"?"스트라타젬을 불러오는 중입니다.":quickStratagemCategory==="faction"?rosterDetachment?`${translateTerms(rosterDetachment)||rosterDetachment} 스트라타젬이 없습니다.`:"로스터에서 디테치먼트를 읽지 못했습니다. 편성표의 설정을 확인해 주세요.":quickStratagemCategory==="mission"?"게임 기록에서 Challenger 미션 덱을 선택해 주세요.":"공용 스트라타젬을 찾지 못했습니다.";content.innerHTML=`${categoryTabs}<p class="quick-stratagem-status">${escapeHtml(emptyMessage)}</p>${stratagemLoadStatus.startsWith("연결 실패")?'<button type="button" class="quick-stratagem-retry" data-quick-stratagem-retry>다시 연결</button>':""}`;return;}
  const sections=[...groups].map(([phase,items])=>`<details class="quick-stratagem-phase"><summary>${escapeHtml(phase.split(" > ").at(-1))}<small>${items.length}</small></summary><div class="quick-stratagem-list">${items.map(s=>{const id=`assistant-stratagem-${stratEdition}-${s.id||norm(s.name)}`,name=stratagemDisplayName(s,stratNameKo);return `<button type="button" class="quick-stratagem-item" data-quick-stratagem-id="${escapeHtml(id)}"><span class="quick-stratagem-name">${escapeHtml(name)}</span><b>${escapeHtml(s.cp)} CP</b><span class="quick-stratagem-icons">${stratagemSummaryIcons(s)}</span></button>`;}).join("")}</div></details>`).join("");
  content.innerHTML=`${categoryTabs}${sections}`;
}
function factionRuleDescription(rule){return (rule?.rules||[]).map(item=>localizedRuleValue(item.text||item.description)).filter(Boolean).join("\n\n");}
function detachmentTheme(value){const key=norm(value);if(/brethren/.test(key))return {id:"brethren",label:"브라더후드 전투단",art:"<path d=\"M10 5 5 9l5 5m4-9 5 4-5 5\"/><path d=\"m8 20 8-8m-3 8 5-5\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/>"};if(/gravis/.test(key))return {id:"gravis",label:"그라비스 중장보병",art:"<path d=\"M8 20V9l4-4 4 4v11M6 11h12M9 14h6M10 20v-4h4v4\"/><path d=\"m4 8 2-3m14 3-2-3\"/>"};if(/phobos/.test(key))return {id:"phobos",label:"포보스 정찰·잠입",art:"<path d=\"M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6z\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><path d=\"m14 13 4 4\"/>"};if(/terminator/.test(key))return {id:"terminator",label:"터미네이터 강습대",art:"<path d=\"M7 20V8l5-4 5 4v12M5 10h14M8 13h8M9 20v-4h6v4\"/><path d=\"M12 4V2m-7 7-2 2m14-2 2 2\"/>"};if(/tacticus/.test(key))return {id:"tacticus",label:"택티쿠스 전투단",art:"<path d=\"M8 20V9l4-4 4 4v11M7 12h10M9 15h6M10 20v-4h4v4\"/><path d=\"m4 6 2 2m12-2-2 2\"/>"};if(/ironstorm|armou?red|vehicle|dreadnought/.test(key))return {id:"armoured",label:"기갑·기계화 전력",art:"<path d=\"M4 10h16v8H4zM7 10V7h10v3M8 18v2m8-2v2M7 13h3m4 0h3\"/><path d=\"m5 7 2-3h10l2 3\"/>"};if(/stormlance|mounted|cavalry|bike/.test(key))return {id:"mobile",label:"기동 타격대",art:"<path d=\"M5 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0m8 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0\"/><path d=\"m8 16 3-6h4l3 6m-7-6 3 6H8m1-8h4\"/>"};return {id:"taskforce",label:"전술 임무부대",art:"<path d=\"M12 3 20 7v5c0 5-3 8-8 10-5-2-8-5-8-10V7z\"/><path d=\"m12 7 1.5 3.2 3.5.5-2.5 2.4.6 3.5-3.1-1.7-3.1 1.7.6-3.5-2.5-2.4 3.5-.5z\"/>"};}
function factionDetachmentEmblem(theme){return `<svg viewBox="0 0 24 24" role="img" aria-label="${escapeHtml(theme.label)}"><circle cx="12" cy="12" r="10.5" fill="#111a22" stroke="var(--faction-accent,#65a8ff)" stroke-width="1.4"/><g fill="none" stroke="#d5e5f2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${theme.art}</g></svg>`;}
function detachmentDispositionIcon(value){const key=norm(localizedRuleValue(value?.name,"en")||value?.name||value),glyph=/takeandhold/.test(key)?'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>':/priorityassets/.test(key)?'<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="m12 6 1.7 4.1 4.3.3-3.3 2.8 1 4.2-3.7-2.3-3.7 2.3 1-4.2L6 10.4l4.3-.3z"/>':/reconnaissance/.test(key)?'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>':/disruption/.test(key)?'<path d="M3 7h8l3 5h7M3 17h5l3-5"/><path d="m17 8 4 4-4 4"/>':/purgethefoe/.test(key)?'<path d="m5 5 14 14M19 5 5 19M12 2v5m0 10v5"/>':'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>';return `<svg viewBox="0 0 24 24" aria-hidden="true">${glyph}</svg>`;}
function renderDetachmentPicker(detachmentOptions,detachmentGroups,chosen,selected){
  if(!detachmentOptions.length)return '<p class="phase-empty">편성표에 팩션을 입력하면 해당 팩션의 디테치먼트가 표시됩니다.</p>';
  const selectedOption=detachmentOptions.find(item=>detachmentNameMatches(item.detachment,chosen)),rosterOptions=rosterDetachmentOptions(selected,detachmentOptions),rosterOption=rosterOptions[0];
  const selectionMarkup=rosterOptions.length?`<span class="detachment-roster-grid">${rosterOptions.map(option=>{const isPreview=detachmentNameMatches(option.detachment,chosen),cost=option.detachmentPoints??option.metadata?.detachmentPoints;return `<span class="detachment-roster-card ${isPreview?"preview-active":""}"><span class="detachment-emblem">${factionDetachmentEmblem(detachmentTheme(option.detachment))}</span><span class="detachment-roster-card-copy"><b>${escapeHtml(translateTerms(option.detachment)||option.detachment)}</b><small>${escapeHtml(option.detachment)}${isPreview?" · 미리보기":""}</small></span><b class="detachment-cost">${cost==null?"—":`${escapeHtml(cost)} DP`}</b></span>`;}).join("")}</span>`:selectedOption?`<span class="detachment-emblem">${factionDetachmentEmblem(detachmentTheme(selectedOption.detachment))}</span><span><b>${escapeHtml(translateTerms(selectedOption.detachment)||selectedOption.detachment)}</b><small>${selected?"로스터 미연결 · 미리보기":"규칙 미리보기"} · ${escapeHtml(selectedOption.detachmentPoints??selectedOption.metadata?.detachmentPoints??"—")} DP</small></span>`:'<span class="detachment-picker-placeholder">디테치먼트 선택</span>';
  const rosterMarkup=selected?`<div class="roster-detachment-status"><span>로스터 설정</span><strong>${escapeHtml(translateTerms(selected)||selected)}</strong><small>${rosterOptions.length?`확인됨 · ${rosterOptions.length}개 편제`:"연결된 목록에서 일치 항목을 찾지 못함"}</small>${rosterOption&&!rosterOptions.some(item=>detachmentNameMatches(item.detachment,chosen))?'<button type="button" data-detachment-use-roster>로스터 설정으로 보기</button>':""}</div>`:'<div class="roster-detachment-status missing"><span>로스터 설정</span><strong>디테치먼트가 입력되지 않았습니다</strong><small>편성표의 디테치먼트 설정을 확인하거나 아래 목록을 눌러 규칙을 찾아보세요.</small></div>';
  const order=["브라더후드 전투단","그라비스 중장보병","택티쿠스 전투단","터미네이터 강습대","포보스 정찰·잠입","기갑·기계화 전력","기동 타격대","전술 임무부대"];
  const groupsMarkup=[...detachmentGroups].sort(([a],[b])=>order.indexOf(a)-order.indexOf(b)).map(([family,options])=>`<div class="faction-detachment-family"><h4><span class="detachment-family-icon">${factionDetachmentEmblem(detachmentTheme(options[0]?.detachment||family))}</span><span>${escapeHtml(family)}<small>${options.length}개 편제</small></span></h4><div class="faction-detachment-grid">${options.map(option=>{const dispositions=option.forceDispositions?.length?option.forceDispositions:option.forceDisposition?[option.forceDisposition]:[],cost=option.detachmentPoints??option.metadata?.detachmentPoints,nameKo=translateTerms(option.detachment)||option.detachment;return `<button type="button" class="faction-detachment-option ${detachmentNameMatches(option.detachment,chosen)?"active":""} ${detachmentNameMatches(option.detachment,selected)?"roster-detachment":""}" data-detachment-option="${escapeHtml(option.detachment)}" data-detachment-points="${escapeHtml(cost??"")}" aria-pressed="${detachmentNameMatches(option.detachment,chosen)}"><span class="detachment-card-name"><span class="detachment-emblem">${factionDetachmentEmblem(detachmentTheme(option.detachment))}</span><span><strong>${escapeHtml(nameKo)}</strong><small>${escapeHtml(option.detachment)}${detachmentNameMatches(option.detachment,selected)?" · 현재 로스터":""}</small></span></span><span class="detachment-card-meta">${dispositions.map(disposition=>{const label=localizedRuleValue(disposition.name)||translateTerms(localizedRuleValue(disposition.name,"en"))||localizedRuleValue(disposition.name,"en");return `<span class="detachment-disposition" title="${escapeHtml(label)}">${detachmentDispositionIcon(disposition)}<small>${escapeHtml(label)}</small></span>`;}).join("")}<b class="detachment-cost">${cost==null?"—":`${escapeHtml(cost)} DP`}</b></span></button>`;}).join("")}</div></div>`).join("");
  return `<section class="faction-detachment-picker">${rosterMarkup}<button type="button" class="detachment-picker-toggle" data-detachment-picker-toggle aria-expanded="${detachmentPickerExpanded}"><span class="detachment-picker-selection">${selectionMarkup}</span><span class="detachment-picker-action">${detachmentPickerExpanded?"목록 접기":"편제 변경"}<b>${detachmentPickerExpanded?"−":"＋"}</b></span></button>${detachmentPickerExpanded?`<div class="detachment-picker-options"><div class="faction-detachment-picker-heading"><h3>디테치먼트 선택·수정</h3><span>항목을 선택하면 로스터 설정이 바뀝니다 · ${detachmentOptions.length}개</span></div>${groupsMarkup}</div>`:""}</section>`;
}
function renderStratagemPhaseGroups(items){
  const groups=new Map();for(const stratagem of items)for(const phase of phasesForStratagem(stratagem)){if(!groups.has(phase))groups.set(phase,[]);groups.get(phase).push(stratagem);}
  const phaseOrder={"전투 > 지휘":0,"전투 > 이동":1,"전투 > 사격":2,"전투 > 돌격":3,"전투 > 타격":4,"전투 > 전투 충격":5,"전투 > 추가 확인":6};
  return [...groups].sort(([a],[b])=>(phaseOrder[a]??99)-(phaseOrder[b]??99)).map(([phase,phaseItems],index)=>`<details class="stratagem-phase" ${index===0?"open":""}><summary>${escapeHtml(phase.split(" > ").at(-1))}<span>${phaseItems.length}</span></summary><div class="stratagem-reference-phase-list">${phaseItems.map(s=>{const when=stratagemFieldText(s,"when"),target=stratagemFieldText(s,"target"),effect=stratagemFieldText(s,"effect"),secondary=stratagemFieldText(s,"secondaryEffect"),restrictions=stratagemFieldText(s,"restrictions"),extraCost=Number(s.secondaryEffectCost)||0,english=stratagemTranslation(s)?.source?.name||s.name||"";return `<details class="stratagem-reference-card stratagem-reference-stratagem"><summary><span class="stratagem-title"><strong>${escapeHtml(stratagemDisplayName(s))}</strong><small class="stratagem-title-en">${escapeHtml(english)}</small></span><b>${escapeHtml(s.cp)} CP</b></summary><div>${renderStratagemField("시점",when)}${renderStratagemField("대상",target)}${renderStratagemField("효과",effect)}${secondary?renderStratagemField(`추가 효과${extraCost?` (+${extraCost} CP)`:""}`,secondary):""}${renderStratagemField("제한",restrictions)}${renderStratagemOriginal(s)}</div></details>`;}).join("")}</div></details>`).join("");
}
function renderRosterStratagemList(items,kind){
  return items.map(s=>{const when=stratagemFieldText(s,"when"),target=stratagemFieldText(s,"target"),effect=stratagemFieldText(s,"effect"),secondary=stratagemFieldText(s,"secondaryEffect"),restrictions=stratagemFieldText(s,"restrictions"),extraCost=Number(s.secondaryEffectCost)||0,rawType=localizedRuleValue(s.type||s.category,"ko"),type=kind==="기타 팩션"?(translateTerms(rawType)||rawType||"팩션 공통"):kind;
    return `<details class="stratagem-reference-card stratagem-roster-item"><summary><span><strong>${escapeHtml(stratagemDisplayName(s))}</strong>${stratagemEnglishSubtitle(s)}<small class="stratagem-roster-kind"><i>${escapeHtml(type)}</i></small></span><div class="stratagem-key-icons">${stratagemSummaryIcons(s)}</div><b>${escapeHtml(s.cp)} CP</b></summary><div>${renderStratagemField("시점",when)}${renderStratagemField("대상",target)}${renderStratagemField("효과",effect)}${secondary?renderStratagemField(`추가 효과${extraCost?` (+${extraCost} CP)`:""}`,secondary):""}${renderStratagemField("제한",restrictions)}${renderStratagemOriginal(s)}</div></details>`;
  }).join("");
}
function renderRosterStratagemGroups(selected){
  const matching=rosterDetachmentOptions(selected),common=coreStratagems.filter(isCommonStratagem),detachment=factionStratagems().filter(item=>isRosterDetachment(item.detachment,selected)),missionItems=challengerDeckStratagems(),other=coreStratagems.filter(item=>!isCommonStratagem(item)&&!isChallengerStratagem(item)&&!item.detachment),list=(title,items,kind,empty)=>`<details class="stratagem-reference-group roster-stratagem-group" open><summary>${escapeHtml(title)} <span>${items.length}</span></summary>${renderRosterStratagemList(items,kind)||`<p class="phase-empty">${escapeHtml(empty)}</p>`}</details>`,selectedNames=matching.map(item=>translateTerms(item.detachment)||item.detachment),selectedName=selectedNames.length?selectedNames.join(" · "):selected?(translateTerms(selected)||selected):"로스터 디테치먼트 미설정";
  return `${list("공용 스트라타젬",common,"공용","공용 스트라타젬 데이터가 없습니다.")}${list(`${selectedName} 스트라타젬`,detachment,"디테치먼트",selected?"이 디테치먼트의 스트라타젬 데이터가 없습니다.":"편성표에 디테치먼트를 설정하면 목록이 표시됩니다.")}${missionItems.length?list("Challenger 미션 덱",missionItems,"미션 덱","Challenger 스트라타젬이 없습니다."):""}${other.length?list("기타 팩션 스트라타젬",other,"기타 팩션","기타 팩션 스트라타젬이 없습니다."):""}`;
}
function renderFactionReference(){
  const selected=detachmentLabel(),detachmentOptions=Array.from(new Map(factionDetachmentCatalog.map(item=>[norm(item.detachment),item])).values());
  const rosterKey=`${norm(currentRosterMeta.faction||"")}|${norm(selected)}`;if(rosterKey!==quickStratagemRosterKey){quickStratagemRosterKey=rosterKey;quickStratagemDetachment=rosterDetachmentOptions(selected,detachmentOptions)[0]?.detachment||"";}
  if(!detachmentOptions.some(item=>detachmentNameMatches(item.detachment,quickStratagemDetachment)))quickStratagemDetachment=rosterDetachmentOptions(selected,detachmentOptions)[0]?.detachment||"";
  const chosen=quickStratagemDetachment||selected;
  const rosterOptions=rosterDetachmentOptions(selected,detachmentOptions),ruleGroups=rosterOptions.length?factionDetachmentCatalog.filter(item=>rosterOptions.some(option=>detachmentNameMatches(item.detachment,option.detachment))):factionDetachmentCatalog.filter(item=>detachmentNameMatches(item.detachment,chosen));
  const abilities=ruleGroups.flatMap(item=>item.rules||[]);
  const enhancements=factionEnhancements.filter(item=>rosterOptions.length?rosterOptions.some(option=>detachmentNameMatches(localizedRuleValue(item.detachment,"en")||item.detachment,option.detachment)):detachmentNameMatches(localizedRuleValue(item.detachment,"en")||item.detachment,chosen));
  const stratagemGroups=renderRosterStratagemGroups(selected);
  const detachmentGroups=new Map();for(const option of detachmentOptions){const theme=detachmentTheme(option.detachment);if(!detachmentGroups.has(theme.label))detachmentGroups.set(theme.label,[]);detachmentGroups.get(theme.label).push(option);}
  const picker=renderDetachmentPicker(detachmentOptions,detachmentGroups,chosen,selected);
  const armyRules=factionArmyRules.map(rule=>`<details class="stratagem-reference-card"><summary>${escapeHtml(localizedRuleValue(rule.name)||"팩션 규칙")}</summary><div>${renderRuleMarkup(factionRuleDescription(rule)||"설명 없음")}</div></details>`).join("");
  const abilityCards=abilities.map(rule=>`<details class="stratagem-reference-card"><summary>${escapeHtml(localizedRuleValue(rule.name)||"편제 능력")}</summary><div>${renderRuleMarkup(factionRuleDescription(rule)||"설명 없음")}</div></details>`).join("");
  const enhancementCards=enhancements.map(item=>`<details class="stratagem-reference-card"><summary>${escapeHtml(localizedRuleValue(item.name)||"인핸스먼트")} <small>${escapeHtml(item.cost||"")}pt</small></summary><div>${renderRuleMarkup(localizedRuleValue(item.description)||"설명 없음")}</div></details>`).join("");
  const factionName=canonicalStratFaction(currentRosterMeta)||currentRosterMeta.faction||"편성표에서 팩션을 선택하세요";
  const updated=factionDatasets.map(source=>source.updated).filter(Boolean).sort().at(-1),updatedLabel=updated?` · 자료 갱신 ${new Date(updated).toLocaleDateString("ko-KR")}`:"";
  return `<section class="faction-reference"><div class="faction-reference-heading"><div><p class="eyebrow">ROSTER STRATAGEMS</p><h3>${escapeHtml(factionName)}</h3><p>현재 로스터의 공용·디테치먼트 스트라타젬을 모아봅니다.</p><small class="faction-reference-source">출처 <a href="https://github.com/game-datacards/datasources/tree/main/11th/gdc" target="_blank" rel="noreferrer">game-datacards · 11판${escapeHtml(updatedLabel)}</a></small></div><span class="tag">${escapeHtml(stratagemLoadStatus)}</span></div>${picker}<div class="roster-stratagem-lists">${stratagemGroups}</div>${armyRules?`<details class="stratagem-reference-group"><summary>팩션 공통 규칙 <span>${factionArmyRules.length}</span></summary>${armyRules}</details>`:""}<details class="stratagem-reference-group"><summary>디테치먼트 능력 <span>${abilities.length}</span></summary>${abilityCards||`<p class="phase-empty">${escapeHtml(chosen?`“${chosen}” 디테치먼트 능력을 찾지 못했습니다.`:"디테치먼트를 선택해 주세요.")}</p>`}</details><details class="stratagem-reference-group"><summary>인핸스먼트 <span>${enhancements.length}</span></summary>${enhancementCards||'<p class="phase-empty">이 디테치먼트의 인핸스먼트가 없습니다.</p>'}</details></section>`;
}
function renderStratagemPage(){
  return `<div class="assistant-heading"><div class="assistant-intro"><p class="eyebrow">ROSTER STRATAGEMS</p><h2>스트라타젬 목록</h2><p>공용·디테치먼트 스트라타젬과 선택한 미션 덱의 전용 항목을 모아 보여줍니다.</p></div><span class="tag">${escapeHtml(stratagemLoadStatus)}</span></div>${renderFactionReference()}`;
}
const renderStratagemPageBase=renderStratagemPage;
renderStratagemPage=function(){const container=$("stratagem-page"),existing=container.querySelectorAll("details"),hadContent=existing.length>0,wanted=hadContent?[...existing].map((item,index)=>item.open?index:-1).filter(index=>index>=0):(restoredAppState?.stratagemDetails||[]),html=renderStratagemPageBase();requestAnimationFrame(()=>container.querySelectorAll("details").forEach((item,index)=>{item.open=wanted.includes(index);}));return html;};
function showStratagemToast(id){
  const stratagem=[...coreStratagems,CHALLENGER_BURST_OF_SPEED].find(s=>`assistant-stratagem-${stratEdition}-${s.id||norm(s.name)}`===id);if(!stratagem)return;
  const nameKo={"COMMAND RE-ROLL":"지휘 재굴림","EPIC CHALLENGE":"에픽 결투","INSANE BRAVERY":"불굴의 용기","EXPLOSIVES":"폭발물","CRUSHING IMPACT":"분쇄 충격","RAPID INGRESS":"신속 투입","FIRE OVERWATCH":"경계 사격","SMOKESCREEN":"연막","HEROIC INTERVENTION":"영웅적 개입","COUNTEROFFENSIVE":"역습"},name=stratagemDisplayName(stratagem,nameKo);
  let dialog=document.getElementById("stratagem-detail-dialog");
  if(!dialog){dialog=document.createElement("dialog");dialog.id="stratagem-detail-dialog";dialog.className="assistant-rule-dialog stratagem-detail-dialog";dialog.innerHTML='<form method="dialog" class="assistant-rule-close-form"><button type="submit" aria-label="닫기">×</button></form><p class="eyebrow">STRATAGEM</p><h2 data-stratagem-title></h2><div class="stratagem-detail-copy" data-stratagem-copy></div>';document.body.append(dialog);dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});}
  const secondaryCost=Number(stratagem.secondaryEffectCost)||0,paragraphs=[["시점","when"],["대상","target"],["효과","effect"],[secondaryCost?`추가 효과 (+${secondaryCost} CP)`:"추가 효과","secondaryEffect"],["제한","restrictions"]].map(([label,field])=>[label,stratagemFieldText(stratagem,field)]).filter(([,value])=>value).map(([label,value])=>renderStratagemField(label,value)).join("");
  dialog.querySelector("[data-stratagem-title]").textContent=`${name} · ${stratagem.cp} CP`;dialog.querySelector("[data-stratagem-copy]").innerHTML=paragraphs||"<p>표시할 설명이 없습니다.</p>";if(!dialog.open)dialog.showModal();
}
function renderAssistantPage(parsed){
  const tasks=makeAssistantTasks(parsed);
  const groups=assistantPhases.map(phase=>[phase,tasks.filter(x=>x.phase===phase)]);
  const initialPhaseIndex=Math.max(0,groups.findIndex(([,items])=>items.length));
  const emptyState=!parsed.units.length?"편성표를 분석하면 로스터별 체크 항목이 여기에 표시됩니다.":!db.units.length?$("data-status")?.textContent||"진영 데이터 연결을 기다리는 중입니다.":tasks.length?"":"로스터의 데이터시트에서 자동으로 분류할 체크 항목을 찾지 못했습니다."
  const tabs=groups.map(([phase],i)=>`<button type="button" class="phase-tab ${i===initialPhaseIndex?"active":""}" data-phase="${escapeHtml(phase)}">${escapeHtml(phase)} <span>${tasks.filter(x=>x.phase===phase).length}</span></button>`).join("");
  const panels=groups.map(([phase,items],i)=>`<section class="phase-panel" data-phase-panel="${escapeHtml(phase)}" ${i!==initialPhaseIndex?"hidden":""}><h3>${escapeHtml(phase)}</h3>${items.length?`<div class="assistant-list">${items.map(x=>{const title=`${x.unit} › ${x.label}`;return `<article class="check-row"><button type="button" class="assistant-detail-trigger check-copy" data-assistant-detail-title="${escapeHtml(title)}" data-assistant-detail-text="${escapeHtml(x.detail)}" aria-label="${escapeHtml(title)} 설명 보기"><b>${escapeHtml(x.unit)} <i>›</i> ${escapeHtml(x.label)}</b><span aria-hidden="true">ⓘ</span></button><span class="assistant-rules">${x.source.split("|").filter(s=>s&&!s.startsWith("effect:")).map(s=>renderKeywordButton(s)).join(" ")}</span></article>`}).join("")}</div>`:`<p class="phase-empty">이 단계에 자동으로 분류된 규칙이 없습니다.</p>`}</section>`).join("");
  return `<div class="assistant-heading"><div class="assistant-intro"><p class="eyebrow">ROSTER AWARE</p><h2>전투 보조 규칙</h2><p>현재 로스터의 유닛 규칙을 전투 단계별로 확인합니다.</p></div></div>${renderDetachmentRules()}${emptyState?`<p class="empty">${escapeHtml(emptyState)}</p>`:""}<nav class="phase-tabs" aria-label="전투 단계">${tabs}</nav>${panels}<p class="assistant-footnote">능력 문구가 데이터에서 누락되었거나 판본이 다른 경우, 데이터시트 원문과 실제 게임 판본을 확인하세요.</p>`;
}
function richText(text=""){
  const tokens=[];
  let source=String(text??"").replace(/\[([^\]]+)\]/g,(_,term)=>{const token=tokens.push(renderKeywordButton(term))-1;return `\uE000${token}\uE001`;});
  source=linkBareNumericKeywords(source,tokens);
  return escapeHtml(source).replace(/\uE000(\d+)\uE001/g,(_,index)=>tokens[Number(index)]||"");
}
function weaponName(name=""){
  const known=[...termTranslations,...translations].find(([english])=>textKey(english)===textKey(name))?.[1];if(known)return `${known} (${name})`;
  const parts=name.split(/(\s+)/),converted=[];let complete=true;
  for(const part of parts){if(!part||/^\s+$/.test(part)){converted.push(part);continue;}const key=part.replace(/[^a-z-]/gi,"").toLowerCase(),translated=phoneticWords.get(key);if(!translated&&/[a-z]/i.test(part))complete=false;converted.push(translated?part.replace(/[a-z-]+/i,translated):part);}
  const phonetic=converted.join("");return complete&&phonetic!==name?`${phonetic} (${name})`:name;
}
function profileDisplayName(p){
  const type=(p.typeName||"").toLowerCase();
  const v2Name=v2LabelTranslations.get(textKey(p.name||""));if(v2Name)return `${v2Name} (${p.name})`;
  if(type.includes("weapon"))return weaponName(p.name||"");
  const ability=abilityTranslations.get(p.name);if(ability)return `${ability} (${p.name})`;
  if(translations.has(p.name))return `${translations.get(p.name)} (${p.name})`;
  const translated=translateTerms(p.name||"");if(translated!==(p.name||""))return `${translated} (${p.name})`;
  return p.name||p.typeName||"프로필";
}
function weaponShortDisplayName(p){
  const full=profileDisplayName(p),english=String(p.name||"").trim();
  const suffix=english?` (${english})`:"";
  return suffix&&full.endsWith(suffix)?full.slice(0,-suffix.length):full;
}
function applyFactionTheme(faction=""){
  const key=normalizeFactionAlias(faction),palettes=[
    [/ultramarines/,"ultramarines","76,145,255"],[/bloodangels/,"blood-angels","224,77,83"],[/darkangels/,"dark-angels","107,175,126"],[/blacktemplars/,"black-templars","204,213,225"],[/spacewolves/,"space-wolves","111,181,215"],[/deathwatch/,"deathwatch","176,190,205"],[/imperialfists/,"imperial-fists","237,190,79"],[/ironhands/,"iron-hands","148,166,180"],[/ravenguard/,"raven-guard","161,165,198"],[/salamanders/,"salamanders","106,192,119"],[/whitescars/,"white-scars","221,224,228"],
    [/adeptuscustodes/,"custodes","222,183,83"],[/adeptasororitas/,"sororitas","225,115,143"],[/adeptusmechanicus/,"mechanicus","221,111,78"],[/astramilitarum/,"astra-militarum","125,169,207"],[/imperialknights/,"imperial-knights","204,177,105"],[/greeknights/,"grey-knights","172,185,204"],[/agentsoftheimperium|imperialagents/,"imperial-agents","190,197,208"],[/chaosspacemarines/,"chaos-marines","190,105,132"],[/adeptusastartes|spacemarines/,"space-marines","76,145,255"],[/imperium/,"imperium","208,183,111"],
    [/worldeaters/,"world-eaters","222,73,73"],[/deathguard/,"death-guard","151,177,107"],[/thousandsons/,"thousand-sons","94,190,210"],[/emperorschildren/,"emperors-children","193,113,209"],[/chaosdaemons/,"chaos-daemons","211,100,110"],[/chaosknights/,"chaos-knights","197,89,104"],[/titanicustraitoris/,"titanicus-traitoris","177,103,151"],[/chaos/,"chaos","199,111,142"],
    [/drukhari/,"drukhari","184,121,218"],[/aeldari|craftworlds/,"aeldari","108,195,194"],[/tyranids/,"tyranids","173,125,213"],[/necrons/,"necrons","98,207,174"],[/orks/,"orks","142,190,91"],[/tauempire/,"tau","91,199,211"],[/genestealercults/,"genestealer-cults","204,110,174"],[/leaguesofvotann/,"votann","224,147,83"],[/unalignedforces/,"unaligned","176,169,147"]
  ];
  const match=palettes.find(([pattern])=>pattern.test(key));
  const rgb=match?.[2]||"183,219,136";
  document.body.dataset.factionTheme=match?.[1]||"default";
  document.body.style.setProperty("--faction-accent-rgb",rgb);
  document.body.style.setProperty("--faction-accent",`rgb(${rgb})`);
  document.body.style.setProperty("--accent",`rgb(${rgb})`);
}
function adaptBsData(raw,edition="11판",file="",relatedRaw=[]){
  const c=raw.catalogue||raw,related=relatedRaw.map(x=>x.catalogue||x);indexRuleDescriptions(c);for(const catalogue of related)indexRuleDescriptions(catalogue);const entries=c.sharedSelectionEntries||[],groups=c.sharedSelectionEntryGroups||[],relatedEntries=related.flatMap(x=>[...(x.sharedSelectionEntries||[]),...(x.sharedSelectionEntryGroups||[])]),byId=new Map([...relatedEntries,...entries,...groups].map(x=>[x.id,x])),sharedProfiles=[...(c.sharedProfiles||[]),...related.flatMap(x=>x.sharedProfiles||[])],profileById=new Map(sharedProfiles.filter(x=>x.id).map(x=>[x.id,x]));
  const units=entries.filter(e=>["unit","model"].includes(e.type)).map(e=>{
    const profiles=[], seen=new Set();
    const walk=(x,depth=0)=>{if(!x||depth>10||seen.has(x.id)||/crusade|battle honours?|reclaimed relic/i.test(x.name||""))return;if(x.id)seen.add(x.id);for(const p of x.profiles||[])profiles.push(p);for(const link of x.infoLinks||[]){const profile=profileById.get(link.targetId);if(!profile)continue;const linked={...profile};for(const modifier of link.modifiers||[])if(modifier.field==="name"){if(modifier.type==="append")linked.name=(linked.name||"")+modifier.value;else if(modifier.type==="prepend")linked.name=modifier.value+(linked.name||"");else if(modifier.type==="set")linked.name=String(modifier.value);}profiles.push(linked);}for(const k of ["selectionEntries","selectionEntryGroups","entryLinks"]){for(const child of x[k]||[]){if(/crusade|battle honours?|reclaimed relic|enhancement/i.test(child.name||""))continue;const target=child.targetId?byId.get(child.targetId):child;if(target)walk(target,depth+1);}}};
    walk(e);
    const modelGroups=[],modelGroupIds=new Set();
    const modelGroupConstraints=node=>{
      const values={};
      for(const constraint of node?.constraints||[]){
        if(constraint.field!=="selections"||!["min","max"].includes(constraint.type))continue;
        const value=Number(constraint.value);
        if(Number.isFinite(value))values[constraint.type]=value;
      }
      return values;
    };
    const collectModelGroups=(node,depth=0,visited=new Set())=>{
      if(!node||depth>8||visited.has(node.id))return;
      if(node.id)visited.add(node.id);
      for(const key of ["selectionEntries","selectionEntryGroups","entryLinks"])for(const child of node[key]||[]){
        if(/crusade|battle honours?|reclaimed relic|enhancement/i.test(child.name||""))continue;
        const target=child.targetId?byId.get(child.targetId):null,source=target||child;
        if(source.type==="model"&&source!==e&&!modelGroupIds.has(source.id||source.name)){
          const constraints=modelGroupConstraints(child),targetConstraints=modelGroupConstraints(source);
          const min=constraints.min??targetConstraints.min,max=constraints.max??targetConstraints.max;
          if(min!==undefined||max!==undefined){
            modelGroupIds.add(source.id||source.name);
            modelGroups.push({id:source.id||child.id,name:child.name||source.name,min:min??0,max:max??99});
          }
        }
        collectModelGroups(source,depth+1,visited);
      }
    };
    collectModelGroups(e);
    if(!modelGroups.some(group=>group.min>0))modelGroups.length=0;
    const profileKey=p=>`${textKey(p.typeName||"")}|${textKey(p.name||"")}|${(p.characteristics||[]).map(x=>`${textKey(x.name)}=${String(x["$text"]??x.text??"").trim().toLowerCase().replace(/\s+/g," ")}`).sort().join("|")}`;
    // Linked BSData selections can include the same unit/model profile several
    // times through different loadout branches. Keep one row per profile name
    // and type; weapon profiles have their own names and remain distinct.
    const unique=Array.from(new Map(profiles.map(p=>[`${textKey(p.typeName||"")}|${textKey(p.name||"")}`,p])).values());
    const abilities=(e.infoLinks||[]).map(link=>{let name=link.name||"";for(const modifier of link.modifiers||[])if(modifier.field==="name"){if(modifier.type==="append")name+=modifier.value;else if(modifier.type==="prepend")name=modifier.value+name;else if(modifier.type==="set")name=String(modifier.value);}const description=sourceRuleDescriptionsById.get(link.targetId)||sourceDescriptionFor(name)||sourceDescriptionFor(link.name||"");if(description)sourceRuleDescriptions.set(textKey(name),description);return {name,baseName:link.name||name,targetId:link.targetId,type:link.type||"rule",description};});
    return {id:e.id,name:e.name,edition,sourceFile:file,aliases:[],points:(e.costs||[]).find(x=>x.name==="pts")?.value||null,modelGroups,profiles:unique.map(p=>({id:p.id,name:p.name,typeName:p.typeName||"프로필",characteristics:(p.characteristics||[]).map(x=>({name:x.name,value:x["$text"]??x.text??""}))})),abilities:Array.from(new Map(abilities.map(x=>[textKey(x.name),x])).values()),keywords:[...new Map((e.categoryLinks||[]).map(x=>[textKey(x.name),x.name])).values()],translationStatus:"한글 용어 적용",note:"규칙 설명은 BSData의 sharedRules/sharedProfiles 색인에서 연결합니다. 공통 수치형 키워드는 규칙 패턴으로 처리합니다."};
  });
  return {edition,source:`BSData · ${file}`,sourceVersion:`저장소 revision ${c.revision??"현재"}`,units};
}
function rosterChapterFile(faction="",rosterUnits=[]){
  const key=norm(faction),generic=/adeptusastartes|spacemarines/.test(key)&&!/ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars/.test(key);
  if(!generic)return "";
  const names=(rosterUnits||[]).map(unit=>norm(unit.rosterName||unit.name||""));
  const ultramarines=new Set(["captaintitus","lieutenanttitus","wardensofultramar","marneuscalgar","robouteguilliman","catosicarius","urielventris","tigurius","chieflibrariantigurius","캡틴타이투스","루테넌트타이투스","로부테길리먼","마르네우스칼가","우리엘벤트리스","카토시카리우스"]);
  return names.some(name=>ultramarines.has(name))?"Imperium - Ultramarines.json":"";
}
function catalogueFilesForFaction(faction="",rosterUnits=[]){
  const key=norm(faction),matched=FACTION_ALIASES.find(([alias])=>key.includes(norm(alias)));
  if(/티라니드|타이라니드/.test(faction))return ["Tyranids.json"];
  if(matched)return [...new Set([...matched.slice(1),rosterChapterFile(faction,rosterUnits)].filter(Boolean))];
  const fallback=CATALOGUE_FILES.find(file=>key.includes(norm(file.replace(/\.json$/i,"").replace(/^(Imperium|Chaos|Aeldari)\s*-\s*/i,""))));
  return fallback?[fallback]:[];
}
function fetchBsDataFile(file){
  const key=norm(file);if(bsDataFileCache.has(key))return bsDataFileCache.get(key);
  const url=BSDATA_BASE+encodeURIComponent(file),mirror=url.replace("https://raw.githubusercontent.com/BSData/wh40k-11e/main/","https://cdn.jsdelivr.net/gh/BSData/wh40k-11e@main/");
  const request=WarhammerDataCache.json([url,mirror]);
  bsDataFileCache.set(key,request);request.catch(()=>{if(bsDataFileCache.get(key)===request)bsDataFileCache.delete(key);});return request;
}
async function fetchConnectedCatalogues(seedFiles,requestToken){
  const catalogues=new Map(),seen=new Set(),queue=[...seedFiles],failed=[];
  while(queue.length){const batch=queue.splice(0,12).filter(file=>{const key=norm(file);if(seen.has(key))return false;seen.add(key);return true;});if(!batch.length)continue;
    const results=await Promise.all(batch.map(async file=>{try{return {file,raw:await fetchBsDataFile(file)};}catch(error){return {file,error};}}));if(requestToken!==catalogueLoadToken)return {catalogues:new Map(),failed:[]};
    for(const result of results){if(result.raw){catalogues.set(result.file,result.raw);const catalogue=result.raw.catalogue||result.raw;for(const link of catalogue.catalogueLinks||[]){if(link.type&&link.type!=="catalogue")continue;const name=String(link.name||"").trim();if(!name)continue;const linkedFile=/\.json$/i.test(name)?name:`${name}.json`;if(!seen.has(norm(linkedFile)))queue.push(linkedFile);}}else failed.push(`${result.file}: ${result.error?.message||"연결 실패"}`);}
    const completed=catalogues.size+failed.length,total=Math.max(completed+queue.length,seedFiles.length,1),percent=Math.max(currentConnectionProgress,22+Math.round(42*completed/total));
    updateDataConnectionProgress(percent,`BSData 카탈로그 확인 중 · ${completed}/${total}개 처리${queue.length?` · 대기 ${queue.length}개`:""}`);
  }
  return {catalogues,failed};
}
function loadCoreRulesFile(){if(!coreRulesLoadPromise)coreRulesLoadPromise=fetchBsDataFile(CORE_RULES_FILE).catch(error=>{coreRulesLoadPromise=null;throw error;});return coreRulesLoadPromise;}
let currentConnectionProgress=0;
const appLoadingTasks=new Map();
let rulesLoadingToken=null;
function refreshAppLoadingScreen(){
  const dialog=$("app-loading-screen"),message=$("app-loading-message"),progress=$("app-loading-progress");
  if(!dialog)return;
  if(!appLoadingTasks.size){if(dialog.open)dialog.close();return;}
  message.textContent=rulesLoadingToken&&appLoadingTasks.has(rulesLoadingToken)?$("data-status").textContent||"로스터와 규칙을 연결하는 중입니다.":[...appLoadingTasks.values()].at(-1);
  if(rulesLoadingToken&&appLoadingTasks.has(rulesLoadingToken))progress.value=currentConnectionProgress;
  else progress.removeAttribute("value");
  if(!dialog.open)dialog.showModal();
}
function beginAppLoading(message){const token=Symbol("app-loading");appLoadingTasks.set(token,message);refreshAppLoadingScreen();return token;}
function finishAppLoading(token){appLoadingTasks.delete(token);if(token===rulesLoadingToken)rulesLoadingToken=null;refreshAppLoadingScreen();}
$("app-loading-screen")?.addEventListener("cancel",event=>event.preventDefault());
function updateDataConnectionProgress(value,message,state="loading"){
  const progress=$("connection-progress"),percent=$("connection-progress-percent"),status=$("data-status"),panel=document.querySelector(".connection-progress-panel");
  currentConnectionProgress=Math.max(currentConnectionProgress,Math.max(0,Math.min(100,Number(value)||0)));
  if(progress)progress.value=currentConnectionProgress;
  if(percent)percent.textContent=state==="waiting"?"대기":`${Math.round(currentConnectionProgress)}%`;
  if(status){status.textContent=message;status.className=`data-status${state==="ready"?" ready":state==="error"?" error":""}`;}
  if(panel)panel.dataset.state=state;
  if(rulesLoadingToken&&appLoadingTasks.has(rulesLoadingToken))refreshAppLoadingScreen();
}
function enrichLocalFortykdcAbilities(units){
  const source=window.WarhammerFortykdcSource,approved=window.WARHAMMER_APPROVED_TRANSLATIONS?.translations||[];
  const clean=value=>String(value||"").replace(/<[^>]*>/g," ").replace(/[^\p{L}\p{N}]+/gu," ").trim().toLowerCase();
  return units.map(unit=>{
    const sourceId=unit.id.replace(/^40kdc-/,""),known=new Set(unit.profiles.filter(profile=>/abilit/i.test(profile.typeName||"")).map(profile=>norm(profile.name)));
    const additions=[],related=[],knownRelated=new Set((unit.abilities||[]).map(ability=>norm(ability.name)));
    for(const ability of source?.abilities(sourceId)||[]){
      if(!ability.name||!ability.description)continue;
      if(/^(Core|Faction)$/i.test(ability.type)){
        if(!knownRelated.has(norm(ability.name))){related.push({id:`wahapedia:${ability.sourceId}:${ability.id}`,name:ability.name,type:ability.type,description:ability.description});knownRelated.add(norm(ability.name));}
        continue;
      }
      if(known.has(norm(ability.name)))continue;
      const translated=approved.find(row=>row.name===ability.name&&row.source&&clean(row.source)===clean(ability.description));
      additions.push({id:`wahapedia:${ability.sourceId}:${ability.id}`,name:ability.name,typeName:"Abilities",characteristics:[{name:"Description",value:ability.description}],descriptionKo:translated?.translation||""});
      known.add(norm(ability.name));
    }
    return additions.length||related.length?{...unit,profiles:[...unit.profiles,...additions],abilities:[...(unit.abilities||[]),...related],note:"40kdc 유닛·장비와 Wahapedia 11판 규칙을 데이터시트 ID로 연결했습니다. 공급처 갱신일이 다를 수 있습니다."}:unit;
  });
}
const localRosterSignature=units=>(units||[]).map(item=>normalizeMatchName(item.rosterName||item.name||item)).filter(Boolean).sort().join("|");
let activeLocalRosterKey="";
async function loadLocalFortykdcData(meta,files){
  const key=files.join("|"),rosterKey=localRosterSignature(meta.rosterUnits);
  if(key===activeCatalogueKey&&rosterKey===activeLocalRosterKey&&db.units.length)return;
  currentConnectionProgress=0;activeCatalogueKey=key;activeLocalRosterKey=rosterKey;const requestToken=++catalogueLoadToken;
  db={edition:"11판",source:"40kdc 로컬 스냅샷",sourceVersion:"불러오는 중",units:[]};
  updateDataConnectionProgress(5,"검증용 40kdc 로컬 스냅샷을 연결 중…");render();
  const faction=KOREAN_FACTION_ALIASES.get(normalizeFactionAlias(meta.faction))||meta.faction||"";
  const result=await loadFortykdcFallback(faction,requestToken,meta.rosterUnits||[]);
  if(requestToken!==catalogueLoadToken)return;
  sourceRuleDescriptions.clear();sourceRuleDescriptionsById.clear();
  for(const unit of result.units)for(const ability of window.WarhammerFortykdcSource.abilities(unit.id.replace(/^40kdc-/,""))){
    if(!/^(Core|Faction)$/i.test(ability.type)||!ability.description)continue;
    sourceRuleDescriptions.set(textKey(ability.name),ability.description);
    if(ability.id)sourceRuleDescriptionsById.set(ability.id,ability.description);
  }
  const units=enrichLocalFortykdcAbilities(result.units);
  db={edition:"11판",source:"40kdc 로컬 스냅샷 · Wahapedia 능력 설명",sourceVersion:`${window.WarhammerFortykdcSource.version()} · ${units.length}개 유닛`,units};
  updateDataConnectionProgress(100,units.length?`로컬 자료 연결됨 · 유닛 ${units.length}개 · 기존 BSData 및 저장 로스터 유지`:`로컬 40kdc 자료를 불러오지 못했습니다${result.failed?` · 실패 ${result.failed}건`:""}`,units.length?"ready":"error");render();
}
async function loadRulesData(meta=parseRoster($("roster").value).meta){
  const files=catalogueFilesForFaction(meta.faction||"",meta.rosterUnits||[]);
  if(window.WarhammerFortykdcSource?.supports(meta.faction))return loadLocalFortykdcData(meta,files);
  if(!files.length){currentConnectionProgress=0;const requestToken=++catalogueLoadToken;activeCatalogueKey="";db={edition:"11판",source:"BSData 공개 저장소",sourceVersion:"진영 미확인",units:[]};updateDataConnectionProgress(8,`진영 데이터 파일을 특정하지 못했습니다: ${meta.faction||"진영 정보 없음"}. 공통 규칙 연결 중…`);try{const coreRaw=await loadCoreRulesFile();if(requestToken!==catalogueLoadToken)return;sourceRuleDescriptions.clear();sourceRuleDescriptionsById.clear();indexRuleDescriptions(coreRaw);updateDataConnectionProgress(100,"공통 규칙 연결됨 · 진영 편성표를 불러오면 카탈로그를 연결합니다.","ready");}catch(error){if(requestToken!==catalogueLoadToken)return;updateDataConnectionProgress(100,`진영 식별 실패 · 공통 규칙 연결도 실패 (${error?.message||"네트워크 오류"})`,"error");}render();return;}
  const key=files.join("|");if(key===activeCatalogueKey)return;currentConnectionProgress=0;activeCatalogueKey=key;const requestToken=++catalogueLoadToken;db={edition:"11판",source:`BSData · ${files.map(x=>x.replace(/\.json$/i,"")).join(" + ")}`,sourceVersion:"불러오는 중",units:[]};updateDataConnectionProgress(4,`11판 BSData 카탈로그 ${files.length}개와 공통 규칙 연결을 시작합니다…`);render();
  let rootDone=0;const rootResults=await Promise.all(files.map(async file=>{try{return {file,raw:await fetchBsDataFile(file)}}catch(error){return {file,error}}finally{rootDone++;updateDataConnectionProgress(8+Math.round(10*rootDone/files.length),`진영 카탈로그 확인 중 · ${rootDone}/${files.length}개 완료`);}}));if(requestToken!==catalogueLoadToken)return;
  const primary=rootResults.filter(item=>item.raw).map(item=>({file:item.file,raw:item.raw}));sourceRuleDescriptions.clear();sourceRuleDescriptionsById.clear();for(const item of primary)indexRuleDescriptions(item.raw);
  if(primary.length){const initial=primary.map(item=>adaptBsData(item.raw,"11판",item.file,primary.map(entry=>entry.raw))),units=Array.from(new Map(initial.flatMap(item=>item.units).map(unit=>[`${unit.edition}|${unit.id}`,unit])).values());db={edition:"11판",source:`BSData · ${primary.map(item=>item.file.replace(/\.json$/i,"")).join(" + ")}`,sourceVersion:`BSData 데이터시트 ${units.length}개 · 공통 규칙/세부 문구 연결 중`,units};updateDataConnectionProgress(20,`데이터시트 ${units.length}개 준비됨 · 연결 카탈로그와 공통 규칙을 이어서 불러옵니다…`);render();}
  updateDataConnectionProgress(22,"연결 카탈로그·공통 규칙·40kdc 보조 데이터를 확인 중…");let taskCount=0;const trackTask=(promise,label)=>promise.finally(()=>{taskCount++;updateDataConnectionProgress(64+Math.round(taskCount*8/3),`${label} 완료 · 추가 자료 ${taskCount}/3개 확인`);});
  const [{catalogues,failed},coreResult,fortykdcResult]=await Promise.all([trackTask(fetchConnectedCatalogues(files,requestToken),"연결 카탈로그"),trackTask(loadCoreRulesFile().then(raw=>({raw}),error=>({error})),"공통 규칙"),trackTask(loadFortykdcFallbackWithAbilities(meta.faction||"",requestToken),"40kdc 보조 데이터")]);if(requestToken!==catalogueLoadToken)return;
  const completePrimary=files.map(file=>({file,raw:catalogues.get(file)})).filter(item=>item.raw),coreRaw=coreResult.raw;updateDataConnectionProgress(92,"규칙 본문 색인과 유닛 중복 정리 중…");if(!completePrimary.length){sourceRuleDescriptions.clear();sourceRuleDescriptionsById.clear();if(coreRaw)indexRuleDescriptions(coreRaw);const fallback=fortykdcResult.units;db={edition:"11판",source:"40kdc-data 보조 데이터",sourceVersion:`BSData 연결 실패 · 40kdc 보조 데이터 ${fallback.length}개${coreRaw?" + 공통 규칙":""}`,units:fallback};updateDataConnectionProgress(100,fallback.length?`BSData 연결 실패 · 40kdc 보조 데이터 ${fallback.length}개로 대체 표시${fortykdcResult.failed?` · 미지원 ${fortykdcResult.failed}개`:""}`:`11판 진영 데이터 연결 실패 (${failed[0]||"BSData 저장소에서 파일을 찾지 못했습니다"})`,fallback.length?"ready":"error");render();return;}
  sourceRuleDescriptions.clear();sourceRuleDescriptionsById.clear();if(coreRaw)indexRuleDescriptions(coreRaw);const linkedRaw=[...catalogues.values(),...(coreRaw?[coreRaw]:[])];for(const raw of linkedRaw)indexRuleDescriptions(raw);const adapted=completePrimary.map(item=>adaptBsData(item.raw,"11판",item.file,linkedRaw)),bsUnits=Array.from(new Map(adapted.flatMap(item=>item.units).map(unit=>[`${unit.edition}|${unit.id}`,unit])).values()),bsNameIndex=new Map();for(const fallbackUnit of fortykdcResult.units)for(const name of [fallbackUnit.name,...(fallbackUnit.aliases||[])])bsNameIndex.set(normalizeMatchName(name),fallbackUnit);for(const unit of bsUnits){const supplement=[unit.name,...(unit.aliases||[])].map(name=>bsNameIndex.get(normalizeMatchName(name))).find(Boolean);if(supplement){unit.pointOptions=supplement.pointOptions;if(window.WARHAMMER_40KDC_LOCAL?.officialPointsUpdate&&supplement.pointOptions?.length)unit.points=supplement.points;unit.modelCount=supplement.modelCount;unit.wargearBudgets=supplement.wargearBudgets;unit.officialWargearCosts=supplement.officialWargearCosts;unit.attachmentRole=supplement.attachmentRole;if(supplement.modelGroups?.length)unit.modelGroups=supplement.modelGroups;if(supplement.wargearOptions?.length)unit.wargearOptions=supplement.wargearOptions;if(supplement.compositionSource)unit.compositionSource=supplement.compositionSource;}}const bsNames=new Set(bsUnits.flatMap(unit=>[unit.name,...(unit.aliases||[])].map(normalizeMatchName))),fallback=fortykdcResult.units.filter(unit=>![unit.name,...(unit.aliases||[])].map(normalizeMatchName).some(name=>bsNames.has(name))).map(unit=>({...unit,nameKo:translateTerms(unit.name)})),allUnits=[...bsUnits,...fallback];db={edition:"11판",source:`BSData · ${files.map(file=>file.replace(/\.json$/i,"")).join(" + ")} · 연결 카탈로그 ${catalogues.size}개${coreRaw?" + 공통 규칙":""} · 40kdc 보조`,sourceVersion:`11판 BSData ${bsUnits.length}개 · 40kdc 보조 ${fallback.length}개${coreRaw?" + 공통 규칙":""}`,units:allUnits};
  const connectionMessage=`연결됨 · BSData ${bsUnits.length}개 · 40kdc 보조 ${fallback.length}개 · 연결 카탈로그 ${catalogues.size}개${coreRaw?" · 공통 규칙 포함":" · 공통 규칙 파일 연결 실패"}${failed.length?` · 참조 파일 실패 ${failed.length}개`:""}${fortykdcResult.failed?` · 40kdc 미지원 ${fortykdcResult.failed}개`:""}`;updateDataConnectionProgress(100,connectionMessage,failed.length||!coreRaw?"error":"ready");render();
}
const loadRulesDataBase=loadRulesData;let pendingRulesLoad=null;
loadRulesData=function(meta=parseRoster($("roster").value).meta){
  const catalogueKey=catalogueFilesForFaction(meta.faction||"",meta.rosterUnits||[]).join('|'),isLocal=window.WarhammerFortykdcSource?.supports(meta.faction),key=isLocal?`${catalogueKey}#${localRosterSignature(meta.rosterUnits)}`:catalogueKey;
  if(pendingRulesLoad?.key===key)return pendingRulesLoad.promise;
  if(catalogueKey===activeCatalogueKey&&db.units.length&&(!isLocal||localRosterSignature(meta.rosterUnits)===activeLocalRosterKey))return loadRulesDataBase(meta);
  if(catalogueKey===activeCatalogueKey&&!db.units.length&&!isLocal)activeCatalogueKey='';
  const token=beginAppLoading("로스터와 규칙을 연결하는 중입니다.");
  rulesLoadingToken=token;
  const promise=loadRulesDataBase(meta),entry={key,promise};
  pendingRulesLoad=entry;
  promise.catch(error=>{if(token===rulesLoadingToken)updateDataConnectionProgress(100,`자료 연결 실패: ${error?.message||"네트워크 오류"}`,"error");});
  promise.finally(()=>{if(pendingRulesLoad===entry)pendingRulesLoad=null;finishAppLoading(token);}).catch(()=>{});
  return promise;
};
function canonicalStratFaction(meta){const f=norm(meta.faction||"");if(/ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars|adeptusastartes|spacemarines/.test(f))return "Space Marines";if(/craftworlds|asuryani|aeldari/.test(f))return "Aeldari";if(/chaosdaemons|daemons/.test(f))return "Chaos Daemons";if(/agentsoftheimperium/.test(f))return "Imperial Agents";return (meta.faction||"").split(" - ").filter(Boolean).at(-1)||"";}
function gameDataCardSlugs(meta){let f=norm(meta.faction||"");for(const [korean,english] of KOREAN_FACTION_ALIASES)if(f.includes(korean)){f=norm(english);break;}if(/ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars|adeptusastartes|spacemarines/.test(f)){const slugs=["space_marines"],chapter=[["blacktemplars","blacktemplar"],["bloodangels","bloodangels"],["darkangels","darkangels"],["deathwatch","deathwatch"],["spacewolves","spacewolves"]].find(([key])=>f.includes(key));if(chapter)slugs.push(chapter[1]);return slugs;}const entries=[["adeptasororitas","adeptasororitas"],["adeptuscustodes","adeptuscustodes"],["adeptusmechanicus","adeptusmechanicus"],["aeldari","aeldari"],["craftworlds","aeldari"],["agentsoftheimperium","agents"],["imperialagents","agents"],["astramilitarum","astramilitarum"],["imperialknights","imperialknights"],["greyknights","greyknights"],["chaosspacemarines","chaos_spacemarines"],["chaosdaemons","chaosdaemons"],["chaosknights","chaosknights"],["emperorschildren","emperors_children"],["deathguard","deathguard"],["thousandsons","thousandsons"],["worldeaters","worldeaters"],["genestealercults","gsc"],["leaguesofvotann","votann"],["drukhari","drukhari"],["necrons","necrons"],["orks","orks"],["tauempire","tau"],["tyranids","tyranids"]].find(([alias])=>f.includes(alias));return entries?[entries[1]]:[];}
const gameDataCardsBase="https://raw.githubusercontent.com/game-datacards/datasources/main/11th/gdc/";
function localizedRuleValue(value,language="ko"){if(value&&typeof value==="object")return String(value[language]||value.en||Object.values(value).find(x=>typeof x==="string")||"");return String(value??"");}
function detachmentLabel(value=currentRosterMeta.detachment||""){return String(value).replace(/^(?:detachment|편제)\s*:\s*/i,"").replace(/\s*\(\s*\d+\s*(?:(?:detachment\s*)?points?|pts?|dp)\s*\)\s*$/i,"").replace(/\s*[-–—]\s*\d+\s*(?:dp|detachment\s+points?)\s*$/i,"").trim();}
function setRosterDetachment(value,cost=""){const input=$("roster"),lines=input.value.split(/\r?\n/),suffix=cost!==""?` (${cost} detachment points)`:"",headerIndex=lines.findIndex(line=>/^\s*(?:DETACHMENT|편제)\s*:/i.test(line));if(headerIndex>=0)lines[headerIndex]=`DETACHMENT: ${value}${suffix}`;else{const existingIndex=lines.findIndex(line=>/^\s*.+?\(\s*\d+\s*detachment\s+points?\s*\)\s*$/i.test(line));if(existingIndex>=0)lines[existingIndex]=`${value}${suffix}`;else lines.unshift(`DETACHMENT: ${value}${suffix}`);}input.value=lines.join("\n");rememberRecentRoster();}
function detachmentNameMatches(a,b){const na=norm(a||""),nb=norm(b||"");if(!na||!nb)return false;if(na===nb)return true;const equivalents=value=>{const key=norm(value),out=new Set([key,norm(translateTerms(String(value||"")))]);for(const table of [translations,termTranslations,v2LabelTranslations])for(const [english,korean] of table)if(norm(english)===key||norm(korean)===key){out.add(norm(english));out.add(norm(korean));}return out;},aNames=equivalents(a),bNames=equivalents(b);return [...aNames].some(name=>bNames.has(name));}
function rosterDetachmentNameCandidates(value){return String(value||"").split(",").map(name=>name.replace(/\s*\([^)]*\)\s*$/g,"").trim()).filter(Boolean);}
function gameDataDetachmentMatches(source,item,selected){
  const options=rosterDetachmentOptions(selected);
  if(options.some(option=>detachmentNameMatches(option.detachment,item.detachment)||option.id&&option.id===item.detachment_id))return true;
  const selectedNames=rosterDetachmentNameCandidates(selected);
  if(selectedNames.some(name=>detachmentNameMatches(item.detachment,name)))return true;
  const catalogue=(source.detachments||[]).find(det=>item.detachment_id&&det.id===item.detachment_id);
  return Boolean(catalogue&&[localizedRuleValue(catalogue.name,"en"),localizedRuleValue(catalogue.name,"ko")].some(name=>selectedNames.some(selectedName=>detachmentNameMatches(name,selectedName))));
}
function externalRuleText(value){return String(value??"").replace(/\r/g,"\n").replace(/<br\s*\/?\s*>/gi,"\n").replace(/<\/(?:p|div|li|ul|ol)>/gi,"\n").replace(/<li\b[^>]*>/gi,"• ").replace(/<[^>]*>/g,"").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();}
function renderDetachmentRules(){const selected=detachmentLabel();if(!selected)return "";const cards=detachmentRules.map(rule=>{const name=localizedRuleValue(rule.name)||"편제 능력",parts=(rule.rules||[]).map(item=>externalRuleText(localizedRuleValue(item.text||item.description))).filter(Boolean),englishParts=(rule.rules||[]).map(item=>externalRuleText(localizedRuleValue(item.text||item.description,"en"))).filter(Boolean),description=parts.join("\n\n"),original=englishParts.join("\n\n");return `<details class="detachment-rule"><summary>${escapeHtml(name)}${rule.name?.en?` <small>${escapeHtml(rule.name.en)}</small>`:""}</summary><div class="detachment-rule-text">${renderRuleMarkup(description||"설명 본문이 데이터에 없습니다.")}</div>${original&&original!==description?`<details class="detachment-rule-original"><summary>영문 원문 보기</summary><div class="detachment-rule-text">${renderRuleMarkup(original)}</div></details>`:""}</details>`;}).join("");return `<details class="detachment-rules"><summary>선택 편제 능력 <span>${escapeHtml(selected)}${detachmentRules.length?` · ${detachmentRules.length}개`:""}</span></summary>${cards||`<p class="quick-stratagem-status">${escapeHtml(detachmentRulesStatus||`현재 연결된 규칙 자료에서 “${selected}”의 편제 능력을 찾지 못했습니다.`)}</p>`}</details>`;}
let dataDetachmentOverviewState=null;
function renderDataOverviewStratagemRows(stratagems){
  return stratagems.map(item=>{
    const name=stratagemDisplayName(item),english=stratagemEnglishSubtitle(item),when=externalRuleText(stratagemFieldText(item,"when"));
    const type=translateTerms(item.type||""),icons=stratagemSummaryIcons(item);
    return `<details class="data-overview-stratagem"><summary><span class="stratagem-title"><strong>${escapeHtml(name)}</strong>${english}${when?`<small class="data-stratagem-timing">${escapeHtml(when)}</small>`:""}</span><span class="data-stratagem-cost">${type?`<small>${escapeHtml(type)}</small>`:""}<b>${escapeHtml(String(item.cp??item.cost??"—"))} CP</b></span><span class="data-overview-stratagem-icons">${icons}</span></summary><div class="data-overview-stratagem-body">${renderStratagemField("시점",stratagemFieldText(item,"when"))}${renderStratagemField("대상",stratagemFieldText(item,"target"))}${renderStratagemField("효과",stratagemFieldText(item,"effect"))}${renderStratagemField("추가 효과",stratagemFieldText(item,"secondaryEffect"))}${renderStratagemField("제한",stratagemFieldText(item,"restrictions"))}${renderStratagemOriginal(item)}</div></details>`;
  }).join("");
}
function renderDataOverviewRuleGroup(kind,title,rules,emptyMessage){
  const cards=rules.map(rule=>{const name=localizedRuleValue(rule.name)||"규칙",english=localizedRuleValue(rule.name,"en"),description=factionRuleDescription(rule)||"설명 본문이 데이터에 없습니다.";return `<details class="stratagem-reference-card"><summary>${escapeHtml(name)}${english&&english!==name?` <small>${escapeHtml(english)}</small>`:""}</summary><div>${renderRuleMarkup(description)}</div></details>`;}).join("");
  return `<details class="stratagem-reference-group data-overview-rule-group" data-rule-section="${kind}"><summary>${title} <span>${rules.length}개</span></summary>${cards||`<p class="phase-empty">${escapeHtml(emptyMessage)}</p>`}</details>`;
}
function dataOverviewStratagemPhase(item){
  const phases=Array.isArray(item.phases)?item.phases:[item.phases||""];
  const listed=phases.filter(Boolean).join(" ").trim();
  const timing=(listed||stratagemFieldText(item,"when").split(/[.;]/)[0]).toLowerCase();
  if(/any phase|어느 단계|모든 단계/.test(timing))return 0;
  const ordered=[/command|지휘|battle.?shock|배틀쇼크/,/movement|이동/,/shooting|사격/,/charge|돌격/,/fight|근접 전투|백병전|전투 단계/];
  return Math.min(...ordered.map((pattern,index)=>pattern.test(timing)?index+1:99));
}
function dataOverviewDetachmentGroups(items,selected){
  const selectedKey=norm(selected),position=name=>{const found=selectedKey.indexOf(norm(name));return found<0?Number.MAX_SAFE_INTEGER:found;};
  const options=rosterDetachmentOptions(selected).slice().sort((a,b)=>position(a.detachment)-position(b.detachment));
  const groups=new Map();
  for(const item of items){
    const option=options.find(entry=>detachmentNameMatches(entry.detachment,item.detachment)||entry.id&&entry.id===item.detachmentId);
    const name=option?.detachment||item.detachment||selected,key=norm(name);
    if(!groups.has(key))groups.set(key,{name,items:[]});
    groups.get(key).items.push(item);
  }
  return [...groups.values()].sort((a,b)=>position(a.name)-position(b.name)||a.name.localeCompare(b.name)).map(group=>({...group,items:group.items.sort((a,b)=>dataOverviewStratagemPhase(a)-dataOverviewStratagemPhase(b)||stratagemDisplayName(a).localeCompare(stratagemDisplayName(b),"ko"))}));
}
function renderDataOverviewDetachmentStratagems(items,selected){
  return dataOverviewDetachmentGroups(items,selected).map(group=>`<section class="data-stratagem-detachment-group"><h3>${escapeHtml(translateTerms(group.name)||group.name)} <small>${group.items.length}개</small></h3>${renderDataOverviewStratagemRows(group.items)}</section>`).join("");
}
function renderDataDetachmentOverview(){
  const selected=detachmentLabel();
  if(!selected)return "";
  const common=uniqueStratagemItems(coreStratagems.filter(isCommonStratagem)),stratagems=selectedDetachmentStratagems(selected);
  const loading=stratagemLoadStatus==="불러오는 중"||stratagemLoadStatus==="대기 중";
  const commonEmpty=loading?"공용 스트라타젬을 연결하는 중입니다.":"연결된 자료에서 공용 스트라타젬을 찾지 못했습니다.";
  const empty=loading?"선택한 디테치먼트의 스트라타젬을 연결하는 중입니다.":`현재 연결된 자료에서 “${selected}”의 스트라타젬을 찾지 못했습니다.`;
  const armyRules=renderDataOverviewRuleGroup("faction","팩션 공통 규칙",factionArmyRules,loading?"팩션 공통 규칙을 연결하는 중입니다.":"연결된 팩션 공통 규칙이 없습니다.");
  const abilities=renderDataOverviewRuleGroup("detachment","선택 디태치먼트 능력",detachmentRules,loading?"선택한 디태치먼트 능력을 연결하는 중입니다.":detachmentRulesStatus||`현재 연결된 자료에서 “${selected}”의 디태치먼트 능력을 찾지 못했습니다.`);
  const group=(kind,title,items,message)=>`<details class="data-detachment-stratagems" data-stratagem-section="${kind}"><summary>${title} <span>${items.length}개</span></summary><div class="data-detachment-stratagem-list">${(kind==="detachment"?renderDataOverviewDetachmentStratagems(items,selected):renderDataOverviewStratagemRows(items))||`<p class="quick-stratagem-status">${escapeHtml(message)}</p>`}</div></details>`;
  return `<div class="data-overview-heading"><div><p class="eyebrow">CURRENT DETACHMENT</p><h2>${escapeHtml(translateTerms(selected)||selected)}</h2><small>${escapeHtml(rosterFactionLabel())} · 현재 로스터 선택</small></div><button type="button" class="quiet" data-open-stratagem-page>전체 스트라타젬</button></div>${armyRules}${abilities}${group("common","공용 스트라타젬",common,commonEmpty)}${group("detachment","선택 편제 스트라타젬",stratagems,empty)}`;
}
function updateDataDetachmentOverview(){
  const section=$("data-detachment-overview"),selected=detachmentLabel();
  if(!section)return;
  const next={selected,faction:currentRosterMeta.faction||"",stratagems:coreStratagems,armyRules:factionArmyRules,rules:detachmentRules,status:stratagemLoadStatus,ruleStatus:detachmentRulesStatus,translations:translations.size};
  const previous=dataDetachmentOverviewState;
  if(!previous||Object.keys(next).some(key=>next[key]!==previous[key])){
    const keepOpen=previous?.selected===selected&&previous?.faction===next.faction;
    const expanded=keepOpen?[...section.querySelectorAll(".data-detachment-stratagems[open]")].map(item=>item.dataset.stratagemSection):[];
    const expandedRules=keepOpen?[...section.querySelectorAll(".data-overview-rule-group[open]")].map(item=>item.dataset.ruleSection):[];
    section.innerHTML=renderDataDetachmentOverview();
    for(const item of section.querySelectorAll(".data-detachment-stratagems"))if(expanded.includes(item.dataset.stratagemSection))item.open=true;
    for(const item of section.querySelectorAll(".data-overview-rule-group"))if(expandedRules.includes(item.dataset.ruleSection))item.open=true;
    dataDetachmentOverviewState=next;
  }
  section.hidden=!selected||$("results").hidden;
}
async function loadCoreStratagems(){
  const requestToken=++stratLoadToken;coreStratagems=[];factionStratagemCount=0;factionDatasets=[];factionArmyRules=[];factionDetachmentCatalog=[];factionEnhancements=[];detachmentRules=[];detachmentEnhancements=[];detachmentRulesStatus="선택 편제 능력을 불러오는 중입니다.";stratagemLoadStatus="불러오는 중";renderQuickStratagemNav();updateDataDetachmentOverview();if($("stratagem-page")&&!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();
  let detachmentDataLoaded=false;
  try{
    let data=null,lastError=null;
    for(const url of STRATAGEM_DATA_URLS){
      try{const candidate=await fetchStratagemJson(url);if(!candidate?.factions||typeof candidate.factions!=="object")throw new Error("stratagem data schema mismatch");data=candidate;break;}
      catch(error){lastError=error;}
      if(requestToken!==stratLoadToken)return;
    }
    if(requestToken!==stratLoadToken)return;
    const all=[],isCore=(key,value)=>norm(key)==="core"||norm(localizedRuleValue(value.name,"en"))==="corerules";let commonSourceCount=0;
    if(data)for(const [key,value] of Object.entries(data.factions))if(isCore(key,value)){const {common,challenger}=coreStratagemSourceItems(value);commonSourceCount+=common.length;all.push(...common,...challenger);}
    const selected=detachmentLabel(),slugs=gameDataCardSlugs(currentRosterMeta);
    if(slugs.length){const fetched=await Promise.all(slugs.map(async slug=>{const urls=[`${gameDataCardsBase}${slug}.json`,`https://cdn.jsdelivr.net/gh/game-datacards/datasources@main/11th/gdc/${slug}.json`];let error;for(const url of urls)try{return await fetchStratagemJson(url);}catch(e){error=e;}console.warn(`Detachment data unavailable for ${slug}`,error);return null;}));if(requestToken!==stratLoadToken)return;const datasets=fetched.filter(Boolean);detachmentDataLoaded=datasets.length>0;factionDatasets=datasets;factionArmyRules=datasets.flatMap(source=>source.rules?.army||[]);factionDetachmentCatalog=datasets.flatMap(source=>{const metadata=source.detachments||[],byId=new Map(metadata.map(item=>[item.id,item])),ruleEntries=(source.rules?.detachment||[]).map(item=>{const meta=byId.get(item.detachment_id)||metadata.find(candidate=>detachmentNameMatches(localizedRuleValue(candidate.name,"en"),item.detachment));return {...(meta||{}),...item,detachment:item.detachment||localizedRuleValue(meta?.name,"en"),sourceFaction:item.faction||meta?.faction||localizedRuleValue(source.name,"en"),metadata:meta||null};}),ruleIds=new Set(ruleEntries.map(item=>item.detachment_id||item.metadata?.id));return [...ruleEntries,...metadata.filter(item=>!ruleIds.has(item.id)).map(item=>({...item,detachment:localizedRuleValue(item.name,"en"),sourceFaction:item.faction||localizedRuleValue(source.name,"en"),metadata:item,rules:[]}))];});factionEnhancements=datasets.flatMap(source=>source.enhancements||[]);
      const detRules=datasets.flatMap(source=>(source.rules?.detachment||[]).filter(rule=>gameDataDetachmentMatches(source,rule,selected)).flatMap(rule=>rule.rules||[]));detachmentRules=Array.from(new Map(detRules.map(rule=>[`${norm(localizedRuleValue(rule.name,"en"))}|${norm((rule.rules||[]).map(item=>localizedRuleValue(item.text||item.description,"en")).join(" "))}`,rule])).values());detachmentEnhancements=factionEnhancements;
      const selectedStratagems=datasets.flatMap(source=>(source.stratagems||[]).map(item=>({id:`gdc11-${item.id}`,name:localizedRuleValue(item.name,"en"),nameKo:localizedRuleValue(item.name,"ko"),type:item.type||item.category||"",cp:item.cost,phases:item.phase||[],when:localizedRuleValue(item.when),target:localizedRuleValue(item.target),targetEn:localizedRuleValue(item.target,"en"),effect:localizedRuleValue(item.effect),secondaryEffect:localizedRuleValue(item.secondary_effect),secondaryEffectCost:item.secondary_effect_cost,restrictions:localizedRuleValue(item.restrictions),detachment:localizedRuleValue(item.detachment,"en"),detachmentId:item.detachment_id||"",detachmentFaction:item.detachment_faction||item.detachmentFaction||localizedRuleValue(source.name,"en"),isCore:false,source:"game-datacards 11th"})));factionStratagemCount=selectedStratagems.filter(item=>item.detachment&&(isRosterDetachment(item.detachment,selected)||rosterDetachmentOptions(selected).some(option=>option.id&&option.id===item.detachmentId))).length;all.push(...selectedStratagems);
      detachmentRulesStatus=detachmentRules.length?"":datasets.length?`연결 데이터에서 선택 편제 “${selected||"(편제 미지정)"}” 규칙을 찾지 못했습니다.`:`편제 데이터 연결에 실패했습니다. 네트워크나 데이터 제공처 상태를 확인해 주세요.`;
    }else detachmentRulesStatus=`“${canonicalStratFaction(currentRosterMeta)||currentRosterMeta.faction||"현재 진영"}”의 편제 자료 파일을 찾지 못했습니다.`;
    if(requestToken!==stratLoadToken)return;
    coreStratagems=Array.from(new Map(all.filter(x=>!x.noCp&&x.name).map(x=>[x.id?`${x.isCore?"core":"faction"}|${x.id}`:`${norm(localizedRuleValue(x.name,"en")||x.name)}|${x.cp??x.cost}`,{...x,name:localizedRuleValue(x.name,"en")||x.name,nameKo:x.nameKo||localizedRuleValue(x.name,"ko"),cp:x.cp??x.cost}])).values());
    stratagemLoadStatus=coreStratagems.length?`연결 완료 · ${coreStratagems.filter(isCommonStratagem).length}개 공통${factionStratagemCount?` + 선택 편제 ${factionStratagemCount}개`:""}`:commonSourceCount?"연결 실패 · 공용 Core 항목에서 표시할 CP 스트라타젬을 찾지 못했습니다.":`연결 실패 · ${lastError?.message||"공용 Core 데이터가 비어 있습니다. 다시 연결해 주세요."}`;
    renderQuickStratagemNav();updateDataDetachmentOverview();if($("stratagem-page")&&!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();if($("assistant-page")&&!$("assistant-page").hidden)$("assistant-page").innerHTML=renderAssistantPage(parseRoster($("roster").value));
    if($("results").querySelector('.card-head[aria-expanded="true"]'))render();
  }catch(error){
    if(requestToken!==stratLoadToken)return;coreStratagems=[];factionStratagemCount=0;factionDatasets=[];factionArmyRules=[];factionDetachmentCatalog=[];factionEnhancements=[];detachmentRules=[];detachmentRulesStatus=error?.message||"네트워크 또는 데이터 형식 오류";stratagemLoadStatus=`연결 실패 · ${error?.message||"네트워크 또는 데이터 형식 오류"}`;console.warn("Stratagem data load failed",error);renderQuickStratagemNav();updateDataDetachmentOverview();if($("stratagem-page")&&!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();
  }
}
const loadCoreStratagemsBase=loadCoreStratagems;
loadCoreStratagems=async function(){const token=beginAppLoading("스트라타젬 자료를 불러오는 중입니다.");try{return await loadCoreStratagemsBase();}finally{finishAppLoading(token);}};
function applyV2TranslationPayload(payload,replace=false){
  if(!payload||!Array.isArray(payload.translations))return 0;
  if(replace){v2LabelTranslations.clear();v2RuleTranslations.clear();v2RuleTranslationsById.clear();}
  for(const raw of payload.translations){
    const item={...raw,edition:String(raw.edition||payload.edition||"")};
    if(item.kind==="label"&&item.name&&item.translation)v2LabelTranslations.set(textKey(item.name),item.translation);
    else if(item.name&&item.source&&item.translation){
      v2RuleTranslations.set(ruleFeedKey(item.name,item.source),item.translation);
      const idKey=ruleIdentityKey(item.id);if(idKey){const records=v2RuleTranslationsById.get(idKey)||[],recordKey=entry=>`${sourceFileKey(entry.file)}|${textKey(entry.kind)}|${ruleFeedKey(entry.name,entry.source)}`,existing=records.findIndex(entry=>recordKey(entry)===recordKey(item));if(existing>=0)records[existing]=item;else records.push(item);v2RuleTranslationsById.set(idKey,records);}
    }
  }
  termTranslationRevision++;
  return payload.translations.length;
}
const bundledTranslationCount=applyV2TranslationPayload(window.WARHAMMER_APPROVED_TRANSLATIONS,true);
function loadV2TranslationFeed(){
  const button=$("load-translations"),status=$("translation-feed-status");
  if(!v2TranslationFeed){if(status){status.textContent="번역 피드 주소를 입력하면 승인된 번역을 불러와 편성표에 적용합니다.";status.className="translation-feed-status";}return;}
  if(button){button.disabled=true;button.setAttribute("aria-busy","true");button.innerHTML='<span class="translation-loading-gear" aria-hidden="true">⚙</span><span>번역 불러오는 중…</span>';}
  if(status){status.textContent=`Google Sheets에서 최신 승인 번역 확인 중… · GitHub 번역 ${bundledTranslationCount}개 적용됨`;status.className="translation-feed-status";}
  let feedUrl;try{feedUrl=new URL(v2TranslationFeed);if(feedUrl.protocol!=="https:"||feedUrl.hostname!=="script.google.com"&&feedUrl.hostname!=="script.googleusercontent.com")throw new Error("Google Apps Script HTTPS 웹 앱 주소를 확인하세요.");}catch(err){finishError(err.message||"주소 형식이 올바르지 않습니다.");return;}
  const callback=`v2Translation_${Date.now()}_${Math.floor(Math.random()*1e6)}`,script=document.createElement("script");feedUrl.searchParams.set("callback",callback);
  const cleanup=()=>{delete window[callback];script.remove();if(button){button.disabled=false;button.removeAttribute("aria-busy");button.textContent="시트 최신 번역 불러오기";}};
  const timer=setTimeout(()=>finishError("응답 시간이 초과됐습니다. 배포 URL과 웹 앱 액세스 설정을 확인하세요."),60000);
  function finishError(message){clearTimeout(timer);cleanup();if(status){status.textContent=`Google Sheets 최신 확인 실패 · GitHub 번역 ${bundledTranslationCount}개 사용 중 · ${message}`;status.className="translation-feed-status error";}}
  window[callback]=payload=>{clearTimeout(timer);if(!payload||!Array.isArray(payload.translations)){finishError("피드 응답 형식이 예상과 다릅니다.");return;}applyV2TranslationPayload(payload,true);cleanup();if(status){status.textContent=`GitHub 기본 번역 ${bundledTranslationCount}개 적용 · Google Sheets 승인 번역 ${payload.translations.length}개 최신본 적용`;status.className="translation-feed-status ready";}render();};
  script.onerror=()=>finishError("웹 앱에서 익명 접근을 허용하는지 확인하세요.");script.src=feedUrl.toString();document.head.appendChild(script);
}
function normalizeLoadoutText(value=""){return String(value).normalize("NFKC").toLowerCase().replace(/[^a-z0-9가-힣]+/g," ").replace(/\s+/g," ").trim();}
function weaponBaseName(profile){return String(profile?.name||"").replace(/^[\s➤▶▸→➢]+/u,"").split(/\s+-\s+/)[0].replace(/\s*\([^)]*\)\s*$/,"" ).trim();}
function weaponProfileModeName(profile){const name=String(profile?.name||"").replace(/^[\s➤▶▸→➢]+/u,""),base=weaponBaseName(profile);return name.slice(base.length).replace(/^\s*(?:-|\()\s*/,"").replace(/\)\s*$/ ,"").trim();}
function weaponRosterAliases(name=""){
  const key=normalizeLoadoutText(weaponBaseName({name}));
  const aliases={
    "master-crafted chainsword":["명장제조 체인소드"],
    "astartes chainsword":["체인소드"],
    "chainsword":["체인소드"],
    "master-crafted bolter":["명장제조 볼터","명장제조 볼트건"],
    "power fist":["파워 피스트"],
    "twin power fists":["twin power fist","트윈 파워 피스트"],
    "twin power fist":["twin power fists","트윈 파워 피스트"],
    "power weapon":["역장 무기","파워 무기","파워 웨폰"],
    "storm shield":["astartes shield","아스타르테스 방패"],
    "boltgun":["bolt gun","볼트건","볼트 건","볼터"],
    "bolt gun":["boltgun","볼트건","볼트 건","볼터"],
    "bolt rifle":["볼트 라이플","볼트 소총"],
    "bolt pistol":["볼트 피스톨","볼트 권총"],
    "plasma incinerator":["플라스마 소각기","플라즈마 소각기"],
    "scout shotgun":["shotgun","샷건"],
    "astartes shotgun":["shotgun","샷건"],
    "shotgun":["샷건"],
    "combat shotgun":["전투 샷건","샷건"],
    "heavy bolter":["헤비 볼터","헤비볼터","중형 볼터"],
    "multi-melta":["멀티멜타","멀티 멜타"],
    "missile launcher":["rocket launcher","미사일 런처","미사일 발사기","로켓 런처"],
    "stormfury missile launcher":["스톰퓨리 미사일 발사기"],
    "scout sniper rifle":["sniper rifle","저격 소총","스나이퍼 라이플"],
    "sniper rifle":["저격 소총","스나이퍼 라이플","저격총"],
    "pyreblaster":["파이어블래스터","파이어 블래스터","파이어블라스터","파이어 블라스터","파이어 블래스터"],
    "close combat weapon":["근접 무기","근접전 무기"]
  };
  return Object.entries(aliases).find(([name])=>normalizeLoadoutText(name)===key)?.[1]||[];
}
function weaponLabels(profile){const names=[profile?.name,weaponBaseName(profile),weaponName(profile?.name||""),weaponName(weaponBaseName(profile)),weaponName(profile?.name||"").match(/^(.+?)\s+\([^)]+\)$/)?.[1],weaponName(weaponBaseName(profile)).match(/^(.+?)\s+\([^)]+\)$/)?.[1],translateTerms(profile?.name||""),translateTerms(weaponBaseName(profile)),profileDisplayName(profile),...weaponRosterAliases(profile?.name||""),...(profile?.rosterAliases||[])];return [...new Set(names.filter(Boolean))].sort((a,b)=>b.length-a.length);}
function loadoutHasWeaponLabels(loadout,labels){const padded=` ${normalizeLoadoutText(loadout)} `;return labels.map(normalizeLoadoutText).filter(label=>/[가-힣]/.test(label)?label.replace(/\s/g,"").length>=2:label.length>=4).some(label=>padded.includes(` ${label} `));}
function weaponRosterItemMatches(profile,item,profileSet=[]){
  const value=normalizeLoadoutText(item);
  if(!value)return false;
  const variants=[profile,...profileSet.filter(candidate=>candidate!==profile&&normalizeLoadoutText(weaponBaseName(candidate))===normalizeLoadoutText(weaponBaseName(profile)))];
  const names=[...weaponLabels(profile),...weaponRosterAliases(weaponBaseName(profile)),...variants.map(weaponBaseName)];
  return names.some(name=>normalizeLoadoutText(name)===value);
}
function weaponIsEquipped(profile,loadout,profileSet=[]){
  if(!loadout)return false;
  const variant=String(profile?.name||"").match(/^(.+?)\s+-\s+(.+)$/),base=weaponBaseName(profile);
  const peers=(profileSet||[]).filter(candidate=>candidate!==profile&&normalizeLoadoutText(weaponBaseName(candidate))===normalizeLoadoutText(base));
  if(variant&&peers.length){
    const specific=[profile.name,profileDisplayName(profile),translateTerms(profile.name)];
    if(loadoutHasWeaponLabels(loadout,specific))return true;
    const modeProfiles=[profile,...peers].filter(candidate=>/\s+-\s+/.test(candidate.name||"")&&!/\b(?:standard|supercharged)\b/i.test(candidate.name||""));
    if(modeProfiles.length>1){
      if(modeProfiles.some(candidate=>loadoutHasWeaponLabels(loadout,[candidate.name,profileDisplayName(candidate),translateTerms(candidate.name)])))return modeProfiles.includes(profile);
      if(loadoutHasWeaponLabels(loadout,[base,translateTerms(base),...weaponRosterAliases(base)]))return modeProfiles.includes(profile);
    }
    if(peers.some(candidate=>loadoutHasWeaponLabels(loadout,[candidate.name,profileDisplayName(candidate),translateTerms(candidate.name)])))return false;
    if(/\bstandard\b/i.test(variant[2]))return loadoutHasWeaponLabels(loadout,[base,translateTerms(base),...weaponRosterAliases(base)]);
    if(/\bsupercharged\b/i.test(variant[2]))return false;
    // A base weapon name (e.g. Bolt Rifle) equips every firing profile
    // belonging to that physical weapon (e.g. Focused Fire and Saturation).
    return loadoutHasWeaponLabels(loadout,[base,translateTerms(base),...weaponRosterAliases(base)]);
  }
  return loadoutHasWeaponLabels(loadout,weaponLabels(profile));
}
function replaceRosterWeaponChoice(unitIndex,targetName,targetType,sourceName=""){
  const box=$("roster"),source=box.value,parsed=parseRoster(source),unit=parsed.units[unitIndex],target=findDataUnit(unit?.rosterName);
  if(!unit||!target||target.candidates)return {message:"유닛 데이터를 확정하지 못해 원본을 수정하지 않았습니다."};
  const data=target.unit,category=/ranged/i.test(targetType)?"ranged":/melee/i.test(targetType)?"melee":"other",sameCategory=p=>/weapon/i.test(p.typeName||"")&&(category==="ranged"?/ranged/i.test(p.typeName||""):category==="melee"?/melee/i.test(p.typeName||""):!/ranged|melee/i.test(p.typeName||"")),all=(data.profiles||[]).filter(sameCategory),gear=normalizeLoadoutText([unit.equipment||"",...(unit.equipmentLines||[])].join(" ")),active=all.filter(p=>weaponIsEquipped(p,gear,all)),activeBases=[...new Map(active.map(p=>[normalizeLoadoutText(weaponBaseName(p)),p])).values()],desired=all.find(p=>p.name===targetName);
  if(!desired)return {message:"선택한 무기 프로필을 찾지 못했습니다."};
  const current=sourceName?activeBases.find(p=>normalizeLoadoutText(weaponBaseName(p))===normalizeLoadoutText(sourceName)):activeBases.length===1?activeBases[0]:null;
  if(!current&&activeBases.length>1)return {needsChoice:true,choices:activeBases.map(p=>({name:weaponBaseName(p),label:profileDisplayName(p)}))};
  if(!current)return {message:"현재 장착 무기를 원문에서 찾지 못했습니다. 편성표의 장비 표기를 확인해 주세요."};
  if(normalizeLoadoutText(weaponBaseName(current))===normalizeLoadoutText(weaponBaseName(desired)))return {message:"이미 같은 무기가 장착되어 있습니다."};
  const lines=source.split(/\r?\n/),start=unit.sourceLineIndex,end=parsed.units[unitIndex+1]?.sourceLineIndex??lines.length,matchLabels=weaponLabels(current).filter(x=>x.length>=4),matches=[];
  for(let i=start;i<end;i++){const line=lines[i]||"";if(i!==start&&!/^\s*[•●▪*-]/.test(line))continue;for(const label of matchLabels){const haystack=line.toLocaleLowerCase(),needle=label.toLocaleLowerCase();let at=0;while((at=haystack.indexOf(needle,at))>=0){matches.push({lineIndex:i,at,label});at+=needle.length;}}}
  const unique=[...new Map(matches.map(m=>[`${m.lineIndex}:${m.at}`,m])).values()],oneRepeatedEntry=unique.length>1&&new Set(unique.map(m=>`${m.lineIndex}|${m.label}`)).size===1;
  if(!unique.length||unique.length>1&&!oneRepeatedEntry)return {message:"선택한 장착 무기의 원문 위치를 하나로 특정하지 못했습니다. 편성표는 그대로 두었습니다."};
  const found=unique[0],raw=lines[found.lineIndex],isKorean=/[가-힣]/.test(found.label),replacement=isKorean?(weaponRosterAliases(weaponBaseName(desired))[0]||translateTerms(weaponBaseName(desired))||weaponBaseName(desired)):weaponBaseName(desired);
  if(oneRepeatedEntry){const escaped=found.label.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");lines[found.lineIndex]=raw.replace(new RegExp(escaped,"gi"),replacement);}else lines[found.lineIndex]=raw.slice(0,found.at)+replacement+raw.slice(found.at+found.label.length);
  box.value=lines.join("\n");return {ok:true,message:"편성표 원문의 무기 장비를 바꿨습니다."};
}
function rosterAttachedRoleLabel(role){return ({Leader:"리더",Bodyguard:"경호 유닛",Support:"지원",리더:"리더",경호원:"경호 유닛",지원:"지원"})[role]||role||"";}
function rosterAttachmentParents(units){
  const parents=new Map(),groups=new Map();
  const role=unit=>String(unit.attachedAs||"").toLowerCase();
  const isBodyguard=unit=>/^(?:bodyguard|경호원)$/.test(role(unit));
  const isLeader=unit=>/^(?:leader|리더)$/.test(role(unit));
  const isAttachedCharacter=unit=>{
    if(/^(?:leader|support|리더|지원)$/.test(role(unit)))return true;
    const found=findDataUnit(unit.rosterName),keywords=found?.unit?.keywords||[];
    return keywords.some(keyword=>/^(?:character|캐릭터)$/i.test(String(keyword)));
  };
  const matchAttachedTo=(unit,index)=>{
    if(Number.isInteger(unit.attachedToIndex)&&unit.attachedToIndex!==index&&units[unit.attachedToIndex])return unit.attachedToIndex;
    if(!unit.attachedTo)return -1;
    const target=normalizeMatchName(unit.attachedTo);
    if(!target)return -1;
    const exact=units.findIndex((candidate,i)=>i!==index&&normalizeMatchName(candidate.rosterName)===target);
    if(exact>=0)return exact;
    const candidates=units.map((candidate,i)=>({i,name:normalizeMatchName(candidate.rosterName)}))
      .filter(candidate=>candidate.i!==index&&candidate.name&&(target.includes(candidate.name)||candidate.name.includes(target)))
      .sort((a,b)=>b.name.length-a.name.length);
    return candidates[0]?.i??-1;
  };
  let groupKey="",groupMembers=[];
  const saveGroup=()=>{if(groupMembers.length>1){if(!groups.has(groupKey))groups.set(groupKey,[]);groups.get(groupKey).push(...groupMembers);}groupMembers=[];};
  units.forEach((unit,index)=>{if(unit.attachedGroup!==groupKey){saveGroup();groupKey=unit.attachedGroup||"";}if(unit.attachedGroup)groupMembers.push(index);});saveGroup();
  for(const members of groups.values()){
    if(members.length<2)continue;
    const host=members.find(index=>isBodyguard(units[index]))??members.find(index=>!units[index].attachedAs)??members.find(index=>isLeader(units[index]))??members[0];
    for(const index of members)if(index!==host&&!units[index].attachedTo)parents.set(index,host);
  }
  units.forEach((unit,index)=>{const explicit=matchAttachedTo(unit,index);if(explicit<0)return;const target=units[explicit],currentIsAttached=isAttachedCharacter(unit),targetIsAttached=isAttachedCharacter(target);if(targetIsAttached&&!currentIsAttached)parents.set(explicit,index);else parents.set(index,explicit);});
  return parents;
}
function rosterUnitRenderOrder(units){
  const parents=rosterAttachmentParents(units),children=new Map(),order=[],emitted=new Set();
  const roleRank=unit=>{const role=String(unit.attachedAs||"").toLowerCase();return /^(?:leader|리더)$/.test(role)?0:/^(?:support|지원)$/.test(role)?1:2;};
  for(const [child,parent] of parents){if(!children.has(parent))children.set(parent,[]);children.get(parent).push(child);}
  const appendGroup=(root,depth=0)=>{if(emitted.has(root)||depth>units.length)return;order.push(root);emitted.add(root);const attached=children.get(root)||[];attached.sort((a,b)=>roleRank(units[a])-roleRank(units[b])||a-b);for(const child of attached)appendGroup(child,depth+1);};
  units.forEach((_,index)=>{if(!parents.has(index))appendGroup(index);});
  units.forEach((_,index)=>{if(!emitted.has(index))appendGroup(index);});
  return order;
}
function weaponEquippedModelCount(profile,rosterUnit,unitCount,profileSet=[]){
  const assignments=(rosterUnit.modelLoadouts||[]).flatMap(group=>group.items.filter(item=>weaponRosterItemMatches(profile,item.name,profileSet)).map(item=>({group,count:item.count})));
  if(assignments.length)return Math.min(Math.max(1,Number(unitCount)||1),assignments.reduce((sum,item)=>sum+item.count,0));
  const lines=[rosterUnit.equipment||"",...(rosterUnit.equipmentLines||[])].map(line=>String(line||"").trim()).filter(Boolean);
  const uniqueLines=[...new Set(lines)],matching=uniqueLines.filter(line=>weaponIsEquipped(profile,line,profileSet));
  if(!matching.length)return Math.max(1,Number(unitCount)||1);
  const countLines=sourceLines=>{
    let specificTotal=0,fallbackTotal=0;
    for(const line of sourceLines){
      if(!weaponIsEquipped(profile,line,profileSet))continue;
      const segments=line.split(/,(?![^()]*\))/).map(part=>part.trim()),explicit=segments
        .map(segment=>({segment,count:Number(segment.match(/^(\d+)\s*x\s*/i)?.[1]||0)}))
        .filter(item=>item.count&&weaponIsEquipped(profile,item.segment.replace(/^\d+\s*x\s*/i,""),profileSet));
      if(explicit.length){specificTotal+=explicit.reduce((sum,item)=>sum+item.count,0);continue;}
      const modelLine=line.match(/^\s*(\d+)\s*x\s+[^:]+:\s*(.+)$/i);
      if(modelLine&&weaponIsEquipped(profile,modelLine[2],profileSet)){specificTotal+=Number(modelLine[1]);continue;}
      const quantityLine=line.match(/^\s*(\d+)\s*x\s+/i);
      if(quantityLine){specificTotal+=Number(quantityLine[1]);continue;}
      fallbackTotal+=Math.max(1,Number(unitCount)||1);
    }
    return {specificTotal,fallbackTotal};
  };
  const detailed=countLines(rosterUnit.equipmentLines||[]),all=countLines([rosterUnit.equipment||"",...(rosterUnit.equipmentLines||[])]);
  const total=detailed.specificTotal||all.specificTotal||all.fallbackTotal||detailed.fallbackTotal;
  return Math.min(Math.max(1,Number(unitCount)||1),Math.max(1,total));
}
function weaponLoadoutAssignments(profile,rosterUnit,unitCount,profileSet=[]){
  const groups=rosterUnit.modelLoadouts||[];
  if(groups.length){
    const matched=new Map();
    for(const group of groups)for(const item of group.items)if(weaponRosterItemMatches(profile,item.name,profileSet)){const key=normalizeLoadoutText(group.name),prior=matched.get(key);matched.set(key,{name:group.name,models:group.models,count:(prior?.count||0)+item.count});}
    return [...matched.values()];
  }
  const gear=[rosterUnit.equipment||"",...(rosterUnit.equipmentLines||[])].join(" ");
  return weaponIsEquipped(profile,gear,profileSet)?[{name:"편성 전체",models:Math.max(1,Number(unitCount)||1),count:weaponEquippedModelCount(profile,rosterUnit,unitCount,profileSet)}]:[];
}
function weaponProfilesLoadoutAssignments(profiles,rosterUnit,unitCount,profileSet=[]){
  const merged=new Map();
  for(const profile of profiles)for(const assignment of weaponLoadoutAssignments(profile,rosterUnit,unitCount,profileSet)){const key=normalizeLoadoutText(assignment.name),prior=merged.get(key);merged.set(key,{...assignment,count:Math.max(prior?.count||0,assignment.count)});}
  return [...merged.values()];
}
function unmatchedRosterWeapons(rosterUnit,profiles,profileSet=[]){
  const groups=rosterUnit.modelLoadouts||[],matched=new Set();
  for(const profile of profiles)for(const group of groups)for(const item of group.items)if(weaponRosterItemMatches(profile,item.name,profileSet))matched.add(`${group.name}|${normalizeLoadoutText(item.name)}`);
  return groups.flatMap(group=>group.items.filter(item=>!matched.has(`${group.name}|${normalizeLoadoutText(item.name)}`)).map(item=>({...item,group:group.name,models:group.models})));
}
function equippedWargearProfiles(rosterUnit,profiles,unitCount){
  return profiles.filter(profile=>/^(?:abilities|wargear)$/i.test(profile.typeName||""))
    .map(profile=>({profile,assignments:weaponLoadoutAssignments(profile,rosterUnit,unitCount,profiles)}))
    .filter(item=>item.assignments.length);
}
function rosterUnitAttackBuffs(units,attachmentParents,unitIndex,meta={}){
  let root=unitIndex;const visited=new Set();while(attachmentParents.has(root)&&!visited.has(root)){visited.add(root);root=attachmentParents.get(root);}
  const members=new Set([root]);let grew=true;while(grew){grew=false;for(const [child,parent] of attachmentParents)if(members.has(parent)&&!members.has(child)){members.add(child);grew=true;}}
  const foundBuffs=new Map();
  for(const sourceIndex of members){const rosterUnit=units[sourceIndex],found=rosterUnit&&findDataUnit(rosterUnit.rosterName);if(!found||found.candidates||!found.unit)continue;const sourceUnit=found.unit,sourceName=sourceUnit.nameKo||tr(sourceUnit.name)||rosterUnit.rosterName,abilities=[...(sourceUnit.abilities||[]).filter(item=>ruleAppliesToRoster(item,meta,sourceUnit)).map(item=>({name:item.name||item.baseName||"규칙",description:item.description||sourceDescriptionFor(item.name||item.baseName||""),id:item.targetId})),...(sourceUnit.profiles||[]).map(item=>({name:item.name||"규칙",description:(item.characteristics||[]).find(characteristic=>characteristic.name==="Description")?.value||"",id:item.id}))];
    for(const ability of abilities){if(/combat\s*doctrines/i.test(ability.name))continue;const raw=String(ability.description||""),plain=metadataText(raw),attackMatch=plain.match(/\b(?:this|that)\s+unit(?:['’]s)?\s+(?:(melee|ranged)\s+)?attacks?\b([\s\S]{0,180}?)\s+(?:have|gain|are)\b/i),equippedWeapons=/weapons?\s+equipped\s+by\s+models?\s+in\s+this\s+model(?:['’]s)?\s+unit\s+(?:have|gain)\b/i.test(plain);if(!attackMatch&&!equippedWeapons&&!/이\s*유닛의\s*(?:백병전|근접|원거리)?\s+공격(?:은|에)/i.test(plain))continue;const scope=equippedWeapons?"all":attackMatch?.[1]?.toLowerCase()||(/(?:melee|근접|백병전)\s+attacks?/i.test(plain)||/근접|백병전/.test(plain)?"melee":/(?:ranged|원거리)\s+attacks?/i.test(plain)||/원거리/.test(plain)?"ranged":"all"),targetClause=attackMatch?.[2]||"",targetRange=targetClause.match(/within\s+(\d+)\s*["”]/i),targetCondition=/that\s+target\s+an\s+enemy\s+unit/i.test(targetClause)?`적 유닛 대상${targetRange?` · ${targetRange[1]}" 이내` : ""}`:"",listItems=[...raw.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(match=>metadataText(match[1])).filter(Boolean),plainList=plain.split(/\s+-\s+(?=(?:Or:\s*)?(?:If\b|\[))/i).slice(1).filter(Boolean),segments=listItems.length?listItems:plainList.length?plainList:[plain],activated=/you can use this ability|can use this ability|이 능력을 사용할 수 있습니다/i.test(plain);
      for(const segment of segments){const conditionMatch=segment.match(/\b(?:if|when)\s+(.+?)(?=,|\.|\s*\[|$)/i),rawCondition=conditionMatch?.[1].replace(/\s+/g," ").trim()||"";if(/\b(?:assault|devastator|tactical|combat)\s+doctrine\b/i.test(rawCondition)||/교리/.test(rawCondition))continue;const condition=/^(?:you\s+do|you\s+have)$/i.test(rawCondition)?"":/assault doctrine is active/i.test(rawCondition)?"강습 교리 활성화 시":/devastator doctrine is active/i.test(rawCondition)?"황폐자 교리 활성화 시":/tactical doctrine is active/i.test(rawCondition)?"전술 교리 활성화 시":translateTerms(rawCondition),clauses=[...segment.matchAll(/\[([^\]]+)\]/g)].map(match=>match[1].replace(/\s+/g," ").trim()).filter(Boolean),statBonus=segment.match(/\+\s*(\d+)\s*(S|AP|D|A|BS|WS)\b/i),effects=clauses.length?clauses:statBonus?[`${statTranslations.get(statBonus[2])||statBonus[2]} +${statBonus[1]}`]:[profileDisplayName({name:ability.name,typeName:"Abilities"})];
        for(const effect of effects){const info=keywordInfo(effect),label=info?.ko||translateTerms(effect),conditions=[activated?"능력 사용 시":"",targetCondition?`조건: ${targetCondition}`:"",condition&&!targetCondition?`조건: ${condition}`:""].filter(Boolean).join(" · "),sourceRule=bilingualLabel(ability.name),key=`${scope}|${normalizeLoadoutText(label)}|${normalizeLoadoutText(conditions)}|${normalizeLoadoutText(sourceName)}|${normalizeLoadoutText(sourceRule)}`;if(!foundBuffs.has(key))foundBuffs.set(key,{label,scope,condition:conditions,sourceName,sourceRule,description:translateRulesText(ability.name,raw,{id:ability.id,file:sourceUnit.sourceFile,kind:"ability"})});}
    }
  }
  }
  return [...foundBuffs.values()];
}
function weaponBuffsForProfile(profile,buffs){const type=String(profile?.typeName||"").toLowerCase(),scope=/melee/.test(type)?"melee":/ranged/.test(type)?"ranged":"all";return (buffs||[]).filter(buff=>buff.scope==="all"||buff.scope===scope);}
function renderWeaponBuffKeywords(buffs){return (buffs||[]).map(buff=>{const info=keywordInfo(buff.label),label=info?`<button type="button" class="keyword-chip weapon-buff-keyword" data-keyword="${escapeHtml(info.key)}">${escapeHtml(`${info.ko} (${info.en})`)}</button>`:`<b>${escapeHtml(buff.label)}</b>`;return `<span class="weapon-granted-buff" title="${escapeHtml(metadataText(buff.description))}">${label}${buff.condition?`<small>${escapeHtml(buff.condition)}</small>`:""}<small class="weapon-granted-buff-source">${escapeHtml(buff.sourceName)} · ${escapeHtml(buff.sourceRule)}</small></span>`;}).join("");}
function renderWeaponModelNames(assignments,dataUnit){
  if(!assignments.length)return '<small class="weapon-model-assignment">미장착 / 선택 가능</small>';
  const models=(dataUnit.profiles||[]).filter(profile=>/^(?:unit|model)$/i.test(profile.typeName||""));
  return `<span class="weapon-model-assignment">${assignments.map(item=>{
    const name=String(item.name||"").split(/\s+·\s+/)[0],profile=models.find(model=>normalizeMatchName(model.name)===normalizeMatchName(name)),photo=profile&&DatasheetImages.modelPhoto(dataUnit,profile),label=`${item.name} · ${item.count}개체`;
    return photo?`<button type="button" class="weapon-model-photo-link" data-unit-photo="${escapeHtml(photo.src)}" data-unit-photo-name="${escapeHtml(name)}" aria-label="${escapeHtml(name)} 사진 보기">${escapeHtml(label)} <span aria-hidden="true">▣</span></button>`:`<span class="weapon-model-name">${escapeHtml(label)}</span>`;
  }).join(" ")}</span>`;
}
function rosterModelStatProfiles(rosterUnit,dataUnit,profiles){
  const groups=rosterUnit.modelLoadouts||[],models=dataUnit.modelGroups||[],statProfiles=profiles.filter(profile=>/^(?:unit|model)$/i.test(profile.typeName||""));
  if(!groups.length||!statProfiles.length||!models.length)return [];
  const shieldRule=profiles.find(profile=>/^(?:abilities|wargear)$/i.test(profile.typeName||"")&&/^storm shield$/i.test(profile.name||""));
  const shieldDescription=shieldRule?.characteristics?.find(item=>item.name==="Description")?.value||"";
  const shieldBonus=/\+\s*1\s*(?:<[^>]+>\s*)?W\b/i.test(shieldDescription)?1:0;
  const shieldFixed=Number(shieldDescription.match(/Wounds characteristic of (\d+)/i)?.[1]||0);
  const rows=new Map();
  for(const group of groups){
    const rawName=String(group.name||"").split(/\s*[·•]\s*/)[0].trim(),key=normalizeLoadoutText(rawName);
    const model=[...models].sort((a,b)=>b.name.length-a.name.length).find(item=>key===normalizeLoadoutText(item.name)||key.startsWith(normalizeLoadoutText(item.name)+" "));
    const prefixModels=model?[]:models.filter(item=>normalizeLoadoutText(item.name).startsWith(key+" "));
    const prefixProfiles=[...new Set(prefixModels.map(item=>normalizeLoadoutText(item.profileName||item.name)))];
    const profileName=model?.profileName||model?.name||(prefixProfiles.length===1?prefixModels[0].profileName||prefixModels[0].name:rawName);
    const profile=statProfiles.find(item=>normalizeLoadoutText(item.name)===normalizeLoadoutText(profileName))||(statProfiles.length===1?statProfiles[0]:null);
    if(!profile)continue;
    const shieldEquipped=(group.items||[]).some(item=>/^(?:storm shield|스톰 실드|폭풍 방패)$/i.test(String(item.name||"").trim()));
    const characteristics=profile.characteristics.map(item=>({...item}));
    const wounds=characteristics.find(item=>item.name==="W");
    if(shieldEquipped&&wounds&&(shieldBonus||shieldFixed))wounds.value=String(shieldFixed||Number(wounds.value)+shieldBonus);
    const signature=`${profile.id||profile.name}|${characteristics.map(item=>`${item.name}:${item.value}`).join("|")}`;
    const prior=rows.get(signature),count=Number(group.models)||0;
    if(prior){prior.count+=count;if(!prior.modelNames.includes(rawName))prior.modelNames.push(rawName);}
    else rows.set(signature,{profile,characteristics,count,modelNames:[rawName],shieldEquipped});
  }
  return [...rows.values()];
}
function rosterWithFixedDefaultWeapons(rosterUnit,dataUnit,modelCount){
  const modelGroups=dataUnit.modelGroups||[],options=dataUnit.wargearOptions||[];
  if(!modelGroups.length)return rosterUnit;
  const replaceable=new Set(options.flatMap(option=>option.replaces||[]).map(normalizeLoadoutText));
  const weapons=(dataUnit.profiles||[]).filter(profile=>/weapon/i.test(profile.typeName||''));
  const fixedByModel=modelGroups.map(model=>({model,names:(model.defaultWeapons||[]).filter(name=>!replaceable.has(normalizeLoadoutText(name))&&weapons.some(profile=>weaponRosterItemMatches(profile,name,weapons)))}));
  if(!fixedByModel.some(entry=>entry.names.length))return rosterUnit;
  const groups=rosterUnit.modelLoadouts?.length?rosterUnit.modelLoadouts:modelGroups.length===1?[{name:modelGroups[0].name,models:Math.max(1,Number(modelCount)||1),items:parseRosterEquipmentItems(rosterUnit.equipment,modelCount)}]:[];
  if(!groups.length)return rosterUnit;
  const modelKey=name=>normalizeLoadoutText(String(name||'').split(' · ')[0]).replace(/s$/,'');
  return {...rosterUnit,modelLoadouts:groups.map(group=>{
    const items=[...(group.items||[])];
    const matched=modelGroups.length===1?fixedByModel[0]:fixedByModel.find(entry=>modelKey(entry.model.name)===modelKey(group.name)||modelKey(translateTerms(entry.model.name))===modelKey(group.name));
    for(const name of matched?.names||[]){
      const profiles=weapons.filter(profile=>weaponRosterItemMatches(profile,name,weapons));
      if(!items.some(item=>profiles.some(profile=>weaponRosterItemMatches(profile,item.name,weapons))))items.push({name,count:Math.max(1,Number(group.models)||1)});
    }
    return {...group,items};
  })};
}
function renderProfiles(profiles,modelCount=1,rosterUnit={},unitIndex=0,dataUnit={},attackBuffs=[],detachmentAbilityHtml="",enhancementHtml=""){
  if(!profiles?.length)return '<p class="meta">이 항목에 표시할 프로필이 없습니다.</p>';
  rosterUnit=rosterWithFixedDefaultWeapons(rosterUnit,dataUnit,modelCount);
  const matchedEnhancements=(rosterUnit.enhancements||[]).map(rosterEnhancementMatch).filter(Boolean);profiles=applyEnhancementWeaponEffects(applyEnhancementUnitEffects(profiles,matchedEnhancements),matchedEnhancements);
  const summaryStatNames=new Set(["M","Move","T","Toughness","Sv","SV","Save","W","Wounds","LD","Leadership","OC","Objective Control","InSv","InvSv","Invulnerable Save"]),summaryProfile=profiles.find(p=>["unit","model"].includes((p.typeName||"").toLowerCase())&&(p.characteristics||[]).some(c=>summaryStatNames.has(c.name))),modelStatRows=rosterModelStatProfiles(rosterUnit,dataUnit,profiles),gearText=normalizeLoadoutText([rosterUnit.equipment||"",...(rosterUnit.equipmentLines||[])].join(" ")),weapons=profiles.filter(p=>/weapon/i.test(p.typeName||"")),wargear=equippedWargearProfiles(rosterUnit,profiles,modelCount),others=profiles.filter(p=>!/weapon/i.test(p.typeName||"")&&!wargear.some(item=>item.profile===p)&&!modelStatRows.some(row=>row.profile===p)&&(p!==summaryProfile||Boolean(DatasheetImages.modelPhoto(dataUnit,p)))),equipped=weapons.filter(p=>weaponLoadoutAssignments(p,rosterUnit,modelCount,weapons).length||(!rosterUnit.modelLoadouts?.length&&weaponIsEquipped(p,gearText,weapons))),equippedSet=new Set(equipped),showOptionsInitially=!equipped.length,unmatched=unmatchedRosterWeapons(rosterUnit,weapons.concat(wargear.map(item=>item.profile)),profiles);
  const renderOther=p=>{const chars=p.characteristics||[],visibleChars=chars.filter(c=>!/^base(?:\s+size)?$/i.test(c.name.trim())),description=chars.find(x=>x.name==="Description")?.value,isAbility=(p.typeName||"").toLowerCase().includes("abilit")||Boolean(description),title=profileDisplayName(p);if(isAbility)return `<section class="ability-block"><div class="ability-heading"><h4 class="profile-title">${escapeHtml(title)}</h4>${description?`<details class="ability-original"><summary>EN 원문</summary><p class="ability-original-text">${escapeHtml(metadataText(description))}</p></details>`:""}</div><p class="ability-text">${richText(p.descriptionKo||translateRulesText(p.name,description||"",{id:p.id,file:dataUnit.sourceFile,kind:/abilit/i.test(p.typeName||"")?"ability":"profile"}))}</p></section>`;const photo=DatasheetImages.modelPhoto(dataUnit,p);return `<section class="profile-block${photo?" has-model-photo":""}"><div class="model-profile-head"><h4 class="profile-title"><span>${escapeHtml(title)}</span><button type="button" class="profile-image-search-trigger" data-google-image-search data-search-name="${escapeHtml(p.name||title)}" aria-label="${escapeHtml(title)} 이미지 검색" title="이미지 검색">⌕</button></h4>${photo?`<button type="button" class="model-profile-photo${/^https?:/.test(photo.src)?" remote-photo":""}" data-unit-photo="${escapeHtml(photo.src)}" data-unit-photo-name="${escapeHtml(title)}" aria-label="${escapeHtml(title)} 모델 사진 확대"><img src="${escapeHtml(photo.src)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.model-profile-photo').remove()"></button>`:""}</div>${visibleChars.length?`<table class="profile-table"><thead><tr><th>항목</th>${visibleChars.map(c=>`<th>${escapeHtml(statTranslations.get(c.name)||tr(c.name))}</th>`).join("")}</tr></thead><tbody><tr><td>${escapeHtml(title)}</td>${visibleChars.map(c=>c.name==="Keywords"?`<td>${String(c.value).split(/,\s*/).filter(Boolean).map(renderKeywordButton).join(" ")}</td>`:`<td>${escapeHtml(translateTerms(c.value))}</td>`).join("")}</tr></tbody></table>`:""}</section>`;};
  const isPistolProfile=p=>/pistol/i.test(p.name||'')||String((p.characteristics||[]).find(c=>c.name==='Keywords')?.value||'').split(/,\s*/).some(keyword=>/pistol/i.test(keyword));
  const categories=[{label:'원거리 주무장',match:p=>/ranged/i.test(p.typeName||'')&&!isPistolProfile(p)},{label:'원거리 보조 무장 · 권총',match:p=>/ranged/i.test(p.typeName||'')&&isPistolProfile(p)},{label:'근거리 무기',match:p=>/melee/i.test(p.typeName||'')},{label:'기타 무기',match:p=>!/ranged|melee/i.test(p.typeName||'')}];
  const expectationButton=(group,count,name)=>{const profiles=group.map(profile=>{const values=Object.fromEntries((profile.characteristics||[]).map(item=>[item.name,item.value]));return {name:weaponProfileModeName(profile)||'기본',A:values.A,BS:values.BS,WS:values.WS,S:values.S,AP:values.AP,D:values.D,Keywords:values.Keywords};});const payload=JSON.stringify({name,models:count||1,profiles});return `<button type="button" class="weapon-expected-button" data-weapon-expectation="${escapeHtml(payload)}" aria-label="${escapeHtml(name)} 내구별 기대값 보기" title="내구별 기대값">∑</button>`;};
  const renderTable=items=>{
    if(!items.length)return '';
    const byBase=new Map();
    for(const profile of items){const key=normalizeLoadoutText(weaponBaseName(profile));if(!byBase.has(key))byBase.set(key,[]);byBase.get(key).push(profile);}
    const profileGroups=[...byBase.values()],hasModes=profileGroups.some(group=>group.length>1),hasAttackBuffs=items.some(p=>weaponBuffsForProfile(p,attackBuffs).length),hasKeywords=hasAttackBuffs||items.some(p=>(p.characteristics||[]).some(c=>c.name==='Keywords'&&String(c.value||'').trim())),columns=['Range','A','BS','WS','S','AP','D'].filter(key=>items.some(p=>(p.characteristics||[]).some(c=>c.name===key)));
    const rows=profileGroups.map(group=>{
      const base=weaponBaseName(group[0]),baseLabel=weaponShortDisplayName({...group[0],name:base}),englishName=String(base||''),representative=group[0],assignments=weaponProfilesLoadoutAssignments(group,rosterUnit,modelCount,weapons),assignmentCount=assignments.reduce((sum,item)=>sum+item.count,0),assignmentText=assignments.length?`${assignments[0].name}${assignmentCount>1?` 등 ${assignmentCount}개체`:' · 1개체'}`:'미장착 / 선택 가능',assignmentDetails=assignments.map(item=>`${item.name} · ${item.count}개체`),active=group.some(profile=>equippedSet.has(profile)),weaponCell=`<td class="weapon-name-cell" rowspan="${group.length}"><label class="weapon-choice" title="${escapeHtml(`${baseLabel} · ${englishName}`)}"><input type="checkbox" data-loadout-weapon data-unit-index="${unitIndex}" data-weapon-name="${escapeHtml(representative.name||'')}" data-weapon-type="${escapeHtml(representative.typeName||'')}" ${active?'checked':''}><span class="weapon-name-scroll"><span>${escapeHtml(baseLabel)}${baseLabel!==englishName?` <small>${escapeHtml(englishName)}</small>`:''}</span></span></label>${expectationButton(group,assignmentCount,baseLabel)}${renderWeaponModelNames(assignments,dataUnit)}`;
      return group.map((profile,index)=>{
        const chars=new Map((profile.characteristics||[]).map(c=>[c.name,c])),modeName=weaponProfileModeName(profile),modeLabel=modeName?(translateTerms(modeName)!==modeName?`${translateTerms(modeName)} (${modeName})`:modeName):'—',keywords=String(chars.get('Keywords')?.value||'').split(/,\s*/).filter(Boolean),modeCell=hasModes?`<td class="weapon-mode-cell">${escapeHtml(modeLabel)}</td>`:'',keywordCell=hasKeywords?`<td class="weapon-keyword-cell">${[keywords.map(renderKeywordButton).join(' '),renderWeaponBuffKeywords(weaponBuffsForProfile(profile,attackBuffs))].filter(Boolean).join(' ')||'—'}</td>`:'',changedStats=key=>{const characteristic=chars.get(key)||{},value=characteristic.value||'',changed=characteristic.enhancementOriginal;return changed?`<span class="enhancement-value"><del>${escapeHtml(changed)}</del><b>${escapeHtml(value)}</b>${characteristic.enhancementConditional?`<small>조건부</small>`:''}</span>`:escapeHtml(translateTerms(value));};
        return `<tr class="weapon-row ${equippedSet.has(profile)?'is-equipped':'not-equipped'}">${index===0?weaponCell:''}${modeCell}${columns.map(key=>{const characteristic=chars.get(key)||{},value=characteristic.value||'',attack=key==='A'&&value,shown=changedStats(key);return `<td class="weapon-stat-cell weapon-stat-${key}">${attack?`<span class="weapon-attack-count"><b>${shown}</b>${assignmentCount?`<small>× ${assignmentCount}개체</small>`:''}</span>`:shown}</td>`}).join('')}${keywordCell}</tr>`;
      }).join('');
    }).join('');
    const mobileCards=profileGroups.map(group=>{const representative=group[0],base=weaponBaseName(representative),baseLabel=weaponShortDisplayName({...representative,name:base}),assignments=weaponProfilesLoadoutAssignments(group,rosterUnit,modelCount,weapons),assignmentCount=assignments.reduce((sum,item)=>sum+item.count,0),assignmentText=assignments.length?`${assignments[0].name}${assignmentCount>1?` 등 ${assignmentCount}개체`:' · 1개체'}`:'미장착 / 선택 가능',assignmentDetails=assignments.map(item=>`${item.name} · ${item.count}개체`),active=group.some(profile=>equippedSet.has(profile)),modelList=renderWeaponModelNames(assignments,dataUnit),profilesHtml=group.map(profile=>{const chars=new Map((profile.characteristics||[]).map(c=>[c.name,c])),mode=weaponProfileModeName(profile),keywords=String(chars.get('Keywords')?.value||'').split(/,\s*/).filter(Boolean),fields=[['Profile',mode?(translateTerms(mode)!==mode?`${translateTerms(mode)} (${mode})`:mode):'기본'],['R',chars.get('Range')?.value],['A',chars.get('A')?.value?`${chars.get('A').value}${assignmentCount>1?` × ${assignmentCount}개체`:''}`:''],[chars.has('BS')?'BS':chars.has('WS')?'WS':'BS/WS',chars.get('BS')?.value||chars.get('WS')?.value],['S',chars.get('S')?.value],['AP',chars.get('AP')?.value],['D',chars.get('D')?.value]].filter(([,value])=>value!==undefined&&value!==''),fieldsHtml=fields.map(([label,value])=>`<div class="weapon-mobile-stat"><small>${label}</small><b>${escapeHtml(translateTerms(value))}</b></div>`).join('');return `<div class="weapon-mobile-profile">${fieldsHtml}${keywords.length||weaponBuffsForProfile(profile,attackBuffs).length?`<div class="weapon-mobile-keywords"><small>KW</small><span>${keywords.map(renderKeywordButton).join(' ')}${renderWeaponBuffKeywords(weaponBuffsForProfile(profile,attackBuffs))}</span></div>`:''}</div>`;}).join('');return `<section class="weapon-mobile-card ${active?'is-equipped':'not-equipped'}"><header class="weapon-mobile-card-head">${active?`<span class="weapon-mobile-name"><b>${escapeHtml(baseLabel)}</b>${baseLabel!==base?` <small>${escapeHtml(base)}</small>`:''}<em>장착</em></span>`:`<label class="weapon-choice"><input type="checkbox" data-loadout-weapon data-unit-index="${unitIndex}" data-weapon-name="${escapeHtml(representative.name||'')}" data-weapon-type="${escapeHtml(representative.typeName||'')}"><span>${escapeHtml(baseLabel)}${baseLabel!==base?` <small>${escapeHtml(base)}</small>`:''}</span></label>`}${expectationButton(group,assignmentCount,baseLabel)}${modelList}</header>${profilesHtml}</section>`;}).join('');
    return `<div class="weapon-compact-scroll"><table class="profile-table weapon-compact-table"><thead><tr><th>무기 · 장착 모델</th>${hasModes?'<th>발사 프로필</th>':''}${columns.map(key=>`<th>${escapeHtml(statTranslations.get(key)||tr(key))}</th>`).join('')}${hasKeywords?'<th>키워드</th>':''}</tr></thead><tbody>${rows}</tbody></table></div><div class="weapon-mobile-list">${mobileCards}</div>`;
  };
  const wargearHtml=wargear.length?`<section class="weapon-group weapon-group-wargear"><h5>장착 장비 · 방어 능력</h5>${wargear.map(({profile,assignments})=>{const name=(rosterUnit.modelLoadouts||[]).flatMap(group=>group.items||[]).find(item=>weaponRosterItemMatches(profile,item.name,profiles))?.name||profileDisplayName(profile),source=(profile.characteristics||[]).find(c=>c.name==="Description")?.value||"",description=/^the bearer has a 4\+ invulnerable save\.?$/i.test(source.trim())?correctRuleStatTranslation(source,"장착 모델은 무적 방어 4+를 가집니다."):translateRulesText(profile.name,source,{id:profile.id,file:dataUnit.sourceFile,kind:"ability"});return `<div class="weapon-wargear-card"><strong>${escapeHtml(name)}</strong>${normalizeLoadoutText(name)!==normalizeLoadoutText(profile.name)?`<small>${escapeHtml(profile.name)}</small>`:""}${renderWeaponModelNames(assignments,dataUnit)}${description?`<p>${richText(description)}</p>`:""}</div>`;}).join("")}</section>`:"";
  const unmatchedHtml=unmatched.length?`<section class="weapon-unmatched-loadout"><h5>편성표 장비 · 프로필 미연결</h5>${unmatched.map(item=>`<div><strong>${escapeHtml(item.group)}</strong> · ${escapeHtml(item.name)} <small>${item.count}개체</small></div>`).join('')}</section>`:'';
  const equippedWeaponCount=new Set(equipped.map(profile=>normalizeLoadoutText(weaponBaseName(profile)))).size,groupedWeapons=categories.map(category=>({label:category.label,items:weapons.filter(category.match).sort((a,b)=>Number(equippedSet.has(b))-Number(equippedSet.has(a)))})).filter(group=>group.items.length),drawGroups=groups=>groups.map(group=>`<section class="weapon-group ${group.label.includes('근거리')?'weapon-group-melee':group.label.includes('원거리')?'weapon-group-ranged':'weapon-group-other'}"><h5>${group.label}</h5>${renderTable(group.items)}</section>`).join(''),weaponHtml=weapons.length||wargear.length||unmatched.length?`<section class="weapon-profile-groups" data-show-options="${showOptionsInitially}"><div class="weapon-profile-toolbar"><strong>무기 · 장비 프로필</strong><small>${escapeHtml(dataUnit.nameKo||tr(dataUnit.name||rosterUnit.rosterName))}${rosterUnit.attachedAs?` · ${escapeHtml(rosterAttachedRoleLabel(rosterUnit.attachedAs))}`:""}</small>${weapons.some(p=>!equippedSet.has(p))?`<button type="button" data-weapons-toggle title="${showOptionsInitially?'장착 무기만 표시':'전체 무기 표시'}">${showOptionsInitially?'☑ 장착만':'☷ 전체'}</button>`:''}<small>${equippedWeaponCount?`장착 무기 ${equippedWeaponCount}종`:'장착 확인 필요'}</small></div>${drawGroups(groupedWeapons)}${wargearHtml}${unmatchedHtml}</section>`:'';
  const matchedModelCount=modelStatRows.reduce((sum,row)=>sum+row.count,0),expectedModelCount=(rosterUnit.modelLoadouts||[]).reduce((sum,group)=>sum+(Number(group.models)||0),0);
  const statOrder=["M","T","Sv","W","LD","OC","InSv"],statValue=(row,name)=>row.characteristics.find(item=>item.name===name)?.value;
  const commonStats=statOrder.filter(name=>modelStatRows.every(row=>statValue(row,name)!==undefined&&statValue(row,name)===statValue(modelStatRows[0],name)));
  const hasModelStatDifferences=modelStatRows.length>1&&statOrder.some(name=>modelStatRows.some(row=>statValue(row,name)!==statValue(modelStatRows[0],name)));
  const modelStatHtml=hasModelStatDifferences?`<section class="model-stat-profiles"><h5>모델별 능력치 <small>${expectedModelCount&&matchedModelCount!==expectedModelCount?`프로필 연결 ${matchedModelCount}/${expectedModelCount}개체`:`편성 ${matchedModelCount}개체`}</small></h5><div class="model-stat-cards">${modelStatRows.map(row=>{const title=profileDisplayName(row.profile),photo=DatasheetImages.modelPhoto(dataUnit,row.profile);return `<article class="model-stat-card"><div class="model-stat-head"><strong>${escapeHtml(title)}</strong><span>${row.count}개체</span></div>${photo?`<button type="button" class="model-profile-photo${/^https?:/.test(photo.src)?" remote-photo":""}" data-unit-photo="${escapeHtml(photo.src)}" data-unit-photo-name="${escapeHtml(title)}" aria-label="${escapeHtml(title)} 모델 사진 확대"><img src="${escapeHtml(photo.src)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.model-profile-photo').remove()"></button>`:""}<button type="button" class="profile-image-search-trigger" data-google-image-search data-search-name="${escapeHtml(row.profile.name||title)}" aria-label="${escapeHtml(title)} 이미지 검색" title="이미지 검색">⌕</button><small>${escapeHtml(row.modelNames.join(" · "))}${row.shieldEquipped?" · Storm Shield 장착":""}</small><div class="model-stat-values">${statOrder.filter(name=>statValue(row,name)!==undefined).map(name=>`<span class="${commonStats.includes(name)?"":"model-stat-difference"}"><small>${escapeHtml(name)}</small><b>${escapeHtml(statValue(row,name))}</b></span>`).join("")}</div></article>`;}).join("")}</div></section>`:"";
  const abilityProfiles=others.filter(p=>(p.typeName||"").toLowerCase().includes("abilit")||(p.characteristics||[]).some(c=>c.name==="Description"));
  const otherProfiles=others.filter(p=>!abilityProfiles.includes(p));
  const abilityHtml=abilityProfiles.map(renderOther).join('');
  return `<div class="profile-list"><section class="unit-ability-section"><div class="unit-ability-heading"><div><small>UNIT RULES</small><h4>특수 능력${abilityProfiles.length?` <span>${abilityProfiles.length}개</span>`:""}</h4></div><button type="button" class="unit-stratagem-button" data-unit-stratagems="${unitIndex}" aria-label="이 유닛의 스트라타젬 보기">스잼 보기</button></div>${abilityHtml||!detachmentAbilityHtml?abilityHtml||'<p class="unit-ability-empty">연결된 유닛 고유 능력이 없습니다.</p>':""}${enhancementHtml}${detachmentAbilityHtml}</section>${modelStatHtml}${weaponHtml}${otherProfiles.map(renderOther).join('')}</div>`;
}
function metadataText(value=""){return String(value).replace(/<[^>]*>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/\s+/g," ").trim();}
function unitRuleEffects(unit){
  const sources=[...(unit.profiles||[]).map(p=>({name:p.name||"",description:(p.characteristics||[]).find(c=>c.name==="Description")?.value||""})),...(unit.abilities||[]).map(a=>({name:a.name||a.baseName||"",description:a.description||sourceDescriptionFor(a.name||a.baseName||"")})),...(unit.keywords||[]).map(name=>({name,description:""}))],effects=new Map();
  for(const {name,description} of sources){const text=String(description||"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(),fnp=text.match(/Feel\s+No\s+Pain\s+(\d+)\s*\+?(?:\s+against\s+([^.;]+))?/i)||name.match(/Feel\s+No\s+Pain\s*\(?\s*(\d+)\s*\+?\s*\)?/i);if(fnp){const value=fnp[1],scope=(fnp[2]||"").replace(/\s+and\s+/gi," 또는 ").replace(/psychic attacks?/gi,"사이킥 공격").replace(/mortal wounds?/gi,"모탈 운드").replace(/\s+/g," ").trim(),title=`고통 경감 ${value}+ (Feel No Pain ${value}+)`,detail=`${scope?`${scope}로 `:""}운드를 잃을 때마다 D6을 굴립니다. ${value}+가 나오면 해당 운드를 무시합니다.`;effects.set(title,{title,detail,source:text||name});}}
  return [...effects.values()];
}
function renderRuleEffectSummary(unit){
  const effects=unitRuleEffects(unit);if(!effects.length)return "";
  return `<section class="effect-summary"><h4>효과 빠른 확인</h4>${effects.map(x=>`<article><strong>${escapeHtml(x.title)}</strong><p>${escapeHtml(x.detail)}</p><small>원문: ${escapeHtml(x.source)}</small></article>`).join("")}</section>`;
}
function updateUnitQuickNav(parsed){
  const nav=$("unit-quick-nav"),list=$("unit-quick-nav-list");list.replaceChildren();$("quick-stratagem-faction").textContent=rosterFactionLabel();if($("quick-assistant").open)$("quick-assistant-content").innerHTML=renderQuickAssistant(parsed);if($("quick-stratagem-nav").open)renderQuickStratagemNav();
  const navBody=$("unit-quick-nav-body"),collapseButton=$("unit-quick-nav-collapse");navBody.hidden=quickNavCollapsed;nav.classList.toggle("is-collapsed",quickNavCollapsed);collapseButton.setAttribute("aria-expanded",String(!quickNavCollapsed));collapseButton.setAttribute("aria-label",quickNavCollapsed?"전투 메뉴 펼치기":"전투 메뉴 접기");collapseButton.querySelector("span").textContent=quickNavCollapsed?"☰":"×";
  $("quick-assistant-count").textContent=$("quick-assistant").open?$("quick-assistant-count").textContent:"";
  if(!parsed.units.length){nav.hidden=true;return;}
  const parentByChild=rosterAttachmentParents(parsed.units);
  const childrenByParent=new Map();for(const [child,parent] of parentByChild){if(!childrenByParent.has(parent))childrenByParent.set(parent,[]);childrenByParent.get(parent).push(child);}
  const makeButton=(index,child=false)=>{const unit=parsed.units[index],found=findDataUnit(unit.rosterName),name=found&&!found.candidates?(found.unit.nameKo||tr(found.unit.name)):unit.rosterName,button=document.createElement("button");button.type="button";button.className=`unit-quick-nav-item${child?" attached-child":""}`;button.dataset.unitJump=String(index);button.textContent=`${child?"└ ":`${index+1}. `}${name}${unit.attachedAs?` · ${rosterAttachedRoleLabel(unit.attachedAs)}`:""} · ${unit.count}개체`;button.title=unit.attachedTo?`${unit.rosterName} → ${unit.attachedTo}`:unit.rosterName;return button;};
  const appendButtonTree=(index,depth=0,seen=new Set())=>{if(seen.has(index))return;seen.add(index);const button=makeButton(index,depth>0);if(depth)button.style.paddingLeft=`${12+depth*14}px`;list.append(button);for(const child of childrenByParent.get(index)||[])appendButtonTree(child,depth+1,seen);};
  rosterUnitRenderOrder(parsed.units).forEach(index=>{if(!parentByChild.has(index))appendButtonTree(index);});
  nav.hidden=false;
}
function renderRosterEquipment(unit){
  const items=[...(unit.equipment?unit.equipment.split(/,(?![^()]*\))/).map(s=>s.trim()).filter(Boolean):[]),...(unit.equipmentLines||[])];
  const models=(unit.modelLoadouts||[]).filter(group=>group.items?.length);
  const modelList=models.map(group=>`<li><strong>${escapeHtml(group.name)} <span>${group.models}개체</span></strong><div class="roster-model-weapons">${group.items.map(item=>`<span>${escapeHtml(bilingualLabel(item.name))}${item.count!==group.models?` · ${item.count}개체`:""}</span>`).join("")}</div></li>`).join("");
  return `<section class="roster-gear"><b>모델별 장착 무기</b>${models.length?`<ul class="roster-model-loadouts">${modelList}</ul>`:items.length?`<ul>${items.map(x=>`<li>${escapeHtml(bilingualLabel(x))}</li>`).join("")}</ul>`:"<div>목록에 장비 정보 없음</div>"}</section>`;
}
const ENHANCEMENT_CHARACTERISTICS={attacks:"A",attack:"A",strength:"S",damage:"D",range:"Range",ap:"AP","armour penetration":"AP","armor penetration":"AP","weapon skill":"WS","ballistic skill":"BS",move:"M",movement:"M",toughness:"T",wound:"W",wounds:"W",save:"Sv","invulnerable save":"InSv",invs:"InSv",leadership:"Ld","objective control":"OC"};
function stripRosterEnhancementSuffixes(value){return String(value||"").replace(/\s*\(\s*\+?\s*\d+\s*(?:points?|pts?|포인트)\s*\)\s*$/i,"").replace(/\s*\(\s*upgrade\s*\)\s*$/i,"").trim();}
function normalizeRosterEnhancementName(value){return norm(stripRosterEnhancementSuffixes(value).replace(/\s*\([^)]*\)\s*$/,""));}
function rosterEnhancementMatch(rosterName){
  const key=normalizeRosterEnhancementName(rosterName);
  if(!key)return null;
  return detachmentEnhancements.find(item=>[localizedRuleValue(item.name,"en"),localizedRuleValue(item.name,"ko")].some(name=>normalizeRosterEnhancementName(name)===key))||null;
}
function enhancementStatEffects(enhancements){
  const effects=[];
  for(const item of enhancements||[]){const source=metadataText(localizedRuleValue(item.description,"en"));if(!source)continue;
    const pattern=/(?:add|increase)\s+(\d+)\s+to\s+the\s+([a-z][a-z ,/&-]*?)\s+characteristics?\s+of\s+([^.;\n]+)/gi;let match;
    while((match=pattern.exec(source))){const bonus=Number(match[1]),target=match[3].toLowerCase(),fields=match[2].toLowerCase().split(/\s*(?:,|\/|\band\b|&)\s*/).map(name=>ENHANCEMENT_CHARACTERISTICS[name.trim()]).filter(Boolean),scope=/melee\s+weapons?|weapons?\s+(?:equipped|wielded)/i.test(target)?"melee":/this\s+model|models?\s+in\s+this\s+unit|this\s+unit/i.test(target)?"unit":"";if(!scope||!fields.length)continue;
      const conditional=/\b(?:while|when|if|each time|whenever|until|during)\b/i.test(source);for(const field of fields)effects.push({field,bonus,scope,conditional,name:localizedRuleValue(item.name,"en")});
    }
  }
  return effects;
}
function applyEnhancementWeaponEffects(profiles,enhancements){
  const effects=enhancementStatEffects(enhancements).filter(effect=>effect.scope==="melee");if(!effects.length)return profiles;
  return (profiles||[]).map(profile=>{if(!/melee/i.test(profile.typeName||""))return profile;let changed=false;const characteristics=(profile.characteristics||[]).map(characteristic=>{const field=characteristic.name,matching=effects.filter(effect=>effect.field===field);if(!matching.length)return characteristic;const base=String(characteristic.value||"").trim(),numeric=base.match(/^(\d+)(["″]?)$/);if(!numeric)return characteristic;const bonus=matching.reduce((sum,effect)=>sum+effect.bonus,0),conditional=matching.some(effect=>effect.conditional);changed=true;return {...characteristic,value:`${Number(numeric[1])+bonus}${numeric[2]}`,enhancementOriginal:base,enhancementConditional:conditional};});return changed?{...profile,characteristics}:profile;});
}
function applyEnhancementUnitEffects(profiles,enhancements){
  const effects=enhancementStatEffects(enhancements).filter(effect=>effect.scope==="unit");if(!effects.length)return profiles;
  return (profiles||[]).map(profile=>{if(!["unit","model"].includes(String(profile.typeName||"").toLowerCase()))return profile;let changed=false;const characteristics=(profile.characteristics||[]).map(characteristic=>{const matching=effects.filter(effect=>effect.field.toLowerCase()===characteristic.name.toLowerCase());if(!matching.length)return characteristic;const base=String(characteristic.value||"").trim(),numeric=base.match(/^(\d+)(["″]?)$/);if(!numeric)return characteristic;const bonus=matching.reduce((sum,effect)=>sum+effect.bonus,0);changed=true;return {...characteristic,value:`${Number(numeric[1])+bonus}${numeric[2]}`,enhancementOriginal:base,enhancementConditional:matching.some(effect=>effect.conditional)};});return changed?{...profile,characteristics}:profile;});
}
function renderRosterEnhancements(rosterUnit,dataUnit){
  const names=Array.from(new Set(rosterUnit.enhancements||[]));if(!names.length)return "";
  const effects=[];
  const cards=names.map(rosterName=>{const data=rosterEnhancementMatch(rosterName),localRule=(dataUnit?.abilities||[]).find(rule=>normalizeRosterEnhancementName(rule.name||rule.baseName)===normalizeRosterEnhancementName(rosterName)),sourceName=localizedRuleValue(data?.name,"en")||stripRosterEnhancementSuffixes(rosterName),nameKo=localizedRuleValue(data?.name,"ko")||translateTerms(sourceName),english=localizedRuleValue(data?.description,"en")||localRule?.description||sourceDescriptionFor(sourceName),korean=localizedRuleValue(data?.description,"ko")||(english?translateRulesText(sourceName,english):""),text=externalRuleText(korean||english)||"현재 선택 편제 데이터에서 이 인핸스먼트의 설명을 찾지 못했습니다.";if(data)effects.push(data);const keywords=(data?.keywords||[]).join(" · "),cost=data?.cost?`${data.cost}점`:"";return `<article class="roster-enhancement"><div class="roster-enhancement-heading"><b>${escapeHtml(nameKo)}</b>${sourceName!==nameKo?`<small>${escapeHtml(sourceName)}</small>`:""}<span>${escapeHtml([cost,keywords].filter(Boolean).join(" · "))}</span></div><p>${renderRuleMarkup(text)}</p>${english&&externalRuleText(english)!==text?`<details><summary>영문 원문</summary><p>${escapeHtml(externalRuleText(english))}</p></details>`:""}${!data?`<small class="enhancement-source-warning">선택 편제의 공개 인핸스먼트 목록과 이름이 일치하지 않아 보유 규칙 데이터에서 설명을 대조했습니다.</small>`:""}</article>`;}).join("");
  const summary=names.map(name=>{const data=rosterEnhancementMatch(name),english=localizedRuleValue(data?.name,"en")||stripRosterEnhancementSuffixes(name),korean=localizedRuleValue(data?.name,"ko")||translateTerms(english),cost=data?.cost?` +${data.cost}점`:"";return `${korean}${cost}`;}).join(" · ");
  return `<details class="roster-enhancements" open><summary><b>장착 인핸스먼트</b><span>${names.length}개${summary?` · ${escapeHtml(summary)}`:""}</span></summary><div class="roster-enhancement-list">${cards}</div></details>`;
}
function residualEnglishPhrases(text=""){
  const plain=metadataText(text),signals=new Set("the this that while when if once your bearer model unit phase battle friendly enemy within range each only can must and or is are has have with for on at by as from until instead select roll start end attacks attack weapons weapon ability abilities characteristic characteristics doctrine stratagem target selected equipped effects effect".split(" "));
  const matches=plain.match(/\b[A-Za-z][A-Za-z’'-]*(?:\s+[A-Za-z][A-Za-z’'-]*){1,7}\b/g)||[];
  return [...new Set(matches.map(x=>x.trim()).filter(x=>x.split(/\s+/).some(word=>signals.has(word.toLowerCase()))))];
}
function renderTranslationReview(parsed,expanded=false){
  if(!expanded)return '<details class="translation-review"><summary>규칙 설명 번역 검수</summary></details>';
  const candidates=[],seen=new Set();
  parsed.units.forEach(unit=>{
    const found=findDataUnit(unit.rosterName);if(!found||found.candidates)return;
    for(const profile of found.unit.profiles||[]){
      const source=(profile.characteristics||[]).find(c=>textKey(c.name)==="description")?.value||"";if(!source)continue;
      const key=ruleFeedKey(profile.name,source);if(seen.has(key))continue;seen.add(key);
      const translated=translateRulesText(profile.name,source,{id:profile.id,file:found.unit.sourceFile,kind:/abilit/i.test(profile.typeName||"")?"ability":"profile"}),residual=residualEnglishPhrases(translated),draft=v2DraftRuleTranslations.has(key);if(!residual.length&&!draft)continue;
      candidates.push({key,unit:found.unit.nameKo||tr(found.unit.name),profile:profile.name,source,translated,residual,file:found.unit.sourceFile||"",id:profile.id||profile.name,faction:currentRosterMeta.faction||"",draft});
    }
  });
  if(!candidates.length)return `<details class="translation-review" data-review-ready="true" open><summary>규칙 설명 번역 검수</summary><p>검수할 문장을 찾지 못했습니다.</p>${translationReviewMessage?`<p class="translation-review-result ${translationReviewError?"error":""}" role="status">${escapeHtml(translationReviewMessage)}</p>`:""}</details>`;
  activeTranslationCandidates=candidates.slice(0,40);
  return `<details class="translation-review" open><summary>규칙 설명 번역 ${candidates.length}건 <span>직접 수정하거나 AI 초안을 만든 뒤 저장하세요</span></summary><div class="translation-review-tools"><button type="button" class="primary" data-translate-all ${translationReviewBusy||!activeTranslationCandidates.some(item=>!item.draft)?"disabled":""}>미번역 후보 AI 초안 생성</button><button type="button" class="quiet" data-review-settings>번역 키 설정</button><span data-translation-progress role="status" class="${translationReviewError?"error":""}">${escapeHtml(translationReviewMessage||(translationReviewBusy?"번역 중…":""))}</span></div><div class="translation-review-list">${activeTranslationCandidates.map((item,index)=>`<details class="translation-review-item"><summary><b>${escapeHtml(item.unit)} › ${escapeHtml(item.profile)}</b><span>${item.draft?"저장된 초안 · 수정 가능":escapeHtml(item.residual.slice(0,3).join(" · "))}</span></summary><p><b>BSData 원문</b>${escapeHtml(metadataText(item.source))}</p><label class="translation-edit-label" for="translation-edit-${index}">한국어 번역 직접 입력 / 수정</label><textarea id="translation-edit-${index}" data-translation-edit="${index}" rows="4" placeholder="여기에 자연스러운 한국어 규칙 설명을 입력하세요">${escapeHtml(metadataText(item.translated))}</textarea><div class="translation-save-row">${!item.draft?`<button type="button" class="quiet" data-translate-candidate="${index}" ${translationReviewBusy?"disabled":""}>AI 초안 생성</button>`:""}<button type="button" class="primary" data-save-translation="${index}">번역 저장</button><span data-translation-row-status="${index}" role="status"></span></div></details>`).join("")}</div>${candidates.length>40?`<p class="translation-review-more">화면에는 먼저 40건을 표시합니다.</p>`:""}<p class="translation-review-note">번역 저장을 누르면 Google Sheets의 Translations 탭에 AI_DRAFT로 기록됩니다. 저장된 번역은 그 시트에서 행을 선택한 뒤 ‘40K 번역 V2 → 선택 행 검수 완료’를 눌러야 앱에 정식 배포됩니다.</p></details>`;
}
let activeTranslationCandidates=[],translationReviewBusy=false,translationReviewMessage="",translationReviewError=false;
function setTranslationReviewStatus(message,error=false){
  translationReviewMessage=message;translationReviewError=error;
  const status=$("results").querySelector("[data-translation-progress]")||$("results").querySelector(".translation-review-result");
  if(status){status.textContent=message;status.classList.toggle("error",error);}
}
function openTranslationReviewSettings(){
  const settings=document.querySelector(".translation-feed-settings");if(!settings)return;
  settings.open=true;settings.scrollIntoView({behavior:"smooth",block:"center"});
  setTimeout(()=>$('translation-write-token').focus(),250);
}
function requestRuleDraft(candidate){
  return new Promise((resolve,reject)=>{
    const token=$("translation-write-token").value.trim();if(!token){reject(new Error("번역 저장 키를 입력하세요. Google Sheet 메뉴에서 키를 표시/생성할 수 있습니다."));return;}
    let endpoint;try{endpoint=new URL(v2TranslationFeed);if(endpoint.protocol!=="https:")throw new Error("HTTPS 번역 피드 주소를 확인하세요.");}catch(error){reject(error);return;}
    const callback=`v2Draft_${Date.now()}_${Math.floor(Math.random()*1e6)}`,script=document.createElement("script");
    endpoint.searchParams.set("action","translateDraft");endpoint.searchParams.set("callback",callback);endpoint.searchParams.set("token",token);
    endpoint.searchParams.set("item",JSON.stringify({name:candidate.profile,source:candidate.source,file:candidate.file,id:candidate.id,faction:candidate.faction}));
    const cleanup=()=>{delete window[callback];script.remove();clearTimeout(timer);};
    const timer=setTimeout(()=>{cleanup();reject(new Error("Apps Script 응답 시간이 초과됐습니다."));},45000);
    window[callback]=payload=>{cleanup();if(!payload?.ok){const missingAction=payload?.schemaVersion||Array.isArray(payload?.translations);reject(new Error(missingAction?"현재 Google Apps Script 배포본은 직접 번역 저장을 지원하지 않습니다. Apps Script에서 새 버전을 배포해 주세요.":payload?.error||"번역 저장에 실패했습니다."));return;}v2DraftRuleTranslations.set(candidate.key,payload.translation);resolve(payload);};
    script.onerror=()=>{cleanup();reject(new Error("Apps Script 요청에 실패했습니다. 웹 앱을 새 버전으로 배포했는지 확인하세요."));};script.src=endpoint.toString();document.head.appendChild(script);
  });
}
function requestManualRuleDraft(candidate,translation){
  return new Promise((resolve,reject)=>{
    const token=$("translation-write-token").value.trim();if(!token){reject(new Error("번역 저장 키를 입력하세요. 화면 아래 ‘번역 피드 설정’에서 키를 입력할 수 있습니다."));return;}
    let endpoint;try{endpoint=new URL(v2TranslationFeed);if(endpoint.protocol!=="https:")throw new Error("HTTPS 번역 피드 주소를 확인하세요.");}catch(error){reject(error);return;}
    const callback=`v2ManualDraft_${Date.now()}_${Math.floor(Math.random()*1e6)}`,script=document.createElement("script");
    endpoint.searchParams.set("action","saveTranslationDraft");endpoint.searchParams.set("callback",callback);endpoint.searchParams.set("token",token);
    endpoint.searchParams.set("item",JSON.stringify({name:candidate.profile,source:candidate.source,file:candidate.file,id:candidate.id,faction:candidate.faction}));endpoint.searchParams.set("translation",translation);
    const cleanup=()=>{delete window[callback];script.remove();clearTimeout(timer);};
    const timer=setTimeout(()=>{cleanup();reject(new Error("Apps Script 응답 시간이 초과됐습니다."));},45000);
    window[callback]=payload=>{cleanup();if(!payload?.ok){reject(new Error(payload?.error||"번역 저장에 실패했습니다."));return;}v2DraftRuleTranslations.set(candidate.key,payload.translation);resolve(payload);};
    script.onerror=()=>{cleanup();reject(new Error("저장 API에 연결하지 못했습니다. Google Apps Script를 새 버전으로 배포했는지 확인하세요."));};script.src=endpoint.toString();document.head.appendChild(script);
  });
}
async function saveManualRuleTranslation(index){
  const candidate=activeTranslationCandidates[index],field=$("results").querySelector(`[data-translation-edit="${index}"]`),card=field?.closest(".translation-review-item"),button=card?.querySelector("[data-save-translation]"),status=card?.querySelector("[data-translation-row-status]");
  if(!candidate||!field||!button)return;
  const translation=field.value.trim();if(!translation){if(status)status.textContent="번역문을 입력한 뒤 저장하세요.";field.focus();return;}
  if(!/[가-힣]/.test(translation)){if(status)status.textContent="한국어 번역을 입력해 주세요.";field.focus();return;}
  button.disabled=true;if(status)status.textContent="저장 중…";
  try{await requestManualRuleDraft(candidate,translation);candidate.draft=true;candidate.translated=translation;render();const review=$("results").querySelector(".translation-review");if(review)review.open=true;const next=$("results").querySelectorAll(".translation-review-item")[index];if(next)next.open=true;const progress=$("results").querySelector("[data-translation-progress]");if(progress)progress.textContent="번역을 Google Sheet 초안으로 저장했습니다. 검수 후 승인해 주세요.";}
  catch(error){button.disabled=false;if(status)status.textContent=error.message;if(/저장 키/.test(error.message)){const settings=document.querySelector(".translation-feed-settings");if(settings){settings.open=true;settings.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>$("translation-write-token").focus(),250);}}}
}
async function runTranslationReview(indices){
  if(translationReviewBusy)return;
  const candidates=indices.map(index=>activeTranslationCandidates[index]).filter(item=>item&&!item.draft);
  if(!candidates.length){setTranslationReviewStatus("새로 생성할 미번역 후보가 없습니다.");return;}
  if(!$("translation-write-token").value.trim()){setTranslationReviewStatus("번역 저장 키가 없습니다. 화면 아래 ‘번역 피드 설정’에서 Google Sheet 메뉴의 키를 입력하세요.",true);return;}
  translationReviewBusy=true;const button=$("results").querySelector("[data-translate-all]");if(button)button.disabled=true;
  let done=0,errorMessage="";
  for(const candidate of candidates){
    setTranslationReviewStatus(`AI 초안 생성 중 · ${done+1}/${candidates.length}건 · Google Sheets 응답 대기…`);
    try{await requestRuleDraft(candidate);done++;setTranslationReviewStatus(`${done}/${candidates.length}건 시트에 초안 저장 완료`);}
    catch(error){errorMessage=error.message;break;}
  }
  translationReviewBusy=false;
  setTranslationReviewStatus(errorMessage?`저장 ${done}건 · 중단: ${errorMessage}`:`완료 · ${done}건 AI 초안을 시트에 저장했습니다. 검수 후 승인해 주세요.`,Boolean(errorMessage));
  render();const review=$("results").querySelector(".translation-review");if(review)review.open=true;
}
function showDatasheetPortrait(path,name){
  let dialog=document.getElementById("datasheet-portrait-dialog");
  if(!dialog){
    dialog=document.createElement("dialog");
    dialog.id="datasheet-portrait-dialog";
    dialog.className="datasheet-portrait-dialog";
    dialog.innerHTML='<form method="dialog"><button type="submit" aria-label="사진 닫기">×</button></form><h2></h2><img alt="">';
    document.body.append(dialog);
    dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  }
  dialog.querySelector("h2").textContent=name;
  const image=dialog.querySelector("img");
  image.src=path;
  image.alt=name+" 모델 사진";
  if(!dialog.open)dialog.showModal();
}
function openGoogleImageSearch(searchName=""){
  const name=String(searchName||"").trim();if(!name)return;
  let dialog=document.getElementById("google-image-search-dialog");
  if(!dialog){dialog=document.createElement("dialog");dialog.id="google-image-search-dialog";dialog.className="google-image-search-dialog";dialog.innerHTML='<form method="dialog" class="google-image-search-close-form"><button type="submit" aria-label="닫기">×</button></form><p class="eyebrow">IMAGE SEARCH</p><h2 data-google-image-title></h2><p data-google-image-query></p><a class="google-image-search-action" data-google-image-link target="_blank" rel="noopener noreferrer">Google 이미지 검색 결과 열기 ↗</a><small>검색 결과는 새 탭에서 열립니다. 검색어를 수정하려면 Google 검색창에서 바꾸세요.</small>';document.body.append(dialog);dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});}
  const query=`Warhammer 40k ${name} painted miniature`,url=new URL("https://www.google.com/search");url.searchParams.set("tbm","isch");url.searchParams.set("q",query);dialog.querySelector("[data-google-image-title]").textContent=name;dialog.querySelector("[data-google-image-query]").textContent=query;dialog.querySelector("[data-google-image-link]").href=url.toString();if(!dialog.open)dialog.showModal();
}
let toastTimer;
function clearToastOriginal(){const details=$("toast-original");if(!details)return;details.hidden=true;details.open=false;$("toast-original-text").textContent="";}
function showAssistantRuleDetail(title,detail){
  let dialog=document.getElementById("assistant-rule-dialog");
  if(!dialog){dialog=document.createElement("dialog");dialog.id="assistant-rule-dialog";dialog.className="assistant-rule-dialog";dialog.innerHTML='<form method="dialog" class="assistant-rule-close-form"><button type="submit" aria-label="닫기">×</button></form><p class="eyebrow">전투 보조 설명</p><h2 data-assistant-rule-title></h2><div data-assistant-rule-text></div>';document.body.append(dialog);dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});}
  dialog.querySelector("[data-assistant-rule-title]").textContent=title||"규칙 설명";dialog.querySelector("[data-assistant-rule-text]").textContent=detail||"표시할 설명이 없습니다.";if(!dialog.open)dialog.showModal();
}
function rosterUnitsWithKeyword(parsed,raw){
  const key=norm(keywordInfo(raw)?.en||raw),targets=key==="explosives"||key==="grenades"?new Set(["explosives","grenades"]):new Set([key]);
  if(!key||!parsed?.units?.length)return {matches:[],unresolved:0};
  const parents=rosterAttachmentParents(parsed.units),groups=new Map();let unresolved=0;
  const rootFor=index=>{const seen=new Set();while(parents.has(index)&&!seen.has(index)){seen.add(index);index=parents.get(index);}return index;};
  parsed.units.forEach((rosterUnit,index)=>{
    const found=findDataUnit(rosterUnit.rosterName),data=found?.unit;
    if(!data||found.candidates){unresolved++;return;}
    const tags=[...(data.keywords||[]),...(data.profiles||[]).filter(profile=>/^(?:unit|model)$/i.test(profile.typeName||"")).flatMap(profile=>(profile.characteristics||[]).filter(item=>/^keywords?$/i.test(item.name||"")).flatMap(item=>String(item.value||"").split(/[,;]+/)))];
    if(!tags.some(tag=>targets.has(norm(String(tag).replace(/^faction\s*:/i,"")))))return;
    const root=rootFor(index),group=groups.get(root)||{index:root,unit:parsed.units[root],sources:[]};
    group.sources.push(rosterUnit.rosterName);groups.set(root,group);
  });
  return {matches:[...groups.values()],unresolved};
}
function showKeywordToast(raw){
  const info=keywordInfo(raw),toast=$("toast");
  clearToastOriginal();
  $("toast-title").textContent=info?`${info.ko} (${info.en})`:raw;
  let description=info?.description||"앱에 등록된 설명을 찾지 못했습니다. 이 키워드가 BSData 공통 규칙 본문에 연결되어 있는지 확인해 주세요.";
  $("toast-description").textContent=description;
  const original=info?sourceDescriptionFor(info.en):"";
  if(original){$("toast-original-text").textContent=original;$("toast-original").hidden=false;}
  const rosterSection=$("toast-roster-matches"),roster=parseRoster($("roster").value),matching=rosterUnitsWithKeyword(roster,raw),showMatches=matching.matches.length>0||["smoke","explosives","grenades"].includes(norm(info?.en||raw));
  rosterSection.replaceChildren();rosterSection.hidden=!showMatches;
  if(showMatches){const heading=document.createElement("strong");heading.textContent=`현재 로스터 · 해당 키워드 유닛 ${matching.matches.length}개`;rosterSection.append(heading);const list=document.createElement("ul");for(const match of matching.matches){const item=document.createElement("li"),name=match.unit.rosterName;item.textContent=`${name}${match.sources.some(source=>source!==name)?` · 합류 유닛: ${match.sources.join(", ")}`:""}`;list.append(item);}if(!matching.matches.length){const item=document.createElement("li");item.textContent="현재 로스터에서 확인된 유닛이 없습니다.";list.append(item);}rosterSection.append(list);if(matching.unresolved){const note=document.createElement("small");note.textContent=`데이터시트 미연결 ${matching.unresolved}개 유닛은 확인하지 못했습니다.`;rosterSection.append(note);}}
  toast.classList.add("show");toast.setAttribute("aria-hidden","false");clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.classList.remove("show");toast.setAttribute("aria-hidden","true");},showMatches?10000:5000);
}
function unitRuleKeywords(dataUnit){
  return new Set([...(dataUnit.keywords||[]),...(dataUnit.profiles||[]).filter(profile=>/^(?:unit|model)$/i.test(profile.typeName||"")).flatMap(profile=>(profile.characteristics||[]).filter(char=>/^keywords?$/i.test(char.name||"")).flatMap(char=>String(char.value||"").split(/[,;]+/)))].map(value=>norm(String(value).replace(/^faction\s*:/i,""))));
}
function stratagemTargetKeywords(text){
  const raw=String(text||""),prefix=raw.split(/\b(?:units?|models?)\b/i)[0],groups=[];
  for(const match of prefix.matchAll(/<k>([^<]+)<\/k>/gi)){
    const parts=match[1].trim().split('/').map(part=>part.trim()).filter(Boolean);
    if(parts.length>1&&parts[0].includes(' ')){
      const words=parts[0].split(/\s+/),first=words.pop(),shared=words.join(' ');
      groups.push([shared.toLowerCase()],[first,...parts.slice(1)].map(part=>part.toLowerCase()));
    }else if(parts.length)groups.push(parts.map(part=>part.toLowerCase()));
  }
  const outside=prefix.replace(/<k>[^<]*<\/k>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
  groups.push(...(outside.match(/\b[A-Z][A-Z0-9]+(?:[ -][A-Z0-9]+)*(?:\/[A-Z][A-Z0-9]+(?:[ -][A-Z0-9]+)*)*\b/g)||[]).map(group=>group.split('/').map(part=>part.trim().toLowerCase())));
  return groups;
}
function unitMeetsExplicitTarget(text,dataUnit,attachedKeywords){
  const source=String(text||"").replace(/<[^>]*>/g," "),subject=source.match(/\b(?:units?|models?)\b/i)?.[0]||"unit",keywords=/^model/i.test(subject)?unitRuleKeywords(dataUnit):attachedKeywords||unitRuleKeywords(dataUnit);
  const matchesKeyword=value=>{const keyword=norm(value);return keywords.has(keyword)||keyword==="grenades"&&keywords.has("explosives")||keyword==="explosives"&&keywords.has("grenades");};
  const matches=group=>group.some(keyword=>{
    if(matchesKeyword(keyword))return true;
    const words=keyword.match(/[a-z0-9]+/g)||[];
    const fit=index=>index===words.length||words.slice(index).some((_,offset)=>matchesKeyword(words.slice(index,index+offset+1).join(''))&&fit(index+offset+1));
    return fit(0);
  });
  if(!stratagemTargetKeywords(text).every(matches))return false;
  if(/excluding\s+(?:an?\s+)?AIRCRAFT/i.test(source)&&keywords.has("aircraft"))return false;
  if(/excluding\s+(?:an?\s+)?TITANIC/i.test(source)&&keywords.has("titanic"))return false;
  if(/only select a\s+VEHICLE\s+unit if it is a\s+CHARACTER\/WALKER/i.test(source)&&keywords.has("vehicle")&&!keywords.has("character")&&!keywords.has("walker"))return false;
  return true;
}
function renderUnitDetachmentAbilities(dataUnit,meta){
  const selected=detachmentLabel(meta.detachment);if(!selected)return "";
  // detachmentRules has already been matched to the roster detachment when loaded.
  // Filtering its effect text as though it were a target drops shared and conditional rules.
  const rules=detachmentRules;
  return `<div class="unit-detachment-abilities"><h5>선택 편제 능력 <small>${escapeHtml(translateTerms(selected))}</small></h5>${rules.length?rules.map(rule=>{const name=localizedRuleValue(rule.name)||"편제 능력",description=factionRuleDescription(rule);return `<article class="unit-detachment-ability"><strong>${escapeHtml(name)}</strong><p>${renderRuleMarkup(description||"설명 본문이 데이터에 없습니다.")}</p><small>이 유닛에 적용되는 조건은 규칙 본문에서 확인</small></article>`;}).join(""):`<p class="unit-ability-empty">${escapeHtml(detachmentRulesStatus||"선택한 편제의 능력 자료가 없습니다.")}</p>`}</div>`;
}
function unitStratagemCandidates(dataUnit,meta,attachedKeywords){
  const selected=detachmentLabel(meta.detachment),common=coreStratagems.filter(isCommonStratagem),detachment=selected?selectedDetachmentStratagems(selected):[];
  return uniqueStratagemItems([...common,...detachment].filter(item=>unitMeetsExplicitTarget(stratagemTranslation(item)?.source?.target||item.targetEn||item.target,dataUnit,attachedKeywords)));
}
function attachedUnitKeywords(units,index,parents){
  const rootFor=value=>{const seen=new Set();while(parents.has(value)&&!seen.has(value)){seen.add(value);value=parents.get(value);}return value;};
  const root=rootFor(index),keywords=new Set();
  units.forEach((unit,memberIndex)=>{if(rootFor(memberIndex)!==root)return;const found=findDataUnit(unit.rosterName);if(found?.unit&&!found.candidates)for(const keyword of unitRuleKeywords(found.unit))keywords.add(keyword);});
  return keywords;
}
function renderUnitStratagemItem(item){
  return `<details class="unit-stratagem-item"><summary><span class="unit-stratagem-title"><strong>${escapeHtml(stratagemDisplayName(item))}</strong><small>${escapeHtml(item.name||"")}</small></span><b>${escapeHtml(String(item.cp??"—"))} CP</b><span class="unit-stratagem-icons">${stratagemSummaryIcons(item)}</span></summary><div>${renderStratagemField("시점",stratagemFieldText(item,"when"))}${renderStratagemField("대상",stratagemFieldText(item,"target"))}${renderStratagemField("효과",stratagemFieldText(item,"effect"))}${renderStratagemField("제한",stratagemFieldText(item,"restrictions"))}</div></details>`;
}
function showUnitStratagems(index){
  const parsed=parseRoster($("roster").value),rosterUnit=parsed.units[index],found=rosterUnit&&findDataUnit(rosterUnit.rosterName);if(!found?.unit||found.candidates)return;
  const keywords=attachedUnitKeywords(parsed.units,index,rosterAttachmentParents(parsed.units)),items=unitStratagemCandidates(found.unit,parsed.meta,keywords);let dialog=document.getElementById("unit-stratagem-dialog");
  if(!dialog){dialog=document.createElement("dialog");dialog.id="unit-stratagem-dialog";dialog.className="assistant-rule-dialog unit-stratagem-dialog";dialog.innerHTML='<form method="dialog" class="assistant-rule-close-form"><button type="submit" aria-label="닫기">×</button></form><p class="eyebrow">UNIT STRATAGEMS</p><h2 data-unit-stratagem-title></h2><p class="unit-stratagem-note">유닛 키워드와 선택 편제로 추린 목록입니다. 실제 사용 시점·거리·교전·예비대·CP 조건은 규칙 본문을 확인하세요.</p><div data-unit-stratagem-list></div>';document.body.append(dialog);dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();const keyword=event.target.closest(".keyword-chip");if(keyword)showKeywordToast(keyword.dataset.keyword);});}
  dialog.querySelector("[data-unit-stratagem-title]").textContent=`${found.unit.nameKo||tr(found.unit.name)} · 스잼`;
  const common=items.filter(item=>isCommonStratagem(item)&&!stratagemTargetKeywords(stratagemTranslation(item)?.source?.target||item.targetEn||item.target).length),specific=items.filter(item=>!common.includes(item));
  dialog.querySelector("[data-unit-stratagem-list]").innerHTML=items.length?`${specific.map(renderUnitStratagemItem).join("")}${common.length?`<details class="unit-stratagem-common"><summary>상황에 따라 쓰는 공용 스잼 <small>${common.length}개</small></summary>${common.map(renderUnitStratagemItem).join("")}</details>`:""}`:`<p class="phase-empty">${escapeHtml(stratagemLoadStatus==="불러오는 중"?"스트라타젬을 불러오는 중입니다.":"연결된 스트라타젬이 없습니다.")}</p>`;
  if(!dialog.open)dialog.showModal();
}
function showWeaponExpectation(raw){
  let data;try{data=JSON.parse(raw);}catch{return;}
  const calculator=window.WarhammerWeaponExpectation;
  if(!calculator||!Array.isArray(data.profiles))return;
  let dialog=document.getElementById('weapon-expectation-dialog');
  if(!dialog){
    dialog=document.createElement('dialog');dialog.id='weapon-expectation-dialog';dialog.className='assistant-rule-dialog weapon-expectation-dialog';
    dialog.innerHTML='<form method="dialog" class="assistant-rule-close-form"><button type="submit" aria-label="닫기">×</button></form><p class="eyebrow">WEAPON EXPECTATION</p><h2 data-weapon-expected-title></h2><p class="weapon-expected-note">무기의 기본 리썰 히트와 트윈링크를 반영합니다. 조건부 키워드, 다른 능력·스트라타젬, 엄폐, 고통 경감, 거리 조건은 반영하지 않습니다.</p><div class="weapon-expected-controls"><label>상대 방어(Sv)<select data-weapon-expected-save></select></label><label>무적 방어(InSv)<select data-weapon-expected-invuln></select></label></div><p class="weapon-expected-count"></p><div data-weapon-expected-results></div>';
    document.body.append(dialog);
    const choices='<option value="">미입력</option>'+[2,3,4,5,6].map(value=>`<option value="${value}+">${value}+</option>`).join('');
    dialog.querySelector('[data-weapon-expected-save]').innerHTML=choices;
    dialog.querySelector('[data-weapon-expected-invuln]').innerHTML=choices;
    dialog.addEventListener('change',event=>{if(event.target.matches('[data-weapon-expected-save],[data-weapon-expected-invuln]'))dialog.renderExpectation?.();});
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  }
  dialog.querySelector('[data-weapon-expected-title]').textContent=data.name||'무기 기대값';
  dialog.querySelector('.weapon-expected-count').textContent=`장착 모델 ${data.models||1}개 기준 · 방어 미입력 시 방어 전 기대 피해입니다.`;
  dialog.querySelector('[data-weapon-expected-save]').value='';
  dialog.querySelector('[data-weapon-expected-invuln]').value='';
  dialog.renderExpectation=()=>{
    const save=dialog.querySelector('[data-weapon-expected-save]').value||null,invuln=dialog.querySelector('[data-weapon-expected-invuln]').value||null;
    dialog.querySelector('[data-weapon-expected-results]').innerHTML=data.profiles.map(profile=>{
      const rows=Array.from({length:15},(_,index)=>index+2).map(toughness=>{const result=calculator.calculate(profile,toughness,save,invuln,data.models);return `<tr><th>T ${toughness}</th><td>${result?`${result.target}+`:'—'}</td><td>${result?result.wounds.toFixed(2):'—'}</td><td>${result?result.damage.toFixed(2):'—'}</td></tr>`;}).join('');
      const applied=calculator.abilities(profile.Keywords),rules=[applied.lethal?'리썰 히트 적용':'',applied.twinLinked?'트윈링크 적용':''].filter(Boolean);
      return `<section class="weapon-expected-profile"><h3>${escapeHtml(profile.name||'기본')} <small>A ${escapeHtml(profile.A??'—')} · ${escapeHtml(profile.BS||profile.WS||'—')} · S ${escapeHtml(profile.S??'—')} · AP ${escapeHtml(profile.AP??'—')} · D ${escapeHtml(profile.D??'—')}</small>${rules.length?`<small class="weapon-expected-rules">${rules.map(escapeHtml).join(' · ')}</small>`:''}</h3><div class="weapon-expected-scroll"><table><thead><tr><th>상대 T</th><th>상처</th><th>기대 상처</th><th>${save||invuln?'방어 후':'방어 전'} 피해</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
    }).join('');
  };
  dialog.renderExpectation();
  if(!dialog.open)dialog.showModal();
}
function renderUnitCardDetail(parsed,index,dataUnit,attachmentParents){
  const unit=parsed.units[index];
  if(!unit||!dataUnit)return "";
  const attachedRole=unit.attachedAs||(attachmentParents.has(index)?"합류 구성원":"");
  const profileUnit=attachedRole===unit.attachedAs?unit:{...unit,attachedAs:attachedRole};
  const ruleMeta={...parsed.meta,rosterUnits:parsed.units};
  const related=dataUnit.abilities?.filter(ability=>ruleAppliesToRoster(ability,ruleMeta,dataUnit))||[];
  const attackBuffs=rosterUnitAttackBuffs(parsed.units,attachmentParents,index,ruleMeta);
  return `${renderProfiles(dataUnit.profiles,unit.count,profileUnit,index,dataUnit,attackBuffs,renderUnitDetachmentAbilities(dataUnit,ruleMeta),renderRosterEnhancements(unit,dataUnit))}${renderRuleEffectSummary(dataUnit)}${related.length?`<p class="equip"><b>관련 규칙</b> ${related.map(ability=>renderKeywordButton(ability.name)).join(" · ")}</p>`:""}${dataUnit.keywords?.length?`<p class="equip"><b>키워드</b> ${dataUnit.keywords.map(renderKeywordButton).join(" · ")}</p>`:""}${dataUnit.note?`<p class="meta">${escapeHtml(dataUnit.note)}</p>`:""}<div class="meta">${escapeHtml(dataUnit.edition)} · ${dataUnit.dataSource==="40kdc-data"?"40kdc 보조 데이터":"BSData"} ${escapeHtml(dataUnit.sourceFile||"")} · ${escapeHtml(db.sourceVersion||"버전 미지정")}</div>${sessionUnitMatches.has(unitMatchKey(unit.rosterName))?"":`<div class="unit-match-actions"><button type="button" data-unit-match-edit="${escapeHtml(unit.rosterName)}">매칭 수정</button><div class="unit-match-editor" hidden></div></div>`}`;
}
function fillUnitCardDetail(body,index,parsed,attachmentParents){
  if(!body||body.hasChildNodes())return;
  const unit=parsed.units[index],found=unit&&findDataUnit(unit.rosterName);
  if(found?.unit&&!found.candidates)body.innerHTML=renderUnitCardDetail(parsed,index,found.unit,attachmentParents);
}
function render(){
  if(document.querySelector(".roster-library .roster-preset-save"))updateRosterSaveVisibility();
  const parsed=parseRoster($("roster").value),summary=$("summary"),results=$("results");
  const rosterLine=$("active-roster-line");rosterLine.hidden=!parsed.units.length;if(parsed.units.length)rosterLine.innerHTML=`<span>현재 로스터</span><strong>${escapeHtml(translateTerms(parsed.meta.faction||"진영 미상"))}</strong><b>${escapeHtml(parsed.meta.points||"—")}점</b>`;
  const translationReviewExpanded=Boolean(results.querySelector(".translation-review[open]"));
  const oldOpenCards=[...results.querySelectorAll(".card-head[aria-expanded='true']")].map(head=>({index:Number(head.dataset.card),name:head.dataset.rosterName||""})).filter(card=>card.name&&parsed.units[card.index]?.rosterName===card.name);
  const detailIndices=new Set((oldOpenCards.length?oldOpenCards:(appStateRestorePending&&restoredAppState?.openCards||[])).filter(card=>!card.name||parsed.units[card.index]?.rosterName===card.name).map(card=>card.index));
  applyFactionTheme(parsed.meta.faction||"");
  $("game-page").innerHTML=renderGameTracker(parsed.meta);
  if(!parsed.units.length){currentRosterMeta={};summary.hidden=true;$("data-detachment-overview").hidden=true;$("data-detachment-overview").innerHTML="";dataDetachmentOverviewState=null;results.innerHTML='<div class="empty">유닛 항목을 찾지 못했습니다. NewRecruit에서 복사한 편성표 텍스트인지 확인해 주세요.</div>';updateUnitQuickNav(parsed);if(!$("assistant-page").hidden)$("assistant-page").innerHTML=renderAssistantPage(parsed);if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();return;}
  const m=parsed.meta;currentRosterMeta=m; summary.hidden=false;
  summary.innerHTML=[m.faction&&`<span class="pill">진영 <strong>${escapeHtml(m.faction.split(" - ").map(bilingualLabel).join(" · "))}</strong></span>`,m.detachment&&`<span class="pill">편제 <strong>${escapeHtml(bilingualLabel(detachmentLabel(m.detachment)))}</strong></span>`,m.mission&&`<span class="pill">미션 <strong>${escapeHtml(bilingualLabel(m.mission))}</strong></span>`,m.gameSize&&`<span class="pill">전장 규모 <strong>${escapeHtml(String(m.gameSize))}점</strong></span>`,m.disposition&&`<span class="pill">전술 <strong>${escapeHtml(bilingualLabel(m.disposition))}</strong></span>`,m.points&&`<span class="pill">총점 <strong>${escapeHtml(m.points)}점</strong></span>`,`<span class="pill">인식 유닛 <strong>${parsed.units.length}</strong></span>`].filter(Boolean).join("");
  if(window.WARHAMMER_40KDC_LOCAL?.officialPointsUpdate)summary.insertAdjacentHTML("beforeend",'<span class="pill">공식 포인트 2026-12-09 적용 · 편성표 총점은 원문 기준 · <a href="https://40k-rules.warhammer-community.com/en/update-log" target="_blank" rel="noopener">공식 규칙 변경</a></span>');
  if(window.WARHAMMER_40KDC_LOCAL?.officialErrataUpdate&&/deathwatch support/i.test(m.detachment||""))summary.insertAdjacentHTML("beforeend",'<span class="pill">Deathwatch Support: DEATHWATCH KILL TEAM 유닛 최대 1개와 DEATHWATCH CHARACTER 유닛 최대 1개 · <a href="https://40k-rules.warhammer-community.com/en/update-log" target="_blank" rel="noopener">12월 정오표</a></span>');
  const attachmentParents=rosterAttachmentParents(parsed.units),renderOrder=rosterUnitRenderOrder(parsed.units),hasAttachedChildren=new Set(attachmentParents.values());results.innerHTML=renderTranslationReview(parsed,translationReviewExpanded)+renderOrder.map(i=>{const u=parsed.units[i],isAttachedMember=attachmentParents.has(i),hasAttachedUnits=hasAttachedChildren.has(i),attachedRole=u.attachedAs||(isAttachedMember?"합류 구성원":""),profileUnit=attachedRole===u.attachedAs?u:{...u,attachedAs:attachedRole};const found=findDataUnit(u.rosterName);if(!found)return `<article class="unmatched" data-unit-card="${i}"><strong>${!m.faction?"진영 인식 실패":db.units.length?"이름 매칭 실패":"진영/데이터 연결 확인"} · ${escapeHtml(u.rosterName)}</strong>${u.count}개체 · ${u.points}점 ${renderRosterEquipment(u)}<div class="meta">${escapeHtml(matchFailureDetails(m))}</div>${renderUnitMatchControl(u.rosterName)}</article>`;if(found.candidates)return `<article class="unmatched" data-unit-card="${i}"><strong>이름 확인 필요 · ${escapeHtml(u.rosterName)}</strong><div class="meta">유사 후보: ${found.candidates.map(c=>`${escapeHtml(c.unit.name)} (${escapeHtml(c.unit.edition)}, ${Math.round(c.score*100)}%)`).join(" · ")}. 확정 전까지 연결하지 않습니다.</div>${renderUnitMatchControl(u.rosterName)}</article>`;const d=found.unit,detail=detailIndices.has(i),key=`${i}:${norm(u.rosterName)}`,max=unitWoundMax(d,u.count),now=currentWounds(key,max);return `<article class="card${hasAttachedChildren?" attachment-group-start":""}${isAttachedMember?" attachment-group-member":""}" data-unit-card="${i}">${hasAttachedChildren?`<div class="attachment-banner">합류 묶음 · ${[...attachmentParents.values()].filter(parentIndex=>parentIndex===i).length+1}개 유닛</div>`:isAttachedMember?`<div class="attachment-banner member">합류 · ${escapeHtml(parsed.units[attachmentParents.get(i)]?.rosterName||"리더")}</div>`:""}<div class="card-head" role="button" tabindex="0" aria-expanded="false" data-card="${i}" data-roster-name="${escapeHtml(u.rosterName)}"><div class="card-title"><div class="card-title-text"><small class="datasheet-role">${escapeHtml(datasheetRoleLabel(d))}</small><h3><button type="button" class="unit-image-search-trigger" data-google-image-search data-search-name="${escapeHtml(/[가-힣]/.test(u.rosterName)?d.name:u.rosterName)}" aria-label="${escapeHtml(u.rosterName)} 이미지 검색">${escapeHtml(d.nameKo||tr(d.name))}<span aria-hidden="true">⌕</span></button></h3><div class="original">${escapeHtml(d.name)} · 편성 ${u.count}개체 · ${u.points}점${d.points?` · 출처 포인트 ${d.points}`:""}</div></div></div>${renderDatasheetPortrait(d)}${renderUnitSummary({...d,profiles:applyEnhancementUnitEffects(d.profiles,(u.enhancements||[]).map(rosterEnhancementMatch).filter(Boolean))})}${renderWoundControl(key,max,now)}<span class="tag">${escapeHtml(found.confidence)} · ${escapeHtml(d.edition)} · ${escapeHtml(d.translationStatus||"번역 확인")}</span></div><div class="card-body" hidden>${detail?renderUnitCardDetail(parsed,i,d,attachmentParents):""}</div>${renderUnitMatchActions(u.rosterName)}</article>`}).join("");
   const openCards=oldOpenCards.length?oldOpenCards:(appStateRestorePending&&restoredAppState?.openCards||[]);for(const saved of openCards){const unit=parsed.units[saved.index],head=results.querySelector(`.card-head[data-card="${CSS.escape(String(saved.index))}"]`);if(head&&(!saved.name||unit?.rosterName===saved.name)){head.nextElementSibling.hidden=false;head.setAttribute("aria-expanded","true");}}
   restoreStoredScrollPosition();
   updateUnitQuickNav(parsed);
  if(!$("assistant-page").hidden)$("assistant-page").innerHTML=renderAssistantPage(parsed);
  if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();
  const rosterMeta={...m,rosterUnits:parsed.units},requestedFiles=catalogueFilesForFaction(m.faction||"",parsed.units).join("|");const builderIsEditing=$("roster-builder").open&&rosterBuilderFaction;if(!builderIsEditing&&requestedFiles&&(requestedFiles!==activeCatalogueKey||window.WarhammerFortykdcSource?.supports(m.faction)&&localRosterSignature(parsed.units)!==activeLocalRosterKey))loadRulesData(rosterMeta);else if(!builderIsEditing&&!requestedFiles&&(activeCatalogueKey||db.sourceVersion!=="진영 미확인"))loadRulesData(rosterMeta);
  const nextStratContext=`11|${norm(m.faction||"")}|${norm(m.detachment||"")}`;if(nextStratContext!==stratContextKey){stratContextKey=nextStratContext;loadCoreStratagems();}
  updateDataDetachmentOverview();
  results.querySelectorAll(".card-head").forEach(head=>{head.addEventListener("click",e=>{if(e.target.closest(".wound-control,.unit-head-image-source,[data-head-image-search],.unit-image-search-trigger,.datasheet-portrait"))return;const body=head.nextElementSibling,open=body.hidden;body.hidden=!open;head.setAttribute("aria-expanded",String(open));if(open)fillUnitCardDetail(body,Number(head.dataset.card),parsed,attachmentParents);});head.addEventListener("keydown",e=>{if(e.target!==head&&e.target.closest(".wound-control,.unit-head-image-source,[data-head-image-search],.unit-image-search-trigger,.datasheet-portrait"))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();head.click();}});});
}
results.addEventListener("click",event=>{const portrait=event.target.closest("[data-unit-photo]");if(portrait){event.preventDefault();event.stopPropagation();showDatasheetPortrait(portrait.dataset.unitPhoto,portrait.dataset.unitPhotoName);return;}const imageTrigger=event.target.closest("[data-google-image-search]");if(imageTrigger){event.preventDefault();event.stopPropagation();openGoogleImageSearch(imageTrigger.dataset.searchName);return;}const modelList=event.target.closest("[data-weapon-model-list]");if(modelList){event.preventDefault();event.stopPropagation();let names=[];try{names=JSON.parse(modelList.dataset.weaponModelList||"[]");}catch{}const toast=$("toast");$("toast-title").textContent="장착 모델 목록";clearToastOriginal();$("toast-description").textContent=names.join("\n")||"장착 모델 정보를 찾지 못했습니다.";toast.classList.add("show");toast.setAttribute("aria-hidden","false");clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.classList.remove("show");toast.setAttribute("aria-hidden","true");},5000);return;}const weaponToggle=event.target.closest("[data-weapons-toggle]");if(weaponToggle){const groups=weaponToggle.closest(".weapon-profile-groups"),showOptions=groups.dataset.showOptions!=="true";groups.dataset.showOptions=String(showOptions);weaponToggle.textContent=showOptions?"☑ 장착만":"☷ 전체";weaponToggle.title=showOptions?"장착 무기만 표시":"전체 무기 표시";return;}});
results.addEventListener("click",event=>{const button=event.target.closest('[data-weapon-expectation]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();showWeaponExpectation(button.dataset.weaponExpectation);},true);
results.addEventListener("click",event=>{const button=event.target.closest("[data-unit-stratagems]");if(!button)return;event.preventDefault();event.stopImmediatePropagation();showUnitStratagems(Number(button.dataset.unitStratagems));},true);
function finishWeaponReplacement(result,unitIndex){
  const toast=$("toast"),ok=Boolean(result.ok);$("toast-title").textContent=ok?"무장 변경 완료":"편성표 원문은 유지했습니다";clearToastOriginal();$("toast-description").textContent=ok?`${result.message} 입력란에서 변경 내용을 확인할 수 있습니다.`:result.message;toast.classList.add("show");toast.setAttribute("aria-hidden","false");clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.classList.remove("show");toast.setAttribute("aria-hidden","true");},4500);
  if(ok){
    const results=$("results"),scrollX=window.scrollX,scrollY=window.scrollY;
    const openCards=new Set([...results.querySelectorAll('.card-head[aria-expanded="true"]')].map(head=>head.dataset.card));openCards.add(String(unitIndex));
    const compactScroll=[...results.querySelectorAll(".weapon-compact-scroll")].map((node,index)=>({index,left:node.scrollLeft}));
    render();
    for(const cardIndex of openCards){const head=results.querySelector(`.card-head[data-card="${CSS.escape(cardIndex)}"]`);if(head){head.nextElementSibling.hidden=false;head.setAttribute("aria-expanded","true");}}
    [...results.querySelectorAll(".weapon-compact-scroll")].forEach((node,index)=>{const saved=compactScroll.find(item=>item.index===index);if(saved)node.scrollLeft=saved.left;});
    requestAnimationFrame(()=>{window.scrollTo({left:scrollX,top:scrollY,behavior:"instant"});requestAnimationFrame(()=>window.scrollTo({left:scrollX,top:scrollY,behavior:"instant"}));});
  }
}
results.addEventListener("change",event=>{
  const sourceSelect=event.target.closest("[data-weapon-replace-source]");
  if(sourceSelect){const result=replaceRosterWeaponChoice(Number(sourceSelect.dataset.unitIndex),sourceSelect.dataset.weaponName,sourceSelect.dataset.weaponType,sourceSelect.value);if(result.needsChoice)return;finishWeaponReplacement(result,Number(sourceSelect.dataset.unitIndex));return;}
  const choice=event.target.closest("[data-loadout-weapon]");if(!choice)return;if(!choice.checked){choice.checked=true;return;}
  const unitIndex=Number(choice.dataset.unitIndex),result=replaceRosterWeaponChoice(unitIndex,choice.dataset.weaponName,choice.dataset.weaponType);
  if(result.needsChoice){choice.checked=false;const cell=choice.closest("td")||choice.closest(".weapon-mobile-card-head"),picker=document.createElement("div");picker.className="weapon-replace-picker";picker.innerHTML=`<label>교체할 장착 무기 <select data-weapon-replace-source data-unit-index="${unitIndex}" data-weapon-name="${escapeHtml(choice.dataset.weaponName)}" data-weapon-type="${escapeHtml(choice.dataset.weaponType)}"><option value="">선택…</option>${result.choices.map(item=>`<option value="${escapeHtml(item.name)}">${escapeHtml(item.label)}</option>`).join("")}</select></label>`;cell.querySelector(".weapon-replace-picker")?.remove();cell.append(picker);return;}
  finishWeaponReplacement(result,unitIndex);
});
document.querySelector(".view-tabs").addEventListener("click",e=>{const button=e.target.closest("[data-view]");if(!button)return;const view=button.dataset.view,roster=view==="roster",assistant=view==="assistant",game=view==="game",stratagem=view==="stratagems",datasheets=view==="datasheets";if(assistant)$("assistant-page").innerHTML=renderAssistantPage(parseRoster($("roster").value));if(stratagem){$("stratagem-page").innerHTML=renderStratagemPage();if(!coreStratagems.length&&stratagemLoadStatus!=="불러오는 중")loadCoreStratagems();}document.body.classList.toggle("assistant-mode",assistant);document.body.classList.toggle("game-mode",game);document.body.classList.toggle("stratagem-mode",stratagem);document.querySelectorAll(".view-tab").forEach(x=>x.classList.toggle("active",x===button));$("roster-page").hidden=!roster;$("summary").hidden=!datasheets;$("results").hidden=!datasheets;$("assistant-page").hidden=!assistant;$("game-page").hidden=!game;$("stratagem-page").hidden=!stratagem;});
document.querySelector(".view-tabs").addEventListener("click",event=>{if(event.target.closest("[data-view]"))updateDataDetachmentOverview();});
$("data-detachment-overview").addEventListener("click",event=>{
  const keyword=event.target.closest(".keyword-chip");
  if(keyword){showKeywordToast(keyword.dataset.keyword);return;}
  if(event.target.closest("[data-open-stratagem-page]"))document.querySelector('[data-view="stratagems"]').click();
});
$("assistant-page").addEventListener("click",e=>{const tab=e.target.closest("[data-phase]");if(!tab)return;$("assistant-page").querySelectorAll(".phase-tab").forEach(x=>x.classList.toggle("active",x===tab));$("assistant-page").querySelectorAll(".phase-panel").forEach(x=>x.hidden=x.dataset.phasePanel!==tab.dataset.phase);});
$("assistant-page").addEventListener("click",e=>{if(e.target.closest("[data-quick-stratagem-retry]"))loadCoreStratagems();});
function resizeRoster(){const box=$("roster");box.style.height="";}
const ROSTER_PRESETS_KEY="40k-roster-presets-v1";
const ROSTER_BUILDER_DRAFT_KEY="40k-roster-builder-draft-v1";
let latestRosterBuilderDraft=null;
function readRosterBuilderDraft(text){
  if(latestRosterBuilderDraft?.schema===1&&latestRosterBuilderDraft.text===text)return latestRosterBuilderDraft;
  try{const draft=JSON.parse(localStorage.getItem(ROSTER_BUILDER_DRAFT_KEY)||"null");return draft?.schema===1&&draft.text===text?draft:null;}catch{return null;}
}
function writeRosterBuilderDraft(draft){latestRosterBuilderDraft=draft;try{localStorage.setItem(ROSTER_BUILDER_DRAFT_KEY,JSON.stringify(draft));return true;}catch{return false;}}
function readRosterPresets(){try{const value=JSON.parse(localStorage.getItem(ROSTER_PRESETS_KEY)||"{\"recent\":[],\"saved\":[]}");return {recent:Array.isArray(value.recent)?value.recent:[],saved:Array.isArray(value.saved)?value.saved:[]};}catch{return {recent:[],saved:[]};}}
function savedRosterFaction(item){
  const parsed=parseRoster(String(item?.text||""));
  const candidates=[item?.faction,item?.builderSnapshot?.faction,parsed.meta.faction,item?.name].filter(Boolean),found=[];
  for(const [priority,candidate] of candidates.entries()){
    let key=normalizeFactionAlias(candidate);
    const korean=[...KOREAN_FACTION_ALIASES].filter(([alias])=>key.includes(alias)).sort((a,b)=>{
      const specificity=entry=>FACTION_ALIASES.find(([alias])=>normalizeFactionAlias(alias)===normalizeFactionAlias(entry[1]))?.length||0;
      return specificity(b)-specificity(a)||b[0].length-a[0].length;
    })[0];
    if(korean)key=normalizeFactionAlias(korean[1]);
    const match=[...FACTION_ALIASES].sort((a,b)=>b.length-a.length||normalizeFactionAlias(b[0]).length-normalizeFactionAlias(a[0]).length).find(([alias])=>key.includes(normalizeFactionAlias(alias)));
    if(match){const files=match.slice(1).join("|"),alias=FACTION_ALIASES.find(entry=>entry.slice(1).join("|")===files)?.[0]||match[0];found.push({alias,specificity:match.length,priority});}
  }
  return found.sort((a,b)=>b.specificity-a.specificity||a.priority-b.priority)[0]?.alias||"";
}
function savedRosterTextWithFaction(item){
  const text=String(item?.text||"");
  if(/^\s*(?:FACTION(?:\s+KEYWORD)?|팩션|진영(?:\s*키워드)?)\s*:/im.test(text))return text;
  const faction=savedRosterFaction(item);
  return faction?`FACTION KEYWORD: ${faction}\n${text}`:text;
}
function writeRosterPresets(value){try{localStorage.setItem(ROSTER_PRESETS_KEY,JSON.stringify(value));return true;}catch{const status=$("roster-preset-status");if(status)status.textContent="브라우저 저장 공간이 부족해 프리셋을 저장하지 못했습니다.";return false;}}
function refreshRosterPresetOptions(){
  const presets=readRosterPresets(),presetSelect=$("roster-preset-select"),recentSelect=$("roster-recent-select"),presetCurrent=presetSelect.value,recentCurrent=recentSelect.value;
  presetSelect.innerHTML='<option value="">저장한 프리셋 없음</option>';recentSelect.innerHTML='<option value="">최근 편성표 없음</option>';
  for(const item of presets.saved){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;presetSelect.append(option);}
  for(const item of presets.recent){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;recentSelect.append(option);}
  presetSelect.value=presets.saved.some(item=>item.id===presetCurrent)?presetCurrent:(presets.saved[0]?.id||"");
  recentSelect.value=presets.recent.some(item=>item.id===recentCurrent)?recentCurrent:(presets.recent[0]?.id||"");
  $("delete-roster-preset").disabled=!presetSelect.value;
  renderSavedRosterList();
  const preferred=presets.saved[0]||presets.recent[0],defaultButton=$("load-preferred-roster");defaultButton.disabled=!preferred;defaultButton.textContent=presets.saved.length?"기본 편성표 불러오기 · 저장 로스터 우선":"기본 편성표 불러오기 · 최근 편성표";
}
function updateRosterSaveVisibility(){document.querySelector(".roster-library .roster-preset-save").hidden=!parseRoster($("roster").value).units.length;}
function renderSavedRosterList(){const list=$("roster-saved-list");if(!list)return;const saved=readRosterPresets().saved;list.innerHTML=saved.length?saved.map(item=>{const parsed=parseRoster(item.text),faction=parsed.meta.faction||savedRosterFaction(item)||"진영 미상",points=parsed.meta.points||"—",updated=item.updatedAt?new Date(item.updatedAt).toLocaleDateString("ko-KR"):"";return `<article class="roster-saved-card"><div class="roster-saved-info"><b>${escapeHtml(item.name)}</b><small>${escapeHtml(translateTerms(faction))} · ${escapeHtml(points)}점 · ${parsed.units.length}개 유닛${updated?` · ${escapeHtml(updated)}`:""}</small></div><div class="roster-saved-actions"><button type="button" class="quiet" data-load-saved-roster="${escapeHtml(item.id)}">열기</button><button type="button" class="quiet" data-delete-saved-roster="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} 삭제">삭제</button></div></article>`;}).join(""):'<div class="roster-saved-empty"><p>아직 저장된 로스터가 없습니다.</p><div class="roster-empty-actions"><button type="button" data-roster-start="builder">새 로스터 만들기</button><button type="button" data-roster-start="import">편성표 가져오기</button></div></div>';updateRosterSaveVisibility();}
function rememberRecentRoster(){
  const text=$("roster").value.trim();if(!text)return;
  const presets=readRosterPresets(),now=Date.now(),id=String(now),stamp=new Date(now).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
  presets.recent=[{id,name:"최근 편성표 · "+stamp,text,updatedAt:now},...presets.recent.filter(item=>item.text!==text)].slice(0,6);
  if(writeRosterPresets(presets))refreshRosterPresetOptions();
}
let rosterBuilderFaction="";const rosterBuilderUnits=[];let rosterBuilderDetachments=[],rosterBuilderSelectedDetachment=null,rosterBuilderEnhancements=[],rosterBuilderEditingSavedId="",rosterBuilderEditingName="",rosterBuilderRequest=0;
function rosterBuilderTotal(){return rosterBuilderUnits.reduce((sum,item)=>sum+item.points+builderEnhancementCost(item.enhancement),0);}
function builderDpBudget(){return Number($("builder-limit").value)===2000?3:2;}
function builderDetachmentCost(item){const value=item?.detachmentPoints??item?.detachment_points??item?.detachment_cost??item?.points??item?.metadata?.detachmentPoints??item?.metadata?.detachment_points??item?.metadata?.detachment_cost??item?.metadata?.points??item?.metadata?.cost;const match=String(value??"").match(/\d+/);return match?Number(match[0]):null;}
function builderUnitRole(unit){const words=(unit.keywords||[]).map(norm).join(" ");if(/epichero|character/.test(words))return "character";if(/battleline/.test(words))return "battleline";if(/dedicatedtransport|transport/.test(words))return "transport";return "other";}
function builderPointsFor(unit,models){const options=unit.pointOptions||[];if(!options.length)return Number(unit.points)||0;const match=options.filter(option=>models>=option.models&&models<=option.modelsMax).sort((a,b)=>a.models-b.models)[0];return match?.cost??(Number(unit.points)||0);}
function builderEnhancementCost(item){const value=item?.cost??item?.points??0;return Number(String(value).match(/\d+(?:\.\d+)?/)?.[0])||0;}
function builderWeaponOptions(unit){return (unit.profiles||[]).filter(profile=>/ranged|melee|weapon|원거리|근거리|근접/i.test(profile.typeName||"")).map(profile=>profile.name).filter(Boolean).filter((name,index,names)=>names.findIndex(other=>norm(other)===norm(name))===index);}
function astartesChapterAlias(faction){const key=norm(faction),chapters=FORTYKDC_FACTIONS.filter(([alias])=>/blacktemplars|bloodangels|crimsonfists|darkangels|deathwatch|imperialfists|ironhands|ravenguard|salamanders|spacewolves|ultramarines|whitescars/.test(alias));return chapters.find(([alias])=>key.includes(alias))?.[0]||"";}
function builderDetachmentFactionAllowed(itemFaction,selectedFaction){const factionKey=norm(selectedFaction),isAstartes=/adeptusastartes|spacemarines|ultramarines|bloodangels|darkangels|blacktemplars|spacewolves|deathwatch|imperialfists|ironhands|ravenguard|salamanders|whitescars|crimsonfists/.test(factionKey);if(!isAstartes)return true;const selectedChapter=astartesChapterAlias(selectedFaction),itemChapter=astartesChapterAlias(itemFaction);return selectedChapter?(!itemChapter||itemChapter===selectedChapter):!itemChapter;}
function renderBuilderDetachments(){const list=$("builder-detachment-list"),items=rosterBuilderDetachments;if(!items.length){list.innerHTML='<p class="phase-empty">이 진영의 디테치먼트 목록을 불러오지 못했습니다. 이름을 직접 입력할 수 있습니다.</p>';$("builder-detachment-manual-wrap").hidden=false;return;}$("builder-detachment-manual-wrap").hidden=true;list.innerHTML=items.map((item,index)=>{const name=item.detachment||localizedRuleValue(item.name,"en")||"디테치먼트",theme=detachmentTheme(name),cost=builderDetachmentCost(item),description=externalRuleText(factionRuleDescription(item)||item.description||"규칙 설명 데이터가 연결되지 않았습니다.");return `<article class="builder-detachment-card${rosterBuilderSelectedDetachment===index?" is-selected":""}"><button type="button" class="builder-detachment-pick" data-builder-detachment="${index}" aria-pressed="${rosterBuilderSelectedDetachment===index}">${factionDetachmentEmblem(theme)}<span><b>${escapeHtml(tr(name))}</b><small>${escapeHtml(name)} · ${cost===null?"DP 정보 없음":`${cost} DP`}</small></span><span class="builder-detachment-check">${rosterBuilderSelectedDetachment===index?"선택됨":"선택"}</span></button><p class="builder-detachment-summary">${renderRuleMarkup(description.slice(0,220))}${description.length>220?"…":""}</p>${description.length>220?`<details class="builder-detachment-rules"><summary>전체 규칙 설명</summary><div>${renderRuleMarkup(description)}</div></details>`:""}</article>`;}).join("");}
function renderBuilderUnitCatalog(){
  const root=$("builder-unit-catalog"),query=norm($("builder-unit-search").value),role=$("builder-unit-category").value;
  const units=Array.from(new Map(db.units.map(unit=>[`${unit.edition}::${unit.id}`,unit])).values()).filter(unit=>{const search=norm([unit.name,unit.nameKo,...(unit.aliases||[]),...(unit.keywords||[])].join(" "));return (!query||search.includes(query))&&(role==="all"||builderUnitRole(unit)===role);}).sort((a,b)=>a.name.localeCompare(b.name));
  $("builder-unit-count").textContent=`${units.length}개`;
  root.innerHTML=units.length?units.map((unit,index)=>{
    const roleName={character:"캐릭터",battleline:"전열",transport:"수송",other:"기타"}[builderUnitRole(unit)],profile=(unit.profiles||[]).find(item=>/unit|유닛/i.test(item.typeName||"")),stats=profile?.characteristics||[],keywords=(unit.keywords||[]).slice(0,5),abilities=(unit.abilities||[]).slice(0,5);
    return `<article class="builder-unit-card"><div class="builder-unit-card-head"><div><span class="builder-role">${roleName}</span><h3>${escapeHtml(tr(unit.name))}</h3><small>${escapeHtml(unit.name)}${unit.points?` · ${unit.points}점`:" · 포인트 미등록"}</small></div><button type="button" class="primary" data-builder-add="${index}">＋ 추가</button></div><div class="builder-unit-meta">${stats.slice(0,5).map(item=>`<span><small>${escapeHtml(item.name)}</small><b>${escapeHtml(item.value)}</b></span>`).join("")}${keywords.map(word=>`<span class="builder-keyword">${escapeHtml(word)}</span>`).join("")}</div>${abilities.length?`<details><summary>능력 설명 ${abilities.length}개</summary><div class="builder-ability-list">${abilities.map(ability=>`<p><b>${escapeHtml(tr(ability.name||"능력"))}</b>${ability.description?`<small>${renderRuleMarkup(externalRuleText(translateRulesText(ability.name,ability.description,{id:ability.targetId||ability.id,file:unit.sourceFile,kind:"ability"})))}</small>`:""}</p>`).join("")}</div></details>`:""}</article>`;
  }).join(""):'<p class="phase-empty">검색 결과가 없습니다.</p>';
  root._builderUnits=units;
}
function updateRosterBuilderSummary(){const limit=Number($("builder-limit").value)||1000,total=rosterBuilderTotal(),dp=builderDpBudget(),detachmentDp=builderDetachmentCost(rosterBuilderDetachments[rosterBuilderSelectedDetachment]);$("builder-total").textContent=`${total} / ${limit}점 · DP ${detachmentDp===null?"?":detachmentDp} / ${dp}`;$("builder-total").classList.toggle("over-limit",total>limit||(detachmentDp!==null&&detachmentDp>dp));$("builder-apply").disabled=!rosterBuilderFaction||!rosterBuilderUnits.length||rosterBuilderUnits.some(item=>item.models<1)||(rosterBuilderSelectedDetachment===null&&!$("builder-detachment-manual").value.trim());}
function renderRosterBuilderList(){updateRosterBuilderSummary();$("builder-unit-list").innerHTML=rosterBuilderUnits.length?rosterBuilderUnits.map((item,index)=>`<div class="roster-builder-item"><span><b>${escapeHtml(tr(item.unit.name))}</b><small>${escapeHtml(item.unit.name)} · ${item.models||"모델 수 입력"}모델 · ${item.points}점</small></span><label>모델 수<input type="number" min="1" max="99" value="${item.models||""}" placeholder="필수" data-builder-models="${index}"></label><label>포인트<input type="number" min="0" max="9999" value="${item.points}" data-builder-points="${index}"></label><button type="button" class="quiet" data-builder-remove="${index}" aria-label="${escapeHtml(item.unit.name)} 삭제">삭제</button></div>`).join(""):'<p class="phase-empty">유닛을 추가하면 편성에 들어갈 유닛이 여기에 표시됩니다.</p>';}
async function loadBuilderDetachments(faction){const slugs=gameDataCardSlugs({faction}),sources=(await Promise.all(slugs.map(async slug=>{for(const url of [`${gameDataCardsBase}${slug}.json`,`https://cdn.jsdelivr.net/gh/game-datacards/datasources@main/11th/gdc/${slug}.json`])try{return await fetchStratagemJson(url);}catch{}return null;}))).filter(Boolean);const out=[];for(const source of sources){const metadata=source.detachments||[],rules=source.rules?.detachment||[],byId=new Map(metadata.map(item=>[item.id,item]));for(const rule of rules){const meta=byId.get(rule.detachment_id)||metadata.find(item=>detachmentNameMatches(localizedRuleValue(item.name,"en"),rule.detachment)),itemFaction=rule.faction||meta?.faction||localizedRuleValue(source.name,"en");if(!builderDetachmentFactionAllowed(itemFaction,faction))continue;out.push({...meta,...rule,detachment:rule.detachment||localizedRuleValue(meta?.name,"en"),sourceFaction:itemFaction,metadata:meta||null});}const knownRuleIds=new Set(rules.map(item=>item.detachment_id).filter(Boolean));for(const item of metadata){const itemFaction=item.faction||localizedRuleValue(source.name,"en");if(knownRuleIds.has(item.id)||!builderDetachmentFactionAllowed(itemFaction,faction))continue;out.push({...item,detachment:localizedRuleValue(item.name,"en"),sourceFaction:itemFaction,metadata:item,rules:[]});}}return Array.from(new Map(out.filter(item=>item.detachment).map(item=>[norm(item.detachment),item])).values()).sort((a,b)=>a.detachment.localeCompare(b.detachment));}
function setupRosterBuilder(){const factionSelect=$("builder-faction"),choices=new Map();for(const [alias,...files] of FACTION_ALIASES){const key=files.join("|");if(!choices.has(key)){const label=(files.at(-1)||files[0]||alias).replace(/\.json$/i,"").split(" - ").at(-1);choices.set(key,{alias,label});}}factionSelect.innerHTML='<option value="">진영 선택</option>'+[...choices.values()].sort((a,b)=>a.label.localeCompare(b.label)).map(item=>`<option value="${escapeHtml(item.alias)}">${escapeHtml(`${tr(item.label)} (${item.label})`)}</option>`).join("");
  factionSelect.addEventListener("change",()=>{rosterBuilderFaction=factionSelect.value;$("builder-load-faction").disabled=!rosterBuilderFaction;});
  $("builder-load-faction").addEventListener("click",async()=>{if(!rosterBuilderFaction)return;const token=++rosterBuilderRequest,button=$("builder-load-faction");button.disabled=true;$("builder-data-status").textContent="진영의 BSData와 디테치먼트 목록을 불러오는 중입니다…";try{await loadRulesData({faction:rosterBuilderFaction});if(token!==rosterBuilderRequest)return;rosterBuilderDetachments=await loadBuilderDetachments(rosterBuilderFaction);if(token!==rosterBuilderRequest)return;$("builder-detachment-step").hidden=false;renderBuilderDetachments();$("builder-unit-step").hidden=true;if(!rosterBuilderDetachments.length)$("builder-detachment-manual-wrap").hidden=false;$("builder-data-status").textContent=`진영 자료 연결됨 · 데이터시트 ${db.units.length}개 · 디테치먼트 ${rosterBuilderDetachments.length}개`;renderRosterBuilderList();}catch(error){$("builder-data-status").textContent=`자료 연결 실패: ${error?.message||"네트워크 오류"}`;}finally{if(token===rosterBuilderRequest)button.disabled=!rosterBuilderFaction;}});
  $("builder-detachment-list").addEventListener("click",event=>{const keyword=event.target.closest(".keyword-chip");if(keyword){showKeywordToast(keyword.dataset.keyword);return;}const pick=event.target.closest("[data-builder-detachment]");if(!pick)return;rosterBuilderSelectedDetachment=Number(pick.dataset.builderDetachment);renderBuilderDetachments();$("builder-unit-step").hidden=false;renderBuilderUnitCatalog();renderRosterBuilderList();});
  $("builder-detachment-manual").addEventListener("input",()=>{$("builder-unit-step").hidden=!$("builder-detachment-manual").value.trim();if(!$("builder-unit-step").hidden)renderBuilderUnitCatalog();renderRosterBuilderList();});$("builder-unit-search").addEventListener("input",renderBuilderUnitCatalog);$("builder-unit-category").addEventListener("change",renderBuilderUnitCatalog);
  $("builder-unit-catalog").addEventListener("click",event=>{const keyword=event.target.closest(".keyword-chip");if(keyword){showKeywordToast(keyword.dataset.keyword);return;}const button=event.target.closest("[data-builder-add]");if(!button)return;const unit=$("builder-unit-catalog")._builderUnits?.[Number(button.dataset.builderAdd)];if(!unit)return;rosterBuilderUnits.push({unit,models:0,points:Number(unit.points)||0});renderRosterBuilderList();});
  $("builder-limit").addEventListener("change",renderRosterBuilderList);$("builder-unit-list").addEventListener("click",event=>{const button=event.target.closest("[data-builder-remove]");if(!button)return;rosterBuilderUnits.splice(Number(button.dataset.builderRemove),1);renderRosterBuilderList();});
  $("builder-unit-list").addEventListener("input",event=>{const models=event.target.closest("[data-builder-models]"),points=event.target.closest("[data-builder-points]");if(models)rosterBuilderUnits[Number(models.dataset.builderModels)].models=Math.max(0,Math.min(99,Number(models.value)||0));if(points)rosterBuilderUnits[Number(points.dataset.builderPoints)].points=Math.max(0,Math.min(9999,Number(points.value)||0));updateRosterBuilderSummary();});
  $("builder-load-faction").disabled=true;renderRosterBuilderList();}
setupRosterBuilder();
$("open-roster-builder").addEventListener("click",()=>{rosterBuilderRequest++;rosterBuilderUnits.splice(0,rosterBuilderUnits.length);rosterBuilderFaction="";rosterBuilderDetachments=[];rosterBuilderSelectedDetachment=null;$("builder-faction").value="";$("builder-load-faction").disabled=true;$("builder-detachment-step").hidden=true;$("builder-unit-step").hidden=true;$("builder-detachment-list").replaceChildren();$("builder-unit-catalog").replaceChildren();$("builder-unit-search").value="";$("builder-detachment-manual").value="";$("builder-data-status").textContent="진영과 전장 규모를 선택하고 자료를 불러오세요.";renderRosterBuilderList();$("roster-builder").open=true;$("roster-builder").scrollIntoView({behavior:"smooth",block:"start"});});$("roster-saved-list").addEventListener("click",event=>{const load=event.target.closest("[data-load-saved-roster]"),remove=event.target.closest("[data-delete-saved-roster]"),presets=readRosterPresets();if(load){const item=presets.saved.find(entry=>entry.id===load.dataset.loadSavedRoster);if(item)loadRosterEntry(item,"저장 로스터");return;}if(remove){presets.saved=presets.saved.filter(entry=>entry.id!==remove.dataset.deleteSavedRoster);if(writeRosterPresets(presets)){refreshRosterPresetOptions();$("roster-preset-status").textContent="저장된 로스터를 삭제했습니다.";}}});
$("open-roster-builder").addEventListener("click",()=>{requestAnimationFrame(()=>$('builder-faction').focus({preventScroll:true}));});
$("open-roster-import").addEventListener("click",()=>{$("roster-import-panel").open=true;$('roster-builder').open=false;$("roster-import-panel").scrollIntoView({behavior:"smooth",block:"start"});requestAnimationFrame(()=>$('roster').focus({preventScroll:true}));});
$("open-saved-rosters").addEventListener("click",()=>{$("roster-saved-list").scrollIntoView({behavior:"smooth",block:"start"});$("roster-saved-list").querySelector("[data-load-saved-roster], [data-roster-start]")?.focus({preventScroll:true});});
$("roster-saved-list").addEventListener("click",event=>{const start=event.target.closest("[data-roster-start]");if(start)$(start.dataset.rosterStart==="builder"?"open-roster-builder":"open-roster-import").click();});
$("roster-preset-select").addEventListener("change",()=>{$("delete-roster-preset").disabled=!$("roster-preset-select").value;});
function loadRosterEntry(item,label){
  const status=$("roster-preset-status");
  if(!item){status.textContent="불러올 편성표가 없습니다.";return;}
  const text=savedRosterTextWithFaction(item),parsed=parseRoster(text);
  if(!parsed.units.length){status.textContent=`‘${item.name}’에서 유닛을 찾지 못했습니다. 저장된 편성표 내용을 확인해 주세요.`;return;}
  $("roster").value=text;
  resizeRoster();
  render();
  const files=catalogueFilesForFaction(parsed.meta.faction||"",parsed.units);
  if(!files.length){
    document.querySelector('[data-view="roster"]').click();
    $("roster-import-panel").open=true;
    status.textContent=`‘${item.name}’의 진영을 데이터에 연결하지 못했습니다. 편성표의 FACTION KEYWORD를 확인해 주세요.`;
    return;
  }
  $("roster-import-panel").open=false;
  document.querySelector('[data-view="datasheets"]').click();
  status.textContent=`‘${item.name}’ ${label}을 입력했습니다. ${files.length}개 카탈로그 연결 상태를 확인해 주세요.`;
}
$("save-roster-preset").addEventListener("click",()=>{
  const name=$("roster-preset-name").value.trim(),text=$("roster").value.trim(),status=$("roster-preset-status");
  if(!text){status.textContent="먼저 편성표를 붙여넣거나 불러오세요.";return;}
  if(!name){$("roster-preset-name").focus();status.textContent="프리셋 이름을 입력하세요.";return;}
  const presets=readRosterPresets(),same=presets.saved.findIndex(item=>item.name.toLocaleLowerCase()===name.toLocaleLowerCase());
  const previous=same>=0?presets.saved[same]:null,faction=savedRosterFaction({name,text})||previous?.faction||"";
  const builderSnapshot=readRosterBuilderDraft(text)||(previous?.text===text?previous.builderSnapshot:null);
  const item={id:previous?.id||(globalThis.crypto?.randomUUID?.()||String(Date.now())),name,text,faction,updatedAt:Date.now(),...(builderSnapshot?{builderSnapshot}:{})};
  if(same>=0)presets.saved.splice(same,1);
  presets.saved.unshift(item);
  presets.saved=presets.saved.slice(0,30);
  if(!writeRosterPresets(presets))return;
  refreshRosterPresetOptions();
  $("roster-preset-select").value=item.id;
  $("delete-roster-preset").disabled=false;
  status.textContent=`‘${name}’ 프리셋 슬롯에 저장했습니다.`;
});
$("load-roster-preset").addEventListener("click",()=>{const id=$("roster-preset-select").value,item=readRosterPresets().saved.find(entry=>entry.id===id);loadRosterEntry(item,"프리셋");});
$("load-roster-recent").addEventListener("click",()=>{const id=$("roster-recent-select").value,item=readRosterPresets().recent.find(entry=>entry.id===id);loadRosterEntry(item,"최근 편성표");});
$("load-preferred-roster").addEventListener("click",()=>{const presets=readRosterPresets(),selected=presets.saved.find(entry=>entry.id===$("roster-preset-select").value),recent=presets.recent.find(entry=>entry.id===$("roster-recent-select").value),item=selected||presets.saved[0]||recent||presets.recent[0];loadRosterEntry(item,(selected||presets.saved.length)?"기본 프리셋":"최근 편성표");});
$("delete-roster-preset").addEventListener("click",()=>{const id=$("roster-preset-select").value,status=$("roster-preset-status"),presets=readRosterPresets(),item=presets.saved.find(entry=>entry.id===id);if(!item)return;presets.saved=presets.saved.filter(entry=>entry.id!==id);if(!writeRosterPresets(presets))return;refreshRosterPresetOptions();status.textContent=`‘${item.name}’ 프리셋 슬롯을 삭제했습니다.`;});
refreshRosterPresetOptions();
// Let the paste complete and the loading dialog paint before parsing a large roster.
let rosterPasteToken=null,rosterPasteVersion=0,rosterPastePending=false;
$("roster").addEventListener("paste",()=>{
  if(rosterPasteToken)finishAppLoading(rosterPasteToken);
  const version=++rosterPasteVersion;
  rosterPastePending=true;
  setTimeout(()=>{
    if(version!==rosterPasteVersion)return;
    rosterPasteToken=beginAppLoading("편성표를 읽고 유닛과 장비를 연결하는 중입니다.");
    requestAnimationFrame(()=>setTimeout(()=>{
      if(version!==rosterPasteVersion)return;
      try{rememberRecentRoster();render();}
      finally{finishAppLoading(rosterPasteToken);rosterPasteToken=null;rosterPastePending=false;}
    },0));
  },0);
});
$("roster").addEventListener("change",()=>{if(!rosterPastePending)render();});
$("clear-roster").addEventListener("click",()=>{$("roster").value="";resizeRoster();render();$("roster").focus();});
$("load-example").addEventListener("click",()=>{$("roster").value=example;resizeRoster();render()});
$("parse").addEventListener("click",()=>{rememberRecentRoster();render();});
$("open-roster-builder").addEventListener("click",()=>{$("roster-import-panel").open=false;});
$("roster-saved-list").addEventListener("click",()=>{$("roster-import-panel").open=false;});
for(const id of ["load-roster-preset","load-roster-recent","load-preferred-roster"])$(id).addEventListener("click",()=>{$("roster-import-panel").open=false;});
$("parse").addEventListener("click",()=>{if(parseRoster($("roster").value).units.length){$("roster-import-panel").open=false;document.querySelector('[data-view="datasheets"]').click();}});
$("load-example").addEventListener("click",()=>{$("roster-import-panel").open=false;});
$("clear-roster").addEventListener("click",()=>{$("roster-import-panel").open=true;$("roster-builder").open=false;});
$("results").addEventListener("click",e=>{const save=e.target.closest("[data-save-translation]");if(save){e.preventDefault();saveManualRuleTranslation(Number(save.dataset.saveTranslation));return;}const settings=e.target.closest("[data-review-settings]");if(settings){e.preventDefault();openTranslationReviewSettings();return;}const all=e.target.closest("[data-translate-all]");if(all){e.preventDefault();runTranslationReview(activeTranslationCandidates.map((_,i)=>i));return;}const one=e.target.closest("[data-translate-candidate]");if(one){e.preventDefault();runTranslationReview([Number(one.dataset.translateCandidate)]);return;}const wound=e.target.closest("[data-wound-action]");if(wound){e.preventDefault();e.stopPropagation();const key=wound.dataset.woundKey,max=Number(wound.dataset.woundMax)||0;if(!max)return;let value=currentWounds(key,max);value=Math.max(0,Math.min(max,value+(wound.dataset.woundAction==="plus"?1:-1)));woundState.set(key,value);const output=document.querySelector(`[data-wound-value="${CSS.escape(key)}"]`);if(output)output.textContent=`${value}/${max}`;return;}const button=e.target.closest(".keyword-chip");if(button)showKeywordToast(button.dataset.keyword);});
$("results").addEventListener("change",e=>{const select=e.target.closest("[data-unit-match]");if(!select)return;setUnitMatch(select.dataset.unitMatch,select.value);render();});
$("results").addEventListener("click",e=>{
  const reset=e.target.closest("[data-unit-match-reset]");
  if(reset){setUnitMatch(reset.dataset.unitMatchReset,"");render();return;}
  const edit=e.target.closest("[data-unit-match-edit]");
  if(!edit)return;
  const editor=edit.parentElement.querySelector(".unit-match-editor");
  if(editor.hidden){editor.innerHTML=renderUnitMatchControl(edit.dataset.unitMatchEdit);editor.hidden=false;editor.querySelector("select")?.focus();}
  else editor.hidden=true;
});
$("unit-quick-nav").addEventListener("click",e=>{const collapse=e.target.closest("#unit-quick-nav-collapse");if(!collapse)return;quickNavCollapsed=!quickNavCollapsed;$("unit-quick-nav-body").hidden=quickNavCollapsed;$("unit-quick-nav").classList.toggle("is-collapsed",quickNavCollapsed);collapse.setAttribute("aria-expanded",String(!quickNavCollapsed));collapse.setAttribute("aria-label",quickNavCollapsed?"전투 메뉴 펼치기":"전투 메뉴 접기");collapse.querySelector("span").textContent=quickNavCollapsed?"☰":"×";try{localStorage.setItem("40k-quick-nav-collapsed",quickNavCollapsed?"1":"0");}catch{}});
$("unit-quick-nav").addEventListener("click",e=>{const toggle=e.target.closest("#unit-quick-nav-toggle");if(toggle){const list=$("unit-quick-nav-list"),open=list.hidden;if(open){$("quick-assistant").open=false;$("quick-stratagem-nav").open=false;}list.hidden=!open;toggle.setAttribute("aria-expanded",String(open));return;}const closeList=()=>{$("unit-quick-nav-list").hidden=true;$("unit-quick-nav-toggle").setAttribute("aria-expanded","false");};if(e.target.closest("[data-assistant-jump]")){document.querySelector('[data-view="assistant"]').click();closeList();requestAnimationFrame(()=>$("assistant-page").scrollIntoView({behavior:"smooth",block:"start"}));return;}const item=e.target.closest("[data-unit-jump]");if(!item)return;if(document.body.classList.contains("assistant-mode")||document.body.classList.contains("game-mode"))document.querySelector('[data-view="datasheets"]').click();const card=document.querySelector(`[data-unit-card="${CSS.escape(item.dataset.unitJump)}"]`);if(!card)return;const head=card.querySelector(".card-head"),body=head?.nextElementSibling;if(body?.hidden){body.hidden=false;head.setAttribute("aria-expanded","true");}if(body&&!body.hasChildNodes()){const parsed=parseRoster($("roster").value);fillUnitCardDetail(body,Number(item.dataset.unitJump),parsed,rosterAttachmentParents(parsed.units));}document.querySelector(`[data-unit-card="${CSS.escape(item.dataset.unitJump)}"]`)?.scrollIntoView({behavior:"smooth",block:"start"});closeList();});
$("unit-quick-nav").addEventListener("click",e=>{const button=e.target.closest("[data-quick-phase]");if(!button)return;quickAssistantPhase=button.dataset.quickPhase;$("quick-assistant-content").innerHTML=renderQuickAssistant(parseRoster($("roster").value));});
$("stratagem-page").addEventListener("click",e=>{const keyword=e.target.closest(".keyword-chip");if(keyword){showKeywordToast(keyword.dataset.keyword);return;}const parentSummary=e.target.closest(".stratagem-reference-group>summary");if(parentSummary){const group=parentSummary.parentElement;requestAnimationFrame(()=>{const open=group.open;[...group.children].filter(child=>child.matches(".stratagem-reference-card,.stratagem-phase")).forEach(child=>child.open=open);});return;}const category=e.target.closest("[data-stratagem-category]");if(category){quickStratagemCategory=category.dataset.stratagemCategory;$("stratagem-page").innerHTML=renderStratagemPage();renderQuickStratagemNav();return;}if(e.target.closest("[data-detachment-use-roster]")){quickStratagemDetachment=factionDetachmentCatalog.find(item=>detachmentNameMatches(item.detachment,detachmentLabel()))?.detachment||detachmentLabel();detachmentPickerExpanded=false;$("stratagem-page").innerHTML=renderStratagemPage();renderQuickStratagemNav();return;}if(e.target.closest("[data-detachment-picker-toggle]")){detachmentPickerExpanded=!detachmentPickerExpanded;$("stratagem-page").innerHTML=renderStratagemPage();return;}const detachment=e.target.closest("[data-detachment-option]");if(detachment){quickStratagemDetachment=detachment.dataset.detachmentOption;setRosterDetachment(quickStratagemDetachment,detachment.dataset.detachmentPoints);detachmentPickerExpanded=false;render();renderQuickStratagemNav();return;}if(e.target.closest("[data-quick-stratagem-retry]")){loadCoreStratagems();return;}const item=e.target.closest("[data-quick-stratagem-id]");if(item)showStratagemToast(item.dataset.quickStratagemId);});
$("stratagem-page").addEventListener("change",e=>{const select=e.target.closest("[data-stratagem-detachment]");if(!select)return;quickStratagemDetachment=select.value;$("stratagem-page").innerHTML=renderStratagemPage();renderQuickStratagemNav();});
$("assistant-page").addEventListener("click",e=>{const button=e.target.closest(".keyword-chip");if(button)showKeywordToast(button.dataset.keyword);});
$("assistant-page").addEventListener("click",e=>{const detail=e.target.closest("[data-assistant-detail-title]");if(detail)showAssistantRuleDetail(detail.dataset.assistantDetailTitle,detail.dataset.assistantDetailText);});
$("unit-quick-nav").addEventListener("click",e=>{const detail=e.target.closest("[data-assistant-detail-title]");if(detail)showAssistantRuleDetail(detail.dataset.assistantDetailTitle,detail.dataset.assistantDetailText);});
$("unit-quick-nav").addEventListener("click",e=>{if(e.target.closest("[data-quick-stratagem-retry]"))loadCoreStratagems();});
$("unit-quick-nav").addEventListener("click",e=>{const tab=e.target.closest("[data-stratagem-category]");if(!tab)return;quickStratagemCategory=tab.dataset.stratagemCategory;renderQuickStratagemNav();if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();});
$("unit-quick-nav").addEventListener("change",e=>{const select=e.target.closest("[data-stratagem-detachment]");if(!select)return;quickStratagemDetachment=select.value;renderQuickStratagemNav();if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();});
$("unit-quick-nav").addEventListener("click",e=>{const item=e.target.closest("[data-quick-stratagem-id]");if(item)showStratagemToast(item.dataset.quickStratagemId);});
$("quick-assistant").addEventListener("toggle",()=>{if($("quick-assistant").open){$("quick-stratagem-nav").open=false;$("unit-quick-nav-list").hidden=true;$("unit-quick-nav-toggle").setAttribute("aria-expanded","false");$("quick-assistant-content").innerHTML=renderQuickAssistant(parseRoster($("roster").value));}});
$("quick-stratagem-nav").addEventListener("toggle",()=>{if($("quick-stratagem-nav").open){$("quick-assistant").open=false;$("unit-quick-nav-list").hidden=true;$("unit-quick-nav-toggle").setAttribute("aria-expanded","false");renderQuickStratagemNav();if(!coreStratagems.length&&stratagemLoadStatus!=="불러오는 중")loadCoreStratagems();}});
const savedTranslationFeed=(()=>{try{return localStorage.getItem("40k-translation-feed")||"";}catch{return "";}})();
const savedTranslationWriteToken=(()=>{try{return localStorage.getItem("40k-translation-write-token")||"";}catch{return "";}})();
if(!v2TranslationFeed)v2TranslationFeed=savedTranslationFeed||DEFAULT_TRANSLATION_FEED;
$("translation-feed-url").value=v2TranslationFeed;
$("translation-write-token").value=savedTranslationWriteToken;
$("load-translations").addEventListener("click",()=>{v2TranslationFeed=$("translation-feed-url").value.trim();try{if(v2TranslationFeed)localStorage.setItem("40k-translation-feed",v2TranslationFeed);}catch{}loadV2TranslationFeed();});
$("translation-write-token").addEventListener("change",()=>{try{const token=$("translation-write-token").value.trim();if(token)localStorage.setItem("40k-translation-write-token",token);else localStorage.removeItem("40k-translation-write-token");}catch{}});
restoredAppState=readAppState();
if(restoredAppState.rosterText&&parseRoster(restoredAppState.rosterText).units.length===0){const latest=readRosterPresets().recent.find(item=>typeof item.text==="string"&&parseRoster(item.text).units.length);if(latest){restoredAppState.rosterText=latest.text;restoredAppState.view="datasheets";}}
$("roster").value=restoredAppState.rosterText;resizeRoster();appStateRestorePending=true;render();updateRosterSaveVisibility();restoreAppStateView();currentConnectionProgress=0;updateDataConnectionProgress(0,"저장된 로스터와 화면을 복원했습니다. 데이터 연결을 확인합니다.","waiting");
$("roster").addEventListener("input",updateRosterSaveVisibility);
document.addEventListener("input",event=>{if(event.target.closest("#roster,#builder-unit-search,[data-stratagem-search]"))scheduleAppStateSave();},{capture:true});
document.addEventListener("change",event=>{if(event.target.closest("#roster,#builder-unit-search,#builder-unit-category,[data-stratagem-detachment],[data-stratagem-filter]"))scheduleAppStateSave();},{capture:true});
document.addEventListener("click",event=>{if(event.target.closest(".view-tabs,[data-phase],.card-head,[data-stratagem-category],[data-detachment-option],[data-detachment-picker-toggle],#quick-assistant,#quick-stratagem-nav"))scheduleAppStateSave();});
document.addEventListener("toggle",event=>{if(event.target.matches("details"))scheduleAppStateSave();},true);
$("results").addEventListener("toggle",event=>{if(event.target.matches(".translation-review")&&event.target.open&&!event.target.dataset.reviewReady&&!event.target.querySelector(".translation-review-list"))render();},true);
for(const eventName of ["pointerdown","keydown","wheel","touchstart"])document.addEventListener(eventName,()=>{appStateRestorePending=false;},{once:true,capture:true,passive:eventName==="touchstart"||eventName==="wheel"});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")persistAppStateNow();});window.addEventListener("pagehide",persistAppStateNow);window.addEventListener("pageshow",event=>{if(event.persisted){restoredAppState=readAppState();if(!$('roster').value&&restoredAppState.rosterText){$('roster').value=restoredAppState.rosterText;resizeRoster();render();restoreAppStateView();}}});
window.addEventListener("scroll",()=>{clearTimeout(appScrollSaveTimer);appScrollSaveTimer=setTimeout(persistAppStateNow,650);},{passive:true});
if(v2TranslationFeed)loadV2TranslationFeed();else{$("translation-feed-status").textContent=`GitHub 기본 번역 ${bundledTranslationCount}개 적용됨 · Google Sheets 주소를 연결하면 최신 승인 번역을 확인합니다.`;$('translation-feed-status').className="translation-feed-status ready";}
$("game-page").addEventListener("input",e=>{const field=e.target.closest("[data-game-field]"),score=e.target.closest("[data-round-score]");if(!field&&!score||field?.tagName==="SELECT")return;const state=readGameTracker();if(field)state[field.dataset.gameField]=field.value;else{const round=Number(score.dataset.roundScore),player=score.dataset.player;if(round>=0&&round<5&&(player==="us"||player==="them"))state.rounds[round][player]=Math.max(0,Math.min(99,Number(score.value)||0));}writeGameTracker(state);if(field?.dataset.gameField==="mission"){if(!isChallengerDeckSelected()&&quickStratagemCategory==="mission")quickStratagemCategory="common";renderQuickStratagemNav();if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();}for(const side of ["us","them"]){const total=state.rounds.reduce((sum,r)=>sum+r[side],0),output=$("game-page").querySelector(`[data-score-total="${side}"]`);if(output)output.textContent=String(total);}});
$("game-page").addEventListener("change",e=>{const field=e.target.closest('select[data-game-field="missionDeck"]');if(!field)return;const state=readGameTracker();state.missionDeck=field.value;writeGameTracker(state);if(!isChallengerDeckSelected()&&quickStratagemCategory==="mission")quickStratagemCategory="common";renderQuickStratagemNav();if(!$("stratagem-page").hidden)$("stratagem-page").innerHTML=renderStratagemPage();});
$("game-page").addEventListener("click",e=>{if(!e.target.closest("[data-reset-game]"))return;try{localStorage.removeItem(GAME_TRACKER_KEY);}catch{}$("game-page").innerHTML=renderGameTracker(parseRoster($("roster").value).meta);});
const baseBuilderDetachmentLoader=loadBuilderDetachments;
loadBuilderDetachments=async function(faction){
  const token=beginAppLoading("디테치먼트와 인헨스먼트 자료를 불러오는 중입니다.");
  try{
    const detachments=await baseBuilderDetachmentLoader(faction),slugs=gameDataCardSlugs({faction}),sources=await Promise.all(slugs.map(async slug=>{for(const url of [gameDataCardsBase+slug+".json","https://cdn.jsdelivr.net/gh/game-datacards/datasources@main/11th/gdc/"+slug+".json"])try{return await fetchStratagemJson(url);}catch{}return null;}));
    factionEnhancements=sources.filter(Boolean).flatMap(source=>source.enhancements||[]);
    return detachments;
  }finally{finishAppLoading(token);}
};
const savedListRenderer=renderSavedRosterList;
renderSavedRosterList=function(){savedListRenderer();$("roster-saved-list").querySelectorAll(".roster-saved-card").forEach(card=>{const open=card.querySelector("[data-load-saved-roster]");if(!open)return;const edit=document.createElement("button");edit.type="button";edit.className="quiet";edit.textContent="편집";edit.dataset.editSavedRoster=open.dataset.loadSavedRoster;card.querySelector(".roster-saved-actions")?.prepend(edit);});};
renderSavedRosterList();
$("roster-saved-list").addEventListener("click",event=>{const button=event.target.closest("[data-edit-saved-roster]");if(!button)return;const item=readRosterPresets().saved.find(saved=>saved.id===button.dataset.editSavedRoster);if(!item)return;$("roster").value=item.text;$("roster-preset-name").value=item.name;resizeRoster();$("roster-import-panel").open=true;$("roster-preset-status").textContent="저장 로스터 원문을 편집할 수 있습니다. 수정 후 ‘현재 편성 저장’을 누르면 같은 이름의 로스터가 갱신됩니다.";$("roster").focus();});
// Recalculate model-size tiers from the supplemental 11th-edition unit data.
$("builder-unit-list").addEventListener("input",event=>{const input=event.target.closest("[data-builder-models]");if(!input)return;const index=Number(input.dataset.builderModels),item=rosterBuilderUnits[index];if(!item)return;item.models=Math.max(Number(item.unit.modelCount?.min)||1,Math.min(Number(item.unit.modelCount?.max)||99,Number(input.value)||Number(item.unit.modelCount?.min)||1));item.points=builderPointsFor(item.unit,item.models);const points=$("builder-unit-list").querySelector('[data-builder-points="'+index+'"]');if(points)points.value=String(item.points);updateRosterBuilderSummary();});
const basicBuilderRender=renderRosterBuilderList;
renderRosterBuilderList=function(){basicBuilderRender();$("builder-unit-list").querySelectorAll(".roster-builder-item").forEach((card,index)=>{const item=rosterBuilderUnits[index];if(!item)return;const extra=document.createElement("div");extra.className="builder-extra-fields";const choices=builderWeaponOptions(item.unit);if(choices.length){const label=document.createElement("label");label.textContent="무장 선택 · 다중 선택";const select=document.createElement("select");select.multiple=true;select.size=Math.min(4,choices.length);select.dataset.builderWeaponPick=String(index);choices.forEach(name=>{const option=document.createElement("option");option.value=name;option.textContent=tr(name)+" · "+name;option.selected=(item.weapons||[]).includes(name);select.append(option);});label.append(select);extra.append(label);}if(item.unit.attachmentRole){const label=document.createElement("label");label.textContent=item.unit.attachmentRole==="support"?"서포트 합류":"리더 합류";const select=document.createElement("select");select.dataset.builderAttachPick=String(index);const empty=document.createElement("option");empty.value="";empty.textContent=item.unit.attachmentRole==="support"?"합류 대상 선택 필요":"미합류";select.append(empty);rosterBuilderUnits.forEach((target,targetIndex)=>{if(targetIndex===index||target.unit.attachmentRole)return;const option=document.createElement("option");option.value=String(targetIndex);option.textContent=tr(target.unit.name);option.selected=item.attachedTo===targetIndex;select.append(option);});label.append(select);extra.append(label);}const enhancements=factionEnhancements.filter(enh=>detachmentNameMatches(localizedRuleValue(enh.detachment,"en")||enh.detachment,rosterBuilderDetachments[rosterBuilderSelectedDetachment]?.detachment||""));if(enhancements.length){const label=document.createElement("label");label.textContent="인헨스먼트";const select=document.createElement("select");select.dataset.builderEnhancementPick=String(index);const empty=document.createElement("option");empty.value="";empty.textContent="선택 안 함";select.append(empty);enhancements.forEach((enh,enhIndex)=>{const option=document.createElement("option");option.value=String(enhIndex);option.textContent=localizedRuleValue(enh.name,"en")+" · "+(enh.cost||"포인트 확인 필요");option.selected=item.enhancement===enh;select.append(option);});label.append(select);extra.append(label);}if(extra.childElementCount)card.append(extra);});};
const baseBuilderSummary=updateRosterBuilderSummary;
updateRosterBuilderSummary=function(){baseBuilderSummary();const invalidSupport=rosterBuilderUnits.some((item,index)=>item.unit.attachmentRole==="support"&&!Number.isInteger(item.attachedTo));$("builder-apply").disabled=$("builder-apply").disabled||invalidSupport;};
$("builder-unit-list").addEventListener("change",event=>{const weapons=event.target.closest("[data-builder-weapon-pick]"),attach=event.target.closest("[data-builder-attach-pick]"),enhancement=event.target.closest("[data-builder-enhancement-pick]");if(weapons)rosterBuilderUnits[Number(weapons.dataset.builderWeaponPick)].weapons=Array.from(weapons.selectedOptions).map(option=>option.value);if(attach){const item=rosterBuilderUnits[Number(attach.dataset.builderAttachPick)];item.attachedTo=attach.value===""?null:Number(attach.value);}if(enhancement){const item=rosterBuilderUnits[Number(enhancement.dataset.builderEnhancementPick)],options=factionEnhancements.filter(enh=>detachmentNameMatches(localizedRuleValue(enh.detachment,"en")||enh.detachment,rosterBuilderDetachments[rosterBuilderSelectedDetachment]?.detachment||""));item.enhancement=enhancement.value===""?null:options[Number(enhancement.value)]||null;}updateRosterBuilderSummary();});
$("builder-apply").addEventListener("click",()=>{
  if($("builder-apply").disabled||!rosterBuilderUnits.length)return;
  const total=rosterBuilderTotal(),limit=Number($("builder-limit").value)||1000;
  const detachment=rosterBuilderDetachments[rosterBuilderSelectedDetachment]?.detachment||$("builder-detachment-manual").value.trim();
  const dp=builderDetachmentCost(rosterBuilderDetachments[rosterBuilderSelectedDetachment]);
  const lines=["FACTION KEYWORD: "+rosterBuilderFaction];
  if(detachment)lines.push("DETACHMENT: "+detachment+(dp?" ("+dp+" detachment points)":""));
  lines.push("TOTAL ARMY POINTS: "+total,"NUMBER OF UNITS: "+rosterBuilderUnits.length,"");
  rosterBuilderUnits.forEach(item=>{
    lines.push(item.models+"x "+item.unit.name+" ("+(item.points+builderEnhancementCost(item.enhancement))+" points)");
    if(item.weapons?.length)lines.push("• "+item.weapons.join(", "));
    if(item.enhancement)lines.push("• Enhancements: "+localizedRuleValue(item.enhancement.name,"en"));
    if(Number.isInteger(item.attachedTo)){
      const target=rosterBuilderUnits[item.attachedTo];
      if(target)lines.push("• Attached to: "+target.unit.name,"• Attached as: "+(item.unit.attachmentRole==="support"?"Support":"Leader"));
    }
  });
  $("roster").value=lines.join("\n");
  resizeRoster();
  rememberRecentRoster();
  render();
  $("roster-builder").open=false;
  $("roster-import-panel").open=false;
  document.querySelector('[data-view="datasheets"]').click();
  $("roster-preset-status").textContent=total>limit?"편성 초안을 적용했습니다. 목표 "+limit+"점을 "+(total-limit)+"점 초과했습니다.":"편성 초안을 적용했습니다. 장비와 합류 정보를 확인해 주세요.";
  $("summary").scrollIntoView({behavior:"smooth",block:"start"});
});
