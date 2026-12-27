export const route = {spawn:[21,2], heading:33.09, ferryman:[1,-0.8], cornerA:[18,2], revealB:[18.8,8.9], entrance:[20,17]} as const
// Riverfront, east quay, covered bridge, mouth crossing, west quay.
const ground = [[-35.8,16.3,-.45,19.95],[-12,20.4,-.45,4.5],[16.2,21.1,0,34],[20.7,31.9,1.3,2.7],[31.6,33.0,1.5,33],[4,20.5,15.9,19],[31.55,36.0,12.8,21.2],[31.55,46,14.75,19.25],[15.8,21.4,12.8,21.2]]
export function walkable(x:number,z:number) {
  return floorHeight(x,z)>0 || ground.some(([l,r,n,s])=>x>=l && x<=r && z>=n && z<=s)
}
const bridgeCenter = 17


// World-space edges of the timber deck and its two paved approaches.
export const deckEdges = [19.64,33.32] as const
const [eastEntrance,westEntrance]=deckEdges
export const rampLength = .8
export const deckHeight = .19
export const deckHalfWidth = 1.702
export function onBridgeDeck(x:number,z:number){
  return x>=eastEntrance && x<=westEntrance && Math.abs(z-bridgeCenter)<=deckHalfWidth
}
export function floorHeight(x:number,z:number){
  if(Math.abs(z-bridgeCenter)>deckHalfWidth)return 0
  const outside=Math.max(deckEdges[0]-x,x-deckEdges[1],0)
  return deckHeight*Math.max(0,1-outside/rampLength)
}

// The pink shrine sits beyond the landing beside the eastern quay.
export function nearEastShrine(x:number,z:number) {
  return x>=16.2 && x<=21.1 && z>=21.4 && z<=25
}

// A3 may start an assisted entry at the approach, but strafing along the
// surrounding streets must not arm a later forward step.
export function landingStart(x:number,z:number,side:number) {
  if(side===1 && nearEastShrine(x,z))return true
  const outside=side===1?eastEntrance-x:x-westEntrance
  return outside>=0 && outside<=2.3 && Math.abs(z-bridgeCenter)<(side===1?2:4.4)
}

// Only centre movement when the player is actually walking toward a portal.
export function bridgeApproach(x:number,z:number,dx:number,dz:number) {
  const entersFromEast = dx>0 && x>eastEntrance-3.6 && x<eastEntrance+2.2
  const entersFromWest = dx<0 && x<westEntrance+3.6 && x>westEntrance-2.2
  const exitsToWest = dx>0 && x>westEntrance-3.2 && x<westEntrance+.55 && Math.abs(z-bridgeCenter)<1.65
  const gap = bridgeCenter-z
  if (!(entersFromEast || entersFromWest || exitsToWest) || Math.abs(gap)>3.5) return dz
  const step = Math.abs(dx)*(entersFromWest?1.35:1)
  const nextGap = gap-dz
  return dz+Math.max(-step,Math.min(step,nextGap))
}

