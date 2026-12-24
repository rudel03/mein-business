// Kern der 2D-Zeichenmaschine: Kontext, Mathe, Federn, Schlüsselbilder, Ebenen-Speicher, Formen, Untertitel, Bildabschluss.
// Regel: Jedes Bild hängt nur von t ab (kein Zustand), damit mehrere Seiten parallel rendern können.
export const W=1080,H=1920,TAU=Math.PI*2,INK='#1f0f42';export let g,P;
export const setCtx=c=>{const o=g;g=c;return o};
export const {sin,cos,abs,min,max,floor,PI,exp,hypot,atan2,sqrt}=Math;
export const c01=x=>max(0,min(1,x)),lerp=(a,b,k)=>a+(b-a)*k,seg=(t,a,b)=>c01((t-a)/(b-a)),mod=(a,n)=>((a%n)+n)%n;
export const eio=k=>{k=c01(k);return k<.5?4*k*k*k:1-(-2*k+2)**3/2},eo=k=>1-(1-c01(k))**3,ei=k=>c01(k)**3,ss=k=>{k=c01(k);return k*k*k*(k*(6*k-15)+10)};
// gedämpfte Feder 0→1 (f = Schwingungen/s, d = Dämpfung): weiches Überschwingen statt harter Stopps
export const spr=(t,t0,f=2.2,d=7)=>{const x=t-t0;if(x<=0)return 0;const w=TAU*f;return 1-exp(-d*x)*(cos(w*x)+d/w*sin(w*x))};
export const wob=(t,t0,f=3,d=4)=>{const x=t-t0;return x<=0?0:exp(-d*x)*sin(TAU*f*x)};
export const rnd=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-floor(x)};
export const noise=(t,s=0)=>(sin(t*1.3+s*7.1)+sin(t*2.17+s*3.3)*.6+sin(t*3.71+s*1.7)*.3)/1.9;
// Schlüsselbilder [[zeit,wert,dauer?],…]: Wert (Zahl oder Objekt) wird ab zeit in dauer Sekunden weich erreicht
export function kf(t,ks,dur=.3){let v=ks[0][1];for(let i=1;i<ks.length;i++){const[a,b,d=dur]=ks[i];if(t<=a)break;const k=ss((t-a)/d);v=mix(v,b,k)}return v}
export const mix=(a,b,k)=>typeof b==='number'?lerp(a,b,k):Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(q=>[q,lerp(a[q]??b[q],b[q]??a[q],k)]));
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export const mc=(a,b,k)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],c01(k))).toString(16).padStart(2,'0')).join('')};
export const al=(c,a)=>{const[r,q,b]=hx(c);return`rgba(${r},${q},${b},${a})`};
// Ebene einmal zeichnen und speichern (beliebig viele Details, trotzdem schnell); blur = Tiefenunschärfe
const LAY=new Map();
export function lay(key,w,h,f,{blur=0}={}){let c=LAY.get(key);if(!c){c=document.createElement('canvas');c.width=w;c.height=h;let q=c.getContext('2d');const o=setCtx(q);f();setCtx(o);if(blur){const d=document.createElement('canvas');d.width=w;d.height=h;const e=d.getContext('2d');e.filter=`blur(${blur}px)`;e.drawImage(c,0,0);c=d}LAY.set(key,c)}return c}
export const img=(c,x,y,s=1,r=0,a=1)=>{if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);if(r)g.rotate(r);if(s!==1)g.scale(s,s);g.drawImage(c,-c.width/2,-c.height/2);g.restore()};
// ---- Formen ----
export function tf(x,y,s=1,r=0,f){g.save();g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else if(s!==1)g.scale(s,s);f();g.restore()}
export const cam=(x,y,z,r,f)=>{g.save();g.translate(540,900);g.rotate(r);g.scale(z,z);g.translate(-x,-y);f();g.restore()};
export function lin(x0,y0,x1,y1,...c){const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
export function rad(x,y,r0,r1,...c){const q=g.createRadialGradient(x,y,r0,x,y,r1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
export const bg=(...c)=>{g.fillStyle=lin(0,0,0,H,...c);g.fillRect(-600,-600,W+1200,H+1200)};
export function glow(x,y,r,c,a=1,m='lighter'){if(a<=0)return;g.save();g.globalCompositeOperation=m;g.fillStyle=rad(x,y,0,r,al(c,.7*a),al(c,.3*a),al(c,.09*a),al(c,0));g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
export function el2(x,y,rx,ry,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,max(0,rx),max(0,ry),r,0,TAU);g.fill()}
export function ring(x,y,r,w,c,a0=0,a1=TAU){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.arc(x,y,max(0,r),a0,a1);g.stroke()}
export function rr(x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}}
export function poly(p,c){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(c){g.fillStyle=c;g.fill()}}
export function path(s,c,st,w){const p=s instanceof Path2D?s:new Path2D(s);if(c){g.fillStyle=c;g.fill(p)}if(st){g.strokeStyle=st;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)}return p}
export const elp=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p},rrp=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
export function clip(p,f){g.save();g.clip(p);f();g.restore()}
// Lichtkante bzw. Schattenseite: Sichel innerhalb der Form
export function edge(p,dx,dy,c){const q=new Path2D();q.rect(-3000,-3000,6000,6000);q.addPath(p,{e:dx,f:dy});clip(p,()=>{g.fillStyle=c;g.fill(q,'evenodd')})}
// geschlossene weiche Kurve durch Punkte
export function blob(pts){const p=new Path2D(),n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(!i){const z=pts[n-1];p.moveTo((z[0]+a[0])/2,(z[1]+a[1])/2)}p.quadraticCurveTo(a[0],a[1],m[0],m[1])}p.closePath();return p}
export function wavy(pts,close){const p=new Path2D();p.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];p.quadraticCurveTo(...pts[i],...m)}p.lineTo(...pts.at(-1));if(close)for(const q of close)p.lineTo(...q);if(close)p.closePath();return p}
// Arm/Bein: Gelenkkurve mit Verjüngung, Schattenseite und Lichtkante
export function limb(x0,y0,x1,y1,bend,w0,w1,c,{sh='rgba(30,0,70,.28)',hi='rgba(255,255,255,.28)',stripe}={}){const mx=(x0+x1)/2,my=(y0+y1)/2,L=hypot(x1-x0,y1-y0)||1,cx=mx-(y1-y0)/L*bend,cy=my+(x1-x0)/L*bend,A=[],B=[],n=16,C=[];
 for(let i=0;i<=n;i++){const k=i/n,a=(1-k)**2,b=2*k*(1-k),d=k*k,x=a*x0+b*cx+d*x1,y=a*y0+b*cy+d*y1,tx=2*(1-k)*(cx-x0)+2*k*(x1-cx),ty=2*(1-k)*(cy-y0)+2*k*(y1-cy),l=hypot(tx,ty)||1,w=lerp(w0,w1,k)/2;A.push([x-ty/l*w,y+tx/l*w]);B.unshift([x+ty/l*w,y-tx/l*w]);C.push([x,y,-ty/l,tx/l,w])}
 const p=new Path2D();p.moveTo(...A[0]);A.forEach(q=>p.lineTo(...q));B.forEach(q=>p.lineTo(...q));p.closePath();el2(x0,y0,w0/2,w0/2,c);el2(x1,y1,w1/2,w1/2,c);path(p,c);
 clip(p,()=>{if(stripe){g.strokeStyle=stripe;g.lineWidth=11;for(let i=2;i<n;i+=3){const[x,y,a,b,w]=C[i];g.beginPath();g.moveTo(x+a*w*1.2,y+b*w*1.2);g.lineTo(x-a*w*1.2,y-b*w*1.2);g.stroke()}}
  const s=C[8][3]>0||C[8][2]<0?1:-1;for(const[o,q,z]of[[.72*s,sh,.62],[-.62*s,hi,.2]]){g.strokeStyle=q;g.lineWidth=w0*z*.7;g.lineCap='butt';g.beginPath();C.forEach(([x,y,a,b,w],i)=>i?g.lineTo(x+a*w*o,y+b*w*o):g.moveTo(x+a*w*o,y+b*w*o));g.stroke()}});return[atan2(y1-cy,x1-cx)]}
