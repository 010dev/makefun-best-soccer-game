import {C,distance} from './config.js';
import {P} from './pitch.js';
export function createBall(){return{x:640,y:390,z:0,vx:0,vy:0,vz:0,carrier:null,lastTeam:0,lock:0,phase:0,trail:[]};}
export function kickBall(ball,p,target,shot,audio){const dx=target.x-p.x,dy=target.y-p.y,n=Math.hypot(dx,dy)||1;ball.carrier=null;p.hasBall=false;p.cooldown=.45;ball.x=p.x+dx/n*22;ball.y=p.y+dy/n*22;ball.vx=dx/n*(shot?C.shotPower:C.passPower);ball.vy=dy/n*(shot?C.shotPower:C.passPower);ball.vz=shot?130:22;ball.z=3;ball.lock=.16;ball.lastTeam=p.team;audio.play(shot?'kick':'pass');}
export function updateBall(b,players,dt){b.phase+=dt;b.lock=Math.max(0,b.lock-dt);b.trail.unshift({x:b.x,y:b.y,z:b.z});if(b.trail.length>12)b.trail.pop();if(b.carrier!==null){const p=players[b.carrier];b.x=p.x+p.aim.x*19;b.y=p.y+p.aim.y*19;b.z=2+Math.sin(b.phase*13)*1.2;b.vx=p.vx;b.vy=p.vy;return null;}b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=C.gravity*dt;if(b.z<0){b.z=0;b.vz=Math.abs(b.vz)*.28;}const drag=Math.exp(-C.friction*dt);b.vx*=drag;b.vy*=drag;
 for(const x of [P.left,P.right])for(const y of [P.goalTop,P.goalBottom])if(Math.hypot(b.x-x,b.y-y)<12){b.vx*=-.85;b.x+=Math.sign(b.vx)*12;}
 if((b.x<P.left-3||b.x>P.right+3)&&b.y>P.goalTop+5&&b.y<P.goalBottom-5&&b.z<66)return b.x>P.right?0:1;
 for(const p of players){const keeper=p.index===0;const reach=keeper?31:20;if(b.lock===0&&p.cooldown===0&&b.z<(keeper?65:19)&&distance(b,p)<reach){if(keeper&&Math.hypot(b.vx,b.vy)>200){p.dive=.5;}b.carrier=p.id;b.lastTeam=p.team;p.hasBall=true;b.vz=0;break;}}return null;}
