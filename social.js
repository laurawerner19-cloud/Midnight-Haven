/* Appointments, relationship paths and chapter two. All times are game minutes. */
const DATE_DATA={
 Nicole:{loc:'cafe',title:'Kaffee mit Nicole',invite:'Hast du Lust auf einen Kaffee, ganz ohne Buchladenstress?',scene:'Nicole schiebt dir ein Stück Kuchen zu. „Und jetzt erzähl mal: Was fehlt dir noch, um dich hier zuhause zu fühlen?“',choices:[['„Eine gute Freundin für all die kleinen Dinge.“','„Dann bin ich ja genau richtig hier.“',7,5,0],['„Ein bisschen Zeit für mich.“','„Die nehmen wir uns. Ohne Erwartungen.“',3,4,0]]},
 Mikhail:{loc:'lake',title:'Spaziergang mit Mikhail',invite:'Am See ist es um diese Zeit ruhig. Möchtest du mit mir spazieren gehen?',scene:'Mikhail wartet am Ufer. „Hier muss ich niemandem erklären, wer ich bin.“ Er sieht dich an. „Was hat dich wirklich nach Ravenwood geführt?“',choices:[['„Ich möchte dich kennenlernen. Nicht deinen Ruf.“','Sein Blick wird weicher. „Das ist selten.“',7,5,6],['„Ich suche einen Ort, an dem ich selbst entscheiden kann.“','„Dann soll es so sein.“ Er lässt dir Raum.',4,6,0],['„Ich möchte, dass wir Freunde bleiben.“','Er nickt. „Ich respektiere das.“',4,4,0]]},
 Dimitri:{loc:'plaza',title:'Ein Abend mit Dimitri',invite:'Ein Spaziergang? Ich verspreche, mich nicht allzu wichtig zu nehmen.',scene:'Dimitri grinst, doch als ihr allein seid, wird er nachdenklich. „Manchmal wünschte ich, die Leute würden mich einfach mal unterschätzen.“',choices:[['„Ich finde dich gerade ziemlich interessant.“','Er lacht leise. „Das beruht auf Gegenseitigkeit.“',7,3,6],['„Du musst mir nichts beweisen.“','„Das tut gut zu hören.“',4,6,0],['„Freunde können ehrlich zueinander sein.“','„Abgemacht, Buchhändlerin.“',4,4,0]]},
 Alexander:{loc:'cafe',title:'Kaffee zu zweit',invite:'Ich hätte morgen oder heute noch Zeit für einen Kaffee abseits der Theke. Lust?',scene:'Alexander hat einen Tisch am Fenster vorbereitet. „Wenn ich nicht gerade Kaffee mache, fotografiere ich gern die Stadt. Was machst du, wenn niemand etwas von dir erwartet?“',choices:[['„Vielleicht könnten wir einmal zusammen fotografieren gehen.“','„Sehr gerne.“ Sein Lächeln bleibt ein wenig länger.',6,4,6],['„Ich lese einfach ein Buch.“','„Das klingt nach einem perfekten Nachmittag.“',4,5,0],['„Ich freue mich über einen neuen Freund.“','„Und ich mich über eine Freundin.“',4,4,0]]}
};
function blankSocial(){return {invites:{},appointments:[],serial:0}}
function restoreSocial(d,old){
 const s=blankSocial(), source=old.social||{};
 for(const w of Object.keys(DATE_DATA)){
  const r=d.relationships[w], v=old.relationships?.[w]||{};
  r.dates=clamp(Math.trunc(Number(v.dates)||0),0,100000);r.attraction=clamp(Number(v.attraction)||0);
  r.path=['friend','romantic'].includes(v.path)?v.path:'open';
  if(r.contact&&['new','seen','later','declined','booked'].includes(source.invites?.[w]))s.invites[w]=source.invites[w];
 }
 const ids=new Set();
 if(Array.isArray(source.appointments))for(const a of source.appointments.slice(-500)){
  if(!a||!Object.hasOwn(DATE_DATA,a.who)||!d.relationships[a.who].contact||!Number.isSafeInteger(a.id)||a.id<1||ids.has(a.id)||!Number.isSafeInteger(a.at)||a.at<0||!['planned','done','cancelled','missed'].includes(a.status))continue;
  ids.add(a.id);s.appointments.push({id:a.id,who:a.who,at:a.at,status:a.status});s.serial=Math.max(s.serial,a.id);
 }
 d.social=s;
 d.flags.chapter2=d.flags.chapterDone&&['lead','plaque','document','done'].includes(old.flags?.chapter2)?old.flags.chapter2:null;
 d.flags.chapter2Choice=d.flags.chapter2==='done'&&['share','private','archive'].includes(old.flags?.chapter2Choice)?old.flags.chapter2Choice:null;
 return d;
}
function planned(w){return state.social.appointments.find(a=>a.status==='planned'&&(!w||a.who===w))}
function socialUnread(){return state?Object.keys(DATE_DATA).filter(w=>state.relationships[w]?.contact&&state.social.invites[w]==='new'&&!planned(w)).length:0}
function socialTick(notify=true){
 if(!state)return;let changed=false,news=false;
 for(const a of state.social.appointments)if(a.status==='planned'&&nowGame()>a.at+45){a.status='missed';remember('Verabredung verpasst','Das Treffen mit '+a.who+' hat nicht stattgefunden. Ich kann ein neues vereinbaren.');changed=true;}
 for(const w of Object.keys(DATE_DATA).sort((a,b)=>(hearts().lastInvite[a]??-1)-(hearts().lastInvite[b]??-1))){
  const r=state.relationships[w];if(heartInviteReady(w)){state.social.invites[w]='new';hearts().lastInvite[w]=state.day;hearts().lastInitiativeDay=state.day;changed=news=true;}
 }
 if(news&&notify)toast('Eine Einladung wartet auf deinem Handy.');
 if(changed&&notify&&page==='phone'&&!modal.open)render('phone');
 if(page==='scene'&&!modal.open){const el=document.getElementById('dateQuick');if(el){const html=appointmentQuick();if(el.dataset.content!==html){el.dataset.content=html;el.innerHTML=html;bind(el)}}}
}
function appointmentTime(a){return dateInfo(Math.floor(a.at/1440)).day+' · '+clock(a.at%1440)}
function appointmentQuick(){
 const a=state.social.appointments.filter(x=>x.status==='planned'&&DATE_DATA[x.who].loc===state.location).sort((a,b)=>a.at-b.at)[0];
 if(!a)return '';
 const remaining=a.at-nowGame();
 return '<div class="panel row between appointment-quick"><div class="grow"><strong>'+esc(DATE_DATA[a.who].title)+'</strong><small>'+esc(appointmentTime(a))+'</small></div>'+btn(remaining>0?'Warten':'Treffen','dateAttend:'+a.id,'primary')+'</div>';
}
function socialPhone(){
 const list=state.social.appointments.filter(a=>a.status==='planned').sort((a,b)=>a.at-b.at), invites=Object.keys(DATE_DATA).filter(w=>state.relationships[w]?.contact&&['new','seen','later'].includes(state.social.invites[w])&&!planned(w));
 return '<div class="panel stack social-panel"><div class="row between"><h3>Verabredungen</h3><span class="badge">'+(list.length+(state.home.guest?1:0))+' geplant</span></div>'+(state.home.guest?'<div class="row between entry"><div class="grow"><strong>Besuch von '+state.home.guest.who+'</strong><small>'+esc(appointmentTime(state.home.guest))+' · Cottage</small></div>'+btn('Nach Hause','petHome')+'</div>':'')+list.map(a=>'<div class="row between entry"><div class="grow"><strong>'+DATE_DATA[a.who].title+'</strong><small>'+esc(appointmentTime(a))+' · '+WORLD[DATE_DATA[a.who].loc].title+'</small></div>'+btn('Details','dateDetail:'+a.id)+'</div>').join('')+invites.map(w=>'<div class="row between entry"><div class="grow"><strong>'+PEOPLE[w].full+'</strong><small>'+esc(heartInviteText(w))+'</small></div>'+btn(state.social.invites[w]==='new'?'Neu ›':'Ansehen','dateInvite:'+w)+'</div>').join('')+(!list.length&&!invites.length&&!state.home.guest?'<p class="note">Noch keine offenen Treffen. Du kannst Kontakte selbst einladen.</p>':'')+'</div>';
}
function socialModal(title,body){showModal('<div class="stack"><div class="row between"><h2>'+esc(title)+'</h2>'+btn('×','close','ghost')+'</div>'+body+'</div>')}
function dateInvite(w){if(!Object.hasOwn(DATE_DATA,w)||!state.relationships[w].contact||planned(w))return;
 if(state.social.invites[w]==='new')state.social.invites[w]='seen';save();updateHUD();
 socialModal(PEOPLE[w].full,'<div class="row"><div class="contact-avatar portrait-'+w+'"></div><p class="grow">„'+esc(heartInviteText(w))+'“</p></div>'+btn('Ja, Termin aussuchen','datePlan:'+w,'primary')+btn('Vielleicht später','dateResponse:'+w+':later')+btn('Nein, danke','dateResponse:'+w+':declined'));
}
function availableTimes(skip=null,w=null){let out=[];for(let day=state.day;day<=state.day+2;day++)for(const m of [600,840,1020,1140]){let at=day*1440+m;if(at>=nowGame()+30&&!weddingReserved(at)&&(!state.home.guest||Math.abs(state.home.guest.at-at)>=120)&&(!w||day>state.relationships[w].talk.lastDateDay)&&!state.social.appointments.some(a=>a.status==='planned'&&a.id!==skip&&Math.abs(a.at-at)<90))out.push(at)}return out.slice(0,5)}
function datePlan(w,id=null){if(!Object.hasOwn(DATE_DATA,w)||!state.relationships[w].contact)return;const prior=planned(w);if(prior&&prior.id!==id)return dateDetail(prior.id);if(!prior&&!meetingReady(w)&&!['new','seen','later'].includes(state.social.invites[w]))return socialModal('Noch etwas Zeit','<p>Ihr kennt euch noch nicht lange genug für eine Verabredung. Lernt euch an verschiedenen Tagen besser kennen.</p>'+btn('Verstanden','close','primary'));
 socialModal('Treffen mit '+w,'<p class="muted">'+WORLD[DATE_DATA[w].loc].title+' · Wähle eine Uhrzeit.</p><div class="actions">'+availableTimes(id,w).map(at=>btn(esc(appointmentTime({at})),'dateSet:'+w+':'+at)).join('')+'</div><p class="note">Du kannst am Treffpunkt bis zur vereinbarten Zeit warten.</p>'+btn('Abbrechen','close'));
}
function dateSet(w,at){if(!Object.hasOwn(DATE_DATA,w)||!state.relationships[w].contact)return;let a=planned(w);if(!a&&!meetingReady(w)&&!['new','seen','later'].includes(state.social.invites[w]))return;if(!availableTimes(a?.id,w).includes(at))return toast('Dieser Termin ist nicht mehr frei.');if(a)a.at=at;else{a={id:++state.social.serial,who:w,at,status:'planned'};state.social.appointments.push(a)}state.social.invites[w]='booked';remember('Verabredung vereinbart',DATE_DATA[w].title+' · '+appointmentTime(a));save();socialModal('Abgemacht!','<p>'+esc(w)+' freut sich auf das Treffen.</p><p class="hint">'+esc(appointmentTime(a))+' · '+WORLD[DATE_DATA[w].loc].title+'</p>'+btn('Zum Handy','phoneClose','primary'))}
function dateDetail(id){const a=state.social.appointments.find(x=>x.id===id&&x.status==='planned');if(!a)return;socialModal(DATE_DATA[a.who].title,'<p>'+esc(appointmentTime(a))+' · '+WORLD[DATE_DATA[a.who].loc].title+'</p>'+btn('Zum Treffpunkt','dateTravel:'+id,'primary')+btn('Termin verschieben','datePlan:'+a.who)+btn('Absagen','dateCancel:'+id,'danger'))}
function dateAttend(id){const a=state.social.appointments.find(x=>x.id===id&&x.status==='planned');if(!a||state.location!==DATE_DATA[a.who].loc)return;
 if(nowGame()<a.at){socialModal('Bis zum Treffen warten?','<p>Es vergehen '+(a.at-nowGame())+' Spielminuten. Deine Bedürfnisse verändern sich wie gewohnt.</p>'+btn('Bis '+clock(a.at%1440)+' warten','dateWait:'+id,'primary')+btn('Noch nicht','close'));return;}
 if(nowGame()>a.at+45)return toast('Das Treffen wurde verpasst.');
 const d=dateContent(a.who);showModal('<div class="encounter-dialog"><div class="row between"><div class="eyebrow">'+(a.who==='Nicole'?'Freundschaft':'Verabredung')+' · '+clock()+'</div>'+btn('×','close','ghost')+'</div><div class="encounter-head"><div class="portrait-preview"><div class="portrait-art portrait-'+a.who+'"></div></div><div class="encounter-identity"><h2>'+PEOPLE[a.who].full+'</h2><small>'+esc(WORLD[d.loc].title)+'</small></div></div><p class="encounter-quote">'+esc((OUTFITS[state.home.outfit].occasion==='date'?'„Du hast dich heute schön gemacht.“ ':'')+d.scene)+'</p><div class="actions encounter-choices">'+d.choices.map((o,i)=>btn(esc(o[0]),'dateReply:'+id+':'+i)).join('')+'</div></div>');
}
function finishDateReply(id,i,follow=null){const a=state.social.appointments.find(x=>x.id===id&&x.status==='planned');if(!a||state.location!==DATE_DATA[a.who].loc||nowGame()<a.at||nowGame()>a.at+45)return;const data=dateContent(a.who),original=data.choices[i];if(!original)return;const op=original.slice();op[2]=Math.min(4,op[2]);op[3]=Math.min(4,op[3]);op[4]=Math.min(3,op[4]);if(follow){op[1]+=' '+follow[1];op[3]+=follow[0]===0?1:0;}const r=state.relationships[a.who];a.status='done';r.dates=(r.dates||0)+1;r.talk.lastDateDay=state.day;if(!r.talk.dateDays.includes(state.day))r.talk.dateDays.push(state.day);r.affection=clamp(r.affection+op[2]);r.trust=clamp(r.trust+op[3]);r.attraction=clamp((r.attraction||0)+op[4]);if(op[4])r.path='romantic';else if(a.who==='Nicole'||i===2&&!data.late){r.path='friend';if(r.bond==='together')shadowBondEnd(a.who);r.bond='single'}advance(40);change('social',24);change('mood',14);remember(DATE_DATA[a.who].title,op[1]);relationshipMemory(a.who,DATE_DATA[a.who].title,op[1]);jointContext={session:state,who:a.who,day:state.day,loc:state.location,at:nowGame()};save();socialModal('Ein schöner Moment','<p>'+esc(op[1])+'</p><p class="note">Zuneigung +'+op[2]+' · Vertrauen +'+op[3]+(op[4]?' · Anziehung +'+op[4]:'')+'</p>'+(romanceEligible(a.who)?btn('Den Moment genießen','romanceOffer:'+a.who,'primary'):'')+jointButtons(a.who)+shadowTalkButtons(a.who)+btn('Weiter','finish',romanceEligible(a.who)?'secondary':'primary'))}
function relationshipText(r){return (r.dates?' · '+r.dates+' Treffen':'')+(r.path==='friend'?' · Freundschaft':r.path==='romantic'?' · Romantisches Interesse':'')+(r.attraction?' · Anziehung '+r.attraction:'')}
function chapter2Card(){const f=state.flags;if(!f.chapterDone)return '';const hints={lead:'Suche die Gedenktafel am Ravenwood-See.',plaque:'Kehre zum alten Regal im Buchladen zurück.',document:'Verfolge die Spuren zum Vertrag, bevor du entscheidest.',done:'Kapitel 2 abgeschlossen. Die Vergangenheit ist noch nicht geklärt.'};return '<div class="panel chapter-card stack"><div class="eyebrow">Bound by Shadows · Kapitel 2</div><h3>Schatten der Vergangenheit</h3><p class="note">'+(hints[f.chapter2]||'Das Foto enthält einen Hinweis, den du bisher übersehen hast.')+'</p>'+(!f.chapter2?btn('Kapitel beginnen','ch2Start','primary'):f.chapter2==='document'?btn((investigationDone(2)?'Entscheidung treffen':'Spuren verfolgen'),'ch2Document','primary'):'')+'</div>'}
function chapter2Start(){if(!state.flags.chapterDone||state.flags.chapter2)return;const w=state.flags.confidant;const lead=w==='Mikhail'?'Mikhail hat dir einen Hinweis gegeben: „Das Rosenzeichen findest du auch am See. Sieh dir die Gedenktafel an.“':w==='Dimitri'?'Dimitri erinnert sich an das Rosenzeichen: „Am See steht eine alte Gedenktafel. Dort würde ich anfangen.“':'Unter schrägem Licht entdeckst du am Rand des Fotos den handschriftlichen Hinweis „Am See, bei der Rose“.';
 state.flags.chapter2='lead';remember('Schatten der Vergangenheit',lead);save();socialModal('Eine neue Spur','<p>'+esc(lead)+'</p>'+btn('Zum See','ch2Lake','primary')+btn('Später','close'))}