export function star4(x,y,r,a=1,c='#fff'){g.save();g.globalAlpha*=a;g.translate(x,y);g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const k=i%2?r*.14:r,q=i*TAU/8;g.lineTo(cos(q)*k,sin(q)*k)}g.fill();g.restore()}
export const twinkle=(n,t,x0,y0,w,h,sd=0,c='#fff')=>{for(let i=0;i<n;i++){const s=i+sd*97;star4(x0+rnd(s)*w,y0+rnd(s+.5)*h,7+rnd(s+3)*15,.15+.85*(.5+.5*sin(t*(1+rnd(s+4)*2)+s*3))**2,c)}};
export function spikes(x,y,r,k,n,rot=0,t=0){const p=new Path2D();for(let i=0;i<n*2;i++){const q=i*PI/n+rot,R=i%2?r*k:r*(.84+.3*rnd(i)+.05*sin(t*9+i*2));p.lineTo(x+cos(q)*R,y+sin(q)*R)}p.closePath();return p}
export function rays(x,y,r,n,c,rot){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;for(let i=0;i<n;i++){g.rotate(TAU/n);const q=.05+.05*rnd(i);g.beginPath();g.moveTo(0,0);g.lineTo(r,-r*q);g.lineTo(r,r*q);g.fill()}g.restore()}
export const dust=(n,t,x0,y0,w,h,c='#fff',a=.5,v=18,sd=0,sz=1)=>{for(let i=0;i<n;i++){const s=i+sd*53,x=x0+mod(rnd(s)*w+sin(t*.5+s)*40+t*v*.3,w),y=y0+mod(rnd(s+.3)*h-t*v*(.4+rnd(s+7)),h),r=(1.5+rnd(s+2)*4)*sz;el2(x,y,r,r,al(c,a*(.3+.7*rnd(s+5))*(.6+.4*sin(t*2+s))))}};
export function text(s,x,y,z,c='#fff',{w=900,al='center',st,sw=0,ls=0}={}){g.font=`${w} ${z}px Mont`;g.textAlign=al;g.textBaseline='middle';g.letterSpacing=ls+'px';if(st){g.lineJoin='round';g.strokeStyle=st;g.lineWidth=sw;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y);g.letterSpacing='0px'}
// Etikett: Kasten wischt auf, Buchstaben steigen nacheinander ein
export function label(s,x,y,t,t0,{z=70,c='#12b5a6',t1=1e9}={}){if(t<t0||t>t1+.25)return;const k=eo((t-t0)/.35)*(1-ei((t-t1)/.22)),f=1+.012*sin(t*3);if(k<=0)return;g.font=`900 ${z}px Mont`;const w=g.measureText(s).width+z*1.1,h=z*1.6;g.save();g.translate(x,y);g.rotate(-.02);g.scale(f,f);g.beginPath();g.rect(-w/2-20,-h,(w+40)*k,h*2);g.clip();rr(-w/2+9,-h/2+12,w,h,16,'rgba(10,0,40,.38)');rr(-w/2,-h/2,w,h,16,lin(0,-h/2,0,h/2,mc(c,'#ffffff',.14),c));rr(-w/2+8,-h/2+6,w-16,5,3,'rgba(255,255,255,.35)');
 let xx=-(w-z*1.1)/2;[...s].forEach((q,i)=>{const a=spr(t,t0+.08+i*.022,2.4,11),ww=g.measureText(s.slice(0,i+1)).width-g.measureText(s.slice(0,i)).width;g.globalAlpha=c01(a*2);text(q,xx,4+(1-a)*z*.7,z,'#fff',{al:'left'});xx+=ww});g.restore()}
