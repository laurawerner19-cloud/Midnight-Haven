/* Original Dark Elegance backgrounds. Navigation coordinates remain independent
   from the rendering. Local assets are cached by the versioned service worker. */
const cityArt={};
const CITY_ART_FILES=Object.fromEntries(['shop','cafe','clothes','flowers','plaza','lake','map','clinic','nursery','school','manor','lounge','market','residential','district'].map(k=>[k,'ravenwood-'+k+'.png']));
Object.assign(CITY_ART_FILES,{salon:'ravenwood-salon.png',privateHomes:'ravenwood-private-homes.png',elias:'ravenwood-elias.png',hair16:'ravenwood-hair16.png',worn17:'ravenwood-worn17.png'});
CITY_ART_FILES.nursery="ravenwood-nursery-floor.png";
CITY_ART_FILES.babySprite="ravenwood-baby-sprite.png";
let walkingPhase=0,walkingActive=false,walkingBlend=0,walkingDX=0;
const SCENE_PLAYER_SCALE=1.95,SCENE_NPC_SCALE=1.85;
let playerFacing='down';
// Actual travel direction, not a mirrored front picture or rotated canvas.
// A small preference for the current axis prevents oscillation on near-diagonal paths.
function updateFacing(dx,dy){
 if(Math.hypot(dx,dy)<.01)return;
 const horizontal=playerFacing==='left'||playerFacing==='right';
 if(Math.abs(dx)>Math.abs(dy)*(horizontal?.92:1.08))playerFacing=dx>0?'right':'left';
 else playerFacing=dy>0?'down':'up';
}
function faceRoute(){const p=route.find(p=>Math.hypot(p[0]-pos[0],p[1]-pos[1])>.01);if(p)updateFacing(p[0]-pos[0],p[1]-pos[1])}
function walkFrameIndex(){
 if(!walkingActive||!artMotionAllowed()||walkingBlend<.10)return 0;
 const index=Math.floor(walkingPhase/(Math.PI/2))%4;
 return [1,2,3,2][index];
}
function depthScale(y){return .91+.09*Math.max(0,Math.min(1,(y-130)/210))}
let artReducedMotion=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
function artMotionAllowed(){return !artReducedMotion?.matches}
function cityImage(key){
 if(cityArt[key])return cityArt[key];
 if(typeof Image==='undefined'||!CITY_ART_FILES[key])return null;
 const img=new Image();cityArt[key]=img;
 img.onload=()=>{try{if(key==='map'||key==='district'){const map=document.querySelector('#map'),hero=document.querySelector('#hero');if(map)drawMap(map.getContext('2d'));if(hero&&key==='map')drawMap(hero.getContext('2d'),true)}else if(cv&&(sceneName===key||key==="privateHomes"||key==="elias"||key==="hair16"||key==="worn17"||key==="babySprite"&&sceneName==="nursery"))drawScene();if(key==='worn17'&&state&&modal.open)paintCatalogPreviews(modal);if((key==='nursery'||key==='babySprite')&&state&&modal.open)paintNurseryPreview()}catch(e){console.warn('Ravenwood redraw',e)}};
 img.onerror=()=>console.warn('Ravenwood illustration unavailable',key);
 img.src='./'+CITY_ART_FILES[key];return img
}
function cityReady(key){return eleganceLoaded(cityImage(key))}
function cityFloor(c,key){if(Object.hasOwn(B18_PLACES,key))return b18Floor(c,key);if(key==="residential"&&hcHomeFloor(c))return true;if(!cityReady(key))return false;c.drawImage(cityArt[key],0,0,W,H);return true}
function cityWalkable(scene,x,y){
 const p=CITY_WALK[scene];
 if(!p)return true;
 return (y>=p.top&&y<=p.bottom&&x>=p.left&&x<=p.right)||
 (p.exit&&y>=p.bottom&&y<=344&&x>=p.exit[0]&&x<=p.exit[1])
}
function drawMapLabels(c,hero){
 if(hero){rect(c,0,0,W,H,'#15141c22');return}
 for(const [id,x,y,label] of activeMapLayout()){
  const active=state?.location===id,ly=Math.min(y+25,366);
  ellipse(c,x,y,5,5,active?'#e7c39a':'#d6b18b');

  c.font='600 12px system-ui';const width=c.measureText(label).width+14;
  rect(c,x-width/2,ly,width,21,active?'#825360f5':'#26202aeb',6);
  c.fillStyle='#f0dbc2';c.textAlign='center';c.fillText(label,x,ly+14)
 }
}
function drawSceneActors(c,objects){
 const items=objects.filter(o=>o.type==='npc'||o.type==='pet'||o.type==='child').map(o=>({o,x:o.x+o.w/2,y:o.y+o.h}));
 items.push({x:pos[0],y:pos[1],player:true});
 items.sort((a,b)=>a.y-b.y);
 for(const a of items){
  if(a.player){person(c,a.x,a.y,'Player',SCENE_PLAYER_SCALE*depthScale(a.y),true);drawCarriedBaby(c,a.x,a.y,SCENE_PLAYER_SCALE*depthScale(a.y),playerFacing);drawHCFollow(c);drawHCStroller(c);lwUmbrellaDraw(c);continue}
  if(a.o.type==='child')drawChild(c,a.o);else if(a.o.type==='pet')drawPet(c,a.o);else person(c,a.x,a.y,a.o.who,SCENE_NPC_SCALE*depthScale(a.y))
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
 const motion=walkingActive&&artMotionAllowed(),phase=walkingPhase,m=motion?walkingBlend:0;
 if(m<.01){c.drawImage(sprite.img,sx,sy,sw,sh,dx,dy,w,h);return}
 // Each lower leg pivots independently at the upper leg seam. The grounded
 // foot remains at floor level, the swing foot lifts, and the torso bobs gently.
 const cut=Math.round(sh*(type==='dress'?.86:type==='coat'?.74:.60)),topH=h*cut/sh,legH=h-topH;
 const swing=Math.sin(phase),bob=-.85*m*(1-Math.cos(phase*2))/2,sway=.55*m*Math.sin(phase);
 const lean=walkingDX*.012*m;
 c.save();c.transform(1,0,-lean,1,0,0);
 const half=Math.floor(sw/2),legs=[{x:0,n:half,sign:1},{x:half,n:sw-half,sign:-1}];
 // Farther/lifted foot is painted first, the supporting foot last.
 legs.sort((a,b)=>Math.max(0,b.sign*swing)-Math.max(0,a.sign*swing));
 for(const leg of legs){
  const swingStep=leg.sign*swing;
  const lift=Math.max(0,swingStep)*m*(type==='dress'?1.5:3.1);
  const reach=walkingDX*swingStep*m*.7;
  const outward=(leg.sign===1?-1:1)*Math.abs(swingStep)*m*.45;
  c.save();c.translate(dx+leg.x*r+sway,dy+topH+bob);
  c.transform(1,0,(reach+outward)/legH,(legH-bob-lift)/legH,0,0);
  c.drawImage(sprite.img,sx+leg.x,sy+cut,leg.n,sh-cut,0,0,leg.n*r,legH);
  c.restore();
 }
 c.drawImage(sprite.img,sx,sy,sw,cut,dx+sway,dy+bob,w,topH+.4);
 c.restore();
}
function paintedPet(c,o,p){
 const s=artSprite('pets',p.kind+':'+p.coat);if(!s)return false;
 const x=o.x+o.w/2,y=o.y+o.h-2,w=p.kind==='cat'?34:45,h=p.kind==='cat'?29:38;
 ellipse(c,x,y+1,w*.35,3.2,'#19151755');
 return artFit(c,s,x-w/2,y-h,w,h)
}
function sceneActorHit(o,x,y){if(o.type==='child')return x>=o.x-9&&x<=o.x+o.w+9&&y>=o.y-5&&y<=o.y+o.h+5;
 if(o.type==='npc'){
  const foot=o.y+o.h,scale=SCENE_NPC_SCALE*depthScale(foot);
  return Math.abs(x-o.x-o.w/2)<13*scale&&y>=foot-57*scale&&y<=foot+4;
 }
 if(o.type==='pet'){
  const foot=o.y+o.h-2,cat=o.kind==='cat';
  return Math.abs(x-o.x-o.w/2)<(cat?19:25)&&y>=foot-(cat?29:38)&&y<=foot+4;
 }
 return false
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
 setInterval(()=>{if(typeof state!=='undefined'&&state&&page==='scene'&&cv&&!raf&&!sceneActivity&&!modal.open&&!paused&&!document.hidden&&artMotionAllowed())drawScene()},240);
}
function drawNurseryBaby(c){
 const img=cityImage('babySprite');if(!eleganceLoaded(img)||!state)return;
 const babies=family().children.filter(b=>childStage(b).id==='baby'&&society().carry?.id!==b.id).concat(generations().grandchildren.filter(x=>childStage(x).id==='baby'&&x.lastVisit===state.day&&adultVisiting(babyById(x.parent))));
 for(let i=0;i<Math.min(3,babies.length);i++){
  const phase=artMotionAllowed()?Math.sin(Date.now()/650+i):0;
  c.save();c.translate(103+i*12,185-i*6);c.scale(1,1+phase*.025);c.drawImage(img,-29,-19,58,39);c.restore();
 }
}
// The sleeping baby breathes even when the game clock is paused.
setInterval(()=>{if(typeof state!=='undefined'&&state&&page==='scene'&&sceneName==='nursery'&&cv&&!raf&&!modal.open&&!document.hidden&&artMotionAllowed()&&family().children.some(b=>childStage(b).id==='baby'))drawScene()},200);
