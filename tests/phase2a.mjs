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
  let navigations=0
  page.on('framenavigated',()=>navigations++)
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now()+1000))
  const tick=()=>page.clock.runFor(40)
  const press=async id=>{if(touch)await page.tap('#'+id);else await page.click('#'+id);await tick()}
  const read=id=>page.locator('#'+id).innerText()
  const step=()=>page.locator('#qa-position').getAttribute('data-progress')
  const key=async(k='e')=>{await page.keyboard.press(k);await tick()}
  const chat=async speaker=>{
   assert.equal(await page.locator('#talk').evaluate(b=>getComputedStyle(b).backgroundImage.includes('data:image/')),true)
   if(touch)await press('talk');else await key()
   assert.equal(await read('speaker'),speaker)
   assert.ok(await page.isVisible('#card'))
  }
  const shot=name=>page.screenshot({path:'test-results/'+branch+'-'+name+'.jpg',quality:85})
  const arrow=page.locator('#wayfinder')
  const pos=async()=> (await read('qa-position')).match(/-?\d+\.\d+/g).map(Number)
  // Read the keys on screen, without looking up the destination coordinates.
  async function followHUD(expected){
   assert.ok(await arrow.isVisible())
   for(let i=0;i<60&&await arrow.isVisible();i++){
    const keys=(await read('hint')).split(' ').at(-1).toLowerCase().split('+')
    for(const k of keys)await page.keyboard.down(k)
    await page.clock.runFor(160)
    for(const k of keys)await page.keyboard.up(k)
    await tick()
   }
   assert.ok(await arrow.isHidden(),JSON.stringify([await pos(),await read('hint')]))
   assert.equal(await read('talk'),expected+' · E')
  }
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
  assert.equal(await page.locator('#wayfinder svg').count(),0,'remove floating SVG')
  await page.mouse.move(300,220);await page.mouse.down();await page.mouse.move(204,220);await page.mouse.up()
  if(touch){
   await x(7.5);await chat(seller);assert.doesNotMatch(await read('line'),/chè|mái/);await press('close')
   await z(17);await chat(maker);assert.doesNotMatch(await read('line'),/chè|mái/);await press('close');await z(2)
  }
  await x(2);await z(0)
  if(branch==='full'){
   assert.equal(await page.locator('#talk').getAttribute('data-side'),'Phía sau')
   await shot('boat-prompt')
  }
  await chat(boat)
  const finishStory=async()=>{
   for(let i=1;i<=3;i++){
    assert.ok((await read('count')).includes(i+' / 3'))
    await page.clock.runFor(300)
    await key()
   }
  }
  await finishStory()
  assert.equal(await step(),'guided/east/idle')
  await z(2)
  const shortcut=branch==='shortcut'
  if(shortcut){
   await x(7.5);await z(17);await chat(maker);assert.ok(await page.isHidden('#other'));await key();await x(18)
  }else{await x(18);await z(17)}
  await x(21.64)
  assert.equal(await read('speaker'),'Đã đến Chùa Cầu');await press('next')
  if(shortcut){
   await x(18)
   await shot('east-exit')
   assert.match(await read('hint'),/bà bán chè/)
   assert.doesNotMatch(await read('hint'),/cầu nhỏ|Về bến/)
   await followHUD(seller)
   await shot('seller-by-hud')
   await z(2)
  }else{
   await x(34.6)
   assert.match(await read('hint'),/hàng chậu.*cầu nhỏ.*bà bán chè/)
   assert.ok(await arrow.isVisible())
   await z(14.5);await x(32.7);await z(2)
   assert.match(await read('hint'),/cầu nhỏ.*bà bán chè/)
  }
  await x(14)
  assert.match(await read('hint'),/bà bán chè/)
  assert.ok(await arrow.isVisible())
  await x(7.5)
  if(shortcut){
   await x(5.02);await z(2.18)
   assert.match(await read('hint'),/bà bán chè/)
   assert.ok(await arrow.isHidden())
   await x(7.5);await z(2)
  }
  if(branch==='skip'){
   await x(2);await z(0);await chat(boat);assert.equal(await step(),'arrived/west/idle')
   assert.match(await read('line'),/quay lại|trở về/)
   await key();assert.ok(await arrow.isHidden());assert.match(await read('hint'),/Dạo phố/)
   await z(2);await x(7.5);await chat(seller);await press('next')
   assert.match(await step(),/tea$/)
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
   assert.match(await read('hint'),/Châu Thượng Văn/)
   assert.ok(await arrow.isVisible())
   if(touch||branch==='full')await shot('guide')
   if(touch){
    await key('v');await shot('guide-first')
    const needle=await arrow.boundingBox(),button=await page.locator('#talk').boundingBox()
    assert.ok(needle.y>=button.y+button.height || needle.x+needle.width<=button.x,JSON.stringify({needle,button}))
    await key('v')
   }
   await press('guide');assert.match(await read('hint'),/Về bến/);await press('guide')
   if(branch==='maker-first'){
    await x(2);await z(0);assert.doesNotMatch(await read('talk'),/· E/);await chat(boat);assert.match(await read('line'),/chè/);await press('close');await z(2);await x(7.5)
   }
   await z(17);await key('v');if(branch==='full'){
    await shot('maker')
    await x(9.92);await z(17.53)
    assert.ok(await page.isVisible('#talk'))
    assert.equal(await page.locator('#talk').getAttribute('data-side'),'Bên phải')
    await shot('maker-side');await chat(maker);await shot('maker-side-chat');await press('close')
    await x(12.78);await z(19.47)
    assert.ok(await page.isHidden('#talk'))
    assert.ok(await arrow.isVisible())
    await z(17)
    await x(16.96)
    await shot('lost')
    await followHUD(maker)
    await x(7.5)
    await z(14.90);await x(6.64)
    await key('v');await shot('maker-range')
   }
   await chat(maker);if(branch==='full')await shot('deliver')
   await key();assert.match(await step(),/tea$/)
   await press('next');assert.match(await read('line'),/mái/);await press('close')
   if(branch==='full'){
    await shot('after-delivery')
    assert.ok(await page.isVisible('#talk'),'i62: talk must remain available where the tea was delivered')
    assert.match(await read('talk'),/thợ đèn/)
    assert.doesNotMatch(await read('talk'),/· E/)
   }
   await chat(maker);assert.match(await read('line'),/sửa xong/);await key()
   if(branch==='full'){
    await page.mouse.move(204,220);await page.mouse.down();await page.mouse.move(300,220);await page.mouse.up();await tick()
    assert.match(await read('qa-position'),/Phím 33°/)
    await followHUD(boat)
    await page.mouse.down();await page.mouse.move(204,220);await page.mouse.up();await tick()
   }else{await z(2);await x(2);await z(0)}
   await chat(boat)
   for(let i=0;i<4;i++)await key()
   assert.equal(await step(),shortcut?'arrived/east/news':'arrived/west/news')
   await press('other');await finishStory()
   await chat(boat);await press('next');await key();await chat(boat)
   assert.match(await read('line'),/báo tin/)
   assert.match(await step(),/done$/)
   if(branch==='full'){
    await press('close');await z(2);await x(7.5)
    assert.ok(await arrow.isHidden())
    assert.match(await read('hint'),/Dạo phố/)
    await chat(seller);assert.match(await read('next'),/chè/)
    await press('next');assert.match(await read('line'),/Cảm ơn/)
    await press('close');await chat(seller);assert.doesNotMatch(await read('next'),/chè/)
    await press('close');await z(15.66);await x(5.37)
    await shot('revisit-maker')
    assert.equal(await read('talk'),maker+' · E')
    await chat(maker);assert.match(await read('line'),/Chè bà nấu/)
    assert.match(await step(),/done$/)
   }
  }
  assert.deepEqual(errors,[])
  console.log('PASS',branch,await step())
  await press('close')
  await press('help');await press('other');await press('next')
  assert.ok(await page.isVisible('#start'))
  await press('start')
  assert.equal(await step(),'exploring/east/idle')
  assert.equal(await page.locator('#stage canvas').count(),1)
  assert.equal(navigations,0)
  await page.close()
 }
}finally{await browser.close()}
