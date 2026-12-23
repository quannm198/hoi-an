import {limitGpuDraws} from './ci-render.mjs'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({deviceScaleFactor:process.env.CI?.35:1,viewport:{width:960,height:600}})
 if(process.env.CI)await limitGpuDraws(page)
 const url=new URL(process.env.GAME_URL||'http://127.0.0.1:4174/')
 url.searchParams.set('qa','1')
 await page.goto(url.href)
 await page.clock.install()
 await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start')
 await page.clock.runFor(32)
 const read=async()=>await page.locator('#qa-position').innerText()
 const coord=async()=>{const [x,z,y]=(await read()).match(/-?\d+\.\d+/g).map(Number);return {x,z,y}}
 async function walk(key,ms){
  await page.keyboard.down(key);await page.clock.runFor(ms);await page.keyboard.up(key);await page.clock.runFor(16)
 }
 async function heldPair(a,b){
  await page.keyboard.down(a);await page.keyboard.down(b)
  await page.clock.runFor(128)
  await page.keyboard.up(b);await page.keyboard.up(a);await page.clock.runFor(16)
 }
 async function aim(delta){
  await page.mouse.move(480,240);await page.mouse.down();await page.mouse.move(480+delta,240);await page.mouse.up()
 }
 async function moveTo(axis,target,positive,negative){
  const distance=target-(await coord())[axis]
  if(Math.abs(distance)>.035)await walk(distance>0?positive:negative,Math.round(Math.abs(distance)/3.7*1000))
 }
 await aim(-96)
 await moveTo('x',1,'a','d')
 await moveTo('z',.2,'w','s')
 await page.click('#talk')
 for(let i=0;i<3;i++)await page.click('#next')
 await moveTo('x',17,'a','d')
 const dir='test-results/east-qa'
 await mkdir(dir,{recursive:true})
 await moveTo('x',17.61,'a','d')
 await moveTo('z',3.98,'w','s')
 const corner=await coord()
 assert.ok(Math.hypot(corner.x-17.61,corner.z-3.98)<.1)
 for(const mode of ['third','first']){
  if(!process.env.CI)await page.screenshot({path:dir+'/corner-'+mode+'.jpg',quality:90})
  await page.keyboard.press('v');await page.clock.runFor(32)
  assert.deepEqual(await coord(),corner)
 }
 await moveTo('x',17,'a','d')
 if(process.env.QA_ACKNOWLEDGED){
  await moveTo('z',17,'w','s')
  await moveTo('x',21.7,'a','d')
  assert.match(await page.locator('#speaker').innerText(),/Chùa Cầu/)
  await page.click('#next')
  await moveTo('x',17,'a','d')
 }
 await moveTo('z',20.07,'w','s')
 const eastStreet=await coord()
 await heldPair('w','d')
 const eastDiagonal=await coord()
 assert.ok(eastDiagonal.x<eastStreet.x && eastDiagonal.z>eastStreet.z && eastDiagonal.y===0)
 await moveTo('z',23.65,'w','s')
 await moveTo('x',18.25,'a','d')
 await aim(-131)
 await walk('w',16)
 const start=await coord()
 assert.ok(Math.hypot(start.x-18.3,start.z-23.7)<.25,JSON.stringify(start))
 async function shot(name){
  console.log(name,await read())
  if(!process.env.CI)await page.screenshot({path:dir+'/'+name+'.jpg',quality:90})
 }
 async function tap(key,n){for(let i=0;i<n;i++){await page.keyboard.press(key);await page.clock.runFor(32)}}
 await shot('01-before-A3');await tap('a',3);await shot('02-after-A3')
 await tap('w',8);await shot('03-after-W8')
 const end=await coord()
 assert.ok(end.x>=21.4 && end.y>.15 && Math.abs(end.z-17)<1.1,JSON.stringify(end))
 if(await page.locator('#card').isVisible())await page.click('#next')
 await aim(131)
 await moveTo('x',36.77,'a','d')
 await moveTo('z',15.09,'w','s')
 // At the street corner in i83, W points toward increasing X and Z.
 await aim(-55)
 await tap('a',3)
 const street=await coord()
 await tap('w',2)
 const after=await coord()
 console.log('West street A3/W2',street,after)
 assert.ok(after.x>=street.x && after.z>street.z && after.x>36,JSON.stringify(after))
 await aim(55)
 await moveTo('x',35.14,'a','d')
 await moveTo('z',20.74,'w','s')
 const westBank=await coord()
 await tap('a',3)
 const armed=await coord()
 await tap('w',1)
 const firstWest=await coord()
 assert.ok(firstWest.z>=armed.z && Math.hypot(firstWest.x-armed.x,firstWest.z-armed.z)<.2)
 await tap('w',7)
 const westDeck=await coord()
 console.log('West bank A3/W8',westBank,westDeck)
 assert.ok(westBank.x>35 && westBank.y===0 && westDeck.x<33.36 && westDeck.y>.15)
 await moveTo('x',36.6,'a','d')
 const westStreet=await coord()
 await heldPair('s','d')
 const westDiagonal=await coord()
 assert.ok(westDiagonal.x<westStreet.x && westDiagonal.z<westStreet.z && westDiagonal.y===0)
 for(const pixels of [76,200]){
  const bearing=async()=>Number((await read()).match(/Camera (\d+)/)[1])
  const previous=await bearing()
  await aim(pixels);await page.clock.runFor(32)
  const angle=Math.abs(((await bearing())-previous+540)%360-180)
  assert.ok(Math.abs(angle-pixels*.006*180/Math.PI)<2,JSON.stringify({pixels,angle}))
 }
}finally{await browser.close()}
