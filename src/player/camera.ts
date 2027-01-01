import * as T from 'three'
import {bridgeView} from '../world/route.ts'

const ray=new T.Ray(),sweep=new T.Vector3(),eye=new T.Vector3(),anchor=new T.Vector3(),direction=new T.Vector3()
const padded=new T.Box3(),hit=new T.Vector3(),offset=new T.Vector3(),candidate=new T.Vector3(),target=new T.Vector3()

function clearance(anchor:T.Vector3,offset:T.Vector3,world:readonly T.Box3[]){
 const distance=offset.length()
 ray.set(anchor,sweep.copy(offset).divideScalar(distance))
 let limit=distance
 for(const box of world){
  padded.copy(box).expandByScalar(.23)
  // Keep a smaller margin when the avatar is already brushing a corner.
  // Treating the padding as solid here would collapse every camera option.
  if(padded.containsPoint(anchor)){
   padded.copy(box).expandByScalar(.055)
   if(padded.containsPoint(anchor))return 0
  }
  if(ray.intersectBox(padded,hit))limit=Math.min(limit,Math.max(0,anchor.distanceTo(hit)-.04))
 }
 return limit
}

// Check the middle half of the frame for nearby facades, even when the
// centre ray to the avatar just grazes a corner.
const lens=new T.Vector3(),view=new T.Vector3(),right=new T.Vector3()
function clearFrame(arm:T.Vector3,distance:number,world:readonly T.Box3[],aspect:number){
 lens.copy(anchor).addScaledVector(arm,distance/arm.length())
 view.copy(anchor).addScaledVector(direction,distance<2.15?0:Math.min(.32,distance*.14)).sub(lens)
 view.y-=.38
 right.set(-view.z,0,view.x).normalize()
 const depth=distance*.65
 const halfWidth=depth*aspect*Math.tan(T.MathUtils.degToRad(closeFov(distance)/2))*.5
 view.setLength(depth)
 for(const sign of [-1,1]){
  sweep.copy(view).addScaledVector(right,sign*halfWidth)
  const length=sweep.length()
  ray.set(lens,sweep.normalize())
  for(const box of world){
   if(box.min.y<=0 && box.max.y>2.5 && ray.intersectBox(box,hit) && lens.distanceTo(hit)<length)return false
  }
 }
 return true
}

export function closeFov(distance:number){
 return 62+30*(1-T.MathUtils.smoothstep(distance,1,2.6))
}

// Keep the paving in view when looking straight at a shopfront.
// Ease away from the wall without changing the bearing or crossing a solid.
export function streetLens(camera:T.PerspectiveCamera,world:readonly T.Box3[]){
 const origin=camera.position
 camera.getWorldDirection(view)
 view.y=0
 view.normalize()
 let amount=0
 for(const box of world){
  if(box.max.y<2.4||Math.max(box.max.x-box.min.x,box.max.z-box.min.z)<3)continue
  box.clampPoint(origin,hit).sub(origin)
  const distance=hit.length()
  if(distance>=3.8||!distance)continue
  const facing=T.MathUtils.smoothstep(view.dot(hit)/distance,.55,.94)
  amount=Math.max(amount,facing*(1-T.MathUtils.smoothstep(distance,.5,3.8)))
 }
 if(amount>0){
  offset.copy(view).multiplyScalar(-1.65*amount)
  origin.addScaledVector(view,-clearance(origin,offset,world))
 }
 return 62+36*amount
}

export function westQuayView(p:T.Vector3){
 return p.x>=31.55 && p.x<=36 && p.z>=1.5 && p.z<15.29
}

