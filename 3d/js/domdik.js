// «Домашние и дикие»: кто живёт с людьми, а кто сам по себе
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini5.js';import {razlozhi,DEK,chisto} from './razlozhi.js';
const MES=l=>l?[[-2.35,.05,-.5,1.15],[2.35,.05,-.5,1.15]]:[[-1.18,.05,-.5,.98],[1.18,.05,-.5,.98]],PI_=l=>l?[0,.04,1.3]:[0,.04,2.2],O=ostrov(sc,{free:chisto(MES,PI_,1.12),n:10500,trees:[[-3.9,-3.2,1.2,1.0,1],[3.9,-3.1,1.2,1.0,0]]});puffs(30,{up:.4});
const IT=[[0,['korova','rn_korova'],['koshka','rn_koshka'],['sobaka','rn_sobaka'],['svinya','rn_svinya'],['ovca','rn_ovca'],['koza','rn_koza'],['loshad','rn_loshad'],['verblyud','rn_verblyud',.95],['petuh','rn_petuh',.92],['indyuk','rn_indyuk',.95]],[1,['volk','rn_volk'],['lisa','rn_lisa'],['medved','rn_medved'],['lev','rn_lev'],['tigr','rn_tigr'],['zebr','rn_zebr'],['zhiraf','rn_zhiraf',.86],['slon','rn_slon',.88],['olen','rn_olen',.9],['belka','rn_belka'],['obezyana','rn_obez'],['ezh','rn_ezh',.95]]].flatMap(([z,...L])=>L.map(([m,v,s])=>({m,z,v,s:s||1})));
razlozhi({O,IT,na:4,q:'rz_dom',t:'Домашние или дикие?',R:1.12,tw:1.7,ms:.66,ZN:[{w:'Домашние',c:'#e8973a',b:DEK.selo},{w:'Дикие',c:'#3f9a4a',b:DEK.les}],
 mesta:MES,pi:PI_,nr:.27,
 SHV:()=>({az:0,el:LS()?.28:.42,d:fit(LS()?6.8:4.55,LS()?4.4:6.2),x:0,y:LS()?.95:1.05,z:LS()?.0:.2}),FN:l=>({m:['zayac','enot','mysh','lyagushka'],p:l?[[-1.0,.03,1.6],[-.0,.2,1.3],[1.0,.03,1.6],[0,.03,2.3]]:[[-1.2,.03,1.9],[0,.2,1.95],[1.2,.03,1.9],[0,.03,2.85]],s:[.95]})});
