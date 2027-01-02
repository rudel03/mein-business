// Wie flüssig läuft die Szene beim Scrollen? Handygröße, Prozessor künstlich gebremst.
const {chromium}=require('playwright');const path=require('path'),F='file://'+path.resolve(__dirname,'../dist-vorschau.html');
(async()=>{const b=await chromium.launch();
const A=[['Handy, normal',390,844,3,1,1],['Handy, 4x gebremst',390,844,3,4,1],['Handy, 4x gebremst, OHNE Zeichnung (Vergleich)',390,844,3,4,0],['Computer, normal',1440,900,1,1,1]];
for(const[n,w,h,d,rate,mal]of process.argv[2]?[A[+process.argv[2]]]:A){
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d}),p=await c.newPage();await p.goto(F);await p.waitForTimeout(600);
 const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate});
 const r=await p.evaluate(mal=>new Promise(r=>{const P=Board.paint,t=[];Board.paint=function(){const a=performance.now();if(mal)P.apply(this,arguments);t.push(performance.now()-a)};
  const end=document.querySelector('.scene').offsetHeight,f=[];let y=0,l=performance.now();(function go(n){f.push(n-l);l=n;y+=14;scrollTo({top:y,behavior:'instant'});if(y<end)requestAnimationFrame(go);else r({t,f:f.slice(2)})})(l)}),mal);
 const q=(a,x)=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length*x)].toFixed(1)};
 console.log(n+': Zeichnen je Bild Mitte',q(r.t,.5),'ms, 95 %',q(r.t,.95),'ms | Abstand zwischen Bildern Mitte',q(r.f,.5),'ms, 95 %',q(r.f,.95),'ms,',r.f.length,'Bilder');await c.close()}
await b.close()})();
