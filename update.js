/* Midnight Haven updater: version check bypasses service-worker/HTTP caches.
   The save database is independent from the resource cache. */
const APP_VERSION='0.13.0';
const RESUME_KEY='midnight-haven:update-resume';
let updateInfo={status:'Noch nicht geprüft.',latest:null,busy:false,ready:false};
let registrationPromise=null;

function semverCompare(a,b){
 const parse=v=>typeof v==='string'&&/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v)?v.split('.').map(Number):null;
 const x=parse(a),y=parse(b);if(!x||!y)throw Error('Ungültige Versionsnummer');
 for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]?1:-1}return 0;
}
function hasWorker(){return 'serviceWorker' in navigator&&location.protocol!=='file:'}
function getRegistration(){
 if(!hasWorker())return Promise.reject(Error('Service Worker nicht verfügbar.'));
 if(!registrationPromise){
   registrationPromise=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{registrationPromise=null;throw e});
 }
 return registrationPromise;
}
function updateButtons(){
 return '<div class="update-controls"><p class="note" role="status" aria-live="polite">'+esc(updateInfo.status)+'</p>'+btn(updateInfo.busy?'Bitte warten …':'Update suchen','checkUpdate','secondary',updateInfo.busy)+(updateInfo.ready?btn(updateInfo.latest===APP_VERSION?'App neu laden':'Update '+esc(updateInfo.latest)+' installieren','installUpdate','primary',updateInfo.busy):'')+'</div>';
}
function paintUpdate(){
 const e=document.getElementById('updateControls');if(!e)return;
 e.innerHTML=updateButtons();bind(e)
}
function updateStatus(status,fields={}){Object.assign(updateInfo,{status,...fields});paintUpdate()}
async function remoteVersion(){
 const u=new URL('./version.json',location.href);u.searchParams.set('check',String(Date.now()));
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),10000);
 try{
   const res=await fetch(u,{cache:'no-store',signal:controller.signal});
   if(!res.ok)throw Error('Versionsdatei noch nicht erreichbar.');
   const info=await res.json();semverCompare(info.version,APP_VERSION);
   return info.version;
 }finally{clearTimeout(timeout)}
}
async function checkUpdate(){
 if(updateInfo.busy)return;
 updateStatus('Suche nach einer neuen Version …',{busy:true,ready:false,latest:null});
 try{
   const latest=await remoteVersion();
   const cmp=semverCompare(latest,APP_VERSION);
   if(cmp>0)updateStatus('Version '+latest+' ist verfügbar. Du kannst sie jetzt installieren.',{latest,ready:true,busy:false});
   else if(cmp===0)updateStatus('Du hast die aktuelle Version '+APP_VERSION+'.',{latest,ready:true,busy:false});
   else updateStatus('Der Server stellt noch Version '+latest+' bereit. Versuche es später erneut.',{busy:false,latest});
 }catch(e){updateStatus('Prüfung nicht möglich. Prüfe die Internetverbindung oder warte, bis GitHub Pages die neue Version veröffentlicht hat.',{busy:false})}
}
function workerVersion(worker,timeoutMs=1200){
 if(!worker)return Promise.resolve(null);
 return new Promise(resolve=>{
   let done=false;const channel=new MessageChannel();
   const finish=v=>{if(done)return;done=true;clearTimeout(timer);channel.port1.close();resolve(v)};
   const timer=setTimeout(()=>finish(null),timeoutMs);
   channel.port1.onmessage=e=>finish(typeof e.data?.version==='string'?e.data.version:null);
   try{worker.postMessage({type:'MH_VERSION'},[channel.port2])}catch(e){finish(null)}
 });
}
const sleepUpdate=ms=>new Promise(r=>setTimeout(r,ms));
async function ensureWorkerVersion(reg,target){
 // An already active worker may have activated since the last foreground launch.
 if(await workerVersion(navigator.serviceWorker.controller)===target)return;
 try{await reg.update()}catch(e){/* controller/waiting could still be ready */}
 const until=Date.now()+45000;
 let requested=null;
 while(Date.now()<until){
   const controlling=navigator.serviceWorker.controller;
   if(await workerVersion(controlling,800)===target)return;
   const candidate=reg.waiting||reg.installing||reg.active;
   if(candidate&&candidate!==requested&&await workerVersion(candidate,800)===target){
     if(candidate.state==='installed'||candidate===reg.waiting){
       requested=candidate;candidate.postMessage({type:'MH_ACTIVATE'});
     }else if(candidate.state==='activated'&&candidate===controlling)return;
   }
   await sleepUpdate(400);
 }
 throw Error('Die neue Version ist noch nicht vollständig veröffentlicht. Bitte später erneut versuchen.')
}
async function installUpdate(){
 if(updateInfo.busy||!updateInfo.ready||!updateInfo.latest)return;
 const target=updateInfo.latest;
 if(state){save();if(!storageOK){updateStatus('Spielstand konnte nicht gespeichert werden. Exportiere zuerst eine Sicherung.',{busy:false});return}}
 updateStatus('Neue Spieldateien werden geprüft und geladen …',{busy:true});
 try{
   const latest=await remoteVersion();
   if(latest!==target){updateStatus('Die Server-Version hat sich geändert. Bitte suche erneut nach Updates.',{busy:false,ready:false,latest:null});return}
   const reg=await getRegistration();
   await ensureWorkerVersion(reg,target);
   if(state){save();if(!storageOK)throw Error('Spielstand konnte nicht gespeichert werden. Bitte zuerst eine Sicherung exportieren.')}
   // Do not touch the saves; the resume marker only remembers the current play slot.
   try{if(state&&slot>=0)localStorage.setItem(RESUME_KEY,JSON.stringify({version:target,slot,page:page==='settings'?'settings':'scene'}));else localStorage.removeItem(RESUME_KEY)}catch(e){/* saves remain available via title */}
   updateStatus('Version '+target+' ist bereit. Die App startet jetzt neu.',{busy:true});
   location.reload();
 }catch(e){
   updateStatus(e.message||'Update konnte nicht geladen werden. Bitte versuche es später erneut.',{busy:false,ready:true})
 }
}
function startPwa(){
 if(hasWorker())getRegistration().catch(()=>{});
 try{
   const raw=localStorage.getItem(RESUME_KEY);if(!raw)return;
   localStorage.removeItem(RESUME_KEY);
   const marker=JSON.parse(raw);
   if(marker.version===APP_VERSION&&Number.isInteger(marker.slot)&&marker.slot>=0&&marker.slot<3&&db.slots[marker.slot]){
     load(marker.slot);if(marker.page==='settings')render('settings');
     toast('Version '+APP_VERSION+' geladen. Spielstand wiederhergestellt.');
   }
 }catch(e){/* app can always start from title */}
}
