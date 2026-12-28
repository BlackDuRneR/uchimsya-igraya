/* Общие кусочки для игр с буквами и числами: наборы букв, площадки, пружинки, падение предметов, финал */
import {T,V,S,sc,now,mix,cl,lin,back,inn,run,wait,after,say,tone,noise,xyl,burst,music} from './dvig.js';
import {rbox} from './ostrov.js';import {glif} from './sled.js';import {GLAS} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tex,wood,askOn,float,GH} from './fx.js';
export const LS=()=>innerWidth>innerHeight,NT=[523,587,659,698,784,880,988,1047],DRV=()=>new T.MeshPhysicalMaterial({map:wood('#e2a868','#b07840'),roughness:.5,clearcoat:.35}),cvb=c=>'ЬЪ'.includes(c)?'#8b90a8':GLAS.includes(c)?'#ff3f63':'#2272f2';
/* запас объёмных букв: b(буква, цвет, глазки) выдаёт свободную, v — вернуть */
export const nabor=(r=.13)=>{const P={},A=[];return {b(ch,col='#ffffff',eyes=0){const q=ch+col+eyes,L=P[q]||(P[q]=[]),f=L.find(g=>!g.zan);if(f){f.zan=1;f.rotation.set(0,0,0);f.k=f.v=0;return f;}const g=glif(ch,col,{r,eyes});g.zan=1;L.push(g);A.push(g);return g;},v(g){g.removeFromParent();g.zan=0;},all(){A.forEach(g=>{g.removeFromParent();g.zan=0;});}};};
/* число из объёмных цифр, центр в нуле, высота h */
export const chislo=(N,n,h,col='#ffffff',eyes=0)=>{const g=new T.Group,s=String(n),k=s.length>1?h*.86:h;g.L=[...s].map((c,i)=>{const L=N.b(c,col,eyes&&!i);g.add(L);L.scale.setScalar(k);L.position.set((i-(s.length-1)/2)*k*.66,-k/2,0);return L;});g.free=()=>{g.L.forEach(N.v);g.removeFromParent();};g.tik=(t,dt)=>g.L.forEach(l=>l.tik(t,dt));return g;};
export const vopros=(s=.95,c='#ff7a2e')=>{const t=tex(256,256,x=>{x.font='900 210px system-ui,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=34;x.strokeStyle='#ffffff';x.strokeText('?',128,136);x.fillStyle=c;x.fillText('?',128,136);},{}),q=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:t,transparent:true}));q.renderOrder=4;return q;};
export const pruz=(g,dt,k=200,d=10)=>{g.v=(g.v||0)+(-k*(g.k||0)-d*(g.v||0))*dt;g.k=(g.k||0)+g.v*dt;return cl(g.k,-.35,.45);};
export const CP=['#ff9fc4','#ffe07a','#8fd8ff','#b8f0a0','#d9c0ff'];
export const ploshch=(col,R=.47,par=sc)=>{const g=new T.Group;par.add(g);const b=new T.Group;g.add(b);me(lathe([[0,0],[R,0],[R+.04,.05],[R+.04,.11],[R-.01,.15],[0,.15]],60),ph(col,{roughness:.3}),0,0,0,b);const r=me(new T.TorusGeometry(R,.026,10,60),ph('#ffffff'),0,.145,0,b);r.rotation.x=Math.PI/2;g.b=b;g.k=g.v=0;g.s=g.to=1;g.sh=0;g.tik=(t,dt)=>{g.b.position.y=pruz(g,dt)*.3;g.s+=(g.to-g.s)*Math.min(1,dt*9);g.visible=g.s>.02;g.b.scale.setScalar(Math.max(.001,g.s));g.b.rotation.z=mix(g.b.rotation.z,g.sh,.5);};return g;};
export const tryas=async(ok,g,a=.16)=>{for(let i=0;i<4;i++){if(!ok())return;g.sh=(i%2?-1:1)*a;await wait(.1);}g.sh=0;};
/* предмет падает сверху на место; уходит — сжимается */
export const upal=(ok,o,p,s,{h=5.6,d=.5,f=140,par=sc}={})=>{par.add(o);o.visible=true;o.rotation.set(0,0,0);o.rad=1;o.t0=0;o.scale.setScalar(s);o.position.set(p.x,h,p.z);return run(d,k=>{if(ok())o.position.y=mix(h,p.y,k*k);},lin).then(()=>{if(!ok())return;o.v=-6;tone(f,.1,0,.17,80);const w=o.getWorldPosition(V(0,0,0));burst(w.x,w.y+.5,w.z+.5,10,.7);});};
export const ushel=(ok,o,d=.35)=>{const s=o.scale.x;return run(d,k=>{if(ok())o.scale.setScalar(Math.max(.001,s*(1-k)));},inn).then(()=>{if(ok())o.removeFromParent();});};
export const prygnul=(ok,o,h=.3,tw=1)=>{const y=o.position.y;o.rad=1;o.v=5;return run(.5,k=>{if(ok()){o.position.y=y+h*Math.sin(k*Math.PI);o.rotation.y=tw*TAU*k;}},lin).then(()=>{if(ok()){o.position.y=y;o.rotation.y=0;o.v=-4;}});};
export const serdca=(ok,x,y,z,d=.75)=>{for(let i=0;i<2;i++)after(.1+i*.15,()=>ok()&&float(GH,'#ff7fa8',V(x+(i?d:-d),y,z),{s:.7,h:.6,d:1.2}));};
export const verno=i=>{xyl(NT[i%8],0,.16);xyl(NT[i%8]*1.5,.1,.12);},neverno=()=>tone(260,.2,0,.09,170,'triangle');
/* финал: друзья падают сверху и пляшут под музыку. L — модели, P — места, s — размеры */
export async function final(ok,FG,L,P,s){askOn(0);S.start();run(2.4,k=>{if(ok())S.set(1,k);});say('ura','umnica');L.forEach((o,i)=>{FG.push(o);o.i=i;o.y0=P[i].y;after(.2+i*.18,()=>ok()&&upal(ok,o,P[i],s[i]??s[0],{f:150+i*22}));o.visible=false;});await wait(1.9);if(!ok())return false;FG.forEach(o=>o.t0=now());music(6.6);for(let i=0;i<5;i++)after(.1+i*1.2,()=>ok()&&burst((Math.random()-.5)*2.8,4.2,.4,24,1.15));await wait(6.5);if(!ok())return false;FG.forEach(o=>{o.t0=0;o.rad=0;o.position.y=o.y0;o.rotation.z=0;});return true;}
export const tanec=(FG,t,dt)=>{for(const o of FG){o.tik(t,dt);if(o.t0){const s=Math.sin((t-o.t0)*6.6+o.i*.6);o.position.y=o.y0+.16*Math.abs(s);o.rotation.z=.12*s;}}};
export const ubrat=FG=>{FG.forEach(o=>{o.removeFromParent();o.t0=0;o.rad=0;});FG.length=0;};
export const syad=(gen,g0)=>{if(S.now.night>.05){S.start();run(1,k=>{if(gen()===g0)S.set(0,k);});}};
export const mesh=(a)=>[...a].sort(()=>Math.random()-.5);
