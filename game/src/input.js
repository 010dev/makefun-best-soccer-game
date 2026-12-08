export class Input{
 constructor(canvas,onGesture){this.keys=new Set();this.pressed=new Set();this.pointer=null;this.click=false;window.addEventListener('keydown',e=>{if(['Tab',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();const k=e.key.toLowerCase();if(!this.keys.has(k))this.pressed.add(k);this.keys.add(k);onGesture();});window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>this.keys.clear());canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*720/r.height};this.click=true;onGesture();});}
 down(...keys){return keys.some(k=>this.keys.has(k));} hit(...keys){return keys.some(k=>this.pressed.has(k));}
 axis(){let x=Number(this.down('d','arrowright'))-Number(this.down('a','arrowleft')),y=Number(this.down('s','arrowdown'))-Number(this.down('w','arrowup'));let n=Math.hypot(x,y)||1;return{x:x/n,y:y/n};}
 clear(){this.pressed.clear();this.click=false;}
}
