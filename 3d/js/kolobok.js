// Мультфильм «Колобок»: герои сделаны в Blender, режиссура — по времени записи рассказчицы
import {T,$,now,mix,cl,sm,lin,back,inn,out,V,run,wait,after,sc,cam,S,view,fit,akter,stage,drop,start,burst,TIME} from './dvig.js';
import {svoi} from './tanec.js';import {TIMES} from './svet.js';import {W,rbox} from './ostrov.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,fx,fly} from './fx.js';
import {izba,les,dvor,HILL} from './skazka.js';import {GOL} from './kolobok-golos.js';
/* начало каждой страницы записи */
export const OFF=[0,3.4,30.4,51.9,84.2,111.8,138.2,175.0],END=207.5;
const TM=o=>TIMES.push(o)-1;
const UT=TM({top:'#4aa3f0',mid:'#9fdcff',bot:'#ffe7bd',sun:'#ffd9a0',si:4.3,sd:[-4.4,4.6,4.6],hs:'#cfe6ff',hg:'#9fae5a',hi:.8,env:.32,fog:'#d8ecff',night:0,exp:1.0}),IZ=TM({top:'#6fb8f5',mid:'#bfe6ff',bot:'#ffe7bd',sun:'#ffdcae',si:3.3,sd:[-1.7,4.6,5.6],hs:'#ffe9cf',hg:'#b07a4a',hi:.95,env:.34,fog:'#ffe9cf',night:0,exp:1.03}),DN=TM({top:'#2f8cf0',mid:'#86d2ff',bot:'#e8f6d0',sun:'#fff0cc',si:4.2,sd:[-3.6,6.0,4.2],hs:'#cbe6ff',hg:'#8fae5a',hi:.8,env:.33,fog:'#d3ecdf',night:0,exp:1.0}),VL=TM({top:'#2a5c9e',mid:'#6fa6cf',bot:'#b9d8c8',sun:'#e8f0ff',si:3.1,sd:[-3.0,6.2,3.4],hs:'#a9cbe8',hg:'#4f7a58',hi:.9,env:.32,fog:'#9cc4c4',night:0,exp:1.03}),MD=TM({top:'#2b86ea',mid:'#7accff',bot:'#fff0c0',sun:'#ffe6ac',si:4.5,sd:[-2.6,6.4,4.0],hs:'#d6ebff',hg:'#a0b05a',hi:.8,env:.33,fog:'#e2f0cf',night:0,exp:1.0}),ZK=TM({top:'#4a3a9a',mid:'#ff9a6a',bot:'#ffd08a',sun:'#ffc98a',si:3.8,sd:[-5.4,3.6,3.8],hs:'#ffd2b0',hg:'#b0803f',hi:.8,env:.32,fog:'#ffc493',night:.12,exp:1.0});
const SETS={},mk={izba,dvor,l1:()=>les(1),l2:()=>les(2),l3:()=>les(3),l4:()=>les(4)};const VERT=()=>innerWidth<innerHeight*.85;let fg=[11,34];const FOG={izba:[30,80],dvor:[14,44],l1:[11,34],l2:[8,27],l3:[11,34],l4:[10,32]};let set_='';
function use(n,tod){for(const k in SETS)SETS[k].visible=k===n;set_=n;S.set(tod);fg=FOG[n];}
/* ---- актёры ---- */
const H={},SC={ded:.62,baba:.6,hare:.6,wolf:.72,bear:.84,fox:.7};const HERO=Object.keys(SC);
/* колобок — голова-шар на оси: катится, прыгает, поёт */
const K={k:.42,ang:0,ax:V(0,0,-1),want:0};
function kInit(a){K.a=a;a.h.r.arms.forEach(o=>o.visible=false);a.h.r.legs.forEach(o=>o.visible=false);a.h.r.tail.visible=false;const up=a.g.children[0],pv=new T.Group;pv.position.y=.6;a.g.add(pv);pv.add(up);K.pv=pv;K.up=up;a.scale(K.k);a.wag=0;}
const kR=()=>.6*K.a.k;
const ch=(f,k=.5)=>()=>f().lerp(cam.position,k);
const place=(a,x,z,yaw=0,y=0)=>{svoi(a);a.pre=null;for(const i of[0,1])a.reach(i,null);a.set({tg:0,ck:0,mw:1,sm:1});for(const q in a.v)a.v[q]=0;a.g.position.set(x,y,z);a.g.rotation.set(0,0,0);a.s.yaw=a.t.yaw=yaw;a.live=1;a.sit=0;a.sp=null;a.wag=.2;stage(a);if(a!==K.a)a.scale(SC[a.name]);else{a.scale(K.k);K.ang=0;K.pv.quaternion.identity();K.fix=null;}a.look=()=>cam.position;};
/* cast({имя:[x,z,поворот,y]}) — кто в кадре; остальных убрать */
function cast(o){for(const n of[...HERO,'kolobok']){const a=n==='kolobok'?K.a:H[n];if(o[n])place(a,...o[n]);else{a.dance=null;drop(a);}}}
/* рассказчица говорит за героя: рот по громкости записи */
const TK=[];const talk=(a,p,s0,s1,o={})=>TK.push({a,p,t0:OFF[p]+s0,t1:OFF[p]+s1,o});
const env=T_=>{for(let p=7;p>0;p--)if(T_>=OFF[p]){const e=GOL[p-1].e,x=(T_-OFF[p])/.04,i=x|0;return i>=e.length-1?0:mix(e[i],e[i+1],x-i);}return 0;};
/* ---- движение колобка ---- */
function kRoll(to,d,e=sm,turns=null,face=true){const a=K.a,p=a.g.position.clone(),dx=to.x-p.x,dz=to.z-p.z,L=Math.hypot(dx,dz)||.001;K.ax.set(dz/L,0,-dx/L);const n=turns??Math.max(1,Math.round(L/(TAU*kR()))),g0=K.gen=(K.gen||0)+1;if(face)a.turn(Math.atan2(dx,dz)*.72);let lp=0;return run(d,k=>{if(K.gen!==g0)return;a.g.position.lerpVectors(p,to,k);K.ang=n*TAU*k;const q=Math.hypot(a.g.position.x-p.x,a.g.position.z-p.z);if(q-lp>.42&&set_!=='izba'){lp=q;burst(a.g.position.x-dx/L*.15,.05,a.g.position.z,2,.22,C('#e2c08a'),'b',1.1);}},e).then(()=>{if(K.gen===g0)K.ang=0;});}
async function kHop(h,d,to,o={}){const a=K.a,g0=K.gen=(K.gen||0)+1;a.v.sq-=3.2;await wait(.07);const p=a.g.position.clone();a.v.sq+=5;if(o.spin){K.ax.set(0,0,-Math.sign((to||p).x-p.x)||-1);}await run(d,k=>{if(K.gen!==g0)return;if(to)a.g.position.lerpVectors(p,to,k);a.g.position.y=mix(p.y,(to||p).y,k)+h*4*k*(1-k);if(o.spin)K.ang=o.spin*TAU*sm(k);},lin);if(K.gen!==g0)return;K.ang=0;a.v.sq-=4.2;if(set_!=='izba')burst(a.g.position.x,a.g.position.y+.05,a.g.position.z,5,.3,C('#fff3d6'),'b');}
/* поёт: подпрыгивает в такт (120 уд/мин), качается, глаза щурятся */
const B0=t=>(t-T0)*2;let T0=0;
const sing=()=>{const a=K.a;a.dance=(t,x)=>{const b=B0(t),s=Math.sin(b*Math.PI);x.s.jump=.34*Math.abs(Math.sin(b*Math.PI));x.t.hz=.26*Math.sin(b*Math.PI*.5);x.t.sq=1.02-.07*Math.cos(b*TAU);x.t.brow=.6;x.joy=(b%16)<3.5?1:0;x.t.hy=.1*s;};};
const hush_=()=>{K.a.dance=null;K.a.joy=0;K.a.set({hz:0,hy:0,sq:1,brow:0});};
/* слушатели */
const listen=(a,m=1)=>{a.look=ch(()=>K.a.eyes(),.42);a.dance=(t,x)=>{const b=B0(t),s=Math.sin(b*Math.PI*.5);x.t.lean=.09*m*s;x.t.hy=-.1*m*s;x.t.aL=.35+.35*m*Math.max(0,s);x.t.aR=.35+.35*m*Math.max(0,-s);x.t.sq=1-.035*m*Math.cos(b*TAU*.5);x.t.brow=.45;x.t.ear=.12*Math.sin(b*Math.PI);if(m>1.4)x.s.jump=.1*Math.abs(Math.sin(b*Math.PI*.5));};};
const calm=a=>{a.dance=null;a.s.jump=0;a.set({lean:0,hy:0,aL:.25,aR:.25,sq:1,brow:0,ear:0,fL:0,fR:0,mouth:0});};
/* ---- реквизит ---- */
const PF=(()=>{const tx=tex(128,128,x=>{const q=x.createRadialGradient(64,64,2,64,64,62);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.4,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128);}),L=[...Array(60)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.t=9;s.l=1;sc.add(s);return s;});let j=0;return {add(x,y,z,vx,vy,vz,r,l,op=.75){const s=L[j++%60];Object.assign(s,{t:0,l:l*1.3,vx,vy,vz,r:r*3.2,op});s.position.set(x,y,z);s.material.rotation=Math.random()*6;},tick(dt){for(const s of L){s.t+=dt;const k=s.t/s.l;s.visible=k<1;if(k<1){const f=Math.exp(-1.4*dt);s.vx*=f;s.vz*=f;s.position.x+=s.vx*dt;s.position.y+=s.vy*dt*(1-k*.5);s.position.z+=s.vz*dt;s.scale.setScalar(s.r*(.5+1.1*k));s.material.opacity=s.op*Math.min(1,k*8)*(1-k);}}}};})();
const PR=new T.Group;sc.add(PR);
const wing=(()=>{const g=new T.Group;for(let i=0;i<6;i++){const a=(i-2.5)*.2,m=me(sph(.1,14),std('#ffffff',{roughness:.9}),Math.sin(a)*.2,-.24-.05*Math.cos(a*2),0,g);m.scale.set(.42,2.0-.12*Math.abs(i-2.5),.16);m.rotation.z=a;}me(sph(.06,12),std('#ffc9a0'),0,-.04,0,g);return g;})();
const bowl=(()=>{const g=new T.Group;const t=tex(256,64,x=>{x.fillStyle='#d9743a';x.fillRect(0,0,256,64);x.strokeStyle='#fff4df';x.lineWidth=5;x.beginPath();for(let i=0;i<=64;i++)x.lineTo(i*4,30+9*Math.sin(i*.8));x.stroke();for(let i=0;i<16;i++){x.fillStyle='#ffd23f';x.beginPath();x.arc(i*16+8,52,3.4,0,7);x.fill();}});me(lathe([[0,0],[.16,0],[.2,.03],[.33,.17],[.37,.27],[.34,.27],[.3,.18],[.15,.06],[0,.05]],44),new T.MeshPhysicalMaterial({map:t,roughness:.3,clearcoat:.7,side:T.DoubleSide}),0,0,0,g);g.fl=me(sph(.29,28),std('#fffaf0',{roughness:1}),0,.12,0,g);g.fl.scale.y=.5;g.dg=me(sph(.24,30),std('#ffeec6',{roughness:.7}),0,.22,0,g);g.dg.visible=false;return g;})();
const pan=(()=>{const g=new T.Group,m=new T.MeshPhysicalMaterial({color:C('#3a3a44'),roughness:.35,metalness:.6});me(lathe([[0,0],[.36,0],[.42,.1],[.4,.1],[.345,.025],[0,.025]],44),m,0,0,0,g);const b=me(cyl(.34,.34,.02,40),ph('#ffd76a',{roughness:.05}),0,.035,0,g);b.castShadow=false;const h=me(rbox(.6,.05,.09,.02,2),std('#8a5a34'),.68,.07,0,g);h.rotation.z=.08;return g;})();
for(const o of[bowl,pan])PR.add(o);bowl.visible=pan.visible=false;
const BUB=[];const bubGeo=sph(.02,8),bubM=ph('#fff2b0',{roughness:.05});for(let i=0;i<16;i++){const m=me(bubGeo,bubM,0,0,0,pan);m.castShadow=false;BUB.push(m);}
/* бабочки в первом лесу */
const FL=[fly('#ff9a3d','#ffe07a'),fly('#5fb4ff','#e0f4ff')];FL.forEach(f=>sc.add(f.g));
/* листопад в лисьем лесу */
const NL=60,LF=new T.InstancedMesh((()=>{const g=new T.SphereGeometry(.06,8,5);g.scale(1,.14,1.5);return g;})(),new T.MeshStandardMaterial({roughness:.7}),NL),LP=[...Array(NL)].map(()=>[Math.random()*12-6,Math.random()*4.5,Math.random()*4.6-4.2,.3+Math.random()*.4,Math.random()*6]);LP.forEach((p,i)=>LF.setColorAt(i,C(['#ffb02a','#ff7a2a','#ffe05a','#e0502a'][i%4])));LF.frustumCulled=false;LF.castShadow=true;sc.add(LF);
/* ---- сценарий: монтажные планы и действия по секундам ---- */
const SH=[],CU=[];const cue=(p,s,f)=>CU.push([OFF[p]+s,f]);
/* план: камера [азимут,подъём,ширина,высота,x,y,z] от A к B; fol — едет за колобком */
const plan=(p,s,o)=>SH.push({t:OFF[p]+s,...o});
/* ==== заставка ==== */
plan(0,0,{A:[.18,.1,9.5,5.6,-2.2,2.5,-1.5],B:[.1,.1,8.0,4.7,-2.6,2.2,-1.5],on(){use('dvor',UT);cast({});}});
/* ==== 1. Жил-был старик со старухою ==== */
const sitD=()=>{const d=H.ded;d.sit=1;d.set({lL:1.25,lR:1.25});};
const DED=[2.45,.42,-.62,.3];
plan(1,-.4,{A:[.03,.15,8.4,4.3,-.3,1.65,-.8],B:[0,.12,6.9,3.6,.1,1.45,-.7],pw:.92,on(){use('izba',IZ);SETS.izba.TB.visible=true;SETS.izba.fk=1;cast({ded:DED,baba:[-1.75,-.1,.45]});sitD();H.ded.look=()=>H.baba.eyes();H.baba.look=()=>H.ded.eyes();}});cue(1,.5,()=>H.baba.wave(1.2));
plan(1,2.3,{A:[-.3,.07,3.0,1.85,2.3,1.12,.4],B:[-.24,.07,2.7,1.65,2.32,1.15,.4]});cue(1,2.4,()=>{H.ded.look=()=>H.baba.eyes();});cue(1,3.6,()=>{H.ded.set({aR:1.5,fR:.9,brow:.7});});cue(1,5.3,()=>H.ded.set({aR:.25,fR:0,brow:.2}));
talk('ded',1,3.64,5.39);
plan(1,5.72,{A:[.26,.07,2.7,1.7,-1.75,.86,-.1],B:[.2,.07,2.5,1.55,-1.75,.88,-.1]});talk('baba',1,5.86,7.83);cue(1,5.8,()=>H.baba.set({aL:1.35,aR:1.35,fL:.6,fR:.6,brow:.8}));cue(1,6.9,()=>{H.baba.set({hz:.4});after(.22,()=>H.baba.set({hz:-.4}));after(.46,()=>H.baba.set({hz:.3}));after(.7,()=>H.baba.set({hz:0,aL:.25,aR:.25,fL:0,fR:0}));});
plan(1,8.1,{A:[-.1,.09,4.0,2.4,1.9,1.15,.3],B:[-.18,.08,3.3,2.0,2.2,1.12,.4]});talk('ded',1,8.27,13.92);cue(1,8.3,()=>H.ded.set({hz:.3,brow:-.2}));cue(1,8.9,()=>H.ded.set({hz:-.2}));cue(1,9.7,()=>{H.ded.set({hz:0,brow:.6});H.ded.look=()=>V(-.3,.9,-1.6);H.ded.reach(0,()=>V(1.2,1.25,-.1));});cue(1,11.1,()=>{H.ded.look=()=>V(-1.4,.9,-1.6);H.ded.reach(0,()=>V(1.35,1.45,.25));});cue(1,12.5,()=>{H.ded.reach(0,null);H.ded.look=()=>H.baba.eyes();H.ded.set({aL:1.2,aR:1.2,fL:.7,fR:.7});H.ded.v.sq+=2;});
/* старуха скребёт по коробу и метёт по сусеку */
const scrape=(x,y,z)=>{H.baba.reach(1,()=>{const t=now();return V(x+.16*Math.sin(t*9),y+.05*Math.sin(t*18),z);});};
plan(1,14.25,{A:[.12,.2,3.6,2.15,.15,.82,-1.1],B:[.0,.2,2.8,1.72,-.05,.85,-1.1],on(){SETS.izba.TB.visible=false;cast({baba:[1.2,-1.55,-1.2],ded:DED});sitD();H.baba.look=()=>V(-.05,.5,-.6);H.baba.walk(V(-.02,.0,-1.6),1.15).then(()=>H.baba.turn(0));H.baba.h.r.arms[1].add(wing);wing.position.set(0,-.04,-.5);wing.rotation.set(Math.PI-.75,0,0);wing.visible=true;}});
cue(1,15.9,()=>scrape(-.02,.88,-.9));for(let i=0;i<4;i++)cue(1,16.1+i*.32,()=>puff(-.05,.72,-.95,4,.09));
plan(1,17.32,{A:[-.12,.2,3.2,1.95,-1.15,.82,-1.1],B:[-.05,.18,2.7,1.65,-1.2,.86,-1.1],on(){cast({baba:[-1.25,-1.6,.05]});H.baba.look=()=>V(-1.25,.4,-.4);scrape(-1.25,.88,-.92);}});for(let i=0;i<5;i++)cue(1,17.4+i*.27,()=>puff(-1.3,.7,-.95,4,.1));
cue(1,18.75,()=>{H.baba.reach(1,null);wing.visible=false;H.baba.turn(.1);H.baba.look=()=>cam.position;bowl.visible=true;bowl.dg.visible=false;bowl.fl.visible=true;bowl.fl.scale.setScalar(.01);run(.7,k=>bowl.fl.scale.set(k,.5*k,k));H.baba.reach(0,()=>H.baba.g.localToWorld(V(-.42,1.05,.72)));H.baba.reach(1,()=>H.baba.g.localToWorld(V(.42,1.05,.72)));K.bw=()=>H.baba.g.localToWorld(V(0,.78,.86));bowl.scale.setScalar(.72);H.baba.joy=1;H.baba.set({mouth:.5});after(.3,()=>puff(-1.25,.95,-.95,5,.1));after(1.4,()=>{H.baba.joy=0;});});
/* замесила */
plan(1,21.15,{A:[.06,.2,3.0,1.85,.95,1.3,.1],B:[0,.2,2.5,1.55,.88,1.32,.15],on(){SETS.izba.TB.visible=true;cast({baba:[.85,-.72,0,.42],ded:DED});sitD();bowl.scale.setScalar(.82);H.ded.look=()=>V(.85,1,.3);H.baba.look=()=>V(.85,.9,.6);K.bw=()=>V(.85,.85,.3);bowl.visible=true;bowl.fl.visible=true;bowl.fl.scale.set(1,.5,1);for(const i of[0,1])H.baba.reach(i,()=>{const t=now();return V(.85+(i?-1:1)*-.14+.04*Math.sin(t*7+i*3),1.14+.08*Math.sin(t*7+i*3.14),.22);});after(.35,()=>{bowl.dg.visible=true;run(.7,k=>{bowl.dg.scale.setScalar(Math.max(.01,k));bowl.fl.scale.set(1-k*.5,.5*(1-k)+.01,1-k*.5);});});}});
/* изжарила в масле */
plan(1,22.8,{A:[.2,.3,1.9,1.15,-3.3,1.28,-.35],B:[.1,.26,1.6,.98,-3.33,1.27,-.35],on(){SETS.izba.fk=.22;K.bw=null;bowl.visible=false;pan.visible=true;pan.position.set(-3.35,1.05,-.32);cast({kolobok:[-3.35,-.32,.1,1.09]});const a=K.a;a.look=null;a.live=0;a.t.sl=a.s.sl=1;a.dance=(t,x)=>{x.t.sl=1;x.t.hz=.07*Math.sin(t*13);x.t.sq=1+.03*Math.sin(t*17);};}});
/* положила на окошечко */
plan(1,24.35,{A:[-.12,.1,3.6,2.2,1.55,1.4,-1.9],B:[-.05,.1,3.0,1.85,1.6,1.42,-1.95],on(){SETS.izba.fk=1;pan.visible=false;cast({baba:[1.0,-1.12,.5],kolobok:[1.1,-1.42,.2,1.15]});const a=K.a;a.look=null;a.live=0;a.t.sl=a.s.sl=1;const b=H.baba;b.look=()=>K.a.eyes();for(const i of[0,1])b.reach(i,()=>K.a.g.position.clone().add(V(-.12,.12,i?.24:-.05)));const p=V(1.12,1.2,-1.42),e=V(1.7,1.345,-2.08);after(.35,()=>run(.9,k=>{a.g.position.lerpVectors(p,e,k);a.g.position.y+=.25*Math.sin(k*Math.PI);}).then(()=>{b.reach(0,null);b.reach(1,null);a.v.sq-=2;b.turn(.55);b.look=()=>cam.position;b.joy=1;b.set({mouth:.4,aL:.6,aR:.6});}));}});
/* ==== 2. полежал-полежал, да и покатился ==== */
const wake=()=>{const a=K.a;a.live=1;a.set({sl:0,wide:.5,brow:.8});a.v.sq+=2.5;a.look=()=>V(-1,1.3,0);after(.45,()=>{a.look=()=>V(4.5,1.2,0);});after(.95,()=>{a.look=()=>cam.position;a.set({wide:0,mouth:.5});a.joy=1;});after(1.6,()=>a.joy=0);};
plan(2,-.35,{A:[-.12,.1,2.0,1.25,1.7,1.62,-2.1],B:[.05,.08,1.7,1.05,1.7,1.6,-2.1],on(){cast({kolobok:[1.7,-2.08,.1,1.345]});const a=K.a;a.look=null;a.live=0;a.t.sl=a.s.sl=1;}});cue(2,.75,wake);cue(2,2.35,()=>kHop(.16,.3));
plan(2,3.05,{A:[-.16,.14,4.2,2.5,2.0,1.05,-1.5],B:[-.2,.13,3.8,2.3,2.15,.85,-1.4],on(){SETS.izba.TB.visible=false;K.a.look=()=>V(2,.3,-.5);}});cue(2,3.25,()=>kHop(.28,.5,V(1.75,.67,-1.62)));cue(2,4.35,()=>kHop(.3,.5,V(2.05,0,-.85)));
plan(2,5.45,{A:[-.42,.17,4.2,2.6,2.75,.62,-1.05],B:[-.3,.12,3.0,1.85,3.6,.8,-1.7],on(){K.a.set({mouth:.35});}});cue(2,5.5,()=>kRoll(V(3.85,0,-1.55),1.35));cue(2,7.05,()=>{K.a.turn(Math.PI);kHop(.5,.62,V(3.9,.05,-3.0),{});});cue(2,7.9,()=>kRoll(V(3.9,.05,-4.3),.5,inn));
plan(2,8.7,{A:[.28,.13,5.4,3.2,-1.0,1.5,-1.7],B:[.2,.12,4.4,2.6,-.4,1.15,-1.5],on(){use('dvor',UT);cast({kolobok:[-1.65,-2.75,0,.69]});K.a.look=null;K.a.set({mouth:.5,brow:.6});}});cue(2,8.95,()=>{K.a.look=()=>cam.position;kHop(.3,.45,V(-1.25,.69,-1.45));});cue(2,9.6,()=>K.a.turn(.9));[[-.63,.57],[-.27,.39],[.09,.21],[.62,0]].forEach(([x,y],i)=>cue(2,10.2+i*.29,()=>kHop(.14,.21,V(x,y,-1.45+i*.12))));
plan(2,11.38,{A:[.3,.13,5.2,3.1,4.3,1.15,.0],B:[.22,.12,4.9,3.0,5.3,1.1,.0]});cue(2,11.36,()=>{K.a.g.position.set(1.0,0,-.5);kRoll(V(8.6,0,.02),2.0,k=>k);});
plan(2,12.66,{A:[-1.12,.26,6.5,4,1,.7,-.2],B:[-1.05,.34,8,4.9,3.4,.9,-.4],on(){use('l1',DN);cast({kolobok:[-3.2,.1,1.2]});kRoll(V(10.5,0,.0),2.2,k=>k);}});
plan(2,14.5,{A:[.05,.1,4.6,2.8,.5,.85,-.1],B:[0,.09,4.2,2.6,.35,.8,-.1],fol:1,on(){cast({kolobok:[-8.2,.12,1.1],hare:[3.6,-2.0,-1]});kRoll(V(-.8,0,.1),2.9,k=>1-(1-k)**1.8);drop(H.hare);}});
/* встреча с зайцем */
plan(2,16.55,{A:[.0,.1,4.6,2.8,.15,.95,-.1],B:[0,.09,4.0,2.45,.08,.9,-.1]});cue(2,16.5,async()=>{const h=H.hare;stage(h);h.look=ch(()=>K.a.eyes(),.42);h.g.position.set(3.7,0,-1.5);h.s.yaw=h.t.yaw=-1.1;await h.hop(.7,.45,V(2.2,0,-.7));await h.hop(.55,.42,V(.85,0,-.05));h.turn(-.36);K.a.turn(.28);K.a.look=ch(()=>h.eyes());K.a.set({wide:.6,mouth:.25});K.a.v.sq+=2;});
plan(2,18.15,{A:[-.38,.07,2.5,1.55,.78,.98,-.05],B:[-.3,.06,2.2,1.35,.78,1.0,-.05]});talk('hare',2,18.3,20.44,{k:1.1});cue(2,18.2,()=>{H.hare.set({aL:1.3,aR:1.3,fL:.5,fR:.5,brow:-.4});});cue(2,19.4,()=>{H.hare.hop(.25,.35);H.hare.set({aL:2.2,aR:2.2});});cue(2,20.5,()=>H.hare.set({aL:.4,aR:.4,fL:0,fR:0,brow:0}));
/* ---- крупные планы ---- */
const cuK=(p,s,v=0,on)=>plan(p,s,{A:[[.42,.13,1.75,1.08],[.62,.1,1.65,1.02],[.25,.28,1.9,1.2]][v%3].concat([-.76,.36,.1]),B:[[.3,.1,1.5,.93],[.45,.09,1.4,.88],[.1,.22,1.6,1.0]][v%3].concat([-.76,.37,.1]),on});
const two=(p,s,v=0,h=.95,on)=>plan(p,s,{A:[[.0,.1,4.3,2.6],[.45,.14,4.0,2.45],[-.42,.12,4.0,2.45]][v%3].concat([.1,h,-.05]),B:[[.12,.09,3.7,2.25],[.25,.11,3.7,2.25],[-.25,.1,3.6,2.2]][v%3].concat([.1,h*.96,-.05]),on});
const cuB=(p,s,x,y,w=2.3,on,v=0)=>plan(p,s,{A:[v?-.62:-.38,.07,w*1.1,w*.68,x,y,-.05],B:[v?-.45:-.28,.06,w,w*.62,x,y,-.05],on});
const PK=[-.78,.1,.28];/* место колобка в разговоре */
/* сцена разговора: восстановить после перебивки */
const meet=(set,tod,n,x=.85)=>()=>{use(set,tod);cast({kolobok:PK,[n]:[x,-.05,-.34]});K.a.look=ch(()=>H[n].eyes());sing();listen(H[n]);};
/* перебивки: от кого ушёл */
const ins={DB:(p,s,v=0)=>plan(p,s,{A:v?[.3,.1,3.6,2.2,1.2,.98,.2]:[.0,.1,4.6,2.8,1.0,1.1,.1],B:v?[.2,.09,3.0,1.85,1.35,1.0,.2]:[.05,.1,4.0,2.45,1.0,1.05,.1],on(){use('dvor',UT);cast({ded:[.35,.2,.35],baba:[1.75,.1,-.35]});const d=H.ded,b=H.baba;d.look=()=>V(5+3*Math.sin(now()*2),1.2,3);d.reach(1,()=>d.h.r.head.localToWorld(V(.3,-.62,.95)));d.set({brow:.8,mouth:.25});b.look=()=>V(-4+5*Math.sin(now()*1.7),1,3);b.set({brow:.9,mouth:.45});for(const i of[0,1])b.reach(i,()=>b.h.r.head.localToWorld(V(i?.56:-.56,-.42,.35)));}}),
 hare:(p,s)=>plan(p,s,{A:[.1,.1,3.2,1.95,.2,.85,-.2],B:[.0,.09,2.7,1.65,.2,.88,-.2],on(){use('l1',DN);cast({hare:[.2,-.1,.1]});const h=H.hare;h.look=()=>V(6*Math.sin(now()*3.2),1,3);h.set({ear:.4,brow:.8,mouth:.2,aL:1.3,aR:1.3,fL:.5,fR:.5});h.hop(.35,.4);}}),
 wolf:(p,s)=>plan(p,s,{A:[-.1,.1,3.4,2.1,.1,.95,-.2],B:[0,.09,2.9,1.75,.1,.98,-.2],on(){use('l2',VL);cast({wolf:[.1,-.1,-.1]});const h=H.wolf;h.look=null;h.dance=(t,x)=>{x.t.hz=.3*Math.sin(t*6);x.t.hy=.25*Math.cos(t*6);x.t.ear=.4;x.t.brow=.7;x.t.mouth=.35;x.t.tg=.7;x.t.sq=.93;};}}),
 bear:(p,s)=>plan(p,s,{A:[.12,.1,3.7,2.25,.1,1.1,-.2],B:[0,.09,3.1,1.9,.1,1.15,-.2],on(){use('l3',MD);cast({bear:[.1,-.1,.1]});const h=H.bear;h.look=()=>V(4,1,2);h.reach(1,()=>h.h.r.head.localToWorld(V(.32+.08*Math.sin(now()*13),-.1,1.02)));h.set({brow:.8,mouth:.15,hz:.18});}})};
