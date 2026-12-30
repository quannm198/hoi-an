import * as T from 'three'

// Existing world axes: east is -X, inland is +Z.
export const streets={chau:7.5,le:-15.2,hoang:-33,bach:2,nguyen:10.5,tran:17.5}
export const neighbours={seller:[6.05,3.8],maker:[6.05,19.05]} as const
export const anchors={
 lantern:[6.05,17.5], assembly:[-22,18.9], oldHouse:[-5,9.3], lookout:[9,1]
} as const

const connectors=[[streets.chau,'Châu Thượng Văn'],[streets.le,'Lê Lợi'],[streets.hoang,'Hoàng Văn Thụ']] as const
const axes=[[streets.bach,'Bạch Đằng'],[streets.nguyen,'Nguyễn Thái Học'],[streets.tran,'Trần Phú']] as const

// Share both boundaries with the HUD, including the approach to each junction.
function atJunction(x:number,z:number,cx:number,cz:number){
 return z<=19.5 && Math.abs(x-cx)<=3 && Math.abs(z-cz)<=2.5
}

export function districtName(x:number,z:number){
 if(x>15.8 || z>19.5)return
 if(Math.hypot(x-1,z+.8)<2.55)return 'Bến sông'
 for(const [cx,cross] of connectors)for(const [cz,axis] of axes){
  if(atJunction(x,z,cx,cz))return axis+' · '+cross
 }
 const cross=x<=-30.5?'Hoàng Văn Thụ':Math.abs(x-streets.le)<2.45?'Lê Lợi':Math.abs(x-streets.chau)<2.45?'Châu Thượng Văn':''
 const axis=z<4.3?'Bạch Đằng':z<11.9?'Nguyễn Thái Học':'Trần Phú'
 const middle=z>=4.3 && z<8.5 || z>=11.9 && z<16
 return middle && cross?cross:axis
}

