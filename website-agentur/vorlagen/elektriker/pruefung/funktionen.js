const {chromium,devices}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const V=path.resolve(__dirname,'..'),R=V+'/dist';
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.jpg':'image/jpeg'};
const srv=http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(R,u);if(u.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end('x')}s.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});s.end(d)})});
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FEHLER',n,x)};
(async()=>{await new Promise(r=>srv.listen(8124,r));const B='http://localhost:8124';const b=await chromium.launch();const np=b.newPage.bind(b);b.newPage=async o=>{const x=await np(o);x.setDefaultTimeout(5000);return x};
const p=await b.newPage({viewport:{width:1440,height:900}});const er=[];p.on('pageerror',e=>er.push(String(e)));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
await p.goto(B+'/');
// Schalter per Tastatur
await p.focus('.plate');await p.keyboard.press('Space');await p.waitForTimeout(300);
ok('Schalter aus',await p.getAttribute('.plate','aria-checked')==='false'&&await p.isVisible('.say-off')&&!await p.isVisible('.say-on'));
ok('Dunkles Bild geladen',await p.evaluate(()=>{const i=document.querySelector('.pic-off');return !!i.src&&i.complete&&i.naturalWidth>0}));
await p.keyboard.press('Space');await p.waitForTimeout(200);ok('Schalter wieder an',await p.isVisible('.say-on'));
// Menü
await p.click('.nav>button');ok('Menü auf',await p.isVisible('#mega'));await p.keyboard.press('Escape');ok('Menü zu mit Escape',!await p.isVisible('#mega'));
ok('Fokus zurück am Knopf',await p.evaluate(()=>document.activeElement===document.querySelector('.nav>button')));
// Preisfinder, alle Kombinationen gegen betrieb.json
const D=JSON.parse(fs.readFileSync(V+'/betrieb.json'));const g=n=>'£'+n.toLocaleString('en-GB');let miss=[];
for(const k of Object.keys(D.jobs))for(let i=0;i<D.sizes.length;i++){await p.evaluate(([k,i])=>{const f=document.querySelector('.finder form');const a=f.querySelector(`[name=job][value="${k}"]`),z=f.querySelector(`[name=size][value="${i}"]`);a.click();z.click()},[k,i]);
 const a=(await p.textContent('.finder .amount')).trim(),j=D.jobs[k];const want=j.flat?g(j.flat):Array.isArray(j.prices[i])?g(j.prices[i][0]):g(j.prices[i]);if(!a.includes(want))miss.push([k,i,a,want]);
 const h=await p.getAttribute('.t-go','href');if(!h.includes('job='+k))miss.push([k,i,h])}
ok('Preisfinder 35 Kombinationen',!miss.length,JSON.stringify(miss.slice(0,4)));
// Postleitzahlen
for(const[x,re]of[['LS6 3HN',/LS6/],['ls81aa',/LS8/],['LS29 9AA',/LS29/],['BD1 1AA',/./],['quatsch',/./],['',/./]]){await p.fill('.pc input',x);await p.click('.pc button');await p.waitForTimeout(60);const t=(await p.textContent('.pc-out')).replace(/\s+/g,' ').trim();ok('PLZ '+(x||'(leer)'),re.test(t),t.slice(0,130))}
await p.click('.tile[data-d="LS18"]');ok('Kachel LS18',/Horsforth/.test(await p.textContent('.pc-out')));
// Formular
await p.goto(B+'/contact/?job=eicr&size=1');ok('Auftrag übernommen',await p.inputValue('#job')==='eicr',await p.inputValue('#details'));
await p.click('.form button[type=submit]');await p.waitForTimeout(100);const errs=await p.$$eval('.field [aria-invalid=true]',x=>x.map(e=>e.name));ok('Fehler am Feld',errs.length===3,errs.join());
ok('Fokus am ersten Fehler',await p.evaluate(()=>document.activeElement.name)==='postcode');
await p.screenshot({path:require('os').tmpdir()+'/form_err.png'});
await p.fill('#postcode','LS6 3HN');await p.fill('#name','Test');await p.fill('#contact','07700 900123');let sent=0;p.on('request',r=>{if(r.method()==='POST')sent++});
await p.click('.form button[type=submit]');await p.waitForTimeout(200);ok('Danke-Meldung, nichts gesendet',await p.isVisible('.done')&&!sent,(await p.textContent('.done')).replace(/\s+/g,' ').slice(0,150));
ok('keine Skriptfehler',!er.length,er.join('|'));await p.close();
// Breiten: kein Querscrollen, Tap-Ziele
const pages=[];(function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(f.isDirectory())w(d+'/'+f.name);else if(f.name==='index.html')pages.push(d.slice(R.length)+'/')}})(R);
await Promise.all([320,390,768,1024,1280].map(async w=>{const c=await b.newPage({viewport:{width:w,height:800}});const o=[];for(const u of pages){await c.goto(B+u);const x=await c.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(x>0)o.push(u+':'+x)}ok('Breite '+w,!o.length,o.slice(0,6).join(' '));await c.close()}));
// Handy
const m=await b.newContext({...devices['iPhone 13'],defaultBrowserType:undefined});const q=await m.newPage();q.setDefaultTimeout(5000);await q.goto(B+'/');
ok('Leiste oben versteckt',await q.evaluate(()=>getComputedStyle(document.querySelector('.dock')).visibility)==='hidden');await q.evaluate(()=>scrollTo(0,1800));await q.waitForTimeout(300);ok('Leiste nach Scrollen da',await q.evaluate(()=>getComputedStyle(document.querySelector('.dock')).visibility)==='visible');
await q.evaluate(()=>scrollTo(0,0));await q.click('.burger');ok('Handymenü auf',await q.isVisible('.nav'));await q.screenshot({path:require('os').tmpdir()+'/m_menu.png'});await q.click('.nav>button');await q.waitForTimeout(200);await q.screenshot({path:require('os').tmpdir()+'/m_menu2.png'});
const small=await q.evaluate(()=>{document.querySelector('.burger').click();return [...document.querySelectorAll('button,.btn,input:not([type=radio]),select')].filter(e=>e.offsetParent&&(e.getBoundingClientRect().height<36)).map(e=>e.className+e.getBoundingClientRect().height)});ok('Tap-Ziele',!small.length,small.slice(0,5).join());
// Vorschau-Datei
const v=await b.newPage({viewport:{width:1280,height:800}});const ve=[];v.on('pageerror',e=>ve.push(String(e)));let ext=0;v.on('request',r=>{if(/^http/.test(r.url()))ext++});await v.goto('file://'+V+'/dist-vorschau.html');
ok('Vorschau Start',/Electricians in/.test(await v.textContent('h1')));await v.click('.nav a[href="/prices/"]');ok('Vorschau Seitenwechsel',/prices/i.test(await v.textContent('h1')));await v.click('.t-go');ok('Vorschau Formular vorbelegt',await v.inputValue('#job')==='fuse-box');await v.click('.logo');await v.click('.plate');await v.waitForTimeout(300);ok('Vorschau Schalter',await v.isVisible('.say-off')&&await v.evaluate(()=>{const i=document.querySelector('.pic-off');return i.naturalWidth>0}));ok('Vorschau ohne Netz/Fehler',!ve.length&&!ext,ve.join()+ext);
console.log(bad?bad+' Fehler':'ALLES OK');await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
