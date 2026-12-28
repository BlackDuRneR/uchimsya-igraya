// «Кто летает, плавает, бегает?»: облако, море и луг
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini6.js';import {razlozhi,DEK,chisto} from './razlozhi.js';
const MES=l=>l?[[-2.85,.05,-.5,1.05],[2.85,.05,-.5,1.05],[0,.62,-1.5,1.05]]:[[-1.15,.05,.2,.98],[1.15,.05,.2,.98],[0,1.55,-1.7,1.05]],PI_=l=>l?[0,.04,1.45]:[0,.04,2.5],O=ostrov(sc,{free:chisto(MES,PI_,1.05),n:10000,trees:[[-3.9,-3.4,1.2,1.0,1],[3.9,-3.3,1.2,1.0,0]]});puffs(30,{up:.4});
const IT=[[0,['loshad','rn_loshad'],['zebr','rn_zebr'],['sobaka','rn_sobaka'],['leopard','rn_leopard'],['zayac','rn_zayac',.95]],[1,['delfin','rn_delfin',1.05],['kit','rn_kit',.95],['ryba','rn_ryba'],['osminog','rn_osminog'],['akula','rn_akula',1.0]],[2,['orel','rn_orel',.95],['babochka','rn_babochka',1.0],['pchela','rn_pchela',1.0],['sova','rn_sova',.78],['sinica','rn_ptica',.95]]].flatMap(([z,...L])=>L.map(([m,v,s])=>({m,z,v,s:s||1})));
razlozhi({O,IT,na:3,q:'rz_mv',t:'Летает, плавает, бегает?',R:1.05,tw:1.4,ms:.6,SL:[[0,.32],[-.52,.04],[.52,.04]],ZN:[{w:'Бегает',c:'#3f9a4a',b:DEK.lug},{w:'Плавает',c:'#1f86d8',b:DEK.more},{w:'Летает',c:'#9fd4ff',b:DEK.nebo}],
 mesta:MES,pi:PI_,nr:.25,
 SHV:()=>({az:0,el:LS()?.28:.42,d:fit(LS()?7.8:4.5,LS()?4.6:7.0),x:0,y:LS()?1.05:1.2,z:LS()?.0:.2}),FN:l=>({m:['koshka','medved','lisa'],p:l?[[-1.2,.03,1.8],[0,.2,1.45],[1.2,.03,1.8]]:[[-1.2,.03,2.4],[0,.2,2.5],[1.2,.03,2.4]],s:[.95]})});

/* облако высоко: без тени-пятна на траве */K3.ZN[2].traverse(m=>{m.castShadow=false;});
