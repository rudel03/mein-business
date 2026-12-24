// e003 – Why do you walk into a room and forget why?  Ruhiger Look: eine Sache pro Bild. Laufwitz: die Tür frisst Gedanken.
import * as F from '../figuren.js';import * as K from '../kulissen.js';
import {g,W,H,TAU,PI,INK,sin,cos,abs,max,min,c01,lerp,seg,ss,spr,kf,mc,at,tf,cam,lin,el2,ring,rr,path,elp,rrp,clip,edge,limb,text,shake,folge} from '../lib.js';
const {M,mi,face,hand,kopf,rumpf,hirn,SKIN,PJ,PJ2,socke}=F;
const T={};let S,END;
export function init(p){END=p.total;const a=(k,ph,n)=>T[k]=at(ph,n);
 a('forget','forget why');a('had','You had');a('get','Get the');a('now',"Now you're");a('star','staring at');a('here',"Here's the");a('door','the door');a('sci','Scientists had');a('carry','carry things');a('then','then quizzed');a('after','After a');a('forgot','forgot more');a('same','the same');a('one','one room');a('best','The best');a('scenes','in scenes');a('and','And a');a('cut','a cut');a('room','New room');a('scene','new scene');a('so','So your');a('packs','packs up');a('space','make space');a('sch','And the scissors');a('too','Packed up');a('just','So just');a('lab','In the');a('help',"didn't help");a('newer','And newer');a('mostly','it mostly');a('full','already full');a('prob',"So it's");a('tidy',"It's just");a('follow','So follow');a('what','what did');a('steal','door steal');
 const z=(o={})=>({typ:'zoom',d:.8,...o}),r={typ:'raus',d:.8},w={typ:'wisch',dx:W,dy:0,d:.95};
 S=[[0,frisst],[T.had-.15,kueche,w],[T.here-.12,verdacht,w],[T.sci-.15,versuch,r],[T.best-.15,film,w],[T.and-.1,schnitt,w],[T.so-.05,packen,z()],[T.just+.05,zurueck,{...w,d:.8}],[T.newer-.12,voll,{typ:'wisch',dx:0,dy:H,d:.95}],[T.prob-.12,ordnung,{typ:'wisch',dx:0,dy:-H,d:.95}],[T.follow-.15,schluss,w]]}
export const draw=t=>folge(S,t,END);
const fl=c=>{g.fillStyle=c;g.fillRect(-210,-90,1500,2100)},san=(u,d)=>ss(c01(u/d));
// ---- Bausteine ----
export function schere(x,y,s,r=0,auf=.35){tf(x,y,s,r,()=>{for(const d of[-1,1])tf(0,0,1,d*auf,()=>{path(`M${-13*d} 8 L${d*9} -128 C${d*20} -90 ${d*18} -30 ${d*14} 10Z`,d<0?'#7f8fd0':'#a3b2ea');ring(-d*26,66,30,17,'#ff5c7a')});el2(0,0,10,10,'#8a93c4')})}
// Gedankenblase mit Inhalt; punkte = Kette zum Kopf
function blase(x,y,s,f,{pk,a=1}={}){if(s<=0||a<=0)return;g.save();g.globalAlpha*=a;if(pk)pk.forEach(([px,py,r])=>el2(px,py,r,r,'#fff'));tf(x,y,s,0,()=>{for(let i=0;i<8;i++){const q=i*TAU/8;el2(cos(q)*104,sin(q)*66,70,62,'#fff')}el2(0,0,130,90,'#fff');f?.()});g.restore()}
const frage=(z=170,c='#ff5c86')=>text('?',0,8,z,c);
// Junge, Ursprung = Schultern; go = Schritttempo 0..1, d = Blickrichtung
function junge(x,y,s,t,e,{go=0,arme,box=0,nick=0}={}){const f=6.4,b=abs(sin(t*f))*12*go;el2(x,y+404*s,150*s,18*s,'rgba(10,0,40,.28)');tf(x,y-b*s,s,0,()=>{
 for(const d of[-1,1]){const q=t*f+d*PI/2,X=d*46+cos(q)*66*go,Y=350-max(0,sin(q))*44*go+b;limb(d*42,226,X,Y,-12*go*d,72,52,d<0?PJ2:PJ);socke(X-8,Y+4,0,.9)}
 const br=sin(t*2)*3,A=arme??[[-150,210+br],[150,210+br]],arm=i=>{const d=i?1:-1,h=limb(d*74,52,A[i][0],A[i][1],A[i][2]??d*-26,62,44,PJ);hand(A[i][0]+cos(h[0])*12,A[i][1]+sin(h[0])*12,33,SKIN,h[0])};
 if(!box){arm(0);arm(1)}rumpf('#ffffff');if(box){rr(-104,116,208,140,16,'#d79a5c');rr(-104,116,208,30,12,'#eab77c');arm(0);arm(1)}
 tf(0,-112+br,1,nick+sin(t*1.3)*.02,()=>kopf(t,e,{rim:'#ffffff'}))})}
