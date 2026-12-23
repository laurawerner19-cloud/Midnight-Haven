/* Living Ravenwood: deterministic schedules, optional social events and romance. */
const LIVING_NPCS={
 Nicole:{schedule:[[0,'away'],[420,'plaza'],[720,'cafe'],[1080,'away']],message:'Ich habe gerade an dich gedacht. Wie läuft dein Tag?',call:'Ich wollte einfach mal deine Stimme hören. Hast du kurz Zeit?',visit:'Nicole bringt dir einen Kaffee und fragt, ob du eine kleine Pause brauchst.'},
 Mikhail:{schedule:[[0,'away'],[420,'plaza'],[660,'away'],[1020,'lake'],[1260,'away']],message:'Ein ruhiger Moment ist selten. Ich hoffe, du hast heute einen gefunden.',call:'Bist du gerade frei? Ich möchte kurz mit dir sprechen.',visit:'Mikhail steht unangekündigt im Buchladen. „Ich war in der Nähe. Darf ich kurz bleiben?“'},
 Dimitri:{schedule:[[0,'away'],[480,'plaza'],[720,'away'],[960,'cafe'],[1200,'away']],message:'Ich habe heute tatsächlich ein Buch gekauft. Das ist eindeutig dein Einfluss.',call:'Keine Sorge, ich habe keinen Ärger gemacht. Ich wollte nur Hallo sagen.',visit:'Dimitri taucht zwischen den Regalen auf. „Ich brauche eine Empfehlung. Überrasche mich.“'},
 Alexander:{schedule:[[0,'away'],[420,'cafe'],[1080,'lake'],[1200,'away']],message:'Heute riecht das ganze Café nach Zimt. Ich musste an deinen Buchladen denken.',call:'Ich mache gerade eine Pause. Wie geht es dir?',visit:'Alexander kommt mit einer kleinen Tüte Gebäck vorbei. „Von nebenan – falls du etwas für die Pause brauchst.“'}
};
const RIVALS={
 Mikhail:{name:'Elena Morozova',intro:'Elena kennt Mikhail seit Jahren und sucht seine Nähe. Du bemerkst, dass sie ihn am See anspricht.',talk:'„Wir kennen uns schon lange. Ravenwood ist kleiner, als du denkst.“',update:'Elena hat Mikhail zu einer Ausstellung eingeladen. Ob daraus etwas wird, liegt nicht allein an dir.'},
 Dimitri:{name:'Viktoria Reed',intro:'Viktoria lacht mit Dimitri über einen Insiderwitz. Offenbar verstehen die beiden sich gut.',talk:'„Dimitri und ich haben uns vor einer Weile kennengelernt. Er ist ziemlich unterhaltsam.“',update:'Viktoria verbringt gelegentlich Zeit mit Dimitri. Ihre Bekanntschaft wächst unabhängig von dir.'},
 Alexander:{name:'Clara West',intro:'Clara unterhält sich angeregt mit Alexander im Café und schlägt einen gemeinsamen Fotospaziergang vor.',talk:'„Alexander hat ein gutes Auge für die Stadt. Ich fotografiere auch gern.“',update:'Clara und Alexander haben gemeinsam fotografiert. Sie würde ihn gerne näher kennenlernen.'}
};
const DATE_SECOND={
 Nicole:{scene:'Nicole nimmt am Fenster Platz. „Ich glaube, wir haben beide mehr Geschichten, als wir erzählen.“ Sie fragt dich nach einem kleinen Wunsch für dein neues Leben.',choices:[['„Mehr Abende mit guten Freunden.“','„Dann machen wir das zur Tradition.“',7,5,0],['„Ein Zuhause, in dem ich mich frei fühle.“','„Das hast du verdient.“',4,6,0]]},
 Mikhail:{scene:'Am Ufer herrscht Stille. Mikhail nimmt seine Handschuhe ab. „Die meisten Menschen erwarten etwas von mir. Bei dir weiß ich nie, was als Nächstes kommt.“',choices:[['„Vielleicht will ich einfach nur deine Nähe.“','Er hält deinen Blick. „Das ist neu für mich.“',7,5,6],['„Du musst nicht immer stark sein.“','„Nicht viele Menschen würden das verstehen.“',4,6,0],['„Ich möchte, dass wir Freunde bleiben.“','Er nickt. „Ich respektiere das.“',4,4,0]]},
 Dimitri:{scene:'Dimitri erzählt dir von einem Ort, an dem er früher immer Zuflucht gesucht hat. Für einen Moment verschwinden seine üblichen Scherze.',choices:[['„Ich mag diese Seite an dir.“','„Dann sollte ich sie dir wohl öfter zeigen.“',7,5,6],['„Danke, dass du mir das erzählst.“','Er lächelt ernst. „Gerne.“',4,6,0],['„Ich schätze dich als Freund.“','„Dann bin ich gern dein Freund.“',4,4,0]]},
 Alexander:{scene:'Alexander zeigt dir ein Foto vom See im Morgenlicht. „Ich mag Momente, die man fast übersieht. Welche möchtest du nie vergessen?“',choices:[['„Vielleicht gerade diesen hier.“','Sein Lächeln wird ganz still. „Ich auch.“',7,5,6],['„Einfach die kleinen Dinge.“','„Die sind meistens die größten.“',4,6,0],['„Momente mit Freunden.“','„Dann sammeln wir noch viele.“',4,4,0]]}
};
const ROMANCE={
 Mikhail:{kiss:'Mikhail bleibt stehen. Sein Blick wandert zu deinen Lippen, doch er hält Abstand. „Darf ich dich küssen?“',yes:'Er wartet auf dein Ja und küsst dich vorsichtig. Für einen Augenblick gibt es nur euch beide.',ask:'„Ich möchte nicht länger so tun, als wäre das hier nur Zufall. Möchtest du mit mir zusammen sein?“',together:'„Dann versuchen wir es. Du und ich – und du entscheidest immer selbst.“'},
 Dimitri:{kiss:'Dimitri verstummt mitten im Satz. „Ich würde dich wirklich gerne küssen. Darf ich?“',yes:'Als du zustimmst, lächelt er und küsst dich sanft.',ask:'„Ich meine das ernst, auch wenn ich sonst so viel scherze. Möchtest du mit mir zusammen sein?“',together:'„Dann ist das unser Anfang.“ Er lächelt.'},
 Alexander:{kiss:'Alexander lächelt verlegen. „Wäre es okay, wenn ich dich küsse?“',yes:'Nach deinem Ja beugt er sich zu dir. Der Kuss fühlt sich warm und vertraut an.',ask:'„Ich freue mich jeden Tag auf dich. Möchtest du mit mir zusammen sein?“',together:'„Das macht mich wirklich glücklich.“'}
};
function blankLiving(){return {inbox:[],serial:0,lastContact:{},lastVisitDay:-1,visit:null,rivals:{},memories:[]}}
function restoreLiving(d,old){
 const l=blankLiving(),src=old.living||{};
 l.lastVisitDay=Number.isInteger(src.lastVisitDay)?Math.min(d.day,Math.max(-1,src.lastVisitDay)):-1;
 if(src.visit&&Object.hasOwn(LIVING_NPCS,src.visit.who)&&src.visit.day===d.day&&Number.isInteger(src.visit.until)&&src.visit.until>=nowGame(d))l.visit={who:src.visit.who,day:d.day,until:src.visit.until};
 for(const w of Object.keys(LIVING_NPCS)){
  const r=d.relationships[w], v=old.relationships?.[w]||{};
  r.jealousyDiscussed=!!v.jealousyDiscussed;
  r.kissed=!!v.kissed&&w!=='Nicole'&&r.dates>=2;
  r.bond=w!=='Nicole'&&r.kissed&&r.dates>=3&&v.bond==='together'&&r.path==='romantic'?'together':'single';
  r.romancePromptAt=Number.isSafeInteger(v.romancePromptAt)?Math.min(v.romancePromptAt,nowGame(d)):null;
  if(r.contact&&Number.isSafeInteger(src.lastContact?.[w]))l.lastContact[w]=Math.min(d.day,src.lastContact[w]);
  if(Object.hasOwn(RIVALS,w)&&src.rivals?.[w]){
   const x=src.rivals[w];if(Number.isInteger(x.since)&&x.since>=0&&x.since<=d.day)l.rivals[w]={since:x.since,stage:clamp(Math.trunc(Number(x.stage)||1),1,3),seen:clamp(Math.trunc(Number(x.seen)||0),0,3),talkPending:!!x.talkPending};
  }
 }
 const ids=new Set();
 if(Array.isArray(src.inbox))for(const m of src.inbox.slice(-80)){
  if(!m||!Object.hasOwn(LIVING_NPCS,m.who)||!d.relationships[m.who].contact||!['message','call'].includes(m.kind)||!Number.isSafeInteger(m.id)||m.id<1||ids.has(m.id)||!Number.isSafeInteger(m.at)||m.at<0||m.at>nowGame(d))continue;
  ids.add(m.id);l.serial=Math.max(l.serial,m.id);l.inbox.push({id:m.id,who:m.who,kind:m.kind,at:m.at,reply:['warm','later','decline','missed'].includes(m.reply)?m.reply:null,read:!!m.read,text:typeof m.text==='string'?m.text.slice(0,500):null,source:['partner','rumor','society'].includes(m.source)?m.source:null});
 }
 if(Array.isArray(src.memories))l.memories=src.memories.filter(m=>m&&Object.hasOwn(LIVING_NPCS,m.who)&&typeof m.title==='string'&&typeof m.body==='string'&&Number.isSafeInteger(m.at)&&m.at>=0&&m.at<=nowGame(d)).slice(0,200).map(m=>({who:m.who,title:m.title.slice(0,100),body:m.body.slice(0,500),at:m.at}));
 d.living=l;return d;
}
function relationshipMemory(w,title,body){if(state?.living17&&/Erste Begegnung|Treffen|Hochzeit|Geschenk|Geburt|Liebes|Verlobung|Erinnerung/.test(title))lwRemember(w,title,body);state.living.memories.unshift({who:w,title,body,at:nowGame()});state.living.memories=state.living.memories.slice(0,200)}
function npcLocation(w){
 if(!state||!Object.hasOwn(LIVING_NPCS,w))return 'away';
 const weddingLoc=weddingAt(w);if(weddingLoc)return weddingLoc;
 if(guestAt(w))return 'home';const hcLoc=hcFollowLoc(w)||hcDateAt(w)||hcTripAt(w);if(hcLoc)return hcLoc;
 const date=state.social.appointments.find(a=>a.who===w&&a.status==='planned'&&nowGame()>=a.at-30&&nowGame()<=a.at+45);
 if(date)return DATE_DATA[w].loc;
 const v=state.living.visit;if(v?.who===w&&v.until>=nowGame())return 'shop';
 const festival=societyEventLoc(w);if(festival)return festival;
 if(residencePresent(w))return 'home';
 return b18Schedule(w,lwSchedule(w,societySchedule(w,LIVING_NPCS[w].schedule.filter(([t])=>t<=state.minutes).at(-1)?.[1]||'away')));
}
/* Fixed, non-overlapping positions per location, reused for drawing and hit tests. */
const NPC_SLOTS={
 manor:{Nicole:[158,170,149,230],Mikhail:[196,170,230,230],Dimitri:[267,173,300,232],Alexander:[225,245,268,295]},
 lounge:{Nicole:[110,175,145,235],Mikhail:[190,160,181,218],Dimitri:[270,175,300,237],Alexander:[224,205,269,251]},
 market:{Nicole:[124,160,169,216],Mikhail:[181,150,217,208],Dimitri:[285,163,269,223],Alexander:[223,160,261,218]},
 residential:{Nicole:[150,170,185,230],Mikhail:[150,170,185,230],Dimitri:[150,170,185,230],Alexander:[150,170,185,230]},
 plaza:{Alexander:[76,165,103,214],Nicole:[135,266,176,302],Mikhail:[294,273,280,319],Dimitri:[198,273,244,311]},
 cafe:{Mikhail:[124,205,158,259],Nicole:[152,180,193,232],Alexander:[208,137,248,190],Dimitri:[302,171,282,227]},
 lake:{Mikhail:[202,188,244,246],Alexander:[103,239,148,291],Nicole:[252,242,294,298],Dimitri:[296,200,330,255]},
 shop:{Nicole:[200,263,245,316],Mikhail:[200,263,245,316],Dimitri:[200,263,245,316],Alexander:[200,263,245,316]}
};
const NPC_OBJECTS={};
for(const [loc,slots] of Object.entries(NPC_SLOTS)){NPC_OBJECTS[loc]={};for(const [w,[x,y,ax,ay]] of Object.entries(slots))NPC_OBJECTS[loc][w]={type:'npc',who:w,x,y,w:27,h:40,label:w,action:w.toLowerCase(),at:[ax,ay]}}
function sceneObjects(loc){const base=WORLD[loc].objects.filter(o=>o.type!=='npc');if(!state)return WORLD[loc].objects;return base.concat(Object.values(NPC_OBJECTS[loc]||{}).filter(o=>npcLocation(o.who)===loc&&(loc!=='shop'||state.living.visit?.who===o.who)).map(o=>lwNPC(o,loc)),loc==='home'?homeObjects():[],familySceneChildren(loc),eliasObjects(loc)).filter(o=>o.who!==hcFollowActor())}
function peopleAt(loc){return Object.keys(LIVING_NPCS).filter(w=>npcLocation(w)===loc)}
function residentList(){return '<div class="panel stack">'+Object.keys(LIVING_NPCS).map(w=>{const r=state.relationships[w],loc=npcLocation(w);return r.met?'<div class="row between entry"><strong>'+w+'</strong><small>'+esc(WORLD[loc]?.title||'Unterwegs / privat')+'</small></div>':''}).join('')+eliasResident()+family().children.map(b=>'<div class="row between entry"><strong>'+esc(b.name)+'</strong><small>'+esc(WORLD[childLocation(b)]?.title||'Eigenes Zuhause')+'</small></div>').join('')+'<p class="note">Morgens findest du Nicole, Mikhail und Dimitri meist am Marktplatz, Alexander im Café. Bereits kennengelernte Bewohner werden hier angezeigt.</p></div>'}
function livingUnread(){return state?state.living.inbox.filter(m=>!m.read&&state.relationships[m.who]?.contact).length:0}
function livingTick(notify=true){
 if(!state)return;const l=state.living;let changed=false,notice='';
 if(l.visit&&l.visit.until<nowGame()){l.visit=null;changed=true}
 for(const m of l.inbox)if(m.kind==='call'&&!m.reply&&nowGame()>m.at+45){m.reply='missed';changed=true}
 if(state.minutes>=540&&state.minutes<1200){
  // At most one new spontaneous contact per day across all residents.
  const day=state.day;
  if(!Object.values(l.lastContact).includes(day)){
   const eligible=Object.keys(LIVING_NPCS).filter(w=>{const r=state.relationships[w];return r.contact&&r.contactAt!==null&&nowGame()-r.contactAt>=90&&(l.lastContact[w]??-2)<day});
   if(eligible.length){
    const w=eligible[day%eligible.length], kind=day%3===1?'call':'message';
    l.inbox.push({id:++l.serial,who:w,kind,at:nowGame(),reply:null,read:false,text:contextualPhone(w,kind)});l.inbox=l.inbox.slice(-80);l.lastContact[w]=day;changed=true;notice=kind==='call'?w+' ruft dich an.':'Neue spontane Nachricht von '+w+'.';
   }
  }
 }
 for(const w of Object.keys(RIVALS)){
  const r=state.relationships[w];if(!r.met)continue;
  // Independent acquaintances develop over days, not based on player jealousy.
  const metDay=Math.floor((r.metAt??nowGame())/1440);
  if(!l.rivals[w]&&state.day>=metDay+1){l.rivals[w]={since:state.day,stage:1,seen:0};changed=true}
  const x=l.rivals[w];if(x){const stage=x.stage;if(stage>x.stage){x.stage=stage;changed=true}}
 }
 if(shadowTick(notify))changed=true;
 if(changed&&notify&&notice)toast(notice);
 if(changed&&notify&&page==='phone'&&!modal.open)render('phone');
 if(notify&&page==='scene'&&!modal.open&&!raf)maybeVisit();
 if(page==='map'&&!modal.open){const el=document.getElementById('residentsLive');if(el){const html=residentList();if(el.dataset.content!==html){el.dataset.content=html;el.innerHTML=html}}}
 if(page==='scene'&&!modal.open){const el=document.getElementById('livingQuick');if(el){const html=livingQuick();if(el.dataset.content!==html){el.dataset.content=html;el.innerHTML=html;bind(el)}}}
}
function maybeVisit(){
 if(state.location!=='shop'||!state.shopOpen||state.minutes<540||state.minutes>=1080||state.living.lastVisitDay===state.day||state.living.visit)return;
 const eligible=Object.keys(LIVING_NPCS).filter(w=>state.relationships[w].met&&(state.relationships[w].affection>=4||state.relationships[w].trust>=3)&&!planned(w));
 if(eligible.length){const w=eligible[state.day%eligible.length];state.living.lastVisitDay=state.day;state.living.visit={who:w,day:state.day,until:nowGame()+60};toast(w+' schaut im Buchladen vorbei.');save()}
}
function livingQuick(){
 const l=state.living;const v=l.visit;if(v&&state.location==='shop'&&v.until>=nowGame())return '<div class="panel row between living-quick"><div class="grow"><strong>Überraschungsbesuch</strong><small>'+v.who+' ist im Laden.</small></div>'+btn('Begrüßen','visit:'+v.who,'secondary')+'</div>';
 const r=Object.keys(RIVALS).find(w=>l.rivals[w]?.seen<l.rivals[w]?.stage&&npcLocation(w)===state.location&&['lake','plaza','cafe'].includes(state.location));
 return shadowVisitCard()+(r?'<div class="panel row between living-quick"><div class="grow"><strong>Eine Begegnung</strong><small>'+RIVALS[r].name+' ist in der Nähe von '+r+'.</small></div>'+btn('Ansehen','rival:'+r,'secondary')+'</div>':'');
}
function livingPhone(){
 const list=state.living.inbox.slice().reverse();
 return list.length?'<div class="panel stack social-panel"><div class="row between"><h3>Spontane Kontakte</h3><span class="badge">'+livingUnread()+' neu</span></div>'+list.slice(0,4).map(m=>'<div class="row between entry"><div class="grow"><strong>'+m.who+' · '+(m.kind==='call'?'Anruf':'Nachricht')+'</strong><small>'+esc(appointmentTime(m))+(m.reply==='missed'?' · Verpasst':m.reply?' · Beantwortet':'')+'</small></div>'+btn(m.kind==='call'&&!m.reply?'Abheben ›':'Ansehen ›','livingMessage:'+m.id)+'</div>').join('')+(list.length>4?btn('Verlauf','livingHistory'):'')+'</div>':'';
}
function livingMessage(id){
 const m=state.living.inbox.find(x=>x.id===id);if(!m||!state.relationships[m.who].contact)return;m.read=true;save();updateHUD();
 const d=LIVING_NPCS[m.who],text=m.kind==='call'&&m.reply==='missed'?'Verpasster Anruf von '+m.who+'.':m.text||(m.kind==='call'?d.call:d.message);
 socialModal(m.who+(m.kind==='call'?' · Anruf':' · Nachricht'),'<p>'+esc(text)+'</p>'+(m.source==='society'?btn('Stadtleben öffnen','societyMenu','primary'):'')+(!m.reply?btn(m.kind==='call'?'„Ja, ich habe kurz Zeit.“':'„Schön, von dir zu hören!“','livingReply:'+id+':warm','primary')+btn('„Vielleicht später.“','livingReply:'+id+':later')+btn('Heute nicht','livingReply:'+id+':decline'):('<p class="note">'+(m.reply==='missed'?'Du kannst später ein Treffen vereinbaren.':m.reply==='warm'?'Ihr hattet einen schönen kurzen Austausch.':'Du wolltest gerade nicht sprechen.')+'</p>'))+btn('Zum Handy','phoneClose','ghost'));
}
function livingReply(id,choice){
 const m=state.living.inbox.find(x=>x.id===id);if(!m||m.reply||!['warm','later','decline'].includes(choice)||!state.relationships[m.who].contact)return;
 if(m.kind==='call'&&nowGame()>m.at+45){m.reply='missed';save();return livingMessage(id)}
 m.reply=choice;m.read=true;if(choice==='warm'&&!m.source){const r=state.relationships[m.who];r.affection=clamp(r.affection+2);r.trust=clamp(r.trust+1);change('social',6);advance(5);relationshipMemory(m.who,m.kind==='call'?'Ein kurzer Anruf':'Eine liebe Nachricht','Wir haben uns kurz ausgetauscht.')}
 save();socialModal(m.who,'<p>'+ (choice==='warm'?(m.source==='society'?'„Danke, dass du Bescheid weißt.“':m.source==='rumor'?'„Frag am besten selbst nach, bevor du dir Sorgen machst.“':m.source==='partner'?({Mikhail:'„Das freut mich, Moya.“',Dimitri:'„Jetzt ist mein Tag ein bisschen besser.“',Alexander:'„Das macht mich glücklich, Sonnenschein.“'}[m.who]||'„Schön von dir zu hören.“'):'„Schön, dass wir kurz sprechen konnten.“'):'„Alles gut. Vielleicht ein anderes Mal.“')+'</p>'+btn('Zum Handy','phoneClose','primary'));
}
function visitDialog(w){const v=state.living.visit;if(!v||v.who!==w||v.until<nowGame()||state.location!=='shop')return;socialModal('Besuch von '+w,'<p>'+esc(LIVING_NPCS[w].visit)+'</p>'+btn('Bleib doch ein bisschen','visitReply:'+w+':warm','primary')+btn('Heute ist viel zu tun','visitReply:'+w+':decline'))}
function visitReply(w,choice){const v=state.living.visit;if(!v||v.who!==w||v.until<nowGame()||state.location!=='shop'||!['warm','decline'].includes(choice))return;state.living.visit=null;if(choice==='warm'){const r=state.relationships[w];r.affection=clamp(r.affection+3);r.trust=clamp(r.trust+2);advance(15);change('social',10);relationshipMemory(w,'Besuch im Buchladen','Wir haben eine kleine gemeinsame Pause gemacht.');remember('Ein spontaner Besuch',w+' hat mich im Buchladen besucht.');if(r.trust>=12&&r.talk.days.length>=3&&!state.home.received[w])receiveGift(w)}save();socialModal('Bis bald, '+w,'<p>'+(choice==='warm'?'„Danke für die kleine Pause. Bis bald!“':'„Natürlich, ich möchte dich nicht aufhalten.“')+'</p>'+btn('Weiter','finish','primary'))}
function rivalDialog(w){const x=state.living.rivals[w],v=RIVALS[w];if(!x||!v||npcLocation(w)!==state.location||!['lake','plaza','cafe'].includes(state.location)||x.seen>=x.stage)return;
 socialModal(v.name,'<div class="eyebrow">Begegnung in Ravenwood</div><p>'+esc(contextRivalIntro(w)+' '+({familiar:'Sie kennen sich flüchtig.',interested:v.name+' scheint romantisches Interesse zu entwickeln.',invited:v.name+' hat eine Einladung ausgesprochen.',accepted:w+' hat einem Treffen zugestimmt.',friends:w+' möchte es freundschaftlich halten.',declined:w+' hat die Einladung freundlich abgelehnt.'}[shadows().rival[w]?.status]||''))+'</p><p class="note">'+esc(shadows().rival[w]?.rapport==='friendly'?'„Schön, dich wiederzusehen.“ '+v.talk:shadows().rival[w]?.rapport==='distant'?'Sie grüßt dich höflich und lässt euch Raum.':v.talk)+'</p>'+btn('Freundlich vorstellen','rivalReply:'+w+':friendly')+btn('Später mit '+w+' darüber reden','rivalReply:'+w+':talk')+btn('Mich nicht einmischen','rivalReply:'+w+':leave'));
}
function rivalReply(w,choice){const x=state.living.rivals[w],v=RIVALS[w];if(!x||!v||x.seen>=x.stage||npcLocation(w)!==state.location||!['friendly','talk','leave'].includes(choice))return;x.seen=x.stage;if(shadows().rival[w])shadows().rival[w].rapport=choice==='friendly'?'friendly':choice==='leave'?'distant':'neutral';const t=choice==='friendly'?'Ich habe '+v.name+' freundlich begrüßt.':choice==='talk'?'Ich möchte bei Gelegenheit offen über meine Gefühle mit '+w+' sprechen.':'Ich lasse den beiden ihren eigenen Raum.';if(choice==='talk')x.talkPending=true;remember('Begegnung mit '+v.name,t);save();socialModal('Deine Entscheidung','<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function rivalryTalk(w){const x=state.living.rivals[w];if(!x?.talkPending)return '';return '<p class="note">Du wolltest über '+RIVALS[w].name+' sprechen.</p>'+btn('Offen darüber sprechen','rivalTalk:'+w)}
function rivalTalk(w){const x=state.living.rivals[w];if(!x?.talkPending||npcLocation(w)!==state.location)return;const status=shadows().rival[w]?.status;const fact={familiar:'„Wir kennen uns flüchtig.“',interested:'„Ich habe bemerkt, dass sie mich öfter anspricht.“',invited:'„Sie hat mich tatsächlich eingeladen. Ich habe noch nicht entschieden.“',accepted:'„Ich habe zugesagt. Ich möchte ehrlich mit dir sein.“',friends:'„Wir verstehen uns freundschaftlich.“',declined:'„Ich habe die Einladung abgelehnt.“'}[status]||'„Wir haben uns unterhalten.“';socialModal(w,'<p class="encounter-quote">'+esc(fact)+'</p>'+btn('„Danke, dass du es mir sagst.“','rivalTalkReply:'+w+':trust','primary')+btn('„Ich möchte, dass wir offen über Grenzen sprechen.“','rivalTalkReply:'+w+':boundary')+btn('„Ich brauche erst einmal Zeit.“','rivalTalkReply:'+w+':space'))}
function rivalTalkReply(w,c){const x=state.living.rivals[w];if(!x?.talkPending||npcLocation(w)!==state.location||!['trust','boundary','space'].includes(c))return;x.talkPending=false;const r=state.relationships[w];const t=c==='trust'?'„Ich möchte ehrlich mit dir bleiben.“':c==='boundary'?'„Wir können über unsere Erwartungen sprechen, ohne einander Vorschriften zu machen.“':'„Natürlich. Lass uns später weiterreden.“';if(c==='trust')r.trust=clamp(r.trust+2);if(c==='boundary')r.respect=clamp(r.respect+2);if(c==='space'&&partner(w)){shadows().conflicts[w]={day:state.day,kind:'rumor',status:'space'}}remember('Ein ehrliches Gespräch mit '+w,t);relationshipMemory(w,'Über '+RIVALS[w].name+' gesprochen',t);save();socialModal(w,'<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function jealousyOther(w){const r=state.relationships[w];if(!ROMANCE[w]||hcRel(w).ended!=null||r.path!=='romantic'||state.day-(shadows().lastJealousy[w]??-99)<5)return null;return Object.keys(ROMANCE).find(other=>other!==w&&state.relationships[other].path==='romantic'&&state.relationships[other].dates>=1&&state.day-state.relationships[other].talk.lastDateDay<=5)||null}
function jealousyButton(w){return jealousyOther(w)?btn('Über eure Gefühle sprechen','jealousy:'+w):''}
function jealousyDialog(w){const other=jealousyOther(w);if(!other||npcLocation(w)!==state.location)return;socialModal(w,'<p>„Ich habe mitbekommen, dass du auch '+other+' näher kennenlernst. Ehrlich gesagt beschäftigt mich das. Ich möchte wissen, woran ich bin, ohne dir Vorschriften zu machen.“</p>'+btn('„Ich möchte mir noch Zeit lassen.“','jealousyReply:'+w+':open','primary')+btn('„Ich mag dich, aber ich entscheide selbst.“','jealousyReply:'+w+':boundary')+btn('„Ich möchte lieber befreundet bleiben.“','jealousyReply:'+w+':friend'))}
function jealousyReply(w,c){if(!jealousyOther(w)||npcLocation(w)!==state.location||!['open','boundary','friend'].includes(c))return;const r=state.relationships[w];r.jealousyDiscussed=true;shadows().lastJealousy[w]=state.day;r.trust=clamp(r.trust+2);let t='„Danke für deine Ehrlichkeit. Ich werde dir Zeit lassen.“';if(c==='boundary')t='„Das respektiere ich. Ich wollte nur ehrlich mit dir sein.“';if(c==='friend'){r.path='friend';r.bond='single';hcEnded(w);shadowBondEnd(w);t='„Verstanden. Danke, dass du es mir sagst.“'}remember('Ein ehrliches Gespräch mit '+w,t);relationshipMemory(w,'Über Gefühle gesprochen',t);save();socialModal(w,'<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function romanceEligible(w){
 const r=state.relationships[w];if(!ROMANCE[w]||r.path!=='romantic'||(r.romancePromptAt!==null&&nowGame()-r.romancePromptAt<1440))return null;
 if(!r.kissed&&r.dates>=3&&r.talk.dateDays.length>=3&&r.talk.days.length>=4&&talkAge(r)>=(w==='Mikhail'?7:5)&&meaningfulTopics(r)>=4&&r.attraction>=10&&r.trust>=16)return 'kiss';
 if(r.kissed&&r.bond!=='together'&&r.dates>=5&&r.talk.dateDays.length>=4&&talkAge(r)>=(w==='Mikhail'?14:10)&&r.talk.days.length>=5&&r.talk.kissDay!==null&&state.day-r.talk.kissDay>=2&&r.trust>=25&&r.attraction>=12)return 'bond';
 return null;
}
function romanceOffer(w){
 const r=state.relationships[w],kind=romanceEligible(w);if(!kind)return;const d=ROMANCE[w];
 socialModal(w,'<div class="row"><div class="contact-avatar portrait-'+w+'"></div><p class="grow">'+esc(kind==='kiss'?d.kiss:d.ask)+'</p></div>'+btn(kind==='kiss'?'Ja, ich möchte das':'Ja, ich möchte mit dir zusammen sein','romanceReply:'+w+':'+kind+'-yes','primary')+btn('Ich brauche noch Zeit','romanceReply:'+w+':'+kind+'-later')+btn('Ich möchte lieber befreundet bleiben','romanceReply:'+w+':'+kind+'-friend'));
}
function romanceReply(w,answer){
 const r=state.relationships[w],kind=romanceEligible(w);if(!kind||!answer.startsWith(kind+'-'))return;const c=answer.slice(kind.length+1);if(!['yes','later','friend'].includes(c))return;
 r.romancePromptAt=nowGame();let t='„Natürlich. Wir lassen uns Zeit.“';
 if(c==='yes'){
  if(kind==='kiss'){r.kissed=true;r.talk.kissDay=state.day;t=ROMANCE[w].yes;remember('Erster Kuss mit '+w,t);relationshipMemory(w,'Erster Kuss',t)}
  else{r.bond='together';shadowBondStart(w);t=ROMANCE[w].together;remember('Eine Beziehung mit '+w,t);relationshipMemory(w,'Zusammengekommen',t)}
 }else if(c==='friend'){r.path='friend';r.bond='single';shadowBondEnd(w);t='„Ich respektiere deine Entscheidung.“'}
 save();if(kind==='kiss'&&c==='yes'){hearts().lastJoint[w+':kiss']=state.day;return showJointMoment(w,'kiss','Euer erster Kuss',t)}socialModal(w,'<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))
}
function bondEnd(w){const r=state.relationships[w];if(!r||r.bond!=='together')return;socialModal('Beziehung mit '+w,'<p>'+(weddingStage(w)==='Verheiratet'?'Du beendest die Ehe und die Beziehung.':weddingStage(w)==='Verlobt'?'Du beendest die Verlobung und die Beziehung.':'Du kannst die romantische Beziehung beenden.')+' Die bisherigen Erinnerungen bleiben erhalten.</p>'+btn(weddingStage(w)==='Verheiratet'?'Ehe und Beziehung beenden':'Beziehung beenden','bondConfirm:'+w,'danger')+btn('Abbrechen','close'))}
function bondConfirm(w){const r=state.relationships[w];if(!r||r.bond!=='together')return;r.bond='single';shadowBondEnd(w);r.path='friend';r.romancePromptAt=nowGame();remember('Beziehung beendet','Ich habe die Beziehung mit '+w+' beendet.');relationshipMemory(w,'Beziehung beendet','Ich möchte meinen eigenen Weg gehen.');save();modal.close();render('profile')}
function bondLabel(r){const w=Object.keys(state.relationships).find(k=>state.relationships[k]===r),stage=w&&weddingStage(w);return r.bond==='together'?' · '+(stage||'In einer Beziehung'):r.kissed&&r.path==='romantic'?' · Erster Kuss':''}
const DATE_THIRD={
 Nicole:{scene:'Nicole hat dir einen Platz reserviert. „Weißt du noch, wie neu dir am Anfang alles vorkam? Du gehörst längst zu Ravenwood.“',choices:[['„Ich bin froh, dass wir uns kennen.“','„Ich auch. Auf noch viele Kaffeepausen.“',6,5,0],['„Ich entdecke die Stadt noch immer.“','„Dann zeige ich dir beim nächsten Mal etwas Neues.“',4,4,0]]},
 Mikhail:{scene:'Mikhail geht langsam neben dir her. „Ich habe in letzter Zeit darüber nachgedacht, was ich selbst will. Nicht, was andere von mir erwarten.“',choices:[['„Ich möchte herausfinden, wohin uns das führt.“','Er sieht dich an. „Das möchte ich auch.“',7,5,6],['„Wir müssen nichts überstürzen.“','„Nein. Das müssen wir nicht.“',4,6,0],['„Ich sehe uns eher als Freunde.“','„Dann soll es so sein.“',4,4,0]]},
 Dimitri:{scene:'Dimitri wirkt heute ungewohnt ruhig. „Ich muss nicht immer einen Witz machen, wenn ich bei dir bin. Das gefällt mir.“',choices:[['„Ich möchte noch viel mehr über dich erfahren.“','„Dann lass uns nicht damit aufhören.“',7,5,6],['„Wir haben alle unsere ruhigen Tage.“','„Ja. Und heute ist ein guter.“',4,6,0],['„Ich möchte es freundschaftlich halten.“','„Das ist in Ordnung.“',4,4,0]]},
 Alexander:{scene:'Alexander bringt zwei Tassen an den Fenstertisch. „Ich habe mich auf diesen Moment gefreut. Unsere Treffen sind inzwischen etwas Besonderes für mich.“',choices:[['„Für mich auch.“','Er lächelt und hält deinen Blick.',7,5,6],['„Lass uns einfach den Tag genießen.“','„Genau das machen wir.“',4,6,0],['„Ich mag unsere Freundschaft.“','„Und ich respektiere das.“',4,4,0]]}
};
function previousDateContent(w){const r=state.relationships[w],n=r.dates||0;const d={...DATE_DATA[w],...(n===0?{}:n===1?DATE_SECOND[w]:DATE_THIRD[w])};if(r.bond==='together'&&w!=='Nicole')d.choices=[d.choices[0],d.choices[1]];return d}
function relationshipJournal(){let html='<div class="stack"><div class="row between"><h2>Gemeinsame Erinnerungen</h2>'+btn('‹ Journal','page:journal','ghost')+'</div>';for(const w of Object.keys(LIVING_NPCS)){const r=state.relationships[w];if(!r.met)continue;const ms=state.living.memories.filter(m=>m.who===w);const legacy=state.journal.filter(j=>(j.title===DATE_DATA[w].title||j.title==='Erste Begegnung mit '+w||j.title==='Nummern getauscht mit '+w)&&!ms.some(m=>m.title===j.title&&m.at===j.day*1440+j.minutes));html+='<section class="panel stack"><div class="row"><div class="contact-avatar portrait-'+w+'"></div><div class="grow"><h3>'+PEOPLE[w].full+'</h3><small>'+esc((r.dates||0)+' Treffen'+bondLabel(r))+'</small></div></div>'+ms.map(m=>'<div class="entry"><small>'+esc(appointmentTime(m))+'</small><strong>'+esc(m.title)+'</strong><p>'+esc(m.body)+'</p></div>').join('')+legacy.map(j=>'<div class="entry"><small>'+esc(dateInfo(j.day).day)+' · '+clock(j.minutes)+'</small><strong>'+esc(j.title)+'</strong><p>'+esc(j.body)+'</p></div>').join('')+(!ms.length&&!legacy.length?'<p class="note">Noch keine gemeinsamen Erinnerungen.</p>':'')+'</section>'}return html+'</div>'}
function livingDispatch(a,b,c){switch(a){
 case 'livingMessage':livingMessage(+b);break;
 case 'livingReply':livingReply(+b,c);break;
 case 'livingHistory':socialModal('Kontaktverlauf',state.living.inbox.slice().reverse().map(m=>btn(esc(m.who+' · '+(m.kind==='call'?'Anruf':'Nachricht')+' · '+appointmentTime(m)),'livingMessage:'+m.id)).join(''));break;
 case 'visit':visitDialog(b);break;
 case 'visitReply':visitReply(b,c);break;
 case 'rival':rivalDialog(b);break;
 case 'rivalReply':rivalReply(b,c);break;
 case 'rivalTalk':rivalTalk(b);break;case 'rivalTalkReply':rivalTalkReply(b,c);break;
 case 'jealousy':jealousyDialog(b);break;
 case 'jealousyReply':jealousyReply(b,c);break;
 case 'romanceOffer':romanceOffer(b);break;
 case 'romanceReply':romanceReply(b,c);break;
 case 'bondEnd':bondEnd(b);break;
 case 'bondConfirm':bondConfirm(b);break;
 default:return false;
 }return true}
