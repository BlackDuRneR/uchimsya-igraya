// Общая «киностудия» для сказок-мультиков: актёры, монтаж по секундам, рот по голосу, плеер (выросла из kolobok.js)
import {T,$,now,mix,cl,sm,lin,V,run,wait,after,sc,cam,S,view,fit,akter,stage,drop,start,burst,TIME} from './dvig.js';
import {svoi} from './tanec.js';import {TIMES} from './svet.js';import {W} from './ostrov.js';import {tex,fx} from './fx.js';
export const TM=o=>TIMES.push(o)-1,VERT=()=>innerWidth<innerHeight*.85;
/* O: OFF начала страниц записи, END, heroes {имя:размер}, sets {имя:фабрика}, fog {имя:[a,b]}, gol огибающие, title, sub, chp главы, fade вспышки, out [с,до] затемнение, fin конец полоски, mp3, reset(), tick(t,dt,T), warm(set) */
export const O={},SETS={},H={};export let set_='',T_=0,T0=0;let fg=[11,34];
export function use(n,tod){for(const k in SETS)SETS[k].visible=k===n;set_=n;if(tod!=null)S.set(tod);fg=O.fog[n]||[14,44];}
export const ch=(f,k=.5)=>()=>f().lerp(cam.position,k);
export const place=(a,x,z,yaw=0,y=0)=>{svoi(a);a.pre=null;a.cw=null;for(const i of[0,1])a.reach(i,null);a.set({tg:0,ck:0,mw:1,sm:1});for(const q in a.v)a.v[q]=0;a.g.position.set(x,y,z);a.g.rotation.set(0,0,0);a.s.yaw=a.t.yaw=yaw;a.live=1;a.sit=0;a.fol=null;a.wag=.2;stage(a);a.scale(O.heroes[a.name]);a.look=()=>cam.position;};
/* новый кадр с новым составом: прежние движения и отложенные дела отменяются */
export function cast(o){TIME.clear();view.shake=0;O.oncast&&O.oncast();for(const n in H){const a=H[n];if(o[n])place(a,...o[n]);else{a.dance=null;a.fol=null;drop(a);}}}
export const calm=a=>{a.dance=null;a.s.jump=0;a.joy=0;a.set({lean:0,hy:0,hx:0,hz:0,aL:.25,aR:.25,sq:1,brow:0,ear:0,fL:0,fR:0,mouth:0,wide:0,sl:0,pitch:0});};
/* рассказчица говорит за героя */
export const TK=[],SH=[],CU=[];export const talk=(a,p,s0,s1,o={})=>TK.push({a,t0:O.OFF[p]+s0,t1:O.OFF[p]+s1,o});
export const env=t=>{for(let p=O.OFF.length-1;p>0;p--)if(t>=O.OFF[p]){const e=O.gol[p-1],x=(t-O.OFF[p])/.04,i=x|0;return i>=e.length-1?0:mix(e[i],e[i+1],x-i);}return 0;};
export const cue=(p,s,f)=>CU.push([O.OFF[p]+s,f]);
/* план: [азимут,подъём,ширина,высота,x,y,z] от A к B; fol — имя героя, за которым едет камера */
export const plan=(p,s,o)=>SH.push({t:O.OFF[p]+s,...o});
export const B0=t=>(t-T0)*2;
/* мягкие клубы */
const PF=(()=>{const tx=tex(128,128,x=>{const q=x.createRadialGradient(64,64,2,64,64,62);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.4,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128);}),L=[...Array(60)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.t=9;s.l=1;sc.add(s);return s;});let j=0;return {add(x,y,z,vx,vy,vz,r,l,op=.75){const s=L[j++%60];Object.assign(s,{t:0,l:l*1.3,vx,vy,vz,r:r*3.2,op});s.position.set(x,y,z);s.material.rotation=Math.random()*6;},clear(){L.forEach(s=>s.t=99);},tick(dt){for(const s of L){s.t+=dt;const k=s.t/s.l;s.visible=k<1;if(k<1){const f=Math.exp(-1.4*dt);s.vx*=f;s.vz*=f;s.position.x+=s.vx*dt;s.position.y+=s.vy*dt*(1-k*.5);s.position.z+=s.vz*dt;s.scale.setScalar(s.r*(.5+1.1*k));s.material.opacity=s.op*Math.min(1,k*8)*(1-k);}}}};})();
export const steam=PF.add;export function puff(x,y,z,n,r){for(let i=0;i<n;i++)PF.add(x+(Math.random()-.5)*.3,y,z+(Math.random()-.5)*.2,(Math.random()-.5)*.5,.35+Math.random()*.4,(Math.random()-.3)*.4,r*(.7+Math.random()*.6),.9);}
/* титр и вспышка */
const TI=document.createElement('div');TI.id='ttl';TI.innerHTML='<b></b><i></i>';document.body.append(TI);const stl=document.createElement('style');stl.textContent=`#ttl{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:9vh;box-sizing:border-box;pointer-events:none;z-index:5;color:#fff;text-align:center;font-family:Nunito,"Arial Rounded MT Bold",Arial,sans-serif}#ttl b{font-weight:900;font-size:min(16vh,13.2vw);line-height:1;letter-spacing:.01em;color:#fff6e0;-webkit-text-stroke:.09em #c23a2a;paint-order:stroke fill;text-shadow:0 .07em 0 #8a2418,0 .13em .16em rgba(60,20,0,.45)}#ttl i{font-style:normal;font-weight:800;font-size:min(5vh,5.4vw);margin-top:2.2vh;color:#fff;-webkit-text-stroke:.16em #8a4a1c;paint-order:stroke fill}#fd{position:fixed;inset:0;background:#fff3dc;pointer-events:none;z-index:4;opacity:0}${window.FILM?'#ui,#st,#pl{display:none!important}':''}`;document.head.append(stl);const FD=document.createElement('div');FD.id='fd';document.body.append(FD);let tk=0,to_=0;
export function ttl(a,b=''){if(!a){to_=0;return;}TI.children[0].textContent=a;TI.children[1].textContent=b;to_=1;}
/* ---- кадр ---- */
let on=false,ix=0,ci=0,cur=null;const L7=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),foc=V(0,0,0);
function tick(t,dt){W.t.value=t;fx(t,dt);PF.tick(dt);T_=on?t-T0:0;if(on){while(ci<CU.length&&CU[ci][0]<=T_)CU[ci++][1]();while(ix<SH.length&&SH[ix].t<=T_){cur=SH[ix++];if(cur.on)cur.on();}}
 for(const n in H){const a=H[n];if(a.sit)a.set({lL:a.sl??1.25,lR:a.sl??1.25});if(O.skirt&&O.skirt[n]){const q=O.skirt[n],u=a.su=mix(a.su||0,a.sit?1:0,1-Math.exp(-14*dt));a.h.r.legs.forEach(g=>{g.position.y=-q*u;g.position.z=.34-.06*u;});}if(a.fol&&a.g.parent)a.fol(a,t);}
 if(cur){const n=SH[ix]?SH[ix].t:O.END,k=on&&n>cur.t?cl((T_-cur.t)/(n-cur.t)):0,e=L7(cur.A,cur.B,cur.e?cur.e(k):k*k*(3-2*k)*.6+k*.4),f=cur.fol?H[cur.fol].g.position.x:0;Object.assign(view,{az:e[0],el:e[1]+(VERT()?(cur.pe??.08):0),d:VERT()?fit(e[2]*(cur.pw??.68),e[3]):fit(e[2],e[3]),x:e[4]+f,y:e[5],z:e[6]});view.f=cur.f??.5;view.w=cur.w??.42;foc.set(view.x,0,view.z);const s=SETS[set_];if(s&&s.blizh)s.blizh.visible=innerWidth<innerHeight*1.45&&view.d>5.2;const q=Math.max(0,view.d-7.5);sc.fog.near=fg[0]+q;sc.fog.far=fg[1]+q;}
 {const s=S.now.sd;S.sun.target.position.copy(foc);S.sun.position.set(foc.x+s[0]*1.7,s[1]*1.7,foc.z+s[2]*1.7);}
 const st=SETS[set_];if(st&&st.tick)st.tick(t);
 const ev=env(T_);for(const q of TK){const a=H[q.a];if(T_>=q.t0&&T_<q.t1){q.on=1;a.t.mouth=cl(.06+ev*1.05*(q.o.k||1),0,1.15);a.t.mw=.9+.2*Math.sin(t*9.7);if(!a.dance)a.t.hx=(q.o.hx??-.04)+.12*ev;}else if(q.on){q.on=0;a.t.mouth=0;a.t.mw=1;if(!a.dance)a.t.hx=0;}}
 O.tick&&O.tick(t,dt,T_);
 tk=mix(tk,to_,1-Math.exp(-6*dt));TI.style.opacity=tk;TI.children[0].style.transform=`scale(${.8+.2*tk}) translateY(${(1-tk)*-6}vh)`;let f=0;for(const [a,d,o] of O.fade){const u=(T_-a)/d;if(o){if(T_>=a)f=Math.max(f,1-cl(u));}else f=Math.max(f,1-Math.abs(cl(u,-1,1)));}for(const [a,b] of O.out||[])if(T_>a&&T_<=b)f=Math.max(f,cl((T_-a)/1.2));if(!on)f=0;FD.style.opacity=f;}