// Flur mit lebender Tür (Gesicht in der Tür)
const flur=()=>K.wl('flur',()=>{fl(lin(0,-90,0,1330,'#5a2f9e','#9a55c4'));g.fillStyle='#3a1f7a';g.fillRect(-210,1330,1500,700);rr(-210,1308,1500,24,0,'#c98ae0');el2(560,1640,600,150,'#ff9a6c');el2(560,1640,440,104,'#ffb98a')});
const tuerForm=()=>K.wl('tuer',()=>{rr(300,150,720,1182,40,'#ffe2b8');const p=rrp(346,196,628,1136,22);path(p,lin(0,196,0,1330,'#2fc6b4','#178a96'));edge(p,-20,-10,'rgba(0,50,80,.22)');el2(916,1010,34,34,'#ffc94f');el2(908,1000,11,11,'#fff1c0')});
function tuer(t,e,k=1){flur();tuerForm();tf(660,430,[2.15*k,2.15*(2-k)],0,()=>face(0,0,1,t,e,{gap:66,skin:'#2fc6b4',dark:'#14808c',cheek:'rgba(255,170,140,.55)',brow:'#0b4a5c',seed:51}))}
const kette=(x,y)=>[[x-36,y+76,13],[x-62,y+110,8]];
// ---- 1 Die Tür frisst den Gedanken ----
const GIER=mi('schrei',{mo:1.7,mk:.5,mw:1.5,z:1,b:-.5,lx:-.5,ly:.75,o:1});
function frisst(t,u,d,neu){const k=neu??ss(seg(t,.55,T.forget+.35)),zu=neu===undefined?ss(seg(t,T.forget+.3,T.forget+.65)):0;cam(540,900,lerp(1.02,1.08,san(t,3)),0,()=>{
 const kau=zu*sin(max(0,t-T.forget-.5)*9)*.012;tuer(t,kf(t,neu===undefined?[[0,GIER],[T.forget+.3,mi('froh',{mo:0,lx:0,ly:.1,sq:.5}),.3]]:[[0,GIER]]),1+kau);
 junge(275,1010,.86,t,kf(t,[[0,mi('schreck',{lx:.7,ly:-.8})],[T.forget+.4,mi('denk',{lx:-.4,ly:-.6}),.4]]),{arme:[[-150,210],[lerp(210,150,k),lerp(-60,210,k)]]});
 const x=lerp(600,660,k),y=lerp(716,730,k);blase(x,y,lerp(1.28,.12,k),()=>schere(-4,-4,.78,.5+.05*sin(t*2)),{a:1-ss(seg(k,.82,1)),pk:k<.3?[[424,812,15],[392,838,9]]:0})})}
