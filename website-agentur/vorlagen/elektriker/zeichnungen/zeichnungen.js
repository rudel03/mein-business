/* Elf Paare „rushed / ours“, 1200 x 900. Nutzt den Zeichenkasten aus src/board.js. */
window.Drawings=(function(){
'use strict';
var c,k,W=1200,H=900;
function r(i){return k.rnd(i)}
function plaster(col){c.fillStyle=col||'#E4EAE6';c.fillRect(0,0,W,H);var g=c.createRadialGradient(420,300,60,520,400,950);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(150,172,162,.22)');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<260;i++){c.fillStyle='rgba(20,60,48,'+(.012+r(i)*.03)+')';c.beginPath();c.ellipse(r(i+1)*W,r(i+500)*H,2+r(i+9)*12,1+r(i+4)*4,r(i)*3,0,7);c.fill()}}
function bricks(cols,mortar,bw,bh,rad){c.fillStyle=mortar;c.fillRect(0,0,W,H);
  for(var y=0,row=0;y<H;y+=bh,row++)for(var x=-bw;x<W+bw;x+=bw){var l=x+(row%2?bw/2:0),q=r(row*13+Math.round(x/bw)*7+3),col=cols[Math.floor(q*cols.length)%cols.length];
    k.box(l+5,y+5,bw-10,bh-10,rad||4,col);c.fillStyle='rgba(255,240,220,.16)';c.fillRect(l+9,y+6,bw-18,4);c.fillStyle='rgba(30,10,5,.20)';c.fillRect(l+8,y+bh-11,bw-15,5);
    for(var j=0;j<14;j++){c.fillStyle=(r(j+row*3+x)>.5?'rgba(40,10,5,':'rgba(255,225,190,')+(.05+r(j*5+x+row)*.11)+')';c.beginPath();c.ellipse(l+14+r(j+x+row*2)*(bw-30),y+12+r(j*3+x+row*5)*(bh-26),1.5+r(j+row)*8,1+r(j+x)*3,0,0,7);c.fill()}}
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,250,235,.20)');g.addColorStop(1,'rgba(10,25,30,.26)');c.fillStyle=g;c.fillRect(0,0,W,H)}
var redbrick=function(){bricks(['#9F5743','#A9604A','#93503D','#A35A42','#8B4A3A'],'#C6B6A4',250,84)},stone=function(){bricks(['#CDB489','#C4A97D','#D5BF97','#BFA478'],'#DDD2BC',380,150,7)};
function timber(x,y,w,h,s){k.box(x+8,y+14,w,h,3,'rgba(20,25,15,.25)');k.box(x,y,w,h,3,k.grad(0,y,0,y+h,['#DDB57E','#CFA268',[.9,'#C2945A'],'#9F7543']));
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(var i=0;i<13;i++){var a=y+h*(i+.5)/13,b=r(i+s)*16-8;c.beginPath();c.moveTo(x,a);c.bezierCurveTo(x+w*.3,a+b,x+w*.6,a-b,x+w,a+b*.5);c.lineWidth=1+r(i+s+3)*2.5;c.strokeStyle='rgba(110,70,25,'+(.14+r(i+s+6)*.2)+')';c.stroke()}
  for(i=0;i<2;i++){var kx=x+w*(.2+r(s+i)*.6),ky=y+h*(.3+r(s+i+2)*.4);c.beginPath();c.ellipse(kx,ky,17,9,.1,0,7);c.fillStyle='rgba(95,55,18,.55)';c.fill();c.beginPath();c.ellipse(kx,ky,26,15,.1,0,7);c.lineWidth=2;c.strokeStyle='rgba(95,55,18,.3)';c.stroke()}c.restore()}
function wool(y,h,s){c.save();c.beginPath();c.rect(0,y,W,h);c.clip();c.fillStyle='#D9C9A0';c.fillRect(0,y,W,h);for(var i=0;i<620;i++){var x=r(i+s)*W,a=y+r(i+s+1000)*h,l=14+r(i+s+2000)*44,t=r(i+s+3000)*6;c.beginPath();c.moveTo(x,a);c.quadraticCurveTo(x+Math.cos(t)*l,a+Math.sin(t)*l*.6,x+Math.cos(t+1)*l,a+Math.sin(t+1)*l*.5);c.lineWidth=1+r(i+s+4)*2.2;c.strokeStyle=r(i+s+5)>.5?'rgba(255,248,222,.5)':'rgba(140,110,55,.28)';c.stroke()}
  c.fillStyle=k.grad(0,y,0,y+h,['rgba(50,35,5,.30)','rgba(50,35,5,0)',[.82,'rgba(50,35,5,0)'],'rgba(50,35,5,.18)']);c.fillRect(0,y,W,h);c.restore()}
function shadow(x,y,w,h,rad,dx,dy){k.box(x+dx,y+dy,w,h,rad,'rgba(10,25,20,.12)');k.box(x+dx*.5,y+dy*.5,w,h,rad,'rgba(10,25,20,.16)')}
var paper='"National Park",Arial,sans-serif';
function hand(t,x,y,s,rot,col){c.save();c.translate(x,y);c.rotate(rot||0);c.transform(1,0,-.16,1,0,0);c.font='300 '+s+'px '+paper;c.fillStyle=col||'#26408B';c.textAlign='left';c.textBaseline='middle';c.fillText(t,0,0);c.restore()}

function socketFace(x,y,w,h){ /* UK double socket */
  k.box(x,y,w,h,12,k.grad(x,y,x+w*.4,y+h,['#FFFFFF','#F5F7F5','#E2E7E3']),'#B4BDB7',2);k.box(x+7,y+7,w-14,h-14,9,null,'rgba(255,255,255,.9)',3);
  [x+w*.265,x+w*.735].forEach(function(m,i){
    k.box(m-15,y+h*.40,30,64,4,'#2A322F');k.box(m-74,y+h*.68,52,27,4,'#2A322F');k.box(m+22,y+h*.68,52,27,4,'#2A322F');
    var sx=x+w*(i?.585:.415)-33;k.box(sx,y+h*.11,66,84,6,'#C9D1CC');k.box(sx+5,y+h*.11+5,56,74,4,k.grad(0,y+h*.11,0,y+h*.11+84,['#FFFFFF',[.5,'#F1F4F2'],[.52,'#D9DFDB'],'#E8ECE9']),'#AEB8B2',1.2)});
}
function lead(p,w){w=w||40;k.off(8,14,function(){k.line(p,w+2,'rgba(30,20,5,.25)')});k.line(p,w,'#151817');k.line(p,w-5,'#2B302E');k.off(-w*.15,-w*.1,function(){k.line(p,w*.17,'rgba(255,255,255,.28)')})}
var D={
  board:function(bad){Board.paint(c,W,H,bad?0:2.45,{light:1,time:1,sway:0,cam:{s:W/560,x:-420*W/560,y:-742*W/560}})},
  cover:function(bad){Board.paint(c,W,H,4.72,{light:1,time:1,sway:0,bad:bad,brand:FIRMA.name,phone:FIRMA.phone,cam:{s:W/930,x:-155*W/930,y:-726*W/930}})},
  clips:function(bad){
    c.fillStyle='#8A6A3C';c.fillRect(0,0,W,H);wool(0,250,3);wool(480,420,9);timber(-20,215,1240,270,5);
    if(bad){
      k.core(k.curve([[905,560],[930,640],[900,700]],30),'blue',15);
      k.cable(k.curve([[-40,110],[180,190],[330,420],[420,660],[640,760],[860,640],[900,560]],120),44,1.2);
      k.cable(k.curve([[-40,640],[200,560],[420,330],[700,130],[960,210],[1240,90]],120),38,1.3);
      k.cable(k.curve([[-40,300],[260,330],[540,520],[800,500],[1000,330],[1240,420]],120),38,1.3);
      c.save();c.translate(556,520);c.rotate(.7);k.box(-7,-64,14,84,3,k.grad(-7,0,7,0,['#6C746F','#D5DAD6','#6C746F']));k.box(-15,-74,30,13,4,'#9AA39D','#666E69',1);c.restore();
    }else{
      [265,350,435].forEach(function(y,i){k.cable([[-40,y],[400,y],[800,y],[1240,y]],i?38:44,.3)});
      for(var x=130;x<1200;x+=235)[265,350,435].forEach(function(y,i){c.save();c.translate(x,y);c.scale(1.5,1.5);k.clip(0,0,Math.PI/2,i?25:29,1);c.restore()});
    }},
  joint:function(bad){
    c.fillStyle='#8A6A3C';c.fillRect(0,0,W,H);wool(0,200,21);wool(700,200,33);timber(-20,180,1240,540,15);
    if(bad){
      k.core(k.curve([[420,470],[500,520],[590,452],[650,470]],40),'earth',17);k.core(k.curve([[420,452],[500,400],[560,430],[640,448]],40),'brown',21);k.core(k.curve([[800,440],[740,380],[680,430],[620,440]],40),'brown',21);
      k.core(k.curve([[420,490],[480,600],[570,620],[620,500]],40),'blue',21);k.core(k.curve([[800,480],[760,600],[690,590],[640,500]],40),'blue',21);k.copper(k.curve([[560,432],[600,436],[640,420]],12),11);k.copper(k.curve([[668,428],[720,400],[742,378]],12),8);
      c.save();c.translate(625,462);c.rotate(-.1);k.box(-66,-36,136,82,20,'rgba(20,20,20,.25)');k.box(-72,-44,136,82,20,k.grad(0,-44,0,38,['#4A4F4D','#191C1B','#2C302E']));for(var i=0;i<6;i++){c.fillStyle='rgba(255,255,255,.10)';c.fillRect(-58+i*22,-42,3,78)}c.beginPath();c.moveTo(60,-20);c.lineTo(104,-44);c.lineTo(96,-8);c.closePath();c.fillStyle='#232726';c.fill();c.restore();
      k.cable(k.curve([[-40,360],[120,470],[280,400],[425,470]],70),66,1.2);k.cable(k.curve([[1240,620],[1080,500],[960,560],[795,460]],70),66,1.2);
    }else{
      [[-40,450],[1240,450]].forEach(function(p,i){k.cable([[p[0],450],[i?1000:200,450],[i?850:350,450]],66,.4);[i?1085:115].forEach(function(x){c.save();c.translate(x,450);c.scale(2.1,2.1);k.clip(0,0,Math.PI/2,31,1);c.restore()})});
      shadow(330,290,540,320,46,16,26);k.box(330,290,540,320,46,k.grad(330,290,520,610,['#FFFFFF','#F3F6F4','#DDE3DF']),'#AEB8B2',2);k.box(352,312,496,276,34,null,'#CBD3CE',2);
      [[290,390],[852,390]].forEach(function(q){k.box(q[0],q[1],60,120,10,k.grad(0,q[1],0,q[1]+120,['#D5DBD7','#FFFFFF','#C6CEC9']),'#AEB8B2',1.5)});
      [[392,352],[808,352],[392,548],[808,548]].forEach(function(q){k.screw(q[0],q[1],17,0,0,true)});
      k.box(440,395,320,110,6,'#FFFFFF','#8F9B95',2);k.text('Joint: landing light',600,433,32,'#13241F',{max:290});k.text('from Lounge lights',600,473,27,'#33483F',{max:290,weight:500});
    }},
  terminal:function(bad){
    c.fillStyle=k.grad(0,0,0,H,['#DCE3DF','#C4CEC8']);c.fillRect(0,0,W,H);
    shadow(560,120,760,660,18,10,22);k.box(560,120,760,660,18,k.grad(560,120,700,780,['#F8FAF8','#E6EBE8','#D2DAD5']),'#A7B1AB',2);
    k.box(600,230,640,440,10,'#AEB9B3','#8A958F',2);
    /* brass cage, cut open */
    k.box(640,270,520,360,10,k.grad(0,270,0,630,['#F0D27A','#D0A741',[.6,'#B98F2F'],'#8C671C']),'#6F5213',3);
    k.box(640,385,440,150,4,k.grad(0,385,0,535,['#5B4312','#8C6A23','#6B4F18']));
    /* clamp screw from above */
    var sy=bad?372:417;k.box(800,150,120,sy-150,6,k.grad(800,0,920,0,['#7E8681','#F0F3F1','#9AA39D','#6D7570']),'#5A625D',2);for(var i=0;i<8;i++){c.fillStyle='rgba(30,40,35,.30)';c.fillRect(800,232+i*18,120,5)}
    k.box(770,128,180,50,10,k.grad(770,0,950,0,['#8A928D','#F4F6F4','#9AA39D']),'#5A625D',2);k.box(850,128,20,24,2,'#39403C');
    if(!bad){k.box(783,121,15,112,2,'#F2D61F');c.fillStyle='rgba(90,70,0,.22)';c.fillRect(783,178,15,6)}
    /* conductor */
    if(bad){
      k.copper(k.curve([[440,480],[560,492],[700,470],[770,474]],40),54);
      k.copper(k.curve([[520,462],[600,420],[640,340],[610,250]],30),9);k.copper(k.curve([[540,500],[600,560],[660,596]],30),9);k.copper(k.curve([[500,500],[560,590],[540,690]],30),9);
      k.core(k.curve([[-60,620],[120,600],[300,500],[452,480]],60),'brown',104);
      c.beginPath();c.moveTo(440,430);c.lineTo(470,446);c.lineTo(452,470);c.lineTo(478,492);c.lineTo(450,530);c.lineTo(430,528);c.closePath();c.fillStyle='#5F3519';c.fill();
    }else{
      k.copper([[600,460],[800,460],[1040,460]],92);k.core([[-60,460],[300,460],[632,460]],'brown',112);
    }
    k.box(560,300,82,bad?84:86,4,k.grad(0,300,0,386,['#F1F4F2','#D9E0DC']));k.box(560,534,82,110,4,k.grad(0,534,0,644,['#D9E0DC','#C8D1CB']));
    if(bad){k.copper(k.curve([[520,462],[600,420],[640,340],[610,250]],30),9);k.copper(k.curve([[500,500],[560,590],[540,690]],30),9)}
  },
  socket:function(bad){
    plaster();c.fillStyle=k.grad(0,700,0,900,['#FFFFFF','#DDE4E0']);c.fillRect(0,745,W,155);c.fillStyle='rgba(15,40,32,.22)';c.fillRect(0,742,W,5);c.fillStyle='rgba(15,40,32,.10)';c.fillRect(0,775,W,3);
    if(bad){
      c.beginPath();c.moveTo(760,160);[[822,138],[930,150],[1002,210],[985,300],[930,330],[880,420],[700,300]].forEach(function(q){c.lineTo(q[0],q[1])});c.closePath();c.fillStyle='#8B6E58';c.fill();c.lineWidth=9;c.strokeStyle='#F7FAF8';c.stroke();
      c.beginPath();c.moveTo(980,215);c.lineTo(1040,150);c.lineTo(1062,96);c.lineTo(1100,60);c.lineWidth=3;c.strokeStyle='rgba(40,55,48,.55)';c.stroke();
      k.core(k.curve([[900,205],[870,250],[850,300]],20),'brown',17);k.core(k.curve([[930,225],[900,270],[890,330]],20),'blue',17);
      c.save();c.translate(600,420);c.rotate(-.075);shadow(-330,-180,660,360,12,22,34);socketFace(-330,-180,660,360);k.screw(-298,0,13,.9,0,true);k.screw(298,0,13,2.1,0,true);
      c.fillStyle='rgba(120,70,25,.18)';c.beginPath();c.ellipse(150,70,110,60,0,0,7);c.fill();c.fillStyle='rgba(90,50,18,.28)';c.beginPath();c.ellipse(150,78,64,32,0,0,7);c.fill();c.restore();
      [[420,690],[470,712],[640,705],[760,716],[820,700],[560,720]].forEach(function(q,i){c.fillStyle='#CFC7B8';c.beginPath();c.ellipse(q[0],q[1]+20,6+r(i)*13,4+r(i+2)*5,0,0,7);c.fill()});
    }else{
      shadow(270,260,660,360,12,5,9);socketFace(270,260,660,360);k.screw(302,440,13,0,0,true);k.screw(898,440,13,0,0,true);
      shadow(300,176,600,82,8,4,8);k.box(300,176,600,82,8,k.grad(0,176,0,258,['#F7D85A','#EDBF2C','#CF9E15']),'#8C6A0E',2);k.box(530,190,140,54,24,k.grad(0,190,0,244,['#DFF58A','#B9DB4D']),'#6F8420',2);k.box(573,198,54,30,15,'rgba(255,255,255,.75)','rgba(80,100,20,.5)',1.5);c.fillStyle='#39420F';c.fillRect(566,190,3,54);c.fillRect(631,190,3,54);
      [[340,'#C79A17'],[820,'#C79A17']].forEach(function(q){k.box(q[0],200,44,34,17,q[1],'#8C6A0E',1.5)});
    }},
  zones:function(bad){
    plaster('#EFE6DF');
    c.fillStyle='rgba(15,40,32,.10)';c.fillRect(0,0,W,16);c.fillStyle=k.grad(0,800,0,900,['#FFFFFF','#DDE4E0']);c.fillRect(0,812,W,88);c.fillStyle='rgba(15,40,32,.2)';c.fillRect(0,809,W,4);
    function chase(p){k.line(p,92,'#BEB0A2');k.line(p,80,'#A8705A');c.save();c.setLineDash([46,8]);k.line(p,80,'rgba(140,72,52,.75)');c.restore();k.line(p,80,'rgba(60,30,18,.12)')}
    function single(x,y){shadow(x-62,y-62,124,124,8,5,8);k.box(x-62,y-62,124,124,8,k.grad(x-62,y-62,x,y+62,['#FFFFFF','#E4E9E6']),'#AEB8B2',2);k.box(x-20,y-34,40,68,4,k.grad(0,y-34,0,y+34,['#FFFFFF',[.5,'#F1F4F2'],[.52,'#D5DCD7'],'#E8ECE9']),'#AEB8B2',1.2);k.screw(x-44,y,5.5,0,0,true);k.screw(x+44,y,5.5,0,0,true)}
    function dbl(x,y){shadow(x-112,y-62,224,124,8,5,8);c.save();c.translate(x-112,y-62);c.scale(.34,.345);socketFace(0,0,660,360);c.restore();k.screw(x-99,y,5,0,0,true);k.screw(x+99,y,5,0,0,true)}
    function frame(x,y,w,h){c.beginPath();c.moveTo(x+w*.2,y+4);c.lineTo(x+w/2,y-64);c.lineTo(x+w*.8,y+4);c.lineWidth=3;c.strokeStyle='#5C5347';c.stroke();shadow(x,y,w,h,3,8,14);k.box(x,y,w,h,3,'#0F3D33');k.box(x+16,y+16,w-32,h-32,1,'#F7F4EA');c.fillStyle='#B9CCC0';c.beginPath();c.moveTo(x+30,y+h-34);c.lineTo(x+w*.42,y+h*.4);c.lineTo(x+w*.62,y+h*.62);c.lineTo(x+w*.78,y+h*.46);c.lineTo(x+w-30,y+h-34);c.fill();c.fillStyle='#E9B94E';c.beginPath();c.arc(x+w*.72,y+h*.27,15,0,7);c.fill()}
    if(bad){var p=k.curve([[250,690],[420,560],[560,430],[760,330],[960,250]],60);chase(p);k.cable(p,46,.5);dbl(250,690);single(960,250);
      frame(470,440,230,210);c.save();c.translate(585,376);k.box(-5,-6,10,36,2,k.grad(-5,0,5,0,['#6D7570','#E6EAE7','#6D7570']));c.beginPath();c.arc(0,-6,11,0,7);c.fillStyle='#8A928D';c.fill();c.lineWidth=2;c.strokeStyle='#4A524D';c.stroke();
      c.strokeStyle='#C8372D';c.lineWidth=6;c.lineCap='round';for(var i=0;i<8;i++){var a=i*Math.PI/4+.2;c.beginPath();c.moveTo(Math.cos(a)*32,Math.sin(a)*32-6);c.lineTo(Math.cos(a)*(i%2?50:62),Math.sin(a)*(i%2?50:62)-6);c.stroke()}c.restore();
    }else{var R=70,v=[[250,690],[250,400],[250,180]].concat([0,1,2,3,4,5,6].map(function(i){var a=Math.PI-i*Math.PI/12;return [250+R+Math.cos(a)*R,140-Math.sin(a)*R]}),[[500,70],[700,70],[890,70]],[1,2,3,4,5,6].map(function(i){var a=Math.PI/2-i*Math.PI/12;return [890+Math.cos(a)*R,140-Math.sin(a)*R]}),[[960,200],[960,250]]);
      chase(v);k.cable(v,46,.3);[[250,560],[250,340],[430,70],[770,70]].forEach(function(q,i){c.save();c.translate(q[0],q[1]);c.scale(1.7,1.7);k.clip(0,0,i>1?Math.PI/2:0,27,1);c.restore()});dbl(250,690);single(960,250);frame(470,350,270,240)}},
  smoke:function(bad){
    plaster(bad?'#E4E2D6':'#E8EDEA');
    var x=600,y=bad?430:400,R=270;
    for(var i=3;i>0;i--){c.beginPath();c.arc(x+10*i,y+16*i,R+4,0,7);c.fillStyle='rgba(10,25,20,.07)';c.fill()}
    c.beginPath();c.arc(x,y,R,0,7);c.fillStyle=k.grad(x-R,y-R,x+R*.5,y+R,bad?['#EFE3BC','#E3D19B','#C9B47B']:['#FFFFFF','#F4F7F5','#D8DFDB']);c.fill();c.lineWidth=2;c.strokeStyle=bad?'#A8935C':'#AEB8B2';c.stroke();
    c.beginPath();c.arc(x,y,R*.72,0,7);c.lineWidth=3;c.strokeStyle=bad?'rgba(120,95,40,.5)':'#C3CCC6';c.stroke();
    for(i=0;i<40;i++){var a=i*Math.PI/20;c.beginPath();c.moveTo(x+Math.cos(a)*R*.77,y+Math.sin(a)*R*.77);c.lineTo(x+Math.cos(a)*R*.89,y+Math.sin(a)*R*.89);c.lineWidth=9;c.lineCap='round';c.strokeStyle=bad?'rgba(90,70,25,.55)':'#5F6C65';c.stroke()}
    c.beginPath();c.arc(x,y,62,0,7);c.fillStyle=k.grad(x-60,y-60,x+40,y+60,bad?['#E9D9A8','#CDB982']:['#FFFFFF','#E4EAE6']);c.fill();c.lineWidth=2;c.stroke();c.strokeStyle=bad?'#A8935C':'#AEB8B2';c.stroke();
    c.beginPath();c.arc(x+112,y-96,10,0,7);c.fillStyle=bad?'#6D6650':'#38A35B';c.fill();if(!bad){var g=c.createRadialGradient(x+112,y-96,4,x+112,y-96,46);g.addColorStop(0,'rgba(80,210,120,.55)');g.addColorStop(1,'rgba(80,210,120,0)');c.fillStyle=g;c.fillRect(x+60,y-150,110,110)}
    k.text('TEST',x,y,27,bad?'#8A784A':'#4A5E57',{weight:650});
    if(bad){
      c.strokeStyle='rgba(90,90,80,.35)';c.lineWidth=1.6;[[0,0],[60,0],[130,0],[0,80],[0,170]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(420,300);c.stroke()});[[90,64],[170,122],[250,180],[330,238]].forEach(function(q,i){c.beginPath();c.moveTo(q[0]+44-i*6,q[1]-44+i*2);c.quadraticCurveTo(q[0]+10,q[1]+8,q[0]-46+i*6,q[1]+48-i*4);c.stroke()});
      /* battery hatch left open */
      c.save();c.translate(x+10,y+R-44);c.rotate(.12);k.box(-95,0,190,104,10,'#3B3628');k.box(-88,6,176,90,7,'#57503B');k.copper([[-60,20],[-60,44],[-48,44]],6);k.copper([[60,20],[60,44],[48,44]],6);k.box(-95,104,190,70,8,k.grad(0,104,0,174,['#E3D19B','#C0AA6E']),'#A8935C',2);c.restore();
    }else{
      k.box(x-190,y+R+62,380,112,8,'#FFFFFF','#8F9B95',2);k.text('Fitted January 2027',x,y+R+98,30,'#33483F',{weight:500,max:350});k.text('Replace by January 2037',x,y+R+140,33,'#13241F',{weight:700,max:350});
    }},
  outdoor:function(bad){
    redbrick();
    function box(x,y,lid){shadow(x,y,420,330,24,16,26);k.box(x,y,420,330,24,k.grad(x,y,x+120,y+330,['#8F9A95','#6F7B76','#545F5A']),'#3A433F',2);k.box(x+22,y+22,376,286,16,lid?'#2C3431':k.grad(x,y,x+150,y+300,['rgba(214,226,221,.95)','rgba(160,178,170,.95)']),'#3A433F',2)}
    if(bad){
      box(390,300,true);c.save();c.translate(412,322);c.scale(.57,.6);socketFace(0,0,660,360);c.restore();k.screw(426,430,8,1,0,true);
      c.beginPath();c.moveTo(820,40);c.lineTo(905,20);c.lineTo(930,100);c.lineTo(850,122);c.closePath();c.fillStyle='#241712';c.fill();c.lineWidth=8;c.strokeStyle='#D9C8B4';c.stroke();
      var p=k.curve([[872,70],[800,140],[640,110],[560,190],[590,315]],60);k.cable(p,44,1);k.box(560,290,70,24,2,'#1C2220');
      c.save();c.translate(600,636);c.rotate(.2);k.box(-210,0,420,70,16,k.grad(0,0,0,70,['rgba(214,226,221,.9)','rgba(150,168,160,.9)']),'#3A433F',2);c.restore();
      c.strokeStyle='rgba(210,232,245,.85)';c.lineWidth=5;c.lineCap='round';[[700,170],[650,230],[575,260],[560,330],[610,350]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]-4,q[1]+26);c.stroke()});
      c.strokeStyle='rgba(225,238,246,.30)';c.lineWidth=3;for(var i=0;i<46;i++){var x=r(i)*1240,y=r(i+50)*860;c.beginPath();c.moveTo(x,y);c.lineTo(x-14,y+54);c.stroke()}
    }else{
      var q=k.curve([[560,830],[620,800],[690,770],[720,690],[690,640],[640,650],[600,690]],50),z=k.curve([[330,800],[440,842],[560,826],[600,750],[600,640]],60);
      k.box(284,756,74,82,37,'#D9C8B4');c.beginPath();c.arc(322,798,30,0,7);c.fillStyle='#3A2A22';c.fill();lead(z,38);c.beginPath();c.arc(316,796,34,Math.PI*.55,Math.PI*1.75);c.lineWidth=14;c.strokeStyle='#F2F3EE';c.stroke();
      box(390,270,false);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(430,300);c.lineTo(560,300);c.lineTo(470,570);c.lineTo(430,570);c.closePath();c.fill();
      c.globalAlpha=.34;c.save();c.translate(412,292);c.scale(.57,.6);socketFace(0,0,660,360);c.restore();c.globalAlpha=1;
      k.box(572,592,56,40,6,k.grad(572,0,628,0,['#1D2422','#59635E','#1D2422']),'#121715',1.5);k.box(564,626,72,20,5,k.grad(564,0,636,0,['#1D2422','#59635E','#1D2422']),'#121715',1.5);
      [[408,288],[792,288],[408,582],[792,582]].forEach(function(s){k.screw(s[0],s[1],9,0,0,true)});
    }},
  ev:function(bad){
    stone();
    function unit(x,y){shadow(x,y,250,360,44,18,28);k.box(x,y,250,360,44,k.grad(x,y,x+170,y+360,['#4A524E','#272D2A','#1A1F1D']),'#101312',2);k.box(x+16,y+14,218,150,34,k.grad(0,y,0,y+164,['rgba(255,255,255,.16)','rgba(255,255,255,0)']));c.beginPath();c.arc(x+125,y+150,46,0,7);c.lineWidth=7;c.strokeStyle=bad?'#5C6561':'#58C27D';c.stroke();
      c.beginPath();c.arc(x+125,y+286,40,0,7);c.fillStyle='#0E1110';c.fill();c.lineWidth=5;c.strokeStyle='#59635E';c.stroke()}
    if(bad){
      c.beginPath();c.moveTo(150,90);[[262,70],[290,150],[250,232],[160,212],[120,150]].forEach(function(q){c.lineTo(q[0],q[1])});c.closePath();c.fillStyle='#2A2014';c.fill();c.lineWidth=10;c.strokeStyle='#E9DEC8';c.stroke();
      lead(k.curve([[205,150],[300,330],[420,270],[560,420],[640,300],[760,520],[850,420]],120));
      [[330,322,.6],[600,370,-.9],[700,425,1]].forEach(function(q){c.save();c.translate(q[0],q[1]);c.rotate(q[2]);k.box(-5,-34,10,68,3,'#F4F6F4','#B4BBB6',1);k.box(-9,-52,18,20,3,'#F4F6F4','#B4BBB6',1);c.restore()});
      c.save();c.translate(905,520);c.rotate(.05);unit(-125,-180);c.restore();
      c.beginPath();c.moveTo(560,520);c.lineTo(600,570);c.lineTo(588,640);c.lineTo(630,700);c.lineWidth=4;c.strokeStyle='rgba(70,45,15,.55)';c.stroke();
    }else{
      lead([[905,600],[905,760],[905,940]]);
      unit(780,250);[690,780,870].forEach(function(y){k.box(868,y-12,74,28,5,'rgba(30,20,5,.25)');k.box(864,y-16,82,28,5,k.grad(864,0,946,0,['#151817','#565F5B','#232826']),'#0E1110',1.5);k.screw(875,y-2,5,0,0,true);k.screw(935,y-2,5,0,0,true)});
      k.box(858,606,94,40,8,k.grad(858,0,952,0,['#151817','#565F5B','#1B1F1D']),'#0E1110',1.5);
      shadow(250,330,330,200,8,6,10);k.box(250,330,330,200,8,'#FFFFFF','#8F9B95',2);k.text('EV charger',415,382,38,'#13241F',{weight:700});k.text('Own circuit, 32 A',415,432,28,'#33483F',{weight:500,max:290});k.text('Tested January 2027',415,476,28,'#33483F',{weight:500,max:290});[[268,348],[562,348],[268,512],[562,512]].forEach(function(q){k.screw(q[0],q[1],7,0,0,true)});
    }},
  colours:function(bad){
    plaster('#E6EBE8');c.fillStyle=k.grad(0,0,0,H,['#DDC295','#CFAF7B','#B9955F']);c.fillRect(0,0,W,H);c.save();for(var i=0;i<60;i++){var y=i*15+r(i)*9;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(400,y+r(i+3)*18-9,800,y-r(i+5)*18+9,W,y+r(i+7)*10-5);c.lineWidth=.8+r(i+9)*2;c.strokeStyle='rgba(95,60,20,'+(.07+r(i+11)*.14)+')';c.stroke()}c.restore();
    [[250,'red','black','Before 2004'],[640,'brown','blue','Since 2006']].forEach(function(q,n){var y=q[0];
      [[-92,q[1]],[0,'earth'],[92,q[2]]].forEach(function(w,j){var e=y+w[0]*1.25;k.off(10,16,function(){k.line(k.curve([[560,y+w[0]*.28],[680,y+w[0]*.55],[790,e],[960,e]],60),34,'rgba(40,20,5,.22)')});
        k.copper([[930,e],[1000,e],[1068,e]],15);k.core(k.curve([[560,y+w[0]*.28],[680,y+w[0]*.55],[790,e],[960,e]],60),w[1],30)});
      k.cable([[-60,y],[250,y],[590,y]],118,.5);
      shadow(70,y-34,330,68,5,4,7);k.box(70,y-34,330,68,5,'#FFFFFF','#9FA8A2',1.5);k.text(q[3],235,y+2,37,'#13241F',{weight:650,max:300})});
  },
  report:function(bad){
    c.fillStyle=k.grad(0,0,W,H,['#1B5A4C','#12443A','#0F3D33']);c.fillRect(0,0,W,H);
    if(bad){
      c.save();c.translate(600,450);c.rotate(-.11);c.beginPath();c.moveTo(-190,-300);for(var i=0;i<=19;i++)c.lineTo(-190+i*20,-300+(i%2?10:0));c.lineTo(198,290);for(i=19;i>=0;i--)c.lineTo(-196+i*20.6,296+(i%2?10:-3));c.closePath();c.save();c.translate(10,18);c.fillStyle='rgba(0,0,0,.28)';c.fill();c.restore();c.fillStyle='#F8F6EC';c.fill();
      c.strokeStyle='rgba(60,60,40,.14)';c.lineWidth=2;[[-190,-40,190,-110],[-60,-300,20,290],[-190,160,60,-20]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke()});
      hand('Electrics',-140,-200,64,-.03);hand('fuse box + bits',-140,-90,46,-.02);hand('£400 cash',-140,40,62,-.03);hand('ta, Dave',-20,190,44,-.08);c.beginPath();c.moveTo(-142,74);c.bezierCurveTo(-60,62,40,80,130,60);c.lineWidth=4;c.strokeStyle='#26408B';c.stroke();c.restore();
    }else{
      c.save();c.translate(600,470);c.rotate(.012);k.box(-412,-388,840,900,4,'rgba(0,0,0,.18)');k.box(-426,-400,840,900,4,'#E6EBE8');k.box(-420,-410,840,900,4,'#FFFFFF');
      k.text('Electrical Installation Certificate',-370,-352,34,'#13241F',{align:'left',weight:700});k.text('Sample. New consumer unit, 3-bed terrace, Leeds LS6',-370,-308,22,'#4A5E57',{align:'left',weight:500});
      k.box(-370,-274,740,44,2,'#0F3D33');[['Circuit',-350],['Size',-70],['Cuts out in',60],['Result',250]].forEach(function(q){k.text(q[0],q[1],-252,23,'#FFFFFF',{align:'left'})});
      [['Cooker','32 A','24 ms'],['Kitchen sockets','32 A','22 ms'],['Lounge sockets','20 A','26 ms'],['Bedroom sockets','20 A','23 ms'],['Boiler','6 A','21 ms'],['Smoke alarms','6 A','25 ms'],['Lounge lights','6 A','22 ms'],['Bedroom lights','6 A','24 ms']].forEach(function(q,i){var y=-206+i*42;if(i%2)k.box(-370,y-21,740,42,0,'#F1F5F2');k.text(q[0],-350,y,23,'#13241F',{align:'left',weight:500});k.text(q[1],-70,y,23,'#13241F',{align:'left',weight:500});k.text(q[2],60,y,23,'#13241F',{align:'left',weight:500});k.text('Pass',250,y,23,'#1E6B45',{align:'left',weight:700})});
      /* photo of the inside, paper-clipped */
      c.save();c.translate(190,278);c.rotate(.045);k.box(-172,-122,352,262,3,'rgba(0,0,0,.18)');k.box(-180,-130,352,262,3,'#FFFFFF','#C8D2CD',1.5);
      var o=document.createElement('canvas');o.width=1000;o.height=600;Board.paint(o.getContext('2d'),1000,600,2.45,{light:1,time:1,sway:0,cam:{s:1.28,x:-265,y:-980}});c.drawImage(o,-164,-114,320,192);k.text('Inside, before the cover went on',-4,105,19,'#33483F',{weight:500,max:310});c.restore();
      k.text('Tested by',-370,196,22,'#4A5E57',{align:'left',weight:500});hand('B Sugden',-370,246,52,-.05);c.beginPath();c.moveTo(-372,288);c.lineTo(-120,288);c.lineWidth=2;c.strokeStyle='#8FA199';c.stroke();k.text('Beth Sugden, 14 January 2027',-370,316,21,'#4A5E57',{align:'left',weight:500});
      c.restore();
    }}
};
return {names:Object.keys(D),draw:function(canvas,name,bad){c=canvas.getContext('2d');k=Board.Kit(c);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.save();D[name](bad);c.restore()}};
})();
