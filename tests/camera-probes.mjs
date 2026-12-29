import {createServer} from 'vite'
import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
// Instrument only this isolated development server. Production has no pose controls.
const server=await createServer({server:{host:'127.0.0.1',port:4323,strictPort:true},plugins:[{
 name:'camera-probes',enforce:'pre',transform(code,id){
  if(id.endsWith('/src/main.ts'))return code.replace(' input.enabled=true',`
   window.pose=([x,z,h,f])=>{
    player.group.position.set(x,floorHeight(x,z),z)
    input.yaw=Math.PI-h*Math.PI/180
    input.manualLook=true
    player.group.rotation.y=Math.PI-f*Math.PI/180
    journey.stage=x===21.4?'guided':'arrived';visitedWest=x!==21.4;reachedPortal=true
   }
   input.enabled=true`)
 }
}]})
await server.listen()
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:720,height:450}})
 await page.goto(server.resolvedUrls.local[0]+'?qa=1')
 await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start')
 await page.waitForFunction(()=>!!window.pose)
 const dir='test-results/'+(process.argv[2]||'camera')
 await mkdir(dir,{recursive:true})
 for(const [name,x,z,h=242,f=152] of [
  ['i73',-15.60,17.70,90,270],['i63-east',-32.82,1.75,90,3],['i34',7.5,10.5,0,0],
  ['i112',25.01,1.48,258,258],['i113',30.14,2.58,258,348],['i114',32.16,4.38,258,348],
  ['i116',33,9.37,258,348],['i140',21.08,2.58,258,168],['i102',20.81,7.59,258,348],
  ['east-taps',21.37,14.72,33,303],['east-offset',21.22,14.59,33,303],['i57',32.41,5.72],['i58',31.85,7.31],['i59',31.96,3.89],
  ['i60',26.03,1.42,242,62],['i61',17.96,.32,242,62],['i47',15.93,14.47,242,242],
  ['i63',10.92,3.85,33,123],['corner',9.66,4.38,33,33],['east',21.4,14.78,33,303],
  ['i51',29.29,16.83,242,152],['chau',7.5,10.5,0,0],['walk',32.63,7.5,242,152]
 ]){
  await page.evaluate(args=>window.pose(args),[x,z,h,f])
  await page.clock.runFor(32)
  const visible=await page.locator('#cam-marker').isHidden()
  console.log(name,visible,(await page.locator('#qa-position').innerText()).split('\n').at(-1))
  await page.screenshot({path:dir+'/'+name+'.jpg',quality:87})
  assert.ok(visible,name)
  if(name==='east-taps'||name==='east-offset'){
   for(let burst=1;burst<=2;burst++){
    for(let i=0;i<5;i++)await page.keyboard.press('a')
    await page.clock.runFor(112)
    const read=await page.locator('#qa-position').innerText()
    console.log(name,burst*5,read)
    await page.screenshot({path:dir+'/'+name+'-'+burst+'.jpg'})
    const [px,pz,py]=read.match(/-?\d+\.\d+/g).map(Number)
    if(burst===2)assert.ok(px>=19.64 && Math.abs(pz-17)<=1.702 && py===.19,read)
   }
  }
  if(name==='east'){
   // A with a 33 degree control heading is a 303 degree approach.
   await page.keyboard.down('a')
   await page.clock.runFor(16)
   assert.match(await page.locator('#qa-position').innerText(),/Nhân vật 303°/)
   await page.clock.runFor(1520)
   await page.keyboard.up('a')
   const read=await page.locator('#qa-position').innerText()
   console.log(read)
   const [px,pz,py]=read.match(/-?\d+\.\d+/g).map(Number)
   assert.ok(px>=19.64 && Math.abs(pz-17)<1.5 && py===.19)
   await page.screenshot({path:dir+'/east-after.jpg'})
  }
 }
}finally{await browser.close();await server.close()}
