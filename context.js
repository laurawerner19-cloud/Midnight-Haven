/* Situational dialogue: authored variants chosen from current scene and relationship. */
const CONTEXT_BASE={
 Nicole:{known:['Hey, schön dich zu sehen!','Hallo! Wie geht es dir heute?'],trusted:['Hey, {name}! Schön, dass du da bist.','Da bist du ja! Schön, dass wir uns begegnen.'],romantic:[],partner:[],reserved:['Hey. Kein Stress, falls du nur kurz Hallo sagen möchtest.','Schön, dich zu sehen. Wir können auch einfach den Moment genießen.']},
 Mikhail:{known:['Guten Tag. Wir begegnen uns wieder.','Ich hätte nicht erwartet, dich heute zu treffen.'],trusted:['{name}. Es ist gut, dich zu sehen.','Du bist mir inzwischen ein vertrauter Anblick.'],romantic:['Ein angenehmer Zufall, {name}.','Ich habe mich gefragt, wann wir uns wiedersehen.'],partner:['Da bist du, Liebling. Schön, dich zu sehen.','Komm her, {name}. Ich habe mich auf dich gefreut.'],reserved:['Guten Tag. Ich möchte dich nicht aufhalten.','Hallo. Du musst mir heute nichts erklären.']},
 Dimitri:{known:['Na, Buchhändlerin. Alles gut?','Oh, wir sehen uns wieder. Wie läuft es?'],trusted:['Hey, {name}! Das ist eine schöne Überraschung.','Na, du. Mein Tag wird gerade interessanter.'],romantic:['Du tauchst auf und plötzlich bin ich abgelenkt.','Na, {name}. Ich freue mich wirklich, dich zu sehen.'],partner:['Na, mein Herz. Da bist du ja.','Hey, du. Ich habe dich vermisst.'],reserved:['Hallo! Ich wollte dich nicht stören.','Na, wir müssen heute auch nicht viel reden.']},
 Alexander:{known:['Oh, hallo! Schön, dich zu sehen.','Hallo. Wie läuft dein Tag?'],trusted:['Hey, {name}! Ich freue mich, dich zu sehen.','Da bist du ja. Wie schön!'],romantic:['Das ist eine wirklich schöne Überraschung, {name}.','Schön, dass wir uns wiedersehen. Ich habe mich darauf gefreut.'],partner:['Da bist du ja, mein Schatz. Schön, dass du hier bist.','Hey, Liebling. Ich habe mich auf den Moment mit dir gefreut.'],reserved:['Hallo. Lass dir Zeit, ich möchte dich nicht drängen.','Schön, dich zu sehen, auch wenn du heute wenig Zeit hast.']}
};
const LOCATION_LINES={
 manor:{Nicole:['Das alte Haus ist beeindruckend.'],Mikhail:['Hier gibt es vieles, das an die Vergangenheit erinnert.'],Dimitri:['In diesem Haus wird es jedenfalls nie langweilig.'],Alexander:['Der Salon hat eine besondere Atmosphäre.']},
 lounge:{Nicole:['Ich genieße den Abend.'],Mikhail:['Hier kann man sich in Ruhe unterhalten.'],Dimitri:['Die Lounge hat heute eine gute Stimmung.'],Alexander:['Das Licht in der Lounge gefällt mir.']},
 market:{Nicole:['Ich kaufe gerade etwas fürs Abendessen.'],Mikhail:['Ich erledige ein paar Einkäufe.'],Dimitri:['Ich suche nach etwas Leckerem.'],Alexander:['Ich schaue mir die frischen Zutaten an.']},
 residential:{Nicole:['Mach es dir gemütlich.'],Mikhail:['Nimm dir Zeit, du bist mein Gast.'],Dimitri:['Schön, dass du mich besuchst.'],Alexander:['Fühl dich hier wie zuhause.']},
 lake:{
 Nicole:['Ich wollte ein bisschen frische Luft schnappen.','Ich mag die Aussicht auf das Wasser.'],
 Mikhail:['Hier lässt es sich wenigstens eine Weile nachdenken.','Am Ufer findet man manchmal die Ruhe, die anderswo fehlt.'],
 Dimitri:['Sogar ich kann es hier mal ein paar Minuten ruhig angehen lassen.','Der See hat etwas Beruhigendes, findest du nicht?'],
 Alexander:['Ich wollte ein wenig frische Luft und die Aussicht genießen.','Ich mag diesen Ort. Das Licht auf dem Wasser ist jedes Mal anders.']
 },
 cafe:{
 Nicole:['Ich gönne mir gerade eine kleine Kaffeepause.','Hier riecht es wieder unglaublich gut.'],
 Mikhail:['Für einen ruhigen Moment ist das hier ein guter Ort.','Ich wollte nur kurz einen Kaffee trinken.'],
 Dimitri:['Ich brauche gerade eine Tasse Kaffee.','Hier ist es gemütlicher als draußen.'],
 Alexander:['Ich hoffe, du findest hier einen gemütlichen Platz.','Es freut mich, dass du im Café vorbeischaust.']
 },
 plaza:{
 Nicole:['Ich bin heute ein bisschen auf dem Markt unterwegs.','Ich mag es, durch die Stadt zu schlendern.'],
 Mikhail:['Ich hatte in der Stadt etwas zu erledigen.','Ich bin gerade auf dem Weg durch den Ort.'],
 Dimitri:['Ich schaue nur, was hier heute so los ist.','Auf dem Marktplatz trifft man immer jemanden.'],
 Alexander:['Ich bin kurz außerhalb des Cafés unterwegs.','Ich genieße einen kleinen Spaziergang durch die Stadt.']
 },
 shop:{
 Nicole:['Es ist schön, deinen Buchladen zu besuchen.','Bei dir zwischen den Büchern ist es so gemütlich.'],
 Mikhail:['Ich war in der Nähe und wollte kurz vorbeisehen.','Dein Buchladen hat eine bemerkenswert ruhige Atmosphäre.'],
 Dimitri:['Mal sehen, welche Geschichten du heute auf Lager hast.','Ich wollte mal bei dir vorbeischauen.'],
 Alexander:['Ich mag die Atmosphäre in deinem Buchladen.','Schön, mal zwischen all diesen Büchern zu stehen.']
 },
 home:{
 Nicole:['Ich freue mich, bei dir zu sein.','Dein Cottage ist ein schöner Rückzugsort.'],
 Mikhail:['Danke, dass du mich hereingebeten hast.','Hier ist es angenehm still.'],
 Dimitri:['Dein Zuhause hat wirklich Charakter.','Schön, dass wir hier in Ruhe sprechen können.'],
 Alexander:['Es ist gemütlich bei dir.','Danke, dass ich hier sein darf.']
 },
 clothes:{Nicole:['Ich schaue mich ein wenig um.'],Mikhail:['Ich bin kurz hier.'],Dimitri:['Vielleicht finde ich etwas Passendes.'],Alexander:['Ich schaue mir ein paar Sachen an.']},
 flowers:{Nicole:['Die Blumen duften wunderbar.'],Mikhail:['Hier gibt es einige interessante Dinge.'],Dimitri:['Manchmal braucht man eine kleine Aufmerksamkeit.'],Alexander:['Ich mag den Duft der Blumen.']}
};
function contextLevel(w){const r=state.relationships[w];if(r.bond==='together'&&w!=='Nicole')return 'partner';if(r.path==='romantic'&&w!=='Nicole')return 'romantic';if(r.path==='friend'||relationshipStage(w)==='Vertraute Bekanntschaft'||relationshipStage(w)==='Freundschaft')return 'trusted';if(r.talk.lastTone==='reserved')return 'reserved';return 'known'}
function contextPick(list,w,offset=0){return list[(state.day+Math.floor(state.minutes/60)+Object.keys(PEOPLE).indexOf(w)+offset)%list.length]}
function contextFormat(text){return text.replaceAll('{name}',state.profile.name)}
function contextGreeting(w){if(LOVERS.includes(w)&&partner(w)&&(hcDistance(w)>=20||state.day%3===0))return hcGreeting(w);const level=contextLevel(w),pool=CONTEXT_BASE[w][level]||CONTEXT_BASE[w].known;let first=contextFormat(contextPick(pool.length?pool:CONTEXT_BASE[w].known,w));const outside=['lake','plaza','forest'].includes(state.location),rain=weather().includes('Regen'),snow=weather().includes('Schnee'),hour=Math.floor(state.minutes/60);let extra;
 if(outside&&(rain||snow))extra=contextPick(snow?['Der Schnee verändert die ganze Landschaft.','Heute ist es ganz schön winterlich.']:['Das Wetter ist heute ziemlich ungemütlich.','Ich hoffe, du bist nicht zu nass geworden.'],w,1);
 else extra=contextPick(LOCATION_LINES[state.location]?.[w]||['Schön, dass wir uns begegnen.'],w,1);
 if(level==='known'&&hour<10&&state.day%2===0)first=w==='Mikhail'?'Guten Morgen.':w==='Dimitri'?'Na, so früh schon unterwegs?':'Guten Morgen! Schön, dich zu sehen.';
 if(level==='known'&&hour>=18&&state.day%2===1)first=w==='Mikhail'?'Guten Abend.':w==='Dimitri'?'Na, noch unterwegs?':'Guten Abend! Schön, dich zu sehen.';
 if(level==='reserved')return '„'+first+'“';return '„'+first+' '+extra+'“'
}
function contextualSmalltalk(w,data){
 const d=data.slice(),loc=state.location,weatherNow=weather(),out=['lake','plaza'].includes(loc);
 // The whole branch stays coherent: a scene-specific opening plus matching replies.
 const packs={
 Nicole:['„Ganz gut, ich genieße den Tag.“','„Das freut mich. Kleine Pausen tun so gut.“','„Es ist heute etwas viel.“','„Das verstehe ich. Sei lieb zu dir selbst.“','„Was hilft dir beim Abschalten?“','„Ein Spaziergang oder eine Freundin, die einfach zuhört.“','„Ich gönne mir heute eine Pause.“','„Gute Idee. Wir müssen nicht jeden Tag alles schaffen.“'],
 Mikhail:['„Ich genieße die ruhigen Momente.“','„Ruhe ist hier wertvoller, als man denken würde.“','„Ich habe noch einiges zu erledigen.“','„Vergiss dabei nicht, dir Zeit für dich selbst zu nehmen.“','„Wo findest du selbst Ruhe?“','„Am See. Dort stellt niemand Fragen.“','„Ich entscheide lieber selbst, wie mein Tag läuft.“','„Das solltest du niemals aufgeben.“'],
 Dimitri:['„Bis jetzt nur mein ganz normaler Alltag.“','„Alltag wird unterschätzt. Die besten Geschichten beginnen damit.“','„Ich könnte eine kleine Ablenkung gebrauchen.“','„Dann hoffe ich auf eine gute Überraschung für dich.“','„Was steht bei dir noch an?“','„Mal sehen. Ich bin für eine gute Überraschung offen.“','„Ich genieße einfach den Moment.“','„Auch eine ziemlich gute Entscheidung.“'],
 Alexander:['„Ganz gut, ich genieße die kleinen Dinge.“','„Das freut mich. Auf die kommt es oft an.“','„Ich könnte eine Pause gebrauchen.“','„Manchmal ist eine Pause das Vernünftigste.“','„Was machst du zum Abschalten?“','„Ich fotografiere gern. Das bringt mich auf andere Gedanken.“','„Ich wünsche dir noch eine schöne Zeit.“','„Dir auch, wirklich.“']
 };
 let prompt;
 if(out&&weatherNow.includes('Regen'))prompt='Es regnet heute ziemlich. Wie geht es dir trotzdem?';
 else if(out&&weatherNow.includes('Schnee'))prompt='Heute ist es richtig winterlich geworden. Wie läuft dein Tag?';
 else if(loc==='lake')prompt=w==='Mikhail'?'Am See kann man seine Gedanken ordnen. Wie geht es dir heute?':w==='Alexander'?'Ich wollte etwas Zeit am Wasser verbringen. Wie läuft dein Tag?':'Schön ruhig hier am Ufer. Wie geht es dir?';
 else if(loc==='cafe')prompt='Schön, gerade ein bisschen Zeit für sich zu haben. Wie läuft dein Tag?';
 else if(loc==='shop')prompt='Und, wie läuft dein Tag im Buchladen?';
 else if(loc==='home')prompt='Wie geht es dir heute? Es ist gemütlich hier bei dir.';
 else if(loc==='plaza')prompt='Ich bin ein wenig in der Stadt unterwegs. Wie läuft dein Tag?';
 else prompt='Wie läuft dein Tag bisher?';
 // Preserve variation through a complete authored anecdote where appropriate.
 if(state.day%2===1&&w==='Dimitri'&&!out)return d;
 if(state.day%2===1&&w==='Alexander'&&loc==='cafe')return d;
 return ['„'+prompt+'“',...packs[w]]
}
function contextFarewell(w){const level=contextLevel(w),hour=Math.floor(state.minutes/60);if(level==='partner')return contextFormat(contextPick(w==='Mikhail'?['„Pass auf dich auf, Liebling.“','„Ich freue mich auf später, {name}.“']:['„Bis bald, Liebling. Schön, dass wir uns gesehen haben.“','„Ich freue mich schon auf das nächste Mal.“'],w));if(level==='romantic')return contextPick(['„Ich würde dich gerne bald wiedersehen.“','„Schön, dass du dir Zeit genommen hast.“'],w);
 if(level==='reserved')return '„Bis bald. Lass dir die Zeit, die du brauchst.“';if(hour>=18)return w==='Mikhail'?'„Hab einen ruhigen Abend.“':'„Ich wünsche dir einen schönen Abend!“';return w==='Nicole'?'„Bis bald! Hab einen schönen Tag.“':w==='Mikhail'?'„Wir sprechen uns wieder.“':w==='Dimitri'?'„Bis zum nächsten Mal, Buchhändlerin.“':'„Schön, dass du dir Zeit genommen hast.“'}
