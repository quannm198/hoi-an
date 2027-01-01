import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const ctx=await browser.newContext({viewport:{width:900,height:560}})
 const page=await ctx.newPage()
 await page.addInitScript(()=>{
  for(const key of ['drawElements','drawArrays']){
   const proto=WebGL2RenderingContext.prototype,draw=proto[key]
   proto[key]=function(...args){if(window.paint)return draw.apply(this,args)}
  }
 })
 await page.goto('http://localhost:4193/?qa=1')
 await page.waitForFunction(()=>document.querySelector('#cache').textContent.includes('Sẵn sàng'))
 await ctx.setOffline(true);await page.reload()
 const build=await page.locator('footer').innerText()
 console.log(build)
 await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start');await page.clock.runFor(64)
 await page.mouse.move(350,220);await page.mouse.down();await page.mouse.move(254,220);await page.mouse.up()
 const pos=async()=> (await page.locator('#qa-position').innerText()).match(/-?\d+\.\d+/g).map(Number)
 const dir='test-results/district'
 await mkdir(dir,{recursive:true})
 async function shot(name){
  console.log(name,await pos(),await page.locator('#place strong').innerText())
  await page.evaluate(()=>window.paint=true);await page.clock.runFor(32)
  await page.screenshot({path:dir+'/'+name+'.jpg',quality:83})
  await page.keyboard.press('v');await page.clock.runFor(32)
  await page.screenshot({path:dir+'/'+name+'-v.jpg',quality:83})
  await page.keyboard.press('v');await page.clock.runFor(32)
  await page.evaluate(()=>window.paint=false)
 }
 async function go(axis,v){
  const delta=v-(await pos())[axis]
  const key=axis?(delta>0?'w':'s'):(delta>0?'a':'d')
  await page.keyboard.down(key);await page.clock.runFor(Math.round(Math.abs(delta)*1000/3.7));await page.keyboard.up(key)
  assert.ok(Math.abs((await pos())[axis]-v)<.24,JSON.stringify({v,p:await pos()}))
 }
 async function faceEast(name){
  for(const delta of [262,-262]){
   await page.mouse.move(350,220);await page.mouse.down()
   await page.mouse.move(350+delta,220);await page.mouse.up()
   await page.clock.runFor(32)
   if(delta>0)await shot(name)
  }
 }
 await go(0,2);await go(1,0)
 for(let i=0;i<4;i++){await page.keyboard.press('e');await page.clock.runFor(300)}
 await go(1,2);await go(0,7.5);await shot('chau-bach')
 await go(1,10.5);await shot('chau-nguyen')
 await go(1,17.5);await shot('chau-tran')
 await page.keyboard.press('v')
 await go(0,-15.2);await shot('le-tran')
 await go(1,10.5);await shot('le-nguyen')
 await go(1,2);await shot('le-bach')
 await go(1,17.5);await go(0,-33);await shot('hoang-tran');await faceEast('edge-tran')
 await go(1,10.5);await shot('hoang-nguyen');await faceEast('edge-nguyen')
 await go(0,7.5);await go(1,2);await go(0,-33);await shot('hoang-bach');await faceEast('edge-bach')
 await page.keyboard.press('v');await go(1,10.5);await go(0,18.5)
 await go(1,17);await page.keyboard.down('a');await page.clock.runFor(1300);await page.keyboard.up('a')
 assert.equal(await page.locator('#speaker').innerText(),'Đã đến Chùa Cầu')
 await page.click('#next');await go(0,34.6);await go(1,14.5);await go(0,32.7);await go(1,2);await go(0,2);await go(1,0)
 assert.ok(await page.locator('#talk').isVisible());await shot('return')
}finally{await browser.close()}
