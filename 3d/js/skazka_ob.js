// Общие приёмы для сказок: походка вполоборота, слёзы, испуг, перекраска героя, предмет в лапах, облачко-воспоминание
import {T,now,mix,cl,sm,lin,V,run,wait,after,sc,cam,S,view,burst} from './dvig.js';import {H,O,puff,steam} from './kino.js';import {C,ph,std,me,sph} from './fx.js';
export const OWN=new Map;export const own=(o,f)=>{f?OWN.set(o,f):OWN.delete(o);};export const ownTick=t=>{for(const [o,f] of OWN)f(o,t);};
export const idi=(a,to,sp,o={})=>{const p=a.g.position,w=a.walk(to,sp,o),y=Math.atan2(to.x-p.x,to.z-p.z);if(Math.abs(y)<2.2)a.turn(y*(o.k??.46));return w;};
/* перекраска: f(c) меняет цвет вершины */
export const pokras=(a,f)=>{const c=C('#fff'),seen=new Set;a.g.traverse(m=>{const g=m.geometry,q=g&&g.attributes.color;if(!q||!g.attributes.fw||seen.has(q))return;seen.add(q);for(let i=0;i<q.count;i++){c.fromBufferAttribute(q,i);f(c);q.setXYZ(i,c.r,c.g,c.b);}q.needsUpdate=true;});};
/* слёзы */const BL=C('#6fc4ff');let ct=0;
export const plach=(a,k=1)=>{a.cry=k;if(k){a.set({brow:.9,bs:.6,mouth:0,sm:-.7,hx:.14,ear:.75});}else a.set({brow:0,bs:0,sm:1,hx:0,ear:0});};
export const slezy=dt=>{ct-=dt;if(ct>0)return;ct=.13;for(const n in H){const a=H[n];if(!a.cry||!a.g.parent)continue;const h=a.h.r.head;for(const s of[-1,1]){const p=h.localToWorld(V(s*.34,-.5,.55));burst(p.x,p.y,p.z,1,.2,BL,'b',.62*(a.k||.6)/.6);}}};
/* трёт глаза лапами по очереди */
export const tryot=a=>{let i=0;const t0=now();a.reach(0,()=>a.h.r.head.localToWorld(V(-.3+.05*Math.sin((now()-t0)*9),-.62,.5)));};
export const strah=(a,h=.35)=>{a.set({wide:1,brow:1,mouth:.6,aL:2.2,aR:2.2,ear:.7});a.v.sq+=4;a.hop(h,.35);};
export const zla=a=>a.set({brow:-1,bs:-.5,sq:1.05});
export const krik=(a,d,k=.012)=>{view.shake=k;after(d,()=>{view.shake=0;});};
/* облачко-воспоминание */
export function oblako(){const g=new T.Group,m=new T.MeshStandardMaterial({color:C('#ffffff'),roughness:1,emissive:C('#dcecff'),emissiveIntensity:.35});for(const [x,y,r] of[[0,0,.62],[-.6,-.08,.46],[.6,-.06,.48],[-.3,.3,.42],[.34,.32,.44],[-.95,-.16,.28],[.98,-.14,.3]]){const s=me(sph(r,28),m,x,y,-.35,g);s.scale.z=.45;s.castShadow=false;}g.b=[[.12,1],[.075,2]].map(([r,i])=>{const s=me(sph(r,16),m,0,0,0,g);s.castShadow=false;return s;});g.visible=false;return g;}
