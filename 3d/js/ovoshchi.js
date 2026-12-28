// «Фрукты или овощи?»: в сад или на грядку
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini7.js';import {razlozhi,DEK,chisto} from './razlozhi.js';
const MES=l=>l?[[-2.35,.05,-.5,1.15],[2.35,.05,-.5,1.15]]:[[-1.18,.05,-.5,.98],[1.18,.05,-.5,.98]],PI_=l=>l?[0,.04,1.3]:[0,.04,2.2],O=ostrov(sc,{free:chisto(MES,PI_,1.12),n:10500,trees:[[-3.9,-3.2,1.2,1.0,1],[3.9,-3.1,1.2,1.0,0]]});puffs(30,{up:.4});
const IT=[[0,['f_yab','fo_yab'],['f_gru','fo_gru',.92],['f_ban','fo_ban'],['f_ape','fo_ape'],['f_lim','fo_lim'],['f_per','fo_per']],[1,['o_mor','fo_mor',.85],['o_ogu','fo_ogu',.9],['o_pom','fo_pom'],['o_kar','fo_kar'],['o_kap','fo_kap'],['luk','fo_luk',.9],['o_kuk','fo_kuk',.9],['o_bak','fo_bak',.92],['tykva','fo_tyk',.9]]].flatMap(([z,...L])=>L.map(([m,v,s])=>({m,z,v,s:(s||1)*1.12})));
razlozhi({O,IT,na:4,q:'rz_fv',t:'Фрукты или овощи?',R:1.12,tw:1.6,ms:.64,ZN:[{w:'Фрукты',c:'#ff7a5c',b:DEK.sad},{w:'Овощи',c:'#4a9f4a',b:DEK.gryadka}],
 mesta:MES,pi:PI_,nr:.27,
 SHV:()=>({az:0,el:LS()?.28:.42,d:fit(LS()?6.8:4.55,LS()?4.4:6.2),x:0,y:LS()?.95:1.05,z:LS()?.0:.2}),FN:l=>({m:['zayac','ezh','medved','svinya'],p:l?[[-1.0,.03,1.6],[-.0,.2,1.3],[1.0,.03,1.6],[0,.03,2.3]]:[[-1.2,.03,1.9],[0,.2,1.95],[1.2,.03,1.9],[0,.03,2.85]],s:[.95]})});
