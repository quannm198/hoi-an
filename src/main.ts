import {navigatorFor,screenPrompt} from './world/navigation'
import {makeCompass} from './player/compass'
import {districtName,neighbours,streets} from './world/district'
import {Neighbours} from './story/neighbours'
import * as T from 'three'
import './style.css'
import {buildWorld,person} from './world/scene'
import {dressRiver} from './world/river'
import {bridgeView,route,deckEdges,onBridgeDeck,floorHeight,streetStep,enterLanding,nearEastShrine,landingStart} from './world/route'
import {Input} from './player/input'
import {closeFov,follow,frameNeighbour,streetLens,westQuayView} from './player/camera'
import {Journey} from './story/journey'
import lines from './story/ferryman.vi.json'
import {offline} from './offline/register'

const el=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E
const cover=el('cover'),hud=el('hud'),card=el('card'),tip=el('hint'),talk=el<HTMLButtonElement>('talk'),next=el<HTMLButtonElement>('next')
const other=el<HTMLButtonElement>('other'),guide=el<HTMLButtonElement>('guide')
// Keep short taps responsive after joystick drags on touch browsers.
for(const button of document.querySelectorAll('button')){
 let start:Touch|undefined
 button.addEventListener('touchstart',e=>{start=e.changedTouches[0]},{passive:true})
 button.addEventListener('touchcancel',()=>{start=undefined})
 button.addEventListener('touchend',e=>{
  const end=e.changedTouches[0]
  if(start && end.identifier===start.identifier && Math.hypot(end.clientX-start.clientX,end.clientY-start.clientY)<12){
   e.preventDefault();button.click()
  }
  start=undefined
 },{passive:false})
}
offline(el('cache'))
function begin(){
 let renderer:T.WebGLRenderer
 try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}
 catch{el('start').textContent='Cần bật WebGL 2 để mở game';return}
 el<HTMLButtonElement>('start').disabled=true
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.045,160)
 scene.background=new T.Color(0xc4d8e2);scene.fog=new T.FogExp2(0xd9dfd6,.008)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));el('stage').append(renderer.domElement)
 const sky=new T.HemisphereLight(0xfff5e1,0xa49d82,1.64),sun=new T.DirectionalLight(0xffe9cd,1.85)
 sun.position.set(-18,30,15);scene.add(sky,sun)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 sun.castShadow=true;sun.target.position.set(17,0,4);scene.add(sun.target)
 Object.assign(sun.shadow.camera,{left:-48,right:48,top:39,bottom:-39,far:120})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006
 const world=buildWorld(scene),player=person(),npc=person(true)
 player.group.position.set(...[route.spawn[0],0,route.spawn[1]] as const);scene.add(player.group,npc.group)
 npc.group.position.set(1.65,-.77,-5.1);npc.group.rotation.y=Math.PI
 const shadow=new T.Mesh(new T.CircleGeometry(.47,20),new T.MeshBasicMaterial({color:0x715b46,transparent:true,opacity:.3,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow)
 const cameraMarker=el('cam-marker')
 const animateRiver=dressRiver(scene)
 let journey=new Journey(),visits=new Neighbours()
 const arrow=el('wayfinder'),tipBox=el('tip'),compass=makeCompass(world.plaques,talk)
 scene.add(compass.group)
 let offered=false,turnedBack=false,backAtDock=false
 let nearby:'boat'|keyof typeof neighbours|undefined
 let mainGuide=false,slide=0
 guide.onclick=()=>{mainGuide=!mainGuide}
 const qa=new URLSearchParams(location.search).has('qa') ? document.createElement('output') : null
 let measuring=false,junction=-1
 if(qa){
  qa.id='qa-position'
  qa.style.cssText='position:fixed;bottom:4rem;left:1rem;background:#172722;color:white;padding:.5rem;white-space:pre-line;font:14px monospace;pointer-events:none'
  hud.append(qa)
 }

 let first=false,modal='',page=0,time=0,activeSound=false,ctx:AudioContext|undefined,gain:GainNode|undefined
 function ambient(){
  if(!ctx){ctx=new AudioContext();const b=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=b.getChannelData(0)
   let last=0;for(let i=0;i<data.length;i++){last=(last+.11*(Math.random()*2-1))/1.12;data[i]=last}
   const source=ctx.createBufferSource();source.buffer=b;source.loop=true
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=620
   gain=ctx.createGain();gain.gain.value=0;source.connect(filter).connect(gain).connect(ctx.destination);source.start()
  }
  activeSound=!activeSound;void ctx.resume();gain!.gain.setTargetAtTime(activeSound?.45:0,ctx.currentTime,.3);el('sound').textContent=activeSound?'Tắt âm':'Bật âm'
 }
 el('sound').onclick=ambient;el('sound').textContent='Bật âm'
 const show=(kind:string,title:string,body:string,label:string,tag:string)=>{
  other.hidden=true;other.onclick=null;next.onclick=advance
  modal=kind;card.hidden=false;el('speaker').textContent=title;el('line').textContent=body;next.textContent=label;el('count').textContent=tag;talk.hidden=true;next.focus()
 }
 const close=()=>{modal='';card.hidden=true;next.blur()}
 let pageShown=0
 const dialogue=()=>{
  pageShown=performance.now()
  show('story','Bác lái đò',lines[page],page===lines.length-1?'Cảm ơn bác':'Nghe tiếp →','BẾN SÔNG  ·  '+(page+1)+' / '+lines.length)
 }
 function advance(){
  if(modal==='story'&&page<lines.length-1){page++;dialogue();return}
  if(modal==='story')journey.listen()
  close()
 }
 function listen(){page=0;dialogue()}
 function interact(){
  if(modal||!nearby)return
  const boat=nearby==='boat'
  const title=boat?'Bác lái đò':nearby==='seller'?'Bà bán chè':'Chú thợ đèn'
  const tag=boat?'BẾN SÔNG':nearby==='seller'?'BẠCH ĐẰNG':'TRẦN PHÚ'
  let text:string,action:Parameters<Neighbours['confirm']>[0]|undefined
  if(nearby==='boat'){
   if(journey.stage==='arrived')backAtDock=true
   if(visits.step==='news'){
    text='Cháu quay lại rồi! Có chuyện gì kể bác nghe không?'
    action='report'
   }else if(visits.step==='done')text='À, cháu báo tin cái đèn cho bác đây rồi! Đi dạo thêm à?'
   else if(visits.step==='tea')text='Cháu quay lại rồi à? Bát chè còn nóng đấy. Chú thợ đèn hay ngồi bên đôi đèn đỏ ở ngã tư Trần Phú và Châu Thượng Văn.'
   else if(journey.stage==='arrived')text='Cháu quay lại rồi! Tìm được Chùa Cầu rồi chứ? Ngồi nghỉ với bác một lát nhé.'
   else if(journey.stage==='guided')text='Cháu vẫn nhớ lối đi bác chỉ chứ? Cứ men theo bờ sông, tới cầu nhỏ thì rẽ phải nhé.'
   else return listen()
  }else{
   if(nearby==='seller'&&journey.stage==='arrived')offered=true
   const reply=visits.meet(nearby,journey.stage==='arrived')
   text=reply.text;action=reply.action
  }
  const label=action==='accept'?'Để cháu mang giúp':action==='deliver'?'Giao chè':action==='report'?'Nhắn bác đèn đã sửa xong':action==='tellSeller'?'Cháu đưa chè cho chú rồi ạ':'Đóng'
  show(action?'choice':'chat',title,text,label,tag)
  if(boat||action){
   other.hidden=false;other.textContent=boat?'Nghe lại chỉ đường':'Để lúc khác'
   other.onclick=boat?listen:close
  }
  if(action)next.onclick=()=>{
   const answer=visits.confirm(action)
   mainGuide=false
   if(answer)show('chat',title,answer,'Cảm ơn',tag)
  }
 }
 el('close').onclick=close;talk.onclick=interact
 const toggle=()=>{first=!first;player.group.visible=!first;el('view').textContent=first?'Góc 1 · V':'Góc 3 · V'}
 el('view').onclick=toggle
 const input=new Input(renderer.domElement,el('stick'),key=>{
  if(qa&&!modal&&key==='KeyP')measuring=true
  if(measuring&&!modal)measure(key)
  if(key==='Escape')close()
  if(key==='KeyV')toggle()
  if(key==='KeyE'){
   if(modal==='story'&&performance.now()-pageShown<250)return
   if(modal==='story'||modal==='chat')next.click()
   else interact()
  }
 })
 input.yaw=Math.PI-route.heading*Math.PI/180
 input.pitch=-.24*Math.PI/180
 player.group.rotation.y=input.yaw
 el('recover').onclick=()=>{
   const guided=journey.stage!=='exploring'
   player.group.position.set(guided?18:route.spawn[0],0,guided?2:route.spawn[1])
   input.yaw=guided?Math.PI:Math.PI-route.heading*Math.PI/180
   input.pitch=0
   close()
 }
 input.enabled=true
 el('help').onclick=()=>{
  show('help','Đi dạo phố cổ','Kim vàng chỉ lối đi. Khấc trắng trên vành la bàn chỉ hướng nhân vật ở góc 3, hướng nhìn ở góc 1. Dùng phím hoặc cần tròn để đi. Kéo để nhìn quanh, V để đổi góc. Nhấn E hoặc chạm tên để nói chuyện. Chọn câu trả lời bằng nút hoặc Tab và Enter.','Tiếp tục','ĐIỀU KHIỂN')
  other.hidden=false;other.textContent='Bắt đầu chuyến mới'
  other.onclick=()=>{
   show('restart','Trở về màn hình đầu?','Tiến độ và những lần gặp trong chuyến này sẽ được xóa.','Bắt đầu lại','CHUYẾN MỚI')
   other.hidden=false;other.textContent='Giữ chuyến này';other.onclick=close;other.focus()
   next.onclick=()=>{
    close()
    input.enabled=false;input.reset()
    hud.hidden=true;cover.hidden=false
    const start=el<HTMLButtonElement>('start')
    start.disabled=false;start.focus()
    start.onclick=()=>{
     journey=new Journey();visits=new Neighbours()
     measuring=false;junction=-1
     offered=mainGuide=visitedWest=reachedPortal=framedTurn=turnedBack=backAtDock=false
     sideApproach=approachPresses=forwardPresses=crossingDirection=revealYaw=0
     player.group.position.set(route.spawn[0],0,route.spawn[1])
     input.yaw=Math.PI-route.heading*Math.PI/180
     input.pitch=-.24*Math.PI/180;player.group.rotation.y=input.yaw
     if(first)toggle()
     nearby=undefined;talk.hidden=true
     cover.hidden=true;hud.hidden=false;input.enabled=true
    }
   }
  }
 }
 function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 resize();window.addEventListener('resize',resize)
 // Capture the actual stalls and boat once. Turning away never forces a new camera angle.
 function portrait(x:number,y:number,z:number,boat=false){
  const eye=new T.PerspectiveCamera(40,1,.045,60)
  eye.position.set(x+.7,y+1.47,z+(boat?2.45:-2.45))
  eye.lookAt(x+(boat?.18:-.12),y+1.22,z)
  const crop=document.createElement('canvas')
  crop.width=crop.height=96
  const size=Math.round(crop.width*renderer.getPixelRatio())
  renderer.setViewport(0,0,crop.width,crop.height)
  renderer.render(scene,eye)
  renderer.setViewport(0,0,innerWidth,innerHeight)
  const frame=renderer.domElement
  crop.getContext('2d')!.drawImage(frame,0,frame.height-size,size,size,0,0,crop.width,crop.height)
  return 'url('+crop.toDataURL()+')'
 }
 compass.group.visible=false
 const portraits={
  boat:portrait(npc.group.position.x,npc.group.position.y,npc.group.position.z,true),
  seller:portrait(neighbours.seller[0],0,neighbours.seller[1]),
  maker:portrait(neighbours.maker[0],0,neighbours.maker[1])
 }
 cover.hidden=true;hud.hidden=false
 const navigate=navigatorFor(world.blockers)
 let visitedWest=false, reachedPortal=false
 let crossingDirection=0, sideApproach=0, approachPresses=0, forwardPresses=0
 let lastApproachInput=0, approachYaw=0
 let previous=performance.now(), framedTurn=false, revealYaw=0, previousLook=0
 // Mark the rest of this trip as a probe. Only a new trip clears the mark.
 function measure(key:string){
  function place(x:number,z:number,heading:number,facing=heading){
   input.reset()
   input.yaw=Math.PI-heading*Math.PI/180
   input.pitch=0
   player.group.position.set(x,floorHeight(x,z),z)
   player.group.rotation.y=Math.PI-facing*Math.PI/180
   crossingDirection=x>30?-1:1
   sideApproach=approachPresses=forwardPresses=0
  }
  if(key==='Digit1')place(21.37,14.72,33,303)
  if(key==='Digit2')place(21.22,14.59,33,303)
  if(key==='Digit3')place(32.88,8.28,258)
  if(key==='Digit4')place(32.95,1.55,258)
  if(key==='Digit5')place(14.25,7.21,33,123)
  if(key==='Digit6')place(35.14,20.74,0)
  if(key==='Digit7')place(35.93,15.09,33)
  if(key==='KeyJ')junction=(junction+1)%9
  if(junction>=0&&(key==='KeyJ'||key==='KeyK')){
   const x=[streets.chau,streets.le,streets.hoang][junction%3]
   const z=[streets.bach,streets.nguyen,streets.tran][Math.floor(junction/3)]
   if(key==='KeyJ')place(x+1.4,z,90)
   else place(x,z-1.4,0)
  }
 }
 function frame(now:number){
  if(!input.enabled){requestAnimationFrame(frame);return}
  const dt=Math.min(.05,(now-previous)/1000);previous=now;time+=dt
  const p=player.group.position
  const motion=input.movement()
  const m=modal?{x:0,z:0}:motion,moving=Math.hypot(m.x,m.z)>.05
  if(p.x<20.3)crossingDirection=1
  if(p.x>32.8)crossingDirection=-1
  const nearGate=Math.abs(p.z-17)<4.4 && ((p.x>16 && p.x<22)||(p.x>30.8 && p.x<38.5))
  const side=p.x<23?1:-1
  const threshold=side===1?deckEdges[0]:deckEdges[1]
  const atEastShrine=nearEastShrine(p.x,p.z)
  // The west landing sequence must survive a pause for a look or a photo.
  // A turn, another movement or leaving the landing still cancels it.
  const canStart=landingStart(p.x,p.z,side)
  const expired=side===1?now-lastApproachInput>800:forwardPresses<2&&!canStart
  if(expired || input.yaw!==approachYaw || (!nearGate && !atEastShrine) || (side!==crossingDirection && side!==1) || modal || (!input.forward && !input.strafeLeft && moving)){sideApproach=0;approachPresses=0}
  if(!sideApproach || input.strafeLeft || input.strafingRight)forwardPresses=0
  if(input.strafingRight){sideApproach=0;approachPresses=0}
  if(input.strafeLeft && input.tapped && !input.forward){
    approachPresses=canStart?approachPresses+1:0
    sideApproach=approachPresses>=3?side:0
  }
  if(input.strafeLeft || input.forward){lastApproachInput=now;approachYaw=input.yaw}
  if(input.forward && sideApproach===0)approachPresses=0
  if(sideApproach && input.forward && input.tapped)forwardPresses++
  const entering=sideApproach===side && input.forward && forwardPresses>=2 && !modal
  const assistedStep=side===1?1.65:1.35
  const guidingEast=sideApproach===1
  // The first A step at the rail must not depend on which side of a frame keyup lands.
  const railTap=input.quickTap||input.leftPressed
  const pos=entering?enterLanding(p.x,p.z,input.tapped?assistedStep:dt*3.7,side,world.blockers):streetStep(p.x,p.z,m.x,m.z,dt,railTap,world.blockers,crossingDirection)
  const directionX=entering&&guidingEast?pos.x-p.x:m.x
  const directionZ=entering&&guidingEast?pos.z-p.z:m.z
  const alongBridge=pos.x-p.x
  p.set(pos.x,floorHeight(pos.x,pos.z),pos.z)
  const landed=(pos.x-threshold)*side>(side===1?1.85:1) && Math.abs(pos.z-17)<1.05
  if(landed){sideApproach=0;approachPresses=0}
  if(moving && (directionX||directionZ))player.group.rotation.y=Math.atan2(-directionX,-directionZ)
  npc.group.rotation.z=Math.sin(time*1.2)*.012
  shadow.position.set(p.x,p.y+.025,p.z)
  const inDialogue=modal==='story'
  const speaker=(modal==='choice'||modal==='chat')?nearby:undefined
  // Frame the guided turn even when the player turns by strafing with a
  // fixed view across the canal. A manual look immediately returns control.
  if(journey.stage==='guided' && p.z>=15)reachedPortal=true
  const atTurn=journey.stage==='guided' && !reachedPortal && p.x>=16.25 && p.x<=21.15 && p.z>=-.45 && p.z<15
  if(atTurn && !framedTurn){
   framedTurn=true
   previousLook=input.yaw
   revealYaw=Math.atan2(Math.sin(Math.PI-input.yaw),Math.cos(Math.PI-input.yaw))
  }
  if(!atTurn || previousLook!==input.yaw)revealYaw=0
  const sightline=atTurn && previousLook===input.yaw ?
   revealYaw + Math.atan2(26-p.x, 16-p.z) : 0
  const viewYaw=input.yaw+sightline*(1-T.MathUtils.smoothstep(p.z,13,15))
  const yaw=inDialogue?Math.atan2(p.x-npc.group.position.x,p.z-npc.group.position.z):viewYaw
  const pitch=inDialogue?(first?.53:.57):input.pitch
  const deck=onBridgeDeck(p.x,p.z)
  const covered=bridgeView(p.x,p.z)
  // Ease into a shoulder view along the turn so the wall masks the bridge
  // until the player approaches on the quay.
  const turn=inDialogue?0:Math.min(
    T.MathUtils.smoothstep(p.x,16.4,18.1),
    1-T.MathUtils.smoothstep(p.x,18.9,19.52),
    T.MathUtils.smoothstep(p.z,.4,1.8),
    1-T.MathUtils.smoothstep(p.z,4.2,8.4),
    T.MathUtils.smoothstep(-Math.cos(yaw),.68,.95),
  )

  const panorama=atTurn && previousLook===input.yaw ?
    T.MathUtils.smoothstep(p.z,5.3,7.4)*(1-T.MathUtils.smoothstep(p.z,12.8,15)) : 0
  // At eye level the planters are farther to the side than the roof.
  const firstTurn=first && atTurn && previousLook===input.yaw ? 1-T.MathUtils.smoothstep(p.z,4.2,5.3):0
  const plantersYaw=Math.PI+Math.atan2(32.9-p.x,5.4-p.z)
  const delta=Math.atan2(Math.sin(plantersYaw-yaw),Math.cos(plantersYaw-yaw))
  const streetView=!inDialogue && !atTurn
  // Lean away from the L-shaped screen only during the guided glimpse.
  // Moving the eye never changes the player's collision or control bearing.
  const lean=first&&atTurn&&previousLook===input.yaw?
   T.MathUtils.smoothstep(p.z,2,4.5)*(1-T.MathUtils.smoothstep(p.z,5,7.4)):0
  const eyeBase=lean?p.clone():p
  if(lean){
   eyeBase.x-=Math.max(0,p.x-19.12)*lean
   eyeBase.z-=Math.max(0,p.z-2.9)*.48*lean
  }
  const eyeDistance=speaker?0:follow(camera,eyeBase,yaw+.45*firstTurn*delta,pitch,first,world.cameraBounds,inDialogue?1.65:0,covered||streetView,turn,panorama)
  // A close-up in the actual scene keeps the speaker above the card.
  // At the dock keep the selected bearing, even when the boat is behind us.
  if(speaker){
   const boat=npc.group.position
   const [x,z]=speaker==='boat'?[boat.x,boat.z]:neighbours[speaker]
   const y=speaker==='boat'?boat.y:0
   const angle=speaker==='boat'?input.yaw:Math.PI-.28
   camera.position.set(x+Math.sin(angle)*3,y+1.7,z+Math.cos(angle)*3)
   camera.lookAt(x,y+(camera.aspect<.8?1.16:.91),z)
  }else if(panorama>0){
   const eye=camera.position
   const nearEdge=Math.atan2(19.1-eye.x,16.9-eye.z)
   const farEdge=Math.atan2(34-eye.x,16.9-eye.z)
   const bearing=(nearEdge+farEdge)/2
   const view=new T.Vector3()
   camera.getWorldDirection(view)
   view.lerp(new T.Vector3(Math.sin(bearing),first?.035:-.27,Math.cos(bearing)),panorama)
   camera.lookAt(view.add(eye))
  }
  const bankView=first&&westQuayView(p)?T.MathUtils.smoothstep(-Math.sin(yaw),.55,.95)*T.MathUtils.smoothstep(p.x,31.55,32.65):0
  let fov=62+16*bankView
  if(speaker)fov=46
  else if(atTurn && previousLook===input.yaw){
   // A fixed vertical FOV crops the planters and bridge ends on portrait phones.
   const halfWidth=T.MathUtils.lerp(first?.93:1.15,first?.75:.85,panorama)
   fov=Math.max(78+14*panorama+12*firstTurn,T.MathUtils.radToDeg(2*Math.atan(halfWidth/camera.aspect)))
  }else if(!first&&(covered||streetView))fov=closeFov(eyeDistance)
  else if(first&&streetView&&!covered&&!bankView)fov=streetLens(camera,world.blockers)
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
  // Shift stance along local depth only when the two feet overlap in profile.
  const sideView=Math.sin(player.group.rotation.y-Math.atan2(camera.position.x-p.x,camera.position.z-p.z))
  const stride=moving?Math.sin(time*9)*.38:.22*sideView**4
  player.legs.forEach((leg,i)=>leg.rotation.x=i===0?stride:-stride)
  player.group.visible=!first && eyeDistance>.95
  shadow.visible=!speaker
  cameraMarker.hidden=first||inDialogue||!!speaker||player.group.visible
  const near=Math.hypot(p.x-route.ferryman[0],p.z-route.ferryman[1])<2.55
  const atBridge=deck && p.x>=deckEdges[0]+1.85 && p.x<=deckEdges[1]-1.85
  if(!modal&&atBridge&&journey.arrive())show('end','Đã đến Chùa Cầu','Anh có thể qua cầu sang Nguyễn Thị Minh Khai, men theo bờ kênh và trở về bằng cầu nhỏ.','Dạo thêm một lúc','NHẬT KÝ LỮ HÀNH')
  const acrossBridge=p.x>=33.25&&p.z>=4.5 || p.x>=31.55&&(p.z>=18.15||p.z<=15.85&&p.z>=4.5)
  const place=districtName(p.x,p.z) ?? (deck?'Chùa Cầu':p.x>=31.55&&p.x<=34&&p.z<11.5?'Hàng chậu · Bờ tây':p.x>=20.7&&p.x<31.55&&p.z>=1.3&&p.z<=2.7?'Cầu nhỏ':acrossBridge?'Nguyễn Thị Minh Khai':p.x<16&&p.z>=15.9?'Trần Phú':p.z>4.5?'Bờ kênh':p.x>18?'Nguyễn Thái Học' :'Bến sông')
  const placeText=el('place').querySelector('strong')!
  const subtitle=el('place').querySelector('small')!
  const gate=side===1?'Cổng đông':'Cổng tây'
  const context=place==='Bạch Đằng · Hoàng Văn Thụ'?'Hết tuyến':
   nearGate&&Math.abs(p.z-17)<2.7?(deck?gate:'Chùa Cầu · '+gate):'HỘI AN'
  if(subtitle.textContent!==context){
   subtitle.textContent=context
   subtitle.classList.toggle('context',context!=='HỘI AN')
  }
  if(placeText.textContent!==place){
   placeText.textContent=place
   placeText.parentElement!.classList.toggle('junction',place.includes('·'))
  }
  const arrived=journey.stage==='arrived'
  if(arrived && p.x>=deckEdges[1] && acrossBridge)visitedWest=true
  if(arrived&&!visitedWest){
   // Keep the chosen direction across pauses and V, until the walker
   // actually reverses on the deck or leaves by the eastern ramp.
   if(p.y>0&&Math.abs(alongBridge)>.001)turnedBack=alongBridge<0
   else if(p.y===0&&p.x<deckEdges[0])turnedBack=true
  }
  const returning=visitedWest||turnedBack
  const free=visits.step==='done'||(backAtDock&&visits.step==='idle')
  const eastExit=returning&&p.x<deckEdges[0]
  const passingSeller=arrived&&!free&&!offered&&p.x>=4&&(eastExit||p.z<4.3||visitedWest&&!deck&&p.x>=31.55)
  const task=visits.step==='tea'?'maker':visits.step==='news'?'boat':passingSeller?'seller':undefined
  const destination=mainGuide?undefined:task
  const goal=destination??(!free&&(journey.stage==='exploring'||returning)?'boat':undefined)
  const within=(name:keyof typeof neighbours)=>{
   const [x,z]=neighbours[name]
   // Both stalls face the street (-Z). Do not offer a conversation
   // from the alley behind the counter or through a solid wall.
   return p.z<=z && Math.hypot(p.x-x,p.z-z)<5 && world.clearSight(p,x,z)
  }
  const target=near?'boat':within('seller')?'seller':within('maker')?'maker':undefined
  const atGoal=!!goal&&target===goal
  const guiding=!modal&&!atGoal&&!free
  if(!modal)nearby=target
  talk.hidden=!!modal||!target
  const [tx,tz]=target==='boat'?[npc.group.position.x,npc.group.position.z]:target?neighbours[target]:[p.x,p.z]
  slide=player.group.visible&&!modal&&(target||slide)?frameNeighbour(camera,p,tx,tz,slide,dt,world.cameraBounds):0
  const direction=camera.getWorldDirection(new T.Vector3())
  if(target&&!modal){
   const name=target==='seller'?'Bà bán chè':target==='maker'?'Chú thợ đèn':'Bác lái đò'
   const label=guiding?'Ghé '+name:name+' · E'
   if(talk.textContent!==label){
    talk.textContent=label
    talk.style.backgroundImage=portraits[target]
   }
   const face=new T.Vector3(tx,target==='boat'?.8:1.58,tz).project(camera)
   const across=(tz-p.z)*direction.x-(tx-p.x)*direction.z
   const ahead=(tx-p.x)*direction.x+(tz-p.z)*direction.z
   const side=face.z>1||face.z< -1||Math.abs(face.x)>.95||Math.abs(face.y)>.95?
    ahead< -Math.abs(across)?'Phía sau':across>0?'Bên phải':'Bên trái':''
   if(talk.dataset.side!==side)talk.dataset.side=side
   talk.classList.toggle('street',target!=='boat'||guiding)
   talk.classList.toggle('left',first&&target!=='boat'&&!side&&face.x>.35)
   talk.classList.toggle('optional',guiding)
  }
  const guidance=navigate(p.x,p.z,input.yaw,journey.stage,returning,destination)
  const bearing=Math.atan2(-direction.x,-direction.z)
  const message=guidance.message,prompt=screenPrompt(guidance,bearing)
  guide.hidden=!!modal||!task||task==='seller'
  const guideLabel=mainGuide?'Xem lời nhờ':'Xem đường chính'
  if(guide.textContent!==guideLabel)guide.textContent=guideLabel
  const hint=modal?'':free?'Dạo phố tự do':atGoal?message:message+' · '+prompt
  if(tip.textContent!==hint)tip.textContent=hint
  if(qa){
   const heading=(dx:number,dz:number)=>(Math.atan2(-dx,dz)*180/Math.PI+360)%360
   const facing=player.group.rotation.y
   qa.textContent=`X ${p.x.toFixed(2)}  Z ${p.z.toFixed(2)}  Y ${p.y.toFixed(2)}\nNhân vật ${heading(-Math.sin(facing),-Math.cos(facing)).toFixed(0)}°  Camera ${heading(direction.x,direction.z).toFixed(0)}°  Phím ${heading(-Math.sin(input.yaw),-Math.cos(input.yaw)).toFixed(0)}°`
   if(measuring)qa.textContent+='\nĐO RIÊNG'
  }
  camera.updateMatrixWorld()
  arrow.hidden=!guiding||(!guidance.dx&&!guidance.dz)
  compass.update(camera,player.group,guidance,bearing,arrow,tipBox,atTurn,turn,place.includes('·'))
  world.updateVisibility(camera,p,first||!!speaker)
  if(qa)qa.dataset.progress=[journey.stage,visitedWest?'west':'east',visits.step].join('/')
  animateRiver(time);renderer.render(scene,camera);requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
el('start').onclick=begin
