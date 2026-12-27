// Снимок предмета или героя в текстуру: силуэт для театра теней или цветной портрет
import {T,ren,sc} from './dvig.js';
const S2=new T.Scene,cm=new T.OrthographicCamera(-1,1,1,-1,.1,30),blk=new T.MeshBasicMaterial({color:0x000000,side:T.DoubleSide}),cc=new T.Color;
const sun=new T.DirectionalLight(0xfff1d8,2.6),hm=new T.HemisphereLight(0xdfeeff,0x9a8a70,1.5);sun.position.set(2,4,6);
export const polotno=(s=256,color)=>new T.WebGLRenderTarget(s,s,{samples:4,type:color?T.HalfFloatType:T.UnsignedByteType});
/* o: {h высота кадра, y центр, furs слои меха (прячем в силуэте)} */
export function snimok(obj,t,o={}){const p=obj.position,h=(o.h||1)/2;cm.left=-h;cm.right=h;cm.top=h;cm.bottom=-h;cm.updateProjectionMatrix();cm.position.set(p.x,p.y+(o.y||0),p.z+10);cm.updateMatrixWorld();
 S2.children=o.color?[obj,sun,hm]:[obj];S2.overrideMaterial=o.color?null:blk;S2.environment=o.color?sc.environment:null;sun.updateMatrixWorld();sun.target.updateMatrixWorld();const vis=obj.visible,F=o.color?[]:(o.furs||[]);obj.visible=true;F.forEach(f=>f.visible=false);
 const r0=ren.getRenderTarget(),a0=ren.getClearAlpha();ren.getClearColor(cc);ren.setRenderTarget(t);ren.setClearColor(0x000000,0);ren.clear();ren.render(S2,cm);ren.setRenderTarget(r0);ren.setClearColor(cc,a0);F.forEach(f=>f.visible=true);obj.visible=vis;S2.children=[];}
