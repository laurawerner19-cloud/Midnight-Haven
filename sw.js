/* Each version is installed completely before replacing the active worker.
   The version endpoint always goes to the network. Game saves are never touched. */
const SW_VERSION='0.18.0';
const CACHE='midnight-haven-'+SW_VERSION;
const BASE=new URL('./',self.location.href);
const FILES=['beyond18.js','ravenwood-beyond18.png','living17.js','ravenwood-seasons17.png','ravenwood-moments17.png','ravenwood-worn17.png','daylife.js','consequences.js','hc-world.js','ravenwood-private-homes.png','ravenwood-salon.png','ravenwood-elias.png','ravenwood-hc-moments.png','ravenwood-hc-family.png','ravenwood-day.png','ravenwood-hair16.png','society.js','society-story.js','society-life.js','ravenwood-festival.png','ravenwood-couples.png','ravenwood-residential.png','ravenwood-market.png','ravenwood-lounge.png','ravenwood-manor.png','ravenwood-district.png','index.html','style.css','world.js','city-layout.js','city-art.js','activity.js','compact.js','content.js','social.js','living.js','talk.js','home.js','catalog.js','context.js','elegance-atlas.js','elegance.js','update.js','game.js','hearts.js','shadows.js','household.js','investigation.js','wedding.js','family.js','life.js','generations.js','family-art.js','ravenwood-school.png','ravenwood-kids.png','ravenwood-kid-directions.png','ravenwood-care.png','ravenwood-nursery-floor.png','ravenwood-nursery-furniture.png','ravenwood-child-ages.png','ravenwood-clinic.png','ravenwood-baby-sprite.png','ravenwood-nursery.png','ravenwood-nursery-items.png','ravenwood-babies.png','ravenwood-wedding-dresses.png','ravenwood-rosewood.png','ravenwood-willow.png','ravenwood-shared.png','ravenwood-hearts.png','portraits.png','portraits-021.png','manifest.webmanifest','icon-192.png','icon-512.png','elegance-room.png','elegance-furnish.png','elegance-people.png','elegance-looks.png','ravenwood-pets.png','ravenwood-shop.png','ravenwood-cafe.png','ravenwood-clothes.png','ravenwood-flowers.png','ravenwood-plaza.png','ravenwood-lake.png','ravenwood-map.png','ravenwood-products.png','ravenwood-walk-side.png','ravenwood-walk-back.png','ravenwood-walk-front.png','ravenwood-actions.png'];
const VERSIONED=new Set(['beyond18.js','living17.js','daylife.js','consequences.js','hc-world.js','society.js','society-story.js','society-life.js','style.css','world.js','city-layout.js','city-art.js','activity.js','compact.js','content.js','social.js','living.js','talk.js','home.js','catalog.js','context.js','elegance-atlas.js','elegance.js','update.js','game.js','hearts.js','shadows.js','household.js','investigation.js','wedding.js','family.js','life.js','generations.js','family-art.js']);
const assetURL=name=>new URL(name+(VERSIONED.has(name)?'?v='+SW_VERSION:''),BASE).href;
async function digest(response){
 const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());
 return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const ver=await fetch(new URL('version.json?install='+Date.now(),BASE),{cache:'no-store'});
 if(!ver.ok)throw Error('Versionsdatei fehlt');
 const manifest=await ver.json();
 if(manifest.version!==SW_VERSION||!manifest.files)throw Error('Version noch nicht vollständig veröffentlicht');
 const cache=await caches.open(CACHE);
 try{
   const responses=await Promise.all(FILES.map(async name=>{
      const url=assetURL(name);
      const response=await fetch(url,{cache:'reload'});
      if(!response.ok||await digest(response.clone())!==manifest.files[name])throw Error('Datei noch nicht aktuell: '+name);
      return [url,response];
   }));
   // No partially downloaded version is published to the active cache.
   for(const [url,response] of responses)await cache.put(url,response);
   const index=await cache.match(assetURL('index.html'));
   await cache.put(BASE.href,index.clone());
 }catch(e){await caches.delete(CACHE);throw e}
 // A successfully installed worker waits for the update button, unless there
 // is no previous worker (normal first installation or next fresh launch).
})()));
self.addEventListener('message',e=>{
 if(e.data?.type==='MH_VERSION'&&e.ports[0])e.ports[0].postMessage({version:SW_VERSION});
 if(e.data?.type==='MH_ACTIVATE')e.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Only this game's obsolete resource caches are removed, not localStorage.
 for(const k of await caches.keys())if(k.startsWith('midnight-haven-')&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(url.pathname===new URL('version.json',BASE).pathname){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
 e.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   if(e.request.mode==='navigate')return await cache.match(assetURL('index.html'))||fetch(e.request);
   const cached=await cache.match(e.request);
   if(cached)return cached;
   // Other same-origin requests are not mixed into our versioned cache.
   return fetch(e.request);
 })());
});
