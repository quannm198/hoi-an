import * as T from 'three'

// The dial turns with the avatar. Its needle points along the same walkable step
// as the keyboard hint, including when the camera is looking over a shoulder.
export function makeCompass(plaques:T.Box3[]=[],talk?:HTMLElement){
 const group=new T.Group(),dial=new T.Group(),needle=new T.Group()
 group.name='wayfinder'
 group.add(dial);dial.add(needle)
 function piece(parent:T.Group,geometry:T.BufferGeometry,color:number,y:number,order:number){
  const material=new T.MeshBasicMaterial({color,transparent:true,depthTest:false,depthWrite:false,fog:false})
  const mesh=new T.Mesh(geometry,material)
  mesh.renderOrder=40+order;mesh.position.y=y;parent.add(mesh)
  return mesh
 }
 piece(dial,new T.CylinderGeometry(.86,.80,.19,24),0x102d2c,0,0)
 piece(dial,new T.CylinderGeometry(.78,.81,.07,24),0x28706b,.11,1)
 piece(dial,new T.BoxGeometry(.36,.09,.49),0x102d2c,.38,6).position.z=-.93
 piece(dial,new T.BoxGeometry(.24,.10,.35),0xfffdf3,.41,7).position.z=-.93
 const shape=new T.Shape()
 shape.moveTo(0,.94);shape.lineTo(-.57,-.63);shape.lineTo(0,-.38);shape.lineTo(.57,-.63);shape.closePath()
 const face=new T.ExtrudeGeometry(shape,{depth:.12,bevelSegments:1,bevelThickness:.04,bevelSize:.045})
 face.rotateX(-Math.PI/2)
 piece(needle,face,0x9c4a19,.18,3)
 piece(needle,new T.ShapeGeometry(shape).rotateX(-Math.PI/2),0xffd45a,.35,4)
 const bevel=new T.Shape([new T.Vector2(0,.94),new T.Vector2(-.57,-.63),new T.Vector2(0,-.38)])
 piece(needle,new T.ShapeGeometry(bevel).rotateX(-Math.PI/2),0xfff3b0,.36,5)

 const point=new T.Vector3(),projection=new T.Matrix4(),bounds=new T.Box3()
 function update(camera:T.PerspectiveCamera,player:T.Group,step:{dx:number,dz:number},bearing:number,marker:HTMLElement,tip:HTMLElement,compact:boolean,shoulder=0,junction=false){
  group.visible=!marker.hidden
  if(!group.visible)return
  const facing=player.visible?player.rotation.y:bearing
  const turn=Math.atan2(-step.dx,-step.dz)-facing
  group.quaternion.copy(camera.quaternion).multiply(tilt)
  dial.rotation.y=facing-bearing
  needle.rotation.y=turn
  const w=innerWidth,h=innerHeight
  const unit=2/(h*camera.projectionMatrix.elements[5])
  // At the shoulder angle, stay over the left side of the hair, clear of the roof tip.
 const radius=compact?13:Math.min(21,h*.041)
  const depth=-point.copy(player.position).setY(player.position.y+1.88).applyMatrix4(camera.matrixWorldInverse).z
  const scale=radius*unit*depth
  group.position.copy(player.position)
  group.position.y+=1.88+scale*1.17
  group.position.addScaledVector(point.setFromMatrixColumn(camera.matrixWorld,0),-.17*shoulder)
  group.scale.setScalar(scale)
  point.copy(group.position).project(camera)
  let x=(1+point.x)*w/2,y=(1-point.y)*h/2
  if(player.visible&&depth>0){
   projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   for(const plaque of plaques){
    bounds.copy(plaque).applyMatrix4(projection)
    if(bounds.min.z<=-1||bounds.max.z>=1)continue
    const left=(1+bounds.min.x)*w/2-25,right=(1+bounds.max.x)*w/2+25
    if(x<=left||x>=right||y<(1-bounds.max.y)*h/2-23||y>(1-bounds.min.y)*h/2+23)continue
    const side=x-left<right-x?left:right
    // A close-up plaque can span the screen. Dock instead of floating far from the player.
    if(Math.abs(side-x)>.26/(unit*depth)+radius){y=-1;break}
    x=side
    group.position.set(2*x/w-1,point.y,point.z).unproject(camera)
   }
  }
  // At eye level (or when the head is off screen) dock beside the route text.
  const underBoard=junction&&w<=650&&h>w&&y<84&&(x+23>w-8-Math.min(.42*w,138)||x-23<152)
  if(!player.visible||depth<=0||underBoard||y<radius+3||x<radius||x>w-radius){
   const box=tip.getBoundingClientRect()
   x=(box.left+box.right)/2;y=box.top-radius-7
   if(talk&&!talk.hidden){
    const button=talk.getBoundingClientRect()
    if(y-23<button.bottom&&x+23>button.left&&x-23<button.right)y=button.bottom+24
    if(y+23>box.top){x=button.left-25;y=box.top-radius-7}
   }
   group.position.set(2*x/w-1,1-2*y/h,0).unproject(camera)
   group.scale.setScalar(radius*unit*(-point.copy(group.position).applyMatrix4(camera.matrixWorldInverse).z))
  }
  // Only reserve the footprint for street labels. All visible geometry is WebGL.
  marker.style.left=Math.round(x)+'px';marker.style.top=Math.round(y)+'px'
 }
 return {group,update}
}
const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),1.02)
