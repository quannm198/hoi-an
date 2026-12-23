import {limitGpuDraws} from './ci-render.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const ctx=await browser.newContext({deviceScaleFactor:process.env.CI?.35:1,viewport:{width:960,height:600}})
 const page=await ctx.newPage()
 page.setDefaultTimeout(15000)
 if(process.env.CI)await limitGpuDraws(page)
 const errors=[];page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await mkdir('test-results',{recursive:true})
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await page.waitForFunction(()=>document.querySelector('#cache').textContent.includes('Sẵn sàng'))
 console.log('Offline bundle ready')
 await ctx.setOffline(true);await page.reload()
 await page.clock.install()
 await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start');await page.clock.runFor(64)
 console.log('Game started after offline reload')
 if(!process.env.CI)await page.screenshot({path:'test-results/ben.png'})
 async function walk(key,ms){await page.keyboard.down(key);await page.clock.runFor(ms);await page.keyboard.up(key)}
 if(!process.env.CI)await page.screenshot({path:'test-results/nguyen-thai-hoc.png'})
 // Align to the canal, follow the eastern quay, cross and return on the west.
 await page.mouse.move(350,220);await page.mouse.down();await page.mouse.move(254,220);await page.mouse.up()
 await page.keyboard.press('v');await walk('ArrowRight',500);await walk('ArrowUp',4030)
 assert.equal(await page.locator('#place strong').innerText(),'Bờ kênh')
 assert.equal(await page.locator('#card').isVisible(),false)
 assert.match(await page.locator('#tip').innerText(),/bác lái đò/i)
 await walk('ArrowDown',4030);await walk('ArrowRight',4860);await walk('ArrowDown',400)
 await page.click('#talk');await page.clock.runFor(32)
 const shot=async(name)=>{if(!process.env.CI)await page.screenshot({path:'test-results/'+name+'.jpg',quality:90})}
 await shot('wharf-first');await page.clock.runFor(5000);await shot('wharf-current')
 await page.keyboard.press('v');await page.clock.runFor(32);await shot('wharf-third')
 await page.keyboard.press('v');await page.click('#next');await page.click('#close')
 await page.clock.runFor(32);assert.match(await page.locator('#tip').innerText(),/Gặp bác/)
 await page.keyboard.press('e')
 for(let i=1;i<=3;i++){
  assert.ok((await page.locator('#count').innerText()).includes(i+' / 3'))
  await page.keyboard.press('e')
 }
 assert.equal(await page.locator('#card').isVisible(),false)
 await page.clock.runFor(32);assert.match(await page.locator('#tip').innerText(),/Đi dọc/)
 await walk('ArrowUp',400);await walk('ArrowLeft',4820);await shot('corner-glimpse')
 await page.keyboard.press('v')
 await page.clock.runFor(32);await shot('corner-glimpse-third')
 await walk('ArrowDown',420)
 assert.equal(await page.locator('#cam-marker').isVisible(),false)
 await shot('corner-back-third')
 await walk('ArrowUp',420)
 await page.keyboard.press('v')
 await walk('ArrowUp',1540);await shot('corner-reveal')
 await page.keyboard.press('v');await page.clock.runFor(32);await shot('corner-reveal-third')
 await page.keyboard.press('v');await walk('ArrowUp',2460);await walk('ArrowLeft',1200)
 assert.equal(await page.locator('#speaker').innerText(),'Đã đến Chùa Cầu')
 await page.click('#next');await page.clock.runFor(32)
 assert.equal(await page.locator('#card').isVisible(),false)
 // Walk through the portal, under the roof and out to the opposite street.
 // Already on the timber deck after arrival.
 await page.mouse.move(662,200);await page.mouse.down();await page.mouse.move(400,52);await page.mouse.up()
 await page.clock.runFor(32);await shot('bridge-sign')
 await page.mouse.move(400,52);await page.mouse.down();await page.mouse.move(662,200);await page.mouse.up()
 await walk('ArrowLeft',1150);assert.equal(await page.locator('#place strong').innerText(),'Chùa Cầu');await shot('bridge-deck')
 await page.keyboard.press('v');await page.clock.runFor(32);await shot('bridge-deck-third')
 await page.mouse.move(662,200);await page.mouse.down();await page.mouse.move(400,200);await page.mouse.up()
 await walk('ArrowDown',310)
 assert.equal(await page.locator('#cam-marker').isVisible(),false)
 await shot('bridge-back-third')
 await walk('ArrowUp',310)
 await page.mouse.move(400,200);await page.mouse.down();await page.mouse.move(662,200);await page.mouse.up()
 await page.keyboard.press('v')
 await walk('ArrowLeft',3000)
 assert.equal(await page.locator('#place strong').innerText(),'Nguyễn Thị Minh Khai')
 await page.mouse.move(400,200);await page.mouse.down();await page.mouse.move(662,200);await page.mouse.up()
 await page.clock.runFor(48);await shot('bridge-return')
 await page.mouse.move(662,200);await page.mouse.down();await page.mouse.move(400,200);await page.mouse.up()
 // Return along the same portal centreline.
 await walk('ArrowRight',3000)
 assert.equal(await page.locator('#place strong').innerText(),'Chùa Cầu')
 await page.clock.runFor(32);await shot('bridge-return-bank')
 await page.keyboard.press('v');await page.clock.runFor(32);await shot('bridge-return-third')
 assert.deepEqual(errors.filter(x=>!x.includes('favicon')),[])
 console.log('PASS · offline reload, dialogue, both cameras, offset bridge entry and round trip')
} finally{await browser.close()}



