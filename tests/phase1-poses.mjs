import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:960,height:600}})
 const url=new URL(process.env.GAME_URL||'http://127.0.0.1:4196/')
 url.searchParams.set('qa','1')
 await page.goto(url.href)
 await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1000))
 const dir='test-results/phase1-poses'
 await mkdir(dir,{recursive:true})
 const tick=()=>page.clock.runFor(48)
 const press=async key=>{await page.keyboard.press(key);await tick()}
 const coords=async()=>page.locator('#qa-position').innerText()
 const position=async()=> (await coords()).match(/-?\d+\.\d+/g).map(Number)
 const shot=async name=>page.screenshot({path:dir+'/'+name+'.jpg',quality:87})
 await page.click('#start');await tick()
 await press('p')
 assert.match(await coords(),/ĐO RIÊNG/)
 for(const [key,x,z] of [['1',21.37,14.72],['2',21.22,14.59]]){
  await press(key)
  assert.deepEqual(await position(),[x,z,0])
  assert.match(await coords(),/Nhân vật 303°.*Phím 33°/)
  // At the first 303° pose the gate lettering spans the screen centre.
  if(key==='1'){
   const box=await page.locator('#wayfinder').boundingBox()
   assert.ok(box.x+box.width<=445||box.x>=528||box.y+box.height<=56||box.y>=115,JSON.stringify(box))
  }
  for(let i=0;i<=10;i++){
   if(i)await press('a')
   assert.match(await coords(),/Camera 33°.*Phím 33°/)
   if(i%5===0){console.log(key,i,await position());await shot('gate-'+key+'-'+i)}
  }
  assert.equal((await position())[2],.19)
 }
 // Alternate taps between frames with taps sampled while A is still down.
 for(const key of ['2','1'])for(const sample of [6,10,0]){
  await press(key)
  for(let i=1;i<=10;i++){
   if(sample===0||sample===i){
    await page.keyboard.down('a');await page.clock.runFor(16)
    await page.keyboard.up('a');await tick()
   }else await press('a')
   if(i===5)assert.match(await coords(),/Phím 33°/)
  }
  const [x,z,y]=await position()
  console.log('mixed',key,sample,x,z,y)
  assert.ok(x>=19.64&&Math.abs(z-17)<1.7&&y===.19,await coords())
  assert.match(await coords(),/Phím 33°/)
 }
 await press('3')
 assert.match(await coords(),/Camera 258°.*Phím 258°/)
 const walk=async (key,ms)=>{await page.keyboard.down(key);await page.clock.runFor(ms);await page.keyboard.up(key);await tick()}
 await shot('planters')
 await press('v');await shot('planters-eye');await press('v')
 await press('4');await press('v');await shot('crossing-eye');await press('v');await walk('s',1000)
 assert.ok((await position())[0]<30)
 await shot('crossing')
 assert.match(await coords(),/Camera 258°.*Phím 258°/)
 await walk('w',1000);assert.ok((await position())[0]>31.8)
 await press('5');await shot('wall')
 assert.match(await coords(),/Camera 33°.*Phím 33°/)
 for(let i=0;i<30;i++){
  await page.keyboard.down('s');await page.keyboard.down('d');await page.clock.runFor(16)
  await page.keyboard.up('d');await page.keyboard.up('s')
 }
 await tick()
 const [x,z]=await position()
 assert.ok(z<5.7&&x>=14.24,JSON.stringify({x,z}))
 console.log('wall after 30',x,z)
 await shot('wall-after')
 for(const pause of [0,2000]){
  await press('6')
  assert.deepEqual(await position(),[35.14,20.74,0])
  assert.match(await coords(),/Phím 0°/)
  if(!pause){await press('v');await shot('west-eye');await press('v')}
  await shot('west-start-'+pause)
  for(let i=0;i<3;i++)await press('a')
  await shot('west-a3-'+pause)
  if(pause)await page.clock.fastForward(pause)
  for(let i=0;i<8;i++){
   await press('w')
   if(i===0)assert.equal((await position())[2],0)
  }
  const [wx,wz,wy]=await position()
  await shot('west-w8-'+pause)
  assert.ok(wx<33.32&&wy===.19&&Math.abs(wz-17)<1.05,await coords())
  console.log('west A3',pause,'W8',wx,wz,wy)
 }
 await press('7')
 assert.deepEqual(await position(),[35.93,15.09,0])
 assert.match(await coords(),/Phím 33°/)
 await shot('street-before')
 await walk('w',1024)
 const [streetX,streetZ,streetY]=await position()
 await shot('street-after')
 assert.ok(streetX>=34.12&&streetZ>18.15&&streetY===0,await coords())
 let count=0
 for(const street of ['Bạch Đằng','Nguyễn Thái Học','Trần Phú']){
  for(const cross of ['Châu Thượng Văn','Lê Lợi','Hoàng Văn Thụ']){
   for(const key of ['j','k']){
    await press(key)
    for(let view=0;view<2;view++){
     assert.match(await coords(),key==='j'?/Camera 90°.*Phím 90°/:/Camera 0°.*Phím 0°/)
     assert.equal(await page.locator('#place strong').innerText(),street+' · '+cross)
     if(street==='Bạch Đằng'&&cross==='Hoàng Văn Thụ')assert.match(await page.locator('#place').innerText(),/Hết tuyến/i)
     await shot('junction-'+(++count));await press('v')
    }
    if(key==='k'&&street==='Bạch Đằng'){
     await page.clock.runFor(320)
     assert.match(await coords(),/Camera 0°.*Phím 0°/)
     console.log('K',cross,await coords())
    }
   }
  }
 }
 console.log('PASS',count,'junction views, 258°, 303°, alley')
}finally{await browser.close()}
