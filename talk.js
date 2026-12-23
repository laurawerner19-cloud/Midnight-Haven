/* Between the Lines: authored branching conversations and persistent pacing. */
const TALK_LABELS={intro:'Kennenlernen',small:'Smalltalk',interests:'Interessen',town:'Ravenwood',personal:'Persönliches',past:'Deine Vergangenheit',memory:'Gemeinsame Erinnerungen',flirt:'Flirten',story:'Das Erbe'};
const TALK_PAST={
 Neuanfang:'Ich möchte irgendwo neu anfangen.',
 'Gebrochenes Herz':'Ich habe eine schmerzhafte Trennung hinter mir.',
 Familiengeheimnis:'Ich möchte meiner Familiengeschichte auf den Grund gehen.',
 Aussteigerin:'Ich habe meine alte Karriere hinter mir gelassen.',
 'Unbekannte Vergangenheit':'Ich bin noch nicht bereit, über alles zu sprechen.'
};
const TALK_DATA={
 Nicole:{
  small:['„Ich habe heute viel zu viel Kaffee getrunken. Wie läuft dein Tag?“','„Ganz gut, ich mag die Ruhe hier.“','„Dann bist du hier genau richtig. Ich liebe die ersten Stunden im Café.“','„Es ist noch alles etwas viel.“','„Das verstehe ich. Am Anfang hat mich hier auch jeder zweite Name verwirrt.“','„Was hilft dir, wenn alles zu viel wird?“','„Ein Spaziergang oder eine Freundin, die einfach zuhört.“','„Ich gönne mir heute eine Pause.“','„Das ist eine gute Idee. Wir müssen nicht jeden Tag alles schaffen.“'],
  interests:['„Abseits vom Café backe ich gern. Was machst du zum Abschalten?“','„Ich lese gerne.“','„Dann musst du mir irgendwann ein Buch empfehlen. Ich mag Geschichten, in denen man sich verlieren kann.“','„Ich mag Spaziergänge in der Natur.“','„Oh, am See ist es im Herbst wunderschön. Ich zeige dir mal meinen Lieblingsplatz.“','„Was backst du am liebsten?“','„Zimtschnecken! Meine Oma hat mir ihr Rezept beigebracht.“','„Ich würde gern neue Dinge ausprobieren.“','„Dann finden wir bestimmt etwas, das uns beiden Spaß macht.“'],
  town:['„Ravenwood ist klein, aber hinter jeder Straße steckt eine Geschichte.“','„Was gefällt dir hier am besten?“','„Die Leute, die einen kennen, ohne dass man sich verstellen muss.“','„Gibt es auch Dinge, die dich stören?“','„Gerüchte. Manchmal weiß jeder etwas, bevor man selbst davon gehört hat.“','„Wie gehst du damit um?“','„Ich frage lieber direkt nach, statt alles zu glauben.“','„Ich möchte mir mein eigenes Bild machen.“','„Das solltest du. Ich erzähle dir nur, was ich selbst weiß.“'],
  personal:['„Ich tue oft so, als hätte ich alles im Griff. Aber ehrlich gesagt ist das nicht immer so.“','„Bei mir musst du dich nicht verstellen.“','„Danke. Es ist selten, dass jemand einfach zuhört.“','„Möchtest du darüber sprechen?“','„Vielleicht. Ich habe lange versucht, es allen recht zu machen.“','„Was wünschst du dir für dich selbst?“','„Mehr Mut, auch mal Nein zu sagen.“','„Das kann ich gut verstehen.“','„Dann müssen wir uns beide öfter daran erinnern.“'],
  past:['„Was hat dich eigentlich hierhergeführt? Nur wenn du erzählen möchtest.“','@past','„Danke, dass du mir das erzählst. Du musst hier niemandem etwas beweisen.“','„Darüber möchte ich noch nicht sprechen.“','„Natürlich. Das hat Zeit.“','„Was hat dich nach Ravenwood geführt?“','„Meine Familie. Irgendwann habe ich gemerkt, dass ich hier wirklich bleiben möchte.“','„Ich möchte einfach nach vorne schauen.“','„Dann machen wir das Schritt für Schritt.“'],
  memory:['„Es ist schön, dass wir uns wiedersehen.“','@memory','„Ich erinnere mich. Solche Gespräche bedeuten mir viel.“','„Was gibt es Neues bei dir?“','„Heute habe ich einen neuen Kuchen ausprobiert.“','„Wir sollten uns öfter Zeit nehmen.“','„Sehr gerne, das würde mich freuen.“','„Ich genieße einfach den Moment.“','„Ich auch.“']
 },
 Mikhail:{
  small:['„Du bist wieder unterwegs. Gefällt dir Ravenwood inzwischen?“','„Ich genieße die ruhigen Momente.“','„Ruhe ist hier wertvoller, als man denken würde.“','„Ich bin noch dabei, mich einzuleben.“','„Nimm dir die Zeit, die du brauchst.“','„Wo findest du selbst Ruhe?“','„Am See. Dort stellt niemand Fragen.“','„Ich mag es, selbst zu entscheiden.“','„Das solltest du niemals aufgeben.“'],
  interests:['„Ich habe dich mit einem Buch gesehen. Was liest du gewöhnlich?“','„Geschichten mit Geheimnissen.“','„Dann weißt du, dass die Wahrheit selten auf der ersten Seite steht.“','„Ich lese, um abzuschalten.“','„Eine Gewohnheit, die ich nachvollziehen kann.“','„Und was interessiert dich?“','„Geschichte. Alte Architektur. Dinge, die länger bestehen als Menschen.“','„Vielleicht zeigt man mir irgendwann mehr davon.“','„Vielleicht. Wenn es sich ergibt.“'],
  town:['„Ravenwood hat sich verändert. Nicht jeder ist darüber glücklich.“','„Was hat sich verändert?“','„Früher kannten sich die Familien besser. Heute ist Vertrauen selten.“','„Wieso sollte mich das betreffen?“','„Weil dir ein Stück dieser Stadt gehört. Dein Buchladen.“','„Wer kann mir davon erzählen?“','„Nicht jeder, der viel redet, weiß auch viel. Beobachte selbst.“','„Ich werde meine eigenen Schlüsse ziehen.“','„Gut. Das ist klüger.“'],
  personal:['„Du stellst Fragen, ohne gleich eine Antwort zu erwarten. Das ist ungewöhnlich.“','„Du musst mir nichts erzählen, was du nicht möchtest.“','„Die meisten Menschen erwarten Erklärungen. Dass du es nicht tust, merke ich.“','„Ich möchte wissen, wer du wirklich bist.“','„Das ist keine einfache Frage. Ich bin nicht nur der Name, den ich trage.“','„Was bedeutet Freiheit für dich?“','„Selbst bestimmen zu können, wem man vertraut.“','„Ich will dich nicht drängen.“','„Das schätze ich.“'],
  past:['„Was hat dich wirklich nach Ravenwood geführt?“','@past','„Ich verstehe. Manchmal muss man alles hinter sich lassen, um wieder bei sich anzukommen.“','„Meine Vergangenheit geht dich noch nichts an.“','„Fair genug. Du bist mir keine Erklärung schuldig.“','„Sprichst du aus Erfahrung?“','„Das tue ich. Aber das ist eine Geschichte für einen anderen Tag.“','„Ich möchte meine eigenen Entscheidungen treffen.“','„Dann lass sie dir von niemandem abnehmen.“'],
  flirt:['„Ich habe mich dabei ertappt, nach dir Ausschau zu halten.“','„Vielleicht ging es mir genauso.“','Er hält deinen Blick. „Dann ist das wohl kein Zufall mehr.“','„Ich mag deine Gesellschaft, aber ich möchte nichts überstürzen.“','„Dann lassen wir es langsam angehen.“','„Ich würde dich gerne besser kennenlernen.“','„Das möchte ich auch. Ohne Erwartungen.“','„Ich brauche noch Zeit.“','„Die hast du.“'],
  memory:['„Ich habe über unser letztes Gespräch nachgedacht.“','@memory','„Ich erinnere mich genau daran.“','„Woran hast du gedacht?“','„Dass du dir deine Meinung nicht von anderen vorgeben lässt.“','„Was hat das für dich bedeutet?“','„Mehr, als ich in dem Moment gesagt habe.“','„Ich brauche keine großen Worte.“','„Manchmal sind die leisen ohnehin ehrlicher.“']
 },
 Dimitri:{
  small:['„Na, Buchhändlerin. Schon ein Abenteuer erlebt?“','„Nur meinen Alltag.“','„Alltag wird unterschätzt. Die besten Geschichten beginnen damit.“','„Ich bin noch auf der Suche.“','„Dann behalte deine Augen offen. Hier ist immer irgendetwas los.“','„Was war dein Abenteuer heute?“','„Ich wollte Kaffee kaufen und bin mit drei Büchern heimgegangen.“','„Heute genieße ich die Ruhe.“','„Auch eine ziemlich gute Entscheidung.“'],
  interests:['„Ich habe gehört, du verkaufst Bücher. Was interessiert dich denn selbst?“','„Ich mag spannende Geschichten.“','„Perfekt. Ich habe eine Schwäche für schlechte Entscheidungen in guten Krimis.“','„Ich mag eher gemütliche Geschichten.“','„Vielleicht brauche ich davon auch mal eine.“','„Was machst du, wenn du nicht arbeitest?“','„Ich fahre gern raus aus der Stadt. Einfach irgendwohin.“','„Ich probiere gerne neue Sachen aus.“','„Dann wirst du dich hier nicht langweilen.“'],
  town:['„Du willst Ravenwood verstehen? Das ist ambitioniert.“','„Erzähl mir etwas über die Stadt.“','„Es gibt die hübsche Fassade und das, worüber beim Abendessen nicht gesprochen wird.“','„Ich finde sie eigentlich ganz friedlich.“','„An manchen Tagen ist sie das auch.“','„Warum bleibst du dann hier?“','„Weil es Menschen gibt, die mir wichtig sind.“','„Ich möchte nicht jedem Gerücht glauben.“','„Klingt nach einem vernünftigen Plan.“'],
  personal:['„Ich mache viel Quatsch. Manchmal ist das leichter, als ernst zu bleiben.“','„Du darfst bei mir auch ernst sein.“','„Das ist ungewohnt. Aber irgendwie angenehm.“','„Was verbirgt sich hinter deinem Humor?“','„Ein Mensch, der nicht immer weiß, was er sagen soll.“','„Was ist dir wichtig?“','„Loyalität. Und Menschen, die auch bleiben, wenn ich nicht lustig bin.“','„Ich finde Ehrlichkeit wichtiger als perfekte Antworten.“','„Dann hoffe ich, dass du das ernst meinst.“'],
  past:['„Du bist also nicht ohne Grund hierhergezogen, oder?“','@past','„Danke für dein Vertrauen. Ich werde darüber nicht herumreden.“','„Ich behalte meine Gründe vorerst für mich.“','„Abgemacht. Kein Verhör, versprochen.“','„Was hat dich geprägt?“','„Zu viele Dinge für eine kurze Geschichte. Irgendwann erzähle ich dir mehr.“','„Heute möchte ich lieber an etwas Schönes denken.“','„Dann machen wir genau das.“'],
  flirt:['„Ich glaube, ich freue mich langsam ein bisschen zu sehr, dich zu sehen.“','„Das Gefühl kenne ich.“','„Dann bin ich ja nicht der Einzige.“ Sein Grinsen wird weicher.','„Ich mag dich, aber ohne Eile.“','„Habe verstanden. Keine vorschnellen Schlüsse.“','„Ich mag deine ernste Seite genauso.“','„Das höre ich nicht oft. Danke.“','„Wir sollten uns noch besser kennenlernen.“','„Sehr gern.“'],
  memory:['„Erinnerst du dich an unser Gespräch neulich?“','@memory','„Genau. Das ist mir im Kopf geblieben.“','„Du erinnerst dich wirklich daran?“','„Mehr, als du mir vielleicht zutraust.“','„Das freut mich.“','„Mich auch. Ehrlich.“','„Was steht heute bei dir an?“','„Mal sehen. Ich bin für eine gute Überraschung offen.“']
 },
 Alexander:{
  small:['„Schön, dich zu sehen. Wie ist dein Tag bisher?“','„Ich komme langsam an.“','„Das freut mich. Neue Wurzeln brauchen Zeit.“','„Ich könnte eine Pause gebrauchen.“','„Manchmal ist eine Pause das Vernünftigste.“','„Wie läuft es in deinem Café?“','„Gut. Ich mag es, wenn die Leute sich hier zuhause fühlen.“','„Ich wünsche dir einen schönen Tag.“','„Dir auch, wirklich.“'],
  interests:['„Ich fotografiere gern, wenn das Café geschlossen ist. Hast du ein Hobby?“','„Lesen und Geschichten entdecken.“','„Dann haben wir beide etwas für die kleinen Details übrig.“','„Die Natur und lange Spaziergänge.“','„Am See ist das Licht morgens wunderschön. Dort mache ich oft Fotos.“','„Was fotografierst du am liebsten?“','„Menschen, wenn sie ganz sie selbst sind. Und leere Straßen im Morgenlicht.“','„Ich entdecke meine Interessen noch.“','„Das klingt nach einer guten Gelegenheit, Neues auszuprobieren.“'],
  town:['„Ich habe mein Café eröffnet, weil ich diesen Ort mag. Was denkst du über Ravenwood?“','„Die Stadt hat etwas Besonderes.“','„Das finde ich auch. Gerade die kleinen Dinge machen sie aus.“','„Manches hier wirkt geheimnisvoll.“','„Ja. Aber es gibt auch eine Menge ganz gewöhnlicher netter Menschen.“','„Gibt es einen Ort, den ich sehen sollte?“','„Den See, früh am Morgen. Oder die Hintergassen mit den alten Häusern.“','„Ich lasse mich überraschen.“','„Dann wirst du sicher einiges entdecken.“'],
  personal:['„Ich mache oft Kaffee für Menschen, die dringend eine Pause brauchen. Dabei vergesse ich meine eigene.“','„Dann solltest du dir auch eine gönnen.“','„Du hast recht. Manchmal muss mich jemand daran erinnern.“','„Was würdest du tun, wenn du mehr Zeit hättest?“','„Reisen. Fotografieren. Vielleicht einfach einen Nachmittag ohne Plan.“','„Was wünschst du dir für die Zukunft?“','„Ein Leben, in dem sich Arbeit und die Menschen, die mir wichtig sind, nicht ausschließen.“','„Das klingt nach einem schönen Ziel.“','„Ich hoffe, dass ich es irgendwann erreiche.“'],
  past:['„Wenn du erzählen magst: Wie bist du eigentlich hierhergekommen?“','@past','„Danke, dass du so ehrlich bist. Ich hoffe, du findest hier deinen eigenen Platz.“','„Das ist noch ein bisschen privat.“','„Natürlich. Ich wollte nicht neugierig sein.“','„Warum hast du dich für das Café entschieden?“','„Ich wollte etwas schaffen, das sich nach Zuhause anfühlt.“','„Ich freue mich auf einen Neuanfang.“','„Das wünsche ich dir von Herzen.“'],
  flirt:['„Ich merke, dass ich unsere Gespräche inzwischen besonders mag.“','„Mir geht es auch so.“','Er lächelt. „Das macht mich gerade ziemlich glücklich.“','„Ich mag die Zeit mit dir, aber langsam.“','„Selbstverständlich. Wir haben keine Eile.“','„Vielleicht lernen wir uns noch besser kennen.“','„Das würde mich freuen.“','„Ich brauche noch ein bisschen Zeit für mich.“','„Die sollst du haben.“'],
  memory:['„Ich musste neulich an unser Gespräch denken.“','@memory','„Ja, das weiß ich noch. Es ist schön, dass wir darüber gesprochen haben.“','„Was hast du heute vor?“','„Ich mache später vielleicht ein paar Fotos am See.“','„Ich mag diese kleinen gemeinsamen Momente.“','„Ich auch. Manchmal sind sie wichtiger als die großen.“','„Heute will ich einfach den Tag genießen.“','„Das klingt gut.“']
 }
};
const TALK_INTRO={
 Nicole:['„Ich bin Nicole. Ich wohne schon eine Weile hier. Wie gefällt es dir bisher?“','„Schön, dich kennenzulernen!“','„Mich freut es auch! Neue Gesichter sieht man hier selten.“','„Ich muss mich erst einmal einleben.“','„Natürlich, du musst heute gar nichts. Lass dir Zeit.“','„Was machst du hier in der Stadt?“','„Ich bin oft im Café oder auf dem Markt. Vielleicht begegnen wir uns wieder.“','„Wir sehen uns bestimmt noch einmal.“','„Sehr gern. Bis bald!“'],
 Mikhail:['„Also bist du die neue Besitzerin des Buchladens. Mikhail Volkov.“','„Freut mich. Woher kennst du den Laden?“','„Ich kannte die Vorbesitzerin. Ich hatte noch etwas für sie aufzubewahren.“','„Hast du mich erwartet?“','„Ich wusste, dass jemand kommen würde. Mehr nicht.“','„Was wolltest du mir geben?“','Er reicht dir einen versiegelten Brief. „Er gehört dir. Lies ihn, wenn du allein bist.“','„Ich möchte mir erst einmal alles ansehen.“','„Verstehe. Nimm den Brief mit. Er stammt aus dem Nachlass.“'],
 Dimitri:['„Du bist also die neue Buchhändlerin. Ich bin Dimitri Sokolov.“','„Schön, dich kennenzulernen.“','„Ganz meinerseits. Mikhail hat deinen Laden bereits erwähnt.“','„Woher weißt du, wer ich bin?“','„Kleine Stadt. Es spricht sich schnell herum, wenn jemand Neues ankommt.“','„Was machst du hier in Ravenwood?“','„Dies und das. Ich kenne die Stadt seit vielen Jahren.“','„Ich muss erst einmal weitersehen.“','„Abgemacht. Man sieht sich, Buchhändlerin.“'],
 Alexander:['„Willkommen! Ich bin Alexander, mir gehört das Café am Brunnen.“','„Freut mich, ich habe den Buchladen übernommen.“','„Dann sind wir jetzt Nachbarn. Schön, dass der Laden wieder öffnet.“','„Ich sehe mich erst einmal um.“','„Natürlich. Es gibt einiges zu entdecken.“','„Seit wann hast du dein Café?“','„Schon eine ganze Weile. Es ist mein kleiner Lebensmittelpunkt.“','„Wir sehen uns bestimmt noch öfter.“','„Das würde mich freuen.“']
};
function emptyTalk(){return {days:[],topics:{},lastRewardDay:-1,lastDateDay:-1,dateDays:[],kissDay:null,lastTone:null}}
function restoreTalk(d,old){
 for(const w of Object.keys(PEOPLE)){
  const r=d.relationships[w],src=old.relationships?.[w]?.talk,t=emptyTalk();
  const validDay=n=>Number.isSafeInteger(n)&&n>=0&&n<=d.day;
  if(src&&typeof src==='object'){
   t.days=Array.isArray(src.days)?[...new Set(src.days.filter(validDay))].sort((a,b)=>a-b).slice(-180):[];
   t.dateDays=Array.isArray(src.dateDays)?[...new Set(src.dateDays.filter(validDay))].sort((a,b)=>a-b).slice(-180):[];
   for(const k of Object.keys(TALK_LABELS)){const v=src.topics?.[k];if(v&&typeof v==='object'&&validDay(v.day)&&['warm','curious','reserved'].includes(v.tone))t.topics[k]={day:v.day,tone:v.tone,disclosed:!!v.disclosed,choice:v.choice===1?1:0}}
   t.lastRewardDay=validDay(src.lastRewardDay)?src.lastRewardDay:-1;t.lastDateDay=validDay(src.lastDateDay)?src.lastDateDay:-1;t.kissDay=validDay(src.kissDay)?src.kissDay:null;
   t.lastTone=['warm','curious','reserved'].includes(src.lastTone)?src.lastTone:null;
  }else if(r.met){
   const md=Math.floor((r.metAt??nowGame(d))/1440);t.days=[Math.min(d.day,md)];t.topics.intro={day:t.days[0],tone:'curious',disclosed:false};
   // Existing dates and commitments survive; recover their actual calendar days where possible.
   t.dateDays=[...new Set(d.social.appointments.filter(a=>a.who===w&&a.status==='done').map(a=>Math.floor(a.at/1440)).filter(validDay))];
   t.lastDateDay=t.dateDays.length?Math.max(...t.dateDays):-1;
   if(r.kissed)t.kissDay=t.dateDays.at(-1)??Math.min(d.day,md);
  }
  r.talk=t;
 }return d;
}
function talkAge(r){return r.met&&r.metAt!==null?state.day-Math.floor(r.metAt/1440):0}
function meaningfulTopics(r){return ['intro','interests','town','personal','past','flirt'].filter(k=>r.talk.topics[k]).length}
function contactReady(w){const r=state.relationships[w];return r.contact||r.met&&r.talk.days.length>=(w==='Mikhail'?3:2)&&talkAge(r)>=(w==='Mikhail'?2:1)&&meaningfulTopics(r)>=2}
function meetingReady(w){const r=state.relationships[w];return r.contact&&(r.dates>0||r.bond==='together'||r.talk.days.length>=(w==='Mikhail'?3:2)&&talkAge(r)>=2&&nowGame()-r.contactAt>=1440&&meaningfulTopics(r)>=2)}
function flirtReady(w){const r=state.relationships[w];return w!=='Nicole'&&(r.bond==='together'||r.kissed||r.path==='romantic'&&r.dates>=2||r.talk.days.length>=(w==='Mikhail'?4:3)&&talkAge(r)>=(w==='Mikhail'?4:2)&&meaningfulTopics(r)>=3&&r.trust>=6)}
function relationshipStage(w){const r=state.relationships[w];if(!r.met)return 'Fremd';if(r.bond==='together')return weddingStage(w)||'Partnerschaft';if(r.kissed&&r.path==='romantic')return 'Romantische Annäherung';if(r.path==='romantic')return 'Romantisches Interesse';if(r.path==='friend'||r.talk.days.length>=4&&r.trust>=12)return 'Freundschaft';if(r.talk.days.length>=3&&meaningfulTopics(r)>=3)return 'Vertraute Bekanntschaft';return 'Bekanntschaft'}
let activeTalk=null;
function talkTopics(w){
 const r=state.relationships[w];if(!r.met)return ['intro'];
 const t=r.talk,topics=[];if(t.topics.small?.day!==state.day)topics.push('small');for(const k of ['interests','town'])if(!t.topics[k])topics.push(k);
 if(t.days.length>=2&&talkAge(r)>=1&&r.trust>=3){for(const k of ['personal','past'])if(!t.topics[k]||k==='past'&&!t.topics[k].disclosed&&t.topics[k].day<state.day)topics.push(k)}
 if(t.topics.memory?.day!==state.day&&Object.keys(t.topics).some(k=>['interests','personal','past','town'].includes(k)))topics.push('memory');
 if(flirtReady(w)&&(!t.topics.flirt||t.topics.flirt.day<state.day))topics.push('flirt');
 if(w==='Mikhail'&&state.flags.key||['Mikhail','Dimitri'].includes(w)&&state.flags.shelfFound)topics.push('story');return topics;
}
function talkHeader(w,subtitle){return '<div class="row between encounter-top"><div class="eyebrow">'+esc(subtitle)+' · '+clock()+'</div>'+btn('×','talkLeave','ghost')+'</div><div class="encounter-head"><button class="portrait-preview" data-act="talkPortrait:'+w+'" aria-label="Porträt vergrößern"><div class="portrait-art portrait-'+w+'"></div></button><div class="encounter-identity"><h2>'+PEOPLE[w].full+'</h2><p class="note">'+relationshipStage(w)+'</p></div></div>'}
function talkMenu(w){if(!state.relationships[w]||npcLocation(w)!==state.location)return toast(w+' ist gerade nicht hier.');activeTalk=null;const r=state.relationships[w];if(!r.met)return talkStart(w,'intro');let keys=talkTopics(w);
 showModal('<div class="encounter-dialog talk-dialog">'+talkHeader(w,'Begegnung')+'<p class="encounter-quote">'+esc(contextGreeting(w))+'</p><div class="talk-topics">'+keys.map(k=>btn(TALK_LABELS[k],'talkStart:'+w+':'+k)).join('')+(r.contact?btn('Treffen vorschlagen','datePlan:'+w):contactReady(w)?btn('Nach der Nummer fragen','numberRequest:'+w):'')+giftButtons(w)+'</div>'+(!keys.length?'<p class="note">Für heute habt ihr euch schon unterhalten. Neue Themen ergeben sich mit der Zeit.</p>':'')+rivalryTalk(w)+jealousyButton(w)+(secretReady(w)?btn('Ein persönliches Gespräch','secretStart:'+w):'')+jointButtons(w)+socTalkButtons(w)+hcPartnerButtons(w)+lwTalkButtons(w)+b18ArcButton(w)+extraJointMenu(w)+shadowTalkButtons(w)+(shadows().chapter.step==='choice'&&['Mikhail','Dimitri'].includes(w)&&!shadows().chapter.clue?btn('Über den Vertrag sprechen','ch3Consult:'+w.toLowerCase()):'')+btn('Verabschieden','talkLeave','ghost')+'</div>');
}
function memoryLine(w){const t=state.relationships[w].talk.topics;if(t.past?.disclosed)return '„Weißt du noch, als ich dir erzählt habe, warum ich hier bin?“';if(t.personal)return '„Ich erinnere mich an unser persönliches Gespräch.“';if(t.interests)return '„Wir haben uns über unsere Interessen unterhalten.“';return '„Wir haben über Ravenwood gesprochen.“'}
function storyTalk(w){return ['„Du möchtest über den Nachlass sprechen?“','„Was weißt du über das Foto?“',state.flags.shelfFound?'„Die Namen Volkov und Blackwood verbindet mehr als eine alte Bekanntschaft.“':'„Das alte Regal im Buchladen ist ein guter Anfang.“','„Ich suche selbst weiter.“','„Das ist deine Entscheidung. Achte auf die Hinweise.“','„Wo soll ich als Nächstes suchen?“',state.flags.chapter2==='lead'?'„Am See findest du die Gedenktafel.“':state.flags.shelfFound?'„Das Journal enthält die Hinweise, die du bereits gesammelt hast.“':'„Lies zuerst den Brief und sieh dir das Regal an.“','„Ich möchte vorsichtig sein.“','„Das ist klug.“']}
const SMALL_ALTERNATE={
 Nicole:['„Ich habe gerade einen richtig schönen Moment am See gehabt. Und du?“','„Ich genieße den Tag.“','„Das freut mich. Manchmal braucht es gar nicht mehr.“','„Heute bin ich etwas müde.“','„Dann sei lieb zu dir selbst.“','„Was hat dir heute gefallen?“','„Die Farben am Ufer. Ich könnte ewig dort sitzen.“','„Wir sehen uns später.“','„Sehr gerne.“'],
 Mikhail:['„Ein langer Tag. Und deiner?“','„Ziemlich beschäftigt.“','„Du solltest dir deine Ruhe nicht nehmen lassen.“','„Eigentlich ganz ruhig.“','„Dann hoffe ich, dass es so bleibt.“','„Hast du heute eine Pause gemacht?“','„Noch nicht. Aber ich denke darüber nach.“','„Ich gehe gleich weiter.“','„Pass auf dich auf.“'],
 Dimitri:['„Ich habe heute tatsächlich den richtigen Weg genommen. Ein seltener Erfolg.“','„Ich bin beeindruckt.“','„Ich auch! Wir sollten das feiern.“','„Was war denn los?“','„Eine ziemlich verwirrende Baustelle. Nichts Dramatisches.“','„Was machst du später?“','„Vermutlich Kaffee trinken. Oder mal lesen.“','„Ich bin heute nur kurz unterwegs.“','„Dann einen schönen Tag.“'],
 Alexander:['„Heute hat jemand das erste Mal einen meiner Kuchen probiert und gleich zwei Stück bestellt.“','„Das ist doch ein Kompliment.“','„Ich freue mich wirklich darüber.“','„Du scheinst einen guten Tag zu haben.“','„Ja. Es sind diese kleinen Dinge.“','„Was steht heute noch an?“','„Nach der Arbeit würde ich gern an den See.“','„Ich wünsche dir einen ruhigen Abend.“','„Danke, dir auch.“']
};
function talkStart(w,k){if(!state.relationships[w]||npcLocation(w)!==state.location||!talkTopics(w).includes(k))return;const data=(k==='intro'?TALK_INTRO[w]:k==='story'?storyTalk(w):k==='small'&&state.day%2===1?SMALL_ALTERNATE[w]:TALK_DATA[w][k]);if(!data)return;
 const sceneData=k==='small'?contextualSmalltalk(w,data):data.slice();activeTalk={who:w,key:k,data:sceneData,round:0,first:null,second:null,quote:sceneData[0],lastAnswer:'',lastReply:'',view:'dialogue'};
 if(data[1]==='@past')activeTalk.data[1]='„'+(TALK_PAST[state.profile.past]||TALK_PAST.Neuanfang)+'“';
 if(data[1]==='@memory'){activeTalk.data[1]=memoryLine(w);const entries=Object.entries(state.relationships[w].talk.topics).filter(([k,v])=>['past','personal','interests','town'].includes(k)&&!(k==='past'&&!v.disclosed)).sort((a,b)=>b[1].day-a[1].day);const last=entries[0];if(last){const [topic,v]=last;if(topic==='past'){activeTalk.data[0]='„Ich habe noch an das gedacht, was du mir über deinen Neuanfang erzählt hast.“';activeTalk.data[2]='„Danke, dass du mir das anvertraut hast. Ich werde es nicht vergessen.“'}else if(topic==='interests'){activeTalk.data[0]='„Du hast mir neulich von deinen Interessen erzählt.“';activeTalk.data[2]='„Ich weiß noch, dass du gesagt hast: '+TALK_DATA[w].interests[v.choice===1?3:1].replace(/[„“]/g,'')+'“'}else if(topic==='personal'){activeTalk.data[0]='„Unser persönliches Gespräch ist mir im Kopf geblieben.“';activeTalk.data[2]='„Danke, dass du dir damals Zeit genommen hast.“'}else{activeTalk.data[0]='„Wir haben neulich über Ravenwood gesprochen. Was denkst du jetzt über die Stadt?“'}}}
 if(k==='personal'&&w==='Mikhail'&&state.profile.traits.includes('Willensstark'))activeTalk.data[1]='„Du entscheidest selbst, wem du vertraust. Genau wie ich.“';
 if(k==='personal'&&w==='Nicole'&&state.profile.traits.includes('Empathisch'))activeTalk.data[1]='„Du musst nicht stark sein, wenn dir danach ist, zuzuhören helfe ich dir gerne.“';
 if(k==='small'&&w==='Dimitri'&&state.profile.traits.includes('Schlagfertig')&&sceneData[0].includes('richtigen Weg'))activeTalk.data[1]='„Ein Wunder! Ich bin beeindruckt.“';
 talkRender();
}
function talkFollow(a){
 const d=a.data;if(a.first===0||a.key==='intro')return [[d[5],d[6]],[d[7],d[8]]];
 // The more guarded or curious opening gets a different follow-up.
 const alternate={
 Nicole:['„Lass uns über etwas Schönes sprechen.“','„Sehr gern. Wir haben noch so viele Gelegenheiten, uns besser kennenzulernen.“'],
 Mikhail:['„Wir müssen nicht alles heute besprechen.“','„Nein. Manche Dinge brauchen ihre eigene Zeit.“'],
 Dimitri:['„Lass uns das Thema wechseln.“','„Gern. Ich bin nicht hier, um dich auszufragen.“'],
 Alexander:['„Wir können ein anderes Mal darüber reden.“','„Natürlich. Ich möchte, dass du dich wohlfühlst.“']
 };return [[d[7],d[8]],alternate[a.who]];
}
function talkRender(){const a=activeTalk;if(!a)return;const d=a.data,w=a.who;let options=[];
 if(a.round===0)options=[[d[1],0],[d[3],1]];
 if(a.round===1)options=talkFollow(a).map((o,i)=>[o[0],i]);
 if(a.round===2)options=[[w==='Nicole'?'„Danke, das war schön.“':'„Danke für das Gespräch.“',0],['„Wir sprechen ein anderes Mal weiter.“',1]];
 showModal('<div class="encounter-dialog talk-dialog">'+talkHeader(w,TALK_LABELS[a.key])+(a.lastAnswer?'<div class="talk-player"><small>Du</small><p>'+esc(a.lastAnswer)+'</p></div>':'')+'<p class="encounter-quote">'+esc(a.quote)+'</p><div class="actions encounter-choices">'+options.map(([label,i])=>btn(esc(label),'talkReply:'+i)).join('')+btn('Gespräch beenden','talkLeave','ghost')+'</div></div>');
}
function talkReply(i){const a=activeTalk;if(!a||![0,1].includes(i))return;const d=a.data;
 if(a.round===0){a.first=i;a.lastAnswer=d[i===0?1:3];a.quote=d[i===0?2:4];a.round=1;return talkRender()}
 if(a.round===1){a.second=i;const op=talkFollow(a)[i];a.lastAnswer=op[0];a.quote=op[1];a.round=2;return talkRender()}
 if(a.round===2)return talkCommit(true);
}
function talkCommit(full=false){
 const a=activeTalk;activeTalk=null;if(!a||a.first===null){modal.close();return render('scene')}
 const w=a.who,r=state.relationships[w],t=r.talk,first=!r.met,day=state.day;
 const reserved=a.key==='past'&&a.first===1, tone=reserved?'reserved':a.first===0?'warm':'curious';
 r.met=true;if(first)r.metAt=nowGame();
 if((full||first)&&!t.days.includes(day)){t.days.push(day);t.days=t.days.slice(-180)}
 const prior=t.topics[a.key],disclosed=a.key==='past'&&(a.first===0||prior?.disclosed);
 if(full||a.key==='intro')t.topics[a.key]={day,tone,disclosed:!!disclosed,choice:a.first};
 t.lastTone=tone;
 // One relationship reward per character per calendar day; no repeated-topic farming.
 if(t.lastRewardDay!==day&&(first||full&&(!prior||['small','memory','flirt'].includes(a.key)&&prior.day!==day||a.key==='past'&&disclosed&&!prior.disclosed))){t.lastRewardDay=day;r.affection=clamp(r.affection+(reserved?1:3));r.trust=clamp(r.trust+(reserved?2:3));r.respect=clamp(r.respect+2);skill('Charisma');change('social',10)}
 if(full&&a.key==='flirt'&&a.first===0&&flirtReady(w)&&(!prior||prior.day!==day)){r.path='romantic';r.attraction=clamp(r.attraction+2)}
 if(first)remember('Erste Begegnung mit '+w,a.data[a.first===0?2:4]);
 if(w==='Mikhail'&&!state.flags.key){state.flags.key=true;grantItem('Versiegelter Brief');remember('Ein rätselhafter Brief','Mikhail hat mir einen versiegelten Brief aus dem Nachlass gegeben.')}
 if(full&&(!prior||prior.day!==day)&&!['small','memory','story','intro'].includes(a.key)){const body=a.key==='past'?(disclosed?'Ich habe '+w+' von meiner Vorgeschichte erzählt.':'Ich möchte meine Vergangenheit noch für mich behalten.'):'Wir haben über '+TALK_LABELS[a.key]+' gesprochen. '+a.quote;relationshipMemory(w,TALK_LABELS[a.key],body)}
 advance(full?15:6);save();
 const offer=full&&contactReady(w)&&!r.contact&&r.exchangeStatus!=='declined'&&(r.exchangeStatus!=='later'||nowGame()-(r.exchangeAskedAt??0)>=1440)&&tone!=='reserved';
 if(offer)return numberOffer(w);
 if(full){return socialModal(w,'<p>'+esc(contextFarewell(w))+'</p>'+(first&&w==='Mikhail'?'<p class="hint">Mikhail hat dir einen versiegelten Brief gegeben. Du findest ihn im Inventar.</p>':'')+(npcLocation(w)===state.location?btn('Weiterreden','dialogue:'+w,'secondary'):'')+btn('Verabschieden','finish','primary'))}
 modal.close();render('scene');if(first&&w==='Mikhail')toast('Mikhail hat dir einen versiegelten Brief gegeben.');
}
function talkPortrait(w){if(!state.relationships[w])return;showModal('<div class="stack"><div class="row between"><h2>'+PEOPLE[w].full+'</h2>'+btn('‹ Zurück','talkBack:'+w,'ghost')+'</div><div class="portrait-large portrait-art portrait-'+w+'"></div>'+btn('Zur Begegnung','talkBack:'+w,'primary')+'</div>')}
function talkDispatch(a,b,c){switch(a){
 case 'dateFollow':dateFollow(Number(b),Number(c));break;
 case 'dateFinal':dateFinal(Number(b),Number(c));break;
 case 'talkStart':talkStart(b,c);break;
 case 'talkReply':talkReply(Number(b));break;
 case 'talkLeave':pendingDateTalk=null;if(activeTalk)talkCommit(false);else{modal.close();render('scene')}break;
 case 'talkPortrait':talkPortrait(b);break;
 case 'talkBack':if(activeTalk?.who===b)talkRender();else talkMenu(b);break;
 default:return false;
 }return true}
