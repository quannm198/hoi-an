import {createServer} from 'vite'
import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'

// Test-only placement on an isolated Vite server. No pose API in the shipped build.
const server=await createServer({server:{host:'127.0.0.1',port:4326,strictPort:true},plugins:[{
 name:'phase2a-poses',enforce:'pre',transform(code,id){
  if(id.endsWith('/src/main.ts'))return code.replace(' input.enabled=true',`
   window.pose=([x,z,h,stage,step])=>{
    input.reset()
    input.yaw=Math.PI-h*Math.PI/180
    player.group.position.set(x,floorHeight(x,z),z)
    player.group.rotation.y=input.yaw
    journey.stage=stage
    visits.step=step
    turnedBack=visitedWest=backAtDock=offered=framedTurn=reachedPortal=false
    slide=0
   }
   window.facePoint=(x,y,z)=>{
    const v=new T.Vector3(x,y,z).project(camera)
    return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]
   }
   const firstSurface=ray=>ray.intersectObjects(scene.children).find(h=>h.object.visible&&h.object.parent.visible&&h.object.material.opacity>.9)
   window.paving=()=>{
    const ray=new T.Raycaster()
    ray.setFromCamera({x:0,y:-.85},camera)
    const hit=firstSurface(ray)
    return hit?.point.y
   }
   window.landmarks=()=>{
    const seen=(x,y,z,minZ)=>{
     const point=new T.Vector3(x,y,z)
     const projected=point.clone().project(camera)
     if(Math.abs(projected.x)>.99||Math.abs(projected.y)>.98||projected.z>1)return false
     const ray=new T.Raycaster(camera.position,point.sub(camera.position).normalize(),0,25)
     const hit=firstSurface(ray)
     return !!hit&&(minZ?hit.point.z>=minZ&&hit.point.z<19.3&&hit.point.y>2.7:hit.point.x>30&&hit.point.x<32)
    }
    return {roof:[20.5,23,26,29,32.8].map(x=>seen(x,3.6,16.55,14.6)),pots:[3.8,5.4,7,8.6,10.2].filter(z=>seen(31.02,.55,z,0)).length}
   }
   window.visibleFace=(x,y,z)=>{
    const eye=new T.Vector3(x,y,z)
    const line=eye.clone().sub(camera.position)
    const ray=new T.Raycaster(camera.position,line.normalize(),0,camera.position.distanceTo(eye)+.1)
    const hit=firstSurface(ray)
    return hit?hit.point.distanceTo(eye):null
   }
   input.enabled=true`)
 }
}]})
await server.listen()
let browser
try{
 browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
 const page=await browser.newPage({viewport:{width:960,height:600}})
 const dir='test-results/'+(process.argv[2]||'phase2a-poses')
 await mkdir(dir,{recursive:true})
 await page.goto(server.resolvedUrls.local[0]+'?qa=1')
 await page.clock.install()
 await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start')
 const tick=ms=>page.clock.runFor(ms)
 const key=async k=>{await page.keyboard.press(k);await tick(48)}
 const pose=async(x,z,h=33.09,stage='exploring',step='idle')=>{
  await page.evaluate(args=>window.pose(args),[x,z,h,stage,step])
  await tick(48)
 }
 const read=id=>page.locator('#'+id).innerText()
 const talk=page.locator('#talk')
 const errors=[]
 const check=(ok,detail)=>{if(!ok)errors.push(detail)}
 const shot=async name=>{
  const info=(await read('qa-position')).replace('\n',' ')+' | '+(await read('hint'))+' | '+(await talk.isVisible()?await read('talk')+' '+await talk.getAttribute('data-side'):'-')
  console.log(name,info)
  await page.screenshot({path:dir+'/'+name+'.jpg',quality:91})
  return info
 }
 const checkFace=async(name,x,y,z)=>{
  const [sx,sy,hit]=await page.evaluate(([x,y,z])=>[...window.facePoint(x,y,z),window.visibleFace(x,y,z)],[x,y,z])
  const card=await page.locator('#card').boundingBox()
  const width=page.viewportSize().width
  check(card&&sx>40&&sx<width-40&&sy>65&&sy<card.y-30&&hit!==null&&hit<.32,
   name+' speaker hidden '+JSON.stringify({sx,sy,hit,card}))
 }
 await pose(-12.2,10.5)
 await page.keyboard.down('s');await page.keyboard.down('d')
 for(const i of [1,2,3,4,5,6]){
  await tick(96)
  const state=await shot('le-'+i)
  check(/Camera 33°.*Phím 33°/.test(state),'Le Loi '+state)
  check(await page.locator('#cam-marker').isHidden(),'avatar lost at '+i)
 }
 await page.keyboard.up('s');await page.keyboard.up('d')
 for(const [name,x,z,h,who] of [
  ['seller-back',5.86,5.72,33,''],['seller-corner',5.4,6.41,33,''],
  ['behind-seller',7.1,4.48,33,''],['through-counter',4,3.53,180,''],
  ['behind-maker',7.25,19.34,33,''],['through-lamp',4.6,18.9,90,''],
  ['seller',7.09,1.11,33,'bán chè'],['maker-1',8.22,14.69,33,'thợ đèn'],
  ['maker-2',8.70,15.80,33,'thợ đèn'],['maker-3',10.10,17.25,33,'thợ đèn'],
  ['wall',4,8.9,180,''],['maker-front',6.65,14.9,0,'thợ đèn']
 ]){
  await pose(x,z,h,'arrived',name.startsWith('maker')?'tea':'idle')
  await tick(320)
  for(const view of [3,1]){
   const state=await shot(name+'-'+view)
   check(who?await talk.isVisible()&&(await read('talk')).includes(who):await talk.isHidden(),name+' '+state)
   if(name==='maker-3'&&view===1){
    const [x,y]=await page.evaluate(()=>window.facePoint(6.05,.3,19.05))
    const box=await talk.boundingBox()
    check(box && (x<box.x||x>box.x+box.width||y<box.y||y>box.y+box.height),'button overlaps artisan')
   }
   if(!who){await key('e');check(await page.locator('#card').isHidden(),'interaction behind stall');await key('Escape')}
   if(who){
    await key('e')
    const seller=name==='seller'
    await checkFace(name+view,6.05,1.60,seller?3.8:19.05)
    if(name==='maker-1'||seller)await shot(name+'-chat-'+view)
    await key('Escape')
   }
   await key('v')
  }
 }
 for(const width of [960,390]){
  if(width===390){
   await page.setViewportSize({width,height:844})
   await page.locator('#stage canvas[width="390"]').waitFor({timeout:3000})
   await tick(64)
  }
  for(const [name,x,z] of [['early',18,2],['near-wall',20.35,4.32],['by-wall',19.44,4.87],['full',18.8,8.9]]){
   await pose(x,z,33,'guided')
   const bearing=async()=> (await read('qa-position')).match(/Camera (\d+)/)[1]
   const before=await bearing()
   for(const view of [3,1]){
    const state=await shot((width===390?'phone-':'')+name+'-'+view)
    const {roof,pots}=await page.evaluate(()=>window.landmarks())
    console.log('view',name,view,roof,pots)
    check(name==='full'?roof[0]&&roof.at(-1):roof.some(Boolean)&&!roof.every(Boolean)&&pots>=2,
     'landmarks '+state+' '+JSON.stringify({roof,pots}))
    if(view===3&&name==='full'){
     const [foot,head]=await page.evaluate(([x,z])=>[window.facePoint(x,.02,z),window.facePoint(x,1.75,z)],[x,z])
     const qa=await page.locator('#qa-position').boundingBox()
     const tip=await page.locator('#tip').boundingBox()
     check(foot[1]<tip.y&& (qa.y+qa.height<head[1]||qa.y>foot[1]||qa.x+qa.width<foot[0]-25),'avatar covered by HUD at '+width)
    }
    await key('v')
   }
   check(await bearing()===before,'bearing drift '+name)
  }
 }
 await page.setViewportSize({width:960,height:600})
 await page.locator('#stage canvas[width="960"]').waitFor({timeout:3000})
 await key('v')
 for(const [name,x,z,h] of [['tran',-33,19.4,0],['le-loi',-12.2,9.06,180],['west',36.1,15.11,180]]){
  await pose(x,z,h,'arrived')
  const floor=await page.evaluate(()=>window.paving())
  const info=await shot('facade-'+name)
  check(floor<.1&&info.includes('Camera '+h+'°'),'no paving at '+name+' '+floor)
 }
 await key('v')
 await pose(8.76,11.61,33,'arrived')
 check((await shot('return-junction')).includes('Bạch Đằng'),'intermediate street')
 await pose(12.86,-.45,33)
 check((await shot('rail')).includes('lan can'),'rail detour')
 await pose(32.95,1.55,258)
 check(/cầu nhỏ.*↓ S/.test(await shot('small-bridge')),'small bridge key')
 await pose(2.44,.02,33,'arrived','news')
 await key('e')
 check(/Camera 33°/.test(await shot('report')),'camera turns for report')
 await checkFace('boat',1.65,.81,-5.1)
 await key('Escape')
 check(/Camera 33°/.test(await read('qa-position')),'report changed heading')
 await pose(2,0)
 await key('e')
 await key('e');await key('e')
 check((await read('count')).includes('1 / 3'),'rapid E skipped the opening page')
 await key('Escape')
 await pose(2,0,33,'guided')
 check((await shot('guided')).includes('cầu nhỏ'),'riverside cue')
 await pose(21.7,17,0,'arrived')
 await page.keyboard.down('d');await tick(160);await page.keyboard.up('d')
 check((await shot('reverse')).includes('Về bến'),'deck reversal')
 await key('v')
 check((await read('hint')).includes('Về bến'),'return lost on V')
 await page.keyboard.down('a');await tick(250);await page.keyboard.up('a')
 check((await shot('resume')).includes('Minh Khai'),'resume crossing')
 await key('v')
 // Reverse before reaching Minh Khai, walk down onto the stone ramp, then change course.
 await pose(21.50,16.37,0,'arrived')
 await page.keyboard.down('d');await tick(608);await page.keyboard.up('d')
 const eastHint=await shot('east-ramp')
 check(eastHint.includes('bà bán chè')&&!/cầu nhỏ|Về bến/.test(eastHint),'eastbound ramp')
 await key('v')
 await key('a')
 check((await shot('east-ramp-turn')).includes('Minh Khai'),'westbound ramp after V')
 await key('v')
 // Reproduce Muse's offset with both short taps and presses spanning several frames.
 for(const hold of [0,112]){
  const press=async k=>{
   if(!hold)return key(k)
   await page.keyboard.down(k);await tick(hold);await page.keyboard.up(k);await tick(16)
  }
  for(const pause of [0,2000]){
   const name='offset-'+hold+'-'+pause
   await pose(35.92,20.07,33,'arrived')
   for(let i=0;i<3;i++)await press('a')
   await shot(name+'-a3')
   if(pause)await tick(pause)
   for(let i=0;i<8;i++)await press('w')
   await shot(name+'-w8')
   const [wx,wz,wy]=(await read('qa-position')).match(/-?\d+\.\d+/g).map(Number)
   check(wx<33.32&&Math.abs(wz-17)<1.05&&wy===.19,name+' W8 '+wx+' '+wz+' '+wy)
  }
 }
 await page.setViewportSize({width:390,height:844})
 await pose(8.22,14.69,33,'arrived','tea')
 await tick(320)
 await shot('phone-maker')
 check(await talk.isVisible(),'no mobile prompt')
 const toolbar=await page.locator('.tools').boundingBox()
 const street=await page.locator('#place').boundingBox()
 check(street.y>=toolbar.y+toolbar.height,'street name intersects tools')
 await key('v')
 await shot('phone-maker-first')
 await key('e')
 await checkFace('phone',6.05,1.60,19.05)
 await shot('phone-chat')
 await key('Escape')
 await page.setViewportSize({width:844,height:390})
 await pose(7.5,2,33,'arrived')
 await key('e')
 await checkFace('landscape',6.05,1.60,3.8)
 await shot('landscape-chat')
 await key('Escape')
 assert.deepEqual(errors,[])
 console.log('PASS Le Loi, neighbours, dock, bridge reversal')
}finally{await browser?.close();await server.close()}
