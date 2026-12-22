/* Ravenwood story and relationship content, v0.2. All data is local. */
const PEOPLE={Nicole:{full:'Nicole Bennett',age:27,role:'Deine neue Bekanntschaft',color:'#71876b',initial:'N'},Mikhail:{full:'Mikhail Volkov',age:34,role:'Oberhaupt der Familie Volkov',color:'#6e424c',initial:'M'},Dimitri:{full:'Dimitri Sokolov',age:31,role:'Mikhails engster Vertrauter',color:'#505563',initial:'D'},Alexander:{full:'Alexander Hayes',age:29,role:'Besitzer des Cafés',color:'#86705a',initial:'A'}};
const EXTRA_CONVERSATIONS={
 Dimitri:{intro:'„Du bist also der Grund, weshalb Volkov neuerdings Bücher liest.“',text:'Ein Mann in einer schwarzen Lederjacke lehnt am Brunnen. Er hebt eine Augenbraue und grinst.',options:[['„Und du bist?“','„Dimitri Sokolov. Jemand, der zu viel über diese Stadt weiß.“',2,3,2],['„Vielleicht sollte er mehr lesen.“','Er lacht. „Schlagfertig. Das könnte interessant werden.“',6,1,3],['„Das geht dich nichts an.“','„Fair genug. Ich wollte mich nur vorstellen.“',1,2,4]],repeat:'„Na, Buchhändlerin. Schon ein Geheimnis zu viel entdeckt?“',repeatOpts:[['„Du könntest mir dabei helfen.“','„Vielleicht. Aber stell die richtigen Fragen.“',2,3,2],['„Du bist ziemlich neugierig.“','„Berufskrankheit.“ Er grinst.',4,1,2],['„Heute nicht, Dimitri.“','„Abgemacht. Bis später.“',0,1,2]]},
 Alexander:{intro:'„Willkommen! Du bist bestimmt die neue Buchhändlerin. Ich bin Alexander. Der erste Kaffee geht aufs Haus.“',text:'Hinter der Theke lächelt ein Mann mit hochgekrempelten Hemdsärmeln. Der Duft frisch gemahlener Bohnen liegt in der Luft.',options:[['„Das ist wirklich lieb von dir.“','„Für gute Nachbarn immer.“ Er stellt dir eine Tasse hin.',6,3,1],['„Dann bringe ich dir beim nächsten Mal ein Buch.“','„Ein fairer Handel. Was liest du am liebsten?“',4,4,2],['„Danke, ich schaue erst mal nur.“','„Natürlich. Lass dir Zeit.“',1,2,2]],repeat:'„Dein Lieblingsplatz am Fenster ist noch frei.“',repeatOpts:[['„Hast du kurz Zeit für mich?“','„Für dich mache ich gerne eine Pause.“',4,3,1],['„Wie läuft dein Café?“','„Gut. Und seit du gegenüber bist, ist die Straße viel lebendiger.“',2,3,1],['„Ich bin nur auf dem Sprung.“','„Dann bis bald. Pass auf dich auf.“',0,1,1]]}
};
/* Each message appears once, after a meeting and a game-time delay. */
const MESSAGES=[
 {id:'s1',who:'Nicole',delay:15,text:'Hey! ☺️ Wie gefällt dir Ravenwood bisher?',options:[['Ich mag es hier schon sehr.','Das freut mich! Wir brauchen einen Mädelsabend.',4,2,0],['Ich brauche noch ein bisschen Zeit.','Alles gut. Ich bin da, wenn du mich brauchst. ❤️',2,3,1]]},
 {id:'s2',who:'Nicole',delay:100,text:'Ich habe gerade einen neuen Kuchen entdeckt. Kommst du irgendwann ins Café?',options:[['Sehr gerne!','Dann bis bald! 🫶',4,2,0],['Heute lieber nicht.','Kein Problem. Ein anderes Mal!',1,1,1]]},
 {id:'n1',who:'Mikhail',delay:20,text:'Ich hoffe, du bist gut nach Hause gekommen. Ravenwood kann nachts sehr still sein.',options:[['Danke. Alles in Ordnung.','Gut. Das wollte ich wissen.',2,2,1],['Machst du dir Sorgen um mich?','Vielleicht. Gewöhn dich nicht zu sehr daran.',5,1,1],['Ich komme alleine zurecht.','Das bezweifle ich nicht.',1,2,4]]},
 {id:'n2',who:'Mikhail',delay:140,text:'Ein Rat: Manchmal sind die Dinge, die nicht ausgesprochen werden, die wichtigsten.',options:[['Du machst mich neugierig.','Dann behalte deine Neugier. Sie wird dir helfen.',3,2,1],['Ich bevorzuge klare Antworten.','Das respektiere ich. Nicht alles lässt sich am Telefon erklären.',1,3,3]]},
 {id:'d1',who:'Dimitri',delay:15,text:'Buchhändlerin. Wetten, du hast mich schon vermisst?',options:[['Träum weiter, Sokolov.','Autsch. 😉',5,1,2],['Vielleicht ein bisschen.','Dann war mein Timing ja perfekt.',4,2,1],['Wer hat dir meine Nummer gegeben?','Wir haben unsere Nummern getauscht. Wenn du nicht schreiben möchtest, ist das okay.',0,2,3]]},
 {id:'d2',who:'Dimitri',delay:110,text:'Ich schulde dir wohl noch eine richtige Vorstellung bei Kaffee.',options:[['Bring Humor mit.','Den habe ich immer dabei.',3,2,2],['Ein anderes Mal.','Alles klar.',0,1,1]]},
 {id:'a1',who:'Alexander',delay:10,text:'Dein Buchladen ist ein schöner Anblick von meinem Fenster aus. Kaffee steht bereit, wenn du magst.',options:[['Das klingt sehr verlockend.','Dann halte ich dir eine Tasse frei.',4,2,1],['Danke! Vielleicht später.','Jederzeit, ohne Eile.',2,2,1]]},
 {id:'a2',who:'Alexander',delay:125,text:'Ich habe ein altes Buch über Ravenwood gefunden. Vielleicht interessiert es dich.',options:[['Das würde ich gern sehen.','Ich lege es dir zurück.',2,4,1],['Danke, dass du an mich gedacht hast.','Sehr gerne.',4,2,1]]}
];
const CHANCE_EVENTS=[
 {id:'rain',loc:'plaza',title:'Ein Fund auf dem Marktplatz',text:'Zwischen den Pflastersteinen entdeckst du eine kleine getrocknete Rose.',options:[['Mitnehmen','Du bewahrst die Rose als Erinnerung auf.',6,'Getrocknete Rose'],['Liegen lassen','Du genießt den Moment und gehst weiter.',3,null]]},
 {id:'regular',loc:'shop',title:'Eine unerwartete Kundin',text:'Eine ältere Dame kommt herein, streicht über ein Buch und erzählt, wie gerne sie früher hier gelesen hat.',options:[['Ihr zuhören','Ihre Geschichte erwärmt dein Herz.',9,null],['Sie freundlich begrüßen','Sie lächelt und sieht sich weiter um.',4,null]]},
 {id:'coffee',loc:'cafe',title:'Eine kleine Überraschung',text:'Auf dem Fenstertisch wartet ein Stück frisch gebackener Kuchen. Es ist eine kleine Kostprobe des Hauses.',options:[['Die Kostprobe genießen','Du gönnst dir eine süße Pause.',12,null],['Danke sagen, aber ablehnen','Du freust dich über die Geste.',4,null]]},
 {id:'cottage',loc:'home',title:'Ein stiller Abend',text:'Am Fenster rascheln die Bäume. Zwischen den Zweigen funkelt das Licht des Himmels.',options:[['Den Moment genießen','Du fühlst dich ein bisschen mehr zuhause.',12,null],['Weitergehen','Ein schöner Augenblick.',3,null]]}
];
function nowGame(s=state){return s.day*1440+s.minutes}
function blankRelation(){return {affection:0,trust:0,respect:0,met:false,metAt:null,contact:false,contactAt:null,exchangeStatus:'none',exchangeAskedAt:null,dates:0,attraction:0,path:'open',kissed:false,bond:'single',romancePromptAt:null,talk:emptyTalk()}}
function restoreExtras(d,data){
 const num=(x,min,max,fallback)=>Number.isFinite(x)?Math.max(min,Math.min(max,Math.floor(x))):fallback;
 for(const who of Object.keys(PEOPLE)){
   const r=d.relationships[who], old=data.relationships?.[who]||{};
   r.metAt=r.met?num(old.metAt,0,nowGame(d),Math.max(0,nowGame(d)-25)):null;
   // Legacy acquaintances already appeared in the phone: preserve those contacts and histories.
   r.contact=r.met&&(typeof old.contact==='boolean'?old.contact:true);
   r.contactAt=r.contact?num(old.contactAt,0,nowGame(d),r.metAt):null;
   r.exchangeStatus=r.contact?'accepted':(['later','declined'].includes(old.exchangeStatus)?old.exchangeStatus:'none');
   r.exchangeAskedAt=Number.isFinite(old.exchangeAskedAt)?num(old.exchangeAskedAt,0,nowGame(d),null):null;
 }
 d.flags={key:!!data.flags?.key||d.inventory.includes('Versiegelter Brief'),letterRead:!!data.flags?.letterRead,shelfFound:!!data.flags?.shelfFound,chapterDone:!!data.flags?.chapterDone,confidant:['Mikhail','Dimitri','Selbst'].includes(data.flags?.confidant)?data.flags.confidant:null};
 if(d.flags.key&&!d.inventory.includes('Versiegelter Brief'))d.inventory.push('Versiegelter Brief');
 if(d.flags.shelfFound&&!d.inventory.includes('Alter Schlüssel'))d.inventory.push('Alter Schlüssel');
 d.phone={messages:{}}; for(const m of MESSAGES){const old=data.phone?.messages?.[m.id];if(old&&d.relationships[m.who].contact)d.phone.messages[m.id]={at:num(old.at,0,nowGame(d),nowGame(d)),read:!!old.read,reply:Number.isInteger(old.reply)&&old.reply>=0&&old.reply<m.options.length?old.reply:null}}
 d.events={lastDay:num(data.events?.lastDay,0,d.day,-1),pending:CHANCE_EVENTS.some(e=>e.id===data.events?.pending)?data.events.pending:null};
 return restoreTalk(restoreLiving(restoreSocial(d,data),data),data)
}
function unreadCount(){return state?Object.values(state.phone.messages).filter(m=>!m.read).length+socialUnread()+livingUnread():0}
function deliverMessages(notify=true){if(!state)return;let added=0;for(const m of MESSAGES){const r=state.relationships[m.who];if(r.contact&&r.contactAt!==null&&nowGame()>=r.contactAt+m.delay&&!state.phone.messages[m.id]){state.phone.messages[m.id]={at:nowGame(),read:false,reply:null};added++}}if(added&&notify){toast(added===1?'Neue Nachricht auf deinem Handy.':added+' neue Nachrichten.');if(page==='phone'&&!modal.open)render('phone')}return added}
function phoneContent(){let known=Object.keys(PEOPLE).filter(w=>state.relationships[w].contact);return '<div class="stack"><div class="row between"><div><div class="eyebrow">Dein Handy</div><h2>Nachrichten</h2></div><span class="badge">'+unreadCount()+' neu</span></div>'+(known.length?known.map(w=>{const ms=MESSAGES.filter(m=>m.who===w&&state.phone.messages[m.id]);let last=ms.at(-1),cnt=ms.filter(m=>!state.phone.messages[m.id].read).length;return '<button class="contact-card secondary" data-act="thread:'+w+'"><div class="contact-avatar portrait-'+w+'">'+PEOPLE[w].initial+'</div><div class="grow contact-copy"><strong>'+PEOPLE[w].full+'</strong><small>'+esc(last?(state.phone.messages[last.id].reply===null?last.text:last.options[state.phone.messages[last.id].reply][1]):'Noch keine Nachrichten')+'</small></div>'+(cnt?'<span class="unread-dot">'+cnt+'</span>':'<span class="muted">›</span>')+'</button>'}).join(''):'<div class="panel stack"><h3>Noch keine Kontakte</h3><p class="note">Lerne die Bewohner auf dem Marktplatz oder im Café kennen. Erst wenn ihr freiwillig Nummern tauscht, könnt ihr euch schreiben.</p></div>')+socialPhone()+livingPhone()+'<p> class="note">Nachrichten erscheinen nach dem Nummerntausch und etwas verstrichener Spielzeit. Du entscheidest, ob und wie du antwortest.</p></div>'}
function thread(who,focusId=null){
 if(!Object.hasOwn(PEOPLE,who)||!state.relationships[who].contact)return;
 const ms=MESSAGES.filter(m=>m.who===who&&state.phone.messages[m.id]);
 for(const m of ms)state.phone.messages[m.id].read=true;
 save();
 const open=ms.filter(m=>state.phone.messages[m.id].reply===null);
 const active=open.find(m=>m.id===focusId)||open.at(-1);
 const next=active&&open.length>1?open[(open.indexOf(active)+1)%open.length]:null;
 const history=ms.length?ms.map(m=>{const rec=state.phone.messages[m.id];
   return '<div class="chat-time">Tag '+(Math.floor(rec.at/1440)+1)+' · '+clock(rec.at%1440)+'</div><div class="bubble incoming">'+esc(m.text)+'</div>'+(rec.reply!==null?'<div class="bubble outgoing">'+esc(m.options[rec.reply][0])+'</div><div class="bubble incoming">'+esc(m.options[rec.reply][1])+'</div>':'');
 }).join(''):'<p class="note chat-empty">Noch keine Nachricht. Spiele weiter und schau später erneut vorbei.</p>';
 const composer=active?'<div class="chat-composer"><div class="row between"><small>Antwort auf:</small>'+(next?btn('Andere Nachricht','threadFocus:'+who+':'+next.id,'ghost'):'')+'</div><p class="chat-reply-preview">'+esc(active.text)+'</p><div class="chat-options">'+active.options.map((op,i)=>btn(esc(op[0]),'textReply:'+active.id+':'+i)).join('')+'</div></div>':'';
 modal.innerHTML='<div class="phone-dialog"><div class="chat-header row between"><div class="row grow"><div class="contact-avatar portrait-'+who+'">'+PEOPLE[who].initial+'</div><div class="grow"><small>Nachrichten</small><h2>'+PEOPLE[who].full+'</h2></div></div>'+btn('Treffen','datePlan:'+who,'secondary')+btn('×','phoneClose','ghost')+'</div><div class="chat-thread" aria-label="Chatverlauf">'+history+'</div>'+composer+'</div>';
 if(!modal.open)modal.showModal();bind(modal);updateHUD();
 const chat=modal.querySelector('.chat-thread');if(chat)chat.scrollTop=chat.scrollHeight;
}
function textReply(id,i){const m=MESSAGES.find(x=>x.id===id),rec=state.phone.messages[id],op=m?.options[i];if(!m||!rec||rec.reply!==null||!op||!state.relationships[m.who].contact)return;rec.reply=i;rec.read=true;const r=state.relationships[m.who];r.affection=clamp(r.affection+op[2]);r.trust=clamp(r.trust+op[3]);r.respect=clamp(r.respect+op[4]);change('social',5);save();thread(m.who)}
function grantItem(x){if(!state.inventory.includes(x))state.inventory.push(x)}
function chapterHint(){let f=state.flags;if(f.chapterDone)return 'Kapitel 1 abgeschlossen · Eine neue Spur wartet.';if(f.shelfFound)return 'Entscheide, wem du von deinem Fund erzählen möchtest.';if(f.letterRead)return 'Untersuche das alte Regal in deinem Buchladen.';if(f.key)return 'Öffne den versiegelten Brief aus deinem Inventar.';return 'Lerne Mikhail morgens auf dem Marktplatz oder abends am See kennen.'}
function chapterCard(){return '<div class="panel chapter-card stack"><div class="eyebrow">Bound by Shadows · Kapitel 1</div><h3>Das Erbe</h3><p class="note">'+chapterHint()+'</p>'+(state.flags.key&&!state.flags.chapterDone?btn(state.flags.shelfFound?'Entscheidung treffen':state.flags.letterRead?'Brief erneut lesen':'Brief öffnen',state.flags.shelfFound?'chapterChoice':'letter','primary'):'')+'</div>'}
function storyModal(html){modal.innerHTML='<div class="stack"><div class="row between"><span class="eyebrow">Bound by Shadows · Kapitel 1</span>'+btn('×','close','ghost')+'</div>'+html+'</div>';if(!modal.open)modal.showModal();bind(modal)}
function openLetter(){if(!state.flags.key)return toast('Du hast den Brief noch nicht erhalten.');if(!state.flags.letterRead){state.flags.letterRead=true;remember('Der Brief aus dem Nachlass','Eine Nachricht meiner Verwandten: Unter den alten Geschichten liegt die Wahrheit. Das Regal mit der Rose ist der Anfang. Vertraue nicht jedem, der behauptet, mich gekannt zu haben.');save()}storyModal('<div class="letter"><div class="wax">✧</div><h2>Für dich.</h2><p>Wenn du diese Zeilen liest, bist du in Ravenwood angekommen. Das Cottage ist dein Zuhause, aber der Buchladen ist dein Vermächtnis.</p><p>Unter den alten Geschichten liegt die Wahrheit. Das Regal mit der Rose ist der Anfang.</p><p>Vertraue nicht jedem, der behauptet, mich gekannt zu haben.</p><p class="signature">In Liebe.</p></div>'+btn('Brief weglegen','close','primary'))}
function investigate(){if(!state.flags.key)return toast('Das Regal wirkt alt. Vielleicht weiß jemand mehr darüber.');if(!state.flags.letterRead)return openLetter();if(!state.flags.shelfFound){state.flags.shelfFound=true;grantItem('Alter Schlüssel');grantItem('Foto mit Rosenzeichen');advance(15);remember('Das geheime Fach','Hinter einer Reihe alter Bücher fand ich einen messingfarbenen Schlüssel und ein Foto mit einem Rosenzeichen. Auf der Rückseite stehen die Namen Volkov und Blackwood.');save()}storyModal('<h2>Hinter den Büchern</h2><p>Du streichst über die geschnitzte Rose am Regal. Ein loses Brett gibt nach. Dahinter liegt ein altes Foto – zwei Männer vor einem Anwesen. Auf der Rückseite stehen die Namen Volkov und Blackwood.</p><p>Daneben liegt ein messingfarbener Schlüssel.</p><div class="hint">Fundstücke: Alter Schlüssel · Foto mit Rosenzeichen</div>'+(!state.flags.chapterDone?btn('Wie gehe ich damit um?','chapterChoice','primary'):'')+btn('Zurück','close'))}
function chapterChoice(){if(!state.flags.shelfFound||state.flags.chapterDone)return;storyModal('<h2>Wem kannst du vertrauen?</h2><p>Die Namen auf dem Foto könnten etwas mit deinem Erbe zu tun haben. Du hast die Wahl, wem du davon erzählst.</p><div class="actions">'+btn('Mikhail einweihen','choose:Mikhail')+btn('Dimitri um Rat bitten','choose:Dimitri','secondary',!state.relationships.Dimitri.met)+btn('Vorerst für mich behalten','choose:Selbst')+'</div>'+(!state.relationships.Dimitri.met?'<p class="note">Dimitri ist morgens am Marktplatz und am späten Nachmittag im Café. Lerne ihn zuerst kennen, um ihm zu vertrauen.</p>':''))}
function chooseStory(who){if(!state.flags.shelfFound||state.flags.chapterDone||!['Mikhail','Dimitri','Selbst'].includes(who)||who==='Dimitri'&&!state.relationships.Dimitri.met)return;state.flags.chapterDone=true;state.flags.confidant=who;const outcome=who==='Mikhail'?'Mikhail wird dir zuhören. Du entscheidest, wie viel du ihm von deinem Fund erzählst.':who==='Dimitri'?'Dimitri soll dir helfen, die Namen auf dem Foto zu verstehen.':'Du bewahrst die Fundstücke für dich auf und willst die Wahrheit auf eigene Weise herausfinden.';if(who!=='Selbst'){const r=state.relationships[who];r.trust=clamp(r.trust+5)}remember('Das Erbe – Kapitel 1',outcome);save();storyModal('<h2>Ein erster Schritt</h2><p>'+outcome+'</p><div class="hint">Kapitel 1 abgeschlossen. Deine Entscheidung bleibt gespeichert.</div><p class="note">Kapitel 2 wartet im Journal. Dein Alltag in Ravenwood geht weiter.</p>'+btn('Weiterleben in Ravenwood','finish','primary'))}
function maybeEvent(){if(state.events.pending||state.events.lastDay===state.day||Math.random()>.35)return;const e=CHANCE_EVENTS.find(x=>x.loc===state.location);if(e){state.events.pending=e.id;state.events.lastDay=state.day;save();toast('Eine unerwartete Begegnung wartet.');}}
function eventContent(){if(!state.events.pending)return '';return btn('✧ Ein besonderer Moment','event','primary')}
function eventDialog(){const e=CHANCE_EVENTS.find(x=>x.id===state.events.pending);if(!e)return;showModal('<div class="stack"><div class="row between"><span class="eyebrow">Ein besonderer Moment</span>'+btn('×','close','ghost')+'</div><h2>'+e.title+'</h2><p>'+e.text+'</p><div class="actions">'+e.options.map((o,i)=>btn(o[0],'eventReply:'+i)).join('')+'</div></div>')}
function eventReply(i){const e=CHANCE_EVENTS.find(x=>x.id===state.events.pending),op=e?.options[i];if(!op)return;state.events.pending=null;change('mood',op[2]);if(op[3])grantItem(op[3]);remember(e.title,op[1]);save();modal.innerHTML='<div class="stack"><h2>'+e.title+'</h2><p>'+op[1]+'</p>'+btn('Weiter','finish','primary')+'</div>';bind(modal)}
function dialogueOptions(who){const r=state.relationships[who],c=conversations[who];const opts=(r.met?c.repeatOpts:c.options).slice();const traits=state.profile.traits||[];
 if(who==='Mikhail'&&traits.includes('Willensstark'))opts.push(['„Ich lasse mir keine Entscheidungen abnehmen.“','„Gut. Menschen mit eigener Meinung sind mir lieber.“',2,2,4]);
 if(who==='Dimitri'&&traits.includes('Schlagfertig'))opts.push(['„Hast du eigentlich immer das letzte Wort?“','„Nicht, wenn du in der Nähe bist.“ Er grinst.',4,1,3]);
 if(who==='Nicole'&&traits.includes('Empathisch'))opts.push(['„Und wie geht es dir eigentlich?“','Sie lächelt überrascht. „Danke, dass du fragst.“',4,3,1]);
 if(who==='Alexander'&&traits.includes('Romantisch'))opts.push(['„Dein Café sieht aus wie aus einem Roman.“','„Dann fehlt nur noch die richtige Geschichte dazu.“',4,2,1]);
 if(r.met&&state.flags.shelfFound&&['Mikhail','Dimitri'].includes(who)&&!state.flags.chapterDone)opts.push(['„Ich habe etwas im Buchladen gefunden.“','Er wird ernst. „Überlege dir gut, wem du davon erzählen möchtest.“',1,2,1]);
 if(r.met&&state.flags.chapterDone&&state.flags.confidant===who)opts.push(['„Was weißt du über das Foto?“',who==='Mikhail'?'„Dieses Zeichen ist älter als unser Streit mit Blackwood. Wir sprechen in Ruhe darüber.“':'„Dieses Foto ist nicht harmlos. Ich helfe dir, mehr darüber herauszufinden.“',1,3,1]);
 return opts}

