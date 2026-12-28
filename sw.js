// Учимся играя — работа без интернета
const CACHE='uchimsya-igraya-v63';
const VCACHE='uchimsya-voice-v1'; // записи голоса: качаются один раз и не удаляются при обновлении
const BCACHE='uchimsya-bg-v1';
const DCACHE='uchimsya-3d-v1'; // герои, звуки и библиотека живых игр 3D: поменялись файлы — поднять номер
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-192.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==VCACHE&&k!==BCACHE&&k!==DCACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Не отдаём HTML вместо картинки при отсутствии сети.
async function background(request){
  const cache=await caches.open(BCACHE);
  const saved=await cache.match(request);
  if(saved)return saved;
  const response=await fetch(request);
  if(response.ok&&response.headers.get('Content-Type')?.startsWith('image/')){
    try{
      const old=await cache.keys(request,{ignoreSearch:true});
      await cache.put(request,response.clone());
      await Promise.all(old.filter(q=>q.url!==request.url).map(q=>cache.delete(q)));
    }catch(e){} // Даже при нехватке места показываем загруженное изображение.
  }
  return response;
}
// Сначала берём свежую версию из сети, без сети — из кэша
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(['./bg/','./art/'].some(dir=>e.request.url.startsWith(new URL(dir,self.registration.scope).href))){
    e.respondWith(background(e.request));return;
  }
  if(/\/3d\/(m|z)\/|\/3d\/js\/three\./.test(e.request.url)){e.respondWith(caches.open(DCACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n;}))));return;}
  if(e.request.url.includes('/voice/')){e.respondWith(caches.open(VCACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n;}))));return;}
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
