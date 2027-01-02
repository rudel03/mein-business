/* The fuse board drawing. One scene, drawn on canvas, that follows the scroll position.
   Proportions are close to real life: 3.4 units = 1 mm, one module = 60 units (17.5 mm).
   T runs from 0 to 5:
   0 as found · 1 cables dressed and clipped · 2 connections · 3 closed up · 4 labelled · 5 tested and on */
(function(){
'use strict';
var M=60,X0=260,YD=930,DH=270,CU={x:190,y:760,w:860,h:640},END=800,N=120,ROWS=[.1,.255,.41,.565,.72,.875];
var CIRCUITS=[
  {n:['Cooker'],r:'B32',w:46},{n:['Kitchen','sockets'],r:'B32',w:40},
  {n:['Lounge','sockets'],r:'B20',w:34},{n:['Bedroom','sockets'],r:'B20',w:34},
  {n:['Boiler'],r:'B6',w:28},{n:['Smoke','alarms'],r:'B6',w:28},
  {n:['Lounge','lights'],r:'B6',w:28},{n:['Bedroom','lights'],r:'B6',w:28}];
var LOOSE=[
  [[930,-140],[900,110],[770,300],[560,400],[405,540],[400,690],[455,790]],
  [[690,-140],[700,90],[820,290],[985,450],[900,610],[640,640],[515,710],[532,820]],
  [[1010,-140],[1020,180],[1105,430],[1135,700],[1040,905],[840,880],[700,735],[612,690],[590,775]],
  [[760,-140],[735,190],[560,370],[330,420],[245,560],[370,690],[560,650],[645,735],[652,812]],
  [[1075,-140],[1050,80],[900,240],[700,300],[630,455],[752,600],[742,705],[712,792]],
  [[630,-140],[640,50],[545,225],[590,420],[815,520],[868,655],[778,735],[772,826]],
  [[970,-140],[985,190],[1110,320],[1085,520],[905,560],[838,695],[832,782]],
  [[820,-140],[840,100],[955,290],[1040,380],[1010,565],[925,680],[892,806]]];
var DEAD=[[480,-140],[470,120],[385,330],[300,560],[150,720],[95,930],[150,1090]];
var ORDER=[3,0,5,4,7,1,6,2];

function clamp(x){return x<0?0:x>1?1:x}
function span(t,a,b){return clamp((t-a)/(b-a))}
function ease(x){return x*x*(3-2*x)}
function lerp(a,b,k){return a+(b-a)*k}
function rnd(i){var x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}
function mx(i){return X0+3*M+M/2+i*M}

/* smooth curve through points, resampled to n equal steps */
function curve(p,n){
  var d=[],i,k,t,a,b,c,e,L=0;
  for(i=0;i<p.length-1;i++){a=p[i-1]||p[i];b=p[i];c=p[i+1];e=p[i+2]||c;
    for(k=0;k<24;k++){t=k/24;d.push([0,1].map(function(j){return .5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-e[j])*t*t+(3*b[j]-a[j]-3*c[j]+e[j])*t*t*t)}))}}
  d.push(p[p.length-1]);
  var s=[0];for(i=1;i<d.length;i++){L+=Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]);s.push(L)}
  var o=[];k=0;for(i=0;i<n;i++){var q=L*i/(n-1);while(k<s.length-2&&s[k+1]<q)k++;t=(q-s[k])/((s[k+1]-s[k])||1);o.push([lerp(d[k][0],d[k+1][0],t),lerp(d[k][1],d[k+1][1],t)])}
  return o;
}
/* the dressed run: parallel cables share one centre line, so every bend is concentric */
var R=400,Y1=20,GX=mx(3.5),TX=GX+2*R*(1-Math.SQRT1_2),L1=Y1+140,LA=R*Math.PI/4,L3=END-(Y1+2*R*Math.SQRT1_2),LT=L1+2*LA+L3;
function run(u,d){
  var s=u*LT,a,cx,cy;
  if(s<L1)return [TX+d,-140+s,0];
  s-=L1;
  if(s<LA){a=s/R;return [TX-R+(R+d)*Math.cos(a),Y1+(R+d)*Math.sin(a),a]}
  s-=LA;cx=TX-R+2*R*Math.SQRT1_2;cy=Y1+2*R*Math.SQRT1_2;
  if(s<LA){a=Math.PI/4-s/R;return [cx-(R-d)*Math.cos(a),cy-(R-d)*Math.sin(a),a]}
  return [GX+d,cy+s-LA,0];
}
var A=LOOSE.map(function(p){return curve(p,N)}),B=CIRCUITS.map(function(c,i){var o=[];for(var k=0;k<N;k++)o.push(run(k/(N-1),mx(i)-GX));return o}),DEADP=curve(DEAD,N);

