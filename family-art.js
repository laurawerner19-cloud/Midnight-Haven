/* Family scene art, separate from game data. Atlas cells are cropped to their
   alpha bounds so all sizes remain proportional on the mobile canvas. */
const familyArt={};const familyArtFiles={kids:'ravenwood-kids.png',kidDirections:'ravenwood-kid-directions.png',care:'ravenwood-care.png',furniture:'ravenwood-nursery-furniture.png'};
const familyCropCache=new Map();
function familyImage(k){if(familyArt[k])return familyArt[k];if(typeof Image==='undefined')return null;const img=new Image();familyArt[k]=img;img.onload=()=>{if(cv&&state&&page==='scene')drawScene();if(k==='furniture'&&state&&modal.open)paintNurseryPreview()};img.src='./'+familyArtFiles[k];return img}
function familySprite(k,col,row,cols,rows){
 const img=familyImage(k);if(!eleganceLoaded(img))return null;
 const id=[k,col,row,cols,rows].join(':');if(familyCropCache.has(id))return familyCropCache.get(id);
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,x=Math.floor(w*col/cols),y=Math.floor(h*row/rows),cw=Math.floor(w*(col+1)/cols)-x,ch=Math.floor(h*(row+1)/rows)-y;
 let box=[x,y,cw,ch],source=img;
 try{
  const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(img,x,y,cw,ch,0,0,cw,ch);const data=c.getImageData(0,0,cw,ch),p=data.data;
  if(k==='kidDirections'){
   // The directional sheet has pale studio matte pixels; discard contiguous
   // background from each tile without affecting the coloured character.
   const seen=new Uint8Array(cw*ch),queue=[];
   const push=(xx,yy)=>{if(xx<0||yy<0||xx>=cw||yy>=ch)return;const q=yy*cw+xx,i=q*4;if(seen[q])return;seen[q]=1;const min=Math.min(p[i],p[i+1],p[i+2]),max=Math.max(p[i],p[i+1],p[i+2]);if(p[i+3]<25||min>155&&max-min<35){p[i+3]=0;queue.push(q)}};
   for(let xx=0;xx<cw;xx++){push(xx,0);push(xx,ch-1)}for(let yy=0;yy<ch;yy++){push(0,yy);push(cw-1,yy)}
   for(let i=0;i<queue.length;i++){const q=queue[i],xx=q%cw,yy=Math.floor(q/cw);push(xx-1,yy);push(xx+1,yy);push(xx,yy-1);push(xx,yy+1)}
   c.putImageData(data,0,0);
  }
  let left=cw,right=-1,top=ch,bottom=-1;
  for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++)if(p[(yy*cw+xx)*4+3]>35){left=Math.min(left,xx);right=Math.max(right,xx);top=Math.min(top,yy);bottom=Math.max(bottom,yy)}
  if(right>left&&bottom>top){source=cv;box=[left,top,right-left+1,bottom-top+1]}
 }catch{}

 const sprite={img:source,box};familyCropCache.set(id,sprite);return sprite
}
// Determine three nearby safe positions without using the moving-child objects
// themselves in collision detection. Movement is cosmetic, not simulation time.
const familyPaths=new Map();
function familyActorSpots(loc){
 const home=loc==='home',key=loc+':'+(home?household().active:'');
 const v=familyPaths.get(key);if(v)return v;
 const objs=WORLD[loc].objects.filter(o=>!['door','pet','npc','water'].includes(o.type)),valid=(x,y)=>(home?eleganceWalkable(x,y):cityWalkable(loc,x,y))&&!objs.some(o=>{const [ox,oy,ow,oh]=o.footprint||[o.x,o.y,o.w,o.h];return x>ox-16&&x<ox+ow+16&&y>oy-8&&y<oy+oh+15});
 const centers={home:[[220,218],[246,266],[218,302]],nursery:[[220,225],[242,276],[180,300]],school:[[207,206],[265,236],[181,286]],lake:[[165,232],[270,266],[220,300]],plaza:[[105,275],[335,281],[222,302]]}[loc]||[[220,250],[250,285],[185,300]];
 const spots=centers.map(([x,y])=>{let best=null;for(let yy=150;yy<=320;yy+=10)for(let xx=50;xx<=390;xx+=10){if(!valid(xx,yy))continue;const dist=Math.hypot(xx-x,yy-y);if(!best||dist<best.dist)best={x:xx,y:yy,dist}}if(!best)return null;const {x:bx,y:by}=best;let end=[bx,by];for(const [dx,dy] of [[34,0],[-34,0],[0,30],[0,-30]]){if([0,.25,.5,.75,1].every(t=>valid(bx+dx*t,by+dy*t))){end=[bx+dx,by+dy];break}}return [[bx,by],end]});
 familyPaths.set(key,spots);return spots
}
function familySceneChildren(loc){
 if(!state||!['home','nursery','school','lake','plaza','residential'].includes(loc))return [];
 const all=family().children.filter(b=>childStage(b).id!=='baby'&&childLocation(b)===loc);
 const g=generations().grandchildren.filter(x=>childStage(x).id!=='baby'&&x.lastVisit===state.day&&adultVisiting(babyById(x.parent))&&((childStage(x).id==='toddler'?'nursery':'home')===loc));
 const slots=familyActorSpots(loc);
 return all.concat(g).slice(0,3).flatMap((b,i)=>{
  const path=slots[i];if(!path)return [];const grand=g.includes(b),action=(grand?'grand-':'child-')+b.id;
  const stopped=selected?.action===action||modal.open||!artMotionAllowed(),phase=((Date.now()/1000+i*2.7)%9)/9;
  let t=phase<.38?phase/.38:phase<.50?1:phase<.88?1-(phase-.50)/.38:0;
  if(stopped)t=0;const [a,z]=path,walking=!stopped&&((phase<.38)||(phase>=.50&&phase<.88))&&(a[0]!==z[0]||a[1]!==z[1]);
  const fixed=selected?.action===action?selected.at:null,x=fixed?fixed[0]:a[0]+(z[0]-a[0])*t,y=fixed?fixed[1]:a[1]+(z[1]-a[1])*t,dx=(z[0]-a[0])*(phase<.5?1:-1),dy=(z[1]-a[1])*(phase<.5?1:-1);
  const facing=!walking?'down':Math.abs(dx)>=Math.abs(dy)?(dx>=0?'right':'left'):(dy>=0?'down':'up');
  const h={toddler:53,school:78,teen:102,adult:113}[childStage(b).id];
  const follow=lw().childFollow;if(!grand&&follow?.id===b.id&&follow.loc===loc&&follow.until>=nowGame()&&page==='scene'&&sceneName===loc){const fx=Math.max(32,Math.min(W-32,pos[0]+(playerFacing==='left'?-24:24))),fy=Math.max(110,Math.min(H-35,pos[1]+6));return [{type:'child',b,grand,x:fx-18,y:fy-h,w:36,h,label:b.name,action,at:[fx,fy],facing:playerFacing,walking:walkingActive}]}
  return [{type:'child',b,grand,x:x-18,y:y-h,w:36,h,label:b.name,action,at:[x,y],facing,walking}]
 })
}
function drawChild(c,o){
 const b=o.b,stage=childStage(b).id,idx={toddler:0,school:1,teen:2,adult:2}[stage],row=b.sex==='girl'?0:1,dir=o.facing,side=dir==='left'||dir==='right';
 let sprite=((side||dir==='up')?familySprite('kidDirections',idx*2+(dir==='up'?1:0),row,6,2):null)||(stage==='adult'?artSprite('people',b.sex==='girl'?'player:Brünett':'Alexander'):null)||familySprite('kids',idx,row,3,2);
 sprite=b18ChildSprite(sprite,b);const x=o.x+o.w/2,y=o.y+o.h;
 c.save();c.translate(x,y);ellipse(c,0,2,Math.max(7,o.h*.12),3,'#20131b55');
 if(sprite){const [sx,sy,sw,sh]=sprite.box,h=o.h*depthScale(y),w=sw*h/sh,phase=o.walking?Math.sin(Date.now()/105):0;if(dir==='left')c.scale(-1,1);
  // Upper body stays steady; a small opposing leg swing is drawn in two slices.
  const split=Math.round(sh*.68),topH=h*split/sh;c.drawImage(sprite.img,sx,sy,sw,split,-w/2,-h-Math.abs(phase)*1.3,w,topH+1);
  const mid=Math.floor(sw/2),dw=w*mid/sw;
  for(let i=0;i<2;i++){const xx=i===0?0:mid,ww=i===0?mid:sw-mid,ratio=w*ww/sw,leg=phase*(i?1:-1);c.drawImage(sprite.img,sx+xx,sy+split,ww,sh-split,-w/2+(i?dw:0)+leg*1.6,-h+topH,ratio,h-topH-Math.max(0,leg)*2)}
 }else{ellipse(c,0,-o.h*.8,o.h*.1,o.h*.12,'#c7a38b');rect(c,-o.h*.11,-o.h*.68,o.h*.22,o.h*.39,b.sex==='girl'?'#875362':'#667761',5);rect(c,-o.h*.08,-o.h*.29,o.h*.06,o.h*.29,'#40343e',2);rect(c,o.h*.02,-o.h*.29,o.h*.06,o.h*.29,'#40343e',2)}
 c.restore()
}
const ageArtCache=new Map();
function agedSprite(sprite,who){
 if(!sprite||!state||!state.life)return sprite;const age=adultAge(who),strength=age<40?0:Math.min(.88,(age-40)/43);if(!strength)return sprite;
 const [x,y,w,h]=sprite.box,key=[who,Math.round(strength*10),x,y,w,h].join(':');
 // Use identity of the source as well, because outfits and walking frames differ.
 let cache=ageArtCache.get(sprite.img);if(!cache){cache=new Map();ageArtCache.set(sprite.img,cache);if(ageArtCache.size>100)ageArtCache.delete(ageArtCache.keys().next().value)}if(cache.has(key))return cache.get(key);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(sprite.img,x,y,w,h,0,0,w,h);const data=c.getImageData(0,0,w,h),p=data.data;
 for(let yy=0;yy<h*.28;yy++)for(let xx=0;xx<w;xx++){let i=(yy*w+xx)*4;if(p[i+3]<45)continue;const r=p[i],g=p[i+1],b=p[i+2],lum=(r+g+b)/3,ry=yy/h;if(lum>170||r-g>30&&r>125||ry>.16&&xx>w*.34&&xx<w*.66)continue;const mix=strength*(ry<.15?1:.4),gray=Math.min(210,lum*1.45+35);for(let j=0;j<3;j++)p[i+j]=Math.round(p[i+j]*(1-mix)+gray*mix)}
 c.putImageData(data,0,0);const out={img:cv,box:[0,0,w,h],anchor:sprite.anchor};cache.set(key,out);return out
}
function drawNurseryFurniture(c){
 const n=family().nursery.selected,items=[[n.crib==='ivory'?1:0,0,49,140,111,97],[2,0,323,174,88,103],[n.chair==='sage'?1:0,1,13,226,101,110]];
 if(n.clothes)items.push([2,1,295,280,39,34]);
 for(const [col,row,x,y,w,h] of items){const s=familySprite('furniture',col,row,3,2);if(s){ellipse(c,x+w/2,y+h-5,w*.45,7,'#1a131366');artFit(c,s,x,y,w,h,'stretch')}}
}
function careVignette(kind){const index={carry:0,feed:1,sleep:2,change:3,play:4,steps:5,cuddle:0,read:4,words:4}[kind];return index===undefined?'':'<div class="care-vignette care-cell-'+index+' care-kind-'+kind+'" role="img" aria-label="Animierter Familienmoment"></div>'}
setInterval(()=>{if(typeof state!=='undefined'&&state&&page==='scene'&&cv&&!raf&&!modal.open&&!document.hidden&&artMotionAllowed()&&family().children.length&&['home','nursery','school','lake','plaza'].includes(sceneName)&&familySceneChildren(sceneName).some(o=>o.walking))drawScene()},120)

function paintNurseryPreview(){const el=document.querySelector('#nurseryPreview');if(!el||!state)return;const c=el.getContext('2d');el.width=W*2;el.height=H*2;c.scale(2,2);if(cityFloor(c,'nursery')){drawNurseryFurniture(c);drawNurseryBaby(c)}else{rect(c,0,0,W,H,'#30252c');c.fillStyle='#e7c7a6';c.font='15px system-ui';c.fillText('Kinderzimmer wird geladen …',105,195)}}