// ---- 2 Vor dem Kühlschrank ----
const kueche_=()=>K.wl('kueche',()=>{fl(lin(0,-90,0,1330,'#f59a6a','#ffc48a'));g.fillStyle='#c85a5e';g.fillRect(-210,1330,1500,700);rr(-210,1306,1500,26,0,'#ffe0bd')});
function kuehl(t,e){K.wl('kuehl',()=>{el2(790,1336,250,22,'rgba(80,10,50,.3)');const p=rrp(570,330,440,1000,54);path(p,lin(570,0,1010,0,'#e9f2ff','#b9cdf4'));edge(p,-20,-8,'rgba(70,80,170,.2)');rr(570,800,440,14,0,'#93a9dc');rr(604,640,26,120,13,'#8a9ed6');rr(604,850,26,150,13,'#8a9ed6')});face(806,520,1.35,t,e,{skin:'#dfeaff',dark:'#a9bfec',cheek:'rgba(255,110,150,.3)',seed:61})}
function kueche(t,u){const b=spr(t,T.get-.05,1.2,5),weg=ss(seg(t,T.now-.15,T.now+.4));cam(540,900,lerp(1,1.1,san(u-1.4,4)),0,()=>{kueche_();
 kuehl(t,kf(t,[[0,M.schlaf],[T.star-.5,mi('skeptisch',{lx:-.8,o:.75,mk:0}),.4],[T.star+1,mi('sorge',{lx:-.8,mk:-.2,o:.95}),.4]]));
 junge(300,940,.96,t,kf(t,[[0,mi('froh',{lx:.4})],[T.now-.1,mi('denk',{lx:.2,ly:-.5}),.4],[T.star-.1,mi('ruhig',{lx:.9,o:1.05,mk:-.2,mw:.4}),.4]]));
 blase(400,390,1.25*b,()=>{g.save();g.globalAlpha*=1-weg;schere(-4,-4,.78,.5);g.restore();g.save();g.globalAlpha*=ss(seg(t,T.now+.3,T.now+.8));for(const i of[-1,0,1])el2(i*50,0,15,15,'#b9a8e6');g.restore()},{pk:kette(400,480).map(([x,y,r])=>[x+20,y+20,r*b])})})}
// ---- 3 Verdacht ----
function verdacht(t,u){cam(lerp(600,650,san(u,3)),lerp(900,760,san(u,3)),lerp(1,1.22,san(u,3)),0,()=>{const j=ss(seg(t,T.door+.1,T.door+.5));tuer(t,kf(t,[[0,mi('ruhig',{lx:-.9,ly:-.4,mw:.4,mk:0})],[T.here+.9,mi('ruhig',{lx:.9,ly:-.4,mw:.4,mk:0}),.35],[T.door-.05,mi('froh',{lx:0,mo:.12,mk:1.2,mw:1.4,z:1,o:1}),.4]]));
 if(j>0){g.save();g.globalAlpha*=j;schere(815,700,.95*j,1.95,.16);g.restore()}})}
// ---- 4 Versuch: Tür gegen gerader Weg ----
function feld(y,h,tuer_,f){tf(0,y,1,0,()=>{const p=rrp(60,0,960,h,48);clip(p,()=>{g.fillStyle=tuer_?'#7a56dc':'#2fae9f';g.fillRect(60,0,960,h);if(tuer_){g.fillStyle='#f28a5e';g.fillRect(540,0,500,h)}g.fillStyle='rgba(30,10,80,.35)';g.fillRect(60,h-70,960,80);if(tuer_){path(`M570 130 L668 112 V${h-30} L570 ${h-72}Z`,'#2fc6b4');el2(640,330,9,10,'#ffc94f');rr(500,120,80,h-190,14,'#ffe2b8')}f();if(tuer_){rr(500,-10,80,160,14,'#ffe2b8')}})})}
function versuch(t,u){const z=ss(seg(t,T.after+1.0,T.same+.35));K.wl('lab',()=>fl(lin(0,-90,0,2010,'#221766','#43309c')));cam(540,900,lerp(1,1.03,san(u,8)),0,()=>{
 const w=ss(seg(t,T.carry-.1,T.then+.1)),x=lerp(230,800,w),v=ss(seg(t,T.forgot-.2,T.forgot+.4)),go=sin(w*PI);
 feld(lerp(500,190,z),590,1,()=>{junge(x,352,.42,t,kf(t,[[0,mi('ruhig',{lx:.6})],[T.forgot-.1,mi('denk',{lx:-.5}),.4]]),{go:min(1,go*1.6),box:1,arme:[[-96,190],[96,190]]});blase(x+(x>540?28:20),110,.62,()=>{g.save();g.globalAlpha*=1-v;schere(-4,-4,.78,.5);g.restore();g.save();g.globalAlpha*=v;frage();g.restore()})});
 if(z>0){const q=ss(seg(t,T.same-.1,T.one+.6)),X=lerp(230,800,q),fr=ss(seg(t,T.one+.1,T.one+.6));feld(lerp(1990,830,z),590,0,()=>{junge(X,352,.42,t,kf(t,[[0,mi('ruhig',{lx:.6})],[T.one+.2,M.lachen,.4]]),{go:min(1,sin(q*PI)*1.6),box:1,arme:[[-96,190],[96,190]]});blase(X+20,110,.62*(1+.12*sin(fr*PI)),()=>schere(-4,-4,.78,.5))})}})}