/* ---------- drawing kit, shared with the detail drawings ---------- */
function Kit(c){
  var k={c:c,quick:false,view:null};
  /* leave out what is off screen, and use fewer points while the page is moving on a slow phone */
  function thin(p){
    var v=k.view,n=p.length,a=0,z=n-1,i,o,s=k.quick?3:1;if(n<40)return p;
    if(v){while(a<z&&out(p[a],v))a++;while(z>a&&out(p[z],v))z--;if(a===z)return null;a=Math.max(0,a-2);z=Math.min(n-1,z+2)}
    if(!a&&z===n-1&&s===1)return p;
    for(o=[],i=a;i<z;i+=s)o.push(p[i]);o.push(p[z]);return o;
  }
  function out(q,v){return q[0]<v[0]||q[0]>v[2]||q[1]<v[1]||q[1]>v[3]}
  k.line=function(p,w,col,cap){
    if(p.length>39&&!(p=thin(p)))return;
    c.beginPath();c.moveTo(p[0][0],p[0][1]);
    for(var i=1;i<p.length-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);
    c.lineTo(p[p.length-1][0],p[p.length-1][1]);
    c.lineWidth=w;c.strokeStyle=col;c.lineCap=cap||'butt';c.lineJoin='round';c.stroke();
  };
  k.off=function(x,y,f){c.save();c.translate(x,y);f();c.restore()};
  k.cable=function(p,w,lift,old){
    lift=lift==null?1:lift;
    if(!(p=thin(p)))return;
    k.off(3+5*lift,5+9*lift,function(){if(k.quick)k.line(p,w*.96,'rgba(8,26,20,.21)');else{k.line(p,w*1.08,'rgba(8,26,20,.13)');k.line(p,w*.8,'rgba(8,26,20,.15)')}});
    k.line(p,w,old?'#6F746C':'#878E89');k.line(p,w*.9,old?'#9DA197':'#BBC1BC');
    k.off(-w*.1,-w*.05,function(){k.line(p,w*.54,old?'#ADB1A7':'#D0D5D1')});
    k.off(-w*.2,-w*.09,function(){k.line(p,w*.13,old?'#C3C6BC':'#EDF0ED')});
  };
  k.CORE={brown:['#4A2814','#7C4826','#A9704A'],blue:['#0F4468','#1F76B4','#63A9DA'],earth:['#1C5A2C','#2F8C45','#F2D61F'],red:['#6B1414','#B02A25','#DB6A60'],black:['#101312','#2A2F2D','#5C6461']};
  k.core=function(p,name,w){
    var q=k.CORE[name];
    k.off(2.5,4.5,function(){k.line(p,w*1.05,'rgba(8,26,20,.2)')});
    k.line(p,w,q[0]);k.line(p,w*.84,q[1]);
    if(name==='earth')k.line(p,w*.34,q[2]);else k.off(-w*.17,-w*.06,function(){k.line(p,w*.2,q[2])});
  };
  k.copper=function(p,w){k.line(p,w,'#7A3F18');k.line(p,w*.8,'#CB7E45');k.off(-w*.15,0,function(){k.line(p,w*.22,'#F2BE91')})};
  k.box=function(x,y,w,h,r,col,edge,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(col){c.fillStyle=col;c.fill()}if(edge){c.lineWidth=lw||1.5;c.strokeStyle=edge;c.stroke()}};
  k.grad=function(x0,y0,x1,y1,s){var g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(function(q,i){g.addColorStop(Array.isArray(q)?q[0]:i/(s.length-1),Array.isArray(q)?q[1]:q)});return g};
  k.screw=function(x,y,r,a,paint,plain){
    c.save();c.translate(x,y);
    c.beginPath();c.arc(r*.14,r*.24,r*1.06,0,7);c.fillStyle='rgba(8,26,20,.28)';c.fill();
    c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=k.grad(-r,-r,r,r,['#F4F6F4','#B4BBB6','#8A928D']);c.fill();c.lineWidth=r*.09;c.strokeStyle='#6D7570';c.stroke();
    c.save();c.rotate(a);c.fillStyle='#434A46';c.beginPath();c.roundRect(-r*.12,-r*.74,r*.24,r*1.48,r*.06);c.fill();
    if(!plain){c.beginPath();c.roundRect(-r*.46,-r*.12,r*.92,r*.24,r*.06);c.fill()}
    c.restore();
    if(paint>0){c.save();c.rotate(a+.5);c.globalAlpha=paint;c.fillStyle='#F2D61F';c.beginPath();c.roundRect(-r*.13,-r*1.35,r*.26,r*1.15,r*.1);c.fill();c.restore()}
    c.restore();
  };
  /* steel clip: saddle over the cable, one screw at the side */
  k.clip=function(x,y,a,w,s){
    if(s<=0)return;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
    c.beginPath();c.roundRect(-w/2-4+2,-7+4,w+21,15,4);c.fillStyle='rgba(8,26,20,.25)';c.fill();
    c.beginPath();c.roundRect(-w/2-4,-7.5,w+21,15,4);c.fillStyle=k.grad(-w/2,0,w/2+17,0,['#8B938E','#EEF1EE','#B9C0BB','#DDE2DE','#949C97']);c.fill();c.lineWidth=1;c.strokeStyle='#737B76';c.stroke();
    k.screw(w/2+9,0,4.6,rnd(x+y)*3,0);
    c.restore();
  };
  k.text=function(t,x,y,size,col,o){o=o||{};c.font=(o.weight||600)+' '+size+'px "National Park",Arial,sans-serif';c.textAlign=o.align||'center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y,o.max)};
  /* rcbo: y is the top of the device */
  k.rcbo=function(x,y,rate,on,scr,paint,seed){
    var h=DH,l=x-M/2+1.5,w=M-3;
    k.box(l+3,y+5,w,h,4,'rgba(8,26,20,.16)');
    k.box(l,y,w,h,4,k.grad(l,0,l+w,0,['#DDE1DD','#F6F8F6',[.8,'#EEF1EE'],'#CDD3CE']),'#A7AFAA',1.2);
    k.box(l+6,y-1,w*.36,13,2,'#39403C');k.box(l+w-6-w*.36,y-1,w*.36,13,2,'#39403C');
    k.screw(x-14,y+36,9.5,scr+seed*2.1,paint);k.screw(x+14,y+36,9.5,scr+seed*3.7+1,paint);
    k.box(l+1,y+68,w-2,144,3,k.grad(0,y+68,0,y+212,['#FFFFFF','#F3F5F3','#E3E7E4']),'#B9C0BB',1.2);
    k.text(rate,x,y+87,15,'#20302B',{weight:700});
    k.box(x-16,y+103,32,58,3,'#CBD1CD','#A7AFAA',1);
    var ty=lerp(y+133,y+107,on);
    k.box(x-13,ty+2,26,26,3,'rgba(8,26,20,.25)');
    k.box(x-13,ty,26,24,3,k.grad(0,ty,0,ty+24,['#4B5551','#252D2A']),'#161C1A',1);
    c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x-10,ty+(on>.5?18:3),20,2.5);
    k.box(x-9,y+167,18,8,2,on>.5?'#C8372D':'#2F8C45');
    k.box(x-10,y+181,20,20,4,'#E9ECE9','#959D98',1.2);k.text('T',x,y+192,12,'#20302B',{weight:700});
    k.screw(x,y+h-24,9,seed*5,0);
  };
  k.mainSwitch=function(x,y,on){
    var w=M*2-3,l=x-w/2,h=DH;
    k.box(l+3,y+5,w,h,4,'rgba(8,26,20,.16)');k.box(l,y,w,h,4,k.grad(l,0,l+w,0,['#DDE1DD','#F6F8F6',[.9,'#EEF1EE'],'#CDD3CE']),'#A7AFAA',1.2);
    k.screw(x-28,y+36,12,.4,0);k.screw(x+28,y+36,12,1.9,0);
    k.box(l+1,y+68,w-2,144,3,k.grad(0,y+68,0,y+212,['#FFFFFF','#F3F5F3','#E3E7E4']),'#B9C0BB',1.2);
    k.text('100A',x,y+87,15,'#20302B',{weight:700});
    k.box(x-36,y+103,72,66,3,'#CBD1CD','#A7AFAA',1);var ty=lerp(y+135,y+107,on);
    k.box(x-32,ty+2,64,30,3,'rgba(8,26,20,.25)');k.box(x-32,ty,64,28,3,k.grad(0,ty,0,ty+28,['#D9473C','#A4261D']),'#7B1A13',1);
    k.text(on>.5?'ON':'OFF',x,y+190,14,'#20302B',{weight:700});
    k.screw(x-28,y+h-26,12,2.4,0);k.screw(x+28,y+h-26,12,.9,0);
  };
  k.spd=function(x,y){
    var l=x-M/2+1.5,w=M-3,h=DH;
    k.box(l+3,y+5,w,h,4,'rgba(8,26,20,.16)');k.box(l,y,w,h,4,k.grad(l,0,l+w,0,['#DDE1DD','#F6F8F6',[.8,'#EEF1EE'],'#CDD3CE']),'#A7AFAA',1.2);
    k.screw(x,y+36,9.5,1.2,0);k.box(l+1,y+68,w-2,144,3,'#F7F9F7','#B9C0BB',1.2);k.text('SPD',x,y+90,14,'#20302B',{weight:700});
    k.box(x-14,y+112,28,40,3,'#2F8C45','#1C5A2C',1);k.screw(x,y+h-24,9,2,0);
  };
  k.curve=curve;k.lerp=lerp;k.rnd=rnd;k.M=M;
  return k;
}

