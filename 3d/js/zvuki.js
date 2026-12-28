// «Кто как говорит»: скотный двор — нажми на зверюшку, она скажет своим голосом и покажет, что умеет
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,load,tone,noise,xyl,box,bell,music,sc,cam,S,view,fit,start,burst,akter,stage,drop,dots,shot,ren} from './dvig.js';
import {ostrov,rbox,rng,leaves} from './ostrov.js';import {tanec,stop,svoi} from './tanec.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,fly,near,px,askOn,askText,boot,done,ui,drops,GN,float} from './fx.js';
const R=rng(5);const free=(x,z)=>!(Math.abs(x)<1.25&&z<-1.35&&z>-3.4)&&!(Math.hypot((x-1.05)*.95,z-2.2)<.92)&&!(Math.hypot((x+1.05)*.95,z-2.2)<.86)&&!(Math.abs(x+1.5)<.55&&Math.abs(z+1.75)<.5);
const O=ostrov(sc,{free,n:13000,trees:[[-3.2,-3.0,1.25,1.1,0],[3.15,-2.9,1.3,1.1,1]]});
const box_=(p,w,h,d,m,x,y,z,r=.03)=>me(rbox(w,h,d,r,2),m,x,y,z,p),wm=(a,b)=>new T.MeshStandardMaterial({map:wood(a,b),roughness:.75});
/* ---- сарай: красные доски, белая обвязка, ворота нараспашку ---- */
const BR=new T.Group;BR.position.set(0,0,-2.3);BR.scale.set(1,.9,1);sc.add(BR);{const RD=wm('#d8483c','#b13328'),WH=ph('#fffaf0',{roughness:.5}),RF=wm('#8c9bb5','#6f7f9c'),IN=std('#4a2f20',{roughness:1});
 for(const s of[-1,1]){for(let i=0;i<3;i++)box_(BR,.235,1.9,.1,RD,s*(1.12-i*.24),.95,.62);box_(BR,.1,1.9,1.5,RD,s*1.2,.95,-.1);box_(BR,.1,1.95,.14,WH,s*1.2,.97,.64);box_(BR,.09,1.45,.13,WH,s*.55,.72,.66);
  /* створка ворот */const g=new T.Group;g.position.set(s*.55,.72,.7);g.rotation.y=s*-2.35;BR.add(g);for(let i=0;i<3;i++)box_(g,.175,1.4,.05,RD,-s*(.09+i*.178),0,0,.015);for(const y of[-.6,.6])box_(g,.53,.08,.07,WH,-s*.265,y,.0,.02);const d=box_(g,.07,1.28,.065,WH,-s*.265,0,0,.02);d.rotation.z=s*.39;}
 box_(BR,1.2,.1,.14,WH,0,1.46,.66);for(let i=0;i<5;i++)box_(BR,.235,.5,.1,RD,(i-2)*.236,1.72,.62);me(new T.PlaneGeometry(2.3,1.9),IN,0,.95,-.55,BR).castShadow=false;const fl=me(new T.PlaneGeometry(2.3,1.3),std('#c9a052'),0,.02,.0,BR);fl.rotation.x=-Math.PI/2;
 const s=new T.Shape;s.moveTo(-1.24,0);s.lineTo(-1.1,.52);s.lineTo(-.55,.98);s.lineTo(0,1.16);s.lineTo(.55,.98);s.lineTo(1.1,.52);s.lineTo(1.24,0);s.closePath();me(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),RD,0,1.92,.58,BR);
 /* слуховое окно с сеном */const w=box_(BR,.5,.5,.06,WH,0,2.28,.68,.03);box_(BR,.4,.4,.05,IN,0,2.28,.7,.02);const hay=puff_();hay.position.set(0,2.16,.74);hay.scale.set(.42,.24,.2);BR.add(hay);
 for(const q of[-1,1])for(const [x,y,l,a] of[[1.2,2.18,.62,-1.31],[.86,2.72,.8,-.7],[.29,3.04,.66,-.32]]){const m=box_(BR,l,.07,1.6,RF,q*x,y,-.06,.02);m.rotation.z=q*a;const e=box_(BR,l,.1,.07,WH,q*x,y,.76,.02);e.rotation.z=q*a;}
 /* конёк-насест */const pr=me(cyl(.04,.04,.9,12),WH,0,3.2,.35,BR);pr.rotation.x=Math.PI/2;}
