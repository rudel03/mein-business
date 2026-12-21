import * as THREE from 'three';
import * as W from '../world.js';
import {TX} from '../detail.js';
import {at,b,stage,actor,plane,desk,tiled,navy,gold,mint,red,snow} from './_betrieb.js';

function hall(s,c,open=false){
 tiled(s);
 b(s,0,2.4,-5,24,5,.3,0xf5ecd1,TX.brick([6,1]));
 b(s,0,4.77,-1,22,.15,9,0x697683);
 for(let i=-2;i<=2;i++){
  const x=i*3.47;
  for(let side of [-1,1]) b(s,x+side*1.6,1.79,-2,.2,3.58,5.6,navy);
  b(s,x,3.39,.51,3.2,.51,.28,navy);
  plane(s,x,3.39,.66,1.36,.34,'BOX '+(13+i));
  b(s,x,2.6,-4.76,2.5,.12,.08,0xfffdcc);
  if(!i && open) continue;
  const door=at(s,new THREE.Group(),x,3.16,.47);
  for(let k=0;k<16;k++)b(door,0,-.099-k*.196,0,3.02,.188,.089,k%2?0x058c9e:0x16aabb);
  b(door,0,-2.62,.08,.54,.11,.08,navy);
  if(i===1)c.tick.push(p=>door.scale.y=1-.6*W.ease(p));
 }
 for(let x=-8;x<=8;x+=4){
  b(s,x,4.45,1.45,2.9,.12,.3,snow);
  b(s,x,4.61,.8,.17,.24,7,navy)
 }
 for(let x=-10;x<10;x++)b(s,x,.005,1.06,.77,.01,.095,gold);
 b(s,0,4.03,.01,21,.11,.11,red);
}
function box(s,x,y,z){
 b(s,x,y+.35,z,.8,.7,.72,0xce8944); b(s,x,y+.353,z,.145,.715,.736,0xffd393);
 plane(s,x+.21,y+.36,z+.371,.28,.18,'↑ ↑')
}
function couch(s,z,sticker){
 const m=at(s,W.sofa(0xbd332c),0,0,z);
 for(let x of [-.9,.9])for(let q of [-.29,.29])b(m,x,.075,q,.13,.15,.13,navy);
 if(sticker)plane(m,.06,.33,.486,1.41,.32,'ZU VERSCHENKEN','#161220','#ffde43')
 return m
}
function panel(s,c,n){
 const months=n==='kalender',units=n==='schwelle'||n==='voll',num=months?12:units?20:13,cols=months?4:units?5:3;
 b(s,0,1.7,1.27,2.65,2.62,.2,navy);
 for(let side of [-1,1])b(s,side*.95,.22,1.28,.14,.44,.16,navy);
 plane(s,0,2.76,1.38,2.37,.37,months?'MONATE':units?'BELEGUNG':'52 WOCHEN');
 let chips=[];
 for(let i=0;i<num;i++){
  const w=2.36/cols,h=1.94/Math.ceil(num/cols),x=(i%cols-(cols-1)/2)*w,y=2.48-(Math.floor(i/cols)+.5)*h;
  const col=units&&i>=15&&n==='schwelle'?'#d64529':months?'#28739c':units?'#048656':'#e79b1a';
  plane(s,x,y,1.386,w*.90,h*.88,units?(col==='#d64529'?'FREI':'100'):months?String(i+1):'4 WO.', 'white',col);
  chips.push(plane(s,x,y,1.389,w*.91,h*.89,'·','#56778e','#273f56'))
 }
 c.tick.push(p=>chips.forEach((v,k)=>v.visible=p*1.43*num<k+1));
 c.view=[0,1.88,1.36,5.34,.32,.12]
}
const list=[
 ['kasse','13 MIETEN IM JAHR?'],['kalender','12 MONATE','white'],['umzug','UMZUGSTAG','white'],['treppe','ZU BREIT!','red'],
 ['vertrag','SELFSTORAGE'],['ben','NUR 4 WOCHEN'],['preis','25 € PRO WOCHE'],['beleg','28 TAGE','white'],['jahr','13 × 4 WOCHEN','green',.58],
 ['wert','1.300 € MIETE','green'],['gratis','KAUFPREIS: 0 €','yellow',.47],['leer','20 BOXEN'],['miete','HALLE + AUSBAU','white'],
 ['kosten','KOSTEN FÜR 4 WOCHEN','red'],['schwelle','15 MIETER = ±0 €','yellow',.47],['voll','VOR STEUERN & ARBEIT','green',.54],
 ['anwalt','POST VOM ANWALT','red'],['sofa','BEN KÜNDIGT','white'],['eigenbedarf','EIGENBEDARF','red',.28],['frist','4 WOCHEN!','yellow',.48],['ende','KOMMENTIER + FOLG','yellow']
];
export const {shots,sky}=stage(list,'indoor',(s,c,n)=>{
 const person=(x,z,mode='show',mood='happy',role='boss',ry=0)=>actor(s,c,x,z,role,mode,mood,ry);
 if(n==='umzug'||n==='treppe'){
  tiled(s);
  b(s,0,2.35,-3.12,12,4.7,.2,0xf2e5b7,TX.wallpaper([4,1]));
  for(let j of [-1,1])b(s,j*2.35,2.31,-.76,3,4.62,.28,0xffecc4,TX.plaster([2,2]));
  for(let i=0;i<8;i++)b(s,0,.108*(i+1),-.77-i*.29,1.7,.216*(i+1),.29,0xb4845c,TX.wood([1,1]));
  couch(s,.22);box(s,-1.62,0,.37);
  if(n==='umzug')person(1.34,.79,'shrug','shock','ben',-.49);
  c.view=n==='treppe'?[0,1.09,.29,4.49,-.52,1.68]:[0,1.34,.53,7.77,1.24,.32];return
 }
 const show=['gratis','wert','sofa','eigenbedarf','leer','miete','ende'].includes(n);
 hall(s,c,show);
 if(['kalender','jahr','schwelle'].includes(n)){panel(s,c,n);return}
 if(['wert','gratis','sofa','eigenbedarf','ende'].includes(n)){
  const m=couch(s,-.39,n==='gratis');
  box(s,-.99,0,-1.4);box(s,-.99,.7,-1.4);
  if(n==='eigenbedarf'){
   // An der Rückenlehne kleben nun zwei große Wackelaugen.
   for(let x of [-.29,.29]){
    at(m,W.ball(.146,snow,2),x,.93,-.175);
    const pupil=at(m,W.ball(.058,navy,2),x,.93,-.046);
    c.tick.push((p,t)=>pupil.position.x=x+.05*Math.sin(t*5))
   }
   b(m,0,.796,-.232,.27,.025,.02,navy).rotation.z=.15
  }
  if(n==='ende')person(0,1.31,'point','smug');
  c.view=({wert:[0,1,-.28,5.66,1.46,1.2],gratis:[0,.54,.05,3.28,.19,.6],sofa:[0,1.21,.1,6.42,-.75,.3],eigenbedarf:[0,.86,-.29,3.09,-.26,.09],ende:[0,1.43,1.35,4.85,.54,.61]})[n];return
 }
 if(n==='leer'||n==='miete'){
  person(-.66,1.74,n==='leer'?'shrug':'show','sad');
  for(let i=0;i<3;i++)box(s,1.49,.7*i,1.5);
  c.view=n==='leer'?[0,1.73,.54,9.23,3.41,1.6]:[0,1.65,1.12,6.52,-2.01,.22];return
 }
 if(n==='ben'||n==='vertrag'){
  person(-.73,1.76,'show','happy','boss',.72);person(.65,1.94,n==='ben'?'point':'letter','smug','ben',-.42);
  c.view=n==='ben'?[.61,1.78,1.93,3.69,.28,.16]:[0,1.46,1.8,6.84,1,.6];return
 }
 if(n==='anwalt'||n==='frist'){
  person(0,1.71,n==='anwalt'?'letter':'shrug','shock');
  if(n==='frist'){box(s,.76,0,2.08);box(s,-.83,0,2.12)}
  c.view=n==='frist'?[0,1.33,1.73,5.11,-.57,.32]:[0,1.82,1.85,3.65,.61,.53];return
 }
 const tills={kasse:['MIETE','LAGERBOX'],preis:['4 × 25 €','BEISPIEL'],beleg:['100 €','ALLE 4 WOCHEN'],kosten:['−1.500 €','BEISPIEL'],voll:['+500 €','20 VON 20']};
 const [amt,title]=tills[n];
 const g=at(s,new THREE.Group(),0,0,1.68);
 person(0,1.55,n==='kosten'?'shrug':'show',n==='kosten'?'sad':'smug');
 desk(g,c,amt,title,n==='kosten'?'#ad292a':n==='voll'?'#008250':'#16324a');
 c.view=({kasse:[0,1.43,1.87,5.59,-.84,.81],preis:[0,1.34,2,4.88,.75,.22],beleg:[0,1.04,2.11,4.43,-.93,1.26],kosten:[0,1.45,1.94,5.91,1.41,.4],voll:[0,1.38,1.98,5.07,-.63,.19]})[n]
});
