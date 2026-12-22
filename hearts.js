/* Hearts & Secrets: persistent optional milestones, local-only animation scenes. */
const HEART_NPCS=['Nicole','Mikhail','Dimitri','Alexander'];
const JOINT_LABEL={walk:'Gemeinsam spazieren',hug:'Umarmen',hands:'Händchen halten',kiss:'Küssen',gift:'Geschenk überreichen',coffee:'Gemeinsam entspannen',dance:'Gemeinsam tanzen',sofa:'Auf dem Sofa kuscheln',cook:'Gemeinsam kochen',bench:'Auf einer Bank entspannen'};
const JOINT_MEMORY={walk:'Ein gemeinsamer Spaziergang',hug:'Eine Umarmung',hands:'Hand in Hand',kiss:'Ein gemeinsamer Kuss',dance:'Ein gemeinsamer Tanz',sofa:'Ein gemütlicher Sofamoment',cook:'Gemeinsam gekocht',bench:'Eine ruhige Auszeit',meal:'Gemeinsam gegessen',sleepTogether:'Gemeinsam geschlafen'};
function blankHearts(){return {lastInvite:{},lastJoint:{},secrets:{},lastInitiativeDay:-1}}
function restoreHearts(d,data){
 const h=blankHearts(),s=data.hearts||{};for(const w of HEART_NPCS){
  const n=s.lastInvite?.[w];if(Number.isInteger(n)&&n>=0&&n<=d.day)h.lastInvite[w]=n;
  if(s.secrets?.[w]===true&&d.relationships[w].met)h.secrets[w]=true;
  for(const k of Object.keys(JOINT_MEMORY)){const v=s.lastJoint?.[w+':'+k];if(Number.isInteger(v)&&v>=0&&v<=d.day)h.lastJoint[w+':'+k]=v}
 }if(Number.isInteger(s.lastInitiativeDay)&&s.lastInitiativeDay>=0&&s.lastInitiativeDay<=d.day)h.lastInitiativeDay=s.lastInitiativeDay;
 d.hearts=h;return d
}
function hearts(){return state.hearts||(state.hearts=blankHearts())}
function heartInviteText(w){const r=state.relationships[w];if(!r.dates)return DATE_DATA[w].invite;
 return ({Nicole:'Ich würde gern hören, wie es dir inzwischen geht. Kaffee?',Mikhail:r.path==='romantic'?'Ich würde dich gerne wiedersehen. Am See, wenn du magst.':'Hast du Zeit für einen Spaziergang? Ich würde unser Gespräch gern fortsetzen.',Dimitri:'Unser letztes Gespräch war viel zu kurz. Lust auf eine Runde über den Marktplatz?',Alexander:'Ich habe Zeit für eine ruhige Kaffeepause. Möchtest du sie mit mir verbringen?'})[w]
}
function heartInviteReady(w){
 const h=hearts(),r=state.relationships[w],s=state.social.invites[w],last=h.lastInvite[w]??Math.max(r.talk.lastDateDay??-1,Math.floor((r.contactAt??0)/1440));
 if(h.lastInitiativeDay===state.day||planned(w)||!meetingReady(w)||r.contactAt===null||nowGame()<r.contactAt+1440||r.trust<3)return false;
 if(!s)return true;
 if(s==='declined'||s==='seen'||s==='new')return false;
 const gap=w==='Mikhail'?4:w==='Nicole'?2:3;
 return state.day-Math.max(last,r.talk.lastDateDay??-1)>=gap;
}
const SECRETS={
 Nicole:{scene:'„Ich bin nicht immer so unbeschwert, wie ich wirke. Als meine Mutter krank war, hatte ich das Gefühl, niemandem zur Last fallen zu dürfen.“',question:'„Seitdem fällt es mir schwer, um Hilfe zu bitten. Kennst du das?“',yes:'„Danke. Bei dir muss ich nicht immer funktionieren.“',no:'„Das ist in Ordnung. Ich bin froh, dass du zuhörst.“'},
 Mikhail:{scene:'Mikhail schweigt einen Moment. „Mein Vater hat Entscheidungen für die ganze Familie getroffen. Ich habe lange geglaubt, dass Loyalität bedeutet, niemals Nein zu sagen.“',question:'„Es gab einen Abend, an dem ich mich dagegen entschieden habe. Seitdem schulde ich einigen Leuten Antworten. Sollte ich dir mehr erzählen?“',yes:'„Nicht heute alles. Aber du sollst wissen: Der Name Volkov ist nicht meine ganze Geschichte.“',no:'„Gut. Manche Dinge brauchen Zeit. Danke, dass du das verstehst.“'},
 Dimitri:{scene:'Dimitri verliert sein Lächeln. „Ich habe einmal einem Menschen vertraut, der mich als Druckmittel benutzt hat. Seitdem mache ich lieber Witze, bevor jemand eine unangenehme Frage stellt.“',question:'„Mikhail weiß davon. Nicht viele andere. Möchtest du wissen, warum ich trotzdem geblieben bin?“',yes:'„Weil ich jemanden beschützen wollte. Mehr erzähle ich dir, wenn die Zeit dafür gekommen ist.“',no:'„Danke. Ich bin nicht gewohnt, dass jemand mir so viel Raum lässt.“'},
 Alexander:{scene:'„Das Café gehörte früher meinem Großvater. Als er starb, hätte ich es beinahe verkauft. Ich hatte Angst, nur sein Leben weiterzuführen statt meines eigenen.“',question:'„Jetzt fotografiere ich wieder. Es erinnert mich daran, dass ich mehr bin als der Mann hinter der Theke.“',yes:'„Das bedeutet mir viel. Vielleicht zeige ich dir beim nächsten Mal meine Fotos.“',no:'„Danke, dass du mir zugehört hast.“'}
};
function secretReady(w){const r=state.relationships[w];return !!(r?.met&&!hearts().secrets[w]&&r.dates>=1&&r.talk.days.length>=3&&talkAge(r)>=(w==='Mikhail'?7:4)&&r.trust>=(w==='Mikhail'?18:12)&&npcLocation(w)===state.location)}
function secretStart(w){if(!secretReady(w))return;showModal('<div class="encounter-dialog">'+talkHeader(w,'Ein persönlicher Moment')+'<p class="encounter-quote">'+esc(SECRETS[w].scene)+'</p>'+btn('„Ich höre dir zu.“','secretNext:'+w,'primary')+btn('Vielleicht ein anderes Mal','close','ghost')+'</div>')}
function secretNext(w){if(!secretReady(w))return;socialModal(w,'<p class="encounter-quote">'+esc(SECRETS[w].question)+'</p>'+btn('„Wenn du dich damit wohlfühlst.“','secretFinish:'+w+':yes','primary')+btn('„Du musst mir nichts erklären.“','secretFinish:'+w+':no'))}
function secretFinish(w,c){if(!secretReady(w)||!['yes','no'].includes(c))return;const r=state.relationships[w],line=SECRETS[w][c];hearts().secrets[w]=true;r.trust=clamp(r.trust+2);r.respect=clamp(r.respect+2);relationshipMemory(w,'Ein Stück Vergangenheit',line);remember('Ein vertrautes Gespräch mit '+w,line);advance(12);save();socialModal(w,'<p>'+esc(line)+'</p>'+btn('Weiter','finish','primary'))}
const LATE_DATES={
 Nicole:[
 ['Nicole schaut in ihre Tasse. „Was möchtest du in Ravenwood als Nächstes ausprobieren?“','„Ein neues Hobby wäre schön.“','„Dann machen wir eine Liste voller kleiner Abenteuer.“','„Ich möchte erst einmal ankommen.“','„Das ist genauso wertvoll.“'],
 ['„Ich habe heute ein altes Foto meiner Familie wiedergefunden. Gibt es etwas, das dich an Zuhause erinnert?“','„Ein bestimmter Duft.“','„Das verstehe ich sofort.“','„Die Menschen, die mir wichtig sind.“','„Dann lass uns neue Erinnerungen sammeln.“']],
 Mikhail:[
 ['Am Ufer schaut Mikhail über das Wasser. „Was ist dir wichtiger: Sicherheit oder Freiheit?“','„Freiheit, selbst zu entscheiden.“','„Das ist ein guter Grundsatz.“','„Ein Ort, an dem ich mich sicher fühle.“','„Das sollte niemand dir nehmen.“'],
 ['„Ich war lange nicht mehr an diesem Teil des Sees. Die Stille tut gut.“','„Wir können einfach eine Weile hierbleiben.“','„Gern.“ Er entspannt sich sichtbar.','„Was würdest du anders machen, wenn du neu anfangen könntest?“','„Weniger für andere entscheiden. Mehr für mich.“']],
 Dimitri:[
 ['Dimitri deutet auf die alten Häuser. „Wenn du für einen Tag alles machen könntest, was würdest du tun?“','„Ohne Plan losfahren.“','„Das klingt verdächtig nach meinem besten Wochenende.“','„Den ganzen Tag nichts tun.“','„Auch eine Kunst, die ich noch lernen muss.“'],
 ['„Ich habe heute fast einen freien Abend. Ein Wunder, oder?“','„Dann sollten wir ihn genießen.“','„Einverstanden. Keine Eile.“','„Du solltest öfter Zeit für dich nehmen.“','„Vielleicht hast du recht.“']],
 Alexander:[
 ['Alexander stellt seine Kamera neben die Tassen. „Welche Jahreszeit würdest du gerne für immer festhalten?“','„Den Herbst.“','„Das Licht hier ist dann besonders schön.“','„Ich mag jede Jahreszeit auf ihre Weise.“','„Dann gibt es viel zu entdecken.“'],
 ['„Ich probiere gerade ein neues Kuchenrezept. Was ist dein perfekter freier Tag?“','„Lesen und ein Spaziergang.“','„Klingt nach einem Tag, den ich auch gern hätte.“','„Einfach Zeit für mich.“','„Manchmal braucht man genau das.“']]
};
function heartDateContent(w,base){const r=state.relationships[w];if(r.dates<3)return base;const q=partner(w)?PARTNER_DATES[w][(r.dates-3)%PARTNER_DATES[w].length]:LATE_DATES[w][(r.dates-3)%2];const choices=[[q[1],q[2],3,3,0],[q[3],q[4],2,4,0]];if(w!=='Nicole'&&flirtReady(w)&&r.path!=='friend')choices.push(['„Ich freue mich, noch mehr Zeit mit dir zu verbringen.“',w==='Mikhail'?'„Das tue ich auch.“':'„Mir geht es genauso.“',3,2,2]);return {...base,scene:q[0],choices,late:true}}
let jointContext=null;
function jointPresent(w){return npcLocation(w)===state.location||state.location==='home'&&shadows().afterGuest?.who===w&&shadows().afterGuest.until>=nowGame()&&partner(w)||jointContext?.session===state&&jointContext.who===w&&jointContext.day===state.day&&jointContext.loc===state.location&&nowGame()>=jointContext.at&&nowGame()-jointContext.at<=60}
function jointAllowed(w,k){const r=state.relationships[w];if(!r?.met||!jointPresent(w)||hearts().lastJoint[w+':'+k]===state.day)return false;
 if(k==='walk')return ['lake','plaza'].includes(state.location)&&r.dates>=1;
 if(k==='hug')return r.trust>=10&&r.talk.days.length>=3;
 if(k==='hands')return w!=='Nicole'&&r.path==='romantic'&&r.dates>=2&&r.talk.dateDays.length>=2&&r.trust>=12&&flirtReady(w);
 if(k==='kiss')return w!=='Nicole'&&r.path==='romantic'&&r.kissed;
 if(k==='bench')return state.location==='lake'&&(partner(w)||r.path==='romantic'&&r.kissed)&&r.trust>=8;
 if(k==='dance')return ['home','lounge','manor'].includes(state.location)&&(partner(w)||w==='Nicole'&&r.trust>=12);
 if(k==='sofa')return state.location==='home'&&partner(w);
 if(k==='cook')return state.location==='home'&&r.trust>=10&&state.money>=8;
 return false
}
function jointButtons(w){const ks=Object.keys(JOINT_MEMORY).filter(k=>jointAllowed(w,k));return ks.length?btn('Gemeinsame Momente','jointMenu:'+w):''}
function jointMenu(w){if(!jointPresent(w))return;const ks=Object.keys(JOINT_MEMORY).filter(k=>jointAllowed(w,k));socialModal('Zeit mit '+w,ks.map(k=>btn(JOINT_LABEL[k],'jointAsk:'+w+':'+k)).join('')+(!ks.length?'<p class="note">Für heute gibt es keine weiteren gemeinsamen Aktivitäten.</p>':'')+btn('Weiter','finish','ghost'))}
const JOINT_CONSENT={Nicole:'„Sehr gern!“',Mikhail:'Er nickt. „Wenn du das möchtest.“',Dimitri:'Er lächelt. „Gern. Ganz ohne Eile.“',Alexander:'„Das würde mich freuen.“'};
function jointAsk(w,k){if(!jointAllowed(w,k))return;socialModal(JOINT_LABEL[k],'<p class="encounter-quote">'+esc(JOINT_CONSENT[w])+'</p><p class="note">Möchtest du diesen Moment mit '+esc(w)+' teilen?</p>'+btn('Ja, gerne','jointDo:'+w+':'+k,'primary')+btn('Lieber nicht','jointMenu:'+w))}
function jointDo(w,k){if(!jointAllowed(w,k))return;if(k==='cook'&&!spend(8))return;hearts().lastJoint[w+':'+k]=state.day;const t=JOINT_MEMORY[k];advance(k==='cook'?30:['walk','dance','bench','sofa'].includes(k)?15:3);if(k==='cook'){change('hunger',40);skill('Kochen')}change('mood',5);change('social',5);relationshipMemory(w,t,'Wir haben uns bewusst Zeit füreinander genommen.');remember(t,'Ein Moment mit '+w+'.');save();showJointMoment(w,k,t,JOINT_CONSENT[w])}
function heartDispatch(a,b,c){switch(a){case 'secretStart':secretStart(b);break;case 'secretNext':secretNext(b);break;case 'secretFinish':secretFinish(b,c);break;case 'jointMenu':jointMenu(b);break;case 'jointAsk':jointAsk(b,c);break;case 'jointDo':jointDo(b,c);break;default:return false}return true}
let heartArt=null,jointAnimation=0;
function heartImage(){if(!heartArt&&typeof Image!=='undefined'){heartArt=new Image();heartArt.src='./ravenwood-hearts.png'}return heartArt}
function jointPose(c,w,k,alpha=1,dy=0){
 const img=heartImage();if(!eleganceLoaded(img))return false;
 const row=HEART_NPCS.indexOf(w),col={gift:0,hug:1,hands:2,kiss:3}[k];if(row<0||col===undefined||w==='Nicole'&&k==='kiss')return false;
 const xs=[0,310,620,930,1245],ys=[0,318,636,951,1263];
 c.save();c.globalAlpha=alpha;artFit(c,{img,box:[xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row]]},105,7+dy,270,240);c.restore();return true
}
function jointDraw(c,w,k,loc,p){
 const W=480,H=270;const moving=artMotionAllowed(),walk=k==='walk';
 const bg=loc==='home'?residenceArt():cityImage(loc);
 c.clearRect(0,0,W,H);c.fillStyle='#242029';c.fillRect(0,0,W,H);
 if(eleganceLoaded(bg)){c.save();c.globalAlpha=.72;const s=Math.max(W/bg.naturalWidth,H/bg.naturalHeight);const dw=bg.naturalWidth*s,dh=bg.naturalHeight*s;c.drawImage(bg,(W-dw)/2+(walk&&moving?Math.sin(p*Math.PI)*-8:0),(H-dh)/2,dw,dh);c.restore()}
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c17264a');g.addColorStop(.8,'#251a2377');g.addColorStop(1,'#19151bee');c.fillStyle=g;c.fillRect(0,0,W,H);
 const phase=moving?Math.min(1,p*3):1,shift=walk&&moving?Math.sin(p*Math.PI)*50-25:0,bob=moving?Math.sin(p*8*Math.PI)*1.3:0;
 c.fillStyle='#160f1670';c.beginPath();c.ellipse(240+shift,246,66,8,0,0,2*Math.PI);c.fill();
 const hasPose=sharedKind(k)?eleganceLoaded(sharedImage()):['gift','hug','hands','kiss'].includes(k)&&eleganceLoaded(heartImage());
 const opacity=hasPose?Math.max(0,1-phase):1;
 if(opacity>0){c.save();c.globalAlpha=opacity;const spacing=walk?47:46-14*phase;
  const out=OUTFITS[currentOutfitId()]||OUTFITS.basic;
  const sprite=walk?directionalSprite('front',out.type,Math.floor(p*14)%3,state.profile.hair,out.color):null;
  if(sprite)artFit(c,sprite,240+shift-spacing-39,24+bob,78,221);else elegancePerson(c,240+shift-spacing,243+bob,'Player',3.65);
  elegancePerson(c,240+shift+spacing,243-bob,w,3.65);c.restore()
 }
 if(hasPose){if(sharedKind(k))sharedPose(c,w,k,phase,bob*.5,p);else jointPose(c,w,k,phase,bob*.5)}
}
function showJointMoment(w,k,title,line){
 const loc=state.location,serial=++jointAnimation;
 socialModal(title,'<canvas id="jointCanvas" class="joint-canvas" width="480" height="270" role="img" aria-label="'+esc(JOINT_LABEL[k]+' mit '+w)+'"></canvas><p class="encounter-quote">'+esc(line)+'</p>'+(sleepoverWho()===w?sleepoverButton():'')+btn('Weiter','finish','primary'));
 const canvas=document.getElementById('jointCanvas');if(!canvas||!canvas.getContext)return;const ctx=canvas.getContext('2d');heartImage();sharedImage();
 if(!artMotionAllowed()){jointDraw(ctx,w,k,loc,1);const loadArt=sharedKind(k)?sharedArt:heartArt;if(loadArt&&!eleganceLoaded(loadArt))loadArt.addEventListener('load',()=>{if(serial===jointAnimation&&modal.open)jointDraw(ctx,w,k,loc,1)},{once:true});return}
 let start=null;function frame(ts){if(serial!==jointAnimation||!modal.open||document.getElementById('jointCanvas')!==canvas)return;if(start===null)start=ts;const p=Math.min(1,(ts-start)/2400);jointDraw(ctx,w,k,loc,p);if(p<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}
