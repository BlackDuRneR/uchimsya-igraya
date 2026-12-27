// Общий танец в конце игры
import {now,styles} from './dvig.js';
export function tanec(A,T0=now()){A.forEach((a,i)=>{a.look=null;a.wag=.45;a.set({mouth:.8,brow:.5});a.dl=-1;a.dance=(t,x)=>{const u=t-T0,s=((u/3|0)+i)%3;if(x.dl!==s){x.dl=s;x.set({aL:.25,aR:.25,fL:0,fR:0,sq:1,hx:0,hy:0,hz:0,lean:0,yaw:0});}styles[s](u,x,126);x.joy=((u+i*1.7)%6.2)<1.6?1:0;};});}
export function stop(A,cam,yaw=()=>0){A.forEach((a,i)=>{a.rest();a.s.jump=0;a.s.yaw%=Math.PI*2;a.turn(yaw(a,i));a.look=()=>cam.position;a.wave(2.6);});}
export function svoi(a){a.dance=null;a.rest();a.joy=0;a.s.jump=0;a.s.yaw%=Math.PI*2;a.wag=.25;}
