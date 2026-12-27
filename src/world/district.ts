import * as T from 'three'

// Existing world axes: east is -X, inland is +Z.
export const streets={chau:7.5,le:-15.2,hoang:-33,bach:2,nguyen:10.5,tran:17.5}
export const anchors={
 lantern:[6,6], assembly:[-22,18.9], oldHouse:[-5,9.3], lookout:[9,1]
} as const

export function districtName(x:number,z:number){
 if(x>15.8 || z>19.5)return
 if(Math.hypot(x-1,z+.8)<2.55)return 'Bến sông'
 const cross=x<=-30.5?'Hoàng Văn Thụ':Math.abs(x-streets.le)<2.45?'Lê Lợi':Math.abs(x-streets.chau)<2.45?'Châu Thượng Văn':''
 const axis=z<4.3?'Bạch Đằng':z<11.9?'Nguyễn Thái Học':'Trần Phú'
 const middle=z>=4.3 && z<8.5 || z>=11.9 && z<16
 return cross && !middle?axis+' · '+cross:cross||axis
}

// Route through the nearest open connector, never through a row of houses.
export function districtGuide(x:number,z:number,toBridge:boolean):[number[],string]|undefined{
 if(x>15.8 || z<=3.25 || z>19.5)return
 if(z<4.25)return
 if(toBridge && z>=16)return [[18.7,17],'Theo Trần Phú tới Chùa Cầu']
 if(x>=10 && z>=8.5 && z<=11.9 && toBridge)return [[18,10.5],'Ra bờ kênh, rẽ về phía cầu']
 const lane=[streets.chau,streets.le,streets.hoang].reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b)
 if(Math.abs(x-lane)>1.6 && (z>=16.35 || z>=8.65 && z<=11.4)){
  const row=z>14?streets.tran:z<6?streets.bach:streets.nguyen
  return [[lane,row],toBridge?'Qua đường ngang lên Trần Phú':'Ra đường ngang về bến']
 }
 return [[lane,toBridge?streets.tran:streets.bach],toBridge?'Đi tới Trần Phú':'Ra Bạch Đằng về bến']
}