function plaque(){if(!state.flags.chapter2||state.flags.chapter2==='done')return socialModal('Gedenktafel','<p>Unter dem verwitterten Rosenzeichen stehen zwei Namen: Volkov und Blackwood. Eine alte Jahreszahl ist kaum noch lesbar.</p>'+btn('Weiter','close'));if(state.flags.chapter2==='lead'){state.flags.chapter2='plaque';grantItem('Abschrift der Gedenktafel');remember('Die Rose am See','Die Gravur nennt beide Familien und den Satz: „Das Zeugnis ruht hinter der dritten Rose.“ Ich muss das Regal erneut untersuchen.');save()}socialModal('Die Gedenktafel','<p>Unter dem Rosenzeichen steht: „Das Zeugnis ruht hinter der dritten Rose.“ Es könnte ein Hinweis auf dein Regal sein.</p>'+btn('Zum Buchladen','ch2Shop','primary')+btn('Weiter','close'))}
function ch2Shelf(){if(state.flags.chapter2==='plaque'){state.flags.chapter2='document';grantItem('Versiegelte Nachlassakte');remember('Die Nachlassakte','Der alte Schlüssel öffnete ein zweites Fach. Darin liegt eine Akte, die auf einen gemeinsamen Besitz der Familien Volkov und Blackwood hindeutet.');save()}ch2Document()}
function ch2Document(){if(state.flags.chapter2!=='document')return;if(!investigationGate(2))return;const w=state.flags.confidant;socialModal('Die versiegelte Akte','<p>Ein alter Vertrag verbindet Volkov und Blackwood mit dem Buchladen. Eine Unterschrift wurde unkenntlich gemacht. Wem sollst du die Wahrheit anvertrauen?</p>'+(w!=='Selbst'&&w?btn(w+' einweihen','ch2Choice:share'):'')+btn('Die Akte für mich behalten','ch2Choice:private')+btn('Eine Abschrift für das Stadtarchiv vorbereiten','ch2Choice:archive'))}
function ch2Choice(c){if(!investigationDone(2))return;if(state.flags.chapter2!=='document'||!['share','private','archive'].includes(c)||c==='share'&&state.flags.confidant==='Selbst')return;state.flags.chapter2='done';state.flags.chapter2Choice=c;const w=state.flags.confidant;const t=c==='share'?'Du beschließt, '+w+' einzuweihen. Du wirst dennoch deine eigenen Nachforschungen anstellen.':c==='archive'?'Du bereitest eine Abschrift vor. Die Wahrheit soll nicht verloren gehen.':'Du bewahrst die Akte vorerst sicher zuhause auf. Niemand soll dir die Entscheidung abnehmen.';if(c==='share'&&state.relationships[w])state.relationships[w].trust=clamp(state.relationships[w].trust+5);remember('Schatten der Vergangenheit – Kapitel 2',t);save();socialModal('Die Schatten werden länger','<p>'+esc(t)+'</p><p class="hint">Kapitel 2 abgeschlossen. Deine Entscheidung ist gespeichert.</p>'+btn('Weiterleben in Ravenwood','finish','primary'))}
function socialDispatch(a,b,c){const id=Number(b), find=()=>state.social.appointments.find(x=>x.id===id&&x.status==='planned');switch(a){
 case 'dateInvite':dateInvite(b);break;
 case 'dateResponse':if(Object.hasOwn(DATE_DATA,b)&&state.relationships[b].contact&&['later','declined'].includes(c)){state.social.invites[b]=c;hearts().lastInvite[b]=state.day;save();modal.close();render('phone')}break;
 case 'datePlan':datePlan(b,planned(b)?.id??null);break;
 case 'dateSet':dateSet(b,Number(c));break;
 case 'dateDetail':dateDetail(id);break;
 case 'dateTravel':{const x=find();if(x){modal.close();travel(DATE_DATA[x.who].loc)}break;}
 case 'dateWait':{const x=find();if(x&&state.location===DATE_DATA[x.who].loc&&nowGame()<=x.at){advance(x.at-nowGame());save();dateAttend(id)}break;}
 case 'dateAttend':dateAttend(id);break;
 case 'dateReply':dateReply(id,Number(c));break;
 case 'dateCancel':{const x=find();if(x&&confirm('Dieses Treffen absagen?')){x.status='cancelled';remember('Treffen abgesagt','Ich habe das Treffen mit '+x.who+' abgesagt.');save();modal.close();render('phone')}break;}
 case 'ch2Start':chapter2Start();break;
 case 'ch2Lake':modal.close();travel('lake');break;
 case 'ch2Shop':modal.close();travel('shop');break;
 case 'ch2Document':ch2Document();break;
 case 'ch2Choice':ch2Choice(b);break;
 default:return false;
 }return true}