interface Bounds { min:{x:number,z:number}, max:{x:number,z:number} }
export function travel(x:number,z:number,dx:number,dz:number,obstacles:readonly Bounds[],crossingDirection=0,assistedEntry=false) {
  const gap=bridgeCenter-z
  const west=x>30.8 && x<38.5
  const east=x>15.8 && x<22.1
  const inward=west?-1:1
  const onDeck=onBridgeDeck(x,z)
  const speed=Math.hypot(dx,dz)
  if(onDeck && crossingDirection && Math.abs(gap)>.65 && dz*gap<0){
    // Follow the rail on contact, including diagonal input against a post.
    if(dx*crossingDirection>=-speed*.25)dx=crossingDirection*speed
    dz=Math.sign(gap)*Math.min(speed,Math.abs(gap))
  }
  const atLanding=west || east
  const entering=atLanding && crossingDirection===inward
  const distanceOutside=west?x-westEntrance:eastEntrance-x
  const onRamp=distanceOutside>=0 && distanceOutside<=rampLength && Math.abs(gap)<=deckHalfWidth
  if(!onDeck && assistedEntry && entering && Math.abs(gap)<4.4){
    const outside=west?34.2:18.8
    if(Math.abs(gap)>1.05){
      // Walk around the outside end before crossing the continuous side rail.
      dx=inward*(x-outside)>0?-inward*speed:0
      dz=inward*(x-outside)>.1?0:Math.sign(gap)*speed
    }else{
      dx=inward*speed
      dz=Math.sign(gap)*Math.min(Math.abs(gap),speed)
    }
  }else if(onDeck || assistedEntry || (onRamp && dx*inward>speed*.75)){
    dz=bridgeApproach(x,z,dx,dz)
  }
  const radius=.40
  const clear=(px:number,pz:number)=>walkable(px,pz)&&!obstacles.some(({min,max})=>{
    const gapX=Math.max(min.x-px,0,px-max.x),gapZ=Math.max(min.z-pz,0,pz-max.z)
    return gapX*gapX+gapZ*gapZ<radius*radius
  })
  // Slide toward the open end only on contact with the east rail.
  if(!onDeck && x>=19.15 && x<=21.4 && z>14.6 && z<15.3 && dz>Math.abs(dx) && !clear(x,z+Math.max(.16,dz))){
    dx=-speed
    dz=Math.max(-speed,Math.min(0,14.76-z))
  }
  if(clear(x+dx,z)) x+=dx
  if(clear(x,z+dz)) z+=dz
  return {x,z}
}


// A short forward press after a side approach takes a walking step.
// Substeps use the same rail and post collision checks as held movement.
export function enterLanding(x:number,z:number,distance:number,inward:number,obstacles:readonly Bounds[]){
  const count=Math.max(1,Math.ceil(distance/.06))
  let position={x,z}
  for(let i=0;i<count;i++){
    const step=distance/count
    if(inward===1 && position.z>=21.4){
      // Clear the shrine on the street side before following the quay to the gate.
      const streetSide=18.65
      const towardStreet=Math.max(-step,Math.min(0,streetSide-position.x))
      const towardGate=position.x<=streetSide ? -step : 0
      position=travel(position.x,position.z,towardStreet,towardGate,obstacles)
    }else{
      position=travel(position.x,position.z,inward*step,0,obstacles,inward,true)
    }
  }
  return position
}

export function bridgeView(x:number,z:number){
  return x>=eastEntrance-rampLength-.6 && x<=westEntrance+rampLength+.6 && Math.abs(z-bridgeCenter)<=deckHalfWidth
}

type Guide = [readonly number[],string]
export function guide(x:number,z:number,arrived:boolean,visitedWest:boolean):Guide {
  if(arrived && visitedWest){
    if(x<21 && z<4.5)return [route.ferryman,'Đi dọc bến về gặp bác lái đò']
    if(x<31.55 && z>4.5)return x<18.8 ? [route.cornerA,'Men theo bờ kênh về bến'] : [[18,17],'Qua cổng đông về bờ kênh']
    if(x<31.55 || (x<=33 && z>=1.65 && z<=2.35))return [[18,2],'Qua cầu nhỏ về bến']
    if(z>15 && x<34)return [[34.6,17],'Ra khỏi cổng tây']
    if(z>14.8)return [[34.6,14.5],'Rẽ về phía cầu nhỏ']
    if(z>11.8 && Math.abs(x-32.7)>.2)return [[32.7,Math.min(z,14.5)],'Men theo hàng chậu về cầu nhỏ']
    return [[32.7,2],'Theo bờ kênh tới cầu nhỏ']
  }
  if(z>12 && x<18.3)return [[18.7,17],'Trở ra bờ kênh, tới cổng đông']
  if(z>15 && Math.abs(z-17)<1.45 && x>=18.3)return [[34.6,17],'Qua Chùa Cầu sang Nguyễn Thị Minh Khai']
  if(z>=12 && x>21 && x<33.4)return [[34.6,17],'Qua Chùa Cầu sang Nguyễn Thị Minh Khai']
  if(z>=12)return [[18.7,17],'Đi tới cổng đông Chùa Cầu']
  if(x<16.4 && z<5)return [route.cornerA,'Đi dọc bến tới cầu nhỏ']
  if(z<5)return [x>21?route.cornerA:route.revealB,'Rẽ trước cầu nhỏ, theo bờ kênh']
  return [[18.7,17],'Đi dọc bờ kênh tới Chùa Cầu']
}
