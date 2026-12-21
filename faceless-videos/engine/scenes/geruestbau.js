import * as THREE from 'three';
import * as W from '../world.js';
import {TX} from '../detail.js';
import {at,b,stage,actor,plane,desk,navy,gold,mint,red,snow} from './_betrieb.js';

function facade(s,finish,second){
 b(s,0,5,-5.4,10,10,6,finish?0x75d4cf:second?0xf08d57:0xffdd9c,TX.plaster([5,5]));
 b(s,0,10.15,-5.4,10.48,.3,6.54,navy);
 b(s,3.8,10.59,-4.58,.65,.95,.75,0x793630,TX.brick([1,1]));
 b(s,0,.32,-2.36,10,.64,.18,0x777e84);
 for(const x of [-3.32,0,3.32])for(let row=0;row<3;row++){
  const y=row*3.1+1.91;
  if(row===0&&x===0){
   b(s,0,1.39,-2.28,1.71,2.78,.23,navy);
   b(s,0,1.72,-2.14,1.33,1.39,.1,0x5782ac);
   b(s,.55,1.3,-2,.1,.4,.14,gold);continue
  }
  b(s,x,y,-2.36,1.92,1.93,.11,snow);
  b(s,x,y,-2.27,1.68,1.68,.09,0x284d6b);
  b(s,x,y,-2.21,.085,1.76,.06,snow);
  b(s,x,y+.31,-2.21,1.7,.064,.06,snow);
  b(s,x,y-.97,-2.21,2.13,.14,.53,snow);
 }
}
function scaffold(s,z,accent){
 const steel=0x9caab5;
 for(let j=0;j<=4;j++){
  const x=j*2.5-5;
  for(let dz of [-.9,0]){
   b(s,x,.071,z+dz,.26,.142,.27,navy);
   at(s,W.cyl(.052,.052,10.3,steel,8),x,5.23,z+dz);
   for(let h of [2.4,4.8,7.2,9.6])b(s,x,h,z+dz,.17,.15,.17,accent)
  }
  for(let y of [2.4,4.8,7.2,9.6]){
   b(s,x,y-.07,z-.45,.11,.14,1.07,navy);
   if(j===4)continue;
   b(s,x+1.25,y,z-.45,2.44,.115,.9,steel);
   b(s,x+1.25,y+.11,z,2.46,.17,.057,accent);
   for(let h of [.48,.91])b(s,x+1.25,y+h,z,2.5,.052,.045,steel);
   if(j===0||j===3)b(s,x+1.25,y-1.16,z+.06,3.46,.075,.075,steel).rotation.z=j===0?.765:-.765
  }
 }
}
function bucket(s,x,z){
 at(s,W.cyl(.41,.34,.72,snow,24),x,.36,z);at(s,W.cyl(.42,.42,.055,mint,24),x,.728,z);
 at(s,W.cyl(.392,.366,.25,navy,24),x,.37,z);
 b(s,x,.984,z,.06,.47,.06,navy);
 b(s,x-.14,1.19,z,.35,.04,.05,navy);
 b(s,x-.3,1.35,z,.05,.35,.06,navy);
 at(s,W.cyl(.113,.113,.72,mint,16),x,1.51,z).rotation.z=Math.PI/2
}
function stand(s,c,x,z,caption){
 const g=at(s,new THREE.Group(),x,0,z);
 for(let a of [-1,1]) b(g,a*.54,.76,0,.081,1.52,.083,navy);
 b(g,0,1.47,0,1.56,1.32,.19,snow);
 plane(g,0,1.86,.11,1.46,.4,caption);
 for(let i=0;i<4;i++)b(g,0,1.5-i*.13,.103,1.14-i*.13,.062,.015,navy);
 const flag=b(g,.41,1.29,.17,.22,.21,.03,red);
 c.tick.push((p,t)=>flag.rotation.z=.1*Math.sin(t*5));
 return g
}
const data=[
 ['maler','+100 € IM BEISPIEL'],['woche','1 WOCHE LÄNGER','white'],['chef','ABSAGEN?','red'],
 ['haus','MONTAG','white'],['mass','10 m × 10 m'],['flaeche','10 € PRO m²'],['angebot','100 m²','white'],
 ['fahrt','ANLIEFERUNG','white'],['pruefung','4 WOCHEN INKLUSIVE'],['rolle','HANDWERKSROLLE','green'],
 ['brett','SO NICHT!','red'],['aufwand','PERSONAL + TRANSPORT','white'],['rest','VOR STEUERN & ARBEIT','green'],
 ['eimer','MALER FÄLLT AUS','red'],['extra','WOCHE 5'],['folge','ZWEITER AUFTRAG','white'],['ersatz','ERSATZGERÜST','red'],
 ['verlust','100 € − 180 €','red'],['ergebnis','200 € − 80 €','green'],['fertig','FREITAG','green'],
 ['farbe','NOCH EIN ANSTRICH?','white',.24],['handy','10 SEKUNDEN SPÄTER','white',.28],
 ['doppelt','NOCH EIN GERÜST?','yellow',.56],['ende','KOMMENTIER + FOLG']
];
export const {shots,sky}=stage(data,'day',(s,c,n)=>{
 const painted=['fertig','farbe','handy','doppelt','ende'].includes(n);
 const next=['folge','ersatz'].includes(n);
 b(s,0,-.34,0,150,.30,140,0x93bd63);
 b(s,0,-.052,2,17,.104,10,0xeff3fc,TX.cobble([4,3]));
 for(let i of [-1,1]){
  at(s,W.tower(3,i===1?0xf2bc73:0xffc7ac),i*10,0,-6.8);
  const a=at(s,W.tree(1.23),i*6.38,0,.04);W.sway(s,a,.018,1.3)
 }
 W.birds(s,6,[0,16,-14]);
 facade(s,painted,next);
 if(!['haus','mass','flaeche','fahrt','folge'].includes(n)) scaffold(s,-1.16,next?mint:gold);
 const man=(x,z,action='show',mood='happy',role='worker',r=0)=>actor(s,c,x,z,role,action,mood,r);
 const views={haus:[0,5.2,-2.4,21.8,-6.4,2.5],mass:[0,4.8,-2.4,20.2,.35,-.4],
   fertig:[0,5.3,-1,22.4,6,1.35],doppelt:[0,5,0,23,10,3.54],woche:[0,3.24,-1.1,13,-3.3,1.9]};
 if(views[n]){
  c.view=views[n];
  if(n==='doppelt')scaffold(s,.86,0xe93131);
  if(n==='mass'){
   b(s,0,10.61,-2,10,.095,.1,red);
   b(s,-5.11,5,-2,.09,10,.09,red)
  }
  man(-1.3,1.8,'show','happy','worker',.56);man(.9,1.7,'point','smug',n==='doppelt'?'painter':'ben',-.83);
  return
 }
 if(n==='aufwand'||n==='ersatz'){
  const lorry=at(s,W.truck(snow,n==='ersatz'?mint:gold),-1.6,0,-.08);
  lorry.scale.setScalar(.68);lorry.rotation.y=Math.PI/2;
  for(let i=0;i<6;i++)b(lorry,0,3.72+i*.136,-.7,1.86,.13,5.2,i%2?navy:gold);
  plane(lorry,-1.28,2.38,-1.15,3.59,.78,n==='ersatz'?'ERSATZ':'TRANSPORT').rotation.y=-Math.PI/2;
  if(n==='aufwand'){
   man(-.75,1.56,'show','happy','worker',.52);man(.9,1.46,'point','sad','worker',-.52);
   c.view=[0,1.85,1.09,8.07,1.72,.8];
  }else{
   man(1,1.33,'phone','shock');
   c.tick.push(p=>lorry.position.x=-3.63+1.49*W.ease(p));
   c.view=[0,1.54,1.12,8.21,-1.98,.59]
  }
  const total=at(s,W.tag(n==='ersatz'?'−180 €':'−800 €','red',.55),0,3.36,.97);
  c.tick.push(p=>W.popIn(total,7*(p-.5)));
  return
 }
 if(n==='verlust'){
  // Auf dem Rechenbrett bleiben die zwei unterschiedlich langen Balken sichtbar.
  b(s,0,1.66,1.1,2.73,2.47,.12,navy);
  for(const x of [-.99,.99])b(s,x,.23,1.1,.14,.46,.12,navy);
  for(const [y,col,max,text] of [[2.34,mint,1.27,'+100 €'],[1.86,red,2.29,'−180 €']]){
   const bar=b(s,0,y,1.21,max,.42,.075,col);
   plane(s,-.56,y,1.28,.97,.28,text);
   c.tick.push(p=>{bar.scale.x=W.ease(W.clamp01(p*2));bar.position.x=-1.145+max*bar.scale.x/2})
  }
  const delta=plane(s,0,1.05,1.2,2.05,.63,'−80 €','white','#ab2025');
  c.tick.push(p=>delta.visible=p>.52);
  c.view=[0,1.85,1.2,5.54,.47,.12];return
 }
 if(n==='extra'){
  stand(s,c,.63,.79,'+100 €').rotation.y=-.12;
  man(-.63,1.07,'shrug','sad');
  c.view=[.04,1.48,1,6.18,-.61,.39];return
 }
 const receipts={angebot:['1.000 €','ANGEBOT'],rest:['200 €','ÜBRIG'],ergebnis:['120 €','VOR STEUERN']};
 if(receipts[n]){
  const [amt,title]=receipts[n],bad=amt[0]==='−';
  const comp=Object.keys(receipts).indexOf(n);
  const x=comp%3===0?1.18:-1.22;
  const g=at(s,new THREE.Group(),x,0,.89);
  desk(g,c,amt,title,bad?'#b52924':n==='ergebnis'?'#047a5d':'#16324a');
  man(x,.69,bad?'shrug':'show',bad?'shock':'smug');
  c.view=[x,1.41,1.2,4.42+comp*.21,comp%2?.88:-.87,.14+.29*(comp%3)];return
 }
 if(n==='fahrt'){
  const truck=at(s,W.truck(snow,red),0,0,1.1);truck.rotation.y=Math.PI/2;
  for(let i=0;i<5;i++)b(truck,0,3.72+i*.136,-.7,1.86,.13,5.2,i%2?navy:gold);
  const badge=plane(truck,-1.28,2.38,-1.15,3.6,.7,'GERÜSTBAU');badge.rotation.y=-Math.PI/2;
  c.tick.push(p=>truck.position.x=-3+p*4.3);
  c.view=[0,2,1.54,12,4.45,1.4];return
 }
 if(n==='brett'){
  for(let x of [-.97,.97]){
   for(let dx of [-.25,.25])b(s,x+dx,.65,.4,.07,1.3,.11,navy);
   for(let i=0;i<5;i++)b(s,x,.15+i*.254,.41,.53,.065,.09,navy);
   b(s,x,.65,-.04,.45,1.41,.054,navy).rotation.x=.47
  }
  b(s,0,1.37,.4,2.99,.14,.75,0x4abce0);
  man(0,-.18,'shrug','angry');c.view=[0,1.32,.37,6.7,1.08,.7];return
 }
 if(n==='eimer'){bucket(s,0,1.1);c.view=[0,.84,1.07,3.38,-.83,.89];return}
 if(n==='maler'||n==='farbe'){
  bucket(s,.62,1.49);
  man(-.52,1.28,n==='maler'?'shrug':'phone',n==='maler'?'shock':'happy',n==='maler'?'worker':'painter',.3);
  c.view=n==='maler'?[0,1.26,1.18,5.72,.96,.78]:[0,1.6,1.32,4.94,-1,.53];return
 }
 if(['pruefung','folge','rolle','flaeche'].includes(n)){
  stand(s,c,.63,.79,({rolle:'EINTRAG',folge:'BAUSTELLE B',pruefung:'GEPRÜFT',flaeche:'100 m²'})[n]).rotation.y=-.19;
  man(-.69,.61,n==='folge'?'phone':'show',n==='folge'?'shock':'happy','worker',.28);
  c.view=({rolle:[0,1.61,.56,5.85,-.59,.48],folge:[0,1.88,.8,8.35,1.87,1.25],pruefung:[0,1.6,.4,6.51,-1.25,.28],flaeche:[0,1.4,.58,6.52,.74,.77]})[n];return
 }
 man(0,1.04,n==='ende'?'point':n==='chef'?'shrug':'phone',n==='chef'?'sad':n==='handy'?'shock':'happy');
 c.view=n==='ende'?[0,1.46,1.1,5.05,.81,.39]:[0,1.78,1.1,n==='chef'?3.26:3.85,n==='chef'?.37:-.46,.08]
});
