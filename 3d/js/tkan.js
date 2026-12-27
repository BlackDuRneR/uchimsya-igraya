// Мягкое одеяло: частицы и пружинки, ложится на кровать и на зверя, стёганый объём
import {T,V,cl} from './dvig.js';
export function odeyalo({w=1.62,l=1.5,nx=20,ny=18,map,back='#fff4e6',box,z0=.55}){
 const n=(nx+1)*(ny+1),P=new Float32Array(n*3),Q=new Float32Array(n*3),id=(i,j)=>j*(nx+1)+i,K=[];const dx=w/nx,dz=l/ny;
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=id(i,j)*3;P[a]=(i/nx-.5)*w;P[a+1]=box.y+.12;P[a+2]=z0+j*dz;if(i<nx)K.push(id(i,j),id(i+1,j),dx,1);if(j<ny)K.push(id(i,j),id(i,j+1),dz,1);if(i<nx&&j<ny){const d=Math.hypot(dx,dz);K.push(id(i,j),id(i+1,j+1),d,.55,id(i+1,j),id(i,j+1),d,.55);}if(i<nx-1)K.push(id(i,j),id(i+2,j),dx*2,.16);if(j<ny-1)K.push(id(i,j),id(i,j+2),dz*2,.16);}Q.set(P);
 const o={P,nx,ny,balls:[],pull:null,hold:0,H:new Float32Array((nx+1)*3),wind:0,acc:0};
 const G=new T.BufferGeometry,N2=n*2,pos=new Float32Array(N2*3),uv=new Float32Array(N2*2),ix=[];for(let s=0;s<2;s++)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=s*n+id(i,j);uv[a*2]=i/nx;uv[a*2+1]=1-j/ny;}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);ix.push(a,c,b,b,c,d,a+n,b+n,c+n,b+n,d+n,c+n);}
 const rim=(a,b)=>ix.push(a,b,a+n,b,b+n,a+n);for(let i=0;i<nx;i++){rim(id(i,0),id(i+1,0));rim(id(i+1,ny),id(i,ny));}for(let j=0;j<ny;j++){rim(id(0,j+1),id(0,j));rim(id(nx,j),id(nx,j+1));}
 const F=ix.length,half=nx*ny*12;G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('uv',new T.BufferAttribute(uv,2));G.setIndex(ix);G.clearGroups();const m1=new T.MeshPhysicalMaterial({map,roughness:.85,sheen:.6,sheenRoughness:.5,sheenColor:new T.Color('#ffffff'),side:T.DoubleSide});const mesh=new T.Mesh(G,m1);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;o.mesh=mesh;
 const PF=new Float32Array(n);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx*5,v=j/ny*5,e=Math.min(1,Math.min(i,nx-i,j,ny-j)/1.2);PF[id(i,j)]=.012+.05*Math.pow(Math.abs(Math.sin(u*Math.PI)*Math.sin(v*Math.PI)),.45)*(.3+.7*e);}
 const nr=new Float32Array(n*3);
 function step(h){const g=-7.5*h*h;for(let i=0;i<n;i++){const a=i*3;for(let k=0;k<3;k++){let v=(P[a+k]-Q[a+k])*.972;v=v>.055?.055:v<-.055?-.055:v;Q[a+k]=P[a+k];P[a+k]+=v;}P[a+1]+=g;}
  if(o.pull)for(let i=0;i<=nx;i++){const t=o.pull(i/nx),a=i*3,x=t.x-o.H[a],y=t.y-o.H[a+1],z=t.z-o.H[a+2],d=Math.hypot(x,y,z),f=d>.075?.075/d:1;o.H[a]+=x*f;o.H[a+1]+=y*f;o.H[a+2]+=z*f;}
  for(let it=0;it<7;it++){for(let c=0;c<K.length;c+=4){const a=K[c]*3,b=K[c+1]*3,x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],d=Math.sqrt(x*x+y*y+z*z)+1e-6,f=(d-K[c+2])/d*.5*K[c+3];P[a]+=x*f;P[a+1]+=y*f;P[a+2]+=z*f;P[b]-=x*f;P[b+1]-=y*f;P[b+2]-=z*f;}
   if(o.pull)for(let i=0;i<=nx;i++){const a=i*3;P[a]=o.H[a];P[a+1]=o.H[a+1];P[a+2]=o.H[a+2];}else if(o.hold)for(let i=0;i<=nx;i++){const a=i*3;for(let k=0;k<3;k++)P[a+k]+=(o.H[a+k]-P[a+k])*.16;}
   if(it%2===0||it===6)for(let i=0;i<n;i++){const a=i*3;let x=P[a],y=P[a+1],z=P[a+2],c=0;
    /* верхняя половина шара толкает по радиусу, нижняя — в стороны: под тело ткань не попадёт */for(const s of o.balls){const X=x-s.x,Y0=y-s.y,Y=Y0>0?Y0:0,Z=z-s.z,R=s.r+.026,d=X*X+Y*Y+Z*Z;if(d<R*R&&Y0>-R){const l=Math.sqrt(d)+1e-6;if(l<R*.45){y=o.top(x,z)+.026;}else{const f=R/l;x=s.x+X*f;if(Y0>0)y=s.y+Y*f;z=s.z+Z*f;}c=1;}}if(z<o.zmin&&y>box.y-.05){z=o.zmin;c=1;}
    const r=.09,ex=box.w/2-r+.03,ez=box.l/2-r+.03,cx=cl(x,-ex,ex),cz=cl(z,-ez,ez),cy=Math.min(y,box.y-r+.02),X=x-cx,Y=y-cy,Z=z-cz,d=Math.sqrt(X*X+Y*Y+Z*Z);if(d<1e-5){y=box.y+.02;c=1;}else if(d<r){const f=r/d;x=cx+X*f;y=cy+Y*f;z=cz+Z*f;c=1;}
    if(y<.03){y=.03;c=1;}P[a]=x;P[a+1]=y;P[a+2]=z;if(c){const f=.32;Q[a]+=(x-Q[a])*f;Q[a+1]+=(y-Q[a+1])*f;Q[a+2]+=(z-Q[a+2])*f;}}}}
 o.H.set(P.subarray(0,(nx+1)*3));o.late=()=>{if(!o.pull)return 0;const t=o.pull(.5),a=(nx>>1)*3;return Math.hypot(t.x-o.H[a],t.y-o.H[a+1],t.z-o.H[a+2]);};o.keep=()=>{o.H.set(P.subarray(0,(nx+1)*3));o.hold=1;};
 o.zmin=-9;o.top=(x,z)=>{let h=box.y;for(const s of o.balls){const X=x-s.x,Z=z-s.z,d=s.r*s.r-X*X-Z*Z;if(d>0)h=Math.max(h,s.y+Math.sqrt(d));}return h;};
 /* проверка: на сколько тело выше ткани */o.dive=()=>{let m=0;for(let i=0;i<n;i++){const a=i*3;for(const s of o.balls){const X=P[a]-s.x,Y=P[a+1]-s.y,Z=P[a+2]-s.z,d=Math.sqrt(X*X+Y*Y+Z*Z);if(d<s.r)m=Math.max(m,s.r-d);}}return m;};
 o.pt=(i,j)=>{const a=id(i,j)*3;return V(P[a],P[a+1],P[a+2]);};
 o.upd=dt=>{o.acc=Math.min(.1,o.acc+dt);while(o.acc>1/70){step(1/70);o.acc-=1/70;}
  nr.fill(0);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=id(Math.min(nx,i+1),j)*3,b=id(Math.max(0,i-1),j)*3,c=id(i,Math.min(ny,j+1))*3,d=id(i,Math.max(0,j-1))*3,ux=P[a]-P[b],uy=P[a+1]-P[b+1],uz=P[a+2]-P[b+2],vx=P[c]-P[d],vy=P[c+1]-P[d+1],vz=P[c+2]-P[d+2];let x=vy*uz-vz*uy,y=vz*ux-vx*uz,z=vx*uy-vy*ux;const l=Math.hypot(x,y,z)+1e-9,e=id(i,j),q=e*3,h=PF[e];x/=l;y/=l;z/=l;pos[q]=P[q]+x*h;pos[q+1]=P[q+1]+y*h;pos[q+2]=P[q+2]+z*h;const r=(e+n)*3;pos[r]=P[q]-x*.012;pos[r+1]=P[q+1]-y*.012;pos[r+2]=P[q+2]-z*.012;}
  G.attributes.position.needsUpdate=true;G.computeVertexNormals();};
 return o;}
export function loskut(tex,pal){return tex(512,512,(x,w)=>{const s=w/5;for(let j=0;j<5;j++)for(let i=0;i<5;i++){const c=pal[(i*2+j*3)%pal.length];x.fillStyle=c;x.fillRect(i*s,j*s,s+1,s+1);x.fillStyle='rgba(255,255,255,.75)';const X=(i+.5)*s,Y=(j+.5)*s,k=(i+j*2)%4;x.beginPath();if(k===0)for(let a=0;a<10;a++){const r=a%2?10:23,q=a*Math.PI/5-Math.PI/2;x.lineTo(X+Math.cos(q)*r,Y+Math.sin(q)*r);}else if(k===1)for(const [a,b] of[[-22,-22],[22,-22],[0,0],[-22,22],[22,22]]){x.moveTo(X+a+6,Y+b);x.arc(X+a,Y+b,6,0,7);}else if(k===2){x.arc(X,Y,22,0,7);x.arc(X+9,Y-6,17,0,7,true);}x.fill('evenodd');x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;x.setLineDash([9,7]);x.strokeRect(i*s+7,j*s+7,s-14,s-14);}});}
