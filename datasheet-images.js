// Photos are keyed by the BSData selection/profile IDs, never by translated display names.
// Remote photos link to their publisher; local Kill Team cutouts are kept in images/datasheets/.
const DatasheetImages=(()=>{
  const publisher="https://www.warhammer-community.com/";
  const units=new Map([
    ["1117-cda-7f74-196b",{src:"images/datasheets/scout-squad.png",source:"official Kill Team team PDF"}],
    ["8da0-4570-c3c-819f",{src:"images/datasheets/intercessor-squad.png",source:"official Kill Team team PDF"}],
    ["a10b-fbfe-b1fa-6f0c",{src:"images/datasheets/assault-intercessor-squad.png",source:"official Kill Team team PDF"}],
    ["c6e9-c0c8-5f13-5771",{src:"https://assets.warhammer-community.com/articles/cba1ac7f-5da3-48ab-b7f6-647acd55c762/vhgz0xhamyjqkuh6.jpg",source:publisher+"en-gb/articles/Zp4FHXj6/the-space-marines-of-leviathan-can-the-1st-company-hold-back-the-horde/"}],
    ["2468-24f5-ad9b-8388",{src:"https://assets.warhammer-community.com/articles/cba1ac7f-5da3-48ab-b7f6-647acd55c762/dscym9cnmsuv7yev.jpg",source:publisher+"en-gb/articles/Zp4FHXj6/the-space-marines-of-leviathan-can-the-1st-company-hold-back-the-horde/"}],
    ["7044-bf1-f949-c32d",{src:"https://assets.warhammer-community.com/img/gallery/all/kfcwyavdgzcdnen9.jpg?format=webp&width=2560",source:publisher+"en-gb/articles/eibgcshy/unboxing-the-new-bladeguard-veterans/"}],
    ["7324-e591-939b-b675",{src:"https://assets.warhammer-community.com/articles/60628fab-8cc0-4d8a-af66-a995f19bc198/ci1p3nfpg6ymcphd.jpg",source:publisher+"en-gb/articles/2u4kOYKl/more-toughness-more-wounds-bigger-guns-heavy-intercessors-have-it-all/"}],
    ["3bc7-8328-a080-3958",{src:"https://assets.warhammer-community.com/img/carouselc1-tbkdwx5uca.png?format=webp&width=2560",source:publisher+"en-gb/articles/kunoahk1/warhammer-40000-armageddon-unboxing-the-space-marines/"}],
    ["c570-c6ba-c9dc-5a44",{src:"https://assets.warhammer-community.com/articles/ddc0590e-ef16-4141-9fbc-57f7f1c793a2/skmuhktjnbbltuwm.jpg",source:publisher+"en-gb/articles/YhdvXK1t/the-codex-show/"}],
    ["e671-cd3a-2b03-3954",{src:"https://assets.warhammer-community.com/img/gallery/all/xjazcuajxjpawlp9.jpg?format=webp&width=2560",source:publisher+"en-gb/articles/pZJ4w5hQ/taking-command-of-your-chapter/"}],
    ["5380-5757-2c46-31cc",{src:"https://legacydistribution.it/cdn/shop/files/99120101243_MarneusCalgar01.webp?v=1709213539",source:"https://legacydistribution.it/products/marneus-calgar-maestro-capitolare-degli-ultramarines"}],
    ["a136-76f7-34d1-8035",{src:"https://assets.warhammer-community.com/img/40k_umkits-sep14-calgarwhite-dpynpeqhin.jpg?format=webp&width=2560",source:publisher+"en-gb/articles/ujwr1rgf/marneus-calgar-and-new-ultramarines-prepare-to-defend-ultramar/"}],
    ["78eb-9334-f5c0-6095",{src:"https://assets.warhammer-community.com/img/image4-01-05-xwcmodeq0r.jpg?format=webp&width=2560",source:publisher+"en-gb/articles/kunoahk1/warhammer-40000-armageddon-unboxing-the-space-marines/"}],
    ["129d-2da5-66f3-f4ec",{src:"https://carddynasty.ca/cdn/shop/files/292_37d6aa25-664f-42e2-9994-56d84a3a31de.png?v=1781021407&width=1445",source:"https://carddynasty.ca/products/warhammer-40k-space-marines-primaris-aggressor-squad"}],
    ["3e14-2a-d358-6ada",{src:"https://hammerhouse.com.sg/cdn/shop/products/space-marines-primaris-inceptors-space-marines-games-workshop-221007_580x.jpg?v=1772520540",source:"https://hammerhouse.com.sg/products/space-marines-primaris-inceptors"}],
    ["1d94-b3c8-9205-827e",{src:"https://www.manalounge.ca/cdn/shop/products/99120101191_RedemptorDreadnought01_1_1024x.jpg?v=1750913986",source:"https://www.manalounge.ca/products/primaris-redemptor-dreadnought"}],
    ["596f-dbdc-41e7-088a",{src:"https://assets.warhammer-community.com/image1-1762354820-karamprl1k.jpg",source:publisher+"en-gb/articles/fm2tm39s/world-championships-preview-captain-titus-battles-nekrosor-ammentar-for-the-five-hundred-worlds-of-ultramar/"}],
    ["ce15-e87e-7cff-b129",{src:"https://assets.warhammer-community.com/articles/3ce482d6-f671-4deb-83d4-1a772cc2da43/nqnn1es8jrhto8zs.jpg",source:publisher+"en-gb/articles/WoOFPxPo/lvo-2023-strike-force-agastus-makes-planetfall-with-new-desolation-marines-and-dreadnought/"}],
    ["b793-b77e-9e49-d397",{src:"https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_miniswide-73gzdi5ryx.jpg",source:publisher+"en-gb/articles/9viqqmca/500-worlds-titus-who-are-the-wardens-of-ultramar/"}],
    ["5dc7-aa6c-7053-cede",{src:"https://assets.warhammer-community.com/articles/242a03cf-4804-4940-88b8-2f58c378e38c/atkwmivvnbnhamsv.jpg",source:publisher+"en-gb/articles/Am3ZIwdF/warhammer-40000-leviathan-whats-in-the-box/"}],
    ["1c00-9398-b9e7-446a",{src:"https://assets.warhammer-community.com/articles/e390c066-b05e-450f-a6a7-4bfa7ea6d149/ble8xov0xgndka04.jpg",source:publisher+"en-gb/articles/eg6b2azc/the-brutalis-dreadnought-is-even-more-terrifying-than-you-thought/"}],
    ["b007-fc7b-8e4a-b017",{src:"https://assets.warhammer-community.com/articles/ff11ee42-040d-4605-9fc9-d16e1b2a3d3b/rrb6zunnammpqpxm.jpg",source:publisher+"en-gb/articles/GgoSnJ6m/dedicate-yourself-to-the-emperor-with-this-months-free-coin-and-miniature/"}]
  ]);
  const models=new Map([
    ["b793-b77e-9e49-d397:5173-1bed-74c4-ffb2","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_1-metaurus_alt-fnrklerrb8.jpg"],
    ["b793-b77e-9e49-d397:573d-8756-1e35-cf4a","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_2-gadriel_alt-2xp891pmio.jpg"],
    ["b793-b77e-9e49-d397:1f8a-7e49-a77e-e62a","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_3-kornelius_alt-iawxlglssn.jpg"],
    ["b793-b77e-9e49-d397:1158-893e-94e3-8af1","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_4-vestha_alt-avrr5zrf0i.jpg"],
    ["b793-b77e-9e49-d397:a30b-90b6-2243-ce94","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_5-silvaalt-rvks1jjbed.jpg"],
    ["b793-b77e-9e49-d397:e646-c5f2-321e-00f4","https://assets.warhammer-community.com/40k_wardensofultramarlore-jan05_6-minervasalt-ucx5d3yjt3.jpg"]
  ]);
  for(const [id,photo] of Object.entries(globalThis.DatasheetImageFiles?.units||{}))units.set(id,photo);
  for(const [id,src] of Object.entries(globalThis.DatasheetImageFiles?.models||{}))models.set(id,src);
  // 40kdc fallback profiles use deterministic IDs generated from unit ID and model name.
  const fallbackModelIds=new Map([
    ["40kdc:wardens-of-ultramar:Veteran Sergeant Metaurus","5173-1bed-74c4-ffb2"],
    ["40kdc:wardens-of-ultramar:Ancient Gadriel","573d-8756-1e35-cf4a"],
    ["40kdc:wardens-of-ultramar:Dainal Kornelius","1f8a-7e49-a77e-e62a"],
    ["40kdc:wardens-of-ultramar:Lucia Vestha","1158-893e-94e3-8af1"],
    ["40kdc:wardens-of-ultramar:Gaius Silva","a30b-90b6-2243-ce94"],
    ["40kdc:wardens-of-ultramar:Aemelia Minervas","e646-c5f2-321e-00f4"]
  ]);
  const bsdataId=unit=>{
    const id=String(unit?.id||"");
    if(units.has(id))return id;
    return (unit?.externalRefs||[]).find(ref=>ref.namespace==="bsdata")?.id||"";
  };
  const unitPhoto=unit=>units.get(bsdataId(unit))||null;
  const modelPhoto=(unit,profile)=>{
    const id=bsdataId(unit),profileId=fallbackModelIds.get(profile?.id)||profile?.id;
    const src=models.get(`${id}:${profileId}`);
    return src?{src,source:unitPhoto(unit)?.source||""}:null;
  };
  return {unitPhoto,modelPhoto};
})();
if(typeof module!=="undefined")module.exports=DatasheetImages;
