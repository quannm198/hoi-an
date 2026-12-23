export function offline(button:HTMLButtonElement){
 if(!('serviceWorker' in navigator)||!import.meta.env.PROD){button.textContent='Chế độ trực tuyến';return}
 const sw=navigator.serviceWorker
 const status=()=>sw.controller?.postMessage('status')
 let previous=sw.controller
 sw.addEventListener('controllerchange',()=>{
  const updated=previous && previous!==sw.controller
  previous=sw.controller
  if(updated && !document.getElementById('cover')?.hidden){location.reload();return}
  status()
 })
 sw.addEventListener('message',e=>{if(e.source===sw.controller&&e.data.ready)button.textContent='✓ Sẵn sàng chơi offline'})
 async function install(){
  button.textContent='Đang chuẩn bị offline…'
  try{
   const r=await sw.register('./sw.js')
   const watch=()=>r.installing?.addEventListener('statechange',e=>{if((e.target as ServiceWorker).state==='redundant')button.textContent='Tải lại để chơi offline ↻'})
   watch();r.addEventListener('updatefound',watch);status();await r.update();status()
  }catch{if(sw.controller){status();return}button.textContent='Thử tải lại để chơi offline ↻'}
 }
 button.onclick=install;void install()
}