/* ---------- wall: painted brick, drawn once ---------- */
var wallC;
function wall(){
  if(wallC)return wallC;
  var w=document.createElement('canvas');w.width=840;w.height=584;var c=w.getContext('2d'),r,i,x,bw=210,bh=73;
  c.fillStyle='#EEF2EF';c.fillRect(0,0,840,584);
  for(r=0;r<8;r++)for(i=-1;i<5;i++){
    x=i*bw+(r%2?bw/2:0);var s=rnd(r*9+((i+4)%4)*3+(r%2)),v=Math.round(238+s*8);
    c.fillStyle='rgb('+(v-1)+','+(v+2)+','+(v-1)+')';c.beginPath();c.roundRect(x+4,r*bh+4,bw-8,bh-8,7);c.fill();
    c.fillStyle='rgba(20,60,48,.055)';c.fillRect(x+7,r*bh+bh-7,bw-12,3.5);c.fillRect(x+bw-7,r*bh+8,3,bh-15);
    c.fillStyle='rgba(255,255,255,.75)';c.fillRect(x+8,r*bh+4.5,bw-16,2);
    for(var j=0;j<9;j++){c.fillStyle='rgba(20,60,48,'+(.02+rnd(r*31+i*7+j)*.035)+')';c.beginPath();c.ellipse(x+14+rnd(r+i*5+j*3)*(bw-28),r*bh+12+rnd(j*7+r*3+i)*(bh-24),2+rnd(j+i)*7,1.5+rnd(j*2+r)*3,0,0,7);c.fill()}
  }
  return wallC=w;
}