/* сено: шар из соломинок */
function puff_(){const g=new T.Group;me(new T.IcosahedronGeometry(1,3),std('#e8bb4e',{roughness:1}),0,0,0,g);const n=110,G=new T.CylinderGeometry(.012,.012,.6,4),I=new T.InstancedMesh(G,std('#ffd970'),n),M=new T.Matrix4,q=new T.Quaternion,E=new T.Euler;for(let i=0;i<n;i++){const a=R()*TAU,b=R()*Math.PI,v=V(Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a));M.compose(v,q.setFromEuler(E.set(R()*3,R()*3,R()*3)),V(1.6,1,1.6));I.setMatrixAt(i,M);I.setColorAt(i,C(['#ffe08a','#f0c050','#ffd460'][i%3]));}I.frustumCulled=false;g.add(I);return g;}
/* ---- тюки сена для кошки ---- */
const bale=(x,y,z,r)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.y=r;sc.add(g);const t=tex(256,256,x=>{x.fillStyle='#e6b94e';x.fillRect(0,0,256,256);for(let i=0;i<900;i++){x.strokeStyle=['#ffdf85','#c99632','#f3cb62','#b88628'][i%4];x.globalAlpha=.75;x.lineWidth=1+Math.random()*1.6;const a=Math.random()*256,b=Math.random()*256,u=(Math.random()-.5)*.9;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(u)*22,b+Math.sin(u)*22);x.stroke();}});me(rbox(1.02,.5,.66,.08,4),std('#fff',{map:t,roughness:1}),0,.25,0,g);for(const s of[-1,1]){const m=me(rbox(.045,.52,.68,.02,2),std('#d8483c'),s*.28,.25,0,g);}return g;};bale(-1.55,0,-1.75,.08);bale(-1.5,.5,-1.78,-.1);
/* ---- пруд уточки и лужа свинки ---- */
const pool=(x,z,rx,rz,c,o)=>{const G=new T.CircleGeometry(1,64),p=G.attributes.position;for(let i=1;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i)),f=1+.05*Math.sin(a*3+x)+.035*Math.sin(a*5+z);p.setXY(i,p.getX(i)*f*rx,p.getY(i)*f*rz);}G.computeVertexNormals();const m=me(G,new T.MeshPhysicalMaterial({color:C(c),roughness:.06,clearcoat:1,envMapIntensity:1.5,...(o.roughness!=null?{roughness:o.roughness}:{})}),x,.035,z,sc);m.rotation.x=-Math.PI/2;m.castShadow=false;const rim=me(G.clone(),std(o.rim||'#e2c58e',{roughness:1}),x,.018,z,sc);rim.scale.setScalar(1.13);rim.rotation.x=-Math.PI/2;rim.castShadow=false;return m;};
pool(1.02,2.2,.78,.6,'#2a9cec',{});pool(-1.02,2.2,.72,.54,'#8a5a38',{rim:'#6f9a3a',roughness:.2});
for(const [x,z] of[[1.7,1.85],[1.8,2.1],[.36,1.8]]){const g=new T.Group;g.position.set(x,0,z);sc.add(g);for(let i=0;i<3;i++){me(tube([[0,0,0],[(i-1)*.03,.3,0],[(i-1)*.09,.62+.08*i,0]],.012,8,6),std('#5da53a'),i*.05,0,0,g);me(new T.CapsuleGeometry(.034,.13,6,12),std('#7a4a28'),i*.05+(i-1)*.09,.7+.08*i,0,g);}}
const rip=[...Array(4)].map(()=>{const m=new T.Mesh(new T.RingGeometry(.9,1,48),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.t=9;sc.add(m);return m;});let ri=0;const ripple=(x,z,r=.5)=>{const m=rip[ri++%4];m.t=0;m.r=r;m.position.set(x,.045,z);};
/* ---- заборчик ---- */
{const w=ph('#fffaf0',{roughness:.55});for(const s of[-1,1]){for(let i=0;i<4;i++){const x=s*(1.75+i*.42),z=-1.35-.12*i,g=box_(sc,.1,.62,.06,w,x,.31,z,.03);const t=me(new T.ConeGeometry(.07,.1,4),w,x,.66,z,sc);t.rotation.y=Math.PI/4;}for(const y of[.22,.46]){const b=box_(sc,1.6,.07,.05,w,s*2.36,y,-1.56,.02);b.rotation.y=s*.28;}}}
/* будка */
{const g=new T.Group;g.position.set(.0,0,.0);}
const DP=drops(70,(x,z)=>.04);const spl=(x,y,z,n,k,c)=>{if(c)burst(x,y,z,n,k,C(c),'b',1.3);else for(let i=0;i<n;i++){const a=Math.random()*TAU;DP.add(x+Math.cos(a)*.15,y,z+Math.sin(a)*.12,Math.cos(a)*k*.9,1.6+Math.random()*1.6,Math.sin(a)*k*.7,.03+Math.random()*.02);}};
const BF=[fly('#ff9a3d','#ffe07a'),fly('#8f7bff','#e6e0ff')];BF[0].c.set(-1.6,2.6,-.4);BF[1].c.set(1.5,2.2,-.2);
/* ---- артисты ---- */
const NM=['rooster','horse','cat','cow','sheep','dog','pig','duck'],PO={rooster:[0,2.92,-1.98,.48],horse:[0,0,-1.42,.58],cat:[-1.52,1.0,-1.74,.5],cow:[-1.16,0,-.3,.56],sheep:[1.2,0,-.5,.55],dog:[.06,0,.72,.5],pig:[-1.02,.02,2.15,.52],duck:[1.02,.0,2.15,.5]},H={},DN={},SEEN=new Set;
let mode='st',gen=0,last=0,sp=null;const LS=()=>innerWidth>innerHeight,dist=()=>fit(3.85,LS()?7.3:6.35),SH=()=>({az:0,el:LS()?.28:.34,d:dist(),x:0,y:LS()?2.0:1.38,z:0}),hl=halo(.7,'#fff0a0');
const home=n=>{const a=H[n],[x,y,z]=PO[n];svoi(a);a.g.position.set(x,y,z);a.g.rotation.set(0,0,0);a.turn(x<-.5?.2:x>.5?-.2:0);stage(a);a.look=()=>cam.position;a.sp_=0;};
/* рот двигается, пока звучит голос */
const DU={};const len=n=>DU[n]||1.8;
async function govori(n){const g0=gen,a=H[n],[x,y,z]=PO[n];last=now();hl.on=false;if(sp&&sp!==n){const o=H[sp];o.t.mouth=0;o.t.hx=0;}sp=n;const id=a.sp_=(a.sp_||0)+1,ok=()=>gen===g0&&a.sp_===id;dots(8,SEEN.add(n).size);say('zk_'+n);const d=len(n);a.dance=null;a.set({hx:0,hy:0,hz:0,pitch:0,lean:0,aL:.25,aR:.25,fL:0,fR:0,sq:1,brow:.6});
 /* первая половина записи — «коровка говорит», вторая — сам голос */
 a.hop(.22,.32);const t0=now(),v0=.52*d;(async()=>{await wait(v0);if(!ok())return;a.say0=now();a.sayd=d-v0;})();
 await wait(Math.max(.4,v0-.12));if(!ok())return;const m=a.eyes();for(let i=0;i<3;i++)after(i*.22,()=>ok()&&float(GN,['#ff6b8b','#ffc21f','#58c4ff'][i],a.eyes().add(V((i-1)*.35,.35,.1)),{s:.62,d:1.9,h:.8,dx:(i-1)*.3}));
 if(n==='cow'){a.set({hx:-.38,sq:1.06});await wait(.75);if(!ok())return;a.set({hx:0,sq:1});await a.chew(3);}
 else if(n==='horse'){a.set({pitch:-.3,aL:1.6,aR:1.6,fL:1.3,fR:1.3});for(let i=0;i<4&&ok();i++){a.t.hz=i%2?.2:-.2;a.t.fL=i%2?1.7:.9;a.t.fR=i%2?.9:1.7;await wait(.19);}if(!ok())return;a.set({pitch:0,hz:0,aL:.25,aR:.25,fL:0,fR:0});a.v.sq-=4;tone(150,.09,0,.12,80);await wait(.12);tone(150,.09,0,.12,80);burst(x,.05,z+.2,8,.35,C('#d9b27a'),'b');}
 else if(n==='sheep'){for(let i=0;i<3&&ok();i++){a.t.hz=i%2?.16:-.16;await a.hop(.3,.3);}}
 else if(n==='dog'){a.wag=.9;for(let i=0;i<2&&ok();i++){a.set({hx:-.25});a.v.sq+=2.5;await a.hop(.28,.28);a.set({hx:.05});}a.turn(a.s.yaw+TAU);await wait(.7);a.wag=.25;}
 else if(n==='cat'){a.set({aL:.9,aR:.9,fL:1.2,fR:1.2,hz:.2});await wait(.8);if(!ok())return;/* умывается лапкой */a.set({hz:-.18,sl:.5});const t1=now();a.reach(1,()=>{const q=a.h.r.head.localToWorld(V(.34,-.62,.62+.14*Math.sin((now()-t1)*11)));return q;});await wait(1.0);a.reach(1,null);if(!ok())return;a.set({hz:0,sl:0});}
 else if(n==='pig'){for(let i=0;i<3&&ok();i++){await a.hop(.26,.3);spl(x,.08,z+.1,7,.75,'#7a4c2c');ripple(x,z,.5);noise(.12,.12,700,200);}}
 else if(n==='duck'){a.set({aL:1.9,aR:1.9});for(let i=0;i<5&&ok();i++){a.set({aL:i%2?2.1:.8,aR:i%2?2.1:.8});if(i%2)spl(x+(i-2)*.12,.08,z+.15,6,.8);ripple(x,z,.45+.06*i);noise(.08,.07,2600,900);await wait(.17);}}
 else{a.set({hx:-.45,sq:1.12,aL:.6,aR:.6,brow:1});for(let i=0;i<8&&ok();i++){a.set({aL:i%2?1.9:1.0,aR:i%2?1.9:1.0});await wait(.13);}}
 if(!ok())return;a.set({hx:0,hy:0,hz:0,pitch:0,sq:1,aL:.25,aR:.25,fL:0,fR:0,brow:.2});await wait(Math.max(.15,d-(now()-t0)));if(!ok())return;a.t.mouth=0;a.joy=1;after(.8,()=>{if(a.sp_===id)a.joy=0;});if(!SEEN.has('_'+n)){SEEN.add('_'+n);SEEN.delete('_'+n);}
 if(SEEN.size===8&&mode==='play'){mode='fin';await wait(.5);if(gen===g0)fin(g0);}}
/* хор: все по очереди и вместе */
async function fin(g0){askOn(0);last=now();const A=NM.map(n=>H[n]);sp=null;say('umnica');xyl(523,0,.16);xyl(659,.12,.16);xyl(784,.24,.16);xyl(1047,.36,.18);await wait(1.1);if(gen!==g0)return;music(9);tanec(A);H.rooster.dance=(t,x)=>{const s=Math.sin(t*6.6);x.t.aL=1.4+.7*s;x.t.aR=1.4-.7*s;x.t.hy=.3*s;x.t.mouth=.6;x.s.jump=.12*Math.abs(s);};for(let i=0;i<5;i++)after(.3+i*1.8,()=>gen===g0&&burst((Math.random()-.5)*2.6,4.4,.3,26,1.1));for(let i=0;i<8;i++)after(.6+i*.5,()=>gen===g0&&(ripple(1.02,2.2,.6),spl(1.02,.08,2.25,3,.7)));after(4.4,()=>gen===g0&&shot({...SH(),az:.16,el:.2},.6));await wait(9.2);if(gen!==g0)return;stop(A,cam,a=>PO[a.name][0]<-.5?.2:PO[a.name][0]>.5?-.2:0);shot(SH(),1);mode='end';done();}
function begin(){const g0=++gen;hush();SEEN.clear();sp=null;dots(8,0);askText('Нажми на зверюшку!',['nzver']);NM.forEach(home);shot(SH(),1.4);mode='in';after(.5,()=>{if(gen!==g0)return;mode='play';last=now();say('nzver');NM.forEach((n,i)=>after(i*.12,()=>gen===g0&&mode==='play'&&!sp&&H[n].hop(.16,.28)));});}
$('#c').addEventListener('pointerdown',e=>{if(mode==='st'||mode==='fin'||mode==='in')return;const n=near(e,NM,n=>H[n].g.position.clone().add(V(0,(H[n].k||.5)*1.45,0)),innerWidth*.2);if(!n)return;if(mode==='end'){H[n].hop(.4,.4);say('zk_'+n);return;}govori(n);});
/* ---- кадр ---- */
function tick(t,dt){O.upd(t,S.now.night);fx(t,dt);for(const m of rip){m.t+=dt;const k=m.t/1.1;m.visible=k<1;if(k<1){m.scale.setScalar(m.r*(.3+k));m.material.opacity=.5*(1-k);}}
 for(const n of NM){const a=H[n];if(!a)continue;if(a.say0!=null){const u=t-a.say0;if(u>a.sayd||sp!==n){a.say0=null;a.t.mouth=0;}else{const w={cow:3,sheep:5,horse:8,rooster:4.4}[n]||6.5,e=Math.min(1,u*9)*Math.min(1,(a.sayd-u)*6);a.t.mouth=cl(.25+.75*Math.abs(Math.sin(u*w)),0,1.05)*e;}}}
 if(mode==='play'&&t-last>4.6){const L=NM.filter(n=>!SEEN.has(n));if(L.length){const n=L[(t/3|0)%L.length],p=H[n].g.position;hl.on=true;hl.at(V(p.x,p.y,p.z),.05,.75);if(t-(hl.n||0)>2.4){hl.n=t;H[n].wave(1);H[n].v.sq-=1;}}}else hl.on=false;
 if(Math.random()<dt*.35&&mode!=='st')ripple(1.02+(Math.random()-.5)*.7,2.2+(Math.random()-.5)*.4,.22);}
S.set(0);Object.assign(view,SH(),{f:.52,w:.5,glow:.5});start(tick,()=>{if(mode==='st')Object.assign(view,SH());else if(shot.o)shot.o.d=dist();});
ui.ready=Promise.all(NM.map(async n=>{const a=await akter(n);a.scale(PO[n][3]);H[n]=a;})).then(()=>{NM.forEach(home);dots(8,0);});
boot({voices:['nzver','umnica','zk_cow','zk_horse','zk_sheep','zk_pig','zk_dog','zk_cat','zk_duck','zk_rooster'],ask:['nzver'],go(){NM.forEach(n=>load('zk_'+n).then(b=>DU[n]=b.duration).catch(()=>{}));begin();},again(){begin();}});
window.K3={H,PO,NM,SEEN,view,S,scr:px,govori,fin,get mode(){return mode}};
