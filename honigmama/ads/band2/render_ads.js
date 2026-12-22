// Rendert html/*.html zu fertig/*.jpg (Liste in html/jobs.json)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=__dirname;const jobs=JSON.parse(fs.readFileSync(path.join(dir,'html/jobs.json')));
fs.mkdirSync(path.join(dir,'fertig'),{recursive:true});const b=await chromium.launch();
for(const [n,w,h] of jobs){const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto('file://'+path.join(dir,'html',n+'.html'),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 const of=await p.evaluate(()=>{const t=document.querySelector('.txt'),pl=document.querySelector('.pill');if(!t||!pl)return 0;
   const g=document.querySelector('.grid');const tb=(g||t).getBoundingClientRect().bottom;return Math.round(tb-pl.getBoundingClientRect().top)});
 if(of>-20)console.log('WARN Überlappung',n,of);
 await p.screenshot({path:path.join(dir,'fertig',n+'.jpg'),type:'jpeg',quality:90});await p.close();}
await b.close();console.log('fertig',jobs.length);})();
