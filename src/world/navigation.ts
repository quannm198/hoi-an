import {travel,walkable,onBridgeDeck} from './route.ts'
import {streets} from './district.ts'

type Obstacles=Parameters<typeof travel>[4]
type Stage='exploring'|'guided'|'arrived'
type Destination='seller'|'maker'|'boat'
const keys=['W','W+D','D','S+D','S','S+A','A','W+A']
const arrows=['↑','↗','→','↘','↓','↙','←','↖']
export function screenIndex(step:{dx:number,dz:number},viewYaw:number){
 const angle=Math.atan2(step.dx,-step.dz)+viewYaw
 return (Math.round(angle*4/Math.PI)+8)%8
}
export function screenPrompt(step:{key:number,dx:number,dz:number},viewYaw:number){
 return arrows[screenIndex(step,viewYaw)]+' '+keys[step.key]
}
const width=176, size=width*76
const cell=(x:number,z:number)=>Math.round(2*x)+76+width*(Math.round(2*z)+4)

// Flood from each destination only once. A blocked corner cannot connect two streets.
export function navigatorFor(bounds:Obstacles){
 const open=new Uint8Array(size)
 for(let i=0;i<size;i++){
  const x=(i%width-76)/2,z=(Math.floor(i/width)-4)/2
  if(walkable(x,z) && !bounds.some(({min,max})=>{
   const a=Math.max(min.x-x,0,x-max.x),b=Math.max(min.z-z,0,z-max.z)
   return a*a+b*b<.46*.46
  }))open[i]=1
 }
 const maps=new Map<number,Int16Array>()
 function distances(goal:number){
  const cached=maps.get(goal)
  if(cached)return cached
  const d=new Int16Array(size).fill(30000),queue=[goal]
  d[goal]=0
  for(let k=0;k<queue.length;k++){
   const i=queue[k]
   for(const j of [i+1,i-1,i+width,i-width]){
    if(open[j] && d[j]===30000){d[j]=d[i]+1;queue.push(j)}
   }
  }
  maps.set(goal,d)
  return d
 }
 let previous:{x:number,z:number,yaw:number,stage:Stage,west:boolean,target?:Destination,message:string,key:number,dx:number,dz:number}|undefined
 return (x:number,z:number,yaw:number,stage:Stage,west:boolean,target?:Destination)=>{
  const sameRoute=previous && previous.target===target && previous.stage===stage && previous.west===west && previous.yaw===yaw
  const moved=previous?Math.hypot(x-previous.x,z-previous.z):Infinity
  if(previous && sameRoute && moved<.08)return previous
  const returning=stage==='arrived' && west
  const boat=target?target==='boat':stage==='exploring'||returning
  const deck=onBridgeDeck(x,z)
  const quay=(boat||target==='seller') && x>31.5 && z>3 && !deck
  const riverside=x<17 && z<4.3 && x> -3
  // Aim at the open junction in front of the stall, never inside its collider.
  const goal=quay?cell(32.5,2):target==='maker'?cell(streets.chau,streets.tran):target==='seller'?cell(streets.chau,streets.bach):
   boat?cell(1,0):
   riverside?cell(18,2):cell(34.5,17)
  const boatCue=target==='boat'?'Nhắn bác lái đò':returning?'Về bến gặp bác lái đò':'Gặp bác lái đò ở bến sông'
  const message=target==='maker'?'Mang chè tới thợ đèn · Trần Phú × Châu Thượng Văn':
   target==='seller'?(quay?'Men hàng chậu qua cầu nhỏ · Ghé bà bán chè':
     x>20.7&&z<=3?'Qua cầu nhỏ · Ghé bà bán chè bên Bạch Đằng':'Ghé bà bán chè · Bạch Đằng × Châu Thượng Văn'):
   boat?(quay||(x>20.7&&z<=3)?'Qua cầu nhỏ · '+boatCue:
    deck?'Ra cổng đông · '+boatCue:
    z>4.3?'Ra Bạch Đằng · '+boatCue:
    z<-.36&&x>12.6?'Tránh lan can · '+boatCue:boatCue):
   stage==='guided'?(riverside?'Đi dọc bờ về phía tây tới cầu nhỏ':
    x>=17&&x<=21.1&&z<4.3?'Rẽ trước cầu nhỏ · Đi dọc kênh tới Chùa Cầu':'Men theo phố tới Chùa Cầu'):
   'Qua cầu sang Nguyễn Thị Minh Khai'
  const d=distances(goal)
  // Score real key directions, including sliding, instead of the auto-framed view.
  // Once clear of the small bridge the wharf is directly accessible.
  const wharf=boat && x>=-1 && x<=21.4 && z<=3.1
  let best=Infinity,key=0,stepX=0,stepZ=0
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4-yaw,dx=Math.sin(a)*.11,dz=-Math.cos(a)*.11
   let p={x,z}
   for(let n=0;n<5;n++)p=travel(p.x,p.z,dx,dz,bounds)
   const progress=Math.hypot(p.x-x,p.z-z)
   if(progress<.12)continue
   let cost=Infinity
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    const cx=Math.round(p.x*2)+u,cz=Math.round(p.z*2)+v
    cost=Math.min(cost,d[cell(cx/2,cz/2)]*.5+Math.hypot(cx/2-p.x,cz/2-p.z))
   }
   if(wharf)cost=Math.hypot(p.x-1,p.z+.8)
   cost-=progress*.3
   // Keep the current chord through grid rounding, never through a blocked step.
   if(sameRoute&&moved<.65&&previous?.key===i)cost-=.18
   if(cost<best){best=cost;key=i;stepX=p.x-x;stepZ=p.z-z}
  }
  previous={x,z,yaw,stage,west,target,message,key,dx:stepX,dz:stepZ}
  return previous
 }
}
