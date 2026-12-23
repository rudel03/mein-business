// Bausteine für den 2D-Trickfilm-Look (Referenz warum-ist-das-so/01): satte Verläufe, Leuchten, Figuren mit Gesicht, Etiketten.
// Eigene Figuren und Formen; keine Figuren/Logos aus der Vorlage übernehmen.
export const W=1080,H=1920,TAU=Math.PI*2; let g,P;
export const c01=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,k)=>a+(b-a)*k;
export const seg=(t,a,b)=>c01((t-a)/(b-a)), eio=k=>{k=c01(k);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}, eo=k=>1-Math.pow(1-c01(k),3), ei=k=>{k=c01(k);return k*k*k};
export const back=k=>{k=c01(k);const s=2;return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)}, el=k=>{k=c01(k);return k===0?0:k===1?1:Math.pow(2,-10*k)*Math.sin((k*8-.75)*TAU/3)+1};
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let grain,vig;
const norm=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
export function setup(ctx,p){g=ctx;P=p;
 grain=document.createElement('canvas');grain.width=grain.height=256;const q=grain.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<65536;i++){const v=rnd(i)*255;d.data.set([v,v,v,10],i*4)}q.putImageData(d,0,0);
 vig=document.createElement('canvas');vig.width=W;vig.height=H;const v=vig.getContext('2d'),r=v.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1250);r.addColorStop(0,'rgba(10,0,30,0)');r.addColorStop(1,'rgba(10,0,30,.42)');v.fillStyle=r;v.fillRect(0,0,W,H)}
// Zeitpunkt einer Wortfolge im Sprechtext (n = wievieltes Vorkommen)
export function at(ph,n=0){const a=ph.split(' ').map(norm),w=P.words.map(x=>norm(x[2]));for(let i=0;i<=w.length-a.length;i++)if(a.every((x,j)=>w[i+j]===x)&&n--===0)return P.words[i][0];throw Error('Wort nicht gefunden: '+ph)}
export function post(g,t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(vig,0,0);caption(t);g.setTransform(1,0,0,1,0,0);
 g.globalCompositeOperation='overlay';const f=Math.floor(t*12);const ox=-Math.floor(rnd(f)*256),oy=-Math.floor(rnd(f+9)*256);for(let x=ox;x<W;x+=256)for(let y=oy;y<H;y+=256)g.drawImage(grain,x,y);g.globalCompositeOperation='source-over'}
