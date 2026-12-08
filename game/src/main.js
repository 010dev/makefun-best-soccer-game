import {mulberry32} from './random.js';
import {Input} from './input.js';
import {Audio} from './audio.js';
import {Crowd} from './crowd.js';
import {Match} from './match.js';
import {applyScenario} from './shots.js';
import {render} from './render.js';
const canvas=document.getElementById('game'),context=canvas.getContext('2d');
const query=new URLSearchParams(location.search),rng=mulberry32(Number(query.get('seed')||1));
const audio=new Audio(),crowd=new Crowd(rng),input=new Input(canvas,()=>audio.start()),match=new Match(rng,audio,crowd);
applyScenario(match,query);
let last=0,accumulator=0,elapsed=0;
function frame(now){accumulator+=Math.min((now-last)/1000,.1);last=now;while(accumulator>=1/60){match.update(1/60,input);if(match.state==='goal'&&!match.frozen)match.celebrationStep(1/60);input.clear();accumulator-=1/60;elapsed+=1/60;}render(context,match,match.frozen?1.3:elapsed);if(crowd.flash>0&&!match.frozen){context.fillStyle=`rgba(255,235,187,${crowd.flash*.16})`;context.fillRect(0,0,1280,720);}requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.pocketPitch={match,input};
