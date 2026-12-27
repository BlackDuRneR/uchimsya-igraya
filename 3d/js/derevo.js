// Крона из шаров с живыми листьями и ствол
import {T} from './dvig.js';import {leaves} from './ostrov.js';import {me,std} from './fx.js';
const ig=(r,d=4)=>{const s=new T.IcosahedronGeometry(r,d),g=new T.BufferGeometry;g.setAttribute('position',s.attributes.position);g.setAttribute('normal',s.attributes.normal);g.setIndex([...Array(s.attributes.position.count).keys()]);return [s,g];};
/* L — шары [x,y,z,r]; dens — листьев на r²; sz — размер листа */
export const crown=(p,L,dens,sz,cols,base,R)=>{for(const [x,y,z,r] of L){const [s,g]=ig(r),o=new T.Group;o.position.set(x,y,z);o.add(me(s,std(base)),leaves(g,Math.round(dens*r*r),sz,cols,R));p.add(o);}};
