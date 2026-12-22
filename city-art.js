/* Original Dark Elegance backgrounds. Navigation coordinates remain independent
   from the rendering. Local assets are cached by the versioned service worker. */
const cityArt={};
const CITY_ART_FILES=Object.fromEntries(['shop','cafe','clothes','flowers','plaza','lake','map'].map(k=>[k,'ravenwood-'+k+'.png']));
let walkingPhase=0,walkingActive=false;
let artReducedMotion=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
function artMotionAllowed(){return !artReducedMotion?.matches}
function cityImage(key){
 if(cityArt[key])return cityArt[key];
 if(typeof Image==='undefined'||!CITY_ART_FILES[key])return null;
 const img=new Image();cityArt[key]=img;
 img.onload=()=>{try{if(key==='map'){const map=document.querySelector('#map'),hero=document.querySelector('#hero');if(map)drawMap(map.getContext('2d'));if(hero)drawMap(hero.getContext('2d'),true)}else if(cv&&sceneName===key)drawScene()}catch(e){console.warn('Ravenwood redraw',e)}};
 img.onerror=()=>console.warn('Ravenwood illustration unavailable',key);
 img.src='./'+CITY_ART_FILES[key];return img
}
function cityReady(key){return eleganceLoaded(cityImage(key))}
function cityFloor(c,key){if(!cityReady(key))return false;c.drawImage(cityArt[key],0,0,W,H);return true}
function cityWalkable(scene,x,y){
 const p=CITY_WALK[scene];
 if(!p)return true;
 return (y>=p.top&&y<=p.bottom&&x>=p.left&&x<=p.right)||
 (p.exit&&y>=p.bottom&&y<=344&&x>=p.exit[0]&&x<=p.exit[1])
}
function drawMapLabels(c,hero){
 if(hero){rect(c,0,0,W,H,'#15141c22');return}
 for(const [id,x,y,label] of MAP_LAYOUT){
  const active=state?.location===id,ly=Math.min(y+25,366);
  ellipse(c,x,y,5,5,active?'#e7c39a':'#d6b18b');
  c.font='600 12px system-ui';const width=c.measureText(label).width+14;
  rect(c,x-width/2,ly,width,21,active?'#825360f5':'#26202aeb',6);
  c.fillStyle='#f0dbc2';c.textAlign='center';c.fillText(label,x,ly+14)
 }
}
function drawSceneActors(c,objects){
 const items=objects.filter(o=>o.type==='npc'||o.type==='pet').map(o=>({o,x:o.x+o.w/2,y:o.y+o.h}));
 items.push({x:pos[0],y:pos[1],player:true});
 items.sort((a,b)=>a.y-b.y);
 for(const a of items){
  if(a.player){person(c,a.x,a.y,'Player',1.22);continue}
  if(a.o.type==='pet')drawPet(c,a.o);else person(c,a.x,a.y,a.o.who,1.18)
 }
}
function drawInteractionMarker(c,o){
 let [x,y]=o.at;const active=selected===o||(selected&&selected.action===o.action&&selected.label===o.label);
 // The visual dot is deliberately smaller; the touch hitbox remains generous.
 ellipse(c,x,y,active?8:6,active?8:6,active?'#352b2cc9':'#2d25266e');
 c.strokeStyle=active?'#f0d7aa':'#d7b993c0';c.lineWidth=active?1.6:1;
 c.beginPath();c.arc(x,y,active?6.6:4.7,0,Math.PI*2);c.stroke();
 ellipse(c,x,y,active?2.8:1.9,active?2.8:1.9,'#f3d9b1');
 if(active){c.font='12px system-ui';let width=c.measureText(o.label).width+18;const lx=Math.max(width/2+3,Math.min(W-width/2-3,x)),ly=y>310?y-32:y+11;rect(c,lx-width/2,ly,width,23,'#251e29f0',7);c.fillStyle='#f0d7b9';c.textAlign='center';c.fillText(o.label,lx,ly+16)}
}
function drawWalkingArt(c,sprite,type){
 const [sx,sy,sw,sh]=sprite.box,r=Math.min(32/sw,58/sh),w=sw*r,h=sh*r,dx=-w/2,dy=3-h;
 const motion=walkingActive&&artMotionAllowed(),phase=walkingPhase;
 if(!motion){c.drawImage(sprite.img,sx,sy,sw,sh,dx,dy,w,h);return}
 // Split at the lower legs, not at the torso. Subtle alternating foot extension
 // and body bob preserve the actual selected hair/outfit sprite and textures.
 const cut=Math.round(sh*(type==='dress'?.87:.72)),topH=h*cut/sh,legH=h-topH;
 const bob=-Math.abs(Math.sin(phase))*1.6,sway=Math.sin(phase*.5)*.8;
 c.drawImage(sprite.img,sx,sy,sw,cut,dx+sway,dy+bob,w,topH+.4);
 const half=Math.floor(sw/2),step=Math.sin(phase)*1.8;
 c.drawImage(sprite.img,sx,sy+cut,half,sh-cut,dx+sway,dy+topH+bob,w*half/sw,Math.max(1,legH-bob+step));
 c.drawImage(sprite.img,sx+half,sy+cut,sw-half,sh-cut,dx+sway+w*half/sw,dy+topH+bob,w*(sw-half)/sw,Math.max(1,legH-bob-step));
}
function paintedPet(c,o,p){
 const s=artSprite('pets',p.kind+':'+p.coat);if(!s)return false;
 const x=o.x+o.w/2,y=o.y+o.h-2,w=p.kind==='cat'?23:31,h=p.kind==='cat'?18:25;
 ellipse(c,x,y+1,w*.35,2.4,'#19151755');
 return artFit(c,s,x-w/2,y-h,w,h)
}
function sceneLight(c,hour,scene){
 const time=typeof state!=='undefined'&&state?state.minutes/60:hour;
 const darkness=Math.max(0,Math.min(1,(6.8-time)/2.8))+Math.max(0,Math.min(1,(time-18.2)/3.2));
 const night=Math.min(1,darkness),twilight=Math.max(0,1-Math.abs(time-17.5)/2.4),outside=['lake','plaza'].includes(scene);
 const tint=c.createLinearGradient(0,0,W,H);
 tint.addColorStop(0,'rgba(24,33,57,'+(night*(outside?.48:.35))+')');
 tint.addColorStop(.55,'rgba(33,23,37,'+(night*.17)+')');
 tint.addColorStop(1,'rgba(18,20,37,'+(night*.42)+')');rect(c,0,0,W,H,tint);
 if(twilight>.05)rect(c,0,0,W,H,'rgba(222,144,75,'+(twilight*.07)+')');
 let lights= CITY_LIGHTS[scene]||[];
 if(scene==='home'&&currentFurnish('decor')==='candle')lights=[...lights,[315,233,27]];
 const phase=artMotionAllowed()?Date.now()/190:0;
 for(let i=0;i<lights.length;i++){const [x,y,r]=lights[i],pulse=.86+.11*Math.sin(phase+i*2.7)+.035*Math.sin(phase*1.9+i),gain=(.10+night*.22)*pulse;
  if(!c.createRadialGradient)continue;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,197,103,'+gain+')');g.addColorStop(.35,'rgba(255,172,78,'+(gain*.56)+')');g.addColorStop(1,'rgba(255,160,63,0)');rect(c,x-r,y-r,r*2,r*2,g);
 }
}
// Animation uses a low-frequency redraw when idle; moving sprites use existing rAF loop.
function initCityAtmosphere(){
 if(typeof setInterval!=='function')return;
 setInterval(()=>{if(typeof state!=='undefined'&&state&&page==='scene'&&cv&&!raf&&!modal.open&&!paused&&!document.hidden&&artMotionAllowed())drawScene()},240);
}