export function tf(x,y,s=1,r=0,f){g.save();g.translate(x,y);g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else g.scale(s,s);f();g.restore()}
export function lin(x0,y0,x1,y1,...c){const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
export function rad(x,y,r0,r1,...c){const q=g.createRadialGradient(x,y,r0,x,y,r1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
export const bg=(...c)=>{g.fillStyle=lin(0,0,0,H,...c);g.fillRect(-300,-300,W+600,H+600)};
export function glow(x,y,r,rgb,a=1){g.save();g.globalCompositeOperation='lighter';g.fillStyle=rad(x,y,0,r,`rgba(${rgb},${.75*a})`,`rgba(${rgb},${.28*a})`,`rgba(${rgb},${.07*a})`,`rgba(${rgb},0)`);g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
export function el2(x,y,rx,ry,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);g.fill()}
export function rr(x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}}
export function poly(p,c){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=c;g.fill()}
export function path(s,c,st,w){const p=new Path2D(s);if(c){g.fillStyle=c;g.fill(p)}if(st){g.strokeStyle=st;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)}return p}
export function limb(x0,y0,cx,cy,x1,y1,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()}
export function star4(x,y,r,a=1,c='#fff'){g.save();g.globalAlpha*=a;g.translate(x,y);g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const k=i%2?r*.16:r,q=i*TAU/8;g.lineTo(Math.cos(q)*k,Math.sin(q)*k)}g.fill();g.restore()}
export function stars(n,t,{y0=0,y1=H,seed=0,drift=0}={}){for(let i=0;i<n;i++){const s=i+seed*100,z=rnd(s+3),x=rnd(s)*W;let y=y0+rnd(s+.5)*(y1-y0)+drift*(.3+z);const h=y1-y0;y=y0+(((y-y0)%h)+h)%h;const a=.35+.65*Math.abs(Math.sin(t*(1+z*2)+s));z>.8?star4(x,y,8+z*12,a):el2(x,y,1.5+z*2.5,1.5+z*2.5,`rgba(220,225,255,${a*.8})`)}}
export function burst(x,y,r,k,n,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const q=i*Math.PI/n,R=i%2?r*k:r*(.85+.3*rnd(i));g.lineTo(Math.cos(q)*R,Math.sin(q)*R)}g.closePath();g.fill();g.restore()}
export function rays(x,y,r,n,c,rot){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;for(let i=0;i<n;i++){g.rotate(TAU/n);g.beginPath();g.moveTo(0,0);g.lineTo(r,-r*.09);g.lineTo(r,r*.09);g.fill()}g.restore()}
export function text(s,x,y,z,c='#fff',{w=900,al='center',st,sw=0,ls=0}={}){g.font=`${w} ${z}px Mont`;g.textAlign=al;g.textBaseline='middle';g.letterSpacing=ls+'px';if(st){g.lineJoin='round';g.strokeStyle=st;g.lineWidth=sw;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y);g.letterSpacing='0px'}
// Etikett: Kasten wischt auf, Text sitzt drin
export function label(s,x,y,t,t0,{z=70,c='#12b5a6',t1=1e9}={}){if(t<t0||t>t1)return;const k=eo((t-t0)/.28);g.font=`900 ${z}px Mont`;const w=g.measureText(s).width+z*1.1,h=z*1.6;g.save();g.translate(x,y);g.rotate(-.02);g.beginPath();g.rect(-w/2,-h,w*k,h*2);g.clip();rr(-w/2+8,-h/2+10,w,h,14,'rgba(10,0,40,.4)');rr(-w/2,-h/2,w,h,14,c);text(s,0,4,z);g.restore()}
// Gesicht: o Augenöffnung 0..1, look, Brauen (b<0 = böse, >0 = besorgt), m Mund
export function face(x,y,s,t,{o=1,lx=0,ly=0,b=0,by=0,m='smile',gap=62,r=44,ink='#241046',blink=true,lid,cheek,brow=1,skinless}={}){g.save();g.translate(x,y);g.scale(s,s);
 if(blink&&o>.3){const q=(t+rnd(Math.round(x+gap))*2)%2.7;if(q<.13)o*=Math.abs(q-.065)/.065}
 for(const d of[-1,1]){g.save();g.translate(d*gap,0);
  if(o<.12){g.strokeStyle=ink;g.lineWidth=11;g.lineCap='round';g.beginPath();g.arc(0,-6,r*.72,.18*Math.PI,.82*Math.PI);g.stroke()}
  else{g.beginPath();g.ellipse(0,0,r,r*1.14,0,0,TAU);g.save();g.clip();g.fillStyle='#fffaf0';g.fillRect(-r,-r*1.3,2*r,2.6*r);el2(lx*r*.42,ly*r*.45,r*.5,r*.58,ink);el2(lx*r*.42+r*.17,ly*r*.45-r*.22,r*.16,r*.16,'#fff');
   if(o<1){g.fillStyle=lid||'rgba(60,20,90,.9)';g.fillRect(-r-2,-r*1.3,2*r+4,(1-o)*r*2.4+r*.1)}g.restore()}
  if(brow){g.save();g.translate(0,-r*1.55-by*20);g.rotate(d*b*.45);rr(-r*.78,-9,r*1.56,18,9,ink);g.restore()}
  if(cheek)el2(d*r*.75,r*1.55,r*.5,r*.3,cheek);g.restore()}
 g.translate(0,r*2.05);g.strokeStyle=ink;g.lineWidth=11;g.lineCap='round';
 if(m==='smile'){g.beginPath();g.arc(0,-24,34,.18*Math.PI,.82*Math.PI);g.stroke()}
 if(m==='flat'){g.beginPath();g.moveTo(-24,0);g.lineTo(24,0);g.stroke()}
 if(m==='sad'){g.beginPath();g.arc(0,28,32,1.2*Math.PI,1.8*Math.PI);g.stroke()}
 if(m==='o')el2(0,4,15,19,ink);
 if(m==='sleep')el2(0,2,11,8,ink);
 if(m==='scream'){const w=1+.06*Math.sin(t*40);g.save();g.beginPath();g.ellipse(0,24,42*w,54*w,0,0,TAU);g.fillStyle='#4a0e35';g.fill();g.clip();el2(0,66,36,28,'#ff5a78');rr(-30,-36,60,17,6,'#fffaf0');g.restore()}
 if(m==='grin'||m==='laugh'){g.save();g.beginPath();g.moveTo(-54,-14);g.quadraticCurveTo(0,4,54,-14);g.quadraticCurveTo(46,m==='laugh'?62:40,0,m==='laugh'?62:40);g.quadraticCurveTo(-46,m==='laugh'?62:40,-54,-14);g.closePath();g.fillStyle='#4a0e35';g.fill();g.clip();if(m==='grin'){g.fillStyle='#fffaf0';g.fillRect(-60,-20,120,30)}else el2(0,56,34,26,'#ff5a78');g.restore()}
 if(m==='teeth'){rr(-40,-14,80,34,14,ink);rr(-33,-8,66,22,8,'#fffaf0');g.fillStyle=ink;for(const q of[-12,10])g.fillRect(q,-8,4,22)}
 g.restore()}
