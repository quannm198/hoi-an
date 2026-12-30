import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
await mkdir('test-results',{recursive:true})
try{
 for(const branch of ['full','skip','early','shortcut','maker-first']){
  const touch=branch==='early'
  const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:960,height:600},hasTouch:touch})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const url=new URL(process.env.GAME_URL||'http://127.0.0.1:4196/')
  url.searchParams.set('qa','1')
  await page.goto(url.href)
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now()+1000))
  const tick=()=>page.clock.runFor(40)
  const press=async id=>{if(touch)await page.tap('#'+id);else await page.click('#'+id);await tick()}
  const read=id=>page.locator('#'+id).innerText()
  const step=()=>page.locator('#qa-position').getAttribute('data-progress')
  const key=async(k='e')=>{await page.keyboard.press(k);await tick()}
  const chat=async speaker=>{
   if(touch)await press('talk');else await key()
   assert.equal(await read('speaker'),speaker)
   assert.ok(await page.isVisible('#card'))
  }
  const shot=name=>page.screenshot({path:'test-results/'+branch+'-'+name+'.jpg',quality:85})
  const pos=async()=> (await read('qa-position')).match(/-?\d+\.\d+/g).map(Number)
  async function go(axis,v){
   const delta=v-(await pos())[axis]
   if(Math.abs(delta)<.06)return
   const k=axis?(delta>0?'w':'s'):(delta>0?'a':'d')
   await page.keyboard.down(k);await page.clock.runFor(Math.round(Math.abs(delta)*1000/3.7));await page.keyboard.up(k);await tick()
   assert.ok(Math.abs((await pos())[axis]-v)<.23,JSON.stringify({branch,v,p:await pos()}))
  }
  const x=v=>go(0,v),z=v=>go(1,v)
  const seller='Bà bán chè',maker='Chú thợ đèn',boat='Bác lái đò'
  await press('start')
  await page.mouse.move(300,220);await page.mouse.down();await page.mouse.move(204,220);await page.mouse.up()
  if(touch){
   await x(7.5);await chat(seller);assert.doesNotMatch(await read('line'),/chè|mái/);await press('close')
   await z(17);await chat(maker);assert.doesNotMatch(await read('line'),/chè|mái/);await press('close');await z(2)
  }
  await x(2);await z(0);await chat(boat)
  for(let i=0;i<3;i++)await key()
  assert.equal(await step(),'guided/east/idle')
  await z(2)
  const shortcut=branch==='shortcut'
  if(shortcut){
   await x(7.5);await z(17);await chat(maker);assert.ok(await page.isHidden('#other'));await key();await x(18)
  }else{await x(18);await z(17)}
  await x(21.64)
  assert.equal(await read('speaker'),'Đã đến Chùa Cầu');await press('next')
  if(shortcut){await x(18);await z(2)}
  else{await x(34.6);await z(14.5);await x(32.7);await z(2)}
  await x(7.5)
  if(branch==='skip'){
   await x(2);await z(0);await chat(boat);assert.equal(await step(),'arrived/west/idle')
  }else{
   if(branch==='maker-first'){
    await z(17);await chat(maker);assert.ok(await page.isHidden('#other'));await key();await z(2)
   }
   if(branch==='full'){await shot('seller');await key('v');await shot('seller-first');await key('v')}
   await chat(seller)
   if(touch){assert.match(await read('line'),/lúc nãy/);await shot('offer')}
   assert.match(await read('line'),/Trần Phú/)
   for(let i=0;i<4;i++)await key()
   assert.match(await step(),/idle$/)
   await press('other');await chat(seller);await press('next');await press('close')
   assert.match(await read('hint'),/Mang chè/)
   await press('guide');assert.match(await read('hint'),shortcut?/Minh Khai/:/Về bến/);await press('guide')
   if(branch==='maker-first'){
    await x(2);await z(0);await chat(boat);await press('close');await z(2);await x(7.5)
   }
   await z(17);await key('v');if(branch==='full')await shot('maker')
   await chat(maker);if(branch==='full')await shot('deliver')
   await key();assert.match(await step(),/tea$/)
   await press('next');assert.match(await read('line'),/mái/);await press('close')
   await chat(maker);assert.match(await read('line'),/sửa xong/);await key()
   await z(2);await x(2);await z(0);await chat(boat)
   for(let i=0;i<4;i++)await key()
   assert.equal(await step(),shortcut?'arrived/east/news':'arrived/west/news')
   await press('other');for(let i=0;i<3;i++)await key()
   await chat(boat);await press('next');await key();await chat(boat)
   assert.match(await read('line'),/báo tin/)
   assert.match(await step(),/done$/)
  }
  assert.deepEqual(errors,[])
  console.log('PASS',branch,await step())
  await page.close()
 }
}finally{await browser.close()}
