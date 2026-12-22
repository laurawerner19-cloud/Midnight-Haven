/* Short scene interactions. The game effect commits exactly once after the
   visual sequence. Cancelling by leaving the page never charges or advances time. */
let sceneActivity=null,activityFrame=0;
const ACTIVITY_TYPES={coffee:['coffee','Kaffee trinken',1650],cafe:['coffee','Kaffee genießen',1650],read:['read','Lesen',1800],eat:['cook','Kochen',1700],sleep:['sleep','Schlafen',1250],rest:['rest','Ausruhen',1300]};
function startSceneActivity(a,done){
 const spec=ACTIVITY_TYPES[a];
 if(!spec||page!=='scene'||!cv||modal.open||selected?.action!==a||raf||!artMotionAllowed())return false;
 if(sceneActivity)return true;
 if((a==='eat'&&state.money<5)||(a==='cafe'&&state.money<8))return false;
 const [kind,label,duration]=spec;
 sceneActivity={kind,label,duration,progress:0,location:state.location,slot,done};
 if(kind==='cook')playerFacing='up';
 else if(kind==='coffee'||kind==='read')playerFacing='down';
 const el=document.querySelector('#sceneAction');
 if(el)el.innerHTML='<div class="stack" style="width:100%;gap:5px"><div class="row between"><strong style="font-size:13px">'+label+' …</strong><small>Bitte kurz warten</small></div><div class="action-progress" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100"><i id="activityProgress"></i></div></div>';
 let first=null;
 function frame(ts){
  if(!sceneActivity)return;
  if(first===null)first=ts;
  const effect=sceneActivity;effect.progress=Math.min(1,(ts-first)/effect.duration);
  const bar=document.querySelector('#activityProgress');if(bar)bar.style.width=Math.round(effect.progress*100)+'%';
  if(effect.progress>=1){
   sceneActivity=null;activityFrame=0;
   if(state&&slot===effect.slot&&state.location===effect.location)effect.done();
   return
  }
  drawScene();activityFrame=requestAnimationFrame(frame)
 }
 drawScene();activityFrame=requestAnimationFrame(frame);return true
}
function cancelSceneActivity(){if(activityFrame)cancelAnimationFrame(activityFrame);activityFrame=0;sceneActivity=null}
function activityPose(type,hair,col){
 if(!sceneActivity||!['coffee','read'].includes(sceneActivity.kind))return null;
 const n=sceneActivity.progress,second=n>.32&&n<.79;
 const frame=(sceneActivity.kind==='read'?2:0)+(second?1:0);
 return directionalSprite('action',type,frame,hair,col)
}
function drawActivityEffect(c){
 if(!sceneActivity)return;const {kind,progress:t}=sceneActivity;
 if(kind==='coffee'||kind==='cook'){
  const scale=SCENE_PLAYER_SCALE*depthScale(pos[1]),x=kind==='cook'?322:pos[0],y=kind==='cook'?117:pos[1]-(t>.32&&t<.79?44:34)*scale;
  c.save();c.lineWidth=1.5;c.lineCap='round';
  for(let i=0;i<3;i++){const f=(t*2+i/3)%1,dx=(i-1)*4;c.strokeStyle='rgba(245,224,201,'+(.6*Math.sin(f*Math.PI))+')';c.beginPath();c.moveTo(x+dx,y-3-f*17);c.bezierCurveTo(x+dx+4,y-8-f*17,x+dx-4,y-11-f*17,x+dx+1,y-16-f*17);c.stroke()}
  c.restore()
 }else if(kind==='sleep'){rect(c,0,0,W,H,'rgba(24,22,32,'+Math.min(.93,t*1.1)+')')}
 else if(kind==='rest'){
  const x=pos[0],y=pos[1]-65;c.save();const r=36+7*Math.sin(t*Math.PI);const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(242,198,134,.06)');g.addColorStop(1,'rgba(242,198,134,0)');rect(c,x-r,y-r,r*2,r*2,g);c.restore();
 }
}
