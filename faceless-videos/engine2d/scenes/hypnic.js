// e002 – Why do you jerk awake right before falling asleep?  Hochformat, 12 Szenen, Zeiten hängen an den gesprochenen Wörtern.
import {W,H,TAU,c01,lerp,seg,eio,eo,ei,back,el,rnd,at,tf,lin,rad,bg,glow,el2,rr,poly,path,limb,star4,stars,burst,rays,text,label,face,hand,iris,shake} from '../lib.js';
let g,T={},S=[];const sin=Math.sin,cos=Math.cos;
const INK='#241046',SKIN='#ffb98a',SK2='#e8875f';
export function init(p){g=document.getElementById('c').getContext('2d');
 const a=(k,ph,n)=>T[k]=at(ph,n);
 a('know','You know');a('drift',"You're drifting");a('sud','suddenly');a('own','In your own');a('up','Up to seven');a('get','people get');a('sci','And science');a('here',"But here's");a('sw',"Your brain doesn't");a('off','off switch');
 a('shift','Falling asleep is');a('day','The day shift');a('night','the night shift');a('one','one by one');a('limp','go limp');a('but','But sometimes');a('sig','one signal');a('mis','misfires');a('deep','It starts');a('jump','jump when');a('shoot','It shoots');a('bam','bam');a('kick','leg kicks');
 a('why','So why');a('idea','One idea');a('thinks',"thinks you're");a('catch','tries to catch');a('cof','Coffee');a('str','stress');a('lit','too little');a('worse','make it');a('most','But for');a('just',"It's just");a('cliff','cliff that');a('isnt',"isn't there");a('so','So follow');
 S=[[0,fall],[T.drift-.12,drift],[T.own-.1,bed],[T.up-.12,house],[T.sci-.12,science],[T.sw-.15,offswitch],[T.shift-.12,shift],[T.one-.1,limp],[T.but-.1,misfire],[T.deep-.12,stem],[T.shoot-.1,tunnel],[T.bam-.04,kick],[T.why-.1,why],[T.cof-.12,trio],[T.most-.12,calm],[T.so-.1,outro]]}
export function draw(ctx,t){g=ctx;let i=S.length-1;while(i&&t<S[i][0])i--;const [t0,f]=S[i],u=t-t0,d=(S[i+1]?.[0]??p1)-t0;g.save();f(t,u,d);g.restore();
 // schneller Farbwisch auf Schnitten
 const n=S[i+1];if(n&&WIPE.has(i+1)&&t>n[0]-.16)wipe((t-n[0]+.16)/.32,i+1);if(WIPE.has(i)&&u<.16)wipe((u+.16)/.32,i)}
const p1=99,WIPE=new Set([3,5,8,13,14]),WC=['#ff7a4d','#25d0c0','#ffc933','#ff4f8b'];
function wipe(k,i){for(let j=0;j<3;j++){const q=c01(k*1.25-j*.09),y=lerp(H+200,-H-700,eio(q)*1);poly([[-50,y],[W+50,y-260],[W+50,y+H+200],[-50,y+H+460]],[WC[i%4],'#fff3d6',WC[(i+1)%4]][j])}}

// ---------- Figuren ----------
function hair(c='#1fa79b',c2='#0f6f69'){path(`M-158 26 C-186 -90 -168 -168 -112 -186 C-120 -214 -84 -236 -58 -214 C-50 -262 6 -276 26 -232 C58 -270 118 -240 108 -196 C160 -184 184 -92 158 26 C150 -10 146 -40 132 -62 C124 -40 112 -34 98 -30 C102 -56 98 -78 86 -92 C70 -62 44 -48 16 -46 C26 -64 28 -84 20 -100 C-6 -64 -48 -44 -92 -42 C-80 -58 -76 -72 -78 -88 C-112 -70 -146 -30 -158 26Z`,lin(0,-250,0,20,c,c2));path('M-104 -160 C-80 -196 -30 -206 0 -200',null,'rgba(255,255,255,.3)',14);path('M40 -206 C66 -214 92 -198 98 -176',null,'rgba(255,255,255,.2)',12)}
function head(t,f={},o={}){if(o.skin)return headV(t,f,o);el2(-146,14,30,36,SK2);el2(146,14,30,36,SK2);g.fillStyle=rad(-40,-60,20,260,'#ffd2aa',SKIN,'#ef9468');g.beginPath();g.ellipse(0,0,152,146,0,0,TAU);g.fill();hair();face(0,6,1,t,{lid:'#ea9a6e',cheek:'rgba(255,90,90,.28)',...f})}
function headV(t,f,o){const[a,b]=o.skin;el2(-146,14,30,36,b);el2(146,14,30,36,b);g.fillStyle=rad(-40,-60,20,260,a,a,b);g.beginPath();g.ellipse(0,0,152,146,0,0,TAU);g.fill();hair(...o.hair);face(0,6,1,t,{lid:b,cheek:'rgba(255,90,90,.25)',...f})}
const LEUTE=[{skin:['#ffc79c','#e8875f'],hair:['#ff9a3c','#c9541a']},{skin:['#a8643f','#7d4228'],hair:['#3a1a4a','#1d0b2a']},{skin:['#ffd9b8','#eb9b78'],hair:['#ffd45c','#d9962a']},{skin:['#c98558','#9a5a38'],hair:['#7a48ff','#4a22b8']},{skin:['#ffb98a','#e8875f'],hair:['#1fa79b','#0f6f69']},{skin:['#8a5033','#5f3320'],hair:['#ff5a8a','#b02060']},{skin:['#f0b58a','#c97f58'],hair:['#5a3018','#331a0c']}];
const ST='#6a5cff',ST2='#4a3bd6';
function torso(){g.save();g.beginPath();g.roundRect(-92,0,184,250,70);g.clip();g.fillStyle=lin(-90,0,90,0,'#8b80ff',ST,ST2);g.fillRect(-100,0,200,260);g.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<5;i++)g.fillRect(-100,28+i*50,200,16);g.restore()}
function faller(t,s=1,f={}){const q=t*13,w=k=>sin(q+k)*46;
 // Beine, Arme rudern
 limb(-46,226,-120+w(0),300,-70+w(1),410,52,ST2);limb(46,226,130+w(2),290,150+w(3),380,52,ST);tf(-70+w(1),424,1,.3,()=>el2(0,6,46,30,SKIN));tf(150+w(3),394,1,-.3,()=>el2(0,6,46,30,SKIN));
 limb(-78,60,-210,40+w(1),-262,-70+w(0),46,ST);limb(78,60,210,30-w(1),268,-90+w(2),46,ST);hand(-266,-92+w(0),34,SKIN,-2);hand(272,-112+w(2),34,SKIN,-1.1);
 torso();tf(0,-110,1,sin(q*.5)*.06,()=>head(t,{o:1.12,m:'scream',b:.9,by:.7,lx:sin(t*7)*.3,ly:.5,blink:false,...f}))}