/* ==== 3. песенка зайцу ==== */
const say3=(p,a,b)=>talk('kolobok',p,a,b);
cuK(3,-.2,0,()=>{H.hare.look=ch(()=>K.a.eyes(),.42);K.a.look=ch(()=>H.hare.eyes());K.a.set({brow:.5});});say3(3,.1,3.12);cue(3,.9,()=>K.a.set({hz:.25}));cue(3,1.8,()=>{K.a.set({hz:-.1});K.a.look=()=>cam.position;K.a.v.sq+=2;});
two(3,3.3,0);cue(3,3.4,()=>{K.a.set({hz:0});K.a.look=ch(()=>H.hare.eyes());H.hare.set({ear:.2,brow:.6});kHop(.25,.35);});cue(3,5.2,()=>{sing();listen(H.hare);});
cuK(3,5.5,1);say3(3,5.67,17.46);two(3,8.45,1);cuB(3,10.95,.85,.98,2.2,null,1);
ins.DB(3,12.6);ins.DB(3,14.0,1);two(3,15.4,0,.95,meet('l1',DN,'hare'));
/* обежал вокруг зайца — и был таков */
cue(3,16.6,()=>{hush_();calm(H.hare);const c=H.hare.g.position.clone(),a=K.a;a.t.mouth=.7;const g0=K.gen=(K.gen||0)+1;run(1.25,k=>{if(K.gen!==g0)return;const u=Math.PI-k*TAU*1.0;a.g.position.set(c.x+Math.cos(u)*1.5*(k<1?1:1)-.0,0,c.z+.12+Math.sin(u)*.85);K.ax.set(Math.sin(u),0,-Math.cos(u)).applyAxisAngle(V(0,1,0),-Math.PI/2);K.ang=k*TAU*4;},x=>x);H.hare.look=()=>a.eyes();run(1.25,k=>H.hare.t.yaw=-.36-TAU*k,lin).then(()=>{H.hare.s.yaw+=TAU;H.hare.t.yaw+=TAU;});});
plan(3,17.85,{A:[.1,.1,4.6,2.8,.9,1.0,-.1],B:[.15,.1,5.4,3.3,2.0,1.05,-.1]});cue(3,17.86,()=>{const a=K.a;a.g.position.set(-.6,0,.75);kRoll(V(8.5,0,.35),2.6,k=>k**1.3);H.hare.look=()=>K.a.g.position;after(.45,async()=>{H.hare.set({mouth:.6,brow:.7});await H.hare.hop(.5,.42,V(2.1,0,.35));H.hare.set({pitch:.5,sq:.85});await wait(.35);H.hare.set({pitch:0,sq:1});H.hare.turn(.15);H.hare.look=()=>cam.position;H.hare.set({ear:.5,brow:.9,mouth:.15,aL:1.2,aR:1.2,fL:.6,fR:.6});});});
/* волк */
const track=(p,s,set,tod,n)=>plan(p,s,{A:[.05,.1,4.6,2.8,.5,.95,-.1],B:[-.02,.09,4.2,2.6,.3,.9,-.1],fol:1,on(){use(set,tod);cast({kolobok:[-8.6,.12,1.1]});K.a.set({mouth:.4});kRoll(V(-.8,0,.1),2.9,k=>1-(1-k)**1.8);}});
track(3,21.75,'l2',VL);
plan(3,23.65,{A:[.05,.1,5.0,3.0,.4,1.05,-.2],B:[0,.09,4.2,2.55,.12,1.0,-.1]});cue(3,23.0,async()=>{const w=H.wolf;place(w,4.6,-1.5,-1.2);w.look=ch(()=>K.a.eyes(),.42);w.set({brow:-.5});await w.walk(V(.95,0,-.05),2.6);w.turn(-.34);w.look=ch(()=>K.a.eyes(),.42);w.set({brow:-.5});K.a.turn(.28);K.a.look=ch(()=>w.eyes());K.a.set({wide:.8,mouth:.2});K.a.v.sq+=3;});
cuB(3,25.12,.9,1.2,2.6);talk('wolf',3,25.26,27.99,{k:1.15});cue(3,25.1,()=>H.wolf.set({brow:-.8,aL:1.5,aR:1.5,fL:.9,fR:.9}));cue(3,26.85,()=>{H.wolf.set({pitch:.12,aL:2.1,aR:2.1});H.wolf.v.sq+=2;});cue(3,28.1,()=>H.wolf.set({pitch:0,aL:.35,aR:.35,fL:0,fR:0}));
cuK(3,28.2,0,()=>{K.a.set({wide:0,brow:.4});K.a.look=ch(()=>H.wolf.eyes());});say3(3,28.43,31.37);cue(3,29.9,()=>{K.a.look=()=>cam.position;K.a.joy=1;K.a.v.sq+=2;});cue(3,31.2,()=>{K.a.joy=0;});
/* ==== 4. песенка волку ==== */
cue(4,-.15,()=>{K.a.look=ch(()=>H.wolf.eyes());sing();listen(H.wolf);H.wolf.set({brow:.4});});two(4,-.2,2,1.02);say3(4,.11,13.39);cuK(4,3.0,2);cuB(4,5.6,.92,1.18,2.5,null,1);
ins.DB(4,7.1,0);ins.DB(4,8.5,1);ins.hare(4,10.0);two(4,11.3,1,1.02,meet('l2',VL,'wolf',.95));
/* прыг волку на макушку — и дальше */
cue(4,13.0,()=>{hush_();calm(H.wolf);H.wolf.look=ch(()=>K.a.eyes(),.42);});plan(4,13.45,{A:[.12,.1,4.8,2.9,.7,1.25,-.1],B:[.18,.1,5.4,3.3,1.8,1.2,-.1]});cue(4,13.55,async()=>{const w=H.wolf;K.a.set({mouth:.7});await kHop(1.0,.5,w.h.r.head.localToWorld(V(0,-.05,1.18)),{spin:1});w.v.sq-=5;w.set({lx:0,ly:-1,hx:-.25,mouth:.3});w.look=null;await kHop(.55,.55,V(3.1,0,.2),{spin:1});kRoll(V(9.5,0,.2),1.8,k=>k**1.2);w.turn(.9);w.look=()=>K.a.g.position;await wait(.35);w.set({mouth:1,hx:.1,pitch:.25,aL:1.6,aR:1.6,fL:1.2,fR:1.2});await wait(.2);w.set({mouth:0});w.v.sq-=3;await wait(.35);w.set({pitch:0,aL:.3,aR:.3,fL:0,fR:0,hx:0});w.turn(0);w.look=()=>cam.position;w.set({ear:.5,brow:.9});});
/* медведь */
track(4,17.6,'l3',MD);plan(4,19.45,{A:[.05,.1,5.4,3.3,.45,1.2,-.2],B:[0,.09,4.6,2.8,.15,1.12,-.1]});cue(4,18.6,async()=>{const w=H.bear;place(w,5.2,-1.6,-1.2);w.look=ch(()=>K.a.eyes(),.42);(async()=>{for(let i=0;i<8;i++){await wait(.27);if(w.g.parent)view.shake=.02;}})();await w.walk(V(1.05,0,-.1),2.4,{st:1.1});view.shake=0;w.turn(-.34);w.look=ch(()=>K.a.eyes(),.42);K.a.turn(.28);K.a.look=ch(()=>w.eyes());K.a.set({wide:.8,mouth:.2});K.a.v.sq+=3;});
cuB(4,21.05,1.0,1.42,2.9);talk('bear',4,21.21,24.19,{k:1.1});cue(4,21.1,()=>H.bear.set({aL:1.4,aR:1.4,fL:.8,fR:.8,brow:-.4}));cue(4,22.95,()=>{H.bear.set({aL:2.3,aR:2.3,fL:.4,fR:.4});H.bear.v.sq+=2.5;});cue(4,24.3,()=>H.bear.set({aL:.4,aR:.4,fL:0,fR:0,brow:0}));
cuK(4,24.38,1,()=>{K.a.set({wide:0,brow:-.35});K.a.look=ch(()=>H.bear.eyes());});say3(4,24.58,26.67);cue(4,25.1,()=>K.a.set({hz:.3}));cue(4,25.9,()=>{K.a.set({hz:-.2,brow:.5});kHop(.14,.28);});
/* ==== 5. песенка медведю ==== */
cue(5,-.2,()=>{K.a.set({hz:0});K.a.look=ch(()=>H.bear.eyes());sing();listen(H.bear,1.5);});two(5,-.35,1,1.12);say3(5,.11,14.79);cuK(5,2.9,0);cuB(5,5.45,1.05,1.4,2.8,null,1);
ins.DB(5,7.1,1);ins.DB(5,8.45,0);ins.hare(5,9.82);ins.wolf(5,11.4);two(5,12.75,2,1.12,()=>{meet('l3',MD,'bear',1.05)();listen(H.bear,1.6);});
cue(5,14.7,()=>{hush_();calm(H.bear);H.bear.look=()=>K.a.g.position;});plan(5,15.0,{A:[.0,.09,4.8,2.9,.5,1.05,-.1],B:[.12,.1,5.6,3.4,1.8,1.15,-.1]});cue(5,15.1,async()=>{const w=H.bear;K.a.set({mouth:.7});w.turn(0);w.set({lean:0,pitch:.35,hx:.25});/* между лап */await kRoll(V(1.05,0,-.05),.6,k=>k);kRoll(V(9.5,0,.15),2.4,k=>k**1.15);await wait(.3);w.set({pitch:.5,hx:.4});await wait(.4);w.set({pitch:0,hx:0});w.v.sq-=3;w.turn(.8);w.look=()=>K.a.g.position;w.set({mouth:.5,brow:.8});await wait(.7);w.turn(.05);w.look=()=>cam.position;w.set({aL:1.2,aR:1.2,fL:.5,fR:.5,mouth:.1});});
/* лиса */
plan(5,18.65,{A:[.08,.1,4.8,2.9,.6,.95,-.1],B:[0,.09,4.2,2.6,.3,.9,-.1],fol:1,on(){use('l4',ZK);cast({kolobok:[-8.8,.12,1.1]});K.a.set({mouth:.4});kRoll(V(-.8,0,.1),3.0,k=>1-(1-k)**1.8);}});
plan(5,20.75,{A:[.1,.1,5.0,3.0,.5,1.05,-.2],B:[0,.09,4.1,2.5,.12,1.0,-.1]});cue(5,20.2,async()=>{const w=H.fox;place(w,4.4,-1.6,-1.2);w.wag=.6;w.look=ch(()=>K.a.eyes(),.42);await w.walk(V(.92,0,-.05),1.9);w.wag=.6;w.turn(-.34);w.look=ch(()=>K.a.eyes(),.42);K.a.turn(.28);K.a.look=ch(()=>w.eyes());});
cuB(5,22.6,.9,1.15,2.5);talk('fox',5,22.77,25.37);cue(5,22.6,()=>H.fox.set({aL:.9,aR:.9,fL:.9,fR:.9,brow:.5,hz:.15}));cue(5,24.1,()=>{H.fox.set({hz:-.22});H.fox.joy=1;});cue(5,25.4,()=>{H.fox.joy=0;H.fox.set({hz:0,fL:0,fR:0,aL:.3,aR:.3});});
/* ==== 6. песенка лисе ==== */
two(6,-.5,0,.98);cue(6,-.3,()=>{K.a.look=ch(()=>H.fox.eyes());K.a.joy=1;kHop(.2,.3);});cue(6,1.3,()=>{sing();listen(H.fox,.9);H.fox.wag=.6;});cuK(6,1.6,1);say3(6,1.81,17.96);two(6,4.6,1,.98);cuB(6,7.1,.9,1.15,2.4,()=>{H.fox.joy=0;},1);cue(6,7.3,()=>H.fox.lick(1));
ins.DB(6,8.85,0);ins.DB(6,10.2,1);ins.hare(6,11.75);ins.wolf(6,13.1);ins.bear(6,14.5);cuK(6,15.85,2,meet('l4',ZK,'fox',.92));
cue(6,18.1,()=>{hush_();calm(H.fox);H.fox.wag=.6;K.a.look=ch(()=>H.fox.eyes());});cuB(6,18.15,.92,1.14,2.6);talk('fox',6,18.45,20.18);cue(6,18.4,()=>H.fox.clap(4));
cuB(6,21.35,.92,1.2,2.2,()=>{H.fox.look=ch(()=>K.a.eyes(),.42);},1);talk('fox',6,21.67,24.49,{k:.85});cue(6,21.6,()=>{H.fox.set({brow:.7,sl:.25});});cue(6,22.7,()=>{H.fox.reach(1,()=>H.fox.h.r.head.localToWorld(V(.98,-.3,.72)));H.fox.set({hz:.25});});
two(6,24.7,2,1.0,()=>{H.fox.reach(1,null);H.fox.set({hz:0,sl:0});});talk('fox',6,24.9,28.2);cue(6,25.2,()=>{H.fox.reach(0,()=>H.fox.h.r.head.localToWorld(V(-.34,-1.02,.52)));H.fox.set({hx:.1});});cue(6,26.6,()=>{H.fox.reach(0,null);H.fox.set({hx:.05});K.a.v.sq+=2;K.a.joy=1;after(.7,()=>K.a.joy=0);});
/* вскочил на мордочку */
const nose=()=>H.fox.h.r.head.localToWorld(V(0,-.62,.575)),sitN=()=>{K.fix=()=>nose();};
plan(6,28.55,{A:[-.1,.1,3.8,2.3,.3,1.1,0],B:[.1,.08,2.7,1.65,.8,1.35,.1]});cue(6,28.6,async()=>{H.fox.turn(.05);H.fox.look=()=>cam.position;H.fox.set({hx:.0});const s0=K.k,a=K.a;run(.7,k=>a.scale(mix(s0,.33,k)));await kHop(.75,.72,nose().add(V(0,.0,.06)));a.turn(0);sitN();a.look=()=>cam.position;H.fox.v.sq-=1.6;H.fox.look=ch(()=>K.a.eyes(),.42);after(.35,sing);});
const T7=OFF[7];cue(6,30.2,()=>{H.fox.set({brow:.6,wide:.3});});TK.push({a:'kolobok',t0:OFF[6]+30.3,t1:T7-.6,o:{song:1}});
plan(6,31.4,{A:[.22,.05,1.9,1.18,.86,1.42,.25],B:[-.12,.05,1.75,1.08,.86,1.42,.25]});plan(6,34.2,{A:[-.35,.12,3.0,1.85,.8,1.15,.1],B:[-.2,.1,2.6,1.6,.82,1.25,.1]});
/* ==== 7. ам! ==== */
plan(7,-.3,{A:[.1,.05,2.3,1.42,.88,1.35,.2],B:[.0,.05,2.0,1.24,.88,1.38,.2]});cue(7,-.35,()=>{hush_();K.a.look=ch(()=>H.fox.eyes());});talk('fox',7,.12,7.14,{k:.42});cue(7,.7,()=>{H.fox.set({brow:.7});K.a.look=()=>cam.position;K.a.joy=1;after(1.2,()=>K.a.joy=0);});
plan(7,4.0,{A:[-.4,.08,2.7,1.65,.8,1.25,.15],B:[-.3,.07,2.3,1.42,.84,1.32,.2]});
plan(7,7.25,{A:[.32,.04,1.9,1.18,.9,1.32,.3],B:[.2,.04,1.7,1.05,.9,1.32,.3]});cue(7,8.1,()=>{H.fox.set({mouth:.95,tg:1,mw:1.15,hx:-.1,brow:.8});H.fox.look=()=>cam.position;K.a.look=()=>cam.position;K.a.set({wide:.5,brow:.7});});
const tong=()=>H.fox.h.r.head.localToWorld(V(0,-.98,.1));
plan(7,10.15,{A:[.12,.04,2.3,1.42,.88,1.4,.3],B:[.05,.04,2.0,1.22,.88,1.36,.3]});cue(7,10.45,async()=>{const a=K.a;K.fix=null;a.set({mouth:.7});a.joy=1;const p=a.g.position.clone(),g0=K.gen=(K.gen||0)+1;a.v.sq+=4;await run(1.15,k=>{if(K.gen!==g0)return;a.scale(mix(.33,.25,k));const e=tong();a.g.position.lerpVectors(p,e,sm(k));a.g.position.y+=.55*4*k*(1-k)*.6;a.g.position.z+=.32*Math.sin(k*Math.PI);K.ax.set(1,0,0);K.ang=TAU*sm(k);},k=>k<.45?k*1.15:k>.75?.8175+(k-.75)*.73:.5175+(k-.45));K.ang=0;K.fix=tong;a.v.sq-=2;a.look=()=>cam.position;a.set({wide:.7,brow:.8});a.joy=0;});
cue(7,12.45,()=>{H.fox.set({brow:-.2});H.fox.look=null;K.a.set({mouth:.3,wide:1});});
cue(7,13.2,async()=>{const f=H.fox,a=K.a;f.set({hx:-.32,mouth:1.2,mw:1.3});await wait(.12);K.fix=null;const p=a.g.position.clone();await run(.13,k=>{a.g.position.lerpVectors(p,f.h.r.head.localToWorld(V(0,-.55,.28)),k);a.scale(.25*(1-.65*k));},lin);drop(a);f.set({mouth:0,mw:.85,tg:0,hx:.12,ck:.95,brow:.3,wide:0,sl:0});f.v.sq-=4;f.v.ear+=8;view.shake=.03;const m=f.mouth();burst(m.x,m.y,m.z+.1,14,.5,C('#f6b84e'),'b',1.1);await wait(.12);view.shake=0;f.joy=1;f.chew(5,{ck:.8});});
plan(7,13.95,{A:[-.1,.07,2.7,1.65,.9,1.15,.1],B:[-.05,.08,3.3,2.0,.9,1.05,.1]});cue(7,15.7,async()=>{const f=H.fox;await f.gulp();f.joy=0;f.look=()=>cam.position;await f.lick(2);f.set({fL:.75,fR:.75,aL:-.35,aR:-.35});f.joy=1;await wait(1.0);f.joy=0;f.set({fL:0,fR:0,aL:.25,aR:.25});});
/* конец: лиса уходит по закатной дороге */
plan(7,18.4,{A:[-.1,.12,6.5,4.0,1.4,1.5,-.4],B:[-.06,.15,8.6,5.2,2.2,2.0,-.6]});cue(7,18.5,()=>{const f=H.fox;f.wag=.8;f.look=null;f.walk(V(7.5,0,-.05),1.7);});cue(7,19.0,()=>ttl('Конец',''));cue(7,18.9,()=>0);
/* поклон: все артисты выходят к зрителям, и колобок тоже — живой и весёлый */
plan(0,197.52,{A:[.0,.13,7.6,4.6,1.55,1.4,-.4],B:[0,.12,6.0,3.6,1.55,1.3,-.4],pw:.82,on(){use('dvor',UT);to_=0;SETS.dvor.pomost.visible=true;cast({ded:[.1,-1.1,.08,.5],baba:[1.05,-1.1,.03,.5],bear:[2.05,-1.1,-.03,.5],wolf:[3.05,-1.1,-.08,.5],hare:[.55,.25,.08],fox:[2.6,.25,-.08],kolobok:[1.55,.55,0]});const L=[H.ded,H.baba,H.bear,H.wolf,H.hare,H.fox];L.forEach((a,i)=>{a.look=()=>cam.position;a.joy=0;after(.5+i*.12,()=>a.hop(.3,.4));});K.a.set({mouth:.8,brow:.6});after(.9,()=>kHop(.7,.55,V(1.55,0,.6),{spin:1}));after(2.0,()=>{L.forEach((a,i)=>{a.dance=(t,x)=>{const b=B0(t),s=Math.sin(b*Math.PI*.5+i*Math.PI);x.t.aL=2.0+.6*s;x.t.aR=2.0-.6*s;x.t.lean=.1*s;x.s.jump=.13*Math.abs(Math.sin(b*Math.PI*.5+i));x.t.mouth=.7;x.joy=(b+i*3)%12<4?1:0;};});sing();K.a.t.mouth=.7;});for(let i=0;i<4;i++)after(1.0+i*1.7,()=>burst(1.4+(Math.random()-.5)*3,3.0,.2,22,1.0));}});
cue(0,205.4,()=>{[H.ded,H.baba,H.bear,H.wolf,H.hare,H.fox].forEach(a=>{calm(a);a.joy=0;a.set({pitch:.45,hx:.2,aL:.1,aR:.1});after(.9,()=>{a.set({pitch:0,hx:0,mouth:.4});a.wave(3);});});hush_();K.a.set({hx:.5});after(.9,()=>{K.a.set({hx:0,mouth:.5});K.a.joy=1;});});
/* ---- титр ---- */
const TI=document.createElement('div');TI.id='ttl';TI.innerHTML='<b></b><i></i>';document.body.append(TI);const stl=document.createElement('style');stl.textContent=`#ttl{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:9vh;box-sizing:border-box;pointer-events:none;z-index:5;color:#fff;text-align:center;font-family:Nunito,"Arial Rounded MT Bold",Arial,sans-serif}#ttl b{font-weight:900;font-size:min(17vh,18vw);line-height:1;letter-spacing:.01em;color:#fff6e0;-webkit-text-stroke:.09em #c23a2a;paint-order:stroke fill;text-shadow:0 .07em 0 #8a2418,0 .13em .16em rgba(60,20,0,.45)}#ttl i{font-style:normal;font-weight:800;font-size:min(5vh,5.4vw);margin-top:2.2vh;color:#fff;-webkit-text-stroke:.16em #8a4a1c;paint-order:stroke fill}#fd{position:fixed;inset:0;background:#fff3dc;pointer-events:none;z-index:4;opacity:0}${window.FILM?'#ui,#st,#pl{display:none!important}':''}`;document.head.append(stl);const FD=document.createElement('div');FD.id='fd';document.body.append(FD);let tk=0,to_=0;function ttl(a,b){TI.children[0].textContent=a;TI.children[1].textContent=b;to_=1;}
/* мягкие переходы между страницами: светлая вспышка-затемнение */
const FADE=[[0,.7,1],[3.0,.5,0],[OFF[2]+8.68,.22,0],[OFF[2]+12.64,.2,0],[OFF[3]+21.73,.3,0],[OFF[4]+17.58,.3,0],[OFF[5]+18.63,.35,0],[197.55,.7,1]];
/* ---- кадр ---- */
let on=false,ix=0,ci=0,cur=null,T_=0;const L6=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));const foc=V(0,0,0),q3=V(0,0,0);
function puff(x,y,z,n,r){for(let i=0;i<n;i++)PF.add(x+(Math.random()-.5)*.3,y,z+(Math.random()-.5)*.2,(Math.random()-.5)*.5,.35+Math.random()*.4,(Math.random()-.3)*.4,r*(.7+Math.random()*.6),.9);}
let stm=0;function tick(t,dt){W.t.value=t;fx(t,dt);PF.tick(dt);T_=on?t-T0:0;if(on){while(ci<CU.length&&CU[ci][0]<=T_){const f=CU[ci++][1];f();}while(ix<SH.length&&SH[ix].t<=T_){cur=SH[ix++];if(cur.on)cur.on();}}
 if(cur){const n=SH[ix]?SH[ix].t:END,k=on&&n>cur.t?cl((T_-cur.t)/(n-cur.t)):0,e=L6(cur.A,cur.B,cur.e?cur.e(k):k*k*(3-2*k)*.6+k*.4);const fx_=cur.fol?K.a.g.position.x+.8:0;Object.assign(view,{az:e[0],el:e[1]+(VERT()?.1:0),d:VERT()?fit(e[2]*(cur.pw??.68),e[3]):fit(e[2],e[3]),x:e[4]+fx_*(cur.fol?1:0),y:e[5],z:e[6]});view.f=cur.f??.5;view.w=cur.w??.42;foc.set(view.x,0,view.z);{const s=SETS[set_];if(s&&s.blizh)s.blizh.visible=VERT()&&view.d>8.6;const q=Math.max(0,view.d-7.5);sc.fog.near=fg[0]+q;sc.fog.far=fg[1]+q;}}
 /* свет и тени едут вместе с камерой */{const s=S.now.sd;S.sun.target.position.copy(foc);S.sun.position.set(foc.x+s[0]*1.7,s[1]*1.7,foc.z+s[2]*1.7);}
 if(SETS.izba.visible)SETS.izba.tick(t);
 /* рот */const ev=env(T_);for(const q of TK){const a=q.a==='kolobok'?K.a:H[q.a];if(T_>=q.t0&&T_<q.t1){q.on=1;const v=q.o.song?.35+.55*Math.abs(Math.sin(B0(t)*Math.PI)):ev;a.t.mouth=cl(.06+v*1.05*(q.o.k||1),0,1.1);a.t.mw=.88+.22*Math.sin(t*9.7);if(!a.dance)a.t.hx=-.04+.12*v;}else if(q.on){q.on=0;a.t.mouth=0;a.t.mw=1;if(!a.dance)a.t.hx=0;}}
 for(const n in H)if(H[n].sit)H[n].set({lL:1.25,lR:1.25});
 /* колобок: ось и сжатие вокруг земли */{const a=K.a;if(K.fix&&a.g.parent){a.g.position.copy(K.fix());}K.up.position.y=-.6-1.22*a.s.sq-.0+(a.s.sq-1)*.02;K.pv.quaternion.setFromAxisAngle(q3.copy(K.ax).normalize(),K.ang);}
 if(K.bw&&bowl.visible)bowl.position.copy(K.bw());else if(!K.bw)bowl.visible=false;if(pan.visible)BUB.forEach((m,i)=>{const u=(t*1.6+i*.37)%1,a=i*2.4;m.position.set(Math.cos(a)*(.27+.05*(i%3)),.045+.02*Math.sin(u*Math.PI),Math.sin(a)*(.27+.05*(i%3)));m.scale.setScalar(.3+1.1*Math.sin(u*Math.PI));});
 /* пар от горячего колобка */if((stm-=dt)<0){stm=.16;const p=K.a.g.position;if(pan.visible)PF.add(p.x+(Math.random()-.5)*.4,p.y+.4,p.z+.1,0,.4,.05,.05,1.1);else if(set_==='izba'&&K.a.g.parent&&T_<OFF[2]+2)PF.add(p.x+(Math.random()-.5)*.3,p.y+.5,p.z,0,.3,.0,.045,1.3);}
 const b1=set_==='l1'||set_==='l3'||set_==='dvor';FL.forEach((f,i)=>{f.g.visible=b1;f.g.position.set(view.x+(i?1.9:-1.7)+Math.sin(t*.7+i*2)*.7,1.5+.3*Math.sin(t*1.3+i),-1.0+.5*Math.cos(t*.9+i));});
 LF.visible=set_==='l4';if(LF.visible){const o=new T.Object3D;LP.forEach((p,i)=>{p[1]-=p[3]*dt;if(p[1]<.03)p[1]=4.5;o.position.set(view.x+p[0]+.4*Math.sin(t*.9+p[4]),p[1],p[2]+.25*Math.cos(t*.8+p[4]));o.rotation.set(t*1.3+p[4],p[4]+t*.7,Math.sin(t*1.7+p[4]));o.updateMatrix();LF.setMatrixAt(i,o.matrix);});LF.instanceMatrix.needsUpdate=true;}
 tk=mix(tk,to_,1-Math.exp(-6*dt));TI.style.opacity=tk;TI.children[0].style.transform=`scale(${.8+.2*tk}) translateY(${(1-tk)*-6}vh)`;let f=0;for(const [a,d,o] of FADE){const u=(T_-a)/d;if(o){if(T_>=a)f=Math.max(f,1-cl(u));}else f=Math.max(f,1-Math.abs(cl(u,-1,1)));}for(const [a,b] of[[196.1,197.55]])if(T_>a&&T_<=b)f=Math.max(f,cl((T_-a)/1.2));if(!on)f=0;FD.style.opacity=f;}
