/* Erzeugt img/d-<name>-rushed.webp und img/d-<name>-ours.webp (plus Standbilder der großen Szene).
   Aufruf: node zeichnungen/zeichnen.js [name ...]   Braucht Playwright. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const R=path.resolve(__dirname,'..'),only=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'z-'));
fs.writeFileSync(tmp+'/z.html',`<style>@font-face{font-family:"National Park";src:url(data:font/woff2;base64,${fs.readFileSync(R+'/fonts/national-park.woff2','base64')});font-weight:200 800}</style><canvas id=c width=1200 height=900></canvas><script>${fs.readFileSync(R+'/src/board.js')}</script><script>${fs.readFileSync(__dirname+'/zeichnungen.js')}</script>`);
await p.goto('file://'+tmp+'/z.html');await p.evaluate(f=>{window.FIRMA=f},(({name,phone})=>({name,phone}))(JSON.parse(fs.readFileSync(R+'/betrieb.json','utf8'))));await p.evaluate(()=>Promise.all(['300','500','600','700'].map(w=>document.fonts.load(w+' 20px "National Park"'))));
const save=(n,u)=>fs.writeFileSync(tmp+'/'+n+'.png',Buffer.from(u.split(',')[1],'base64'));
for(const n of await p.evaluate(()=>Drawings.names)){if(only.length&&!only.includes(n))continue;for(const bad of n==='colours'?[false]:[true,false])save(n==='colours'?'d-colours':`d-${n}-${bad?'rushed':'ours'}`,await p.evaluate(([n,bad])=>{const c=document.getElementById('c');Drawings.draw(c,n,bad);return c.toDataURL()},[n,bad]))}
if(!only.length||only.includes('szene'))for(const [n,T,w,h,l] of [['board-after',5,1200,1240,1],['share-board',5,1200,630,1]])save(n,await p.evaluate(([T,w,h,l])=>{const c=document.createElement('canvas');c.width=w;c.height=h;Board.paint(c.getContext('2d'),w,h,T,{light:l,time:1,sway:0,brand:FIRMA.name,phone:FIRMA.phone});return c.toDataURL()},[T,w,h,l]));
await b.close();
execFileSync('python3',['-c',`import sys,glob,os
from PIL import Image
for f in glob.glob(sys.argv[1]+'/*.png'):Image.open(f).convert('RGB').save(os.path.join(sys.argv[2],os.path.basename(f)[:-4]+'.webp'),quality=90,method=6)`,tmp,R+'/img']);fs.rmSync(tmp,{recursive:true})})();