function brain(x,y,s,t,f={},{r=0,arms=[[-250,40],[250,40]],legs=1,glowA=.5}={}){glow(x,y,360*s,'255,120,150',glowA);tf(x,y,[s*(1+.02*sin(t*5)),s*(1-.02*sin(t*5))],r,()=>{
 if(legs)for(const d of[-1,1]){limb(d*60,130,d*66,190,d*70,236,34,'#d9527f');el2(d*84,244,42,24,'#b93b6b')}
 for(const[a,i]of arms.map((a,i)=>[a,i])){const d=i?1:-1;limb(d*165,40,(d*190+a[0])/2+d*30,a[1]+60,a[0],a[1],32,'#e8648d');hand(a[0],a[1],30,'#ff8fae',Math.atan2(a[1]-60,a[0]-d*165))}
 path('M-20 -160 C-70 -205 -150 -180 -160 -120 C-222 -106 -236 -30 -196 10 C-222 70 -170 134 -108 124 C-80 168 -20 164 0 134 C20 164 80 168 108 124 C170 134 222 70 196 10 C236 -30 222 -106 160 -120 C150 -180 70 -205 20 -160 C8 -172 -8 -172 -20 -160Z',rad(-60,-90,30,330,'#ffc2cf','#ff8fae','#d9527f'));
 for(const p of['M0 -158 C-14 -130 14 -110 0 -82','M-150 -112 C-120 -120 -96 -100 -98 -72','M-60 -170 C-86 -150 -70 -120 -44 -122','M150 -112 C120 -120 96 -100 98 -72','M60 -170 C86 -150 70 -120 44 -122','M-190 8 C-168 -8 -146 0 -142 22','M190 8 C168 -8 146 0 142 22','M-104 122 C-110 100 -92 84 -72 90','M104 122 C110 100 92 84 72 90'])path(p,null,'rgba(172,42,98,.6)',13);
 path('M-150 -128 C-130 -170 -80 -186 -50 -172',null,'rgba(255,255,255,.55)',12);face(0,-16,1,t,{lid:'#f07c9e',cheek:'rgba(255,50,90,.3)',...f})})}
function zap(x,y,s,t,f={},r=0,run=1){glow(x,y,300*s,'214,255,70',.8);tf(x,y,s,r+sin(t*22)*.05,()=>{const q=sin(t*26)*30*run;limb(-40,120,-60,160,-70+q,196,24,'#8fd400');limb(40,120,50,160,56-q,196,24,'#8fd400');limb(-110,20,-170,10+q,-190,-50-q,24,'#a8e800');limb(110,20,170,10-q,190,-50+q,24,'#a8e800');
 g.fillStyle=lin(0,-190,0,150,'#fbff9c','#d9f531','#97dc00');g.beginPath();for(let i=0;i<20;i++){const a=i*TAU/20-Math.PI/2,R=i%2?112:150+26*sin(t*30+i*2.3)+(i?0:50);g.lineTo(cos(a)*R,sin(a)*R)}g.closePath();g.lineJoin='round';g.fill();face(0,-14,.8,t,{b:-.8,m:'grin',lid:'#a8e800',...f})})}
function dayG(x,y,s,t,f={},walk=0){glow(x,y,320*s,'255,170,50',.6);tf(x,y+Math.abs(sin(t*9))*-14*walk,s,sin(t*9)*.04*walk,()=>{const q=sin(t*9)*34*walk;limb(-50,130,-50,170,-54+q,208,34,'#d96a12');limb(50,130,50,170,54-q,208,34,'#d96a12');el2(-44+q,214,42,22,'#8a3b10');el2(64-q,214,42,22,'#8a3b10');
 rr(-150,-140,300,290,110,rad(-50,-70,20,320,'#ffe08a','#ffb02e','#f0761a'));path('M-128 -112 C-120 -206 120 -206 128 -112Z','#2f6fe0');rr(-20,-126,190,28,14,'#1d4fb5');el2(0,-150,22,22,'#ffd84a');face(0,-10,1,t,{lid:'#f39a26',cheek:'rgba(255,70,40,.3)',...f});
 limb(145,30,190,60,196,96,28,'#f58a1f');rr(150,100,104,84,14,'#8a3b10');rr(182,82,40,26,8,'#5f240a');rr(150,132,104,10,0,'#ffc05a')})}
function nightG(x,y,s,t,f={},walk=0){glow(x,y,340*s,'90,130,255',.65);tf(x,y+Math.abs(sin(t*7+1))*-12*walk,s,sin(t*7)*.04*walk,()=>{const q=sin(t*7)*30*walk;limb(-50,130,-50,170,-54+q,208,34,'#2b3fae');limb(50,130,50,170,54-q,208,34,'#2b3fae');el2(-60+q,214,42,22,'#ff8fae');el2(48-q,214,42,22,'#ff8fae');
 el2(0,0,158,152,rad(-50,-70,20,320,'#b9d0ff','#6c8dff','#3a46c9'));path(`M-138 -70 C-110 -190 60 -260 ${190+sin(t*4)*10} -150 C130 -170 128 -120 138 -70 C60 -110 -60 -110 -138 -70Z`,lin(0,-220,0,-60,'#ffe9f0','#ff8fae'));el2(194+sin(t*4)*10,-140,30,30,'#fff');face(0,8,1,t,{o:.62,lid:'#5570ea',cheek:'rgba(255,120,200,.3)',m:'smile',...f});
 limb(-146,30,-200,40,-210,70,28,'#5570ea');glow(-212,130,150,'255,220,110',.9);rr(-246,90,68,86,16,'#ffe27a');rr(-252,80,80,16,8,'#27339a');rr(-252,170,80,16,8,'#27339a')})}