function dateContent(w){
 const base=previousDateContent(w),d=heartDateContent(w,base);
 if(d.late)return d;
 if(w==='Nicole')return d;
 if(flirtReady(w)&&state.relationships[w].dates>=1&&state.relationships[w].path!=='friend')return d;
 const early={
 Mikhail:['Am See bleibt Mikhail am Ufer stehen. „Hier kann man seine Gedanken ordnen. Gehst du oft spazieren?“','„Ja, dabei kann ich gut nachdenken.“','„Das kann ich verstehen.“','„Ich entdecke die Umgebung erst.“','„Dann nimm dir Zeit. Es gibt einiges zu sehen.“'],
 Dimitri:['Dimitri deutet auf den Brunnen. „Der beste Treffpunkt hier, sofern man keinen Regen erwischt. Was machst du gern in deiner Freizeit?“','„Ich lese oder gehe spazieren.“','„Klingt nach einem entspannten Nachmittag.“','„Ich probiere gerne neue Sachen aus.“','„Gut. Ravenwood hat bestimmt noch ein paar Überraschungen.“'],
 Alexander:['Alexander stellt zwei Tassen auf den Tisch. „Was hast du heute schon alles erlebt?“','„Ich lerne die Stadt kennen.“','„Dann hoffe ich, dass du ein paar gute Entdeckungen gemacht hast.“','„Ich möchte heute einfach mal abschalten.“','„Dann bist du hier gut aufgehoben.“']
 }[w];return {...d,scene:early[0],choices:[[early[1],early[2],4,4,0],[early[3],early[4],3,4,0]]};
}

