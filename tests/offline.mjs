import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
let missing=true
const server=createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(path.includes('..')||missing&&path.endsWith('ben-song.webp')){res.writeHead(503);return res.end()}
 const mime={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp'}
 const file=path==='/'?'index.html':path.slice(1)
 try{const b=await readFile('dist/'+file);res.writeHead(200,{'Content-Type':mime[file.split('.').pop()]||'application/octet-stream'});res.end(b)}
 catch{res.writeHead(404);res.end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const ctx=await b.newContext(),p=await ctx.newPage();await p.goto(url)
 await p.waitForFunction(()=>document.querySelector('#cache').innerText.includes('↻'))
 assert.equal(await p.evaluate(()=>!!navigator.serviceWorker.controller),false)
 missing=false;await p.click('#cache')
 await p.waitForFunction(()=>document.querySelector('#cache').innerText.startsWith('✓'))
 await p.close();await ctx.setOffline(true);const reopened=await ctx.newPage();await reopened.goto(url)
 await reopened.waitForFunction(()=>document.querySelector('#cache').innerText.startsWith('✓'))
 console.log('PASS · incomplete download, retry, reopen closed tab offline')
}finally{await b.close();server.close()}
