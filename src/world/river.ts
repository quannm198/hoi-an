import * as T from 'three'

import {Reflector} from 'three/addons/objects/Reflector.js'

// Both waterways share one horizontal reflection pass. Banks and streets
// above the plane mask it, so their silhouettes come from the actual meshes.
export function dressRiver(scene:T.Scene){
 const surface=new Reflector(new T.PlaneGeometry(175,145),{textureWidth:384,textureHeight:256,multisample:0,clipBias:.002})
 surface.rotation.x=-Math.PI/2
 surface.position.set(0,-1.22,0)
 const water=surface.material as T.ShaderMaterial
 water.uniforms.time={value:0}
 water.vertexShader='varying vec2 waterPoint;\n'+water.vertexShader.replace('vUv =','waterPoint=position.xy; vUv =')
 water.fragmentShader='uniform float time; varying vec2 waterPoint;\n'+water.fragmentShader.replace(
   'vec4 base = texture2DProj( tDiffuse, vUv );',
   `vec2 uv=vUv.xy/vUv.w;
    vec2 flow=waterPoint-vec2(time*.67,time*.08);
    float wave=sin(flow.y*5.2+flow.x*1.4+sin(flow.x*1.13))*.55+
               sin(flow.y*9.3-flow.x*1.7)*.45;
    vec4 base=texture2D(tDiffuse,uv+vec2(wave*.005,wave*.002));`
 ).replace('blendOverlay( base.rgb, color )','mix(vec3(.085,.15,.105),base.rgb,.43)+vec3(.115,.14,.115)*smoothstep(.71,.97,wave)')
 scene.add(surface)
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512
 const pen=sheet.getContext('2d')!
 pen.fillStyle='#978675';pen.fillRect(0,0,512,512)
 let seed=12;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let row=0;row<8;row++)for(let col=-1;col<5;col++){
  const x=col*128+(row%2)*64, y=row*64,tone=Math.floor(159+random()*28)
  pen.fillStyle='rgb('+tone+','+(tone-8)+','+(tone-20)+')';pen.beginPath();pen.roundRect(x+1,y+1,126,62,4);pen.fill()
  for(let i=0;i<140;i++){pen.fillStyle=random()<.5?'#fff1':'#302b2610';pen.fillRect(x+random()*126,y+random()*62,random()*5+1,1)}
 }
 const paving=new T.CanvasTexture(sheet);paving.colorSpace=T.SRGBColorSpace;paving.wrapS=paving.wrapT=T.RepeatWrapping;paving.repeat.set(15,1.8);paving.anisotropy=4
 const path=new T.Mesh(new T.PlaneGeometry(44,6.25),new T.MeshStandardMaterial({map:paving,roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(-1.5,.029,2);scene.add(path)
 const quayTiles=paving.clone();quayTiles.repeat.set(11,1.8)
 const rightWalk=new T.Mesh(new T.PlaneGeometry(40,6),new T.MeshStandardMaterial({map:quayTiles}))
 rightWalk.rotation.x=-Math.PI/2;rightWalk.rotation.z=-Math.PI/2;rightWalk.position.set(18.5,.036,17);scene.add(rightWalk)
 for(const ground of [path,rightWalk])ground.receiveShadow=true
 return (t:number)=>{water.uniforms.time.value=t}
}