type Box=(x:number,y:number,z:number,w:number,h:number,d:number,color:number)=>void
type Block=(x:number,z:number,w:number,d:number,h:number)=>void
type House=(x:number,z:number,w:number,c:number,floors:number)=>void
export function buildDistrict(scene:T.Scene,box:Box,block:Block,house:House,lantern:(x:number,y:number,z:number)=>void,post:(x:number,z:number)=>void){
 const wood=0x543b2f,stone=0xb99875
 const colors=[0xd8a33f,0xe5ba65,0xc48648,0xe7c985,0xcc9846]
 // A single paved base supports all turning and stopping areas.
 box(-10,-.61,10,54,1.2,23,stone)
 for(const [z,color] of [[2,0xc7b69c],[10.5,0xae9783],[17.5,0xb68a65]]){
  box(-10,.002,z,51,.014,3.7,color)
  if(z>2)for(let j=0;j<4;j++)for(let i=0;i<51;i++){
   const shade=[0xb9aa92,0xc6b69c,0xbbaa95,0xbeaf99][(i+3*j)%4]
   box(i-35+(j%2)*.4,.013,z+(j-1.5)*.87,.983,.006,.854,shade)
  }
 }
 for(const x of [streets.chau,streets.le,streets.hoang]){
  box(x,.018,9.5,4,.012,19,0x676e68)
  for(let i=0;i<19;i++)for(let j=0;j<4;j++){
   const tone=[0xa8afab,0x8e9998,0xc0c3b8][(i+j*2)%3]
   box(x+j-1.5,.026,i+.5+(j%2)*.4,.95,.008,.95,tone)
  }
 }
 function row(x:number,z:number,w:number,i:number){
  const floors=i%3===1?2:1
  house(x,z,w,colors[i%colors.length],floors)
  // Open shopfronts on the river-facing elevation.
  for(const dx of [-.29,0,.29]){
   box(x+w*dx,1.05,z-2.12,w*.24,2.1,.09,wood)
   box(x+w*dx,1.13,z-2.18,w*.19,1.8,.04,0x342f29)
   for(let j=-2;j<=2;j++)box(x+w*dx+j*w*.034,1.38,z-2.225,.05,1.15,.08,0x996540)
   box(x+w*dx,.72,z-2.235,w*.21,.12,.12,0xd6a567)
   box(x+w*dx,.38,z-2.22,w*.17,.49,.1,0x795039)
   for(const side of [-1,1])box(x+w*dx+side*w*.10,1.04,z-2.25,.08,2.08,.21,0x925a36)
   if(floors===2)for(let j=-2;j<=2;j++)box(x+w*dx,3.45+j*.2,z-2.22,.82,.07,.12,0x76846c)
   if(floors===2)box(x+w*dx,2.81,z-2.23,1,.11,.32,stone)
   if(floors===2)box(x+w*dx,3.45,z-2.14,.84,1.24,.09,0x48534b)
  }
  box(x,2.29,z-2.32,w,.14,.67,wood)
  lantern(x,2.05,z-2.46)
 }
 for(const [left,right,count] of [[-30.37,streets.le-2.5,3],[streets.le+2.5,4.97,4]]){
  const w=(right-left)/count
  for(let i=0;i<count;i++){
   const x=left+(i+.5)*w
   row(x,6.35,w-.02,i)
   row(x,13.9,w-.02,i+2)
  }
 }
 for(const z of [6.35,13.9])row(12.14,z,3.42,3)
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

 const signs: {x:number,z:number,anchor:T.Vector3,face:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>,canvas:HTMLCanvasElement}[]=[]
 const plane=new T.PlaneGeometry(2.24,.88)
 for(const [x,cross] of connectors){
  for(const [z,axis] of axes){
   const gate=x===streets.hoang
   const px=gate?-35.29:x+(x===streets.le?-2.3:z===2?1.32:2.03)
   const pz=gate?z:z+(z===2 || (z===10.5 && x===streets.chau)?1.68:-1.68)
   if(!gate)post(px,pz)
   const c=document.createElement('canvas')
   c.className='street-board';c.width=560;c.height=220;c.hidden=true
   const ctx=c.getContext('2d')!
   ctx.fillStyle='#194844';ctx.fillRect(0,0,560,220)
   ctx.strokeStyle='#ebca83';ctx.lineWidth=5;ctx.strokeRect(6,6,548,208)
   ctx.font='bold 47px Arial';ctx.fillStyle='#fff2cf';ctx.textAlign='center'
   const end=gate && z===streets.bach
   ctx.fillText(axis,280,end?67:91,522)
   ctx.fillText(cross,280,end?130:165,522)
   if(end){ctx.fillStyle='#ebca83';ctx.font='bold 39px Arial';ctx.fillText('Hết tuyến',280,188)}
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,depthTest:false})
   const anchor=new T.Vector3(px,gate?2.37:1.94,pz)
   const face=new T.Mesh(plane,material)
   face.renderOrder=10;face.visible=false;scene.add(face)
   signs.push({x,z,anchor,face,canvas:c})
  }
 }
 // Use the same printed canvas in the safe area if a face would be clipped,
 // viewed edge-on, or hidden behind the camera at the junction.
 const point=new T.Vector3()
 return (p:T.Vector3,camera:T.Camera,first:boolean)=>{
  camera.updateMatrixWorld()
  for(const {x,z,anchor,face,canvas} of signs){
   const active=atJunction(p.x,p.z,x,z)
   face.visible=false
   if(!active){canvas.hidden=true;continue}
   const w=innerWidth,h=innerHeight
   const hud=document.getElementById('hud')!
   const top=w<=650?150:Math.max(document.getElementById('place')!.getBoundingClientRect().bottom,
     hud.querySelector('.tools')!.getBoundingClientRect().bottom)+10
   const bottom=Math.min(h-110,hud.querySelector('#qa-position')?.getBoundingClientRect().top??h)
   let head=h,left=w,right=0
   if(!first)for(const dx of [-.4,.4])for(const dz of [-.4,.4])for(const y of [0,1.92]){
    point.set(p.x+dx,p.y+y,p.z+dz).project(camera)
    head=Math.min(head,(1-point.y)*h/2-6)
    left=Math.min(left,(1+point.x)*w/2-6)
    right=Math.max(right,(1+point.x)*w/2+6)
   }
   // A single billboard presents the same upright lettering on either approach.
   // Allow a shift only while the post still meets the board.
   point.copy(anchor).applyMatrix4(camera.matrixWorldInverse)
   const depth=-point.z
   if(depth>.85){
    const units=2*depth/(h*camera.projectionMatrix.elements[5])
    const width=T.MathUtils.clamp(2.24/units,166,222)
    const height=width*plane.parameters.height/plane.parameters.width
    const u=w/2+point.x/units,v=h/2-point.y/units
    const cx=T.MathUtils.clamp(u,8+width/2,w-8-width/2)
    const cy=T.MathUtils.clamp(v,top+height/2,bottom-8-height/2)
    const marker=hud.querySelector('#wayfinder:not([hidden])')?.getBoundingClientRect()
    const clearMarker=!marker || cx+width/2<marker.left || cx-width/2>marker.right ||
      cy+height/2<marker.top || cy-height/2>marker.bottom
    const clear=clearMarker && (cy+height/2<head || cx+width/2<left || cx-width/2>right)
    if(clear && cy-height/2>=top && cy+height/2<bottom &&
       Math.abs(cx-u)<width*.46 && Math.abs(cy-v)<height*.48){
     // Move just in front of the post, maintaining the projected size.
     const scale=units*(depth-.14)/depth
     face.position.set((cx-w/2)*scale,(h/2-cy)*scale,.14-depth).applyMatrix4(camera.matrixWorld)
     face.quaternion.copy(camera.quaternion)
     face.scale.setScalar(scale*width/plane.parameters.width)
     face.visible=true
    }
   }
   canvas.hidden=face.visible
   if(!canvas.hidden && !canvas.parentElement)hud.append(canvas)
  }
 }
}