export const shake=(t,t0,a=26,d=5)=>{const x=t-t0;if(x<0)return[0,0,0];const k=exp(-d*x)*a;return[sin(x*61)*k,cos(x*53+.6)*k,sin(x*47)*k*.0007]};
// ---- Wörter ----
const norm=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
export function at(ph,n=0){const a=ph.split(' ').map(norm),w=P.words.map(x=>norm(x[2]));for(let i=0;i<=w.length-a.length;i++)if(a.every((x,j)=>w[i+j]===x)&&n--===0)return P.words[i][0];throw Error('Wort nicht gefunden: '+ph)}
let chunks;
function caption(t){if(!chunks){chunks=[];let c=[];const w=P.words;w.forEach((x,i)=>{c.push(x);const n=w[i+1],l=c.map(q=>q[2]).join(' ').length;if(!n||/[.?!,:]$/.test(x[2])||c.length>=3||l+n[2].length>16){chunks.push(c);c=[]}})}
 const i=chunks.findIndex((c,i)=>t>=c[0][0]&&t<(chunks[i+1]?.[0][0]??1e9));if(i<0)return;const c=chunks[i],end=c.at(-1)[1]+.6,o=1-c01((t-end)/.15);if(o<=0)return;
 const s=c.map(x=>x[2].replace(/[.,:]$/,'')),z=80;g.font=`900 ${z}px Mont`;const sp=22,ws=s.map(x=>g.measureText(x).width),tot=ws.reduce((a,b)=>a+b)+sp*(s.length-1),f=min(1,900/tot);
 g.save();g.globalAlpha=o;g.translate(W/2,1490);g.scale(f,f);let x=-tot/2;s.forEach((q,j)=>{const a=c[0][0]<.05?1:spr(t,c[0][0]-.03+j*.035,2.2,12),on=c01((t-c[j][0])/.07)*(j===c.length-1?1:1-c01((t-c[j+1][0])/.07));g.save();g.globalAlpha=o*c01(a*1.6);g.translate(x+ws[j]/2,(1-a)*34);const k=1+.07*on;g.scale(k,k);text(q,0,5,z,'rgba(15,5,45,.55)',{st:'rgba(15,5,45,.55)',sw:24});text(q,0,0,z,mc('#ffffff','#ffd43b',on),{st:'#1a0a40',sw:20});g.restore();x+=ws[j]+sp});g.restore()}