// ---- 5 Der Tag als Film ----
function bildfeld(i,x,t){tf(x,0,1,0,()=>{const C=[['#5a3fc0','#8d6be0'],['#ff9a5c','#ffc77a'],['#2fae9f','#7fdcc0']][i],p=rrp(-190,-160,380,320,26);path(p,lin(0,-160,0,160,...C));clip(p,()=>{if(i===0)K.wecker(0,0,1.05,.08*sin(t*2));else if(i===1){path('M-84 -60 H84 L70 66 C64 92 40 96 0 96 C-40 96 -64 92 -70 66Z','#fff');ring(92,8,34,18,'#fff',-1.4,1.4);el2(0,-60,84,20,'#6b3320')}else schere(0,14,1.05,.4)})})}
function streifen(y,ver,t,s=1){tf(540,y,s,-.03,()=>{rr(-1000,-222,2000,444,0,'#1a1040');for(let i=-9;i<10;i++)for(const d of[-1,1])rr(i*96-28-(ver%96),d*191-15,56,30,8,'#efe6ff');for(let i=0;i<6;i++)bildfeld(i%3,(i-1)*440-ver,t)})}
function film(t,u){const k=ss(seg(t,T.scenes-.9,T.scenes));cam(540,900,lerp(1,1.05,san(u,4)),0,()=>{K.hirnraum(t);K.wl('fb',()=>path('M-210 1400 C200 1355 880 1355 1290 1400 V2010 H-210Z','#7a2f7c'));
 g.save();g.translate((1-k)*1300,0);streifen(500,ss(seg(t,T.scenes-.3,T.and+.6))*440,t);g.restore();
 hirn(540,1080,1.28,t,kf(t,[[0,mi('froh',{ly:-.2})],[T.scenes-.6,mi('froh',{ly:-.8,mo:.3}),.4]]),{arme:[[-236,lerp(90,-120,k)],[236,lerp(90,-120,k)]],rim:'#ffffff'})})}