// ---------- Kulissen ----------
function moon(x,y,r){glow(x,y,r*3.2,'190,200,255',.5);el2(x,y,r,r,lin(x-r,y-r,x+r,y+r,'#fffbe0','#d9d6ff'));el2(x-r*.3,y+r*.2,r*.2,r*.2,'rgba(140,130,210,.4)');el2(x+r*.35,y-r*.25,r*.14,r*.14,'rgba(140,130,210,.4)');el2(x+r*.2,y+r*.5,r*.1,r*.1,'rgba(140,130,210,.4)')}
function room(t,k=0){bg('#191152','#30207c','#170c44');g.fillStyle='rgba(255,255,255,.025)';for(let i=0;i<9;i+=2)g.fillRect(i*130,0,130,1250);
 rr(120,250,400,500,30,'#120a3a');g.save();g.beginPath();g.roundRect(144,274,352,452,18);g.clip();g.fillStyle=lin(0,274,0,726,'#0d1550','#4a3cae');g.fillRect(144,274,352,452);stars(26,t,{y0:274,y1:700});moon(390,400,54);for(let i=0;i<8;i++){const h=60+rnd(i+4)*120;g.fillStyle='#150d45';g.fillRect(140+i*48,726-h,46,h);if(rnd(i)>.4){g.fillStyle='#ffcf5e';g.fillRect(155+i*48,744-h,9,12)}}g.restore();g.fillStyle='#120a3a';g.fillRect(312,274,16,452);g.fillRect(144,488,352,16);
 path('M84 210 H556 C560 216 556 228 550 230 H90 C84 228 80 216 84 210Z','#ff7a9c');for(const d of[0,1]){path(d?'M470 228 H556 V800 C520 820 500 780 476 800 C500 600 500 400 470 228Z':'M170 228 H84 V800 C120 820 140 780 164 800 C140 600 140 400 170 228Z',lin(84,0,556,0,'#c43a78','#ff7a9c','#c43a78'))}
 g.save();g.globalCompositeOperation='lighter';poly([[150,280],[496,280],[1000,1300],[420,1300]],'rgba(120,120,255,.09)');g.restore();
 rr(700,640,300,18,9,'#6a3fb0');rr(735,560,40,80,6,'#ff9d5c');rr(780,540,34,100,6,'#25c9ba');rr(818,570,46,70,6,'#ffd45c');path('M900 640 C880 600 920 590 924 640Z','#25c9ba');path('M930 640 C920 580 970 590 950 640Z','#1fa79b')}
function bedFront(t,o={}){ // Bett von der Seite; Kopf links
 const y=1010;rr(70,y-210,60,470,26,lin(0,y-200,0,y+240,'#8a55d8','#4a2590'));rr(960,y-60,56,320,26,lin(0,y-60,0,y+240,'#8a55d8','#4a2590'));rr(100,y+90,890,120,30,'#4a2590');rr(110,y+20,870,110,40,'#d9d4ff');
 path(`M130 ${y+30} C120 ${y-70} 200 ${y-90} 300 ${y-70} C400 ${y-80} 420 ${y} 400 ${y+44} C300 ${y+60} 180 ${y+60} 130 ${y+30}Z`,lin(0,y-90,0,y+50,'#ffffff','#bdb6f5'))}
function duvet(y,t,kx=0,b=1){const w=b*sin(t*1.7)*10;path(`M330 ${y+150} C320 ${y+20} 400 ${y-60} 520 ${y-70-w} C660 ${y-90-w} 760 ${y-40-kx} 860 ${y-20-kx*.4} C960 ${y} 1010 ${y+30} 1000 ${y+170} C800 ${y+200} 520 ${y+200} 330 ${y+150}Z`,lin(0,y-90,0,y+200,'#ff9a6b','#f0567a','#a32c7e'));g.strokeStyle='rgba(255,230,200,.35)';g.lineWidth=8;for(let i=0;i<4;i++){g.beginPath();g.moveTo(450+i*140,y-40);g.quadraticCurveTo(420+i*150,y+60,460+i*140,y+170);g.stroke()}
 path(`M330 ${y+150} C320 ${y+20} 400 ${y-60} 520 ${y-70-w} C480 ${y-10} 440 ${y+60} 450 ${y+168}Z`,'#ffe3c9')}
const zzz=(x,y,t)=>{for(let i=0;i<3;i++){const k=(t*.45+i/3)%1;g.globalAlpha=sin(k*Math.PI);text('Z',x+k*120+sin(k*7)*14,y-k*230,44+k*60,'#b9c6ff')}g.globalAlpha=1};
function clouds(t,v,c,n=7,sd=0){g.fillStyle=c;for(let i=0;i<n;i++){const z=.6+rnd(i+sd),y=H+300-((t*v*z+rnd(i+sd+7)*2700)%2700),x=rnd(i+sd+2)*W;g.save();g.translate(x,y);g.scale(z,z);g.fill(new Path2D('M-170 60 C-220 60 -220 -4 -168 -8 C-170 -66 -96 -86 -66 -50 C-44 -112 60 -112 74 -44 C112 -76 170 -50 162 -4 C214 0 212 60 166 60Z'));g.restore()}}
function lines(t,n,c){g.strokeStyle=c;g.lineCap='round';for(let i=0;i<n;i++){const x=rnd(i+5)*W,L=160+rnd(i)*260,y=H+400-((t*(3000+rnd(i+8)*2600)+rnd(i+1)*2700)%2900);g.lineWidth=4+rnd(i)*7;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+L);g.stroke()}}

// ---------- 1 Sturz ----------
function fall(t,u,d){if(t>T.know-.05){const z=1.5+.05*(t-T.know);g.translate(540,900);g.scale(z,z);g.translate(-500,-790)}bg('#120a45','#5a2aa8','#ff6f7d');stars(50,t,{y1:1300,drift:-260*t});moon(850,330,90);clouds(t,900,'rgba(255,170,190,.22)',7);
 // Klippe links, rast nach oben
 const o=(t*2300)%900;for(let i=-1;i<4;i++){const y=i*900-o;path(`M-20 ${y} L170 ${y+40} L120 ${y+210} L210 ${y+330} L130 ${y+520} L230 ${y+660} L150 ${y+800} L170 ${y+940} L-20 ${y+940}Z`,lin(0,0,230,0,'#2a1260','#6a2f9c'));path(`M170 ${y+40} L120 ${y+210} L210 ${y+330} L150 ${y+300} L70 ${y+200}Z`,'rgba(255,150,170,.35)')}
 lines(t,16,'rgba(255,255,255,.4)');const z=1+.12*eo(u/3),s=shake(t,0,20,.5);
 // Kissen, Wecker, Hausschuh fallen mit
 tf(820+sin(t*3)*20,480+sin(t*2.3)*50,1,t*1.3,()=>{path('M-110 -60 C-60 -80 60 -80 110 -60 C126 -20 126 30 110 64 C50 80 -60 80 -110 64 C-126 20 -126 -20 -110 -60Z',lin(0,-70,0,70,'#fff','#c5bdf5'))});
 tf(250+sin(t*2.6)*24,1240+sin(t*3)*40,1,-t*2,()=>{el2(-44,-70,30,24,'#ffd45c');el2(44,-70,30,24,'#ffd45c');el2(0,0,84,84,'#ff5a6e');el2(0,0,62,62,'#fffaf0');limb(0,0,0,-20,0,-40,10,INK);limb(0,0,14,0,28,10,10,INK)});
 glow(560,880,620,'255,190,140',.4);tf(560+s[0],890+s[1]+sin(t*4)*24,1.22*z,-.42+sin(t*2.2)*.16,()=>faller(t));
 clouds(t+5,2300,'rgba(255,220,225,.16)',4,40)}
