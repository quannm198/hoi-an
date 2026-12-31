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
    turnedBack=visitedWest=backAtDock=offered=false
    slide=0
   }
   window.facePoint=(x,y,z)=>{
    const v=new T.Vector3(x,y,z).project(camera)
    return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]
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
   await key('v')
  }
 }
 await pose(8.76,11.61,33,'arrived')
 check((await shot('return-junction')).includes('Bạch Đằng'),'intermediate street')
 await pose(12.86,-.45,33)
 check((await shot('rail')).includes('lan can'),'rail detour')
 await pose(32.95,1.55,258)
 check(/cầu nhỏ.*↓ S/.test(await shot('small-bridge')),'small bridge key')
 await pose(2.44,.02,33,'arrived','news')
 await key('e')
 check(/Camera 33°/.test(await shot('report')),'camera turns for report')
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
 assert.deepEqual(errors,[])
 console.log('PASS Le Loi, neighbours, dock, bridge reversal')
}finally{await browser?.close();await server.close()}
