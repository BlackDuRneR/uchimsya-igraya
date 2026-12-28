// «Сколько ног?»: выбери число, а потом посчитаем ноги вместе
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini6.js';import './mini7.js';import {CCH,otvety} from './osnova.js';
const PZ=-.75,HP=.34,O=ostrov(sc,{free:(x,z)=>!(Math.hypot(x,z-PZ)<1.5)&&!(Math.abs(x)<2.1&&z>.8&&z<3.0),n:12000,trees:[[-3.8,-3.1,1.25,1.05,1],[3.8,-3.0,1.25,1.05,0]]}),par=puffs(30,{up:.4}),N=nabor(.15);
/* ---- круглый помост ---- */
const TU=new T.Group;TU.position.set(0,0,PZ);sc.add(TU);TU.k=TU.v=0;{me(lathe([[0,0],[1.2,0],[1.26,.05],[1.2,.1],[1.18,HP-.1],[1.26,HP-.06],[1.27,HP-.02],[1.2,HP],[0,HP]],80),ph('#ff9a5c',{roughness:.35}),0,0,0,TU);me(cyl(1.13,1.13,.02,72),ph('#fff3d6',{roughness:.45}),0,HP+.003,0,TU);for(let i=0;i<18;i++){const a=i/18*TAU;me(sph(.05,14),ph(CP[i%5],{roughness:.2}),Math.sin(a)*1.19,HP*.5,Math.cos(a)*1.19,TU).castShadow=false;}}
/* модель, сколько ног, рост, наклон для счёта, вопрос на плашке */
const IT=[['n_kur',2,1.35,0,'у курицы'],['n_kor',4,1.45,0,'у коровы'],['n_zhu',6,1.6,.62,'у божьей коровки'],['pauk',8,1.45,.66,'у паука'],['n_vor',2,1.35,0,'у воробья'],['n_sob',4,1.55,0,'у собаки'],['n_mur',6,1.55,.62,'у муравья'],['n_osm',8,1.5,.3,'у осьминога'],['n_bab',6,1.6,.62,'у бабочки'],['zmeya',0,1.65,0,'у змеи'],['n_utk',2,1.35,0,'у утки'],['n_krok',4,1.6,.12,'у крокодила']];
const PD=otvety(N,3,.66,.5),mest=()=>PD.mest(LS()?1.5:1.2,LS()?1.65:2.1);mest();
const CS=new T.Group;sc.add(CS);const mCS=()=>CS.position.set(LS()?1.75:1.28,HP+(LS()?1.0:1.62),PZ+.25);mCS();let CI=null;const chis=n=>{if(CI)CI.free();CI=null;if(n===null)return;CI=chislo(N,n,.76,CCH[(n+4)%5]);CS.add(CI);CI.v=6;CI.k=0;};
let mode='st',gen=0,last=0,rd=0,ORD=[],Q=0,DE=null;const FG=[],N_=8,SHV=()=>({az:0,el:LS()?.26:.32,d:fit(4.3,LS()?4.5:6.5),x:0,y:LS()?1.02:1.36,z:.2}),hl=halo(.62,'#fff0a0');
const nog=(g,on)=>g.nogi&&g.nogi.forEach(l=>{if(!on)l.hi=0;if(!on)l.scale.setScalar(1);l.traverse(m=>{if(m.isMesh&&!on)m.material.emissiveIntensity=m.material.e0||0;});});
const svet=l=>{l.traverse(m=>{if(m.isMesh){if(m.material.e0===undefined)m.material.e0=0;m.material.emissive=C('#18b4ff');m.material.emissiveIntensity=1.1;}});l.hi=1;};
const txt=()=>'Сколько ног '+IT[Q][4]+'?';
async function round(g0){const ok=()=>gen===g0;mode='in';dots(N_,rd);if(rd)askOn(0);Q=ORD[rd];const it=IT[Q],g=DE=mod(it[0],'n');g.vverh=0;nog(g,0);sc.add(g);await upal(ok,g,V(0,HP+.02,PZ+.05),it[2]);if(!ok())return;g.rad=0;burst(0,HP+.3,PZ+.8,10,.7);say('nq_'+Q);askText(txt(),['nq_'+Q]);const w=mesh([0,2,4,6,8].filter(n=>n!==it[1])).slice(0,2);PD.pok(ok,mesh([it[1],...w]),.5);await wait(1.1);if(!ok())return;mode='play';last=now();}
async function tap(p){if(mode!=='play'||p.busy)return;const g0=gen,ok=()=>gen===g0,it=IT[Q],g=DE;last=now();hl.on=false;p.v-=5;
 if(p.n!==it[1]){p.busy=1;neverno();g.v=4;await tryas(ok,p);if(!ok())return;await wait(.35);if(ok())p.busy=0;return;}
 mode='act';verno(rd);dots(N_,rd+1);say('nb_da');burst(p.position.x,.8,p.position.z,14,.9);await wait(.55);if(!ok())return;PD.uh();
 /* считаем: ноги загораются по одной */const y0=g.position.y;g.vverh=1;g.stoy=1;if(it[3]||it[1]>4)await run(.45,k=>{if(!ok())return;g.rotation.x=it[3]*k;g.position.y=y0+it[3]*.55*k;},sm);if(!ok())return;
 if(!it[1]){chis(0);xyl(523,0,.12);await wait(.5);if(!ok())return;}
 for(let i=0;i<it[1];i++){svet(g.nogi[i]);chis(i+1);xyl(NT[i],0,.14);await wait(.42);if(!ok())return;}
 say('so_'+Q);serdca(ok,-.42,2.05,PZ+.7,.72);for(let i=0;i<2;i++)after(.2+i*.6,()=>ok()&&(g.v=4));await wait(2.2);if(!ok())return;nog(g,0);chis(null);await ushel(ok,g,.3);if(!ok())return;chist();await wait(.12);if(!ok())return;rd++;if(rd===N_){fin(g0);return;}round(g0);}