/* ==== плеер ==== */
const AU=new Audio;AU.preload='auto';let ended_=false;
export function seek(i){const [t,pre]=O.chp[i];TIME.clear();view.shake=0;PF.clear();to_=tk=0;TK.forEach(q=>q.on=0);cast({});O.reset&&O.reset();if(pre)pre();ix=SH.findIndex(s=>s.t>=t-.001);ci=CU.findIndex(c=>c[0]>=t-.001);if(ci<0)ci=CU.length;ended_=false;T0=now()-t;T_=t;on=true;if(!i)ttl(O.title,O.sub);if(AU.src)try{AU.currentTime=t;}catch(e){}}
const chNow=()=>{let i=0;while(i<O.chp.length-1&&O.chp[i+1][0]<=T_+.01)i++;return i;};
function sync(){if(window.FILM||!on||!AU.src||AU.paused||TIME.paused)return;const d=AU.currentTime-(now()-T0);if(Math.abs(d)>.3)T0-=d;else if(Math.abs(d)>.03)T0-=d*.08;}
const wai=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const lens=()=>{const f=VERT()?50:36;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix();}};
const tr_=()=>{const lo=document.body.classList.contains('lo');for(const n in SETS){const s=SETS[n];if(s.trava)s.trava.count=window.FILM?s.nt:lo?s.nt*.36|0:s.nt*.66|0;}};
async function gruz(say){let n=0;const hs=Object.keys(O.heroes),ks=Object.keys(O.sets),all=hs.length+ks.length*2,up=()=>say(Math.round(++n/all*100));
 await Promise.all(hs.map(async n=>{const a=await akter((O.mod||{})[n]||n);a.name=n;H[n]=a;a.scale(O.heroes[n]);drop(a);up();}));
 for(const n of ks){SETS[n]=O.sets[n]();SETS[n].visible=false;sc.add(SETS[n]);up();if(!window.FILM)await wai();}
 O.ready&&O.ready();tr_();lens();const first=()=>{O.chp[0][1]&&O.chp[0][1]();};first();cur=SH[0];start((t,dt)=>{sync();tick(t,dt);},lens);
 if(!window.FILM){const c0=cur;let i=0;for(const n of ks){use(n);if(!i++){const o={};hs.forEach((h,j)=>o[h]=[j-hs.length/2,0,0]);cast(o);}O.warm&&O.warm(n);await wai();up();}cast({});O.reset&&O.reset();first();cur=c0;}
 new MutationObserver(tr_).observe(document.body,{attributes:true,attributeFilter:['class']});}
