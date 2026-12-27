import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {travel,walkable} from '../src/world/route.ts'
import {anchors,districtName} from '../src/world/district.ts'
import {follow} from '../src/player/camera.ts'
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const {blockers,cameraBounds}=buildWorld(new Scene())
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
 for(const [x,z] of [[9.66,4.38],[38.03,15.08],[36.06,16.35],[31.55,1.3],[31.71,1.31],[34.59,14.76],[32.94,9.58],[33,4.59]]){
  for(const heading of [0,33,90,180,270]){
   const camera=new PerspectiveCamera(62,1.6,.045,160)
   const p=new Vector3(x,0,z)
   const arm=follow(camera,p,Math.PI-heading*Math.PI/180,0,false,cameraBounds,0,true)
   assert.ok(arm>.95,JSON.stringify({x,z,heading,arm}))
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
