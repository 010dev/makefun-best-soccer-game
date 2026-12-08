export const C={width:1280,height:720,pitch:{left:96,right:1184,top:160,bottom:620,goalTop:326,goalBottom:454},teams:[{name:'Ember Foxes',color:'#ff794b',dark:'#a73331'},{name:'Azure Herons',color:'#4bc2fa',dark:'#225ba6'}],matchLength:180,speed:155,sprintSpeed:230,staminaDrain:25,staminaRecovery:16,friction:0.72,passPower:420,shotPower:690,gravity:330};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
