import {buildDistrict,neighbours,streets} from './district.ts'
import {deckEdges,deckHeight,deckHalfWidth,rampLength} from './route.ts'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const wood=0x694231, dark=0x44352d, stone=0xb9aa91, tile=0x985a42
export function buildWorld(scene:T.Scene){
 const parts:T.BufferGeometry[]=[]
 const blockers:T.Box3[]=[]
 const cameraPieces:T.BufferGeometry[]=[]
 const roofBounds:T.Box3[]=[]
 const foreground:T.BufferGeometry[][]=[]
 const softBounds=new Set<T.Box3>()
 function obstacle(x:number,z:number,w:number,d:number,h:number){blockers.push(new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,h,z+d/2)))}
 let seed=51
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function put(g:T.BufferGeometry,c:number,x:number,y:number,z:number,rx=0,ry=0,rz=0){
   const b=g.index?g.toNonIndexed():g
   b.deleteAttribute('uv')
   const colors=[], color=new T.Color(c)
   for(let i=0;i<b.attributes.position.count;i+=3){
     const v=.96+.07*rand()
     for(let j=0;j<3;j++) colors.push(color.r*v,color.g*v,color.b*v)
   }
   b.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   b.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1)))
   parts.push(b)
 }
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,rx=0,rz=0)=>put(new T.BoxGeometry(w,h,d),c,x,y,z,rx,0,rz)
 function oval(x:number,y:number,z:number,w:number,h:number,d:number,c:number){put(new T.IcosahedronGeometry(1,1).scale(w,h,d),c,x,y,z)}
 function pot(x:number,z:number){
   obstacle(x,z,.76,.76,1.45)
   put(new T.CylinderGeometry(.38,.24,.44,10),0x986b4d,x,.22,z)
   box(x,.85,z,.09,1.04,.09,wood)
   const leaves=parts.length
   for(let j=0;j<8;j++){
     const angle=j*Math.PI/4
     put(new T.SphereGeometry(1,6,4).scale(.35,.085,.14),0x70854c,x+Math.cos(angle)*.22,1.36,z+Math.sin(angle)*.22,0,-angle,-.19)
   }
   cameraPieces.push(...parts.slice(leaves))
 }
 function lantern(x:number,y:number,z:number,c=0xb44229){
   box(x,y+.5,z,.03,.7,.03,dark);oval(x,y,z,.26,.35,.26,c)
   cameraPieces.push(parts[parts.length-1])
   box(x,y-.35,z,.17,.07,.17,0xcd963d);box(x,y-.48,z,.034,.23,.034,0xd39845)
 }
 function house(x:number,z:number,w:number,c:number,floors:number){
   const h=floors*2.15+.65,front=z+2.1
   obstacle(x,z+.09,w,4.38,h)
   box(x,h/2,z,w,h,4.2,c);box(x,.19,front,w,.38,.15,stone)
   for(const dx of [-w*.31,0,w*.31]){
     box(x+dx,1.02,front+.06,w*.22,1.9,.14,dark)
     for(let j=-2;j<=2;j++)box(x+dx+j*w*.034,1.05,front+.16,.045,1.74,.06,wood)
     box(x+dx,1.63,front+.21,w*.235,.09,.1,0xb28356)
     if(floors>1){box(x+dx,3.27,front+.05,1.02,1.48,.12,dark)
       for(const sign of [-1,1])box(x+dx+sign*.62,3.27,front+.12,.25,1.48,.08,0x54604c)}
   }
   for(const side of [-1,1]){
     box(x,h+.47,z+side*1.18,w+.4,.22,2.82,tile,side*.39)
     for(let i=-w/2;i<w/2;i+=.32)box(x+i,h+.59,z+side*1.18,.065,.07,2.82,0xb07956,side*.39)
   }
   box(x,h+.98,z,w+.56,.16,.2,wood)
   box(x,h-.12,front+.05,w+.12,.13,.20,0xe4cc92)
   if(floors>1 && Math.round(x)%3!==0){
     box(x,2.56,front+.35,w*.91,.12,.73,wood)
     box(x,3.05,front+.69,w*.91,.08,.08,dark)
     for(let j=0;j<12;j++)box(x+w*(j/12-.45),2.82,front+.69,.05,.49,.06,wood)
   }
   box(x,2.18,front+.44,w,.14,1.05,wood,.13)
   cameraPieces.push(parts[parts.length-1])
   lantern(x+w*.26,2.06,front+.65)
 }
 function tree(x:number,z:number,h:number){
   obstacle(x,z,.44,.48,h*.86)
   box(x,h*.43,z,.38,h*.86,.4,wood,.05)
   for(let i=0;i<12;i++)oval(x+(rand()-.5)*3.2,h+rand()*1.1,z+(rand()-.5)*2.2,1.3,.9,1.24,[0x657748,0x7e8848,0x849444,0x536e48][i%4])
 }
 // River and stone embankments
 box(0,-.82,-30,140,1.64,13,stone)
 let streetX=-48
 for(let i=0;i<19;i++){
   const width=[4.7,6.4,5.2,7.8,4.9][i%5]
   house(streetX+width/2,-28.8+(i%3)*.35,width-.12,[0xd2a657,0xe4c781,0xc9975d,0xe8b94e,0xd0ae72][i%5],i%4===0?1:2)
   streetX+=width
 }
 for(let i=-6;i<7;i+=3)tree(i*5,-24.9,3.7)
 box(-1.5,-.76,2,44,1.52,6.3,stone)
 box(-6,-.77,16,40,1.54,24,0xc2ac82)


 // At the mouth, the riverside promenade turns inland along the east bank.
 const canalStart=parts.length, canalBlockers=blockers.length
 function quay(z:number){
   box(42.3,-.85,z,41.8,1.7,6,stone)
   if(z<12)box(42.3,-.77,-3.1,41.8,1.54,8.1,stone)
   const edge=z<12?z+3:z-3
   const face=edge+(z<12?.035:-.035)
   for(let row=0;row<4;row++)for(let j=0;j<34;j++){
     const x=22+j*1.18+(row%2)*.5
     box(x,-.18-row*.34,face,1.14,.32,.12,[0x9d9882,0xa8a18a,0x8d8876][(row+j)%3])
   }
 }
 quay(3.8);quay(19.5)
 box(42,-.70,26.5,40,1.40,9,0xb2a389)
 for(let i=0;i<6;i++){
   const x=27+i*5.65
   if(i===3)continue // Street openings at the two bridgeheads.
   const centre=x+(i===2?-1.35:i===4?1.35:0),wall=i<2?-.05:i===2?.2:i===4?.45:1.85
   box(centre,-.72,wall,5.49,1.45,4.36,stone)
   if(i<2){
     box(x,.11,3.26,5.6,.22,2.05,stone)
     box(x,.055,4.52,5.6,.11,.46,0xc6b493)
   }
   house(centre,wall,5.45,[0xd6a956,0xe4bd69,0xc89c54][i%3],i%3===1?1:2)
   if(i<3)continue // Keep the riverside approach open at the canal mouth.
   // The quay frontage is a row of plaster gables with recessed shutters.
   const h=[4.8,4.5,3.35,0,3.6,4.2][i], z=26.6
   const plaster=[0xe4b958,0xdca946,0xe5bd65][i%3]
   obstacle(x,z,5.53,4.8,h)
   box(x,h/2,z,5.53,h,4.8,plaster)
   box(x,.23,z-2.41,5.53,.46,.12,0x817c60)
   const gable=new T.Shape()
   gable.moveTo(-2.765,0);gable.lineTo(2.765,0);gable.lineTo(0,1.26);gable.closePath()
   put(new T.ExtrudeGeometry(gable,{depth:4.8,bevelEnabled:false}),plaster,x,h,z-2.4)
   for(const side of [-1,1]){
     box(x+side*1.47,h+.59,z,3.24,.13,5.08,0x766955,0,-side*.43)
     for(let k=0;k<16;k++)box(x+side*1.47,h+.67,z-2.48+k*.32,3.22,.045,.07,0x887b64,0,-side*.43)
   }
   for(const dx of [-1.55,.02,1.6]){
     box(x+dx,1.18,z-2.42,.95,1.98,.10,0x645037)
     box(x+dx,1.18,z-2.49,.72,1.88,.07,0x453e31)
     if(h>4){
       box(x+dx,3.52,z-2.43,.81,1.24,.12,0x4d4937)
       for(let j=0;j<8;j++)box(x+dx,3.02+j*.14,z-2.51,.72,.055,.06,0x747256)
       box(x+dx,2.86,z-2.48,.98,.08,.22,0xc7a369)
     }
   }
 }
 // Paved streets continue behind both bridgeheads. The steps and tree
 // outside the ochre corner house frame the view from Nguyen Thai Hoc.
 for(const z of [-3.2,25.2]){
   box(42,-.81,z,4.6,1.62,17.5,stone)
   for(const x of (z<0?[37.8,47.3]:[47.3]))house(x,z+(z<0?-4:5),4.8,0xd5a857,2)
 }
 for(let i=0;i<8;i++){
   const x=24.4+i*2.85
   if(x<36 || Math.abs(x-42)<3.8)continue // Leave the opposite landing open.
   pot(x,6.12)
 }
 for(const x of [31,37.35,51]){
   obstacle(x+.1,22.55,.6,.57,2.7)
   const base=new T.Vector3(x,0,22.6)
   const fork=base.clone().add(new T.Vector3(.22,x===31?3.34:2.55,-.12))
   const branch=(a:T.Vector3,b:T.Vector3,r:number,tip:number)=>{
     const dir=b.clone().sub(a),mid=a.clone().lerp(b,.5)
     const geo=new T.CylinderGeometry(tip,r,dir.length(),8)
     geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
     put(geo,0x625448,mid.x,mid.y,mid.z)
   }
   branch(base,fork,.24,.18)
   if(x===31){
     softBounds.add(blockers.at(-1)!)
     foreground.push([parts.at(-1)!])
   }
   for(let j=0;j<7;j++){
     const angle=j*2.4,dx=Math.cos(angle),dz=Math.sin(angle)
     const elbow=fork.clone().add(new T.Vector3(dx*.91,1+j%2*.36,dz*.9))
     const end=elbow.clone().add(new T.Vector3(dx*1.6,.65,dz*1.85))
     branch(fork,elbow,.15,.095);branch(elbow,end,.10,.035)
     const crownStart=parts.length
     for(let k=0;k<11;k++)oval(end.x+(rand()-.5)*2.2,end.y+rand()*.8,end.z+(rand()-.5)*1.9,
       .66+rand()*.55,.32+rand()*.36,.65+rand()*.48,[0x556b42,0x607940,0x74864a,0x4b6140][k%4])
     cameraPieces.push(...parts.slice(crownStart))
   }
 }
 for(const z of [5.5,17.8]){
   const x=z===5.5?49.45:48.25
   // Limewashed wing walls flank the portal. A recessed niche opens toward the canal mouth.
   box(x+.17,.67,z,.24,1.34,2,0xa9685a)
   for(const side of [-1,1])box(x-.09,.68,z+side*.68,.32,1.36,.64,0xc68875)
   box(x-.09,.24,z,.32,.48,.72,0xb07d66)
   box(x-.09,1.17,z,.32,.33,.72,0xc58a79)
   box(x+.035,.75,z,.025,.55,.7,0x84574b)
   box(x-.14,.48,z,.42,.08,.78,0xa99478)
   box(x,1.38,z,.62,.12,2.12,0x96816b)
   for(let j=0;j<12;j++)box(x-.258,.06+(j%3)*.05,z-.89+j*.16,.025,.13,.16,0x93856c)
   box(x,-.76,z,.76,1.54,2.2,stone)
   obstacle(x,z,.64,2.13,1.46)
 }
 // A short crossing at the canal mouth gives the same transverse view as
 // the Street View reference; the playable route continues on the right quay.
 box(27,-.11,11.65,2.2,.22,11.9,stone)
 for(const z of [6.8,16.5])box(27,-.81,z,2.25,1.6,.71,stone)
 for(const x of [25.97,28.03]){
   const start=parts.length
   obstacle(x,11.55,.09,9.65,.85)
   softBounds.add(blockers.at(-1)!)
   box(x,.8,11.55,.09,.1,9.65,0x4c5653)
   for(let z=6.9;z<16.5;z+=.62)box(x,.4,z,.06,.8,.06,0x53605e)
   foreground.push(parts.slice(start))
 }
 box(50.75,-.72,34,42.5,1.4,21,0xb6a888)
 box(68,-.72,14,13,1.4,48,0xb6a888)
 for(let i=3;i<6;i++)house(35+i*5.5,37,5.35,0xdba95c,1+i%2)
 for(let i=0;i<6;i++)tree(60,7+i*3.6,3.8+(i%2))
 // Covered bridge: masonry piers, timber bays, pitched roof and lifted eaves.
 const bridgeStart=parts.length, bridgeBounds=blockers.length
 // Continuous rails finish at the gateposts; keep the entire passage between them clear.
 for(const side of [-1,1]){
   const z=18+side*1.80
   obstacle(32.08,z,19.2,.14,1.21)
   softBounds.add(blockers.at(-1)!)
   // The last bay can fade independently without opening a gap in the physical rail.
   for(const [centre,width,first,last] of [[23.73,2.5,0,5],[32.08,14.2,5,33],[40.43,2.5,33,38]]){
     const start=parts.length
     box(centre,1.14,z,width,.13,.14,wood)
     for(let j=first;j<last;j++)box(22.72+j*.50,.65,z,.09,1.04,.10,wood)
     if(first!==5)foreground.push(parts.slice(start))
   }
 }
 box(32,.0,18,19,.38,3.7,wood)
 for(let i=0;i<9;i++){
   const x=23.6+i*2.12
   if(i%2===0)box(x,-.91,18,1.06,1.86,3.9,0x898573)
   for(const side of [-1,1]){
     const postOffset=1.80
     obstacle(x,18+side*postOffset,.22,.22,3)
     box(x,1.5,18+side*postOffset,.18,3,.18,dark)
     if(i===0||i===8){
       softBounds.add(blockers.at(-1)!)
       foreground.push([parts.at(-1)!])
     }
   }
   box(x,-.1,16.13,2.18,.32,.19,0x87846f)
   box(x,-.1,19.87,2.18,.32,.19,0x87846f)
 }
 // Roof boards close the underside. Overlapping barrel-tile courses follow the
 // same swept section, including the lifted eaves at both bridgeheads.
 const lift=(x:number)=>.42*Math.pow(Math.abs((x-32.08)/9.68),4)
 const roofHeight=(x:number,t:number)=>4.12+lift(x)-1.65*t+.38*t*t
 const roofPoint=(x:number,t:number,side:number,dy=0)=>new T.Vector3(x,roofHeight(x,t)+dy,18+side*2.27*t)
 for(const side of [-1,1]){
   // Camera-only bounds follow the underside and keep the deck walkable.
   for(let j=0;j<10;j++){
     const a=22.4+j*1.938,b=a+1.938
     for(let k=0;k<5;k++){
       const t=k/5,u=(k+1)/5
       roofBounds.push(new T.Box3().setFromPoints([
         roofPoint(a,t,side,.14),roofPoint(b,t,side,.14),
         roofPoint(a,u,side,-.28),roofPoint(b,u,side,-.28),
         roofPoint((a+b)/2,u,side,-.28),
       ]))
     }
   }
   for(let j=0;j<76;j++){
     const x=22.4+j*.255, next=x+.255
     for(let k=0;k<5;k++){
       const t=k/5,u=(k+1)/5
       board(roofPoint(x,t,side,-.13),roofPoint(next,t,side,-.13),
         roofPoint(next,u,side,-.13),roofPoint(x,u,side,-.13),0x574439)
       const lip=.025
       board(roofPoint(x,t,side),roofPoint(next,t,side),
         roofPoint(next,u,side,lip),roofPoint(x,u,side,lip),[0x776d60,0x827567,0x70685d][(j+k)%3])
       spar(roofPoint(x,t,side,.045),roofPoint(x,u,side,.07),.057,0x968775)
     }
     board(roofPoint(x,1,side),roofPoint(next,1,side),roofPoint(next,1,side,-.14),roofPoint(x,1,side,-.14),0x655448)
   }
   for(let i=0;i<9;i++){
     const x=23.6+i*2.12
     spar(roofPoint(x,.02,side,-.2),roofPoint(x,.99,side,-.17),.10,wood)
     box(x,2.9,18+side*1.54,2.16,.22,.22,dark)
   }
 }
 for(let j=0;j<38;j++){
   const x=22.4+j*.51
   spar(roofPoint(x,0,1,.13),roofPoint(x+.51,0,1,.13),.15,0x8d8677)
 }
 for(const sign of [-1,1]){
   const end=32.08+sign*9.60
   for(const side of [-1,1]){
     const top=roofPoint(end,0,side,-.12),eave=roofPoint(end,1,side,-.12)
     board(top,eave,new T.Vector3(end,eave.y,18),top,0x59463a)
     spar(top,eave,.10,0x958470)
     box(end,1.5,18+side*1.80,.20,3,.22,wood)
     obstacle(end,18+side*1.80,.22,.23,3)
     softBounds.add(blockers.at(-1)!)
     foreground.push([parts.at(-1)!])
   }
   box(end,2.84,18,.26,.24,3.38,0x784832)
   box(end,2.72,18,.3,.33,1.12,0x886139)
   const finial=new T.CatmullRomCurve3([
     new T.Vector3(end-sign*.85,roofHeight(end-sign*.85,0)+.16,18),
     new T.Vector3(end-sign*.18,roofHeight(end,0)+.25,18),
     new T.Vector3(end+sign*.16,roofHeight(end,0)+.56,18),
     new T.Vector3(end+sign*.06,roofHeight(end,0)+.69,18)])
   put(new T.TubeGeometry(finial,12,.08,7,false),0x827e6b,0,0,0)
 }
 for(const z of [16.18,19.82]){
   for(let i=0;i<4;i++){
     const center=25.72+i*4.24
     for(let j=0;j<9;j++){
       const angle=(j+.5)*Math.PI/9
       box(center+Math.cos(angle)*1.64,-1.0+Math.sin(angle)*1.12,z,.66,.32,.48,0x928c73,0,angle-Math.PI/2)
     }
   }
 }
 const pivot=new T.Vector3(23,0,18)
 const bridgeTransform=new T.Matrix4().makeTranslation(42,0,18)
   .multiply(new T.Matrix4().makeRotationY(Math.PI/2))
   .multiply(new T.Matrix4().makeScale(.72,1,.92))
   .multiply(new T.Matrix4().makeTranslation(-pivot.x,0,-pivot.z))
 for(const piece of parts.slice(bridgeStart))piece.applyMatrix4(bridgeTransform)
 for(const bounds of blockers.slice(bridgeBounds))bounds.applyMatrix4(bridgeTransform)
 const sign=document.createElement('canvas')
 sign.width=512;sign.height=128
 const ink=sign.getContext('2d')!
 ink.fillStyle='#67412f';ink.fillRect(0,0,512,128)
 ink.strokeStyle='#d1a462';ink.lineWidth=4;ink.strokeRect(10,10,492,108)
 ink.fillStyle='#ffe1a3';ink.font='700 76px system-ui';ink.textAlign='center';ink.textBaseline='middle'
 ink.fillText('Chùa Cầu',256,66)
 const signTexture=new T.CanvasTexture(sign)
 signTexture.colorSpace=T.SRGBColorSpace
 const signMaterial=new T.MeshBasicMaterial({map:signTexture})
 const plaqueGeometry=new T.PlaneGeometry(1.82,.40)
 const plaques:T.Box3[]=[]
 const gateSigns:T.Mesh[]=[]
 for(const end of [-1,1])for(const face of [-1,1]){
   const plaque=new T.Mesh(plaqueGeometry,signMaterial)
   plaque.position.set(32.08+end*9.60+face*.27,2.68,18)
   plaque.rotation.y=face*Math.PI/2
   plaque.applyMatrix4(bridgeTransform)
   plaque.applyMatrix4(new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(38,0,-25))
   scene.add(plaque)
   gateSigns.push(plaque)
   plaques.push(new T.Box3().setFromObject(plaque))
 }
 // Rotate both scenery and camera colliders around the mouth crossing.
 const canalTransform=new T.Matrix4().makeRotationY(-Math.PI/2)
 canalTransform.setPosition(38,0,-25)
 for(const piece of parts.slice(canalStart))piece.applyMatrix4(canalTransform)
 for(const bounds of blockers.slice(canalBlockers))bounds.applyMatrix4(canalTransform)
 for(const [index,edge] of deckEdges.entries()){
   const outer=edge+(index===0?-rampLength:rampLength)
   const left=Math.min(edge,outer),right=Math.max(edge,outer)
   const corner=(x:number,z:number)=>new T.Vector3(x,x===edge?deckHeight:0,17+z)
   board(corner(left,-deckHalfWidth),corner(left,deckHalfWidth),corner(right,deckHalfWidth),corner(right,-deckHalfWidth),stone)
 }
 // The rendered quay must support the entire east approach, including feet at the edge.
 box(20.5,-.76,14.12,2.9,1.52,2.5,stone)
 for(let i=0;i<7;i++)box(18.46,.042,12.9+i*.64,.78,.012,.59,0xe0c998)
 for(let i=0;i<4;i++)box(19.15+i*.64,.042,14.1,.59,.012,.78,0xe0c998)
 // Paved turn and the entrance share a continuous stone base.
 box(19.22,-.78,17,.86,1.56,deckHalfWidth*2,stone)
 box(33.74,-.78,17,.86,1.56,deckHalfWidth*2,stone)
 // Low ochre quay wall screens the canal at the turn. Its end opens the view upstream.
 box(20.9,1.24,5.53,.38,2.48,1.36,0xcaa353)
 box(20.9,2.54,5.53,.49,.12,1.46,0x86715b)
 obstacle(20.9,5.53,.49,1.46,2.6)
 // The return along the quay screens the deck until the walker clears it.
 box(20.49,1.45,5.85,.95,2.9,.32,0xcaa353)
 box(20.49,2.96,5.85,1.02,.12,.40,0x86715b)
 obstacle(20.49,5.85,1.02,.40,3.02)
 // Recess the pots onto their own masonry ledge outside the walking lane.
 box(31.06,-.71,7,1,1.45,7.58,stone)
 for(const z of [3.8,5.4,7,8.6,10.2]){
  const start=parts.length,leafStart=cameraPieces.length
  pot(31.02,z)
  softBounds.add(blockers.at(-1)!)
  cameraPieces.length=leafStart
  foreground.push(parts.slice(start))
 }
 // Mark the two closed sides of the recessed corner off Tran Phu.
 for(const [x,z,w,d] of [[15.74,20.1,.12,2.2],[16,21.26,.64,.12]]){
   box(x,.32,z,w,.64,d,stone)
   box(x,.68,z,w+.05,.09,d+.05,dark)
 }
 // The inner blocks can be between the lens and the walker. Their
 // walls must still block walking and conversations when cut away.
 const streetWalls:T.Box3[]=[]
 const facades=new Set<T.BufferGeometry[]>()
 const updateSigns=buildDistrict(scene,box,obstacle,(x,z,w,c,n)=>{
   const start=parts.length,firstPiece=cameraPieces.length
   house(x,z,w,c,n)
   // The front edge of the projecting door posts is 2.25 + .21/2 from centre.
   if(x>-36&&z>streets.tran)cameraPieces.push(new T.BoxGeometry(w,2.1,.26).translate(x,1.05,z-2.225))
   return ()=>{
     if(z>streets.tran)return
     const wall=blockers.at(-1)!
     const solid=wall.clone()
     solid.min.z=z-2.355
     streetWalls.push(solid)
     softBounds.add(wall)
     cameraPieces.length=firstPiece
     const facade=parts.slice(start)
     facades.add(facade)
     foreground.push(facade)
   }
 },lantern,(x,z)=>{
   box(x,1.11,z,.13,2.22,.13,0x543b2f)
   obstacle(x,z,.13,.13,2.22)
   softBounds.add(blockers.at(-1)!)
   foreground.push([parts.at(-1)!])
 })
 // Keep the continuous Bach Dang walking barriers low. Fade just the bays
 // between the lens and the player's feet instead of swinging the camera.
 for(const [x,width] of [[-19,34],[8.1,9]]){
   obstacle(x,-.88,width,.24,.55)
   const left=x-width/2
   for(let i=0;i<width;i+=3){
     const start=parts.length,end=Math.min(i+3,width)
     box(left+(i+end)/2,.39,-.88,end-i,.17,.22,0x543b2f)
     // Share the boundary post with the preceding bay.
     for(let j=i===0?0:i+1;j<=end;j++)box(left+j,.34,-.88,.16,.68,.18,0x543b2f)
     foreground.push(parts.slice(start))
   }
 }
 // Keep the corner steps on the storefront, not across the through alley.
 for(let i=0;i<3;i++)box(12.14,.06+i*.12,3.87+i*.1,2.68-i*.24,.12,.64-i*.2,0xaaa494)
 obstacle(12.14,3.87,2.68,.64,.36)
 // Paving leads into the centre of each portal from the adjoining quay.
 for(const x of [17.65,35.3]){
   for(let i=-2;i<=2;i++)box(x+i*.47,.04,17,.43,.01,2.35,0xb8aa95)
 }
 tree(-19,3.76,3.55);tree(-8,3.76,3.85)
 // Open clinker hull, built in transverse stations from stern to bow.
 const boatX=1.65, boatZ=-5.1
 for(let i=0;i<9;i++)box(-1.45+i*.29,-.31,-1.63,.28,.16,1.10,0x886345)
 for(const x of [-1.48,.91])put(new T.CylinderGeometry(.11,.14,1.7,8),wood,x,-.64,-2.08)
 const stations=[-1,-.88,-.63,-.32,0,.32,.63,.88,1]
 const planks=[0x563928,0x80543a,0x996545,0x623e2d]
 function hullPoint(t:number,level:number,side:number){
   const beam=.88*(1-Math.pow(Math.abs(t),2.7))+.035
   const sheer=.48*Math.pow(Math.abs(t),3)
   return new T.Vector3(boatX+3.25*t,-1.46+sheer+level*.21,boatZ+side*beam*(.50+level*.17))
 }
 function board(a:T.Vector3,b:T.Vector3,c:T.Vector3,d:T.Vector3,color:number){
   const geom=new T.BufferGeometry().setFromPoints([a,b,c,a,c,d,c,b,a,d,c,a])
   geom.computeVertexNormals();put(geom,color,0,0,0)
 }
 function spar(a:T.Vector3,b:T.Vector3,r:number,color:number){
   const delta=b.clone().sub(a),centre=a.clone().lerp(b,.5)
   const geom=new T.CylinderGeometry(r,r,delta.length(),7)
   geom.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()))
   put(geom,color,centre.x,centre.y,centre.z)
 }
 for(let i=1;i<stations.length;i++){
   const t=stations[i-1],u=stations[i]
   for(const side of [-1,1]){
     for(let k=0;k<3;k++)board(hullPoint(t,k,side),hullPoint(u,k,side),hullPoint(u,k+1,side),hullPoint(t,k+1,side),planks[k])
     spar(hullPoint(t,3,side),hullPoint(u,3,side),.065,planks[3])
   }
   board(hullPoint(t,1.55,-1),hullPoint(u,1.55,-1),hullPoint(u,1.55,1),hullPoint(t,1.55,1),wood)
 }
 for(const t of [-.61,-.21,.23,.61]){
   const edge=hullPoint(t,2,1)
   box(edge.x,edge.y+.025,boatZ,.24,.085,(edge.z-boatZ)*2,0xb08152)
 }
 // Standing board and paddle share the ferryman's position.
 box(boatX,-.83,boatZ,.78,.09,1.15,0x9d704a)
 spar(new T.Vector3(boatX+.31,.59,boatZ),new T.Vector3(boatX+1.18,-1.02,boatZ+.74),.04,0x805536)
 put(new T.SphereGeometry(1,8,5).scale(.115,.37,.055),0x976544,boatX+1.26,-1.16,boatZ+.8,-.37,0,.44)
 // Static neighbours share the street's occlusion treatment and never push the camera.
 for(const role of ['seller','maker'] as const){
   const [x,z]=neighbours[role],start=parts.length
   const stall=x-.69
   if(role==='seller'){
     box(stall,.38,z,.56,.76,.44,wood)
     box(stall,.78,z,.68,.07,.54,0xb27440)
     for(const dx of [-.16,.16]){
       put(new T.CylinderGeometry(.14,.08,.11,12),0xffefcd,stall+dx,.87,z)
       put(new T.CylinderGeometry(.12,.12,.012,12),0x983e27,stall+dx,.93,z)
     }
   }else{
     box(stall,1.24,z,.065,2.48,.065,wood)
     box(stall,2.45,z,.90,.07,.08,wood)
     for(const dx of [-.24,.24])lantern(stall+dx,1.99,z,0xd43118)
   }
   obstacle(stall,z,.57,.42,role==='seller'?.95:2.48)
   // A counter blocks a handoff even when the two faces can see over it.
   const counter=blockers.at(-1)!.clone()
   counter.max.y=2.48
   streetWalls.push(counter)
   softBounds.add(blockers.at(-1)!)
   foreground.push(parts.slice(start))
   const actorStart=parts.length
   const {group}=person(false,role)
   group.position.set(x,.02,z);group.rotation.y=-.36
   group.updateMatrixWorld()
   group.traverse(node=>{
     if(node instanceof T.Mesh)put(node.geometry.applyMatrix4(node.matrixWorld),node.material.color.getHex(),0,0,0)
   })
   foreground.push(parts.slice(actorStart))
   obstacle(x,z,.46,.34,1.85)
   softBounds.add(blockers.at(-1)!)
 }
 const cameraBounds=blockers.filter(b=>!softBounds.has(b)).concat(roofBounds.map(bounds=>bounds.applyMatrix4(bridgeTransform).applyMatrix4(canalTransform)))
 // Keep the lens inside the rails even when the eye ray clears the top bar.
 for(const rail of blockers.slice(bridgeBounds,bridgeBounds+2)){
   const screen=rail.clone()
   screen.min.x+=2.5*.72
   screen.max.x-=2.5*.72
   screen.max.y=2.5
   cameraBounds.push(screen)
 }
 for(const piece of cameraPieces){
   piece.computeBoundingBox()
   cameraBounds.push(piece.boundingBox!.clone())
 }
 // Keep the physical barriers. Only fade the foreground objects on the sightline.
 const separate=new Set(foreground.flat())
 const masks=foreground.map(group=>{
   const g=mergeGeometries(group)!
   g.computeBoundingBox()
   const material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,transparent:true})
   const item=new T.Mesh(g,material)
   item.castShadow=item.receiveShadow=true
   scene.add(item)
   const facade=facades.has(group)
   return {bounds:g.boundingBox!.clone().expandByScalar(facade ? .08 : .24),material,facade}
 })
 const ray=new T.Ray(),hit=new T.Vector3()
 const sightBounds=cameraBounds.concat(streetWalls)
 function clearSight(p:T.Vector3,x:number,z:number){
   ray.origin.set(p.x,p.y+1.5,p.z)
   ray.direction.set(x-p.x,0,z-p.z)
   const length=ray.direction.lengthSq()
   ray.direction.normalize()
   return !sightBounds.some(box=>ray.intersectBox(box,hit)&&hit.distanceToSquared(ray.origin)<length)
 }
 const projection=new T.Matrix4(),screen=new T.Box3()
 function updateVisibility(camera:T.Camera,p:T.Vector3,first:boolean){
   updateSigns(p,camera,first)
   projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   for(const [i,sign] of gateSigns.entries()){
     screen.copy(plaques[i]).applyMatrix4(projection)
     sign.visible=screen.min.z> -1 && screen.max.z<1 && screen.min.x> -1 && screen.max.x<1 && screen.min.y> -1 && screen.max.y<.99
   }
   for(const {bounds,material,facade} of masks){
     let blocked=false
     if(!first)for(const y of [.06,.75,1.6]){
       ray.origin.copy(camera.position)
       ray.direction.copy(p).sub(ray.origin);ray.direction.y+=y
       const distance=ray.direction.length()
       ray.direction.normalize()
       if(bounds.containsPoint(ray.origin) || (ray.intersectBox(bounds,hit) && hit.distanceTo(ray.origin)<distance-(facade ? .6 : 0))){
         blocked=true;break
       }
     }
     material.opacity=blocked ? (facade ? 0 : .09) : 1
     material.depthWrite=!blocked
   }
 }
 const geometry=mergeGeometries(parts.filter(g=>!separate.has(g)))!
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}))
 mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);parts.forEach(g=>g.dispose())
 return {blockers,cameraBounds,updateVisibility,plaques,clearSight}
}

