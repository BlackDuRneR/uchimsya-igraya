// Свет, небо, время суток и «киношная» обработка: мягкий фокус, сияние, цвет
import * as T from 'three';
const C=h=>new T.Color(h);
export const TIMES=[
 {top:'#1f7df0',mid:'#5cbcff',bot:'#2f9bf5',sun:'#ffe9c0',si:4.3,sd:[-4.6,6.2,3.4],hs:'#bfe0ff',hg:'#8fae5a',hi:.8,env:.34,fog:'#cfeaff',night:0,exp:1.02},
 {top:'#5a3fb0',mid:'#ff8a70',bot:'#ff6f7d',sun:'#ffb061',si:3.5,sd:[-6.2,3.9,2.4],hs:'#ffc9b8',hg:'#a57a4e',hi:.75,env:.3,fog:'#ffc7a6',night:.3,exp:1.0},
 {top:'#0b1140',mid:'#2b3a8c',bot:'#4a3fae',sun:'#9db8ff',si:1.5,sd:[3.6,7,2.6],hs:'#6f86e0',hg:'#26365e',hi:.85,env:.28,fog:'#39479a',night:1,exp:1.12}];
export function svet(scene){
 const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-6.5,right:6.5,top:6.5,bottom:-6.5,near:1,far:26});sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;sun.shadow.radius=5;scene.add(sun,sun.target);
 const hemi=new T.HemisphereLight(0xffffff,0x88aa66,1);scene.add(hemi);scene.fog=new T.Fog(0xffffff,26,75);
 const U={a:{value:C('#fff')},b:{value:C('#fff')},c:{value:C('#fff')},n:{value:0},t:{value:0},s:{value:new T.Vector3(0,1,0)},sc:{value:C('#fff')}};
 const sky=new T.Mesh(new T.SphereGeometry(60,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:U,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 a,b,c,s,sc;uniform float n,t;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  void main(){vec3 v=normalize(d);float y=v.y;vec3 q=mix(b,a,smoothstep(-.35,.45,y));q=mix(c,q,smoothstep(-1.,-.3,y));
  if(n>.05){vec2 g=vec2(atan(v.x,v.z)*26.,y*34.);vec2 k=floor(g);float r=h(k);float m=length(fract(g)-.5-.3*vec2(h(k+3.)-.5,h(k+7.)-.5));q+=n*smoothstep(-.3,-.05,y)*step(.72,r)*smoothstep(.13,.0,m)*(.55+.45*sin(t*2.+r*50.))*vec3(1.,.95,.85)*1.6;q+=n*.12*vec3(.7,.5,1.)*pow(max(0.,sin(v.x*3.+y*4.+1.)),3.);}
  gl_FragColor=vec4(q,1.);}`}));sky.frustumCulled=false;scene.add(sky);
 let cur=null;const P={};
 function set(i,k=1){const a=cur??TIMES[i],b=TIMES[i];const L=(u,v)=>C(u).lerp(C(v),k),N=(u,v)=>u+(v-u)*k;const A=P.f||a;
  const r={};for(const q of['top','mid','bot','sun','hs','hg','fog'])r[q]='#'+L(A[q],b[q]).getHexString();for(const q of['si','hi','env','night','exp'])r[q]=N(A[q],b[q]);r.sd=b.sd.map((v,j)=>N(A.sd[j],v));P.now=r;
  U.a.value.set(r.top);U.b.value.set(r.mid);U.c.value.set(r.bot);U.n.value=r.night;sun.color.set(r.sun);sun.intensity=r.si;sun.position.set(...r.sd).multiplyScalar(1.7);hemi.color.set(r.hs);hemi.groundColor.set(r.hg);hemi.intensity=r.hi;scene.environmentIntensity=r.env;scene.fog.color.set(r.fog);return r;}
 return {sun,hemi,sky,U,set,start(){P.f=P.now?{...P.now}:null;},get now(){return P.now;}};
}
export function envir(ren){const s=new T.Scene;const b=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};s.background=C('#9fc4e8');b('#fff6e6',9,5,5,-5,7,5);b('#ffffff',4,3,7,7,3,3);b('#ffd9ec',2.4,8,3,0,3,-8);b('#7fa35a',.8,20,20,0,-6,0);const p=new T.PMREMGenerator(ren),t=p.fromScene(s,.03).texture;p.dispose();return t;}
export class Kino{ // цепочка: сцена → размытие → сборка
 constructor(ren){this.r=ren;this.on=true;const o={type:T.HalfFloatType,colorSpace:T.LinearSRGBColorSpace};this.a=new T.WebGLRenderTarget(4,4,{...o,samples:4});this.b=new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false});this.c=this.b.clone();this.d=this.b.clone();this.e=this.b.clone();
  this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.s=new T.Scene;this.s.add(this.q);const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  this.bl=new T.ShaderMaterial({depthTest:false,uniforms:{t:{value:null},d:{value:new T.Vector2}},vertexShader:V,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 u;void main(){vec4 c=texture2D(t,u)*.1964;c+=(texture2D(t,u+d*1.411)+texture2D(t,u-d*1.411))*.2969;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.0945;c+=(texture2D(t,u+d*5.176)+texture2D(t,u-d*5.176))*.0104;gl_FragColor=min(c,vec4(6.));}'});
  this.co=new T.ShaderMaterial({depthTest:false,uniforms:{t:{value:null},h:{value:null},g:{value:null},f:{value:.5},w:{value:.24},x:{value:1},gl:{value:.5},k:{value:1}},vertexShader:V,fragmentShader:`uniform sampler2D t,h,g;uniform float f,w,x,gl,k;varying vec2 u;
   vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(b*v,0.,1.);}
   void main(){vec3 s=texture2D(t,u).rgb;vec3 B=texture2D(g,u).rgb;if(k>.5){float d=smoothstep(w,w+.27,abs(u.y-f));s=mix(s,texture2D(h,u).rgb,clamp(d*2.,0.,1.));s=mix(s,B,clamp(d*1.6-.9,0.,.75));}
   s+=max(B-.75,0.)*gl;s*=x*1.32;s=aces(s);float l=dot(s,vec3(.3,.59,.11));s=mix(vec3(l),s,1.13);s=mix(s,s*s*(3.-2.*s),.22);vec2 v=u-.5;s*=1.-dot(v,v)*.34;gl_FragColor=vec4(mix(s*12.92,1.055*pow(max(s,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,s)),1.);}`});}
 size(w,h){this.a.setSize(w,h);const S=(t,k)=>t.setSize(Math.max(2,w/k|0),Math.max(2,h/k|0));S(this.b,2);S(this.c,2);S(this.d,6);S(this.e,6);}
 pass(m,to){this.q.material=m;this.r.setRenderTarget(to);this.r.render(this.s,this.cam);}
 blur(src,x,y,k=1){const u=this.bl.uniforms;u.t.value=src.texture;u.d.value.set(k/x.width,0);this.pass(this.bl,x);u.t.value=x.texture;u.d.value.set(0,k/x.height);this.pass(this.bl,y);}
 render(scene,cam,exp,glow,f,w){const r=this.r;r.setRenderTarget(this.a);r.clear();r.render(scene,cam);this.blur(this.a,this.b,this.c,1.15);this.blur(this.c,this.d,this.e,1.1);this.blur(this.e,this.d,this.e,1.5);const u=this.co.uniforms;u.t.value=this.a.texture;u.h.value=this.c.texture;u.g.value=this.e.texture;u.x.value=exp;u.gl.value=glow;u.f.value=f;u.w.value=w;u.k.value=this.on?1:0;this.pass(this.co,null);}
}