/* ==== плеер ==== */
/* главы: с этих секунд сцена собирается заново, на них можно перескочить */
const CHP=[[0,()=>{use('dvor',UT);cast({});}],[3.0],[30.05,()=>{use('izba',IZ);SETS.izba.TB.visible=true;SETS.izba.fk=1;}],[44.9,()=>use('l1',DN)],[73.65],[101.8],[130.45],[197.52]];
SH.sort((a,b)=>a.t-b.t);cue(0,2.75,()=>to_=0);CU.sort((a,b)=>a[0]-b[0]);
const AU=new Audio;AU.preload='auto';let fin=false,ended_=false;
function seek(i){/* перейти к главе */const [t,pre]=CHP[i];TIME.clear();view.shake=0;K.gen=(K.gen||0)+1;K.fix=K.bw=null;K.k=.42;pan.visible=bowl.visible=wing.visible=false;to_=tk=0;TK.forEach(q=>q.on=0);for(const n of HERO)H[n].dance=null;cast({});SETS.dvor.pomost.visible=false;if(pre)pre();ix=SH.findIndex(s=>s.t>=t-.001);ci=CU.findIndex(c=>c[0]>=t-.001);if(ci<0)ci=CU.length;fin=ended_=false;T0=now()-t;T_=t;on=true;if(!i)ttl('Колобок','Русская народная сказка');if(AU.src)try{AU.currentTime=t;}catch(e){}}
export function go(){seek(0);}
const chNow=()=>{let i=0;while(i<CHP.length-1&&CHP[i+1][0]<=T_+.01)i++;return i;};
/* картинка идёт за звуком */
function sync(){if(window.FILM||!on||!AU.src||AU.paused||TIME.paused)return;const d=AU.currentTime-(now()-T0);if(Math.abs(d)>.3)T0-=d;else if(Math.abs(d)>.03)T0-=d*.08;}
Object.assign(view,{sway:.25,glow:.5});
const wai=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const lens=()=>{const f=VERT()?50:36;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix();}};
const tr_=()=>{const lo=document.body.classList.contains('lo');for(const n in SETS){const s=SETS[n];if(s.trava)s.trava.count=window.FILM?s.nt:lo?s.nt*.36|0:s.nt*.66|0;}};
async function gruz(say){let n=0;const all=HERO.length+1+Object.keys(mk).length*2,up=()=>say(Math.round(++n/all*100));
 await Promise.all([...HERO,'kolobok'].map(async n=>{const a=await akter(n);if(n==='kolobok')kInit(a);else{H[n]=a;a.scale(SC[n]);}drop(a);up();}));
 for(const n in mk){SETS[n]=mk[n]();SETS[n].visible=false;sc.add(SETS[n]);up();if(!window.FILM)await wai();}
 tr_();lens();use('dvor',UT);cur=SH[0];start((t,dt)=>{sync();tick(t,dt);},()=>{lens();});
 if(!window.FILM){/* прогреть: каждую декорацию и всех героев показать один раз под заставкой, чтобы потом не дёргалось */const c0=cur;for(const n in mk){use(n,UT);if(n==='l3'){cast({ded:[-2,0,0],baba:[-1,0,0],hare:[0,0,0],wolf:[1,0,0],bear:[2,0,0],fox:[3,0,0],kolobok:[0,1,0]});wing.visible=pan.visible=true;}await wai();up();}wing.visible=pan.visible=false;cast({});use('dvor',UT);cur=c0;}
 new MutationObserver(tr_).observe(document.body,{attributes:true,attributeFilter:['class']});}