// ---- 6 / 8 Zwei Zimmer mit Türrahmen ----
const zwei=()=>{K.wl('zwei',()=>{fl('#6a48cc');g.fillStyle='#f28a5e';g.fillRect(540,-90,800,2100);g.fillStyle='#3d2494';g.fillRect(-210,1330,750,700);g.fillStyle='#b8485e';g.fillRect(540,1330,800,700);path('M580 600 L790 566 V1392 L580 1340Z','#2fc6b4');path('M770 569 L790 566 V1392 L770 1387Z','#178a96');el2(728,990,17,20,'#ffc94f');rr(486,560,108,790,18,'#ffe2b8');g.fillStyle='rgba(120,60,20,.16)';g.fillRect(560,560,34,772)})};
const sturz=()=>K.wl('sturz',()=>rr(440,520,200,110,20,'#ffe2b8'));
function klappe(x,y,s,auf){tf(x,y,s,-.04,()=>{rr(-230,-90,460,300,28,'#241552');text('SCENE',-6,62,84,'#fff');rr(-230,-90,460,14,0,'#120a34');const st=()=>{const p=rrp(-230,-78,460,74,16);path(p,'#fff');clip(p,()=>{for(let i=-3;i<5;i++)path(`M${i*110} 0 L${i*110+56} -80 H${i*110+110} L${i*110+54} 0Z`,'#241552')})};tf(-214,-86,1,-auf,()=>{g.translate(214,0);st()})})}
function schnitt(t,u){const a=t<T.cut+.05?.5*(1-ss(seg(t,T.cut-.12,T.cut+.05))):0,q=ss(seg(t,T.and+.2,T.scene+.3)),x=lerp(180,850,q);cam(540,900,lerp(1,1.05,san(u,3.4)),0,()=>{zwei();junge(x,930,.96,t,kf(t,[[0,mi('ruhig',{lx:.7})],[T.scene-.1,mi('denk',{lx:0,ly:-.7}),.4]]),{go:min(1,sin(q*PI)*1.6)});sturz();const e=spr(t,T.cut,1.6,6);klappe(540,330,1.04+.05*(1-e)*(t>T.cut),a)})}
function zurueck(t,u){const q=ss(seg(t,T.just+.1,T.lab+.2)),x=lerp(850,220,q),b=ss(seg(t,T.lab+.1,T.lab+.6)),h=ss(seg(t,T.help-.1,T.help+.4));cam(540,900,lerp(1.05,1,san(u,3.8)),0,()=>{zwei();junge(x,930,.96,t,kf(t,[[0,mi('froh',{lx:-.7,mo:.2})],[T.lab,mi('denk',{lx:.3,ly:-.8}),.4],[T.help-.1,M.sorge,.4]]),{go:min(1,sin(q*PI)*1.6),arme:[[lerp(-150,-196,h),lerp(210,20,h)],[lerp(150,196,h),lerp(210,20,h)]]});sturz();blase(400,330,1.25*b,()=>frage(190),{pk:kette(390,440).map(([x,y,r])=>[x+20,y,r*b])})})}
// ---- 7 Gehirn packt ein ----
const karton=(x,y,s,zu,v)=>tf(x,y,s,0,()=>{if(!v){path('M-190 -120 L-150 -170 H150 L190 -120Z','#8a4f28');return}rr(-190,-120,380,280,18,'#d79a5c');rr(-190,-120,380,34,10,'#c2834a');rr(-34,-120,68,280,0,'#eab77c');const k=ss(zu);for(const d of[-1,1]){const a=lerp(.55,PI,k)-0,X=190-cos(PI-a)*0;path(`M${d*190} -118 L${d*lerp(280,0,k)} ${lerp(-60,-140,k)} L${d*lerp(262,0,k)} ${lerp(-96,-166,k)} L${d*lerp(180,176,k)} ${lerp(-140,-166,k)}Z`,'#eab77c')}});
function packen(t,u){const f=ss(seg(t,T.packs-.1,T.space+.1)),s0=spr(t,T.sch-.05,1.2,5),s1=c01((t-T.too+.05)/.26),zu=seg(t,T.too+.2,T.too+.5),sh=shake(t,T.too+.2,16,7);cam(540,900+sh[1],lerp(1,1.06,san(u,6)),0,()=>{K.hirnraum(t);K.wl('fb',()=>path('M-210 1400 C200 1355 880 1355 1290 1400 V2010 H-210Z','#7a2f7c'));
 el2(760,1405,250,24,'rgba(40,0,60,.3)');karton(760,1240,1.15,0,0);
 clip(rrp(-300,-300,1800,1300+410,0),()=>{const y=lerp(560,1260,f);g.save();g.globalAlpha*=1-ss(seg(f,.85,1));tf(760,y,.8,.03*sin(t*1.5),()=>{rr(-214,-184,428,368,34,'#1a1040');bildfeld(0,0,t)});g.restore();if(s0>0&&s1<1)schere(760,lerp(640+10*sin(t*2),1240,s1*s1),1.35*c01(s0),.35+.06*sin(t*2),.35+.1*sin(t*2.4)*(1-s1))});
 karton(760,1240,1.15,zu,1);
 hirn(300,1070,1.12,t,kf(t,[[0,mi('ruhig',{lx:.7,ly:-.5})],[T.packs,mi('froh',{lx:.8,ly:0}),.4],[T.sch,mi('denk',{lx:.8,ly:-.8}),.35],[T.too,mi('froh',{lx:.8,ly:.3}),.3]]),{arme:[[-210,100],[lerp(214,250,f),lerp(-160,40,f)]],rim:'#ffffff'})})}