function chist(){PD.sbros();if(DE){nog(DE,0);DE.vverh=0;DE.stoy=0;DE.rad=0;DE.rotation.set(0,0,0);DE.removeFromParent();}DE=null;chis(null);}
async function fin(g0){const ok=()=>gen===g0;mode='fin';const L=['n_kor','n_sob','n_kur','n_osm','n_utk'].map(n=>mod(n,'f')),P=[V(0,HP+.02,PZ),...(LS()?[[-2.4,.5],[-1.2,1.4],[1.2,1.4],[2.4,.5]]:[[-1.35,.8],[-.72,1.95],[.72,1.95],[1.35,.8]]).map(p=>V(p[0],.04,p[1]))];if(await final(ok,FG,L,P,[1.35,1.05,.95,.95,.95])){mode='end';done();}}
function begin(){const g0=++gen;hush();rd=0;chist();ubrat(FG);syad(()=>gen,g0);/* два раза подряд одно число не бывает, змея — почти всегда */for(let k=0;k<60;k++){ORD=mesh(IT.map((_,i)=>i)).slice(0,N_);if(!ORD.some((q,i)=>i&&IT[q][1]===IT[ORD[i-1]][1]))break;}shot(SHV(),1.4);mode='in';after(.3,()=>gen===g0&&round(g0));}
$('#c').addEventListener('pointerdown',e=>{if(mode!=='play')return;const m=Math.min(innerWidth,innerHeight),d=near(e,PD,g=>g.position.clone().add(V(0,.45,0)),m*.17);if(d){tap(d);return;}if(near(e,[TU],()=>V(0,.9,PZ),m*.26)){last=now();DE.v=5;say('nq_'+Q);}});
/* ---- кадр ---- */
function tick(t,dt){O.upd(t,S.now.night);fx(t,dt);{const j=pruz(TU,dt,190,9);TU.scale.y=1+j*.2;}if(DE){DE.tik(t,dt);if(DE.nogi)DE.nogi.forEach(l=>{const k=l.hi?1.1+.04*Math.sin(t*6):1;l.scale.setScalar(mix(l.scale.x,k,Math.min(1,dt*10)));if(DE.stoy)l.rotation.x*=.9;});}PD.tik(t,dt);if(CI){const j=pruz(CI,dt,200,9);CI.scale.setScalar(1+j*.6);CI.tik(t,dt);}tanec(FG,t,dt);
 if(mode==='play'&&t-last>8){const g=PD.find(g=>g.n===IT[Q][1]);hl.on=true;hl.at(V(g.position.x,.2,g.position.z),.03,.95);if(t-(hl.n||0)>1.7){hl.n=t;g.v-=4;}if(t-last>14){last=t-8.2;say('nq_'+Q);}}else hl.on=false;}
S.set(0);Object.assign(view,SHV(),{f:.5,w:.65,glow:.5});start(tick,()=>{mest();mCS();if(mode==='st')Object.assign(view,SHV());else shot(SHV(),3);});
{Q=1;const g=DE=mod('n_kor','n');sc.add(g);g.position.set(0,HP+.02,PZ+.05);g.scale.setScalar(1.45);[2,4,8].forEach((n,i)=>{PD[i].stav(n);PD[i].to=PD[i].s=1;});}dots(N_,0);ui.ready=Promise.resolve();
boot({voices:['ura','umnica','nb_da',...IT.flatMap((_,i)=>['nq_'+i,'so_'+i])],ask:['nq_1'],go(){begin();},again(){begin();}});
window.K3={tap,PD,IT,get Q(){return Q},get ORD(){return ORD},view,S,scr:px,V,get mode(){return mode},get rd(){return rd}};
