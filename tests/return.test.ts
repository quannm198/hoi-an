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
