import {navigatorFor,screenPrompt,screenIndex} from './world/navigation'
import {districtName,neighbours} from './world/district'
import {Neighbours} from './story/neighbours'
import * as T from 'three'
import './style.css'
import {buildWorld,person} from './world/scene'
import {dressRiver} from './world/river'
import {bridgeView,route,deckEdges,onBridgeDeck,floorHeight,streetStep,enterLanding,nearEastShrine,landingStart} from './world/route'
import {Input} from './player/input'
import {closeFov,follow} from './player/camera'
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
 const arrow=el('wayfinder'),head=new T.Vector3()
 let offered=false
 let nearby:'boat'|keyof typeof neighbours|undefined
 let mainGuide=false
 guide.onclick=()=>{mainGuide=!mainGuide}
 const qa=new URLSearchParams(location.search).has('qa') ? document.createElement('output') : null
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
 const dialogue=()=>show('story','Bác lái đò',lines[page],page===lines.length-1?'Cảm ơn bác':'Nghe tiếp →','BẾN SÔNG  ·  '+(page+1)+' / '+lines.length)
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
  let text:string,action:'accept'|'deliver'|'report'|undefined
  if(nearby==='boat'){
   if(visits.step==='news'){
    text='Cháu có chuyện gì kể bác nghe không?'
    action='report'
   }else if(visits.step==='done')text='À, cháu báo tin cái đèn cho bác đây rồi! Đi dạo thêm à?'
   else return listen()
  }else{
   if(nearby==='seller'&&journey.stage==='arrived')offered=true
   const reply=visits.meet(nearby,journey.stage==='arrived')
   text=reply.text;action=reply.action
  }
  const label=action==='accept'?'Để cháu mang giúp':action==='deliver'?'Giao chè':action==='report'?'Nhắn bác đèn đã sửa xong':'Đóng'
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
  if(key==='Escape')close()
  if(key==='KeyV')toggle()
  if(key==='KeyE'){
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
  show('help','Đi dạo phố cổ','Đi theo mũi tên vàng bằng phím hoặc cần tròn. Kéo để nhìn quanh, V để đổi góc. Nhấn E hoặc chạm tên để nói chuyện. Chọn câu trả lời bằng nút hoặc Tab và Enter.','Tiếp tục','ĐIỀU KHIỂN')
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
     offered=mainGuide=visitedWest=reachedPortal=framedTurn=false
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
 cover.hidden=true;hud.hidden=false
 const navigate=navigatorFor(world.blockers)
 let visitedWest=false, reachedPortal=false
 let crossingDirection=0, sideApproach=0, approachPresses=0, forwardPresses=0
 let lastApproachInput=0, approachYaw=0
 let previous=performance.now(), framedTurn=false, revealYaw=0, previousLook=0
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
  if(now-lastApproachInput>800 || input.yaw!==approachYaw || (!nearGate && !atEastShrine) || (side!==crossingDirection && side!==1) || modal || (!input.forward && !input.strafeLeft && moving)){sideApproach=0;approachPresses=0}
  if(!sideApproach || input.strafeLeft || input.strafingRight)forwardPresses=0
  if(input.strafingRight){sideApproach=0;approachPresses=0}
  if(input.strafeLeft && input.tapped && !input.forward){
    approachPresses=landingStart(p.x,p.z,side)?approachPresses+1:0
    sideApproach=approachPresses>=3?side:0
  }
  if(input.strafeLeft || input.forward){lastApproachInput=now;approachYaw=input.yaw}
  if(input.forward && sideApproach===0)approachPresses=0
  if(sideApproach && input.forward && input.tapped)forwardPresses++
  const entering=sideApproach===side && input.forward && forwardPresses>=2 && !modal
  const assistedStep=side===1?1.65:1.35
  const guidingEast=sideApproach===1
  const pos=entering?enterLanding(p.x,p.z,input.tapped?assistedStep:dt*3.7,side,world.blockers):streetStep(p.x,p.z,m.x,m.z,dt,input.quickTap,world.blockers,crossingDirection)
  const directionX=entering&&guidingEast?pos.x-p.x:m.x
  const directionZ=entering&&guidingEast?pos.z-p.z:m.z
  p.set(pos.x,floorHeight(pos.x,pos.z),pos.z)
  const landed=(pos.x-threshold)*side>(side===1?1.85:1) && Math.abs(pos.z-17)<1.05
  if(landed){sideApproach=0;approachPresses=0}
  if(moving && (directionX||directionZ))player.group.rotation.y=Math.atan2(-directionX,-directionZ)
  npc.group.rotation.z=Math.sin(time*1.2)*.012
  shadow.position.set(p.x,p.y+.025,p.z)
  const inDialogue=modal==='story'||(nearby==='boat'&&(modal==='choice'||modal==='chat'))
  const speaker=nearby && nearby!=='boat' && (modal==='choice'||modal==='chat')?neighbours[nearby]:null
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
  const yaw=speaker?Math.atan2(p.x-speaker[0],p.z-speaker[1]):inDialogue?Math.atan2(p.x-npc.group.position.x,p.z-npc.group.position.z):viewYaw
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
  const eyeDistance=follow(camera,p,yaw+.45*firstTurn*delta,pitch,first,world.cameraBounds,inDialogue?1.65:speaker?1.6:0,covered||streetView,turn,panorama)
  if(speaker)camera.lookAt(speaker[0],first?1.21:.66,speaker[1])
  if(panorama>0){
   const eye=camera.position
   const nearEdge=Math.atan2(19.1-eye.x,16.9-eye.z)
   const farEdge=Math.atan2(34-eye.x,16.9-eye.z)
   const bearing=(nearEdge+farEdge)/2
   const view=new T.Vector3()
   camera.getWorldDirection(view)
   view.lerp(new T.Vector3(Math.sin(bearing),.035,Math.cos(bearing)),panorama)
   camera.lookAt(view.add(eye))
  }
  const fov=atTurn && previousLook===input.yaw?78+14*panorama+12*firstTurn:!first&&(covered||streetView)?closeFov(eyeDistance):62
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
  // Shift stance along local depth only when the two feet overlap in profile.
  const sideView=Math.sin(player.group.rotation.y-Math.atan2(camera.position.x-p.x,camera.position.z-p.z))
  const stride=moving?Math.sin(time*9)*.38:.22*sideView**4
  player.legs.forEach((leg,i)=>leg.rotation.x=i===0?stride:-stride)
  player.group.visible=!first && eyeDistance>.95
  cameraMarker.hidden=first||inDialogue||player.group.visible
  const near=Math.hypot(p.x-route.ferryman[0],p.z-route.ferryman[1])<2.55
  const within=([x,z]:readonly number[])=>Math.hypot(p.x-x,p.z-z)<4.3 &&
    (Math.abs(p.z-z)<3.1 || (p.x>5.35&&p.x<9.95))
  const target=near?'boat':within(neighbours.seller)?'seller':within(neighbours.maker)?'maker':undefined
  if(nearby!==target){
   nearby=target
   talk.classList.toggle('street',!!target&&target!=='boat')
   talk.textContent=target==='seller'?'Bà bán chè · E':target==='maker'?'Chú thợ đèn · E':'Trò chuyện · E'
  }
  talk.hidden=!!modal||!nearby
  const atBridge=deck && p.x>=deckEdges[0]+1.85 && p.x<=deckEdges[1]-1.85
  if(!modal&&atBridge&&journey.arrive())show('end','Đã đến Chùa Cầu','Anh có thể qua cầu sang Nguyễn Thị Minh Khai, men theo bờ kênh và trở về bằng cầu nhỏ.','Dạo thêm một lúc','NHẬT KÝ LỮ HÀNH')
  const acrossBridge=p.x>=33.25&&p.z>=4.5 || p.x>=31.55&&(p.z>=18.15||p.z<=15.85&&p.z>=4.5)
  const place=districtName(p.x,p.z) ?? (deck?'Chùa Cầu':p.x>=31.55&&p.x<=34&&p.z<11.5?'Hàng chậu · Bờ tây':p.x>=20.7&&p.x<31.55&&p.z>=1.3&&p.z<=2.7?'Cầu nhỏ':acrossBridge?'Nguyễn Thị Minh Khai':p.x<16&&p.z>=15.9?'Trần Phú':p.z>4.5?'Bờ kênh':p.x>18?'Nguyễn Thái Học' :'Bến sông')
  const placeText=el('place').querySelector('strong')!
  if(placeText.textContent!==place){
   placeText.textContent=place
   placeText.parentElement!.classList.toggle('junction',place.includes('·'))
  }
  const arrived=journey.stage==='arrived'
  if(arrived && p.x>=deckEdges[1] && acrossBridge)visitedWest=true
  const passingSeller=arrived&&!offered&&p.x>=neighbours.seller[0]&&p.x<=18.5&&p.z<4.3
  const task=visits.step==='tea'?'maker':visits.step==='news'?'boat':passingSeller?'seller':undefined
  const destination=mainGuide?undefined:task
  const guidance=navigate(p.x,p.z,input.yaw,journey.stage,visitedWest,destination)
  const direction=camera.getWorldDirection(new T.Vector3())
  const bearing=Math.atan2(-direction.x,-direction.z)
  const message=guidance.message,prompt=screenPrompt(guidance,bearing)
  guide.hidden=!!modal||!task||task==='seller'
  const guideLabel=mainGuide?'Xem lời nhờ':'Xem đường chính'
  if(guide.textContent!==guideLabel)guide.textContent=guideLabel
  const atGoal=destination?target===destination:near&&(journey.stage==='exploring'||visitedWest)
  const hint=modal||near&&arrived&&!destination?'':message+(atGoal?' · E':' · '+prompt)
  if(tip.textContent!==hint)tip.textContent=hint
  if(qa){
   const heading=(dx:number,dz:number)=>(Math.atan2(-dx,dz)*180/Math.PI+360)%360
   const facing=player.group.rotation.y
   qa.textContent=`X ${p.x.toFixed(2)}  Z ${p.z.toFixed(2)}  Y ${p.y.toFixed(2)}\nNhân vật ${heading(-Math.sin(facing),-Math.cos(facing)).toFixed(0)}°  Camera ${heading(direction.x,direction.z).toFixed(0)}°  Phím ${heading(-Math.sin(input.yaw),-Math.cos(input.yaw)).toFixed(0)}°`
  }
  camera.updateMatrixWorld()
  arrow.hidden=!!modal||atGoal||(!guidance.dx&&!guidance.dz)
  if(!arrow.hidden){
   head.copy(p);head.y+=1.9;head.project(camera)
   const x=player.group.visible?(head.x+1)*innerWidth/2:innerWidth/2
   const y=player.group.visible&&!atTurn?(1-head.y)*innerHeight/2-26:innerWidth<650?154:76
   arrow.style.left=Math.round(T.MathUtils.clamp(x,24,innerWidth-24))+'px'
   arrow.style.top=Math.round(T.MathUtils.clamp(y,26,innerHeight-50))+'px'
   arrow.style.transform='translate(-50%,-50%) rotate('+screenIndex(guidance,bearing)*45+'deg)'
  }
  world.updateVisibility(camera,p,first)
  if(qa)qa.dataset.progress=[journey.stage,visitedWest?'west':'east',visits.step].join('/')
  animateRiver(time);renderer.render(scene,camera);requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
el('start').onclick=begin
