/* Dark Elegance: offline layered, replaceable painted game assets, with canvas fallback.
   Sprite rectangles live in elegance-atlas.js; logical navigation stays independent. */
const elegance={room:null,furnish:null,people:null,looks:null,cache:new Map(),ready:false};
function eleganceLoaded(img){return !!(img&&img.complete&&img.naturalWidth)}
function eleganceReady(){return eleganceLoaded(elegance.room)&&eleganceLoaded(elegance.furnish)}
function initElegance(){
 if(typeof Image==='undefined')return;
 for(const [key,file] of Object.entries({room:'elegance-room.png',furnish:'elegance-furnish.png',people:'elegance-people.png',looks:'elegance-looks.png',pets:'ravenwood-pets.png',products:'ravenwood-products.png'})){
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
function eleganceFloor(c){if(!eleganceReady())return false;c.drawImage(elegance.room,0,0,W,H);const r=ELEGANCE_LAYOUT.rug;artFit(c,artSprite('furnish','rug:'+currentFurnish('rug')),...r,'stretch');return true}
function eleganceObject(c,o){
 if(!eleganceReady())return false;
 if(o.type==='pet'||o.type==='npc')return false;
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
function elegancePerson(c,x,y,who,scale=1,scenePlayer=false){
 if(typeof state==='undefined')return false;
 let sprite;
 if(who==='Player'){
  const hair=state?.profile?.hair||'Brünett',out=OUTFITS[currentOutfitId()]||OUTFITS.basic;
  const type=out.type;
  if(type==='sweater')sprite=makeTintedSprite('people','player:'+hair,currentOutfitId()==='basic'?null:out.color);
  else sprite=makeTintedSprite('looks',type+':'+hair,out.color)||makeTintedSprite('people','player:'+hair,out.color);
 }else sprite=artSprite('people',who);
 if(!sprite)return false;
 c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,2,12,4,'#1a131366');
 if(who==='Player'&&scenePlayer&&walkingActive){drawWalkingArt(c,sprite,(OUTFITS[currentOutfitId()]||OUTFITS.basic).type)}else artFit(c,sprite,-16,-55,32,58);
 if(who==='Player'&&state?.home){
   const id=currentAccessoryId(),a=ACCESSORIES[id];
   if(id==='scarf'){rect(c,-7,-37,14,4,a.color,2);rect(c,3,-34,4,10,a.color,1)}
   else if(id==='gold'){line(c,-4,-36,0,-31,a.color,.9);line(c,0,-31,4,-36,a.color,.9);ellipse(c,0,-31,1.3,1.3,a.color)}
   else if(id==='bag'){line(c,-6,-37,9,-14,'#997459',1);rect(c,5,-18,8,7,a.color,1)}
   else if(id==='ribbon')line(c,-5,-49,5,-49,a.color,2)
 }
 c.restore();return true
}
function eleganceWalkable(x,y){return y>=ELEGANCE_LAYOUT.walkTop&&(y<=ELEGANCE_LAYOUT.walkBottom&&x>=ELEGANCE_LAYOUT.walkLeft&&x<=ELEGANCE_LAYOUT.walkRight||y> ELEGANCE_LAYOUT.walkBottom&&y<=344&&x>=188&&x<=247)}
