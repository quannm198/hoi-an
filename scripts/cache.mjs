import {readdir,readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const files=(await readdir('dist',{recursive:true,withFileTypes:true})).filter(f=>f.isFile()&&f.name!=='sw.js'&&!f.name.startsWith('.')).map(f=>f.parentPath.replaceAll('\\','/').replace(/^.*?dist\/?/,'')+'/'+f.name).map(s=>s.replace(/^\//,'')).sort()
const hash=createHash('sha256')
for(const f of files)hash.update(f).update(await readFile('dist/'+f))
const cache='hoian-'+hash.digest('hex').slice(0,16)
const entry=await readFile('dist/index.html','utf8')
await writeFile('dist/index.html',entry.replace('Bản phát triển',cache))
await writeFile('dist/sw.js',`
const cache=${JSON.stringify(cache)}, files=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(cache);await c.addAll(files.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='status')e.waitUntil((async()=>{const c=await caches.open(cache);const ready=(await Promise.all(files.map(f=>c.match(f)))).every(Boolean);e.source.postMessage({ready,version:cache})})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(cache);return await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true})||await caches.match(e.request)||fetch(e.request)})())});`)
console.log('Offline bundle:',files.length,'files',cache)
