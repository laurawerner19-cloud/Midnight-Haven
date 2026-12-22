/* Dark Elegance: offline layered, replaceable painted game assets, with canvas fallback.
   Sprite rectangles live in elegance-atlas.js; logical navigation stays independent. */
const elegance={room:null,furnish:null,people:null,looks:null,cache:new Map(),ready:false};
function eleganceLoaded(img){return !!(img&&img.complete&&img.naturalWidth)}
function eleganceReady(){return eleganceLoaded(elegance.room)&&eleganceLoaded(elegance.furnish)}
function initElegance(){
 if(typeof Image==='undefined')return;
 for(const [key,file] of Object.entries({room:'elegance-room.png',rosewood:'ravenwood-rosewood.png',willow:'ravenwood-willow.png',furnish:'elegance-furnish.png',people:'elegance-people.png',looks:'elegance-looks.png',pets:'ravenwood-pets.png',products:'ravenwood-products.png',side:'ravenwood-walk-side.png',back:'ravenwood-walk-back.png',front:'ravenwood-walk-front.png',action:'ravenwood-actions.png'})){
   const img=new Image();elegance[key]=img;
   img.onload=()=>{try{if(typeof state!=='undefined'&&state){drawScene();if(modal.open)paintCatalogPreviews(modal);if(page==='profile')paintCatalogPreviews(app)}}catch(e){console.warn('Dark Elegance redraw:',e)}};
   img.onerror=()=>console.warn('Dark Elegance asset unavailable:',file);
   img.src='./'+file;
 }
}
function artSprite(group,key){const img=elegance[group],box=ELEGANCE_ATLAS[group]?.[key];return eleganceLoaded(img)&&box?{img,box}:null}
function artFit(c,s,x,y,w,h,mode='contain'){
 if(!s)return false;const [sx,sy,sw,sh]=s.box;let dw=w,dh=h;
 if(mode==='contain'){const r=Math.min(w/sw,h/sh);dw=sw*r;dh=sh*r}
 c.drawImage(s.img,sx,sy,sw,sh,x+(w-dw)/2,y+h-dh,dw,dh);return true
}
function eleganceFloor(c){if(!eleganceReady())return false;c.drawImage(residenceArt(),0,0,W,H);if(residence().art!=='room'&&eleganceLoaded(elegance[residence().art]))return true;const r=ELEGANCE_LAYOUT.rug;artFit(c,artSprite('furnish','rug:'+currentFurnish('rug')),...r,'stretch');return true}
function eleganceObject(c,o){
 if(!eleganceReady())return false;
 if(o.type==='pet'||o.type==='npc')return false;
 if(residence().art!=='room'&&eleganceLoaded(elegance[residence().art]))return true;
 if(o.type==='sofa'||o.type==='bed'){const r=ELEGANCE_LAYOUT[o.type];return artFit(c,artSprite('furnish',o.type+':'+currentFurnish(o.type)),...r,'stretch')}
 if(o.type==='table'){const r=ELEGANCE_LAYOUT.decor;artFit(c,artSprite('furnish','decor:'+currentFurnish('decor')),...r);return true}
 return true; // Kitchen, shower, wardrobe, exit and fixed plants are on the background layer.
}
function eleganceProduct(c,type,key){
 const s=artSprite('products',type+':'+key)||artSprite('furnish',type+':'+key);
 return s?artFit(c,s,10,6,180,126):false;
}
function makeTintedSprite(group,key,col){
 const cacheKey=group+':'+key+':'+col,s=artSprite(group,key);
 if(!s)return null;if(!col)return s;if(elegance.cache.has(cacheKey))return elegance.cache.get(cacheKey);
 if(typeof document==='undefined')return s;
 const [x,y,w,h]=s.box,img=document.createElement('canvas');img.width=w;img.height=h;const c=img.getContext('2d',{willReadFrequently:true});c.drawImage(s.img,x,y,w,h,0,0,w,h);
 // Recolour the berry garment only; keep skin, hair, textures and alpha channel.
 const data=c.getImageData(0,0,w,h),target=[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)];
 const p=data.data;
 for(let yy=Math.round(h*.20);yy<Math.round(h*.89);yy++)for(let xx=0;xx<w;xx++){let i=(yy*w+xx)*4;let r=p[i],g=p[i+1],b=p[i+2];if(p[i+3]<25||r-g<14||b-g<2||r-b<4||r-b>75)continue;const lum=(r+g+b)/3,ref=88;for(let j=0;j<3;j++)p[i+j]=Math.min(255,Math.max(0,target[j]*(lum/ref)))}
 c.putImageData(data,0,0);const out={img,box:[0,0,w,h]};elegance.cache.set(cacheKey,out);return out
}
// Directional originals use the same four outfit families, with cached hair and
// garment recolouring. All crops are original generated source pixels.
function directionalSprite(group,type,frame,hair,col){
 const key=type+':'+frame,s=artSprite(group,key);
 if(!s)return null;
 const cacheKey=[group,key,hair,col].join(':');
 if(elegance.cache.has(cacheKey))return elegance.cache.get(cacheKey);
 const [x,y,w,h]=s.box,img=document.createElement('canvas');img.width=w;img.height=h;
 const c=img.getContext('2d',{willReadFrequently:true});c.drawImage(s.img,x,y,w,h,0,0,w,h);
 const data=c.getImageData(0,0,w,h),p=data.data;
 let headL=w,headR=0;
 for(let yy=Math.round(h*.03);yy<Math.round(h*.18);yy++)for(let xx=0;xx<w;xx++)if(p[(yy*w+xx)*4+3]>100){headL=Math.min(headL,xx);headR=Math.max(headR,xx)}
 const target=[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)];
 const hairColor={Blond:[167,131,82],Rot:[148,70,37],Schwarz:[40,34,32]}[hair];
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){
  const i=(yy*w+xx)*4;if(p[i+3]<25)continue;
  const r=p[i],g=p[i+1],b=p[i+2],lum=(r+g+b)/3,ry=yy/h,headX=(xx-headL)/Math.max(1,headR-headL);
  // Wine coloured cloth: preserve skin, buttons, hair and shadow.
  if(ry>.19&&ry<.90&&r-g>13&&b-g>=1&&r-b>=4&&r-b<79){
   for(let j=0;j<3;j++)p[i+j]=Math.min(255,Math.max(0,target[j]*lum/88));continue;
  }
  // Restrict warm brown hair tint to head/shoulder area. In profile,
  // the exposed face is on the right, and bright skin is left unchanged.
  if(hairColor&&ry<.34&&r>g+4&&g>b+3&&lum>22&&lum<150&&(group==='back'||group==='side'&&(headX<.70||lum<66)||(group==='front'||group==='action')&&(headX<.29||headX>.71||lum<52))){
   const weight=Math.min(1,(.34-ry)*22,(150-lum)/24);
   for(let j=0;j<3;j++){const v=Math.min(255,hairColor[j]*lum/74);p[i+j]=p[i+j]*(1-weight)+v*weight}
  }
 }
 c.putImageData(data,0,0);
 const out={img,box:[0,0,w,h],anchor:WALK_ANCHORS[group]?.[key]??.5};elegance.cache.set(cacheKey,out);if(elegance.cache.size>96)elegance.cache.delete(elegance.cache.keys().next().value);return out
}
function drawDirectional(c,sprite,facing){
 const [sx,sy,sw,sh]=sprite.box,r=58/sh,w=sw*r;
 c.save();if(facing==='left'||(facing==='up'&&walkFrameIndex()>0||facing==='down'&&walkFrameIndex()===2)&&Math.floor(walkingPhase/Math.PI)%2===1)c.scale(-1,1);
 c.drawImage(sprite.img,sx,sy,sw,sh,-w*(sprite.anchor??.5),-55,w,58);
 c.restore();
}
function elegancePerson(c,x,y,who,scale=1,scenePlayer=false){
 if(typeof state==='undefined')return false;
 if(who==='Elias')return drawElias(c,x,y,scale);
 let sprite,directional=false,facing='down';
 if(who==='Player'){
  const hair=state?.profile?.hair||'Brünett',out=OUTFITS[currentOutfitId()]||OUTFITS.basic;
  const type=out.type;
  facing=scenePlayer?playerFacing:'down';
  if(scenePlayer){
   sprite=activityPose(type,hair,out.color);
   if(sprite){directional=true;facing='down'}
   const group=facing==='up'?'back':facing==='down'?'front':'side';
   sprite=sprite||directionalSprite(group,type,walkFrameIndex(),hair,out.color)||directionalSprite(group,type,0,hair,out.color);
   directional=!!sprite;
  }
  if(!sprite&&type==='sweater')sprite=makeTintedSprite('people','player:'+hair,currentOutfitId()==='basic'?null:out.color);
  else if(!sprite)sprite=makeTintedSprite('looks',type+':'+hair,out.color)||makeTintedSprite('people','player:'+hair,out.color);
 }else sprite=artSprite('people',who);
 if(!sprite)return false;
 sprite=agedSprite(sprite,who);
 if(who==='Player'&&state?.family?.pregnancy&&pregDays()>=7){if(!directional){const out=OUTFITS[currentOutfitId()]||OUTFITS.basic,base=directionalSprite('front',out.type,0,state.profile.hair,out.color);if(base){sprite=agedSprite(base,who);directional=true;facing='down'}}if(directional)sprite=pregnantSprite(sprite,facing)}
 c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,2,12,4,'#1a131366');
 if(directional)drawDirectional(c,sprite,facing);else if(who==='Player'&&scenePlayer&&walkingActive){drawWalkingArt(c,sprite,(OUTFITS[currentOutfitId()]||OUTFITS.basic).type)}else artFit(c,sprite,-16,-55,32,58);
 if(who==='Player'&&state?.home){
   hcDrawLook(c,facing);const id=currentAccessoryId(),a=ACCESSORIES[id];
   if(id==='scarf'){rect(c,-7,-37,14,4,a.color,2);rect(c,3,-34,4,10,a.color,1)}
   else if(id==='gold'&&facing==='down'){line(c,-4,-36,0,-31,a.color,.9);line(c,0,-31,4,-36,a.color,.9);ellipse(c,0,-31,1.3,1.3,a.color)}
   else if(id==='bag'){const side=facing==='left'?-1:1;line(c,-6*side,-37,9*side,-14,'#997459',1);rect(c,side===1?5:-13,-18,8,7,a.color,1)}
   else if(id==='ribbon')line(c,-5,-49,5,-49,a.color,2)
 }
 c.restore();return true
}
function eleganceWalkable(x,y){return y>=ELEGANCE_LAYOUT.walkTop&&(y<=ELEGANCE_LAYOUT.walkBottom&&x>=ELEGANCE_LAYOUT.walkLeft&&x<=ELEGANCE_LAYOUT.walkRight||y> ELEGANCE_LAYOUT.walkBottom&&y<=344&&x>=188&&x<=247)}
// Preserve the feet anchor and directional walk cycle while the silhouette
// changes progressively. Only torso rows are stretched, never head or legs.
const pregnancySprites=new WeakMap();
function pregnantSprite(sprite,facing){
 if(!state?.family?.pregnancy||pregDays()<7||!sprite)return sprite;
 const phase=pregPhase(),side=['left','right'].includes(facing),key=phase+':'+(side?'side':facing);
 let cache=pregnancySprites.get(sprite);if(!cache){cache=new Map();pregnancySprites.set(sprite,cache)}if(cache.has(key))return cache.get(key);
 const [x,y,w,h]=sprite.box,pad=Math.ceil(w*.42),img=document.createElement('canvas');img.width=w+2*pad;img.height=h;
 const c=img.getContext('2d'),strength=(side?[.16,.29,.45]:facing==='up'?[.04,.08,.12]:[.10,.19,.28])[phase];
 for(let row=0;row<h;row++){const t=row/h;let extra=Math.round(w*strength*Math.pow(Math.max(0,1-Math.abs(t-.45)/.15),1.15));c.drawImage(sprite.img,x,y+row,w,1,pad-(side?0:extra/2),row,w+extra,1)}
 const out={img,box:[0,0,img.width,h],anchor:(pad+w*(sprite.anchor??.5))/img.width};cache.set(key,out);return out
}
