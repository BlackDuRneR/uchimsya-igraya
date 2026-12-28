// Вещь в натуральном виде: по центру, на полу, самый большой размер — .92
import {T,V} from './dvig.js';import {thing} from './veschi.js';import {eda2} from './eda2.js';import {tehnika} from './tehnika.js';
const EDA=['arb','klub','pech','banan','ogur'],TEH=['bus','plane','ship','train','fire','amb','police','heli','tractor','bike'];
export function vesch2(n,S=.92){let o,q=null;if(EDA.includes(n))o=eda2(n);else if(TEH.includes(n)){q=tehnika(n);o=q.g;o.position.set(0,0,0);o.rotation.set(0,0,0);}else{o=thing(n);o.scale.setScalar(1);}
 const g=new T.Group;g.add(o);if(n==='banan')o.rotation.z=.25;g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g),s=b.getSize(V(0,0,0)),c=b.getCenter(V(0,0,0)),k=S/Math.max(s.x,s.y),w=new T.Group;g.position.set(-c.x*k,-b.min.y*k,-c.z*k);g.scale.setScalar(k);w.add(g);w.H=s.y*k;w.W=s.x*k;w.n=n;return w;}
