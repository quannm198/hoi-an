import {createServer} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

// Set exact QA poses only on an isolated server. Measure the rendered label,
// including whether its printed face actually points toward the camera.
const server=await createServer({server:{host:'127.0.0.1',port:4325,strictPort:true},plugins:[{
 name:'sign-probes',enforce:'pre',transform(code,id){
  if(id.endsWith('/src/main.ts'))return code.replace(' input.enabled=true',`
   window.pose=([x,z,h,v])=>{
    player.group.position.set(x,0,z)
    input.yaw=Math.PI-h*Math.PI/180
    input.manualLook=true
    first=v
    journey.stage='guided'
   }
   window.readSigns=()=>{
    const rect=el=>{const {left,top,right,bottom}=el.getBoundingClientRect();return [left,top,right,bottom]}
    const project=v=>{v.project(camera);return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]}
    const bounds=points=>[...['min','max'].flatMap(k=>[0,1].map(i=>Math[k](...points.map(p=>p[i]))))]
    const labels=[]
    for(const m of scene.children){
     const c=m.material?.map?.image
     if(!m.visible||!c?.lines||m.position.x>15)continue
     const normal=new T.Vector3(0,0,1).applyQuaternion(m.quaternion)
     if(normal.dot(camera.position.clone().sub(m.position))<=0)continue
     const points=m.geometry.attributes.position
     const corners=Array.from({length:points.count},(_,i)=>m.localToWorld(new T.Vector3().fromBufferAttribute(points,i)))
     if(corners.every(v=>v.clone().applyMatrix4(camera.matrixWorldInverse).z>=0))continue
     labels.push({physical:true,text:c.lines,box:bounds(corners.map(project))})
    }
    for(const c of document.querySelectorAll('#hud canvas'))if(!c.hidden)labels.push({text:c.lines,box:rect(c)})
    const avoid=[...document.querySelectorAll('#place,.tools,#qa-position,#tip,#stick,#wayfinder')].map(rect)
    if(player.group.visible){
     const points=[]
     player.group.traverse(m=>{
      if(!m.isMesh)return
      const attr=m.geometry.attributes.position
      for(let i=0;i<attr.count;i++)points.push(project(m.localToWorld(new T.Vector3().fromBufferAttribute(attr,i))))
     })
     avoid.push(bounds(points))
    }
    return {labels,avoid}
   }
   input.enabled=true`)
 }
}]})
await server.listen()
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 await page.addInitScript(()=>{
  const proto=CanvasRenderingContext2D.prototype,draw=proto.fillText
  proto.fillText=function(text,...args){(this.canvas.lines??=[]).push(text);return draw.call(this,text,...args)}
 })
 await page.goto(server.resolvedUrls.local[0]+'?qa=1')
 await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1000))
 await page.click('#start')
 const dir='test-results/signs'
 await mkdir(dir,{recursive:true})
 const nodes=[
  [8.38,16.95,'Trần Phú','Châu Thượng Văn'],[-14.64,10.93,'Nguyễn Thái Học','Lê Lợi'],
  [-16.83,16.56,'Trần Phú','Lê Lợi'],[6.95,9.32,'Nguyễn Thái Học','Châu Thượng Văn'],
  [7.09,1.11,'Bạch Đằng','Châu Thượng Văn'],[-15.30,1.72,'Bạch Đằng','Lê Lợi'],
  [-32.99,1.36,'Bạch Đằng','Hoàng Văn Thụ'],[-33.58,10.97,'Nguyễn Thái Học','Hoàng Văn Thụ'],
  [-33.30,18.67,'Trần Phú','Hoàng Văn Thụ'],[7.45,16.34,'Trần Phú','Châu Thượng Văn'],
  [-17.84,.41,'Bạch Đằng','Lê Lợi'],[-17.84,2.33,'Bạch Đằng','Lê Lợi'],[-33.45,3.94,'Bạch Đằng','Hoàng Văn Thụ']
 ]
 for(const [x,cross] of [[7.5,'Châu Thượng Văn'],[-15.2,'Lê Lợi'],[-33,'Hoàng Văn Thụ']]){
  nodes.push([x,.6,'Bạch Đằng',cross])
  for(const [z,axis] of [[2,'Bạch Đằng'],[10.5,'Nguyễn Thái Học'],[17.5,'Trần Phú']])nodes.push([x,z,axis,cross])
 }
 // Outside a junction neither the board nor the HUD should claim two streets.
 const approaches=[[12.40,17.20,74],[13.33,11.39,74],[-29.05,1.26,90],[13.44,2,90]]
 // Cross both sides of the switch in successive frames, including 74° at i55.
 for(const [x,z,h,axis,cross] of [[10.5,17.2,74,'Trần Phú','Châu Thượng Văn'],
  [10.5,11.39,74,'Nguyễn Thái Học','Châu Thượng Văn'],[-30,1.26,90,'Bạch Đằng','Hoàng Văn Thụ']]){
  approaches.push([x+.02,z,h])
  for(const v of [false,true])for(const step of [.2,.02,-.02,-.2,-.02,.02,.2]){
   await page.evaluate(args=>window.pose(args),[x+step,z,h,v])
   await page.clock.runFor(16)
   const {labels}=await page.evaluate(()=>window.readSigns())
   const hud=await page.locator('#place strong').innerText()
   assert.equal(labels.length,step<0?1:0)
   assert.equal(hud,step<0?axis+' · '+cross:axis)
   if(step<0)assert.deepEqual(labels[0].text.slice(0,2),[axis,cross])
   if(step===-.2)await page.screenshot({path:dir+'/inside-'+z+'-'+Number(v)+'.jpg'})
  }
  nodes.push([x-.02,z,axis,cross])
 }
 const errors=[]
 for(const [x,z,h] of approaches)for(const v of [false,true]){
  await page.setViewportSize({width:900,height:560})
  await page.evaluate(args=>window.pose(args),[x,z,h,v])
  await page.clock.runFor(32)
  const {labels}=await page.evaluate(()=>window.readSigns())
  const hud=await page.locator('#place strong').innerText()
  await page.screenshot({path:dir+'/approach-'+x+'-'+Number(v)+'.jpg'})
  if(labels.length || hud.includes('·'))errors.push({x,z,h,hud,labels})
 }
 assert.deepEqual(errors,[])
 let count=0,physical=0
 for(const [width,height] of [[900,560],[390,844],[844,390]]){
  await page.setViewportSize({width,height})
  for(const [x,z,axis,cross] of nodes)for(const h of [0,33,90,180,270])for(const v of [false,true]){
   await page.evaluate(args=>window.pose(args),[x,z,h,v])
   const settle=width===390 && x===7.09 && h===33 && !v
   await page.clock.runFor(settle?320:32)
   const {labels,avoid}=await page.evaluate(()=>window.readSigns())
   const name=[width,x,z,h,v?1:3].join('_')
   if(settle || (z===.6&&h===0&&!v) || labels[0]?.physical || !v && (h===90||h===33) && (width===900||x===8.38))await page.screenshot({path:dir+'/'+name+'.jpg',quality:86})
   const msg=JSON.stringify({name,labels,avoid})
   if(labels[0]?.physical)physical++
   assert.equal(labels.length,1,msg)
   assert.equal(await page.locator('#place strong').innerText(),axis+' · '+cross,msg)
   const [{text,box:[l,t,r,b]}]=labels
   assert.deepEqual(text,axis==='Bạch Đằng'&&cross==='Hoàng Văn Thụ'?[axis,cross,'Hết tuyến']:[axis,cross],msg)
   assert.ok(l>=0&&t>=0&&r<=width&&b<=height&&r-l>=124&&b-t>=40,msg)
   for(const [a,c,d,e] of avoid)assert.ok(r<=a||l>=d||b<=c||t>=e,msg)
   count++
  }
 }
 assert.ok(physical>0,'all in-world boards missing')
 console.log(count,'sign poses passed,',physical,'in-world')
}finally{await browser.close();await server.close()}