// A short sideways slide separates two aligned faces without steering the view.
export function frameNeighbour(camera:T.PerspectiveCamera,p:T.Vector3,x:number,z:number,slide:number,dt:number,world:readonly T.Box3[]){
 camera.getWorldDirection(view)
 right.set(-view.z,0,view.x).normalize()
 const across=(x-p.x)*right.x+(z-p.z)*right.z
 const ahead=(x-p.x)*view.x+(z-p.z)*view.z
 const space=camera.position.distanceTo(p)*camera.aspect/camera.projectionMatrix.elements[5]
 const side=Math.abs(across)<.1?Math.sign(slide)||1:Math.sign(across)
 const amount=T.MathUtils.smoothstep(ahead,.2,1.2)*(1-T.MathUtils.smoothstep(Math.abs(across),.55,1.35))
 const next=T.MathUtils.damp(slide,side*amount*Math.min(.85,space*(camera.aspect<.8?.3:.48)),10,dt)
 if(Math.abs(next)<.002)return 0
 offset.copy(right).multiplyScalar(next)
 const safe=Math.sign(next)*clearance(camera.position,offset,world)
 anchor.copy(p);anchor.y+=1.2
 offset.copy(camera.position).addScaledVector(right,safe).sub(anchor)
 if(clearance(anchor,offset,world)<offset.length()-.001)return 0
 camera.position.addScaledVector(right,safe)
 return safe
}

export function follow(camera:T.PerspectiveCamera,p:T.Vector3,yaw:number,pitch:number,first:boolean,world:readonly T.Box3[],shoulder=0,covered=false,turn=0,panorama=0){
 const bank=!shoulder && westQuayView(p)
 const crossing=!shoulder && p.x>21.45 && p.x<31.55 && p.z<3
 eye.copy(p);eye.y+=1.57
 direction.set(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
 if(first){
  camera.position.copy(eye)
  camera.lookAt(target.copy(eye).addScaledVector(direction,5))
  return 0
 }

 const sin=Math.sin(yaw),cos=Math.cos(yaw)
 anchor.copy(p);anchor.y+=1.20
 const arm=2.9-.55*turn-1.6*panorama, lateral=shoulder+.95*turn
 offset.set(sin*arm+cos*lateral,covered?.24:.78-.24*turn,cos*arm-sin*lateral)
 // Both paths use the same control heading at the turn. Rails and palms
 // on this segment fade separately, so they never force an orbit reversal.
 if(bank || crossing)offset.y=.66
 let limit=clearance(anchor,offset,world)
 // Search both sides, including the open side of a concave street corner.
 const minArm=covered && !bank ? 1.45 : 2.15
 const street=covered && !bank && !crossing && !shoulder && !turn && !panorama && !bridgeView(p.x,p.z)
 let clear=!street || (limit>=minArm && clearFrame(offset,limit,world,camera.aspect))
 if((limit<minArm || !clear) && !shoulder && !turn && !panorama){
  for(let i=1;i<=16 && (limit<2.35 || !clear);i++){
   const angle=yaw+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/8
   candidate.set(Math.sin(angle)*2.65,.26,Math.cos(angle)*2.65)
   const available=clearance(anchor,candidate,world)
   const open=!street || (available>=minArm && clearFrame(candidate,available,world,camera.aspect))
   if(open!==clear ? open : available>limit+.08){
    offset.copy(candidate)
    limit=available
    clear=open
   }
  }
 }

 if(limit<.95){
  camera.position.copy(eye)
  camera.lookAt(target.copy(eye).addScaledVector(direction,5))
  return 0
 }

 camera.position.copy(anchor).addScaledVector(offset.normalize(),limit)
 if(shoulder){
  target.copy(eye).addScaledVector(direction,6)
 }else{
  // Frame the avatar at the centre of the close view. The free camera keeps
  // a longer lead so landmarks near the horizon stay visible.
  const lead=bank||crossing||limit<2.15?0:covered?Math.min(.32,limit*.14):Math.min(2.1,limit*.65)
  target.copy(anchor).addScaledVector(direction,lead)
  if(covered || limit<2.15)target.y-=.38
  if((bank||crossing) && !covered && limit>=2.15)target.y-=.38
 }
 // Lift the shoulder camera onto the unobstructed eye line after the reveal.
 if(panorama>0){
  candidate.copy(eye)
  candidate.y+=.80
  candidate.addScaledVector(direction,-2.5)
  offset.copy(candidate).sub(anchor)
  const safe=clearance(anchor,offset,world)
  candidate.copy(anchor).addScaledVector(offset.normalize(),safe)
  camera.position.lerp(candidate,panorama)
 }
 camera.lookAt(target)
 return limit
}
