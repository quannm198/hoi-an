import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Raycaster,Scene,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {closeFov,follow,frameNeighbour} from '../src/player/camera.ts'
import {streetStep} from '../src/world/route.ts'

globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const scene=new Scene()
const {cameraBounds,blockers,clearSight}=buildWorld(scene)
scene.updateMatrixWorld()

test('Le Loi keeps the selected heading while brushing the facade both ways',()=>{
 const yaw=Math.PI-33.09*Math.PI/180,angle=3*Math.PI/4-yaw
 for(const aspect of [1.6,390/844,844/390]){
  const camera=new PerspectiveCamera(62,aspect,.045,160)
  let p={x:-12.2,z:10.5}
  for(const sign of [1,-1])for(let i=0;i<38;i++){
   p=streetStep(p.x,p.z,sign*Math.sin(angle),-sign*Math.cos(angle),1/60,false,blockers,1)
   const arm=follow(camera,new Vector3(p.x,0,p.z),yaw,0,false,cameraBounds,0,true)
   const d=camera.getWorldDirection(new Vector3())
   assert.ok(arm>2.3 && Math.abs(Math.atan2(-d.x,-d.z)-yaw)<.001,JSON.stringify({p,arm,d}))
   assert.ok(p.z>=9.02)
  }
 }
 assert.equal(clearSight(new Vector3(-12.5,0,9.06),-12.5,3),false)
})

test('sliding the camera at i62 separates the two faces without turning or hiding the visitor',()=>{
 for(const aspect of [1.6,390/844]){
  const camera=new PerspectiveCamera(62,aspect,.045,160)
  const p=new Vector3(6.65,0,14.95)
  let slide=0
  for(let i=0;i<30;i++){
   follow(camera,p,Math.PI,0,false,cameraBounds,0,true)
   slide=frameNeighbour(camera,p,6.05,19.05,slide,.016,cameraBounds)
  }
  camera.updateMatrixWorld()
  const head=p.clone().setY(1.58).project(camera)
  const maker=new Vector3(6.05,1.58,19.05).project(camera)
  assert.ok((maker.x-head.x)*aspect>.19,JSON.stringify({head,maker}))
  assert.ok(Math.abs(head.x)<.6)
  assert.ok(Math.abs(camera.getWorldDirection(new Vector3()).x)<.001)
 }
})

test('B2 and B5 keep the original 33 degree bearing when brushing posts and the tree',()=>{
 const camera=new PerspectiveCamera(62,1.6,.045,160)
 for(const [x,z,y] of [[19.43,16.47,.14],[19.1,15.39,0],...Array.from({length:19},(_,i)=>[14.25,7.21-i*.1,0])]){
  const arm=follow(camera,new Vector3(x,y,z),Math.PI-33*Math.PI/180,0,false,cameraBounds,0,true)
  const d=camera.getWorldDirection(new Vector3())
  const heading=Math.atan2(-d.x,d.z)*180/Math.PI
  assert.ok(arm>.95 && Math.abs(heading-33)<.1,JSON.stringify({x,z,arm,heading}))
 }
})

test('west bank at 258 degrees leaves space in front of the eye',()=>{
 const a=258*Math.PI/180
 for(const [x,z] of [[32.88,8.28],[32.95,1.55]]){
  const ray=new Raycaster(new Vector3(x,1.57,z),new Vector3(-Math.sin(a),0,Math.cos(a)),0,2)
  assert.equal(ray.intersectObjects(scene.children).length,0)
 }
})

test('a corner blocks conversation, the open approaches to the neighbours do not',()=>{
 assert.equal(clearSight(new Vector3(4,0,8.9),6.05,3.8),false)
 for(const [x,z] of [[6.65,14.95],[5.37,15.66],[9.92,17.53]]){
  assert.equal(clearSight(new Vector3(x,0,z),6.05,19.05),true)
 }
 assert.equal(clearSight(new Vector3(7.5,0,2),6.05,3.8),true)
})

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
