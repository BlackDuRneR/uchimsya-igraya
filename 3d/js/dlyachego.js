// «Что для чего?»: выбери нужный предмет — и он покажет, что умеет
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini4.js';
const PZ=-.75,HP=.62,O=ostrov(sc,{free:(x,z)=>!(Math.hypot(x,z-PZ)<1.15)&&!(Math.abs(x)<2.1&&z>.8&&z<2.9),n:12000,trees:[[-3.7,-3.0,1.25,1.05,1],[3.7,-2.9,1.25,1.05,0]]}),par=puffs(30,{up:.4});
/* ---- сцена-тумба ---- */
const TU=new T.Group;TU.position.set(0,0,PZ);sc.add(TU);TU.k=TU.v=0;{me(lathe([[0,0],[.98,0],[1.0,.06],[.92,.12],[.9,HP-.14],[.98,HP-.08],[1.0,HP-.03],[.96,HP],[0,HP]],72),ph('#6fb6ff',{roughness:.32}),0,0,0,TU);const r=me(new T.TorusGeometry(.985,.04,12,80),ph('#ffd23f',{roughness:.25}),0,HP-.03,0,TU);r.rotation.x=Math.PI/2;const s=me(cyl(.84,.84,.02,60),ph('#ffffff',{roughness:.35}),0,HP+.005,0,TU);for(let i=0;i<14;i++){const a=i/14*TAU;me(sph(.05,14),ph(CP[i%5],{roughness:.2}),Math.sin(a)*.93,HP*.5,Math.cos(a)*.93,TU).castShadow=false;}}
const QV=vopros(1.1);sc.add(QV);QV.position.set(0,HP+.72,PZ+.3);QV.s=QV.t=0;
/* луч фонарика и бумага для ножниц */const LU=new T.Mesh((()=>{const g=new T.ConeGeometry(1,2.6,40,1,true);g.translate(0,-1.3,0);return g;})(),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.88,.5)*pow(clamp(u.y,0.,1.),1.6)*k*.8,1.);}'}));sc.add(LU);LU.visible=false;LU.k=LU.t=0;
const BU=[-1,1].map(s=>{const m=me(rbox(.42,.66,.02,.008,1),std('#ffffff',{roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.12}),0,0,0,sc);for(let i=0;i<4;i++)me(rbox(.3,.014,.024,.004,1),std('#8fb4ff'),0,.2-i*.13,0,m).castShadow=false;m.s=s;m.visible=false;return m;});
const IT=[['smart',1.0,'Чем звонят?'],['foto',1.02,'Чем фотографируют?'],['fonarik',1.05,'Чем светят в темноте?'],['nozhnicy',1.0,'Чем режут бумагу?'],['budilnik',.95,'Что показывает время?'],['gradusnik',1.0,'Чем измерить температуру?'],['kompas',.98,'Что покажет, где север?'],['teleskop',.92,'Чем смотрят на звёзды?'],['mikroskop',1.05,'Чем смотрят на крошечное?'],['magnit',1.0,'Что притягивает железо?'],['molotok',1.0,'Чем забивают гвозди?']];
const PD=CP.slice(0,3).map(c=>{const g=ploshch(c,.54);g.to=g.s=0;return g;}),mest=()=>PD.forEach((g,i)=>g.position.set((i-1)*(LS()?1.75:1.25),.03,LS()?1.6:2.0));mest();
let mode='st',gen=0,last=0,rd=0,ORD=[],Q=0,DE=null;const FG=[],N_=8,SHV=()=>({az:0,el:LS()?.18:.23,d:fit(4.2,LS()?4.3:6.1),x:0,y:LS()?1.22:1.68,z:.1}),hl=halo(.6,'#fff0a0');
const nab=()=>{const g=mod(IT[Q][0],'d');return g;};
async function round(g0){const ok=()=>gen===g0;mode='in';dots(N_,rd);if(rd)askOn(0);Q=ORD[rd];QV.t=1;const op=mesh([Q,...mesh(IT.map((_,i)=>i).filter(i=>i!==Q&&!(Q===2&&i===0)&&!(Q===1&&i===0)&&!(Q===4&&i===0)&&!(Q===7&&i===8)&&!(Q===8&&i===7))).slice(0,2)]);op.forEach((n,i)=>{const p=PD[i],g=mod(IT[n][0],'d');p.b.add(g);p.g=g;p.n=n;p.busy=0;p.sh=0;g.act=0;g.position.set(0,.16,0);g.rotation.set(0,0,0);g.scale.setScalar(IT[n][1]);after(.2+i*.14,()=>{if(ok()){p.to=1;p.v-=3;tone(480+i*90,.07,0,.07,760);}});});await wait(.8);if(!ok())return;say('dl_'+Q);askText(IT[Q][2],['dl_'+Q]);await wait(.3);if(!ok())return;mode='play';last=now();}
/* показ: что умеет предмет */
async function demo(ok,g){const x=0,y=HP+.02,z=PZ+.05;g.act=1;
 if(Q===0){for(let k=0;k<3;k++)for(const [f,d] of[[1047,0],[1319,.1],[1568,.2]])tone(f,.09,k*.62+d,.07);}
 else if(Q===1){for(let k=0;k<2;k++)after(.05+k*1.0,()=>ok()&&(noise(.06,.14,4200,1800),tone(1900,.03,0,.06)));}
 else if(Q===2){S.start();run(.6,k=>ok()&&S.set(2,k));LU.t=1;tone(900,.05,0,.08);}
 else if(Q===3){BU.forEach(b=>{b.visible=true;b.position.set(b.s*.215+.0,y+.62,z-.12);b.rotation.z=0;b.scale.setScalar(1);});for(let k=0;k<5;k++)after(.2+k*.22,()=>ok()&&noise(.07,.12,5200,3000));after(1.25,()=>ok()&&run(.9,k=>BU.forEach(b=>{b.position.set(b.s*(.215+.75*k),y+.62-.6*k*k,z-.12+.5*k);b.rotation.z=-b.s*1.3*k;}),lin));}
 else if(Q===4){for(let k=0;k<14;k++)tone(k%2?1480:1760,.05,.1+k*.09,.06);run(1.6,k=>{if(ok())g.rotation.z=.12*Math.sin(k*70)*(1-k);},lin);}
 else if(Q===5){tone(300,1.6,0,.06,1100);}
 else if(Q===6){tone(520,.3,.2,.06,700);xyl(784,.7,.12);xyl(1047,.85,.12);}
 else if(Q===7){S.start();run(.6,k=>ok()&&S.set(2,k));for(let k=0;k<5;k++)xyl(NT[k+3],k*.3,.09);}
 else if(Q===8){for(let k=0;k<4;k++)xyl(NT[7-k],k*.25,.08);}
 else if(Q===9){tone(160,.7,0,.1,420,'triangle');for(let k=0;k<4;k++)tone(2200,.03,.55+k*.1,.06);}
 else if(Q===10){for(let k=0;k<4;k++)after(.33+k*.59,()=>ok()&&(tone(180,.07,0,.22,90),noise(.04,.1,2600,900)));}
 await wait(2.5);if(!ok())return;if(Q===2||Q===7){LU.t=0;S.start();run(.6,k=>ok()&&S.set(0,k));}}