type Box=(x:number,y:number,z:number,w:number,h:number,d:number,color:number)=>void
type Block=(x:number,z:number,w:number,d:number,h:number)=>void
type House=(x:number,z:number,w:number,c:number,floors:number)=>void
export function buildDistrict(scene:T.Scene,box:Box,block:Block,house:House,lantern:(x:number,y:number,z:number)=>void){
 const wood=0x543b2f,stone=0xb99875
 const colors=[0xd8a33f,0xe5ba65,0xc48648,0xe7c985,0xcc9846]
 // A single paved base supports all turning and stopping areas.
 box(-10,-.61,10,54,1.2,23,stone)
 for(const [z,color] of [[2,0xc7b69c],[10.5,0xae9783],[17.5,0xb68a65]]){
  box(-10,.002,z,51,.014,3.7,color)
  for(const side of [-1,1])box(-10,.013,z+side*1.72,51,.01,.065,0xeee0bd)
 }
 for(const x of [streets.chau,streets.le,streets.hoang]){
  box(x,.018,9.5,4,.012,19,0xb29b84)
  for(let i=0;i<19;i++)for(let j=0;j<4;j++){
   const tone=[0xcabcaa,0xbcae9b,0xc4b39a][(i+j*2)%3]
   box(x+j-1.5,.026,i+.5+(j%2)*.4,.98,.008,.98,tone)
  }
 }
 function row(x:number,z:number,w:number,i:number){
  const floors=i%3===1?2:1
  house(x,z,w,colors[i%colors.length],floors)
  // Open shopfronts on the river-facing elevation.
  for(const dx of [-.29,0,.29]){
   box(x+w*dx,1.05,z-2.12,w*.24,2.1,.09,wood)
   box(x+w*dx,1.13,z-2.18,w*.19,1.8,.04,0x342f29)
   for(const side of [-1,1])box(x+w*dx+side*w*.10,1.04,z-2.25,.08,2.08,.21,0x925a36)
   if(floors===2)box(x+w*dx,2.81,z-2.23,1,.11,.32,stone)
   if(floors===2)box(x+w*dx,3.45,z-2.14,.84,1.24,.09,0x48534b)
  }
  box(x,2.29,z-2.32,w,.14,.67,wood)
  lantern(x-w*.32,1.91,z-2.63)
 }
 for(const [left,right,count] of [[-30.37,streets.le-2.5,3],[streets.le+2.5,4.97,4]]){
  const w=(right-left)/count
  for(let i=0;i<count;i++){
   const x=left+(i+.5)*w
   row(x,6.35,w-.02,i)
   row(x,13.9,w-.02,i+2)
  }
 }
 for(const z of [6.35,13.9])row(11.96,z,3.78,3)
 for(let i=0;i<9;i++)row(-32.7+i*5.6,21.98,5.59,i+1)
 // East edge: closed wooden screens set between masonry piers.
 box(-36,1.22,9.4,.45,2.44,21.8,0xc6954a)
 block(-36,9.4,.45,21.8,2.44)
 for(const z of [2,10.5,17.5]){
  for(let i=-4;i<=4;i++)box(-35.72,1.04,z+i*.34,.15,2.08,.31,wood)
  for(const side of [-1,1]){
   box(-35.69,1.21,z+side*1.68,.2,2.42,.22,stone)
   lantern(-35.38,1.95,z+side*1.68)
  }
  box(-35.66,2.17,z,.29,.18,3.6,wood)
 }
 for(let i=0;i<5;i++)house(-39,1+i*4.55,4.4,colors[i],i%2+1)
 box(-36,2.51,9.4,1.35,.23,22,0x8d4d38)
 for(const [x,w] of [[-19,34],[8.1,9]]){
  box(x,.39,-.88,w,.17,.22,wood)
  block(x,-.88,w,.24,.55)
  for(let i=0;i<=w;i++)box(x-w/2+i,.34,-.88,.16,.68,.18,wood)
 }
 const mats=new Map<string,T.MeshBasicMaterial>()
 const plane=new T.PlaneGeometry(2.24,.48)
 function label(name:string,x:number,y:number,z:number,angle:number){
  if(!mats.has(name)){
   const c=document.createElement('canvas'); c.width=512;c.height=112
   const ctx=c.getContext('2d')!
   ctx.fillStyle='#194844';ctx.fillRect(0,0,512,112)
   ctx.strokeStyle='#ebca83';ctx.lineWidth=4;ctx.strokeRect(5,5,502,102)
   ctx.font='bold 46px Arial';ctx.fillStyle='#fff2cf';ctx.textAlign='center'
   ctx.fillText(name,256,72,485)
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   mats.set(name,new T.MeshBasicMaterial({map}))
  }
  const sign=new T.Mesh(plane,mats.get(name))
  sign.position.set(x,y,z);sign.rotation.y=angle;scene.add(sign)
 }
 for(const z of [2,10.5,17.5])label('Hoàng Văn Thụ · Hết tuyến',-35.55,1.5,z,Math.PI/2)
 for(const [x,name] of [[7.5,'Châu Thượng Văn'],[streets.le,'Lê Lợi'],[-33,'Hoàng Văn Thụ']] as const){
  for(const [z,axis] of [[2,'Bạch Đằng'],[10.5,'Nguyễn Thái Học'],[17.5,'Trần Phú']] as const){
   const px=x+2.03,pz=z+(z===2?1.91:-1.9)
   box(px,1.49,pz,.13,2.98,.13,wood);block(px,pz,.13,.13,3)
   for(const side of [-1,1]){
    if(side===1 && x!==streets.hoang)label(x===streets.chau?'Lê Lợi · Hoàng Văn Thụ ↑':'Hoàng Văn Thụ ↑',px+.08,3.18,pz,Math.PI/2)
    label(name,px+side*.08,2.67,pz,side*Math.PI/2)
    label(axis,px,2.13,pz+side*.08,side===1?0:Math.PI)
   }
  }
 }
}
