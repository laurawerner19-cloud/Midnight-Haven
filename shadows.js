/* Between Love & Shadows – optional, save-compatible relationship and story expansion. */
const LOVERS=['Mikhail','Dimitri','Alexander'];
const LOVE_STYLE={
 Mikhail:{pet:'Moya',morning:'Guten Morgen, {name}. Ich hoffe, du hast ruhig geschlafen. Vergiss nicht, heute auch an dich zu denken.',night:'Schlaf gut, Moya. Ich bin froh, dass es dich gibt.',visit:'Ich war in der Nähe. Möchtest du Gesellschaft? Nur wenn es dir passt.',love:'„Ich habe lange geglaubt, dass Nähe eine Schwäche ist. Bei dir fühlt sie sich nicht so an. Ich liebe dich.“',future:'„Ich möchte einen Ort, an den ich zurückkehren kann. Vielleicht eines Tages mit dir. Was stellst du dir vor?“',gift:'Eine dunkelrote Rose von Mikhail',conflict:'„Ich bin es gewohnt, Dinge allein zu regeln. Ich habe nicht bedacht, wie das auf dich wirkt.“',reconcile:'„Ich werde dir lieber die Wahrheit sagen, als deine Entscheidungen für dich zu treffen.“'},
 Dimitri:{pet:'Schöne',morning:'Guten Morgen, Schöne. Ich schulde dir heute mindestens ein Lächeln.',night:'Schlaf schön. Ich verspreche, morgen mindestens genauso charmant zu sein.',visit:'Überraschung! Ich habe Zeit und sogar etwas Gebäck. Darf ich reinkommen?',love:'„Ich könnte einen Witz machen. Aber diesmal nicht. Ich liebe dich wirklich.“',future:'„Wie wäre es, wenn wir irgendwann einen Schlüssel für zwei Menschen hätten? Nur so ein Gedanke.“',gift:'Ein kleines Silberarmband von Dimitri',conflict:'„Ich habe einen Scherz gemacht, obwohl du etwas Ernstes gesagt hast. Das war nicht fair.“',reconcile:'„Abgemacht. Wenn etwas weh tut, reden wir darüber. Ohne Witze als Ausrede.“'},
 Alexander:{pet:'Sonnenschein',morning:'Guten Morgen, Sonnenschein. Ich würde dir jetzt gern einen Kaffee bringen. Hab einen schönen Tag.',night:'Schlaf gut, {name}. Ich freue mich schon auf unseren nächsten gemeinsamen Morgen.',visit:'Ich habe etwas Zeit und einen kleinen Strauß vom Markt. Magst du einen gemütlichen Abend?',love:'„Mit dir fühlen sich selbst ganz gewöhnliche Tage besonders an. Ich liebe dich.“',future:'„Ich stelle mir manchmal einen gemeinsamen Frühstückstisch vor. Was wäre dein Wunsch für unsere Zukunft?“',gift:'Ein getrockneter Blumenstrauß von Alexander',conflict:'„Ich wollte alles richtig machen und habe deshalb nicht gesagt, was mich beschäftigt. Das war ein Fehler.“',reconcile:'„Ich möchte lieber ehrlich sein und dir richtig zuhören.“'}
};
function blankShadows(){return {bondSince:{},loveAsked:{},saidLove:{},future:{},lastGreeting:{},lastGift:{},lastConflict:{},conflicts:{},rumors:{},rival:{},lastJealousy:{},lastVisitDay:-1,offer:null,afterGuest:null,nicole:{},chapter:{step:'locked',choice:null,clue:null}}}
function restoreShadows(d,data){
 const s=blankShadows(),o=data.shadows||{};const day=n=>Number.isInteger(n)&&n>=0&&n<=d.day;
 for(const w of LOVERS){
  for(const key of ['bondSince','loveAsked','lastGift','lastConflict','lastJealousy'])if(day(o[key]?.[w]))s[key][w]=o[key][w];
  if(d.relationships[w].bond==='together'&&s.bondSince[w]===undefined){const m=d.living.memories.find(m=>m.who===w&&m.title==='Zusammengekommen');s.bondSince[w]=m?Math.floor(m.at/1440):d.day;}
  if(data.relationships?.[w]?.jealousyDiscussed&&s.lastJealousy[w]===undefined)s.lastJealousy[w]=d.day;
  if(o.saidLove?.[w]===true&&d.relationships[w].bond==='together')s.saidLove[w]=true;
  if(['together','slow','independent'].includes(o.future?.[w])&&d.relationships[w].bond==='together')s.future[w]=o.future[w];
  const r=o.rival?.[w];if(r&&day(r.day)&&['familiar','interested','invited','friends','declined','accepted'].includes(r.status))s.rival[w]={day:r.day,status:r.status,rapport:['friendly','distant','neutral'].includes(r.rapport)?r.rapport:'neutral'};
  const u=o.rumors?.[w];if(u&&day(u.day)&&typeof u.truth==='boolean'&&['new','asked','ignored','resolved'].includes(u.status))s.rumors[w]={day:u.day,truth:u.truth,status:u.status};
  const c=o.conflicts?.[w];if(c&&day(c.day)&&['rumor','missed','distance'].includes(c.kind)&&['open','space'].includes(c.status))s.conflicts[w]={day:c.day,kind:c.kind,status:c.status};
 }
 for(const k of ['morning','night'])if(day(o.lastGreeting?.[k]))s.lastGreeting[k]=o.lastGreeting[k];
 if(day(o.lastVisitDay))s.lastVisitDay=o.lastVisitDay;
 if(o.offer&&LOVERS.includes(o.offer.who)&&d.relationships[o.offer.who].bond==='together'&&Number.isSafeInteger(o.offer.until)&&o.offer.until>=nowGame(d)&&o.offer.until<=nowGame(d)+120)s.offer={who:o.offer.who,until:o.offer.until};
 if(o.afterGuest&&LOVERS.includes(o.afterGuest.who)&&d.relationships[o.afterGuest.who].bond==='together'&&Number.isSafeInteger(o.afterGuest.until)&&o.afterGuest.until>=nowGame(d)&&o.afterGuest.until<=nowGame(d)+120)s.afterGuest={who:o.afterGuest.who,until:o.afterGuest.until};
 for(const k of ['shopping','advice','secrets'])if(day(o.nicole?.[k]))s.nicole[k]=o.nicole[k];
 if(d.flags.chapter2==='done'&&['lead','archive','choice','done'].includes(o.chapter?.step))s.chapter={step:o.chapter.step,choice:['publish','negotiate','protect'].includes(o.chapter.choice)?o.chapter.choice:null,clue:['mikhail','dimitri','self'].includes(o.chapter.clue)?o.chapter.clue:null};
 d.shadows=s;return d
}
function shadows(){return state.shadows||(state.shadows=blankShadows())}
function partner(w){return LOVERS.includes(w)&&state.relationships[w]?.bond==='together'}
function partnerDays(w){return Math.max(0,state.day-(shadows().bondSince[w]??state.day))}
function shadowBondStart(w){const s=shadows();s.bondSince[w]=state.day;delete s.loveAsked[w];delete s.saidLove[w];delete s.future[w];delete s.conflicts[w]}
function shadowBondEnd(w){familyBondEnd(w);weddingEnd(w);const s=shadows();delete s.bondSince[w];delete s.loveAsked[w];delete s.saidLove[w];delete s.future[w];delete s.conflicts[w];moveOut(w);if(s.offer?.who===w)s.offer=null;if(s.afterGuest?.who===w)s.afterGuest=null}
function shadowMessage(w,text,source){if(!state.relationships[w]?.contact)return false;const l=state.living;l.inbox.push({id:++l.serial,who:w,kind:'message',at:nowGame(),reply:null,read:false,text,source});l.inbox=l.inbox.slice(-80);return true}
function shadowTick(notify=true){
 const s=shadows(),now=nowGame(),day=state.day,m=state.minutes;let changed=false,notice='';
 const ps=LOVERS.filter(partner);
 for(const w of ps)if(s.bondSince[w]===undefined){s.bondSince[w]=day;changed=true}
 if(s.offer&&(s.offer.until<now||!partner(s.offer.who))){s.offer=null;changed=true}
 if(s.afterGuest&&(s.afterGuest.until<now||!partner(s.afterGuest.who))){s.afterGuest=null;changed=true}
 const greeting=m>=480&&m<690?'morning':m>=1200&&m<1410?'night':null;
 const greetingPartners=ps.filter(w=>!(state.location==='home'&&residencePresent(w)));
 if(greeting&&greetingPartners.length&&s.lastGreeting[greeting]!==day){const w=greetingPartners[(day+(greeting==='night'?1:0))%greetingPartners.length];if(shadowMessage(w,LOVE_STYLE[w][greeting].replace('{name}',state.profile.name),'partner')){s.lastGreeting[greeting]=day;changed=true;notice='Eine liebe Nachricht von '+w+'.'}}
 if(ps.length&&!weddingReserved(nowGame())&&state.location==='home'&&m>=1080&&m<1230&&day-s.lastVisitDay>=2&&!s.offer&&!s.afterGuest&&!state.home.guest&&state.home.lastGuestDay!==day&&!state.social.appointments.some(a=>a.status==='planned'&&a.at>=now-45&&a.at<=now+120)){
  const w=ps.filter(x=>household().cohabitant!==x)[day%Math.max(1,ps.filter(x=>household().cohabitant!==x).length)];if(w&&partnerDays(w)>=1){s.offer={who:w,until:now+50};s.lastVisitDay=day;changed=true;notice=w+' steht vor deiner Tür.'}
 }
 for(const w of LOVERS){const rel=state.relationships[w],x=state.living.rivals[w];if(!rel.met||!x)continue;
  const prior=s.rival[w];if(!prior){s.rival[w]={day,status:'familiar',rapport:'neutral'};changed=true}
  else if(day-prior.day>=3){const status=prior.status==='familiar'?'interested':prior.status==='interested'?'invited':prior.status==='invited'?(partner(w)?'declined':rel.path==='romantic'?'friends':'accepted'):prior.status==='friends'?'interested':prior.status==='accepted'&&partner(w)?'declined':null;if(status){s.rival[w]={day,status,rapport:prior.rapport||'neutral'};x.stage=Math.min(3,x.stage+1);x.seen=Math.min(x.seen,x.stage-1);changed=true}}
  const rival=s.rival[w],u=s.rumors[w];
  if(['invited','accepted','declined'].includes(rival.status)&&state.relationships.Nicole.contact&&rel.contact&&(!u||day-u.day>=6&&['ignored','resolved'].includes(u.status))&&rel.path==='romantic'&&day>=rival.day+1&&m>=720&&m<1080){
   const truth=rival.status==='accepted'||rival.status==='invited';s.rumors[w]={day,truth,status:'new'};
   shadowMessage('Nicole','Ich habe gehört, '+RIVALS[w].name+' wollte '+w+' treffen. '+(truth?'Es scheint wirklich eine Einladung gegeben zu haben.':'Jemand behauptet, die beiden seien zusammen ausgegangen. Ich weiß nicht, ob das stimmt.')+' Frag lieber selbst nach.','rumor');changed=true;notice='Nicole hat dir ein Gerücht geschickt.';
  }
  if(partner(w)&&!s.conflicts[w]&&day-(s.lastConflict[w]??s.bondSince[w]??day)>=4){
   const missed=state.social.appointments.some(a=>a.who===w&&a.status==='missed'&&Math.floor(a.at/1440)>=day-3);
   const last=state.living.memories.find(a=>a.who===w);
   if(missed||(!last||day-Math.floor(last.at/1440)>=4)){s.conflicts[w]={day,kind:missed?'missed':'distance',status:'open'};changed=true}
  }
 }
 if(changed&&notify&&notice)toast(notice);
 if(changed&&notify&&page==='phone'&&!modal.open)render('phone');
 return changed
}
function shadowVisitCard(){const v=shadows().offer;if(!v||state.location!=='home'||v.until<nowGame())return '';
 return '<div class="panel row between"><div class="grow"><strong>Es klingelt</strong><small>'+esc(v.who)+' ist vor der Tür.</small></div>'+btn('Öffnen','shadowVisit','secondary')+'</div>'
}
function shadowVisit(){const v=shadows().offer;if(!v||state.location!=='home'||!partner(v.who)||v.until<nowGame())return;
 socialModal('Besuch von '+v.who,'<p class="encounter-quote">„'+esc(LOVE_STYLE[v.who].visit)+'“</p>'+btn('Hereinbitten','shadowVisitReply:yes','primary')+btn('Heute lieber nicht','shadowVisitReply:no'))
}
function shadowGift(w){const s=shadows();if(state.day-(s.lastGift[w]??-99)<5)return;s.lastGift[w]=state.day;const t=LOVE_STYLE[w].gift;grantItem(t);relationshipMemory(w,'Eine unerwartete Aufmerksamkeit',t);remember('Geschenk von '+w,t)}
function shadowVisitReply(c){const s=shadows(),v=s.offer;if(!v||state.location!=='home'||!partner(v.who)||v.until<nowGame()||!['yes','no'].includes(c))return;s.offer=null;
 if(c==='yes'&&!state.home.guest){state.home.guest={who:v.who,at:nowGame()};shadowGift(v.who);save();return guestAttend()}
 save();socialModal(v.who,'<p>„Natürlich. Dann sehen wir uns später.“</p>'+btn('Weiter','finish','primary'))
}
function shadowAfterGuest(w){if(partner(w)&&state.location==='home'&&state.minutes>=1080&&state.minutes<1380)shadows().afterGuest={who:w,until:nowGame()+60}}
function sleepoverWho(){const g=state.home.guest,a=shadows().afterGuest,w=g&&nowGame()>=g.at&&guestAt(g.who)?g.who:a?.until>=nowGame()?a.who:null;
 return w&&partner(w)&&household().cohabitant!==w&&partnerDays(w)>=2&&state.location==='home'&&state.minutes>=1110&&state.minutes<1380&&(!g||guestAt(g.who)||g.at>=(state.day+1)*1440+480)&&!state.social.appointments.some(x=>x.status==='planned'&&x.at>=nowGame()&&x.at<(state.day+1)*1440+480)?w:null
}
function sleepoverButton(){return sleepoverWho()?btn('Über Nacht bleiben?','sleepoverAsk','secondary'):''}
function sleepoverAsk(){const w=sleepoverWho();if(!w)return;socialModal('Ein gemeinsamer Morgen','<p>„Ich würde gerne hierbleiben, wenn du das auch möchtest.“</p>'+btn('Ja, bleib über Nacht','sleepoverYes','primary')+btn('Heute lieber alleine schlafen','close'))}
function sleepoverYes(){const w=sleepoverWho();if(!w)return;if(state.home.guest?.who===w&&guestAt(w))state.home.guest=null;shadows().afterGuest=null;state.home.lastGuestDay=state.day;remember('Eine gemeinsame Nacht',''+w+' blieb über Nacht. Am Morgen haben wir gemeinsam gefrühstückt.');relationshipMemory(w,'Ein gemeinsamer Morgen','Wir haben uns morgens Zeit füreinander genommen.');nextDay();change('energy',100);change('hunger',20);change('mood',15);change('social',15);save();showJointMoment(w,'sofa','Guten Morgen','„Es ist schön, neben dir aufzuwachen.“')}
function loveReady(w){return partner(w)&&partnerDays(w)>=3&&state.relationships[w].trust>=30&&!shadows().saidLove[w]&&state.day-(shadows().loveAsked[w]??-99)>=2}
function futureReady(w){const last=state.living.memories.find(m=>m.who===w&&m.title==='Ein Gespräch über die Zukunft');return (!last||state.day-Math.floor(last.at/1440)>=3)&&partner(w)&&partnerDays(w)>=6&&state.relationships[w].trust>=35&&shadows().saidLove[w]&&(!shadows().future[w]||shadows().future[w]!=='together'&&!household().cohabitant)}
function shadowTalkButtons(w){
 const s=shadows(),r=state.relationships[w],u=s.rumors[w];
 const n=w==='Nicole'&&r.trust>=10&&r.talk.days.length>=3;
 const buttons=familyButtons(w)+weddingButtons(w)+(moveReady(w)?btn('Über das Zusammenziehen sprechen','moveAsk:'+w):'')+(loveReady(w)?btn('Ein besonderer Moment','loveAsk:'+w):'')+(futureReady(w)?btn('Über eure Zukunft sprechen','futureAsk:'+w):'')+(u&&['new','asked'].includes(u.status)?btn('Das Gerücht ansprechen','rumorAsk:'+w):'')+(s.conflicts[w]?btn('Missverständnis klären','conflictAsk:'+w):'')+(n?btn('Zeit unter Freundinnen','nicoleMenu'):'');
 return buttons?'<details class="heart-details"><summary>Persönliche Gespräche</summary><div class="actions">'+buttons+'</div></details>':''
}
function loveAsk(w){if(!loveReady(w)||!jointPresent(w))return;socialModal(w,'<p class="encounter-quote">'+esc(LOVE_STYLE[w].love)+'</p>'+btn('„Ich liebe dich auch.“','loveReply:'+w+':yes','primary')+btn('„Ich brauche noch etwas Zeit.“','loveReply:'+w+':later'))}
function loveReply(w,c){if(!loveReady(w)||!jointPresent(w)||!['yes','later'].includes(c))return;shadows().loveAsked[w]=state.day;if(c==='yes'){shadows().saidLove[w]=true;relationshipMemory(w,'Unser erstes Liebesgeständnis',LOVE_STYLE[w].love);remember('Ich liebe dich','Ein besonderer Moment mit '+w+'.');save();return showJointMoment(w,'hug','Ich liebe dich','„Ich bin froh, dass wir uns gefunden haben.“')}save();socialModal(w,'<p>„Wir müssen nichts überstürzen.“</p>'+btn('Weiter','finish','primary'))}
function futureAsk(w){if(!futureReady(w)||!jointPresent(w))return;socialModal('Eure Zukunft','<p class="encounter-quote">'+esc(LOVE_STYLE[w].future)+'</p>'+btn('„Eines Tages zusammen wohnen.“','futureReply:'+w+':together','primary')+btn('„Lass uns langsam machen.“','futureReply:'+w+':slow')+btn('„Ich möchte unabhängig bleiben.“','futureReply:'+w+':independent'))}
function futureReply(w,c){if(!futureReady(w)||!jointPresent(w)||!['together','slow','independent'].includes(c))return;shadows().future[w]=c;const t={together:'Wir können uns vorstellen, irgendwann zusammenzuziehen.',slow:'Wir möchten uns noch Zeit lassen.',independent:'Wir respektieren den Wunsch nach einem eigenen Zuhause.'}[c];relationshipMemory(w,'Ein Gespräch über die Zukunft',t);remember('Unsere Zukunft',t);save();socialModal(w,'<p>„Danke, dass du so ehrlich bist. Wir entscheiden gemeinsam.“</p><p class="note">'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function rumorAsk(w){const u=shadows().rumors[w];if(!u||!['new','asked'].includes(u.status)||!jointPresent(w))return;socialModal('Ein Gerücht über '+w,'<p>Du hast von einer Einladung von '+esc(RIVALS[w].name)+' gehört. Wie möchtest du darauf reagieren?</p>'+btn('„Ich möchte wissen, was wirklich passiert ist.“','rumorReply:'+w+':ask','primary')+btn('„Ich vertraue dir.“','rumorReply:'+w+':trust')+btn('Das Gerücht für mich behalten','rumorReply:'+w+':ignore'))}
function rumorReply(w,c){const s=shadows(),u=s.rumors[w];if(!u||!['new','asked'].includes(u.status)||!jointPresent(w)||!['ask','trust','ignore'].includes(c))return;
 if(c==='ignore'){u.status='ignored';save();return socialModal('Deine Entscheidung','<p>Du lässt das Gerücht vorerst ruhen.</p>'+btn('Weiter','finish','primary'))}
 const line=u.truth?'„Es gab tatsächlich eine Einladung. Ob ich sie annehme, ist meine Entscheidung. Ich möchte ehrlich mit dir sein.“':'„Nein, wir sind nicht zusammen ausgegangen. Jemand hat unser Gespräch falsch interpretiert.“';
 u.status='resolved';state.relationships[w].trust=clamp(state.relationships[w].trust+1);relationshipMemory(w,'Ein Gerücht geklärt',line);remember('Wahrheit statt Gerüchte',line);save();socialModal(w,'<p>'+esc(line)+'</p>'+btn('Weiter','finish','primary'))
}
function conflictAsk(w){const c=shadows().conflicts[w];if(!c||!partner(w)||!jointPresent(w))return;const intro=c.kind==='missed'?'„Ich war enttäuscht, dass unser Treffen nicht stattgefunden hat.“':c.kind==='rumor'?'„Das Gerücht hat mich beschäftigt.“':'„Wir hatten in letzter Zeit wenig gemeinsame Zeit.“';socialModal('Ein ehrliches Gespräch','<p>'+esc(intro)+' '+esc(LOVE_STYLE[w].conflict)+'</p>'+btn('„Lass uns darüber sprechen.“','conflictNext:'+w,'primary')+btn('„Ich möchte erst etwas Abstand.“','conflictReply:'+w+':space')+btn('Später','close','ghost'))}
function conflictNext(w){if(!shadows().conflicts[w]||!partner(w)||!jointPresent(w))return;socialModal(w,'<p class="encounter-quote">'+esc(LOVE_STYLE[w].reconcile)+'</p>'+btn('„Ich möchte, dass wir beide ehrlich bleiben.“','conflictReply:'+w+':resolve','primary')+btn('„Ich brauche noch Zeit.“','conflictReply:'+w+':space'))}
function conflictReply(w,c){const s=shadows();if(!s.conflicts[w]||!partner(w)||!jointPresent(w)||!['resolve','space'].includes(c))return;if(c==='space'){s.conflicts[w].status='space';save();return socialModal(w,'<p>„Ich respektiere das. Wir reden, wenn du bereit bist.“</p>'+btn('Weiter','finish','primary'))}
 delete s.conflicts[w];hcConflictResolved(w);s.lastConflict[w]=state.day;state.relationships[w].trust=clamp(state.relationships[w].trust+2);relationshipMemory(w,'Versöhnung',LOVE_STYLE[w].reconcile);remember('Eine Versöhnung','Wir haben über unsere Gefühle gesprochen.');save();socialModal(w,'<p>„Danke, dass wir miteinander reden können.“</p>'+jointButtons(w)+btn('Weiter','finish','primary'))
}
function nicoleReady(){const r=state.relationships.Nicole;return r.trust>=10&&r.talk.days.length>=3&&jointPresent('Nicole')}
function nicoleMenu(){if(!nicoleReady())return;const s=shadows();socialModal('Zeit mit Nicole','<p>„Was machen wir heute?“</p>'+btn('Über die Liebe reden','nicoleAdvice','primary',s.nicole.advice===state.day)+btn('Geheimnisse teilen','nicoleSecret','secondary',s.nicole.secrets===state.day)+btn('Gemeinsam shoppen','nicoleShop','secondary',s.nicole.shopping===state.day)+btn('Zurück','close','ghost'))}
function nicoleAdvice(){if(!nicoleReady()||shadows().nicole.advice===state.day)return;socialModal('Nicole hört zu','<p>„Wer beschäftigt dich gerade?“</p>'+LOVERS.filter(w=>state.relationships[w].met).map(w=>btn(w,'nicoleReply:'+w)).join('')+btn('„Ich genieße meine Freiheit.“','nicoleReply:single'))}
function nicoleReply(w){if(!nicoleReady()||shadows().nicole.advice===state.day||w!=='single'&&!LOVERS.includes(w))return;shadows().nicole.advice=state.day;const t={Mikhail:'„Mikhail ist nicht leicht zu lesen. Du musst dich nicht verbiegen, um sein Vertrauen zu gewinnen.“',Dimitri:'„Dimitri kann charmant sein. Achte darauf, ob er auch dann zuhört, wenn du ernst wirst.“',Alexander:'„Alexander ist lieb. Achte darauf, dass du auch deine eigenen Wünsche aussprichst.“',single:'„Genau! Dein Leben gehört dir. Wir machen uns trotzdem eine schöne Zeit.“'}[w];relationshipMemory('Nicole','Ein Rat unter Freundinnen',t);advance(10);save();socialModal('Nicole', '<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function nicoleSecret(){if(!nicoleReady()||shadows().nicole.secrets===state.day)return;socialModal('Unter Freundinnen','<p>„Du kannst mir erzählen, was dich beschäftigt. Oder wir schweigen einfach zusammen.“</p>'+btn('„Manchmal vermisse ich mein altes Leben.“','nicoleSecretReply:share','primary')+btn('„Heute möchte ich einfach bei dir sein.“','nicoleSecretReply:quiet'))}
function nicoleSecretReply(c){if(!nicoleReady()||shadows().nicole.secrets===state.day||!['share','quiet'].includes(c))return;shadows().nicole.secrets=state.day;const t=c==='share'?'„Das ist okay. Ein Neuanfang bedeutet nicht, dass die Vergangenheit verschwinden muss.“':'„Dann bleibe ich einfach hier.“';relationshipMemory('Nicole','Ein vertrauter Moment',t);advance(10);save();socialModal('Nicole','<p>'+esc(t)+'</p>'+btn('Weiter','finish','primary'))}
function nicoleShop(){if(!nicoleReady()||shadows().nicole.shopping===state.day)return;socialModal('Ein Einkaufsbummel','<p>„Lass uns bei Velvet & Thread schauen. Du musst nichts kaufen.“</p>'+btn('Los geht’s','nicoleShopGo','primary')+btn('Ein anderes Mal','close'))}
function nicoleShopGo(){if(!nicoleReady()||shadows().nicole.shopping===state.day)return;if(state.minutes<540||state.minutes>=1110)return toast('Die Boutique ist von 9–19 Uhr geöffnet.');shadows().nicole.shopping=state.day;relationshipMemory('Nicole','Ein Einkaufsbummel','Wir haben uns gemeinsam Outfits angesehen.');modal.close();travel('clothes');advance(15);save();socialModal('Nicole','<p>„Das Bordeaux steht dir bestimmt gut. Aber kauf nur, was dir selbst gefällt.“</p>'+btn('Kleidung ansehen','do:clothesalltag','primary')+btn('Weiter','finish','ghost'))}
/* Chapter 3 is fully playable without contacts or romantic milestones. */
function chapter3Card(){if(state.flags.chapter2!=='done')return '';const c=shadows().chapter;const hints={locked:'Eine unbekannte Hand hat die Akte markiert. Du könntest die Spur verfolgen.',lead:'Untersuche die Gedenktafel am See erneut. Dort wartet ein versiegelter Umschlag.',archive:'Kehre zum alten Regal im Buchladen zurück. Vergleiche die Abschrift.',choice:'Prüfe die letzten Hinweise und entscheide dann, was mit den Beweisen geschieht.',done:'Kapitel 3 abgeschlossen. Deine Entscheidung verändert, wem die Wahrheit bekannt ist.'};return '<div class="panel chapter-card stack"><div class="eyebrow">Bound by Shadows · Kapitel 3</div><h3>Das Vermächtnis der Rose</h3><p class="note">'+hints[c.step]+'</p>'+(c.step==='locked'?btn('Kapitel beginnen','ch3Start','primary'):c.step==='lead'?btn('Zum See','ch3Travel:lake'):c.step==='archive'?btn('Zum Buchladen','ch3Travel:shop'):c.step==='choice'?btn((investigationDone(3)?'Entscheidung treffen':'Spuren verfolgen'),'ch3ChoiceMenu','primary'):'<p class="note">'+esc({publish:'Die Wahrheit wird öffentlich.',negotiate:'Du forderst eine unabhängige Prüfung.',protect:'Du sicherst das Original und schützt die Identität der Zeugin.'}[c.choice]||'Deine Entscheidung bleibt gespeichert.')+'</p>')+'</div>'}
function chapter3Start(){const c=shadows().chapter;if(state.flags.chapter2!=='done'||c.step!=='locked')return;c.step='lead';const prior=state.flags.chapter2Choice;const t=prior==='archive'?'Das Archiv hat auf deiner Abschrift eine alte Notiz entdeckt.':prior==='share'?'Dein Vertrauter hat auf der Rückseite der Akte eine verschlüsselte Notiz bemerkt.':'Beim erneuten Lesen deiner Akte entdeckst du eine Notiz im Falz.';remember('Das Vermächtnis der Rose',t+' „Wo die beiden Namen in Stein stehen, liegt der Beweis.“');save();socialModal('Ein neuer Hinweis','<p>'+esc(t)+'</p><p>„Wo die beiden Namen in Stein stehen, liegt der Beweis.“</p>'+btn('Zum See','ch3Travel:lake','primary')+btn('Später','close'))}
function chapter3Lake(){const c=shadows().chapter;if(state.location!=='lake'||c.step!=='lead')return;c.step='archive';grantItem('Brief der Zeugin');remember('Ein Brief am See','Die Zeugin Mara Blackwood beschreibt, wie der alte Vertrag unter Druck unterschrieben wurde. Eine zweite Abschrift befindet sich im Buchladen.');save();socialModal('Unter der steinernen Rose','<p>Ein Umschlag steckt hinter einer losen Abdeckplatte. Darin steht, dass Mara Blackwood einst die Wahrheit über den Familienvertrag verschwiegen hat – aus Angst, ihr Zuhause zu verlieren.</p><p>„Die Abschrift liegt noch dort, wo die Bücher schweigen.“</p>'+btn('Zum Buchladen','ch3Travel:shop','primary')+btn('Weiter','finish'))}
function chapter3Shelf(){const c=shadows().chapter;if(state.location!=='shop'||c.step!=='archive')return;c.step='choice';grantItem('Zweite Vertragsabschrift');remember('Die zweite Abschrift','Die ursprüngliche Vereinbarung zeigt, dass der Buchladen Mara gehörte. Der Besitzwechsel wurde durch eine erzwungene Unterschrift begründet.');save();chapter3ChoiceMenu()}
function chapter3ChoiceMenu(){const c=shadows().chapter;if(c.step!=='choice')return;if(!investigationGate(3))return;socialModal('Eine folgenschwere Entscheidung','<p>Die Beweise könnten das Ansehen beider Familien erschüttern. Du kannst die Wahrheit ans Licht bringen, eine unabhängige Prüfung verlangen oder die Zeugin vorerst schützen.</p>'+(state.relationships.Mikhail.met&&!c.clue?btn('Mikhail nach seiner Sicht fragen','ch3Consult:mikhail'):'')+(state.relationships.Dimitri.met&&!c.clue?btn('Dimitri nach seiner Sicht fragen','ch3Consult:dimitri'):'')+btn('Die Beweise veröffentlichen','ch3Choose:publish')+btn('Eine unabhängige Prüfung fordern','ch3Choose:negotiate','primary')+btn('Beweise sichern, Zeugin schützen','ch3Choose:protect'))}
function chapter3Consult(w){const c=shadows().chapter;if(c.step!=='choice'||c.clue||!['mikhail','dimitri'].includes(w))return;const who=w==='mikhail'?'Mikhail':'Dimitri';if(!state.relationships[who].met||npcLocation(who)!==state.location)return toast('Sprich '+who+' persönlich an seinem Aufenthaltsort an.');c.clue=w;const t=w==='mikhail'?'„Mein Vater kannte den Vertrag. Ich habe erst später verstanden, was seine Unterschrift bedeutete. Du entscheidest, wie du damit umgehst.“':'„Ich wusste, dass damals jemand unter Druck gesetzt wurde. Ich hatte keinen Beweis. Jetzt hast du einen.“';remember('Ein persönlicher Hinweis von '+who,t);save();socialModal(who,'<p>'+esc(t)+'</p>'+btn('Zur Entscheidung','ch3ChoiceMenu','primary'))}
function chapter3Choose(choice){if(!investigationDone(3))return;const c=shadows().chapter;if(c.step!=='choice'||!['publish','negotiate','protect'].includes(choice))return;c.step='done';c.choice=choice;c.clue=c.clue||'self';const t={publish:'Du übergibst eine Abschrift an die lokale Presse. Ravenwood muss sich seiner Geschichte stellen.',negotiate:'Du reichst die Abschrift beim Stadtarchiv ein und verlangst eine unabhängige Prüfung. Die Familien können die Wahrheit nicht länger allein bestimmen.',protect:'Du verwahrst das Original sicher und gibst nur eine anonymisierte Abschrift weiter. Mara soll nicht erneut unter Druck geraten.'}[choice];remember('Das Vermächtnis der Rose – Kapitel 3',t);save();socialModal('Die Wahrheit hat ihren Preis','<p>'+esc(t)+'</p><p class="hint">Kapitel 3 abgeschlossen. Das Leben in Ravenwood geht weiter.</p>'+btn('Weiterleben','finish','primary'))}
function shadowDispatch(a,b,c){switch(a){
 case 'partnerMoment':if(partner(b)&&jointPresent(b))socialModal('Zeit mit '+b,shadowTalkButtons(b)+jointButtons(b)+sleepoverButton()+btn('Weiter','finish','primary'));break;
 case 'shadowVisit':shadowVisit();break;case 'shadowVisitReply':shadowVisitReply(b);break;
 case 'sleepoverAsk':sleepoverAsk();break;case 'sleepoverYes':sleepoverYes();break;
 case 'loveAsk':loveAsk(b);break;case 'loveReply':loveReply(b,c);break;case 'futureAsk':futureAsk(b);break;case 'futureReply':futureReply(b,c);break;
 case 'rumorAsk':rumorAsk(b);break;case 'rumorReply':rumorReply(b,c);break;
 case 'conflictAsk':conflictAsk(b);break;case 'conflictNext':conflictNext(b);break;case 'conflictReply':conflictReply(b,c);break;
 case 'nicoleMenu':nicoleMenu();break;case 'nicoleAdvice':nicoleAdvice();break;case 'nicoleReply':nicoleReply(b);break;case 'nicoleSecret':nicoleSecret();break;case 'nicoleSecretReply':nicoleSecretReply(b);break;case 'nicoleShop':nicoleShop();break;case 'nicoleShopGo':nicoleShopGo();break;
 case 'ch3Start':chapter3Start();break;case 'ch3Travel':if(['lake','shop'].includes(b)){modal.close();travel(b)}break;case 'ch3ChoiceMenu':chapter3ChoiceMenu();break;case 'ch3Consult':chapter3Consult(b);break;case 'ch3Choose':chapter3Choose(b);break;
 default:return false;
 }return true}
let sharedArt=null;
function sharedImage(){if(!sharedArt&&typeof Image!=='undefined'){sharedArt=new Image();sharedArt.src='./ravenwood-shared.png'}return sharedArt}
const SHARED_COL={dance:0,sofa:1,cook:2,bench:3};
function sharedKind(k){return Object.hasOwn(SHARED_COL,k)}
function sharedPose(c,w,k,alpha,dy,p=1){
 const img=sharedImage();if(!eleganceLoaded(img))return false;
 const row=HEART_NPCS.indexOf(w),col=SHARED_COL[k];if(row<0||col===undefined)return false;
 const xs=SHARED_X,ys=SHARED_Y;
 c.save();c.globalAlpha=alpha;if(k==='dance'&&artMotionAllowed()){c.translate(240,245);c.rotate(Math.sin(p*Math.PI*4)*.035);c.translate(-240,-245)}
 artFit(c,{img,box:[xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row]]},72,10+(k==='dance'?dy:0),336,235);c.restore();
 if(k==='cook'&&artMotionAllowed()&&p<1){c.save();c.strokeStyle='rgba(236,215,190,'+(.35*Math.sin(p*Math.PI)*alpha)+')';c.lineWidth=2;for(let i=0;i<3;i++){const x=218+i*9,y=139-10*p;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-6,y-12,x+1,y-22);c.stroke()}c.restore()}return true
}
const SHARED_X=[0,310,620,930,1246],SHARED_Y=[0,320,638,952,1263];
const PARTNER_DATES={
 Mikhail:[
 ['„Ich hatte einen langen Tag. Eigentlich wollte ich niemanden sehen. Dann fiel mir ein, dass ich mit dir verabredet bin.“','„Du kannst bei mir einfach du selbst sein.“','„Das weiß ich inzwischen. Danke.“','„Wir können auch schweigen.“','Er nimmt sich einen Moment. „Das klingt gut.“'],
 ['Mikhail hält am Ufer inne. „Meine Familie hat viele Erwartungen. Ich will nicht, dass sie bestimmen, was wir haben.“','„Dann setzen wir unsere eigenen Grenzen.“','„Ja. Gemeinsam.“','„Ich möchte mit meiner Familie selbst umgehen.“','„Das respektiere ich.“'],
 ['„Ich dachte früher, ich hätte alles unter Kontrolle. Heute freue ich mich auf Dinge, die ich nicht geplant habe.“','„Ein bisschen Ungewissheit kann schön sein.“','„Bei dir lerne ich das gerade.“','„Wir haben trotzdem beide unsere eigenen Wege.“','„Und das soll so bleiben.“']],
 Dimitri:[
 ['Dimitri wirkt heute ungewöhnlich ernst. „Nicht alle Dinge lassen sich mit einem Lächeln retten.“','„Bei mir musst du nicht immer lächeln.“','„Das ist eine gute Veränderung.“','„Du kannst mir sagen, was dich beschäftigt.“','„Danke. Ich versuche es.“'],
 ['„Ich bin schlecht darin, Überraschungen geheim zu halten. Aber ich könnte mir vorstellen, mit dir irgendwann zu verreisen.“','„Einfach irgendwohin, ohne Plan.“','„Das klingt perfekt.“','„Ich möchte Ravenwood erst besser kennenlernen.“','„Dann bleibe ich gern hier.“'],
 ['„Weißt du, was ich an dir mag? Du lachst nicht einfach über jeden Witz, nur weil ich ihn mache.“','„Du bist mehr als deine Witze.“','Er lächelt leise. „Das hast du wirklich bemerkt.“','„Wir dürfen auch unterschiedlicher Meinung sein.“','„Unbedingt.“']],
 Alexander:[
 ['Alexander legt seine Kamera auf den Tisch. „Ich habe ein Foto vom Buchladen gemacht, als abends das Licht brannte. Es sah nach Zuhause aus.“','„Vielleicht rahmen wir es ein.“','„Das würde mir gefallen.“','„Ich möchte die Erinnerung einfach behalten.“','„Auch ohne Rahmen ist sie schön.“'],
 ['„Heute habe ich mich gefragt, was du brauchst, wenn ein Tag nicht gut läuft.“','„Jemanden, der einfach zuhört.“','„Das kann ich versuchen.“','„Manchmal brauche ich einfach Ruhe für mich.“','„Danke, dass du es sagst.“'],
 ['„Mein Großvater sagte immer, dass man gemeinsam lernen muss, wie man glücklich ist.“','„Wir müssen nicht perfekt sein.“','„Genau. Nur ehrlich.“','„Jeder darf auch sein eigenes Glück finden.“','„Ich glaube, gerade das macht uns stärker.“']]
};