async function tap(p){if(mode!=='play'||p.busy)return;const g0=gen,ok=()=>gen===g0;last=now();hl.on=false;p.v-=5;p.g.v=4;
 if(p.n!==Q){p.busy=1;neverno();say('dn_'+p.n);await tryas(ok,p);if(!ok())return;await wait(.4);if(ok())p.busy=0;return;}
 mode='act';verno(rd);dots(N_,rd+1);say('nb_da','dn_'+Q);QV.t=0;PD.forEach(q=>q.to=0);const g=p.g;sc.attach(g);p.g=null;DE=g;const a=g.position.clone(),e=V(0,HP+.02,PZ+.05),s=g.scale.x;tone(420,.6,0,.07,1100);await run(.65,k=>{if(!ok())return;g.position.lerpVectors(a,e,k);g.position.y+=.8*Math.sin(k*Math.PI);g.rotation.y=TAU*k;g.scale.setScalar(mix(s,1.5*IT[Q][1],k));},sm);if(!ok())return;g.rotation.set(0,0,0);g.v=-5;TU.v=-4;tone(160,.09,0,.16,80);burst(0,HP+.8,PZ+.6,18,1.0);await demo(ok,g);if(!ok())return;serdca(ok,0,2.1,PZ+.7,1.1);await wait(.7);if(!ok())return;g.act=0;await ushel(ok,g,.3);if(!ok())return;sbros();await wait(.15);if(!ok())return;rd++;if(rd===N_){fin(g0);return;}round(g0);}
