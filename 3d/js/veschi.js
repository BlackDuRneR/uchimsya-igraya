// Предметы-игрушки: яблоко, гриб, звезда, мяч, сердечко, машинка…
import {T} from './dvig.js';import {eda} from './eda.js';import {mashina} from './mashina.js';
import {TAU,C,std,ph,me,sph,lathe,tex,GS,GH} from './fx.js';
export const TH={apple:['#ff7a6b',.72,.0],pear:['#ffd84d',.7,0],carrot:['#ffab5e',.74,.04],cheese:['#ffe07a',.8,0],milk:['#8fd0ff',.74,0],honey:['#ffbf4d',.86,0],grib:['#ff8f8f',1,0],star:['#fff08a',1,0],ball:['#7fd4ff',1,0],heart:['#ff9fc4',1,0],car:['#9fd0ff',1,0]};
export function thing(n){const g=new T.Group;if(n==='grib'){const m=ph('#ef3d3d',{roughness:.3});me(lathe([[0,.33],[.12,.32],[.25,.24],[.32,.1],[.31,.03],[.2,.02],[0,.05]].reverse(),40),m,0,0,0,g);me(lathe([[0,-.34],[.13,-.33],[.14,-.2],[.09,-.05],[.09,.06]],30),std('#fff3dd'),0,0,0,g);for(const [a,e,r] of[[0,.9,.05],[1.3,.5,.055],[2.6,.7,.05],[4,.5,.055],[5.2,.65,.05],[0.2,.35,.05]]){const s=me(sph(r,14),std('#fff8ea'),Math.sin(a)*.3*Math.cos(e),.06+.27*Math.sin(e),Math.cos(a)*.3*Math.cos(e),g);s.scale.setScalar(.8);}}
 else if(n==='star'){const m=me(GS,ph('#ffcf2e',{roughness:.2,emissive:C('#ffb21a'),emissiveIntensity:.15}),0,0,0,g);m.scale.set(1.5,1.5,1.9);for(const s of[-1,1]){me(sph(.028,12),std('#3a2413'),s*.08,.04,.12,g);me(sph(.03,10),ph('#ff8f6b'),s*.14,-.03,.11,g).scale.z=.4;}const q=me(new T.TorusGeometry(.045,.01,6,14,Math.PI),std('#3a2413'),0,-.0,.12,g);q.rotation.z=Math.PI;}
 else if(n==='ball'){const t=tex(256,128,x=>{['#ff5f57','#fff','#3f9bff','#fff','#ffc62e','#fff'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*42.7,0,43,128);});x.fillStyle='#fff';x.fillRect(0,0,256,12);x.fillRect(0,116,256,12);});const m=me(sph(.3,36),ph('#ffffff',{map:t,roughness:.2}),0,0,0,g);m.rotation.z=.35;}
 else if(n==='heart'){const m=me(GH,ph('#ff4d7a',{roughness:.2}),0,0,0,g);m.scale.set(1.9,1.9,3.4);}
 else if(n==='car'){const m=mashina('car','#ff5a4d');m.g.position.y=-.24;const w=new T.Group;w.add(m.g);w.scale.setScalar(.46);g.add(w);g.m=m;}
 else{const e=eda(n);g.add(e);if(n==='carrot')e.in.children[0].rotation.x=0;g.e=e;}
 g.n=n;const s=TH[n][1];g.children.forEach(c=>{c.scale.multiplyScalar(s);});g.scale.setScalar(.001);return g;}
