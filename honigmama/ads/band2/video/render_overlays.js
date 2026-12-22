const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();for(const n of ['o1','o2','o3','end']){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'html',n+'.html'),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:path.join(__dirname,n+'.png'),omitBackground:n!=='end'});await p.close();}await b.close();console.log('ok');})();
