/* Compact navigation. UI selections are session-only; old saves remain unchanged. */
const sections={phone:'messages',profile:'character',journal:'story',settings:'update'};
let journalOffset=0,memoryOffset=0,memoryWho=null,contactOffset=0;
const SECTION_LABELS={
 phone:[['messages','Chats'],['dates','Treffen'],['calendar','Kalender'],['contacts','Kontakt']],
 profile:[['character','Charakter'],['relations','Beziehungen'],['things','Besitz']],
 journal:[['story','Geschichte'],['diary','Tagebuch'],['memories','Erinnerungen']],
 settings:[['update','Update'],['game','Spielzeit'],['saves','Spielstände']]
};
function messageUnread(){return state?MESSAGES.filter(m=>state.relationships[m.who]?.contact&&state.phone.messages[m.id]&&!state.phone.messages[m.id].read).length:0}
function phoneBadgeTotal(){return messageUnread()+socialUnread()+livingUnread()}
function sectionCount(group,id){return group==='phone'?({messages:messageUnread(),dates:socialUnread(),contacts:livingUnread()})[id]:0}
function sectionTabs(group){
 return '<div class="section-tabs" aria-label="Bereiche">'+SECTION_LABELS[group].map(([id,label])=>'<button class="'+(sections[group]===id?'active':'secondary')+'" aria-pressed="'+(sections[group]===id)+'" data-act="section:'+group+':'+id+'">'+label+(sectionCount(group,id)?'<b class="section-count">'+sectionCount(group,id)+'</b>':'')+'</button>').join('')+'</div>'
}
function sectionHead(group,title,body){return '<div class="section-page stack"><div class="section-title row between"><h2>'+title+'</h2></div>'+sectionTabs(group)+'<div class="section-content stack">'+body+'</div></div>'}
function compactPhoneContent(){
 let body='';
 if(sections.phone==='messages'){
  const known=Object.keys(PEOPLE).filter(w=>state.relationships[w].contact);
  body='<div class="row between"><h3>Nachrichten</h3><span class="badge">'+(messageUnread()?messageUnread()+' ungelesen':'Alles gelesen')+'</span></div>';
  body+=known.length?known.map(w=>{
   const ms=MESSAGES.filter(m=>m.who===w&&state.phone.messages[m.id]),unread=ms.filter(m=>!state.phone.messages[m.id].read),last=unread.at(-1)||ms.at(-1),rec=last&&state.phone.messages[last.id];
   return '<button class="contact-card secondary" data-act="thread:'+w+'"><div class="contact-avatar portrait-'+w+'">'+PEOPLE[w].initial+'</div><div class="grow contact-copy"><strong>'+PEOPLE[w].full+'</strong><small>'+esc(last?(rec.reply===null?last.text:last.options[rec.reply][1]):'Noch keine Nachrichten')+'</small></div>'+(unread.length?'<span class="unread-dot">'+unread.length+'</span>':'<span class="muted">›</span>')+'</button>'
  }).join(''):'<div class="panel"><p class="note">Noch keine Kontakte. Tausche bei einer Begegnung freiwillig Telefonnummern aus.</p></div>';
 }else if(sections.phone==='calendar')body=lwCalendar();else if(sections.phone==='dates')body=eventCard()+weddingCard()+socialPhone()+hcPhoneCard();
 else{
  const list=state.living.inbox.filter(m=>state.relationships[m.who]?.contact).slice().reverse().sort((a,b)=>Number(a.read)-Number(b.read));
  const size=5;contactOffset=Math.max(0,Math.min(contactOffset,Math.floor(Math.max(0,list.length-1)/size)*size));
  body='<div class="panel stack social-panel"><div class="row between"><h3>Spontane Kontakte</h3><span class="badge">'+livingUnread()+' neu</span></div>'+
  (list.length?list.slice(contactOffset,contactOffset+size).map(m=>'<div class="row between entry"><div class="grow"><strong>'+esc(m.who)+' · '+(m.kind==='call'?'Anruf':'Nachricht')+(m.read?'':' <span class="badge">Neu</span>')+'</strong><small>'+esc(appointmentTime(m))+(m.reply==='missed'?' · Verpasst':m.reply?' · Beantwortet':'')+'</small></div>'+btn(m.kind==='call'&&!m.reply?'Abheben ›':'Ansehen ›','livingMessage:'+m.id)+'</div>').join('')+pager('contacts',contactOffset,size,list.length):'<p class="note">Noch keine spontanen Nachrichten oder Anrufe.</p>')+'</div>'
 }
 return sectionHead('phone','Dein Handy',body)
}
function pager(key,offset,size,total){
 if(total<=size)return '';
 return '<div class="row between pager">'+btn('‹ Zurück','sectionPage:'+key+':'+Math.max(0,offset-size),'secondary',offset===0)+'<small>'+ (offset+1)+'–'+Math.min(total,offset+size)+' / '+total+'</small>'+btn('Weiter ›','sectionPage:'+key+':'+(offset+size),'secondary',offset+size>=total)+'</div>'
}
function compactProfile(){
 const pr=state.profile;let body='';
 if(sections.profile==='character'){
 body='<div class="panel stack"><div class="row"><div class="avatar"><canvas id="profileAvatar" width="160" height="160"></canvas></div><div class="grow"><h3>'+esc(pr.name)+' · '+adultAge()+' Jahre</h3><small>'+esc(pr.hair)+' · '+esc(pr.traits.join(' · ')||'Keine Eigenschaften')+'</small></div></div><details><summary>'+esc(pr.past)+'</summary><p class="note">'+esc(pastDescription(pr.past))+'</p></details>'+btn('Frisur & Aussehen','socTravel:salon')+'</div><div class="panel stack"><h3>Fähigkeiten</h3><div class="skill-grid">'+Object.entries(state.skills).map(([k,v])=>'<div class="skill-cell"><small>'+esc(k)+'</small><strong>'+v+' EP</strong></div>').join('')+'</div></div>'+lifeCard();
 }else if(sections.profile==='relations'){
 body=familyCard(true)+weddingCard()+lifeCard()+'<div class="panel stack"><h3>Bewohner</h3>'+Object.entries(state.relationships).map(([n,r])=>'<details class="relation-details"><summary><span class="row"><span class="contact-avatar portrait-'+n+'"></span><span class="grow"><strong>'+esc(PEOPLE[n].full)+'</strong><small>'+esc(relationshipStage(n)+(r.met?' · '+adultAge(n)+' J.':''))+'</small></span></span></summary><p class="note">Zuneigung '+r.affection+' · Vertrauen '+r.trust+' · Respekt '+r.respect+esc(relationshipText(r)+bondLabel(r))+'</p>'+(r.met?'<p class="note">'+esc(r.talk.days.length+' Gesprächstage · '+r.talk.dateDays.length+' gemeinsamen Treffentagen'+(hearts().secrets[n]?' · Persönliches anvertraut':''))+'</p>':'')+(r.bond==='together'?'<p class="note">'+esc(partnerDays(n)+' Tage zusammen · Distanz '+(LOVERS.includes(n)?hcDistance(n):0)+' %'+(household().cohabitant===n?' · Gemeinsamer Haushalt':'')+(shadows().saidLove[n]?' · Liebesgeständnis':'')+(shadows().future[n]?' · Zukunft besprochen':''))+'</p>'+btn('Beziehung verwalten','bondEnd:'+n,'ghost'):'')+'</details>').join('')+'</div>'
 }else body=homeProfile()+'<div class="panel stack"><h3>Inventar · '+state.inventory.length+'</h3>'+(state.inventory.length?state.inventory.map(x=>'<div class="entry">'+esc(x)+(x==='Versiegelter Brief'?btn('Lesen','letter','ghost'):'')+'</div>').join(''):'<p class="note">Noch keine Fundstücke.</p>')+'</div>';
 return sectionHead('profile','Dein Profil',body)
}
function compactJournal(){
 let body='';
 if(sections.journal==='story')body=chapterCard()+chapter2Card()+chapter3Card()+investigationCards()+socStoryCards();
 else if(sections.journal==='diary'){
 const size=6,list=state.journal;journalOffset=Math.max(0,Math.min(journalOffset,Math.floor(Math.max(0,list.length-1)/size)*size));
 body=btn('＋ Eigener Eintrag','write','primary')+(list.length?list.slice(journalOffset,journalOffset+size).map(j=>'<details class="panel journal-item"><summary><span><small>'+esc(dateInfo(j.day).day)+' · '+clock(j.minutes)+'</small><strong>'+esc(j.title)+'</strong></span></summary><p>'+esc(j.body)+'</p></details>').join('')+pager('diary',journalOffset,size,list.length):'<div class="panel note">Noch keine Einträge.</div>');
 }else{
 const known=Object.keys(PEOPLE).filter(w=>state.relationships[w].met);
 if(!known.length)body='<div class="panel note">Gemeinsame Erinnerungen entstehen bei Begegnungen.</div>';
 else{
 if(!known.includes(memoryWho)){memoryWho=known[0];memoryOffset=0}
 const w=memoryWho,r=state.relationships[w],ms=state.living.memories.filter(m=>m.who===w),legacy=state.journal.filter(j=>(j.title===DATE_DATA[w].title||j.title==='Erste Begegnung mit '+w||j.title==='Nummern getauscht mit '+w)&&!ms.some(m=>m.title===j.title&&m.at===j.day*1440+j.minutes));
 const list=ms.concat(legacy.map(j=>({at:j.day*1440+j.minutes,title:j.title,body:j.body}))).sort((a,b)=>b.at-a.at),size=5;
 memoryOffset=Math.max(0,Math.min(memoryOffset,Math.floor(Math.max(0,list.length-1)/size)*size));
 body='<div class="memory-people">'+known.map(n=>btn(n,'memoryWho:'+n,n===w?'active':'secondary')).join('')+'</div><div class="panel stack"><div class="row"><div class="contact-avatar portrait-'+w+'"></div><div class="grow"><h3>'+esc(PEOPLE[w].full)+'</h3><small>'+esc((r.dates||0)+' Treffen'+bondLabel(r))+'</small></div></div>'+(list.length?list.slice(memoryOffset,memoryOffset+size).map(m=>'<details class="journal-item"><summary><span><small>'+esc(appointmentTime(m))+'</small><strong>'+esc(m.title)+'</strong></span></summary><p>'+esc(m.body)+'</p></details>').join('')+pager('memories',memoryOffset,size,list.length):'<p class="note">Noch keine gemeinsamen Erinnerungen.</p>')+'</div>'
 }
 }
 if(sections.journal==='memories')body=btn('Erinnerungsalbum','lwAlbum:all','primary')+body;if(sections.journal==='memories'&&wedding().album.length)body=btn('Hochzeitsalbum','weddingAlbum','primary')+body;return sectionHead('journal','Mein Journal',body)
}
function compactSettings(){
 let body='';
 if(sections.settings==='update')body='<div class="panel stack"><div class="row between"><h3>App-Update</h3><span class="badge">v'+APP_VERSION+'</span></div><div id="updateControls">'+updateButtons()+'</div><details><summary>Über diese Version</summary><p class="note">A Living World · Accessoires, Kalender, lebendige Bewohner und Erinnerungen.</p></details></div>';
 else if(sections.settings==='game')body='<div class="panel stack"><h3>Spielzeit</h3><div class="field"><label for="speed">Spielminuten pro realer Minute</label><select id="speed">'+[10,20,30].map(v=>'<option value="'+v+'" '+(v===speed?'selected':'')+'>'+v+' · '+({10:'Entspannt',20:'Normal',30:'Schnell'}[v])+'</option>').join('')+'</select></div><p class="note">Die Zeit pausiert in Optionen, Dialogen und bei geschlossener App.</p></div>'+'<div class="panel stack"><h3>Atmosphäre</h3>'+btn(society().ambience?'Wettereffekte ausschalten':'Wettereffekte einschalten','socAmbience')+btn(society().sound?'Musik ausschalten':'Musik einschalten','socSound')+'</div>';
 else body='<div class="panel stack"><h3>'+(lwTest?'Testspielstand (nur diese Sitzung)':'Spielstand '+(slot+1))+'</h3><p class="note">'+(storageOK?'Lokale automatische Speicherung verfügbar.':'Speicherproblem! Bitte Sicherung exportieren.')+'</p>'+(!lwTest?btn('Jetzt speichern','save','primary')+btn('Alle Spielstände exportieren','export')+btn('Sicherung importieren','import'):'<p class="note">Deine normalen Spielstände bleiben unverändert.</p>')+btn('Zurück zum Startmenü','title')+'</div>';
 return sectionHead('settings','Optionen',body)
}
function compactDispatch(a,b,c){
 if(a==='section'&&SECTION_LABELS[b]?.some(([id])=>id===c)){sections[b]=c;render(b);return true}
 if(a==='sectionPage'){
 const value=Math.max(0,Number(c)||0);if(b==='contacts'){contactOffset=value;render('phone')}else if(b==='diary'){journalOffset=value;render('journal')}else if(b==='memories'){memoryOffset=value;render('journal')}return true
 }
 if(a==='memoryWho'&&state.relationships[b]?.met){memoryWho=b;memoryOffset=0;render('journal');return true}
 return false
}