let pendingDateTalk=null;
const DATE_FOLLOW={
 Nicole:[['„Was war dein schönster Moment heute?“','„Dass wir uns Zeit genommen haben. Das hat mir gefehlt.“'],['„Ich möchte einfach den Moment genießen.“','„Ganz meiner Meinung.“']],
 Mikhail:[['„Was bedeutet dir so ein Treffen?“','„Dass wir miteinander sprechen können, ohne dass jemand etwas von uns erwartet.“'],['„Ich mag es, wenn wir auch einfach schweigen können.“','„Das geht mir genauso.“']],
 Dimitri:[['„Was hast du heute über mich gelernt?“','„Dass du selbst entscheidest, wie viel du von dir preisgibst. Das mag ich.“'],['„Möchtest du noch ein bisschen bleiben?“','„Wenn du Zeit hast, sehr gerne.“']],
 Alexander:[['„Was hat dir an unserem Treffen am besten gefallen?“','„Dass wir einfach wir selbst sein konnten.“'],['„Ich genieße diese kleine Auszeit.“','„Ich auch. Danke dafür.“']]
};
function dateReply(id,i){const a=state.social.appointments.find(x=>x.id===id&&x.status==='planned');if(!a||state.location!==DATE_DATA[a.who].loc||nowGame()<a.at||nowGame()>a.at+45)return;const op=dateContent(a.who).choices[i];if(!op)return;pendingDateTalk={id,i,who:a.who};const choices=DATE_FOLLOW[a.who];showModal('<div class="encounter-dialog talk-dialog">'+talkHeader(a.who,'Verabredung').replace('data-act="talkPortrait:'+a.who+'"','disabled')+'<div class="talk-player"><small>Du</small><p>'+esc(op[0])+'</p></div><p class="encounter-quote">'+esc(op[1])+'</p><div class="actions encounter-choices">'+choices.map((o,j)=>btn(esc(o[0]),'dateFollow:'+id+':'+j)).join('')+btn('Treffen beenden','dateFollow:'+id+':2','ghost')+'</div></div>')}
function dateFollow(id,j){
 const p=pendingDateTalk;if(!p||p.id!==id||![0,1,2].includes(j))return;
 if(j===2){pendingDateTalk=null;return finishDateReply(id,p.i,null)}
 p.follow=j;const o=DATE_FOLLOW[p.who][j];
 showModal('<div class="encounter-dialog talk-dialog">'+talkHeader(p.who,'Verabredung').replace('data-act="talkPortrait:'+p.who+'"','disabled')+'<div class="talk-player"><small>Du</small><p>'+esc(o[0])+'</p></div><p class="encounter-quote">'+esc(o[1])+'</p><p class="note">'+esc(p.who)+' wartet auf deine Antwort.</p>'+btn('„Ich fand es schön, dich besser kennenzulernen.“','dateFinal:'+id+':0','primary')+btn('„Danke für deine Zeit. Ich muss langsam los.“','dateFinal:'+id+':1')+'</div>');
}
function dateFinal(id,j){const p=pendingDateTalk;if(!p||p.id!==id||![0,1].includes(j)||![0,1].includes(p.follow))return;pendingDateTalk=null;const o=DATE_FOLLOW[p.who][p.follow];const end=j===0?({Nicole:'„Das sollten wir wiederholen.“',Mikhail:'„Das nächste Mal erzähle ich dir vielleicht mehr.“',Dimitri:'„Dann bis zum nächsten Abenteuer.“',Alexander:'„Ich freue mich auf ein Wiedersehen.“'})[p.who]:'„Natürlich. Bis bald.“';return finishDateReply(id,p.i,[p.follow,o[1]+' '+end])}