// ---------- 2 Wegdösen → Bett kippt über die Klippe ----------
function drift(t,u){const a=T.sud,k=ei(seg(t,a,a+.55)),m=1.06+.05*u;
 if(k<=0||t<a+.02){g.translate(W/2,960);g.scale(m,m);g.translate(-W/2,-960);room(t);bedFront(t);const c=seg(t,T.drift+.2,a-.2);tf(300,930+sin(t*1.7)*6,.94,-.16,()=>head(t,{o:lerp(.6,0,c),m:'sleep',b:.3,ly:.4,blink:false}));duvet(1010,t);zzz(400,740,t);return}
 // Boden reißt weg
 const q=t-a;bg('#120a45','#4a2196','#e85a80');stars(40,t,{drift:-300*q});clouds(q,1100,'rgba(255,170,190,.2)',6);lines(q,12,'rgba(255,255,255,.3)');
 const y=ei(q/1.5)*1500;path(`M-20 ${1260-y*.7} L560 ${1240-y*.7} L520 ${1330-y*.7} L600 ${1440-y*.7} L430 ${1640-y*.7} L480 ${1900-y*.7} L360 3200 L-20 3200Z`,lin(0,1200,500,1900,'#7a3bb0','#241058'));path(`M-20 ${1260-y*.7} L560 ${1240-y*.7} L540 ${1286-y*.7} L-20 ${1310-y*.7}Z`,'#ff9db0');
 const s=shake(t,a,34,.7);g.translate(W/2+s[0]+60*q,1000+s[1]+90*q);g.rotate(.62*eo(q/.9)+.08*sin(t*8));g.translate(-W/2,-1000);bedFront(t);duvet(1000-60*eo(q),t,60);tf(300,860-90*eo(q/.7),1.02,-.1,()=>{limb(-60,150,-160,60,-180,-60+sin(t*22)*30,46,ST);limb(80,150,190,60,220,-50-sin(t*22)*30,46,ST);hand(-182,-84+sin(t*22)*30,34,SKIN,-1.6);hand(222,-74-sin(t*22)*30,34,SKIN,-1.4);head(t,{o:1.15,m:'scream',b:.9,by:.8,blink:false,ly:.4})})}
// ---------- 3 wieder im Bett ----------
function bed(t,u){const s=shake(t,T.own-.1,30,.4),z=1.42-.05*u;g.translate(360+s[0],960+s[1]);g.scale(z,z);g.translate(-330,-930);room(t);bedFront(t);const w=sin(t*36)*3*(1-c01(u/1.2));tf(345+w,800-26*(1-el(u/.6)),1.06,.02,()=>{tf(0,120,1,0,torso);limb(-84,170,-150,230,-96,290,44,ST);limb(84,170,150,230,96,290,44,ST);head(t,{o:1.1,m:u<.7?'o':'flat',b:.7,by:.6,lx:sin(u*5)>0?.9:-.9,blink:false});for(let i=0;i<3;i++){const k=(u*1.3+i*.33)%1;path(`M${[-170,176,120][i]} ${-90+k*90} q16 26 0 36 q-16 -10 0 -36Z`,'#8fe4ff')}});tf(-150,40,[1.15,1],0,()=>duvet(1050,t,0,0));hand(250,1104,30,SKIN,-1.57);hand(446,1100,30,SKIN,-1.57)}
// ---------- 4 Haus: 7 von 10 ----------
function house(t,u){bg('#0e0a3e','#2a1f86','#6a3aa8');stars(60,t,{y1:900});moon(880,260,70);for(let i=0;i<9;i++){const h=500+rnd(i+30)*500;g.fillStyle='#1a1160';g.fillRect(i*130-20,H-h,126,h)}
 const z=1.05+.02*u;g.translate(W/2,900);g.scale(z,z);g.translate(-W/2,-900);rr(150,330,780,1700,30,lin(150,0,930,0,'#7a48cf','#46249a'));path('M120 340 L540 190 L960 340Z','#ff7a6b');rr(120,326,840,30,10,'#c93c6e');
 const lit=[0,1,3,4,6,7,9],t0=T.up+.15;for(let i=0;i<10;i++){const x=i%2?560:200,y=390+Math.floor(i/2)*205,k=lit.indexOf(i),on=k>=0&&t>t0+k*.13,q=on?el((t-t0-k*.13)/.5):0;rr(x,y,320,176,18,'#241058');g.save();g.beginPath();g.roundRect(x+12,y+12,296,152,10);g.clip();g.fillStyle=on?lin(0,y,0,y+176,'#ffe08a','#ff9d5c'):'#17104a';g.fillRect(x,y,320,176);tf(x+160,y+132-(on?26*q:0),.5,on?sin(t*30+i)*.03*(1-c01((t-t0-k*.13)/1)):0,()=>{if(!on)g.globalAlpha=.45;head(t+i,on?{o:1.1,m:'o',b:.8,by:.6,blink:false}:{o:0,m:'sleep',brow:1},LEUTE[(i*3)%7])});g.globalAlpha=1;rr(x,y+128,320,60,14,on?'#f0567a':'#3a2380');g.restore();if(on)glow(x+160,y+88,210,'255,190,90',.28)}
 g.setTransform(1,0,0,1,0,0);label('7 in 10',540,250,t,T.up+.3,{z:104,c:'#ff4f7b'})}