/* кнопки */
if(window.FILM){gruz(()=>{}).then(()=>{window.READY=1;});}
else{const B=$('#st button'),PL=$('#pl'),bar=$('#ln'),fill=$('#ln i'),pp=$('#pp'),G=(()=>{try{return window.parent!==window&&window.parent.G3D;}catch(e){return null;}})();
 CHP.slice(1,-1).forEach(([t])=>{const m=document.createElement('u');m.style.left=t/197.5*100+'%';bar.append(m);});
 const SND=fetch('z/'+'mult_kolobok'+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.blob();}).then(b=>{AU.src=URL.createObjectURL(b);});
 let hid=0,wl=null;const wake_=async v=>{try{if(v){wl=wl||await navigator.wakeLock.request('screen');}else{const w=wl;wl=null;w&&await w.release();}}catch(e){wl=null;}};
 const showP=()=>{document.body.classList.remove('kino');clearTimeout(hid);if(on&&!TIME.paused&&!ended_)hid=setTimeout(()=>document.body.classList.add('kino'),2600);};
 const paint=()=>{const p=TIME.paused;pp.classList.toggle('p',p);pp.setAttribute('aria-label',p?'Смотреть дальше':'Пауза');document.body.classList.toggle('pz',p&&on);showP();};
 const pause=()=>{if(!on||TIME.paused||ended_)return;TIME.pause();AU.pause();wake_(0);paint();},play=()=>{if(!on||!TIME.paused)return;TIME.resume();AU.play().catch(()=>{});wake_(1);paint();};
 const jump=i=>{i=Math.max(0,Math.min(CHP.length-2,i));$('#nx').classList.remove('on');document.body.classList.remove('fin');const p=TIME.paused;TIME.resume();seek(i);if(p||AU.paused)AU.play().catch(()=>{});wake_(1);paint();};
 pp.onclick=()=>TIME.paused?play():pause();$('#pv').onclick=()=>{const c=chNow();jump(T_-CHP[c][0]>3?c:c-1);};$('#ne').onclick=()=>jump(chNow()+1);
 bar.onclick=e=>{const b=bar.getBoundingClientRect(),t=(e.clientX-b.left)/b.width*197.5;let i=0;while(i<CHP.length-2&&CHP[i+1][0]<=t)i++;jump(i);};
 $('#c').addEventListener('click',()=>{if(!on||ended_)return;if(TIME.paused)play();else if(document.body.classList.contains('kino'))showP();else pause();});$('#big').onclick=play;
 $('#sn').onclick=()=>{AU.muted=!AU.muted;$('#sn').classList.toggle('off',AU.muted);showP();};$('#bk').onclick=()=>jump(0);$('#nx').onclick=()=>jump(0);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});addEventListener('pagehide',()=>{AU.pause();wake_(0);});addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();TIME.paused?play():pause();}else if(e.code==='ArrowRight')jump(chNow()+1);else if(e.code==='ArrowLeft')$('#pv').click();});
 setInterval(()=>{if(on&&!TIME.paused)G&&G.touch();},8000);
 const tickUI=()=>{if(on){fill.style.width=Math.min(100,T_/197.5*100)+'%';if(!ended_&&T_>=END){ended_=true;AU.pause();wake_(0);document.body.classList.remove('kino');document.body.classList.add('fin');clearTimeout(hid);$('#nx').classList.add('on');}}requestAnimationFrame(tickUI);};tickUI();
 Promise.all([gruz(p=>{B.textContent='Загружаю… '+p+'%';}),SND]).then(()=>{B.disabled=false;B.textContent='Смотреть';window.READY=1;},e=>{B.textContent='Не загрузилось';console.error(e);});
 B.onclick=()=>{AU.play().then(()=>{seek(0);wake_(1);paint();},()=>{seek(0);paint();});$('#st').classList.add('off');setTimeout(()=>$('#st').remove(),600);document.body.classList.add('go');};}
window.MF={go,seek,CHP,sc,H,K,view,S,SETS,AU,TIME,get T(){return T_},END,TK,SH,CU,use,cast};