function sbros(){IT.forEach(([n])=>{const g=mod(n,'d');g.removeFromParent();g.act=0;});PD.forEach(p=>{p.g=null;p.to=0;p.busy=0;p.sh=0;});DE=null;LU.t=0;BU.forEach(b=>b.visible=false);}
async function fin(g0){const ok=()=>gen===g0;mode='fin';QV.t=0;const P=[V(0,HP+.02,PZ),...(LS()?[[-2.4,.6],[-1.2,1.35],[1.2,1.35],[2.4,.6]]:[[-1.4,.65],[-.55,1.6],[.55,1.6],[1.4,.65]]).map(p=>V(p[0],.03,p[1]))];if(await final(ok,FG,['sova','zayac','koshka','sobaka','lisa'].map(m=>mod(m,'f')),P,[1.05,.95,.95,.95,.95])){mode='end';done();}}
function begin(){const g0=++gen;hush();rd=0;sbros();ubrat(FG);syad(()=>gen,g0);ORD=mesh(IT.map((_,i)=>i)).slice(0,N_);shot(SHV(),1.4);mode='in';after(.3,()=>gen===g0&&round(g0));}
$('#c').addEventListener('pointerdown',e=>{if(mode!=='play')return;const m=Math.min(innerWidth,innerHeight),d=near(e,PD,g=>g.position.clone().add(V(0,.5,0)),m*.18);if(d){tap(d);return;}if(near(e,[TU],()=>V(0,1,PZ),m*.24)){last=now();TU.v=4;say('dl_'+Q);}});
/* ---- кадр ---- */
function tick(t,dt){O.upd(t,S.now.night);fx(t,dt);{const j=pruz(TU,dt,190,9);TU.scale.y=1+j*.18;}if(DE)DE.tik(t,dt);PD.forEach(p=>{p.tik(t,dt);if(p.g){p.g.tik(t,dt);p.g.rotation.y=.18*Math.sin(t*1.4+p.position.x);}});QV.s+=(QV.t-QV.s)*Math.min(1,dt*9);QV.visible=QV.s>.03;QV.scale.setScalar(Math.max(.001,QV.s*(1+.07*Math.sin(t*4))));LU.k+=(LU.t-LU.k)*Math.min(1,dt*6);LU.visible=LU.k>.02;LU.material.uniforms.k.value=LU.k;if(LU.visible&&DE){/* луч выходит из стекла фонарика */const s=DE.scale.x;LU.position.set(DE.position.x+.29*s,DE.position.y+.625*s,DE.position.z);LU.rotation.z=-.95+Math.PI;}tanec(FG,t,dt);
 if(mode==='play'&&t-last>7){const g=PD.find(g=>g.n===Q);hl.on=true;hl.at(V(g.position.x,.2,g.position.z),.03,.95);if(t-(hl.n||0)>1.7){hl.n=t;g.v-=4;g.g.v=4;}if(t-last>13){last=t-7.2;say('dl_'+Q);}}else hl.on=false;}
S.set(0);Object.assign(view,SHV(),{f:.5,w:.65,glow:.5});start(tick,()=>{mest();if(mode==='st')Object.assign(view,SHV());else shot(SHV(),3);});
{Q=7;const g=DE=mod('teleskop','d');sc.add(g);g.act=1;g.position.set(0,HP+.02,PZ+.05);g.scale.setScalar(1.38);[4,9,1].forEach((n,i)=>{const p=PD[i],o=mod(IT[n][0],'d');p.b.add(o);p.g=o;p.n=n;p.to=p.s=1;o.position.set(0,.16,0);o.scale.setScalar(IT[n][1]);});}dots(N_,0);ui.ready=Promise.resolve();
boot({voices:['ura','umnica','nb_da',...IT.flatMap((_,i)=>['dl_'+i,'dn_'+i])],ask:['dl_0'],go(){begin();},again(){begin();}});
window.K3={tap,PD,get Q(){return Q},set ORD(v){ORD=v},view,S,scr:px,V,get mode(){return mode},get rd(){return rd}};