export function film(){SH.sort((a,b)=>a.t-b.t);CU.sort((a,b)=>a[0]-b[0]);Object.assign(view,{sway:.25,glow:.5});
 window.MF={go:()=>seek(0),seek,CHP:O.chp,sc,H,view,S,SETS,AU,TIME,get T(){return T_},END:O.END,TK,SH,CU,use,cast,O};
 if(window.FILM){gruz(()=>{}).then(()=>{window.READY=1;});return;}
 const B=$('#st button'),bar=$('#ln'),fill=$('#ln i'),pp=$('#pp'),FN=O.fin,CHP=O.chp,G=(()=>{try{return window.parent!==window&&window.parent.G3D;}catch(e){return null;}})();
 CHP.slice(1,-1).forEach(([t])=>{const m=document.createElement('u');m.style.left=t/FN*100+'%';bar.append(m);});
 const SND=fetch('z/'+O.mp3+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.blob();}).then(b=>{AU.src=URL.createObjectURL(b);});
 let hid=0,wl=null;const wake_=async v=>{try{if(v){wl=wl||await navigator.wakeLock.request('screen');}else{const w=wl;wl=null;w&&await w.release();}}catch(e){wl=null;}};
 const showP=()=>{document.body.classList.remove('kino');clearTimeout(hid);if(on&&!TIME.paused&&!ended_)hid=setTimeout(()=>document.body.classList.add('kino'),2600);};
 const paint=()=>{const p=TIME.paused;pp.classList.toggle('p',p);pp.setAttribute('aria-label',p?'Смотреть дальше':'Пауза');document.body.classList.toggle('pz',p&&on);showP();};
 const pause=()=>{if(!on||TIME.paused||ended_)return;TIME.pause();AU.pause();wake_(0);paint();},play=()=>{if(!on||!TIME.paused)return;TIME.resume();AU.play().catch(()=>{});wake_(1);paint();};
 const jump=i=>{i=Math.max(0,Math.min(CHP.length-2,i));$('#nx').classList.remove('on');document.body.classList.remove('fin');const p=TIME.paused;TIME.resume();seek(i);if(p||AU.paused)AU.play().catch(()=>{});wake_(1);paint();};
 pp.onclick=()=>TIME.paused?play():pause();$('#pv').onclick=()=>{const c=chNow();jump(T_-CHP[c][0]>3?c:c-1);};$('#ne').onclick=()=>jump(chNow()+1);
 bar.onclick=e=>{const b=bar.getBoundingClientRect(),t=(e.clientX-b.left)/b.width*FN;let i=0;while(i<CHP.length-2&&CHP[i+1][0]<=t)i++;jump(i);};
 $('#c').addEventListener('click',()=>{if(!on||ended_)return;if(TIME.paused)play();else if(document.body.classList.contains('kino'))showP();else pause();});$('#big').onclick=play;
 $('#sn').onclick=()=>{AU.muted=!AU.muted;$('#sn').classList.toggle('off',AU.muted);showP();};$('#bk').onclick=()=>jump(0);$('#nx').onclick=()=>jump(0);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});addEventListener('pagehide',()=>{AU.pause();wake_(0);});addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();TIME.paused?play():pause();}else if(e.code==='ArrowRight')jump(chNow()+1);else if(e.code==='ArrowLeft')$('#pv').click();});
 setInterval(()=>{if(on&&!TIME.paused)G&&G.touch();},8000);
 const tickUI=()=>{if(on){fill.style.width=Math.min(100,T_/FN*100)+'%';if(!ended_&&T_>=O.END){ended_=true;AU.pause();wake_(0);document.body.classList.remove('kino');document.body.classList.add('fin');clearTimeout(hid);$('#nx').classList.add('on');}}requestAnimationFrame(tickUI);};tickUI();
 Promise.all([gruz(p=>{B.textContent='Загружаю… '+p+'%';}),SND]).then(()=>{B.disabled=false;B.textContent='Смотреть';window.READY=1;},e=>{B.textContent='Не загрузилось';console.error(e);});
 B.onclick=()=>{AU.play().then(()=>{seek(0);wake_(1);paint();},()=>{seek(0);paint();});$('#st').classList.add('off');setTimeout(()=>$('#st').remove(),600);document.body.classList.add('go');};}
