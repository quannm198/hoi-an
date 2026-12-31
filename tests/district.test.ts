import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {travel,walkable} from '../src/world/route.ts'
import {anchors,districtName,streets} from '../src/world/district.ts'
import {closeFov,follow} from '../src/player/camera.ts'
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const {blockers,cameraBounds}=buildWorld(new Scene())

for(const x of [streets.chau,streets.le,streets.hoang]){
 test(`Bach Dang at X${x} keeps the K heading alongside the river rail`,()=>{
  const camera=new PerspectiveCamera(62,1,.045,160)
  for(const aspect of [1.6,390/844,844/390]){
   camera.aspect=aspect
   camera.updateProjectionMatrix()
   for(const z of [streets.bach-1.4,.2,-.35,.95,1.4,2]){
    const p=new Vector3(x,0,z)
    const distance=follow(camera,p,Math.PI,0,false,cameraBounds,0,true)
    const d=camera.getWorldDirection(new Vector3())
    const heading=(Math.atan2(-d.x,d.z)*180/Math.PI+360)%360
    assert.ok(Math.abs(d.x)<.0001&&d.z>0,JSON.stringify({x,z,aspect,heading}))
    assert.ok(distance>2.3)
    for(const y of [0,1.8])assert.ok(Math.abs(new Vector3(x,y,z).project(camera).y)<.9)
   }
  }
  // The camera can look over the railing but the player still cannot step through it.
  assert.equal(travel(x,-.35,0,-.05,blockers).z,-.35)
  assert.equal(travel(x,-.35,.1,0,blockers).x,x+.1)
 })
}
test('three axes and three connectors in both directions with room to turn',()=>{
 const camera=new PerspectiveCamera()
 const edges=[[18,2,-33,2],[18,10.5,-33,10.5],[18,17.5,-33,17.5],[7.5,2,7.5,17],[-15.2,2,-15.2,17],[-33,2,-33,17]]
 for(const [a,b,c,d] of edges)for(const sign of [-1,1])for(const drift of [-.6,0,.6]){
  const dx=Math.sign(c-a)*sign,dz=Math.sign(d-b)*sign
  let x=(sign===1?a:c)+drift*dz,z=(sign===1?b:d)+drift*dx
  for(let i=0;i<Math.hypot(c-a,d-b)*10;i++){
   const p=travel(x,z,dx*.1,dz*.1,blockers)
   assert.ok(Math.hypot(x-p.x,z-p.z)>.099,JSON.stringify({x,z,dx,dz}))
   x=p.x;z=p.z
   if(!drift && i%5===0 && x<15){
    const arm=follow(camera,new Vector3(x,0,z),Math.atan2(-dx,-dz),0,false,cameraBounds)
    assert.ok(arm>.95,JSON.stringify({x,z,arm}))
   }
  }
 }
})
test('district landmarks, labels and boundaries',()=>{
 for(const [x,z] of Object.values(anchors)){
  assert.ok(walkable(x,z))
  assert.ok(!blockers.some(b=>b.clone().expandByScalar(.4).containsPoint(new Vector3(x,0,z))))
 }
 for(const x of [7.5,-15.2,-33])for(const z of [2,10.5,17])assert.ok(districtName(x,z)?.includes('·'))
 assert.equal(walkable(-37,10),false)
 assert.equal(walkable(-10,23),false)
})

test('Muse street corners keep feet and head in frame',()=>{
 for(const [x,z] of [[33.64,9.23],[32.41,5.72],[31.85,7.31],[31.96,3.89],[26.03,1.42],[17.96,.32],[9.66,4.38],[38.03,15.08],[36.06,16.35],[31.55,1.3],[31.71,1.31],[34.59,14.76],[32.94,9.58],[33,4.59]]){
  for(const heading of [0,33,90,180,242,270]){
   const camera=new PerspectiveCamera(62,1.6,.045,160)
   const p=new Vector3(x,0,z)
   const arm=follow(camera,p,Math.PI-heading*Math.PI/180,0,false,cameraBounds,0,true)
   assert.ok(arm>.95,JSON.stringify({x,z,heading,arm}))
   camera.fov=closeFov(arm)
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   for(const y of [0,1.8])for(const dx of [-.2,.2]){
    const v=new Vector3(x+dx,y,z).project(camera)
    assert.ok(Math.abs(v.x)<1 && Math.abs(v.y)<.9 && v.z<1,JSON.stringify({x,z,heading,v}))
   }
  }
 }
})
test('east rail deflects forward movement to open end',()=>{
 let p={x:21.39,z:14.87}
 for(let i=0;i<70;i++)p=travel(p.x,p.z,0,.06,blockers)
 assert.ok(p.x<19.3 && p.z>16,JSON.stringify(p))
})