// ---------- 5 Wissenschaft ----------
function science(t,u,d){bg('#07304f','#0f6a80','#0a2350');g.fillStyle='rgba(160,255,240,.08)';for(let y=100;y<1500;y+=90)for(let x=60;x<W;x+=90)el2(x,y,4,4,'rgba(160,255,240,.16)');
 const k=eio(seg(t,T.here,T.here+.7));tf(540,560+sin(t*2)*16,1+.05*sin(t*4),sin(t*1.6)*.07,()=>{glow(0,0,480,'255,210,80',.45);const q=back(u/.4);g.scale(q,q);text('?',0,0,640,lin(0,-260,0,260,'#fff0a0','#ffb02e'),{st:'#7a2d6a',sw:34})});
 for(let i=0;i<7;i++){const a=t*.5+i*TAU/7;tf(540+cos(a)*410,560+sin(a)*300,.6+.2*sin(a),sin(t*2+i)*.3,()=>text('?',0,0,120,['#ff7a9c','#25d0c0','#b9c6ff'][i%3]))}
 // Forscherin
 rr(120,1290,840,500,40,'#062842');tf(540,1130+sin(t*3)*6,1.12,sin(t*2.4)*.05,()=>{path('M-200 420 C-200 180 -120 120 0 120 C120 120 200 180 200 420Z','#fffaf0');path('M-50 126 L0 230 L50 126Z','#25c9ba');g.fillStyle=rad(-40,-60,20,260,'#c98558','#a8643f','#7d4228');g.beginPath();g.ellipse(0,0,146,142,0,0,TAU);g.fill();path('M-160 10 C-190 -130 -90 -190 0 -186 C90 -190 190 -130 160 10 C130 -60 60 -96 0 -98 C-60 -96 -130 -60 -160 10Z','#2a1030');el2(0,-204,66,58,'#2a1030');face(0,8,1,t,{o:.95,lx:sin(t*2)*.8,ly:-.9*(1-k),b:.5,by:.5,m:k>.5?'grin':'flat',lid:'#8f5233'});g.strokeStyle='#ffd45c';g.lineWidth=10;for(const d of[-1,1]){g.beginPath();g.arc(d*62,8,58,0,TAU);g.stroke()}
  const w=sin(t*12)*12*(1-k);limb(150,260,270,200,lerp(190,240,k),lerp(-120,-150,k)+w,50,'#efeaf8');hand(lerp(180,240,k),lerp(-140,-180,k)+w,36,'#a8643f',-1.6)});rr(120,1500,840,40,10,'#25c9ba');
 iris(540,1000,seg(t,T.sw-.45,T.sw-.15),'#ff8fae',()=>offswitch(t,0))}
// ---------- 6 kein Schalter ----------
function offswitch(t,u){bg('#4a0f4e','#a32c7e','#ff7a6b');rays(540,900,1500,14,'rgba(255,220,180,.07)',t*.12);
 const pull=eo(seg(t,T.sw+.5,T.off)),br=t>T.off+.05,q=t-T.off-.05;
 tf(760,760,1,0,()=>{rr(-170,-330,340,560,50,lin(0,-330,0,230,'#ffe3c9','#f0a58a'));rr(-140,-300,280,500,36,'#5a1a60');text('ON',0,-230,76,'#7de07a');text('OFF',0,140,76,'#ff6b7a');rr(-26,-170,52,240,26,'#2d0b3a');if(!br)tf(0,-50,1,0,()=>{const a=lerp(-110,60,pull);limb(0,0,-20,a/2,-40,a,34,'#ffd45c');el2(-46,a,44,44,'#ff4f7b')});else{burst(0,-50,120*eo(q/.2)*(1-seg(q,.2,.5)),.5,9,'#fff3b0');limb(0,0,-6,-16,8,-30,34,'#ffd45c')}});
 const sh=shake(t,T.off,24,.4);brain(400+sh[0],980+sh[1]-(br?30*sin(c01(q/.35)*Math.PI):0),1.32,t,br?{o:1.12,m:'o',b:.7,by:.7,lx:.9,ly:-.5}:{o:.8,m:'teeth',b:-.5,lx:1,ly:-.3},{arms:[[-240,120],br?[250,-120]:[236,lerp(-250,-110,pull)]],r:br?0:.08*pull});
 if(br)tf(738+sh[0],800+sh[1]-30*sin(c01(q/.35)*Math.PI),1,.35+sin(t*5)*.06,()=>{limb(0,0,-20,-60,-20,-120,34,'#ffd45c');el2(-20,-130,44,44,'#ff4f7b')});
 if(br){tf(560,300,1,0,()=>label('no off switch',0,0,t,T.off+.1,{z:92,c:'#5a2ad0'}))}}
// ---------- 7 Schichtwechsel ----------
function shift(t,u){const k=eio(seg(t,T.day+.6,T.night+1.1));bg('#0c0a3a','#241a7a','#3a2a9c');g.save();g.globalAlpha=1-k;bg('#ff8a3c','#ffb95c','#c9447a');g.restore();
 // Leitstand
 for(let i=0;i<3;i++){const x=90+i*310;rr(x,300,280,330,26,'#1a1160');g.save();g.beginPath();g.roundRect(x+14,314,252,302,16);g.clip();g.fillStyle=lin(0,314,0,616,lerpc('#7fd8ff','#0d1550',k),lerpc('#fff0b0','#3a2f9e',k));g.fillRect(x,300,280,330);if(i===1){const y=460;el2(540-k*200,y+k*60,50*(1-k),50*(1-k),'#ffd84a');if(k>.3)moon(540,y,46*k)}else{g.strokeStyle=k>.5?'#8fa8ff':'#ff6b5a';g.lineWidth=10;g.beginPath();for(let q=0;q<=252;q+=6)g.lineTo(x+14+q,470+sin(q*lerp(.13,.05,k)+t*lerp(12,3,k))*lerp(80,34,k));g.stroke()}g.restore()}
 g.save();g.globalAlpha=k;stars(24,t,{y1:290});g.restore();text('BRAIN CONTROL',540,232,54,'#fff',{ls:6});
 rr(-20,1290,1120,700,0,lin(0,1290,0,1700,'#5a35b8','#2a1670'));rr(-20,1280,1120,26,0,'#8f6bff');for(let i=0;i<14;i++)el2(60+i*76,1360,16,16,(Math.floor(t*4+i*1.7)%3)?'#3a2380':['#ff6b7a','#ffd45c','#25d0c0'][i%3]);
 const a=seg(t,T.day+.2,T.night+.7),b=seg(t,T.night-.3,T.night+1);
 dayG(lerp(420,1380,ei(a)*.6+a*.4),1040,1.35,t,{m:a>.05?'laugh':'smile',o:a>.05?.9:.7,lx:.6},a>0&&a<1?1:0);
 nightG(lerp(-340,540,eo(b)),1040,1.35,t,{lx:b<1?.7:0},b>0&&b<1?1:0);
 if(t<T.day)label('shift change',540,735,t,T.shift+.75,{z:84,c:'#ff4f7b'});label('night shift',540,720,t,T.night+.25,{z:84,c:'#3f5bff'})}