/* ---------- the scene ---------- */
function scene(c,T,o){
  /* o: {time, sway, light 0..1, brand, phone} */
  var k=Kit(c),i,j,p1=T,light=o.light;k.quick=!!o.quick;k.view=o.view||null;
  var pat=c.createPattern(wall(),'repeat');c.fillStyle=pat;c.fillRect(-900,-900,3100,3300);

  /* pendant */
  c.save();
  if(light>0){var g=c.createRadialGradient(300,395,10,300,395,620);g.addColorStop(0,'rgba(255,226,150,'+.95*light+')');g.addColorStop(.12,'rgba(255,233,175,'+.55*light+')');g.addColorStop(1,'rgba(255,240,205,0)');c.fillStyle=g;c.fillRect(-400,-300,1400,1400)}
  k.off(16,22,function(){k.line([[300,-900],[300,290]],7,'rgba(8,26,20,.10)')});
  k.line([[300,-900],[300,290]],7,'#C9CFCB');k.line([[299,-900],[299,290]],2.4,'#F3F5F3');
  k.box(281,284,38,54,7,k.grad(281,0,319,0,['#D5DAD6','#FFFFFF','#CBD1CD']),'#A7AFAA',1.2);k.box(277,324,46,14,4,'#F4F6F4','#A7AFAA',1.2);
  c.beginPath();c.moveTo(288,338);c.bezierCurveTo(286,362,262,374,262,402);c.arc(300,402,38,Math.PI,0,true);c.bezierCurveTo(338,374,314,362,312,338);c.closePath();
  c.fillStyle=light>0?'rgba(255,'+Math.round(lerp(238,232,light))+','+Math.round(lerp(232,165,light))+',1)':'rgba(226,234,229,.9)';c.fill();c.lineWidth=1.5;c.strokeStyle=light>.5?'#E9C46A':'#A7AFAA';c.stroke();
  c.lineWidth=3;c.strokeStyle=light>.5?'#FFFDF2':'#9AA39D';c.beginPath();c.moveTo(292,352);c.lineTo(286,408);c.lineTo(296,392);c.lineTo(304,408);c.lineTo(314,392);c.lineTo(308,352);c.stroke();
  c.restore();

  /* enclosure, cover off */
  var x=CU.x,y=CU.y,w=CU.w,h=CU.h;
  k.box(x+14,y+20,w,h,12,'rgba(8,26,20,.14)');k.box(x+6,y+9,w,h,12,'rgba(8,26,20,.16)');
  k.box(x,y,w,h,10,k.grad(x,y,x,y+h,['#FFFFFF','#EDF0ED']),'#AEB6B1',1.5);
  k.box(x+14,y+14,w-28,h-28,5,k.grad(0,y,0,y+h,['#C6CDC8',[.09,'#D9DEDA'],'#E3E7E4']),'#A7AFAA',1.5);
  c.fillStyle=k.grad(x+14,0,x+40,0,['rgba(8,26,20,.14)','rgba(8,26,20,0)']);c.fillRect(x+14,y+14,26,h-28);
  /* cable entry: ragged knockout becomes eight grommets */
  var tidy=span(p1,.15,.95),gr=span(p1,.62,.9);
  c.fillStyle='#2A322F';c.globalAlpha=1-gr;
  c.beginPath();c.moveTo(408,y-1);[[430,2],[450,-1],[560,1],[612,-2],[790,2],[914,-1],[926,0],[922,15],[905,13],[840,16],[700,13],[580,17],[470,14],[415,16]].forEach(function(q){c.lineTo(q[0],y+q[1])});c.closePath();c.fill();c.globalAlpha=1;
  /* rail and earth bar */
  k.box(x+30,YD+118,w-60,34,2,k.grad(0,YD+118,0,YD+152,['#9AA39D','#E6EAE7',[.55,'#C4CBC6'],'#8A928D']),'#78817B',1);
  for(i=0;i<12;i++)k.box(x+52+i*68,YD+129,34,11,5,'#7F8883');
  k.box(214,846,706,26,4,k.grad(0,846,0,872,['#8F6A1E','#E8C766',[.45,'#D0A741'],'#94701F']),'#6F5213',1.2);
  for(i=0;i<8;i++)k.screw(mx(i),859,8,rnd(i+3)*3,0,true);
  for(i=0;i<3;i++)k.screw(262+i*58,859,8,rnd(i+13)*3,0,true);
  /* neutral bar */
  k.box(430,1298,470,26,4,k.grad(0,1298,0,1324,['#8F6A1E','#E8C766',[.45,'#D0A741'],'#94701F']),'#6F5213',1.2);
  k.box(414,1290,18,42,3,'#2C79B2','#0F4468',1);k.box(898,1290,18,42,3,'#2C79B2','#0F4468',1);
  for(i=0;i<8;i++)k.screw(mx(i),1311,8,rnd(i+23)*3,0,true);

  /* supply tails and main earth, always well supported */
  [[300,'brown'],[356,'blue']].forEach(function(q){
    k.core([[q[0],1260],[q[0]-6+(q[0]>320?-2:2),1196]],q[1],25);
    k.cable([[q[0],2400],[q[0],1246]],38,.4);
    k.box(q[0]-29,1374,58,40,6,k.grad(q[0]-29,0,q[0]+29,0,['#2A322F','#59635E','#222927']),'#161C1A',1.2);k.box(q[0]-34,1398,68,16,4,k.grad(q[0]-34,0,q[0]+34,0,['#2A322F','#59635E','#222927']),'#161C1A',1.2);
  });
  k.core([[232,2400],[232,930],[232,890],[246,866]],'earth',21);
  k.screw(246,859,10,.9,0,true);

  /* devices */
  var q2=span(p1,1.15,1.92);
  k.mainSwitch(X0+M,YD,ease(span(p1,4.2,4.3)));k.spd(X0+2.5*M,YD);
  for(i=0;i<8;i++){var t2=ease(span(q2,.06*i+.18,.06*i+.5));
    k.rcbo(mx(i),YD,CIRCUITS[i].r,ease(span(p1,4.34+i*.04,4.42+i*.04)),t2*2.6,ease(span(q2,.06*i+.46,.06*i+.56)),i+1)}
  /* busbar cover */
  k.box(330,YD+DH+2,590,20,3,k.grad(0,YD+DH,0,YD+DH+22,['#5A6560','#39423E']),'#222927',1);

  /* neutral fly leads, device to bar */
  for(i=0;i<8;i++){var qf=ease(span(q2,.05*i,.05*i+.45)),pts=[];
    for(j=0;j<=16;j++){var u=j/16,b=Math.sin(Math.PI*u)*(1-qf);pts.push([mx(i)+b*(rnd(i+41)*130-65),lerp(YD+DH-4,1300,u)+b*(rnd(i+51)*50)])}
    k.core(pts,'blue',11)}

  /* cores */
  var ends=[],paths=[];
  for(i=0;i<8;i++){
    var P=[],sw=o.sway||0;
    for(j=0;j<N;j++){var u0=j/(N-1),f=ease(clamp(tidy*1.95-i*.055-u0*.5)),ax=A[i][j],bx=B[i][j];
      var s=sw*(1-f)*Math.sin(Math.PI*Math.min(1,u0*1.02))*Math.sin(o.time*(1.5+i*.13)+i*1.7);
      P.push([lerp(ax[0],bx[0],f)+s*15,lerp(ax[1],bx[1],f)+s*3])}
    paths.push(P);ends.push(P[N-1]);
  }
  function cores(i){
    var e=ends[i],qi=ease(span(q2,.05*i,.05*i+.5)),m=mx(i),W=CIRCUITS[i].w,cw=i<2?15:13;
    [['earth',0,0,850],['blue',W*.24,14,YD+6],['brown',-W*.24,-14,YD+6]].forEach(function(d,n){
      var sd=i*7+n*3,pts=[],loose=(i===5&&n===1)||(i===2&&n===0),gap=loose?1-qi:0,tx=m+d[2]+gap*(n===1?46:30),ty=d[3]-gap*(n===1?74:-52);
      var bx=(rnd(sd)*190-95),by=(rnd(sd+1)*90-10),bz=(rnd(sd+2)*120-60);
      for(var j=0;j<=26;j++){var u=j/26,b=1-qi;pts.push([lerp(e[0]+d[1],tx,ease(u))+b*(Math.sin(Math.PI*u)*bx+Math.sin(2*Math.PI*u)*bz),lerp(e[1]-6,ty,u)+b*Math.sin(Math.PI*u)*by])}
      var bare=(1-qi)*((i===1&&n===2)||loose||(i===6&&n===2)?1:0);
      if(bare>.02){var c1=pts.slice(-Math.max(2,Math.round(9*bare)+1));k.copper(c1,cw*.55);pts=pts.slice(0,pts.length-c1.length+1)}
      k.core(pts,d[0],cw);
    });
  }
  for(i=0;i<8;i++)cores(ORDER[i]);

  /* offcuts and dust in the bottom of the box, cleared before the cover goes on */
  var dust=1-span(p1,2.08,2.34);
  if(dust>0){c.save();c.globalAlpha=dust;c.translate((1-dust)*160,0);
    for(i=0;i<46;i++){c.fillStyle=i%3?'#B98A68':'#8E8A80';c.beginPath();c.ellipse(440+rnd(i+70)*520,1384-rnd(i+71)*rnd(i+72)*30,2+rnd(i+73)*6,1.5+rnd(i+74)*3,rnd(i)*3,0,7);c.fill()}
    k.copper([[520,1372],[548,1362],[566,1370]],6);k.core([[640,1374],[672,1366]],'brown',12);k.cable([[742,1370],[790,1360]],26,.2);k.core([[846,1368],[866,1378],[884,1366]],'blue',12);k.copper([[930,1350],[944,1376]],5);
    c.restore()}

  /* sheaths, in front of the cores */
  if(tidy<1){var dy=-ease(span(tidy,0,.55))*1500;if(dy>-1400)k.off(0,dy,function(){
    var v=k.view;k.view=null;
    k.core([[150,1086],[128,1118],[136,1150]],'black',13);k.core([[152,1086],[170,1120],[190,1140]],'red',13);k.copper([[190,1140],[198,1148]],7);
    var D=DEADP.map(function(q,j){var s=(o.sway||0)*Math.sin(j/N*2)*Math.sin(o.time*1.3);return [q[0]+s*20,q[1]]});k.cable([[D[0][0],-900]].concat(D),34,1,true);k.view=v})}
  for(i=0;i<8;i++){j=ORDER[i];k.cable([[paths[j][0][0],-900]].concat(paths[j]),CIRCUITS[j].w,lerp(1.1,.35,tidy))}
  /* grommets in front of the top edge */
  if(gr>0)for(i=0;i<8;i++){var W=CIRCUITS[i].w,sc=ease(span(gr,i*.07,i*.07+.4));if(sc>0)k.off(mx(i),y+7,function(){c.scale(1,sc);k.box(-W/2-5,-13,W+10,26,7,k.grad(-W/2,0,W/2,0,['#1D2422','#4C5652','#1D2422']),'#121715',1);});}
  /* clips */
  ROWS.forEach(function(r,n){for(i=0;i<8;i++){var t=span(p1,.66+n*.045+i*.008,.74+n*.045+i*.008);if(t>0){var q=run(r,mx(i)-GX);k.clip(q[0],q[1],q[2],CIRCUITS[i].w,t<1?1.25-Math.abs(t-.7)*.8:1)}}});

  /* tape with question marks, as found */
  var tape=1-span(p1,2.1,2.3);
  function tapes(list){list.forEach(function(q){c.save();c.globalAlpha=o.bad?1:tape;c.translate(q[0],q[1]);c.rotate(q[2]);
    k.box(-4,-16,q[3],34,1,'#E4D5A2');c.fillStyle='rgba(120,90,30,.12)';c.fillRect(-4,-16,5,34);c.fillRect(q[3]-10,-16,6,34);
    c.strokeStyle='#26408B';c.lineWidth=2.6;c.lineCap='round';c.lineJoin='round';
    if(q[4]==='??'){[34,62].forEach(function(a){c.beginPath();c.arc(a,-5,6.5,Math.PI*1.05,Math.PI*.45);c.lineTo(a,7);c.stroke();c.beginPath();c.arc(a,12,1.2,0,7);c.stroke()})}
    else{c.beginPath();c.moveTo(12,-9);c.bezierCurveTo(10,0,11,10,17,8);c.moveTo(25,0);c.lineTo(24,9);c.moveTo(26,-6);c.lineTo(26,-5);c.moveTo(42,0);c.bezierCurveTo(32,-3,32,10,40,8);c.lineTo(43,0);c.bezierCurveTo(43,10,42,18,33,15);c.moveTo(50,-9);c.lineTo(49,9);c.moveTo(50,3);c.bezierCurveTo(56,-3,59,2,57,9);c.moveTo(67,-7);c.lineTo(66,9);c.moveTo(62,-1);c.lineTo(71,-2);c.moveTo(84,0);c.bezierCurveTo(74,-2,77,4,81,5);c.bezierCurveTo(85,8,78,11,74,8);c.stroke();c.beginPath();c.arc(112,-5,6,Math.PI*1.05,Math.PI*.45);c.lineTo(112,6);c.stroke();c.beginPath();c.arc(112,11,1.2,0,7);c.stroke()}
    c.restore()})}
  if(tape>0&&!o.bad)tapes([[470,1344,-.06,150,'lights ?'],[700,1352,.05,120,'??']]);

  /* blank for the spare way */
  var bl=o.bad?0:ease(span(p1,2.32,2.44));if(o.bad)k.box(922,YD+68,57,144,2,'#1B2220');if(bl>0){c.save();c.globalAlpha=bl;c.translate(950,YD+140);c.scale(lerp(1.5,1,bl),lerp(1.5,1,bl));k.box(-28,-72,56,144,3,k.grad(0,-72,0,72,['#FFFFFF','#E3E7E4']),'#AEB6B1',1.2);c.restore()}

  /* cover */
  var cv=ease(span(p1,2.46,2.8));
  if(cv>0){c.save();var z=lerp(1.16,1,cv);c.translate(x+w/2,y+h/2);c.scale(z,z);c.translate(-x-w/2,-y-h/2-(1-cv)*70);c.globalAlpha=clamp(cv*2.2);
    k.box(x+8+40*(1-cv),y+14+70*(1-cv),w,h,12,'rgba(8,26,20,'+(.18-.1*(1-cv))+')');
    c.beginPath();c.roundRect(x-3,y-3,w+6,h+6,11);c.roundRect(252,YD+66,736,148,4);c.fillStyle=k.grad(x,y,x+w*.35,y+h,['#FFFFFF','#F5F7F5','#E9EDEA']);c.fill('evenodd');c.lineWidth=1.5;c.strokeStyle='#B4BBB6';c.stroke();
    c.fillStyle='rgba(8,26,20,.20)';c.fillRect(252,YD+66,736,5);c.fillStyle='rgba(8,26,20,.10)';c.fillRect(252,YD+66,4,148);
    c.lineWidth=1.5;c.strokeStyle='#FFFFFF';c.beginPath();c.moveTo(x+6,y);c.lineTo(x+w-6,y);c.stroke();
    var sr=o.bad?0:ease(span(p1,2.8,2.97));if(o.bad){c.beginPath();c.arc(x+w-34,y+h-34,7,0,7);c.fillStyle='#39403C';c.fill()}[[x+34,y+34,2.2],[x+w-34,y+34,-1.4],[x+34,y+h-34,1.1],[x+w-34,y+h-34,-2.6]].slice(0,o.bad?3:4).forEach(function(q){k.screw(q[0],q[1],13,q[2]*(1-sr),0,true)});
    /* label strip */
    var lb=o.bad?0:span(p1,3.12,3.86);
    if(lb>0){var n=[['Main','switch'],['Surge']].concat(CIRCUITS.map(function(q){return q.n}),[['Spare']]);
      n.forEach(function(t,i){var s=span(lb,i*.078,i*.078+.2);if(s<=0)return;var a=i?X0+M*(i+1):X0,ww=i?M:2*M;
        c.save();c.beginPath();c.rect(a,YD+226,ww*s,62);c.clip();k.box(a+1.5,YD+228,ww-3,56,3,'#FFFFFF','#9FA8A2',1.3);
        t.forEach(function(l,j){k.text(l,a+ww/2,YD+256+(j-(t.length-1)/2)*17,15,'#13241F',{weight:600,max:ww-7})});c.restore()})}
    if(o.bad)tapes([[690,YD+256,-.05,150,'lights ?'],[520,YD+252,.06,110,'??']]);
    /* firm's plate and test reminder */
    var pl=o.bad?0:span(p1,3.84,3.98);if(pl>0){c.globalAlpha*=pl;
      k.box(252,1296,350,62,4,'#0F3D33');k.screw(268,1327,5,0,0,true);k.screw(586,1327,5,0,0,true);k.text(o.brand||'',427,1316,19,'#FFFFFF',{weight:700,max:290});k.text(o.phone||'',427,1340,17,'#D3E2DC',{weight:600});
      k.box(700,1296,288,62,4,'#FFFFFF','#9FA8A2',1.3);k.text('Press every T button',844,1316,17,'#13241F',{weight:600});k.text('twice a year',844,1339,17,'#13241F',{weight:600})}
    c.restore()}
}

