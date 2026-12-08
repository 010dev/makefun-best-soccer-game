import {C,clamp} from './config.js';
export const P=C.pitch;
export function kickoffSpot(team,index){const spots=[[135,390],[350,300],[350,495],[560,260],[610,395]];const [x,y]=spots[index];return{x:team?1280-x:x,y};}
export function boundaryRestart(ball){if(ball.y<P.top||ball.y>P.bottom)return{type:'THROW-IN',team:1-ball.lastTeam,x:clamp(ball.x,120,1160),y:ball.y<P.top?165:615};if(ball.x<P.left||ball.x>P.right){const defending=ball.x<P.left?0:1;const corner=ball.lastTeam===defending;return{type:corner?'CORNER':'GOAL KICK',team:corner?1-defending:defending,x:corner?(defending?1180:100):(defending?1120:160),y:corner?(ball.y<390?165:615):390};}return null;}
