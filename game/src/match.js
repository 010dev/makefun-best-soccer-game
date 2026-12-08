import {C,distance} from './config.js';
import {createPlayers,movePlayer} from './players.js';
import {createBall,kickBall,updateBall} from './ball.js';
import {kickoffSpot,boundaryRestart} from './pitch.js';
import {updateAI} from './ai.js';
export class Match{
 constructor(rng,audio,crowd){Object.assign(this,{rng,audio,crowd,players:createPlayers(),ball:createBall(),state:'title',score:[0,0],time:C.matchLength,controlled:4,timer:0,banner:'',lastCarrier:null,stats:{shots:0,passes:0},frozen:false});}
 kickoff(team=0){this.players.forEach(p=>{Object.assign(p,kickoffSpot(p.team,p.index));p.hasBall=false;p.cooldown=.5;});this.ball=createBall();const p=this.players[team*5+4];p.x=640;p.y=390;this.ball.carrier=p.id;p.hasBall=true;this.ball.lastTeam=team;this.controlled=4;this.state='kickoff';this.timer=1.4;this.banner=C.teams[team].name.toUpperCase()+' KICK OFF';}
 start(){this.score=[0,0];this.time=C.matchLength;this.stats={shots:0,passes:0};this.kickoff();this.audio.play('whistle');}
 goal(team){this.score[team]++;this.state='goal';this.timer=3.5;this.scorer=team;this.crowd.celebrate();this.audio.play('goal');}
 celebrationStep(dt){for(const p of this.players)movePlayer(p,p.vx/155,p.vy/155,false,dt*.12);this.ball.x+=this.ball.vx*dt*.04;this.ball.y+=this.ball.vy*dt*.04;this.ball.vx*=Math.exp(-3*dt);this.ball.vy*=Math.exp(-3*dt);}
 switchPlayer(){const choices=this.players.filter(p=>p.team===0&&p.index>0&&p.id!==this.controlled).sort((a,b)=>distance(a,this.ball)-distance(b,this.ball));this.controlled=choices[0].id;}
 update(dt,input){if(input.hit('m'))this.audio.muted=!this.audio.muted;if((this.state==='title'||this.state==='end')&&(input.hit('enter')||input.click)){this.frozen=false;this.start();}if(this.frozen)return;this.crowd.update(dt);if(this.state==='title'||this.state==='end')return;if(this.state==='goal'){this.timer-=dt;if(this.timer<=0)this.kickoff(1-this.scorer);return;}if(this.state==='kickoff'){this.timer-=dt;if(this.timer<=0)this.state='playing';return;}
 this.time=Math.max(0,this.time-dt);if(this.time===0){this.state='end';this.audio.play('whistle');return;}this.timer=Math.max(0,this.timer-dt);
 if(this.ball.carrier!==this.lastCarrier){if(this.ball.carrier!==null&&this.players[this.ball.carrier].team===0)this.controlled=this.ball.carrier;else{const nearest=this.players.filter(p=>p.team===0&&p.index>0).sort((a,b)=>distance(a,this.ball)-distance(b,this.ball))[0];this.controlled=nearest.id;}this.lastCarrier=this.ball.carrier;}
 if(input.hit('tab','q'))this.switchPlayer();const p=this.players[this.controlled],axis=input.axis();movePlayer(p,axis.x,axis.y,input.down('l'),dt);
 if(this.ball.carrier===p.id){if(input.hit('k','shift')){kickBall(this.ball,p,{x:1198,y:390+axis.y*48},true,this.audio);this.stats.shots++;}else if(input.hit(' ','j')||input.click){const aim=input.click?{x:input.pointer.x-p.x,y:input.pointer.y-p.y}:p.aim;const n=Math.hypot(aim.x,aim.y)||1;const mates=this.players.filter(q=>q.team===0&&q.id!==p.id);mates.sort((a,b)=>{const rank=q=>((q.x-p.x)*aim.x+(q.y-p.y)*aim.y)/(distance(p,q)*n)-distance(p,q)/1500;return rank(b)-rank(a);});kickBall(this.ball,p,input.click?input.pointer:mates[0],false,this.audio);this.stats.passes++;}}
 updateAI(this,dt);const goal=updateBall(this.ball,this.players,dt);if(goal!==null){this.goal(goal);return;}const restart=boundaryRestart(this.ball);if(restart){this.players.forEach(q=>q.hasBall=false);const taker=this.players.filter(q=>q.team===restart.team&&(restart.type==='GOAL KICK'?q.index===0:q.index>0)).sort((a,b)=>distance(a,restart)-distance(b,restart))[0];taker.x=restart.x;taker.y=restart.y;this.ball=createBall();this.ball.carrier=taker.id;this.ball.x=taker.x;this.ball.y=taker.y;this.ball.lastTeam=taker.team;taker.hasBall=true;taker.cooldown=.5;this.banner=restart.type;this.timer=1.5;this.audio.play('whistle');}
 }
}