export function person(boatman=false,role?:keyof typeof neighbours){
 const group=new T.Group(), legs:T.Group[]=[]
 function limb(parent:T.Group,g:T.BufferGeometry,c:number,x:number,y:number,z:number){
   const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:true}));mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 const skin=0xc88f64, shirt=role==='seller'?0x85486b:role==='maker'?0x275565:boatman?0x9c8062:0xe8d9ac
 for(const s of [-1,1]){
   const leg=new T.Group();leg.position.set(s*.15,.77,s*.045);group.add(leg);legs.push(leg)
   limb(leg,new T.CylinderGeometry(.115,.09,.62,7),boatman?0x53443b:0x376963,0,-.29,0)
   limb(leg,new T.BoxGeometry(.19,.12,.31),dark,0,-.66,-.045)
   const arm=limb(group,new T.CapsuleGeometry(.075,.41,2,6),skin,s*.275,1.03,0);arm.rotation.z=s*.07
   if(role && s===1){arm.rotation.x=.72;arm.position.z=-.15}
   limb(group,new T.CylinderGeometry(.105,.1,.24,7),shirt,s*.26,1.22,0)
 }
 limb(group,new T.CylinderGeometry(.22,.25,.63,8),shirt,0,1.06,0)
 limb(group,new T.SphereGeometry(.195,10,9),skin,0,1.58,0)
 if(role==='seller'){
   limb(group,new T.ConeGeometry(.46,.27,18),0xeac482,0,1.81,0)
   limb(group,new T.CylinderGeometry(.31,.23,.54,10),shirt,0,.66,0)
   limb(group,new T.CylinderGeometry(.18,.09,.13,12),0xffefcd,.27,.91,-.36)
   limb(group,new T.CylinderGeometry(.16,.16,.01,12),0x963821,.27,.98,-.36)
 }else if(role==='maker'){
   limb(group,new T.SphereGeometry(.205,10,7),dark,0,1.68,.025)
   limb(group,new T.BoxGeometry(.38,.57,.06),wood,0,1,-.225)
   limb(group,new T.CylinderGeometry(.06,.06,.59,8),0xf3b142,.28,.6,-.36)
   limb(group,new T.SphereGeometry(.19,10,6).scale(1,1.25,1),0xd44124,.28,.6,-.36)
 }else if(boatman)limb(group,new T.ConeGeometry(.4,.26,18),0xdbb574,0,1.81,0)
 else{limb(group,new T.SphereGeometry(.21,10,8),0x3b302c,0,1.66,.025);limb(group,new T.BoxGeometry(.32,.41,.18),0x9c5b38,0,1.09,.22)}
 return {group,legs}
}
