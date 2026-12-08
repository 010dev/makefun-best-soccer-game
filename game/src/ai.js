import {C,clamp,distance} from './config.js';
import {movePlayer} from './players.js';
import {kickBall} from './ball.js';
export function updateAI(m,dt){const b=m.ball,carrier=b.carrier===null?null:m.players[b.carrier];for(const p of m.players){if(p.id===m.controlled)continue;const dir=p.team?-1:1;const own=m.players.filter(q=>q.team===p.team&&q.index>0);const press=own.reduce((a,q)=>distance(q,b)<distance(a,b)?q:a);let tx=p.x,ty=p.y;p.call=false;
 if(p.index===0){tx=p.team?1146:134;ty=clamp(390+(b.y-390)*.46,330,450);if(carrier?.id===p.id&&p.cooldown===0){const receiver=own.reduce((a,q)=>distance(q,p)<distance(a,p)?q:a);kickBall(b,p,receiver,false,m.audio);}else if(distance(p,b)<115&&!carrier){tx=b.x;ty=b.y;}}
 else if(carrier?.id===p.id){tx=p.x+dir*150;ty=390+(p.y-390)*.6;const goal={x:p.team?85:1195,y:390+(m.rng()-.5)*80};if(Math.abs(goal.x-p.x)<340&&p.cooldown===0)kickBall(b,p,goal,true,m.audio);else if(m.players.some(q=>q.team!==p.team&&distance(q,p)<65)&&p.cooldown===0){const mates=own.filter(q=>q.id!==p.id);const target=mates.sort((a,c)=>(c.x-p.x)*dir-(a.x-p.x)*dir)[0];kickBall(b,p,target,false,m.audio);}}
 else if(carrier?.team===p.team){tx=clamp(carrier.x+dir*(p.index===4?180:-100),190,1090);ty=[390,245,525,260,470][p.index];p.call=distance(p,carrier)>100;}
 else if(p===press){tx=b.x+b.vx*.12;ty=b.y+b.vy*.12;}
 else{const rival=m.players.filter(q=>q.team!==p.team&&q.index>0)[(p.index+1)%4];tx=rival.x-dir*65;ty=rival.y;tx=clamp(tx,p.team?660:180,p.team?1100:620);}
 const dx=tx-p.x,dy=ty-p.y,n=Math.hypot(dx,dy);movePlayer(p,n>8?dx/n:0,n>8?dy/n:0,p===press&&distance(p,b)>80,dt);
 }if(carrier&&carrier.cooldown===0){for(const p of m.players)if(p.team!==carrier.team&&distance(p,carrier)<24&&p.cooldown===0){carrier.hasBall=false;carrier.cooldown=.8;b.carrier=p.id;b.lastTeam=p.team;p.hasBall=true;p.cooldown=.35;m.audio.play('pass');break;}}
}
