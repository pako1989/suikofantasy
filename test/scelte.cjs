// Controlla che scorrendo in fretta un dialogo non si risponda per sbaglio alla scelta che segue. Uso: server sulla porta 8123, poi node test/scelte.cjs
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:412,height:860},hasTouch:true,isMobile:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8123/#prova');await p.waitForFunction('window.ok',null,{timeout:30000});
await p.waitForTimeout(900);const via=()=>p.evaluate(()=>{window.r=null;G.g.mode='world';G.g.world.lock=1;G.ui.say('aren','Aren','n','Una battuta di prova.').then(()=>G.ui.choose('Che fai?',['Prima','Seconda','Terza'])).then(i=>window.r=i);});
await via();for(let i=0;i<14;i++){await p.touchscreen.tap(206,430);await p.waitForTimeout(130)}
console.log('dopo 14 tocchi rapidi:',await p.evaluate(()=>[window.r,!!document.querySelector('#scelte.attesa')]));
await p.waitForTimeout(700);await p.locator('#scelte button',{hasText:'Seconda'}).tap();await p.waitForTimeout(100);console.log('scelta voluta:',await p.evaluate(()=>window.r));
await via();for(let i=0;i<14;i++){await p.keyboard.press('Enter');await p.waitForTimeout(130)}console.log('Invio ripetuto:',await p.evaluate(()=>[window.r,!!document.querySelector('#scelte')]));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