/* Voluntary exchange of fictional phone contacts, independent of relationship scores. */
const NUMBER_ASK={
 Nicole:{ask:'„Hey, wollen wir Nummern tauschen? Dann können wir uns mal zum Kaffee verabreden.“',yes:'„Super! Ich schreibe dir später.“',later:'„Klar, kein Stress. Vielleicht beim nächsten Mal!“',no:'„Natürlich, kein Problem.“',invited:'„Sehr gerne! Gib mir kurz dein Handy.“'},
 Mikhail:{ask:'„Darf ich deine Nummer haben? Falls du Fragen zu Ravenwood hast, erreichst du mich so leichter.“',yes:'Er nickt. „Gut. Du hörst von mir.“',later:'„Wenn du möchtest. Ich lasse dir Zeit.“',no:'„Verstanden. Ich werde nicht erneut fragen.“',invited:'„Natürlich. Wenn du mich brauchst, erreichst du mich.“'},
 Dimitri:{ask:'„Wie wäre es, wenn wir Nummern tauschen? Ich verspreche, dich nicht ständig zu nerven.“',yes:'Er grinst. „Dann weißt du ja, von wem die nächste Nachricht kommt.“',later:'„Abgemacht. Kein Grund zur Eile.“',no:'„Alles klar. Deine Entscheidung.“',invited:'„Aber gern, Buchhändlerin.“'},
 Alexander:{ask:'„Möchtest du Nummern tauschen? Dann kann ich dir Bescheid geben, wenn es etwas Neues im Café gibt.“',yes:'„Schön! Ich melde mich später bei dir.“',later:'„Na klar. Vielleicht ergibt es sich ein anderes Mal.“',no:'„Kein Problem. Du bist hier trotzdem jederzeit willkommen.“',invited:'„Sehr gerne. Dann bleiben wir in Kontakt.“'}
};
function shouldOfferNumber(who,op){
 const r=state.relationships[who];if(!r.met||r.contact||r.exchangeStatus==='declined')return false;
 if(op[2]<2&&op[3]<3)return false; // do not push after someone explicitly wants distance
 return r.exchangeStatus!=='later'||(r.exchangeAskedAt!==null&&nowGame()-r.exchangeAskedAt>=60)
}
function numberOffer(who,initiated=false){
 const r=state.relationships[who],c=NUMBER_ASK[who];if(!r?.met||r.contact||!c||!contactReady(who))return;
 if(!initiated&&r.exchangeStatus==='declined')return;
 modal.innerHTML='<div class="stack number-dialog"><div class="row between"><span class="eyebrow">Nummerntausch</span>'+btn('×','finish','ghost')+'</div><div class="row"><div class="contact-avatar portrait-'+who+'">'+PEOPLE[who].initial+'</div><h2>'+PEOPLE[who].full+'</h2></div><p class="number-quote">'+esc(initiated?c.invited:c.ask)+'</p><div class="actions">'+btn('Ja, gerne Nummern tauschen','numberChoice:'+who+':accepted','primary')+btn('Vielleicht ein anderes Mal','numberChoice:'+who+':later')+btn('Nein, danke','numberChoice:'+who+':declined')+'</div><p class="note">Du entscheidest. Ein Nein verändert eure Beziehungswerte nicht.</p></div>';
 if(!modal.open)modal.showModal();bind(modal)
}
function numberChoice(who,choice){
 const r=state.relationships[who],c=NUMBER_ASK[who];if(!r?.met||r.contact||!c||!contactReady(who)||!['accepted','later','declined'].includes(choice))return;
 r.exchangeStatus=choice;r.exchangeAskedAt=nowGame();
 if(choice==='accepted'){
   r.contact=true;r.contactAt=nowGame();
   remember('Nummern getauscht mit '+who,'Ich habe freiwillig meine Nummer mit '+who+' getauscht.');
 }
 save();
 modal.innerHTML='<div class="stack number-dialog"><div class="row"><div class="contact-avatar portrait-'+who+'">'+PEOPLE[who].initial+'</div><h2>'+PEOPLE[who].full+'</h2></div><p>'+esc(choice==='accepted'?c.yes:choice==='later'?c.later:c.no)+'</p>'+(choice==='accepted'?'<div class="hint">Neuer Kontakt gespeichert. Die erste Nachricht kommt später.</div>':'')+btn('Weiter','finish','primary')+'</div>';
 if(!modal.open)modal.showModal();bind(modal)
}
