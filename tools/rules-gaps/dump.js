const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const html=fs.readFileSync(process.argv[2],'utf8');
await p.route('**/*',r=>r.request().url().startsWith('http://sp.local/')?r.fulfill({contentType:'text/html',body:html}):r.abort());
await p.goto('http://sp.local/');await p.waitForFunction(()=>typeof CP_BUILDS!=='undefined');
const d=await p.evaluate(()=>{
 const fr=s=>({GS:!!GS[s],CP_REACT:!!CP_REACT[s],FO:!!FO_STRATS[s],REACT_MV:typeof REACT_MV!=='undefined'&&!!REACT_MV[s],NT_REACT:typeof NT_REACT!=='undefined'&&!!NT_REACT[s],DET_UNIT:typeof DET_UNIT!=='undefined'&&!!DET_UNIT[s]});
 return CP_BUILDS.map(bd=>{const P=CP_PATROLS.find(x=>x.id===bd.id);const ab={};
  for(const u of bd.units) for(const l of [u.abilities||[],(u.leader&&u.leader.abilities)||[]]) for(const a of l){ab[a.name]=ab[a.name]||{name:a.name,text:a.text,fx:a.fx||[],units:[]};ab[a.name].units.push(u.name);}
  return {id:bd.id,name:bd.name,faction:bd.faction,primary:bd.primary,rule:P.det.rule,ruleText:P.det.ruleText,rules:P.rules,
   strats:P.det.strats.map(s=>{const sl=slugOf(s.name);return {name:s.name,slug:sl,when:s.when,text:s.text,sim:DET_SIM.includes(sl),fw:fr(sl),ai:!!(GS[sl]&&GS[sl].cpAi)}}),
   enh:(P.enh||[]).map(e=>({name:e.name,who:e.who,text:e.text})),
   abil:Object.values(ab)};});});
fs.writeFileSync(process.argv[3],JSON.stringify(d,null,1));await b.close();})();
