export class Input {
 keys=new Set<string>(); x=0; z=0; yaw=0; pitch=.08; enabled=false
 quickTap=false; manualLook=false; strafingRight=false; forward=false; strafeLeft=false; tapped=false; leftPressed=false
 private unsampled=new Set<string>()
 private taps:string[]=[]
 readonly reset:()=>void
 constructor(canvas:HTMLElement,stick:HTMLElement,action:(key:string)=>void){
  window.addEventListener('keydown',e=>{
   if(!this.enabled)return
   if(e.key.startsWith('Arrow'))e.preventDefault()
   if(!this.keys.has(e.code) && /^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code))this.unsampled.add(e.code)
   this.keys.add(e.code)
   if(!e.repeat)action(e.code)
  })
  window.addEventListener('keyup',e=>{if(this.unsampled.delete(e.code))this.taps.push(e.code);this.keys.delete(e.code)})
  let look:number|null=null,thumb:number|null=null,prevX=0,prevY=0
  const knob=stick.querySelector('i')!
  const reset=this.reset=()=>{this.keys.clear();this.unsampled.clear();this.taps=[];this.x=this.z=0;look=thumb=null;knob.style.transform=''}
  window.addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);window.addEventListener('resize',reset)
  canvas.onpointerdown=e=>{if(!this.enabled||look!==null)return;look=e.pointerId;prevX=e.clientX;prevY=e.clientY;canvas.setPointerCapture(look)}
  canvas.onpointermove=e=>{if(e.pointerId!==look)return;this.manualLook=true;this.yaw-=(e.clientX-prevX)*.006;this.pitch=Math.max(-.35,Math.min(.65,this.pitch+(e.clientY-prevY)*.003));prevX=e.clientX;prevY=e.clientY}
  canvas.onlostpointercapture=()=>{look=null}
  const drag=(e:PointerEvent)=>{if(thumb!==e.pointerId)return;const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,d=Math.max(30,Math.hypot(x,z));this.x=x/d;this.z=z/d;knob.style.transform='translate('+this.x*25+'px,'+this.z*25+'px)'}
  stick.onpointerdown=e=>{if(thumb!==null)return;thumb=e.pointerId;stick.setPointerCapture(thumb);drag(e)}
  stick.onpointermove=drag;stick.onlostpointercapture=()=>{thumb=null;this.x=this.z=0;knob.style.transform=''}
 }
 movement(){
  const tap=this.taps.shift()
  this.quickTap=tap!==undefined
  this.leftPressed=this.unsampled.has('KeyA')||this.unsampled.has('ArrowLeft')
  this.tapped=tap!==undefined || this.unsampled.size>0
  this.unsampled.clear()
  const axis=(a:string,b:string)=>Number(tap===a||tap===b||this.keys.has(a)||this.keys.has(b))
  const x=this.x+axis('ArrowRight','KeyD')-axis('ArrowLeft','KeyA'),z=this.z+axis('ArrowDown','KeyS')-axis('ArrowUp','KeyW')
  this.strafingRight=x>.5;this.forward=z<-.5;this.strafeLeft=x<-.5
  const len=Math.max(1,Math.hypot(x,z)),c=Math.cos(this.yaw),s=Math.sin(this.yaw)
  return {x:(x*c+z*s)/len,z:(-x*s+z*c)/len}
 }
}
