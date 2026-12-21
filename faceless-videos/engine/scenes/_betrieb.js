// Kleine Bühnen für die Lagerhalle und die Baustelle, mit dem Figuren- und Lichtsystem von 016.
import * as THREE from 'three';
import * as W from '../world.js';
import { TX, tbox } from '../detail.js';
export const navy=0x16324a, gold=0xffb400, mint=0x00a898, red=0xe54632, snow=0xfff9e9;
export function at(g,m,x=0,y=0,z=0){m.position.set(x,y,z);g.add(m);return m}
export function b(g,x,y,z,w,h,d,c,tex){return at(g,tex?tbox(w,h,d,c,tex):W.box(w,h,d,c),x,y,z)}
export function plane(g,x,y,z,w,h,label,fg='#ffffff',bg='#16324a'){
 const cv=document.createElement('canvas');cv.width=Math.round(160*w/h);cv.height=160;
 const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,cv.width,160);
 c.fillStyle=fg;c.font='900 110px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(label,cv.width/2,86,cv.width*.93);
 const map=new THREE.CanvasTexture(cv);map.colorSpace=THREE.SRGBColorSpace;
 return at(g,new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map})),x,y,z)
}
export function stage(entries,sky,setup){
 const result={shots:{},sky:{}};
 for(const [name,text,color='yellow',delay=.08] of entries){
  result.sky[name]=sky;
  result.shots[name]={
   setup(s,c){
    c.tick=[];c.view=[0,1.35,0,5.6,.65,.56];
    setup(s,c,name);
    const [x,y,z,r]=c.view;
    if(text){
     const label=at(s,W.tag(text,color,Math.min(.61,10.6/text.length)),x,y+.302*r,z);
     c.tick.push((p,t)=>W.popIn(label,(p-delay)*7))
    }
   },
   update(t,d,cam,c){
    const p=W.clamp01(t/d);for(const f of c.tick) f(p,t);
    const [x,y,z,r,slide=.45,up=.4]=c.view;
    W.camMove(cam,[x+slide,y+up,z+r*1.04],[x-slide*.46,y+up*.64,z+r*.93],[x,y,z],[x,y,z],p)
   }
  }
 }
 return result
}
export function actor(s,c,x,z,role='boss',mode='show',mood='happy',ry=0){
 const worker=role==='worker', guest=role==='ben',artist=role==='painter';
 const m=at(s,W.person({shirt:guest?0x8744c7:artist?snow:worker?0xf96823:mint,pants:navy,cap:guest?0x462069:artist?0x2778be:gold}),x,0,z);
 m.rotation.y=ry; W.face(m,mood);
 const u=m.userData;
 if(worker||artist){
  b(u.head,0,.255,.145,.59,.045,.48,worker?gold:0x2778be);
  for(const a of [-1,1]) b(u.torso,a*.19,.01,.193,.068,.66,.025,worker?0xfff69d:0x326db3);
  b(u.torso,0,-.11,.211,.43,.27,.04,worker?0xffd24f:0x326db3)
 }
 if(mode==='phone')b(u.armR,-.084,-.41,.03,.109,.37,.216,navy);
 if(mode==='letter'){
  b(u.armR,-.34,-.67,.04,.84,.034,.54,snow);
  const label=plane(u.armR,-.34,-.698,.04,.71,.18,guest?'VERTRAG':'KANZLEI');
  label.rotation.x=Math.PI/2
 }
 c.tick.push((p,t)=>{
  W.pose.reset(m); W.pose.idle(m,t); u.head.rotation.y=.24*Math.sin(t*2.7);u.head.rotation.x=.06*Math.sin(t*5);
  if(mode==='show') {u.armR.rotation.z=.95+.26*Math.sin(t*4);u.armL.rotation.x=-.69-.35*Math.sin(t*3)}
  if(mode==='point'){u.armR.rotation.x=-1.52+.16*Math.sin(t*5);u.armR.rotation.z=.1;u.head.rotation.y=0}
  if(mode==='shrug'){u.armR.rotation.z=1.1+.4*Math.sin(t*4);u.armL.rotation.z=-u.armR.rotation.z}
  if(mode==='phone'){u.armR.rotation.x=-2.84+.04*Math.cos(t*7);u.head.rotation.z=-.16}
  if(mode==='letter'){W.pose2.carry(m);u.head.rotation.x=.45*(1-W.ease(p));u.head.rotation.y=0}
 });
 return m
}
export function desk(s,c,amount,heading,ton='#16324a'){
 at(s,W.table(4.3),0,0,.57);
 b(s,0,.615,1.07,3.8,.53,.06,navy);
 plane(s,0,.62,1.105,2.1,.37,heading,'white',ton);
 const g=at(s,new THREE.Group(),0,.9,.55);
 b(g,0,.342,0,1.81,.69,.19,navy);
 plane(g,0,.35,.103,1.69,.526,amount,'#fff3b7',ton);
 for(let i=0;i<8;i++)b(s,-1.23,.913+.045*i,.47,.45,.045,.34,i%2?mint:0x53c987);
 at(s,W.cyl(.16,.135,.38,red),1.2,1.08,.56);
 c.tick.push((p,t)=>{g.rotation.y=.08*Math.sin(t*1.7)})
}
export function tiled(s){
 b(s,0,-.101,0,32,.2,28,0xc0cddb,TX.parquet([8,7]))
}
