import assert from 'node:assert/strict';
import {Match} from './game/src/match.js';
import {Crowd} from './game/src/crowd.js';
import {mulberry32} from './game/src/random.js';
import {movePlayer} from './game/src/players.js';
import {createBall,updateBall,kickBall} from './game/src/ball.js';
import {boundaryRestart} from './game/src/pitch.js';
import {applyScenario} from './game/src/shots.js';
const audio={play(){},muted:false};
const input={hit:()=>false,down:()=>false,axis:()=>({x:0,y:0}),click:false};
function make(){const rng=mulberry32(1);return new Match(rng,audio,new Crowd(rng));}
const m=make();m.start();for(let i=0;i<90;i++)m.update(1/60,input);assert.equal(m.state,'playing');assert.equal(m.players.length,10);
const p=m.players[4];const stamina=p.stamina;movePlayer(p,1,0,true,1);assert(p.stamina<stamina);movePlayer(p,0,0,false,1);assert(p.stamina>75);
kickBall(m.ball,p,{x:1184,y:390},true,audio);assert(m.ball.vx>0&&m.ball.vz>0&&m.ball.carrier===null);
const b=createBall();Object.assign(b,{x:1182,y:390,vx:690});assert.equal(updateBall(b,[],1/60),0);
m.goal(0);assert.deepEqual(m.score,[1,0]);assert.equal(m.state,'goal');for(let i=0;i<220;i++)m.update(1/60,input);assert.equal(m.ball.carrier,9);
assert.equal(boundaryRestart({x:500,y:150,lastTeam:0}).type,'THROW-IN');assert.equal(boundaryRestart({x:1190,y:250,lastTeam:1}).type,'CORNER');assert.equal(boundaryRestart({x:1190,y:250,lastTeam:0}).type,'GOAL KICK');
m.state='playing';m.time=.01;m.update(1/60,input);assert.equal(m.state,'end');m.update(1/60,{...input,hit:k=>k==='enter'});assert.equal(m.state,'kickoff');assert.deepEqual(m.score,[0,0]);
const a=make(),c=make();a.start();c.start();for(let i=0;i<12000;i++){a.update(1/60,input);c.update(1/60,input);for(const q of a.players)assert(Number.isFinite(q.x)&&Number.isFinite(q.y));}assert.deepEqual(a.score,c.score);assert.equal(a.state,c.state);assert.deepEqual(a.ball,c.ball);
for(const shot of ['start','play','goal','end']){const scenario=make();applyScenario(scenario,new URLSearchParams({shot}));assert(scenario.frozen);}
console.log('PASS: kickoff, ten players, stamina, shooting, goal detection, conceding kickoff, all restarts, full time/restart, four scenarios, deterministic 200-second simulation.');