/* night: one torch pool, everything else falls back to cellar green */
function grade(c,cam,cw,ch,light,tx,ty){
  if(light>=1)return;
  var r=Math.max(cw,ch)*.78,g=c.createRadialGradient(tx,ty,r*.04,tx,ty,r);
  g.addColorStop(0,'#FFF3DA');g.addColorStop(.3,'#E6DDC2');g.addColorStop(.55,'#8FA697');g.addColorStop(.8,'#3A6657');g.addColorStop(1,'#1B473C');
  c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';c.globalAlpha=1-light;c.fillStyle=g;c.fillRect(0,0,cw,ch);c.restore();
}

/* camera: rectangles to keep in view, for tall and for wide stages */
var CAM={tall:[[70,90,1100,1330],[500,70,660,800],[440,740,500,300],[150,720,940,730],[236,950,770,420],[70,60,1100,1390]],
         wide:[[150,330,960,1010],[520,120,640,620],[448,742,360,300],[170,740,900,690],[240,1010,400,260],[130,300,960,1120]]};
function camera(T,cw,ch,pad){
  var K=cw/ch>1.12?CAM.wide:CAM.tall,i=Math.min(4,Math.floor(T)),f=ease(span(T-i,.08,.62)),a=K[i],b=K[i+1],r=a.map(function(v,j){return lerp(v,b[j],f)});
  if(K===CAM.wide){if(T>3.5&&T<5)r[0]+=ease(span(T,3.5,3.95))*360*(1-ease(span(T,4.08,4.62)));if(T>1.5&&T<3)r[0]+=ease(span(T,1.5,1.95))*130*(1-ease(span(T,2.08,2.62)))}
  var P=cw*(pad||0),w=cw-P,s=Math.min(w/r[2],ch/r[3]);
  return {s:s,x:P+w/2-(r[0]+r[2]/2)*s,y:ch/2-(r[1]+r[3]/2)*s};
}

function paint(c,cw,ch,T,o){
  var cam=o.cam||camera(T,cw,ch,o.pad);
  c.save(); /* every frame starts and ends with the same settings */
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cw,ch);
  o.view=[-cam.x/cam.s-90,-cam.y/cam.s-90,(cw-cam.x)/cam.s+90,(ch-cam.y)/cam.s+90];
  c.setTransform(cam.s,0,0,cam.s,cam.x,cam.y);scene(c,T,o);
  grade(c,cam,cw,ch,o.light,o.tx==null?cw*.52:o.tx,o.ty==null?ch*.5:o.ty);
  c.restore();
  return cam;
}
window.Board={paint:paint,camera:camera,Kit:Kit,wall:wall,grade:grade,CIRCUITS:CIRCUITS,span:span,ease:ease};
})();
