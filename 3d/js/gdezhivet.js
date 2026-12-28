// «Кто где живёт?»: лес, море, деревня и жаркие страны
import {T,$,now,CALM,mix,cl,sm,lin,back,inn,out,V,run,wait,after,snd,hush,say,tone,noise,xyl,bell,music,sc,cam,S,view,fit,start,burst,dots,shot} from './dvig.js';
import {ostrov,rbox,rng} from './ostrov.js';import {TIMES} from './svet.js';import {AZ,GLAS,SLOVA,SW as SLW,SYV,mod} from './bukvar.js';
import {TAU,C,std,ph,me,cyl,sph,lathe,tube,tex,wood,fx,halo,near,px,askOn,askText,boot,done,ui,puffs,drops,float,GH,GN} from './fx.js';
import {LS,NT,DRV,cvb,nabor,chislo,vopros,pruz,CP,ploshch,tryas,upal,ushel,prygnul,serdca,verno,neverno,final,tanec,ubrat,syad,mesh} from './osnova.js';
import './mini5.js';import {razlozhi,DEK,chisto} from './razlozhi.js';
const MES=l=>l?[[-3.45,.05,-.7,.98],[-1.2,.05,-1.0,.98],[1.2,.05,-1.0,.98],[3.45,.05,-.7,.98]]:[[-1.1,.05,-2.95],[1.1,.05,-2.95],[-1.1,.05,.1],[1.1,.05,.1]],PI_=l=>l?[0,.04,1.6]:[0,.04,2.45],O=ostrov(sc,{free:chisto(MES,PI_,.98),n:9500,trees:[[-4.6,-3.8,1.2,1.0,1],[4.6,-3.7,1.2,1.0,0]]});puffs(30,{up:.4});
const IT=[[0,['volk','rn_volk'],['lisa','rn_lisa'],['medved','rn_medved'],['ezh','rn_ezh',.95],['belka','rn_belka'],['olen','rn_olen',.9]],[1,['kit','rn_kit',.95],['delfin','rn_delfin',1.05],['osminog','rn_osminog'],['krab','rn_krab',.95],['akula','rn_akula',1.0],['ryba','rn_ryba']],[2,['korova','rn_korova'],['svinya','rn_svinya'],['ovca','rn_ovca'],['koza','rn_koza'],['petuh','rn_petuh',.92],['loshad','rn_loshad']],[3,['lev','rn_lev'],['zhiraf','rn_zhiraf',.86],['zebr','rn_zebr'],['slon','rn_slon',.88],['obezyana','rn_obez'],['begemot','rn_begemot']]].flatMap(([z,...L])=>L.map(([m,v,s])=>({m,z,v,s:s||1})));
razlozhi({O,IT,na:2,q:'rz_gde',t:'Кто где живёт?',R:.98,tw:1.62,ms:.58,SL:[[0,.3],[-.5,-.02],[.5,-.02],[0,-.3]],ZN:[{w:'Лес',c:'#3f9a4a',b:DEK.les},{w:'Море',c:'#1f86d8',b:DEK.more},{w:'Деревня',c:'#e8973a',b:DEK.selo},{w:'Жаркие страны',c:'#f0b23a',b:DEK.yug}],
 mesta:MES,pi:PI_,nr:.23,
 SHV:()=>({az:0,el:LS()?.36:.66,d:fit(LS()?9.0:4.35,LS()?4.4:7.2),x:0,y:LS()?.75:.4,z:LS()?.0:-.1}),FN:l=>({m:['zayac','koshka','sobaka'],p:l?[[-1.5,.03,1.7],[0,.2,1.6],[1.5,.03,1.7]]:[[-1.2,.03,2.5],[0,.2,2.6],[1.2,.03,2.5]],s:[.95]})});