function contextualPhone(w,kind){const level=contextLevel(w),hour=Math.floor(state.minutes/60),r=state.relationships[w];const greet=hour<11?'Guten Morgen':hour>=18?'Guten Abend':'Hey';if(kind==='call'){if(level==='partner')return contextFormat('Hallo Liebling, hast du kurz Zeit? Ich würde gerne deine Stimme hören.');if(level==='romantic')return w==='Mikhail'?'Hallo. Ich hatte gerade an dich gedacht. Hast du einen Moment?':'Hey, ich freue mich, wenn wir kurz sprechen können. Passt es gerade?';return LIVING_NPCS[w].call}
 if(level==='partner')return contextFormat(greet+', Liebling. '+(hour<11?'Ich hoffe, du bist gut in den Tag gestartet.':hour>=18?'Wie war dein Tag? Ich denke an dich.':'Ich hoffe, dein Tag läuft gut. Ich denke an dich.'));
 if(level==='romantic')return contextFormat(greet+', {name}. '+(w==='Mikhail'?'Ich habe an unser letztes Gespräch gedacht.':'Ich habe mich heute an unser Gespräch erinnert.'));
 if(level==='trusted')return contextFormat(greet+', {name}! '+(weather().includes('Regen')?'Bei diesem Wetter hoffe ich, dass du es dir gemütlich machen kannst.':'Wie geht es dir heute?'));
 return w==='Alexander'?'Ich hoffe, du hattest heute einen schönen Moment für dich. Wie geht es dir?':w==='Nicole'?'Hey! Wie läuft dein Tag in Ravenwood?':LIVING_NPCS[w].message
}
function contextRivalIntro(w){const v=RIVALS[w],loc=state.location;const locLabel=loc==='lake'?'am Ufer':loc==='plaza'?'auf dem Marktplatz':loc==='cafe'?'vor einem Tisch im Café':loc==='shop'?'zwischen den Regalen':loc==='home'?'in der Nähe deines Cottages':'in der Stadt';return v.name+' und '+w+' unterhalten sich '+locLabel+'. '+v.name+' scheint sich über die Begegnung zu freuen.'}
