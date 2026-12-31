// Confronta i compagni della storia principale: Aren, uno di loro e due a caso, stessi scontri comuni e coi capi, a Difficile, livelli pari. Non cambia nulla nel gioco.
// Uso: python3 -m http.server 8123 & node tools/compagni.cjs [giri, 10] [livelli, 10,19]
// Colonne: chi, vittorie %, PV finali %, turni, quante volte finisce a terra %, partite. Con 25 giri, un punto e mezzo di oscillazione
const { chromium } = require('playwright'); const P=+(process.env.PORTA||8123), N=+process.argv[2]||10, LV=(process.argv[3]||'10,19').split(',').map(Number);
(async()=>{const b=await chromium.launch(), out={}; let info;
const run=async w=>{const p=await b.newPage(); await p.goto(`http://localhost:${P}/#prova`); await p.waitForFunction('window.ok',null,{timeout:60000}); return p.evaluate(async([N,LV])=>{
 const {S}=window.G, st=await import('/src/state.js'),{Core}=await import('/src/battle-core.js'),{FIGHTS,ENEMIES,CHARS}=await import('/src/data/chars.js'),{INSEGNA}=await import('/src/data/maestri.js'),{REGOLE}=await import('/src/data/regole.js');
 const src=await(await fetch('/src/data/chars4.js')).text()+await(await fetch('/src/data/chars5.js')).text()+await(await fetch('/src/data/chars3.js')).text()+await(await fetch('/src/data/chars2.js')).text();
 const X=Object.keys(INSEGNA).filter(k=>k!=='aren'), R={};
 const lvl=id=>FIGHTS[id].foes.reduce((a,q)=>a+(ENEMIES[q[0]]?.lv||0),0)/FIGHTS[id].foes.length;
 const F=Object.keys(FIGHTS).filter(id=>new RegExp('\\b'+id+': \\{').test(src)&&!FIGHTS[id].meta&&!FIGHTS[id].tut&&FIGHTS[id].foes&&FIGHTS[id].foes.length&&FIGHTS[id].foes.every(q=>ENEMIES[q[0]]));
 const err={};
 for(const L of LV){ const T=F.filter(id=>Math.abs(lvl(id)-L)<=4);
  for(let i=0;i<N;i++) for(const id of T) for(const x of X){ const o=X.filter(k=>k!==x).sort(()=>Math.random()-.5).slice(0,2);
   st.newGame(); S.diff=2; for(const k of ['aren',x,...o]) st.addMember(k,L); S.party=['aren',x,...o]; for(const k of S.party){S.roster[k].lv=L;S.roster[k].wl=Math.min(5,Math.round(L/5));} S.items={}; st.healAll();
   let c;try{c=new Core(id);}catch(e){err[id]=e.message;continue;} let n=0,d=0; const u0=c.units.find(u=>u.id===x);
   while(!c.status()&&n++<400){c.intenti();const q=c.next();if(q.cast){c.resolveCast(q.cast);continue;}c.startTurn(q.u);c.exec(q.u,c.ai(q.u));}
   const A=c.units.filter(u=>!u.side), z=(R[x+'|'+L]||=[0,0,0,0,0]); z[0]++; z[1]+=c.status()==='win'; z[2]+=A.reduce((a,u)=>a+u.pv/u.maxPv,0)/A.length; z[3]+=n; z[4]+=u0.pv<=0; }}
 return {R,err,F:LV.map(L=>F.filter(id=>Math.abs(lvl(id)-L)<=4).join(' '))};},[N,LV]);};
const Z=await Promise.all([0,1,2].map(run)); const R={}; for(const z of Z) for(const k in z.R) z.R[k].forEach((v,i)=>{(R[k]||=[0,0,0,0,0])[i]+=v;}); console.log(JSON.stringify(Z[0].F),JSON.stringify(Z[0].err));
for(const L of LV) console.log('LV',L+'\n'+Object.entries(R).filter(([k])=>k.endsWith('|'+L)).map(([k,z])=>[k.split('|')[0],(z[1]/z[0]*100),(z[2]/z[0]*100),z[3]/z[0],z[4]/z[0]*100,z[0]]).sort((a,b)=>b[1]-a[1]).map(z=>z.map((v,i)=>i&&i<5?v.toFixed(1):v).join('\t')).join('\n'));
await b.close();})();