import {navigatorFor} from '../src/world/navigation.ts'
test('follow HUD keys from the reported wall and all nine junctions',()=>{
 const nav=navigatorFor(blockers)
 const starts=[[11.87,11.24],[21,2],[21.4,14.78],[19.6,13.83],[1,0]]
 for(const x of [7.5,-15.2,-33])for(const z of [2,10.5,17.5])starts.push([x,z])
 const failures=[]
 for(const stage of ['exploring','guided'] as const)for(const [x,z] of starts){
  let p={x,z}
  const yaw=Math.PI*146.91/180
  const done=()=>stage==='guided'?p.x>=21.5&&Math.abs(p.z-17)<1.5:Math.hypot(p.x-1,p.z+.8)<2.55
  for(let i=0;i<230&&!done();i++){
   const {key}=nav(p.x,p.z,yaw,stage,false)
   const a=key*Math.PI/4-yaw
   for(let j=0;j<4;j++)p=travel(p.x,p.z,Math.sin(a)*.11,-Math.cos(a)*.11,blockers,1)
  }
  if(!done())failures.push([stage,x,z,p.x.toFixed(2),p.z.toFixed(2)])
 }
 assert.equal(failures.length,0,JSON.stringify(failures))
})

test('i58 diagonal input at heading 303 clears the east post',()=>{
 let p={x:21.4,z:14.78}
 const heading=303*Math.PI/180
 for(let i=0;i<95;i++)p=travel(p.x,p.z,-Math.sin(heading)*.06,Math.cos(heading)*.06,blockers,1)
 assert.ok(p.x>=19.64 && Math.abs(p.z-17)<1.5,JSON.stringify(p))
})
test('return prompts route through the small crossing',()=>{
 const nav=navigatorFor(blockers)
 let p={x:34.6,z:17},crossed=false
 const yaw=Math.PI*146.91/180
 for(let i=0;i<190 && Math.hypot(p.x-1,p.z+.8)>2.5;i++){
  const a=nav(p.x,p.z,yaw,'arrived',true).key*Math.PI/4-yaw
  for(let j=0;j<4;j++)p=travel(p.x,p.z,Math.sin(a)*.11,-Math.cos(a)*.11,blockers,-1)
  if(p.x>24 && p.x<26 && p.z<3)crossed=true
 }
 assert.ok(crossed && Math.hypot(p.x-1,p.z+.8)<2.55,JSON.stringify(p))
})

import {streetStep,onBridgeDeck,floorHeight} from '../src/world/route.ts'
import {screenPrompt} from '../src/world/navigation.ts'
test('303 degrees clears from both starting points with taps and held A',()=>{
 const a=303*Math.PI/180
 for(const start of [14.59,14.78])for(const dt of [.016,.033,.05])for(const tap of [false,true]){
  let p={x:21.4,z:start}
  assert.equal(floorHeight(p.x,p.z),0)
  for(let i=0;i<(tap?16:Math.ceil(2/dt))&&!onBridgeDeck(p.x,p.z);i++){
   const next=streetStep(p.x,p.z,-Math.sin(a),Math.cos(a),dt,tap,blockers,1)
   assert.ok(Math.hypot(next.x-p.x,next.z-p.z)>.01,JSON.stringify({p,start,dt,tap}))
   p=next
  }
  assert.ok(onBridgeDeck(p.x,p.z) && floorHeight(p.x,p.z)===.19,JSON.stringify(p))
 }
})
test('no sudden orbit going between the crossing and i116 with heading 258',()=>{
 const path=[[21.08,2.58],[25.01,1.48],[30.14,2.58],[32.16,2.58],[32.16,4.38],[33,9.37]]
 const camera=new PerspectiveCamera(62,1.6,.045,160)
 for(const points of [path,[...path].reverse()]){
  let last:number|undefined
  for(let i=1;i<points.length;i++)for(let j=0;j<50;j++){
   const [x,z]=points[i].map((v,k)=>points[i-1][k]+(v-points[i-1][k])*j/50)
   const arm=follow(camera,new Vector3(x,0,z),-78*Math.PI/180,0,false,cameraBounds,0,true)
   const d=camera.getWorldDirection(new Vector3()),heading=Math.atan2(-d.x,d.z)*180/Math.PI
   assert.ok(arm>1.4 && (last===undefined || Math.abs(last-heading)<5),JSON.stringify({x,z,last,heading,arm}))
   last=heading
  }
 }
})
test('i140 points toward boat and separates screen direction from movement keys',()=>{
 const nav=navigatorFor(blockers)
 const step=nav(21.08,2.58,-78*Math.PI/180,'arrived',true)
 assert.ok(step.dx<0)
 assert.match(screenPrompt(step,-78*Math.PI/180),/^↓ S$/)
 assert.match(screenPrompt(step,102*Math.PI/180),/^↑ S$/)
})

test('east 303° reaches the deck with two sets of five taps even off-centre',()=>{
 const a=303*Math.PI/180
 for(let i=0;i<=18;i++)for(let j=0;j<=19;j++){
  const x=21.22+i/100,z=14.59+j/100
  let p={x,z}
  for(let i=0;i<10;i++)p=streetStep(p.x,p.z,-Math.sin(a),Math.cos(a),.016,true,blockers,1)
  assert.ok(onBridgeDeck(p.x,p.z),JSON.stringify({x,z,p,y:floorHeight(p.x,p.z)}))
 }
})
