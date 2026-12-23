import {limitGpuDraws} from './ci-render.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const ctx=await browser.newContext({deviceScaleFactor:process.env.CI?.35:1,viewport:{width:844,height:390},isMobile:true,hasTouch:true})
 const p=await ctx.newPage(),url=process.env.GAME_URL||'http://127.0.0.1:4173/'
 if(process.env.CI)await limitGpuDraws(p)
 await p.goto(url);await p.waitForFunction(()=>document.querySelector('#cache').textContent.startsWith('✓'))
 await ctx.setOffline(true);await p.reload();await p.clock.install();await p.clock.pauseAt(new Date(Date.now()+1000))
 await p.tap('#start');await p.clock.runFor(32)
 const cdp=await ctx.newCDPSession(p)
 async function drag(x,y,dx,dy,ms){
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points})
  await touch('touchStart',[{x,y,id:1}]);await touch('touchMove',[{x:x+dx,y:y+dy,id:1}]);await p.clock.runFor(ms)
  await touch('touchEnd',[]);await p.clock.runFor(16)
 }
 const pad=await p.locator('#stick').boundingBox(),cx=pad.x+pad.width/2,cy=pad.y+pad.height/2
 await drag(650,190,-96,0,32);await p.tap('#view');await drag(cx,cy,0,-35,4060)
 assert.equal(await p.locator('#card').isVisible(),false)
 await drag(cx,cy,0,35,4060);await drag(cx,cy,35,0,5360);await drag(cx,cy,0,35,400)
 await p.tap('#talk')
 for(let i=0;i<3;i++)await p.tap('#next')
 await drag(cx,cy,0,-35,400);await drag(cx,cy,-35,0,4820);await drag(cx,cy,0,-35,4000);await drag(cx,cy,-35,0,1400)
 assert.equal(await p.locator('#speaker').innerText(),'Đã đến Chùa Cầu')
 await ctx.close()
 const noGL=await browser.newPage();await noGL.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.startsWith('webgl')?null:original.call(this,type,...args)}})
 await noGL.goto(url);await noGL.click('#start');assert.match(await noGL.locator('#start').innerText(),/WebGL/)
 console.log('PASS · mobile landscape touch journey offline, camera switch, WebGL fallback')
}finally{await browser.close()}