// ---- Bildabschluss: Bewegungsunschärfe, Leuchten, Randabdunklung, Untertitel, Korn ----
let cA,cB,sm,sm2,grain,vig,out;const mk=(w,h,o)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',o)]};
export function setup(c,p){P=p;c.width=W;c.height=H;out=c.getContext('2d',{alpha:false,willReadFrequently:true});cA=mk(W,H,{alpha:false,willReadFrequently:true});sm=mk(135,240);sm2=mk(135,240);g=cA[1];
 grain=mk(256,256);const d=grain[1].createImageData(256,256);for(let i=0;i<65536;i++){const v=rnd(i)*255;d.data.set([v,v,v,9],i*4)}grain[1].putImageData(d,0,0);
 vig=mk(W,H);const r=vig[1].createRadialGradient(W/2,H*.46,520,W/2,H*.46,1300);r.addColorStop(0,'rgba(8,0,30,0)');r.addColorStop(1,'rgba(8,0,30,.32)');vig[1].fillStyle=r;vig[1].fillRect(0,0,W,H)}
const zero=c=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none'};
let FT=0,UE=false,UK='';
export function frame(t,draw,n=1,shutter=1/110){zero(out);FT=t;UE=false;UK='';for(let i=0;i<n;i++){const s=n>1?t+((i+.5)/n-.5)*shutter:t;g=cA[1];zero(g);draw(max(0,s));if(!i&&n>1&&UE)n=16;out.globalAlpha=1/(i+1);out.drawImage(cA[0],0,0)}zero(out);
 const a=sm[1],b=sm2[1];zero(a);a.filter='brightness(.82) contrast(1.9)';a.drawImage(out.canvas,0,0,135,240);zero(b);b.filter='blur(5px)';b.drawImage(sm[0],0,0);
 out.globalCompositeOperation='screen';out.globalAlpha=.3;out.imageSmoothingQuality='high';out.drawImage(sm2[0],0,0,W,H);zero(out);out.drawImage(vig[0],0,0);
 g=out;caption(t);zero(out);out.globalCompositeOperation='overlay';const f=floor(t*24),ox=-floor(rnd(f)*256),oy=-floor(rnd(f+9)*256);for(let x=ox;x<W;x+=256)for(let y=oy;y<H;y+=256)out.drawImage(grain[0],x,y);zero(out);g=cA[1]}
// ---- Szenenfolge mit fließenden Übergängen ----
// S: [[start,zeichne(t,u,dauer),{typ:'zoom'|'raus'|'wisch'|'schnitt',d,fx,fy,dx,dy}], …]; Übergang liegt mittig auf dem Start der Szene
const tmp={};
function off(k,f){const c=tmp[k]??=mk(W,H,{alpha:false});const o=setCtx(c[1]);zero(g);f();setCtx(o);return c[0]}
export function folge(S,t,end){let i=S.length-1;while(i&&t<S[i][0])i--;const run=(j,z)=>{const u=z-S[j][0];g.save();S[j][1](z,u,(S[j+1]?.[0]??end)-S[j][0]);g.restore()};
 for(const j of[i,i+1]){const n=S[j];if(!j||!n||!n[2]||n[2].typ==='schnitt')continue;const o=n[2],d=o.d??.5,k=(t-n[0])/d+.5;if(k<=0||k>=1)continue;
  UE=true;const ky=FT+'|'+j;if(UK!==ky){off('a',()=>run(j-1,FT));off('b',()=>run(j,FT));UK=ky}const A=tmp.a[0],B=tmp.b[0],e=ss(k),fx=o.fx??540,fy=o.fy??900,pic=(c,s,x,y,a,px=fx,py=fy)=>{g.save();g.globalAlpha=a;g.translate(px+x,py+y);g.scale(s,s);if(s<1)for(const X of[-1,0,1])for(const Y of[-1,0,1]){if(!X&&!Y)continue;g.save();g.translate(-px+(X?(X<0?0:2*W):0),-py+(Y?(Y<0?0:2*H):0));g.scale(X?-1:1,Y?-1:1);g.drawImage(c,0,0);g.restore()}g.drawImage(c,-px,-py);g.restore()};
  if(o.typ==='wisch'){const dx=o.dx??0,dy=o.dy??0;pic(A,1,-dx*e,-dy*e,1);pic(B,1,dx*(1-e),dy*(1-e),1)}
  else if(o.typ==='raus'){pic(B,lerp(2.6,1,eo(k)),0,0,1);const a=1-c01((k-.12)/.4);pic(A,lerp(1,.38,e),0,0,a)}
  else{const q=o.z??5;pic(A,lerp(1,q,ei(k*1.05)),0,0,1);pic(B,lerp(.62,1,eo(k)),0,0,ss((k-.32)/.4),540,900)}
  return}
 run(i,t)}
