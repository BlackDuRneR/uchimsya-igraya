// Шлем космонавта для зверят
import {T} from './dvig.js';import {C,ph,me,sph} from './fx.js';
/* шлем космонавта поверх зверёнка: добавляется в модель zver */
export function shlemK(o){if(o.sk)return o;const h=new T.Mesh(sph(.41,40),new T.MeshPhysicalMaterial({color:C('#d8f0ff'),transparent:true,opacity:.2,roughness:.02,clearcoat:1,envMapIntensity:2.2,depthWrite:false}));h.position.set(0,.75,.03);h.renderOrder=5;const g=new T.Group;g.add(h);const r=me(new T.TorusGeometry(.24,.045,12,40),ph('#fff4e6'),0,.45,.02,g);r.rotation.x=Math.PI/2;o.add(g);o.sk=g;return o;}
