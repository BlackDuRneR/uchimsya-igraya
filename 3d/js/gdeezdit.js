// «Земля, вода, небо»: где ездит, плавает и летает
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini4.js';import './mini5.js';import {razlozhi,DEK,chisto} from './razlozhi.js';
const MES=l=>l?[[-2.85,.05,-.5,1.05],[2.85,.05,-.5,1.05],[0,.62,-1.5,1.05]]:[[-1.15,.05,.2,.98],[1.15,.05,.2,.98],[0,1.55,-1.7,1.05]],PI_=l=>l?[0,.04,1.45]:[0,.04,2.5],O=ostrov(sc,{free:chisto(MES,PI_,1.05),n:10000,trees:[[-3.9,-3.4,1.2,1.0,1],[3.9,-3.3,1.2,1.0,0]]});puffs(30,{up:.4});
const IT=[[0,['#car','rn_car'],['#bus','rn_bus'],['#train','rn_train'],['#bike','rn_bike'],['#tractor','rn_tractor']],[1,['#ship','rn_ship'],['lodka','rn_lodka',1.0]],[2,['#plane','rn_plane'],['#heli','rn_heli'],['raketka','rn_raketka',.95],['parash','rn_parash',.88]]].flatMap(([z,...L])=>L.map(([m,v,s])=>({m,z,v,s:s||1,ry:m[0]==='#'?-.45:0})));
razlozhi({O,IT,nz:[3,2,3],na:3,q:'rz_tr',t:'Ездит, плавает, летает?',R:1.05,tw:1.55,ms:.58,SL:[[-.52,.38],[.5,.38],[0,-.06]],ZN:[{w:'По земле',c:'#e8973a',b:DEK.doroga},{w:'По воде',c:'#1f86d8',b:DEK.more},{w:'По воздуху',c:'#9fd4ff',b:DEK.nebo}],
 mesta:MES,pi:PI_,nr:.25,
 SHV:()=>({az:0,el:LS()?.28:.42,d:fit(LS()?7.8:4.5,LS()?4.6:7.0),x:0,y:LS()?1.05:1.2,z:LS()?.0:.2}),FN:l=>({m:['zayac','medved','lisa'],p:l?[[-1.2,.03,1.8],[0,.2,1.45],[1.2,.03,1.8]]:[[-1.2,.03,2.4],[0,.2,2.5],[1.2,.03,2.4]],s:[.95]})});