// ---- 9 Kopf voll ----
const DING=[(t)=>K.wecker(0,0,.62,0),(t)=>{path('M-54 -40 H54 L46 44 C42 60 24 62 0 62 C-24 62 -42 60 -46 44Z','#ff9a5c');ring(60,4,22,12,'#ff9a5c',-1.4,1.4)},()=>{rr(-38,-66,76,132,18,'#241552');rr(-29,-52,58,98,8,'#7fd0ff')},()=>{ring(-28,0,26,15,'#ffc02e');rr(-6,-8,82,16,6,'#ffc02e');rr(44,0,13,28,4,'#ffc02e');rr(63,0,13,22,4,'#ffc02e')},()=>{const p=elp(0,0,54,54);path(p,'#5cc46a');path('M-48 -22 Q0 14 48 -22',null,'#e8ffe0',8)}];
function voll(t,u){const P=[[-150,20],[-20,-62],[120,-30],[50,66],[-80,96]],j=ss(seg(t,T.full+.1,T.full+.9));cam(540,900,lerp(1,1.06,san(u,4.2)),0,()=>{K.wl('voll',()=>fl(lin(0,-90,0,2010,'#17808a','#35c4ae')));junge(540,1150,1.35,t,kf(t,[[0,mi('ruhig',{ly:-.7})],[T.mostly,mi('sorge',{ly:-.9}),.4],[T.full,mi('schreck',{ly:-.8,lx:.4}),.3]]));
 const wa=1+.1*ss(seg(t,T.mostly,T.full+.3));blase(540,400,1.95*wa,null,{pk:[[540,660,0]]});tf(540,400,1.28*wa,0,()=>P.forEach(([x,y],i)=>{const k=spr(t,T.newer+.35+i*.62,1.2,5);if(k>0)tf(x*1.12,y,k,.06*sin(t*1.6+i),()=>DING[i](t))}));
 if(j<1){const x=lerp(330,-160,j),y=lerp(400,900,j*j)-120*sin(j*PI);if(j>0)schere(lerp(860,1240,j),y,1.1,lerp(.4,2.2,j))}if(j<=0)schere(860,400+6*sin(t*2),1.1*c01(spr(t,T.newer+.1,1.2,5)),.4)})}
// ---- 10 Ordentliches Gehirn ----
function ordnung(t,u){const w=sin(t*3.2)*c01((t-T.tidy+.3)*2);cam(540,900,lerp(1,1.06,san(u,4)),0,()=>{K.hirnraum(t);K.wl('regal',()=>{path('M-210 1400 C200 1355 880 1355 1290 1400 V2010 H-210Z','#7a2f7c');for(const y of[470,780])rr(110,y,860,30,15,'#ffd9b8');[['#ffc94f',190,200],['#7fd0ff',400,200],['#8fe0b0',610,200],['#ff9a6c',820,200]].forEach(([c,x],i)=>{for(const y of[470,780]){const q=(i+(y>500?2:0))%4,col=['#ffc94f','#7fd0ff','#8fe0b0','#ff9a6c'][q];rr(x-80,y-160,160,160,16,col);rr(x-80,y-160,160,34,12,'rgba(255,255,255,.35)')}});tf(820,712,.5,.3,()=>{});});schere(820,398,.62,.3,.2);
 const X=250+34*w;hirn(540,1120,1.24,t,kf(t,[[0,mi('ruhig',{lx:0})],[T.tidy-.1,mi('froh',{mo:.3,sq:.5}),.4]]),{arme:[[-216,90],[X,-20+6*abs(w)]],rim:'#ffffff'});
 tf(540+X*1.24,1120-20*1.24,1,.12*w,()=>{rr(-9,-190,18,420,9,'#c98552');path('M-58 226 H58 L78 300 H-78Z','#ffc94f');rr(-60,206,120,34,14,'#ff5c86')});hand(540+X*1.24,1096,38,'#ffa3bb',-1.57,{sp:.3})})}
// ---- 11 Schluss: die Tür hat schon wieder Hunger (endet wie Bild 1) ----
function schluss(t,u){const b=spr(t,T.what-.1,1.1,5),m=ss(seg(t,T.steal-.35,T.steal+.4));cam(540,900,1.02,0,()=>{tuer(t,kf(t,[[0,mi('froh',{lx:0,mo:.1})],[T.what,mi('frech',{lx:-.5,ly:.4,mo:.3}),.4],[T.steal-.3,GIER,.5]]));
 junge(275,1010,.86,t,kf(t,[[0,mi('froh',{lx:.1})],[T.what,mi('ruhig',{lx:.7,ly:-.6}),.4],[T.steal,mi('schreck',{lx:.7,ly:-.8}),.3]]),{arme:[[-150,210],[lerp(150,210,m),lerp(210,-60,m)]]});
 if(b>0)blase(lerp(500,600,m),lerp(640,716,m),1.28*c01(b),()=>schere(-4,-4,.78,.5+.05*sin(t*2)),{pk:[[424,812,15*c01(b)],[392,838,9*c01(b)]]})})}
