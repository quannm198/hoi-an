import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {navigatorFor} from '../src/world/navigation.ts'
import {bridgeView,travel,floorHeight} from '../src/world/route.ts'
import {follow} from '../src/player/camera.ts'

globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const {blockers,cameraBounds}=buildWorld(new Scene())

const nav=navigatorFor(blockers)

test('river directions distinguish the next walkable leg from the final destination',()=>{
 const yaw=Math.PI-33*Math.PI/180
 const start=nav(2,0,yaw,'guided',false)
 assert.ok(start.dx>0)
 assert.match(start.message,/Đi dọc.*cầu nhỏ/)
 const bend=nav(18.8,8.9,yaw,'guided',false)
 assert.match(bend.message,/Chùa Cầu/)
 const junction=nav(8.76,11.61,yaw,'arrived',true)
 assert.ok(junction.dz<0)
 assert.match(junction.message,/Bạch Đằng.*bến/)
 const rail=nav(12.86,-.45,yaw,'exploring',false)
 assert.match(rail.message,/lan can.*bác/)
 assert.ok(rail.dx<0&&rail.dz>0)
 const crossing=nav(32.95,1.55,-78*Math.PI/180,'exploring',false)
 assert.match(crossing.message,/cầu nhỏ/)
 assert.equal(crossing.key,4)
 const reverse=nav(21.1,17,yaw,'arrived',true)
 assert.ok(reverse.dx<0)
 assert.match(reverse.message,/Về bến/)
})

test('return HUD explains the west quay and the intermediate street before the boat',()=>{
 const quay=nav(34.89,16.98,Math.PI,'arrived',true,'seller')
 assert.match(quay.message,/hàng chậu.*cầu nhỏ.*bà bán chè/)
 assert.match(nav(5.37,4.42,Math.PI-33*Math.PI/180,'arrived',true,'boat').message,/Bạch Đằng.*bác/)
})

test('no reset in Tran Phu or arrow reversal on the east deck',()=>{
  for(const [x,z] of [[16.29,16.66],[16.26,16.66],[15.8,21.07],[20.16,17],[20.13,17]]){
    const {key}=nav(x,z,Math.PI,'guided',false)
    assert.ok([5,6,7,4].includes(key),JSON.stringify({x,z,key}))
  }
  assert.match(nav(18,17,Math.PI,'arrived',true).message,/Về bến/)
})

test('follow arrows around the west rail, down the quay and over the small bridge',()=>{
  let p={x:15.8,z:21.07}, arrived=false, west=false
  for(let i=0;i<1800;i++){
    if(p.x>21.5)arrived=true
    if(p.x>=34.12)west=true
    if(west && Math.hypot(p.x-1,p.z+.8)<2.55)break
    const {key}=nav(p.x,p.z,Math.PI,arrived?'arrived':'guided',west)
    const angle=Math.PI/2+key*Math.PI/4
    p=travel(p.x,p.z,.06*Math.cos(angle),.06*Math.sin(angle),blockers,p.x>32.8?-1:1)
  }
  assert.ok(west && Math.hypot(p.x-1,p.z+.8)<2.55,JSON.stringify(p))
})

test('feet clear the banner at the reported 95 degree ramp and deck positions',()=>{
  for(const [x,z] of [[19.61,16.94],[19.61,16.95],[19.42,16.94],[18.87,16.89],[19.79,16.96],[19.98,17],[33.7,17]]){
    const p=new Vector3(x,floorHeight(x,z),z)
    const camera=new PerspectiveCamera(62,1.6,.045,160)
    assert.ok(bridgeView(x,z))
    const arm=follow(camera,p,85*Math.PI/180,0,false,cameraBounds,0,bridgeView(x,z))
    assert.ok(arm>.95)
    camera.updateMatrixWorld()
    const y=p.project(camera).y
    assert.ok(y>-.65 && y<0,JSON.stringify({x,z,y}))
  }
})

test('west quay keeps avatar in frame at all three Muse stops and restores first person',()=>{
  const camera=new PerspectiveCamera(62,1.6,.045,160)
  for(const [x,z] of [[34.66,14.89],[32.9,9.53],[33,4.8]]){
    const p=new Vector3(x,0,z)
    const arm=follow(camera,p,85*Math.PI/180,0,false,cameraBounds)
    assert.ok(arm>2.3,JSON.stringify({x,z,arm}))
    camera.updateMatrixWorld()
    for(const y of [0,1.8]){
      const point=new Vector3(x,y,z).project(camera)
      assert.ok(Math.abs(point.x)<.1 && point.y>-.68 && point.y<.8)
    }
    assert.equal(follow(camera,p,85*Math.PI/180,0,true,cameraBounds),0)
    assert.deepEqual(camera.position.toArray(),[x,1.57,z])
  }
})

test('Phase 2A: follow the indicated keys from Muse stops to real NPCs, with or without visiting the west bank',()=>{
 const nav=navigatorFor(blockers)
 const failures=[]
 for(const [target,tx,tz,starts] of [
   ['maker',6.05,19.05,[[6.69,1.35],[9.92,17.53],[12.78,19.47],[16.96,18.83],[15.65,3.95],[2,0]]],
   ['seller',6.05,3.8,[[19.25,16.37],[18,17],[18.09,2.67],[13,1],[14,2.8],[34.89,16.98],[32.88,8.28]]],
   ['boat',1,-.8,[[7.5,17.5],[6,17.5]]]
 ] as const)for(const [x,z] of starts)for(const heading of [0,22,33,90,258]) {
  const yaw=Math.PI-heading*Math.PI/180
  let p={x,z}
  const done=()=>Math.hypot(p.x-tx,p.z-tz)<(target==='boat'?2.55:3)
  for(let i=0;i<140&&!done();i++){
   const a=nav(p.x,p.z,yaw,'arrived',false,target).key*Math.PI/4-yaw
   for(let j=0;j<4;j++)p=travel(p.x,p.z,Math.sin(a)*.11,-Math.cos(a)*.11,blockers,1)
  }
  if(!done())failures.push([target,x,z,heading,p.x.toFixed(1),p.z.toFixed(1)])
 }
 assert.equal(failures.length,0,JSON.stringify(failures.slice(0,8)))
})

test('return across the alley does not chatter between two key chords every other step',()=>{
 const guide=navigatorFor(blockers)
 const yaw=Math.PI-33*Math.PI/180
 for(const [x,z] of [[6.65,14.9],[8.76,11.61],[14.25,7.21]]){
  let p={x,z},last=-1,switches=0
  for(let i=0;i<90;i++){
   const {key}=guide(p.x,p.z,yaw,'arrived',false,'boat')
   if(last>=0&&key!==last)switches++
   last=key
   const a=key*Math.PI/4-yaw
   p=travel(p.x,p.z,.06*Math.sin(a),-.06*Math.cos(a),blockers,1)
  }
  assert.ok(switches<=5 && p.z<z-3,JSON.stringify({x,z,switches,p}))
 }
})
