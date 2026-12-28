/* Saves every game on the phone, then always plays from the saved copy.
   A new version is fetched in the background and takes over as soon as all of it is saved. */
const KEEP='little-games-dcdebd263900',FILES=["airport-voice.mp3", "airport.html", "airport.jpg", "baloo2.woff2", "bath-time-voice.mp3", "bath-time.html", "bath-time.jpg", "bedtime-voice.mp3", "bedtime.html", "bedtime.jpg", "bus-stop-voice.mp3", "bus-stop.html", "bus-stop.jpg", "colour-garage-voice.mp3", "colour-garage.html", "colour-garage.jpg", "digger-dig-voice.mp3", "digger-dig.html", "digger-dig.jpg", "food-truck-voice.mp3", "food-truck.html", "food-truck.jpg", "helicopter-rescue-voice.mp3", "helicopter-rescue.html", "helicopter-rescue.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "magic-torch-voice.mp3", "magic-torch.html", "magic-torch.jpg", "manifest.webmanifest", "pants-time-voice.mp3", "pants-time.html", "pants-time.jpg", "pizza-chef-voice.mp3", "pizza-chef.html", "pizza-chef.jpg", "potty-time-voice.mp3", "potty-time.html", "potty-time.jpg", "silly-mix-up-voice.mp3", "silly-mix-up.html", "silly-mix-up.jpg", "sounds.mp3", "supermarket-voice.mp3", "supermarket.html", "supermarket.jpg"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(KEEP);
 await Promise.all(FILES.map(async f=>{
  const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f+' '+r.status);
  /* a fresh Response, because browsers refuse a saved page that came through a redirect */
  await c.put(f,new Response(await r.blob(),{headers:{'Content-Type':r.headers.get('Content-Type')}}))}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('little-games-')&&k!==KEEP)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const u=new URL(e.request.url),c=await caches.open(KEEP);u.search=u.hash='';
  if(u.href===self.registration.scope)u.pathname+='index.html';
  return await c.match(u.href)||fetch(e.request)})());
});
