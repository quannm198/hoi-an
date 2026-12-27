import * as T from 'three'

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

export function westQuayView(p:T.Vector3){
 return p.x>=31.55 && p.x<=36 && p.z>=1.5 && p.z<15.29
}

export function follow(camera:T.PerspectiveCamera,p:T.Vector3,yaw:number,pitch:number,first:boolean,world:readonly T.Box3[],shoulder=0,covered=false,turn=0,panorama=0){
 const quay=!first && !covered && !shoulder && westQuayView(p)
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
 // Ease around the corner before reaching the first overhang.
 if(quay && sin>.45){
  const blend=T.MathUtils.smoothstep(sin,.45,.85)*(1-T.MathUtils.smoothstep(p.z,10.8,12.7))
  const angle=Math.atan2(sin,cos)*(1-blend)
  offset.set(Math.sin(angle)*arm+blend*T.MathUtils.clamp(32.94-p.x,-.32,.32),
   .78-.28*blend,Math.cos(angle)*(arm-.25*blend))
 }
 let limit=clearance(anchor,offset,world)
 // Awnings prevent backing up across the quay. Slide along the
 // street instead, staying below the lanterns and inside the palms.
 if(quay && limit<2.35){
  for(const sign of [1,-1]){
   candidate.set(T.MathUtils.clamp(32.94-p.x,-.32,.32),.5,sign*2.65)
   const available=clearance(anchor,candidate,world)
   if(available>limit){
    offset.copy(candidate)
    limit=available
   }
   if(limit>=2.4)break
  }
 }
 // Search both sides, including the open side of a concave street corner.
 if(limit<2.15 && !shoulder && !turn && !panorama){
  for(let i=1;i<=16 && limit<2.35;i++){
   const angle=yaw+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/8
   candidate.set(Math.sin(angle)*2.65,.26,Math.cos(angle)*2.65)
   const available=clearance(anchor,candidate,world)
   if(available>limit+.08){
    offset.copy(candidate)
    limit=available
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
  const lead=quay||limit<2.15?0:covered?Math.min(.32,limit*.14):Math.min(2.1,limit*.65)
  target.copy(anchor).addScaledVector(direction,lead)
  if(covered || limit<2.15)target.y-=.38
  if(quay)target.y-=.32
 }
 // Lift the shoulder camera onto the unobstructed eye line after the reveal.
 if(panorama>0){
  candidate.copy(eye)
  candidate.y+=.80
  candidate.addScaledVector(direction,-2.1)
  offset.copy(candidate).sub(anchor)
  const safe=clearance(anchor,offset,world)
  candidate.copy(anchor).addScaledVector(offset.normalize(),safe)
  camera.position.lerp(candidate,panorama)
 }
 camera.lookAt(target)
 return limit
}
