import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {makeCompass} from '../src/player/compass.ts'
import {screenIndex} from '../src/world/navigation.ts'

test('3D dial follows the head and heading, gold point matches the screen direction in both cameras',()=>{
 globalThis.innerWidth=960;globalThis.innerHeight=600
 const compass=makeCompass(),player=new T.Group()
 const camera=new T.PerspectiveCamera(62,1.6,.045,160)
 const marker={hidden:false,style:{}},tip={getBoundingClientRect:()=>({left:300,right:660,top:500})}
 const dial=compass.group.children[0]
 const rings=dial.children.filter(m=>m instanceof T.Mesh && m.geometry.type==='CylinderGeometry')
 assert.equal(rings.length,2)
 for(const ring of rings)assert.equal(ring.position.z,0)
 const point=new T.Vector3()
 for(const visible of [true,false])for(const deg of [0,33,90,258,303]){
  player.visible=visible
  const yaw=Math.PI-deg*Math.PI/180
  camera.position.set(Math.sin(yaw)*3,1.5,Math.cos(yaw)*3)
  camera.lookAt(0,1,0);camera.updateMatrixWorld()
  for(let i=0;i<8;i++){
   player.rotation.y=i*Math.PI/4
   const a=(i+2)*Math.PI/4
   const step={dx:Math.sin(a),dz:-Math.cos(a)}
   compass.update(camera,player,step,yaw,marker,tip,false)
   compass.group.updateMatrixWorld()
   if(visible){
    assert.equal(compass.group.position.x,player.position.x)
    assert.equal(compass.group.position.z,player.position.z)
    assert.ok(compass.group.position.y>1.87 && compass.group.position.y<2.2)
   }
   const needle=dial.children.find(c=>c instanceof T.Group)!
   const facing=visible?player.rotation.y:yaw
   assert.ok(Math.abs(Math.sin(dial.rotation.y+yaw-facing))<1e-6)
   const centre=point.set(0,.35,0).applyMatrix4(needle.matrixWorld).project(camera).clone()
   const delta=point.set(0,.35,-.94).applyMatrix4(needle.matrixWorld).project(camera).sub(centre)
   assert.equal(screenIndex({dx:delta.x*camera.aspect,dz:-delta.y},0),screenIndex(step,yaw))
  }
 }
})
