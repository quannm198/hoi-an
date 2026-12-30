import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Raycaster,Scene,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {closeFov,follow} from '../src/player/camera.ts'
import {streetStep} from '../src/world/route.ts'

globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const scene=new Scene()
const {cameraBounds,blockers}=buildWorld(scene)
scene.updateMatrixWorld()

test('exact contact permits tangent motion but never a step into the house',()=>{
 const p=streetStep(14.25,8,-.6,.8,.05,false,blockers,1)
 assert.equal(p.x,14.25)
 assert.ok(p.z>8.14)
})

test('S+D slides along the house from the reported alley contact',()=>{
 const yaw=Math.PI-33*Math.PI/180,c=Math.cos(yaw),s=Math.sin(yaw)
 let p={x:14.25,z:7.21}
 for(let i=0;i<30;i++){
  p=streetStep(p.x,p.z,(c+s)/Math.SQRT2,(c-s)/Math.SQRT2,.016,true,blockers,1)
  assert.equal(p.x,14.25)
 }
 assert.ok(p.z<5.6,JSON.stringify(p))
})

for(const [x,z] of [[14.25,7.21],[10.17,16.51],[9.26,12.77],[10.03,14],[36.02,15.09],[10.01,12.86]]){
 test(`nearby walls leave the middle of the street view clear at ${x},${z}`,()=>{
  for(const heading of [33,74,95]){
   const camera=new PerspectiveCamera(62,1.6,.045,160)
   const arm=follow(camera,new Vector3(x,0,z),Math.PI-heading*Math.PI/180,.08,false,cameraBounds,0,true)
   assert.ok(arm>.95)
   camera.fov=closeFov(arm)
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   const ray=new Raycaster()
   ray.far=arm*.65
   for(const side of [-.5,0,.5]){
    ray.setFromCamera({x:side,y:0},camera)
    const wall=ray.intersectObjects(scene.children).find(hit=>!hit.object.material.transparent)
    assert.ok(!wall,JSON.stringify({heading,side,hit:wall?.point}))
   }
  }
 })
}

for(const [x,z,heading,height] of [[9.9,19,210,1.58],[5.4,19,210,1.58],[15.65,10,270,.1],[12,10,90,.1]]){
 test(`alley wall leaves avatar visible at ${x},${z} heading ${heading}`,()=>{
  const camera=new PerspectiveCamera(62,1.6,.045,160)
  const p=new Vector3(x,0,z)
  const arm=follow(camera,p,Math.PI-heading*Math.PI/180,0,false,cameraBounds,0,true)
  assert.ok(arm>.95)
  const line=new Vector3(x,height,z).sub(camera.position)
  const distance=line.length()
  const ray=new Raycaster(camera.position,line.normalize(),0,distance)
  assert.equal(ray.intersectObjects(scene.children).length,0)
 })
}