const lerpc=(a,b,k)=>{const h=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],k))).join()})`};
// ---------- 8 Muskeln gehen aus (Körper senkrecht) ----------
function limp(t,u){bg('#0a0a38','#1b1a78','#2c1466');stars(40,t);const parts=[[T.one,'armL'],[T.one+.28,'armR'],[T.one+.56,'body'],[T.one+.9,'legL'],[T.one+1.15,'legR']],off=n=>eo(seg(t,parts.find(p=>p[1]===n)[0],parts.find(p=>p[1]===n)[0]+.3)),c=n=>lerpc('#ffb347','#3d4bb8',off(n)),C=(n,x,y,r)=>glow(x,y,r,'255,170,60',.55*(1-off(n)));
 tf(540,610+sin(t*3)*16,1.08+.03*u/3,sin(t*1.8)*.03,()=>{const dr=n=>off(n)*46;
  C('legL',-110,640,260);C('legR',110,640,260);limb(-62,400,-100,520,-118-dr('legL')*.6,690,92,c('legL'));limb(62,400,100,520,118+dr('legR')*.6,690,92,c('legR'));
  C('armL',-240,240,240);C('armR',240,240,240);limb(-110,140,-220,200,lerp(-280,-210,off('armL')),lerp(90,400,off('armL')),76,c('armL'));limb(110,140,220,200,lerp(280,210,off('armR')),lerp(90,400,off('armR')),76,c('armR'));
  C('body',0,240,320);rr(-130,90,260,350,100,c('body'));g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=9;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-80,180+i*64);g.quadraticCurveTo(0,206+i*64,80,180+i*64);g.stroke()}
  tf(0,-40,1,.1*off('body'),()=>head(t,{o:0,m:'sleep',b:.2,blink:false}))});zzz(720,420,t);
 nightG(870,1240,.62,t,{m:'smile',lx:-.8,ly:-.8},0);label('limp',540,215,t,T.limp,{z:104,c:'#3f5bff'})}
// ---------- 9 Fehlzündung ----------
function misfire(t,u){const m=t>T.mis,q=t-T.mis;bg('#1a0f5c','#3a1f94','#170a48');if(m)rays(540,900,1700,16,'rgba(214,255,70,.10)',t*.6);
 for(let i=0;i<12;i++){const x=80+(i%4)*300,y=330+Math.floor(i/4)*170;rr(x-60,y-50,120,100,20,'#120a3a');el2(x,y,26,26,m?(Math.floor(t*14+i)%2?'#ff4f5e':'#5c1430'):(Math.floor(t*7+i*1.7)%3?['#25d0c0','#4f6bff'][i%2]:'#2a1f6a'))}if(!m){const z=1+.16*c01(u/3);g.translate(540,1080);g.scale(z,z);g.translate(-540,-1080)}
 rr(-20,1320,1120,700,0,'#2a1670');rr(-20,1310,1120,24,0,'#8f6bff');const s=m?shake(t,T.mis,40,.6):[0,0];g.translate(s[0],s[1]);
 dayG(170+30*c01(u/2),1150,.78,t,{o:m?1.1:.6,m:m?'o':'smile',lx:.8,b:m?.8:0,by:m?.6:0},m?0:.9);nightG(910-30*c01(u/2),1150,.78,t,{o:m?1.05:.5,m:m?'o':'smile',lx:-.8,b:m?.8:0,by:m?.6:0},m?0:.9);
 const k=t>T.sig?back((t-T.sig)/.35):0;rr(420,1180,240,140,30,'#ff4f7b');rr(440,1150,200,50,20,'#ffd45c');if(k>0){if(m)burst(540,900,520*eo(q/.25)*(1-.25*seg(q,.3,.9)),.55,13,'#ff4f7b',t*.3);if(m)burst(540,900,400*eo(q/.2)*(1-.25*seg(q,.3,.9)),.6,11,'#fff3b0',-t*.4);zap(540,lerp(1190,900,k)-(m?0:0),(m?1.5+.1*sin(t*30):1.05)*c01(k+.2),t,m?{m:'laugh',o:1.15,b:-.6}:{m:'flat',o:.6,b:0},m?sin(t*20)*.12:0,m?1:0)}}
// ---------- 10 Hirnstamm ----------
function stem(t,u){bg('#06213f','#0f4f7a','#1a1260');for(let i=0;i<26;i++)el2(rnd(i)*W,(rnd(i+3)*H-t*40*(.3+rnd(i)))%H+(0),6+rnd(i)*10,6+rnd(i)*10,'rgba(120,230,255,.12)');
 const z=lerp(.95,1.24,eio(seg(t,T.deep+.2,T.deep+1.3)));g.translate(540,930);g.scale(z,z);g.translate(-540,-lerp(850,900,eio(seg(t,T.deep+.2,T.deep+1.3))));
 // Kopfprofil
 path('M330 2300 L340 1240 C230 1160 190 1010 200 860 C214 610 420 450 640 470 C850 490 960 640 950 800 C948 850 990 910 1010 950 C1020 976 990 986 966 990 C972 1030 966 1050 950 1060 C960 1090 950 1110 934 1120 C930 1180 900 1210 840 1206 C790 1204 760 1220 750 1260 L760 2300Z',lin(200,480,980,1300,'#2a86b8','#1a4f94','#241a70'));
 path('M330 860 C300 700 440 590 590 596 C760 600 850 700 830 820 C826 900 760 930 690 930 C640 990 520 1000 460 960 C390 970 340 930 330 860Z',rad(540,740,40,380,'#ffc2cf','#ff8fae','#d9527f'));for(const p of['M380 820 C430 780 470 820 450 870','M480 660 C540 640 570 700 530 740','M640 640 C700 650 710 710 670 740','M760 760 C710 760 700 820 740 850','M560 830 C610 800 650 840 620 890'])path(p,null,'rgba(172,42,98,.6)',14);
 const p=.5+.5*sin(t*9);glow(600,1060,300,'214,255,70',.45+.4*p);path('M550 950 C560 1020 570 1080 566 1180 C566 1300 570 1400 570 2300 L650 2300 C650 1380 650 1260 652 1180 C654 1080 670 1020 680 950Z',lin(0,950,0,1900,'#f4ff8a','#b8e800','#6aa84a'));
 zap(612,1070+sin(t*8)*8,.42,t,{m:t>T.jump?'laugh':'grin'},0,.4);g.setTransform(1,0,0,1,0,0);if(t<T.jump-.2)label('brain stem',540,250,t,T.deep+.75,{z:88,c:'#6f9c00'});
 // Schreck: Springteufel
 const k=el(seg(t,T.jump,T.jump+.6));if(t>T.jump){const o=1-seg(t,T.shoot-.25,T.shoot-.1);tf(215,1190,o*.95,0,()=>{for(let i=0;i<7;i++)limb(-50,-i*34*k,0,-i*34*k-26,50,-i*34*k-34,14,'#d7def8');tf(0,-300*k,.72,sin(t*20)*.1*(1-seg(t,T.jump,T.jump+1)),()=>{el2(0,0,140,136,rad(-40,-50,10,260,'#ffa0c0','#ff4f7b','#b02060'));path('M-110 -90 L-60 -250 L0 -130 L70 -250 L112 -88Z','#ffd45c');face(0,0,1,t,{m:'laugh',b:-.4})});rr(-120,0,240,190,24,lin(0,0,0,190,'#8f6bff','#4a2590'));star4(0,95,60,1,'#ffd45c')})}}
// ---------- 11 Rutsche ins Bein ----------
function tunnel(t,u,d){bg('#5a0f3a','#b02a4e','#ff6b4a');const v=t*2400;for(const s of[-1,1])for(let i=-1;i<11;i++){const y=((i*210-v*.5)%2310+2310)%2310-200;el2(540+s*560,y,190,130,s*i%2?'#8a1c48':'#c43a58',s*.3)}
 path(tube(t),lin(200,0,880,0,'#7a48ff','#3a1fa8','#7a48ff'),'#c9b8ff',14);lines(-t+99,18,'rgba(230,255,140,.5)');
 for(let i=0;i<5;i++){const y=((i*460-v*.8)%2300+2300)%2300-200;g.strokeStyle='rgba(214,255,70,.55)';g.lineWidth=22;g.lineJoin='round';g.beginPath();g.moveTo(420,y);g.lineTo(540,y+90);g.lineTo(660,y);g.stroke()}
 const y=lerp(330,1050,eio(u/Math.max(.3,d)));for(let i=1;i<7;i++){g.globalAlpha=.34-.05*i;burst(540+sin((t-i*.03)*14)*70,y-i*85,(150-i*14)*1.2,.6,9,'#e9ff6a',t*9+i)}g.globalAlpha=1;zap(540+sin(t*14)*70,y,1.35,t,{m:'laugh',o:1.1,ly:1},Math.PI*.0+sin(t*14)*.18)}
const tube=t=>{let a='M',b='';for(let y=-40;y<=1960;y+=100){const o=sin(y*.006+t*7)*34;a+=`${240+o} ${y} L`;b=`L${840+o} ${y} `+b}return a.slice(0,-1)+b+'Z'};
// ---------- 12 BAM ----------
function kick(t,u){const s=shake(t,T.bam,60,.5),k=el(c01(u/.45));bg('#2a0a5a','#7a1f94','#ff4f5e');rays(620,720,1800,18,'rgba(255,240,150,.18)',t*.5);g.save();g.translate(s[0],s[1]+40);const z=1.02+.05*u;g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
 bedFront(t);burst(700,640,430*k,.62,14,'#ff9d2e',.1);burst(700,640,330*k,.62,12,'#fff3b0',-.1);
 // Bein schießt hoch
 limb(560,1060,600,860,lerp(760,700,k),lerp(1050,760,k),110,ST);limb(lerp(760,700,k),lerp(1050,760,k),lerp(800,706,k),lerp(1040,690,k),lerp(860,712,k),lerp(1040,650,k),84,SKIN);tf(lerp(900,740,k),lerp(1030,595,k),1.5,-1.15+.12*sin(t*40)*(1-c01(u/.8)),()=>{rr(-40,-34,140,68,34,SKIN);for(let i=0;i<4;i++)el2(104,-24+i*16,15,10,'#ffd2aa')});
 tf(300,900-60*k,1,-.1,()=>head(t,{o:1.15,m:'scream',b:.9,by:.8,lx:.7,ly:-.4,blink:false}));tf(0,0,1,0,()=>duvet(1010,t,-30));g.restore();
 tf(440+s[0],270+s[1],(k*.9+.1)*(1+.03*sin(t*30)),-.08,()=>text('BAM!',0,0,250,'#fff',{st:'#ff2d5e',sw:60}));}
// ---------- 13 Warum Fallen ----------
function why(t,u){if(t<T.idea-.1){bg('#0f0a48','#4a24a0','#ff7a6b');stars(40,t,{drift:-200*t});clouds(t,500,'rgba(255,190,200,.2)');glow(540,850,560,'255,190,140',.35);tf(540,900+sin(t*3)*30,1.05,t*.9,()=>faller(t*.6,1,{m:'o',by:.7}));text('?',870,420+sin(t*3)*16,300,'#ffd84a',{st:'#5a1a60',sw:30});return}
 const c=t>T.catch-.05,th=eo(seg(t,T.thinks-.1,T.thinks+.25));
 if(!c){bg('#1a1260','#3a2a9c','#8a3aa0');stars(30,t,{y1:700});bedFront(t);tf(300,930+sin(t*1.7)*6,.94,-.16,()=>head(t,{o:0,m:'sleep',b:.2}));duvet(1010,t);
  brain(690,790-10*sin(t*3),.95,t,th>.4?{o:1.15,m:'o',b:.9,by:.8,ly:.7,lx:-.6,blink:false}:{o:.8,m:'flat',b:.3,ly:1,lx:-.5},{arms:th>.4?[[-220,-150+sin(t*24)*12],[220,-150-sin(t*24)*12]]:[[-190,130],[190,130]]});
  if(th>0)tf(390,430,th,0,()=>{for(const[x,y,r]of[[120,240,34],[70,190,52]])el2(x,y,r,r,'#fff');rr(-310,-230,640,400,170,'#fff');g.save();g.beginPath();g.roundRect(-290,-210,600,360,150);g.clip();g.fillStyle=lin(0,-210,0,150,'#5a2aa8','#ff7a7d');g.fillRect(-300,-220,620,380);path('M-300 -100 L-150 -90 L-180 30 L-130 160 L-300 160Z','#2a1260');for(let i=0;i<7;i++){const y=160-((t*900+i*97)%420);limb(-90+i*60,y,-90+i*60,y+30,-90+i*60,y+70,6,'rgba(255,255,255,.5)')}tf(60,-6+sin(t*7)*10,.42,-.4,()=>faller(t));g.restore()});return}
 // fangen
 const q=t-T.catch+.05,k=eio(q/.5);bg('#120a45','#5a2aa8','#ff6f7d');stars(40,t,{drift:-500*t});clouds(t,1300*(1-.7*k),'rgba(255,190,200,.22)');lines(t,14,`rgba(255,255,255,${.35*(1-k)})`);
 const y=lerp(-260,700,k)+20*sin(t*6);brain(540,1130+(k>.9?16*el(seg(q,.45,1)):0),1.5,t,{o:1.05,m:k>.9?'grin':'teeth',b:k>.9?.3:-.4,ly:-1},{arms:[[-250,-190],[250,-190]]});
 tf(540,y,1.05,lerp(-1.2,-Math.PI/2+.1,k),()=>faller(k>.95?t*.2:t,1,k>.95?{o:1,m:'o',by:.4}:{}));for(const d of[-1,1])hand(540+d*300,860,48,'#ff8fae',-1.57)}
// ---------- 14 Kaffee, Stress, wenig Schlaf ----------
function trio(t,u){bg('#0b3a4a','#0f8a86','#f0b04a');rays(540,900,1700,14,'rgba(255,255,255,.05)',t*.2);const w=t>T.worse?1+.05*sin(t*34):1;
 const pop=(t0,x,y,f)=>{const k=back((t-t0)/.35);if(t>t0)tf(x,y+sin(t*4+y)*8,k*w,sin(t*3+x)*.04,f)};
 pop(T.cof-.05,300,440,()=>{glow(0,0,340,'255,200,120',.4);g.strokeStyle='#f5ede0';g.lineWidth=36;g.beginPath();g.arc(170,10,66,-1.3,1.3);g.stroke();path('M-170 -120 H170 L140 130 C130 170 90 180 0 180 C-90 180 -130 170 -140 130Z',lin(-170,0,170,0,'#fff','#e6d9f5'));el2(0,-120,170,40,'#e6d9f5');el2(0,-116,146,28,'#6b2f1c');for(let i=0;i<3;i++)path(`M${-70+i*70} -160 q${26*sin(t*4+i)} -40 0 -80 q${-26*sin(t*4+i)} -30 0 -60`,null,'rgba(255,255,255,.45)',14);face(0,-8,1.05,t,{o:1.2,m:'teeth',b:.5,by:.5,lx:sin(t*30)*.2,blink:false})});
 pop(T.str-.05,770,800,()=>{glow(0,0,340,'160,120,255',.4);const c=lin(0,-150,0,150,'#8f86d8','#4a3f94');for(const[a,b,r]of[[-130,30,92],[-50,-60,120],[70,-50,112],[150,40,84]])el2(a,b,r,r,c);rr(-200,10,420,120,60,c);if(Math.sin(t*17)>-.3)path('M-30 130 L30 130 L0 190 L50 190 L-40 300 L-14 220 L-60 220Z','#ffe34a');face(0,10,1.05,t,{o:.8,m:'teeth',b:-1,lid:'#5a4faa'})});
 pop(T.lit-.05,310,1170,()=>{glow(0,0,340,'255,110,120',.4);const r=t>T.worse?sin(t*50)*.1:0;g.rotate(r);limb(-90,130,-110,160,-126,190,30,'#a32048');limb(90,130,110,160,126,190,30,'#a32048');el2(-100,-140,66,50,'#ffd45c',-.6);el2(100,-140,66,50,'#ffd45c',.6);el2(0,0,176,176,rad(-50,-60,20,330,'#ff9a9a','#ff4f5e','#b0203c'));el2(0,0,140,140,'#fffaf0');face(0,-6,.92,t,{o:.42,m:'flat',b:.4,lid:'#d9c8e8',cheek:'rgba(140,80,190,.4)'})});
 label('coffee',770,440,t,T.cof,{z:84,c:'#a34a1c'});label('stress',330,800,t,T.str,{z:84,c:'#5a3fd0'});label('no sleep',730,1170,t,T.lit+.1,{z:84,c:'#e0305a'})}
// ---------- 15 harmlos ----------
function calm(t,u){const f=eio(seg(t,T.isnt-.35,T.isnt+.1)),r=t>T.just-.1;
 if(!r){const z=1.12+.03*u;g.translate(400,900);g.scale(z,z);g.translate(-400,-900);room(t);bedFront(t);tf(300,930+sin(t*1.7)*6,.94,-.16,()=>head(t,{o:0,m:'smile',b:.1}));duvet(1010,t);zzz(400,740,t);return}
 // Gehirn als Held an der Klippe, die sich in eine Bettdecke auflöst
 bg('#140c4c','#45269c','#ff8f7a');stars(50,t,{y1:1000});moon(800,340,100);const y=1190;
 g.save();g.globalAlpha=1-f;path(`M-20 ${y} L700 ${y-10} L660 ${y+90} L740 ${y+210} L640 ${y+400} L690 2000 L-20 2000Z`,lin(0,y,700,y+500,'#8a3fb0','#241058'));path(`M-20 ${y} L700 ${y-10} L680 ${y+36} L-20 ${y+50}Z`,'#ff9db0');clouds(t*.2+3,200,'rgba(255,190,200,.18)',4);g.restore();
 g.save();g.globalAlpha=f;path(`M-20 ${y+20} C200 ${y-60} 420 ${y+30} 620 ${y-20} C800 ${y-60} 960 ${y+10} 1100 ${y-20} L1100 2000 L-20 2000Z`,lin(0,y,0,1900,'#ff9a6b','#f0567a','#a32c7e'));g.strokeStyle='rgba(255,230,200,.35)';g.lineWidth=12;for(let i=0;i<5;i++){g.beginPath();g.moveTo(80+i*230,y+10);g.quadraticCurveTo(30+i*250,y+300,100+i*230,2000);g.stroke()}g.restore();
 // Umhang
 tf(360,900,1,0,()=>{path(`M-90 -90 C-260 ${-20+sin(t*6)*30} -330 ${120+sin(t*6+1)*40} -350 ${270+sin(t*6+2)*40} C-240 ${230+sin(t*6+3)*30} -120 260 20 230 L100 -80Z`,lin(-350,0,0,0,'#c9203c','#ff4f5e'))});
 brain(400,930,1.25,t,{o:1,m:f>.6?'grin':'smile',b:f>.6?.4:-.3,lx:.9,ly:.1},{arms:[[-190,120],[270,-30]]});
 const c=eo(seg(t,T.just,T.just+.4));tf(800,lerp(1000,920,c)+lerp(0,170,f),.72,lerp(.5,1.45,f)-.2*0,()=>faller(t*(1-f)*.6,1,f>.5?{o:0,m:'smile',by:0,b:0}:{o:1.05,m:'o'}));if(f<.95)hand(735,895+20*c,40,'#ff8fae',.3);if(f>.7)zzz(860,900,t)}
// ---------- 16 Schluss ----------
function outro(t,u){bg('#3a0f6a','#a32c8e','#ff8a5c');rays(540,760,1700,16,'rgba(255,240,200,.09)',t*.25);
 const k=back(u/.45);tf(540,520,k*(1+.03*sin(t*6)),sin(t*2)*.05,()=>{path('M-60 210 L0 330 L70 210Z','#fff');rr(-330,-220,660,450,110,'#fff');text('?',0,16,380,lin(0,-150,0,170,'#ff4f7b','#8a3ff0'))});
 dayG(190,1120,.86,t,{m:'laugh',lx:.5,ly:-.8});nightG(890,1130,.86,t,{o:.7,m:'smile',lx:-.5,ly:-.8});brain(540,1130+Math.abs(sin(t*6))*-20,1.02,t,{m:'grin',ly:-.7,o:1},{arms:[[-190,-170+sin(t*9)*16],[190,-170-sin(t*9)*16]]});tf(870,400+sin(t*5)*18,1,0,()=>zap(0,0,.5,t,{m:'laugh',lx:-.7}))}
