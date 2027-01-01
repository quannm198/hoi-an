import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Raycaster,Vector3} from 'three'
import {buildWorld} from '../src/world/scene.ts'
import {travel,enterLanding,nearEastShrine,landingStart,floorHeight} from '../src/world/route.ts'

test('west rail pocket and both offset landings use the rendered world colliders',()=>{
  const ink={fillRect(){},strokeRect(){},fillText(){}}
  globalThis.document={createElement:()=>({getContext:()=>ink})}
  const scene=new Scene()
  const {blockers}=buildWorld(scene)
  scene.updateMatrixWorld(true)
  // The visible paving continues beyond the old invisible east-bank boundary.
  for(const x of [11.94,13,15.39]){
    const targetZ=18.25
    const support=new Raycaster(new Vector3(x,.09,targetZ),new Vector3(0,-1,0)).intersectObjects(scene.children,true)[0]
    assert.ok(support && Math.abs(support.point.y)<.05,JSON.stringify({x,targetZ}))
    let p={x,z:17.84}
    for(let i=0;i<7;i++)p=travel(p.x,p.z,0,.06,blockers,1)
    assert.ok(p.z>=targetZ,JSON.stringify(p))
  }
  // West bank regression: back and strafe both point away from the bridge centre.
  let bank={x:34.54,z:21.18}
  for(let i=0;i<50;i++)bank=travel(bank.x,bank.z,(i%2?1:-1)*.065,.065,blockers,-1)
  assert.ok(bank.z>=21.18,JSON.stringify(bank))
  const stride=.06
  let p={x:33.1,z:15.93}
  const step=(x,z,d)=>{p=travel(p.x,p.z,x*stride,z*stride,blockers,d)}
  for(let i=0;i<20;i++)step(i%2?-1:0,i%2?0:1,-1)
  for(const [x,z,n] of [[1,0,6],[-1,0,10],[-1,0,20],[-1,0,6],[0,1,20],[0,-1,6],[-1,0,20],[-1,0,20],[-1,0,30]])
    for(let i=0;i<n;i++)step(x,z,-1)
  assert.ok(p.x<28,JSON.stringify(p))
  for(let i=0;i<180;i++)step(-1,0,-1)
  assert.ok(p.x<19.64,JSON.stringify(p))
  for(const [x,z,d] of [[32,21,-1],[20.5,20,1],[32,13.1,-1],[20.5,13.1,1]]){
    p={x,z}
    for(let i=0;i<3;i++)step(d,0,d)
    for(let i=0;i<8;i++)p=enterLanding(p.x,p.z,1.35,d,blockers)
    assert.ok(d*(p.x-(d===1?19.64:33.36))>.4 && Math.abs(p.z-17)<1.1,JSON.stringify({x,z,p}))
  }
  // On the quay beside the pink shrine, forward initially points along the bank.
  for(const [x,z] of [[20.7,22.5],[21,24],[20.7,24.5],[18.65,23.2]]){
    p={x,z}
    assert.ok(nearEastShrine(p.x,p.z))
    for(let i=0;i<3;i++)step(-1,0,1)
    for(let i=0;i<8;i++)p=enterLanding(p.x,p.z,1.65,1,blockers)
    assert.ok(p.x>20.64 && Math.abs(p.z-17)<1.1,JSON.stringify({x,z,p}))
  }
})

test('west side entry starts on the paved approach, never on the through street',()=>{
  for(const [x,z] of [[35.14,20.74],[35.92,20.07],[35.97,20.71]])assert.ok(landingStart(x,z,-1),JSON.stringify({x,z}))
  for(const x of [34.7,35.5,35.93,36.77])for(const z of [15.09,17,19.2]){
    assert.ok(!landingStart(x,z,-1),JSON.stringify({x,z}))
  }
})

test('W along the street at 33 degrees slides past the west ramp, deliberate entry stays open',()=>{
  const ink={fillRect(){},strokeRect(){},fillText(){}}
  globalThis.document={createElement:()=>({getContext:()=>ink})}
  const {blockers}=buildWorld(new Scene())
  let p={x:35.93,z:15.09}
  for(let i=0;i<64;i++){
    p=travel(p.x,p.z,-2.08/64,3.20/64,blockers,-1)
    assert.ok(p.x>=34.12,JSON.stringify(p))
    assert.equal(floorHeight(p.x,p.z),0)
  }
  assert.ok(Math.abs(p.z-18.29)<.01,JSON.stringify(p))
  for(let i=0;i<22;i++)p=travel(p.x,p.z,-.06,0,blockers,-1)
  assert.ok(p.x<33.32,JSON.stringify(p))
})

test('street movement keeps its requested direction outside both ramps',()=>{
  const ink={fillRect(){},strokeRect(){},fillText(){}}
  globalThis.document={createElement:()=>({getContext:()=>ink})}
  const {blockers}=buildWorld(new Scene())
  for(const [x,z,dx,dz,side] of [
    [36.77,15.09,.02,.06,-1],[36.77,16.08,.02,.06,-1],
    [36.09,16.08,.02,.06,-1],[33.07,20.25,-.02,-.06,-1],
    [18.55,20.07,.02,.06,1],
  ]){
    assert.equal(landingStart(x,z,side),false)
    const p=travel(x,z,dx,dz,blockers,side)
    assert.ok(Math.abs(p.x-x-dx)<1e-8 && Math.abs(p.z-z-dz)<1e-8,JSON.stringify({x,z,p}))
  }
})