export function hand(x,y,r,c,ang=0){g.save();g.translate(x,y);g.rotate(ang);el2(0,0,r,r*.95,c);for(const i of[-1,0,1])el2(r*.78,i*r*.55,r*.46,r*.3,c,i*.25);el2(-r*.1,-r*.85,r*.3,r*.45,c,.5);g.restore()}
// Untertitel: 2–3 Wörter, aktuelles Wort farbig
let chunks;
function caption(t){if(!chunks){chunks=[];let c=[];const w=P.words;w.forEach((x,i)=>{c.push(x);const n=w[i+1],l=c.map(q=>q[2]).join(' ').length;if(!n||/[.?!,]$/.test(x[2])||c.length>=3||l+n[2].length>16){chunks.push(c);c=[]}})}
 const i=chunks.findIndex((c,i)=>t>=c[0][0]&&t<(chunks[i+1]?.[0][0]??1e9));if(i<0)return;const c=chunks[i];if(t>c.at(-1)[1]+.7)return;
 const s=c.map(x=>x[2].replace(/[.,]$/,'')),z=78,k=back((t-c[0][0])/.16);g.font=`900 ${z}px Mont`;const sp=20,ws=s.map(x=>g.measureText(x).width),tot=ws.reduce((a,b)=>a+b)+sp*(s.length-1),f=Math.min(1,900/tot);
 g.save();g.translate(W/2,1490);g.scale(f*(.8+.2*k),f*(.8+.2*k));let x=-tot/2;s.forEach((q,j)=>{const on=t>=c[j][0]&&(j===c.length-1||t<c[j+1][0]);text(q,x,0,z,on?'#ffd84a':'#fff',{al:'left',st:'#1d0b45',sw:20});x+=ws[j]+sp});g.restore()}
// Kreis-Blende: zeichnet f() nur innerhalb eines wachsenden Kreises
export function iris(x,y,k,ring,f){if(k<=0)return;const R=eio(k)*2300;g.save();el2(x,y,R*1.12+30*k,R*1.12+30*k,ring);g.beginPath();g.arc(x,y,R,0,TAU);g.clip();f();g.restore()}
export const shake=(t,t0,a=26,d=.45)=>{const k=t<t0?0:Math.pow(1-c01((t-t0)/d),2)*a;return[Math.sin(t*95)*k,Math.cos(t*83)*k]};
