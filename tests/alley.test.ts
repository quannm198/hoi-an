import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Raycaster,Scene,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {follow} from '../src/player/camera.ts'

globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})}
const scene=new Scene()
const {cameraBounds}=buildWorld(scene)
scene.updateMatrixWorld()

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
