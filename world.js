/* Original hand-drawn canvas environments. Logical coordinates, independent of screen size. */
const W=440,H=390;
const MAP_LAYOUT=[['shop',80,67,'Buchladen'],['school',219,65,'Schule'],['cafe',365,65,'Café'],['flowers',69,181,'Blumen'],['plaza',220,177,'Marktplatz'],['clothes',372,181,'Mode'],['lake',74,299,'See'],['home',220,304,'Cottage'],['clinic',370,304,'Praxis']];
const WORLD={
 manor:{title:'Volkov Manor',sub:'Der alte Familiensitz',desc:'Ein Salon voller Geschichte.',spawn:[220,334],floor:'#795a48',objects:[]},
 lounge:{title:'Velvet Lounge',sub:'Abendgesellschaft',desc:'Samt, Musik und diskrete Gespräche.',spawn:[220,334],floor:'#795a48',objects:[]},
 market:{title:'Ravenwood Market',sub:'Lebensmittel · 09–19 Uhr',desc:'Frische Zutaten für dein Zuhause.',spawn:[220,334],floor:'#795a48',objects:[]},
 salon:{title:'Luna · Beauty Studio',sub:'Friseur & Schönheit · 09–19 Uhr',desc:'Ein elegantes kleines Studio.',spawn:[220,334],floor:'#795a48',objects:[]},
 residential:{title:'Wohnviertel',sub:'Privater Besuch',desc:'Ein gemütliches Zuhause.',spawn:[220,334],floor:'#795a48',objects:[]},
 school:{title:'Ravenwood-Schule',sub:'Unterricht · Mo–Fr 08–14 Uhr',desc:'Eine kleine Schule mit warmen, hellen Klassenzimmern.',spawn:[220,334],floor:'#795a48',objects:[]},
 clinic:{title:'Praxis am Lindenweg',sub:'Vorsorge · 09–17 Uhr',desc:'Eine ruhige Praxis für fiktive Vorsorgetermine.',spawn:[220,338],floor:'#795a48',objects:[]},
 nursery:{title:'Dein Kinderzimmer',sub:'Zuhause',desc:'Ein gemütlicher Ort für eure Familie.',spawn:[220,318],floor:'#795a48',objects:[]},
 clothes:{title:'Velvet & Thread',sub:'Modeboutique · 09–19 Uhr',desc:'Samt, Leinen und zeitlose Schnitte.',spawn:[220,338],floor:'#8b7266',objects:[
 {type:'rack',x:34,y:45,w:150,h:78,label:'Alltagsmode',action:'clothesalltag',at:[110,144]},
 {type:'rack',x:255,y:45,w:150,h:78,label:'Arbeitskleidung',action:'clothesarbeit',at:[329,144]},
 {type:'rack',x:32,y:190,w:100,h:92,label:'Abendmode',action:'clothesdate',at:[153,240]},
 {type:'mirror',x:359,y:175,w:38,h:92,label:'Umkleide',action:'wardrobe',at:[337,236]},
 {type:'counter',x:270,y:281,w:91,h:46},
 {type:'door',x:190,y:350,w:60,h:15,label:'Ausgang',action:'map',at:[220,333]}]},
 flowers:{title:'Wildflower & Co.',sub:'Blumen & Geschenke · 09–19 Uhr',desc:'Der Duft von Rosen und Lavendel.',spawn:[220,338],floor:'#88735c',objects:[
 {type:'flowerstand',x:32,y:48,w:155,h:87,label:'Blumenstrauß wählen',action:'giftshop',at:[110,155]},
 {type:'flowerstand',x:255,y:48,w:150,h:87,label:'Geschenke',action:'giftshop',at:[330,155]},
 {type:'table',x:40,y:225,w:105,h:70,label:'Kleine Aufmerksamkeiten',action:'giftshop',at:[161,262]},
 {type:'counter',x:300,y:225,w:100,h:69},
 {type:'plant',x:390,y:155,w:28,h:39},
 {type:'door',x:190,y:350,w:60,h:15,label:'Ausgang',action:'map',at:[220,333]}]},

 lake:{title:'Ravenwood-See',sub:'Am Waldrand',desc:'Stilles Wasser, Herbstlaub und alte Erinnerungen.',spawn:[220,338],floor:'#596747',objects:[{type:'water',x:10,y:15,w:420,h:163},{type:'tree',x:18,y:198,w:61,h:82},{type:'tree',x:360,y:204,w:62,h:80},{type:'bench',x:112,y:215,w:82,h:35,label:'Uferbank',action:'lakeRest',at:[152,269]},{type:'plaque',x:260,y:211,w:61,h:49,label:'Gedenktafel',action:'plaque',at:[291,280]},{type:'door',x:190,y:350,w:60,h:15,label:'Stadtkarte',action:'map',at:[220,333]}]},
 home:{title:'Dein Cottage',sub:'Am Waldrand',desc:'Ein kleines geerbtes Zuhause. Hier beginnt dein neues Leben.',spawn:[220,340],floor:'#795a48',objects:[
 {type:'bed',x:48,y:70,w:113,h:126,label:'Bett',action:'sleep',at:[178,181]},
 {type:'bath',x:347,y:35,w:49,h:119,label:'Dusche',action:'shower',at:[368,172]},
 {type:'kitchen',x:195,y:93,w:145,h:63,label:'Küche',action:'eat',at:[267,175]},
 {type:'wardrobe',x:386,y:185,w:37,h:100,label:'Kleiderschrank',action:'wardrobe',at:[371,195]},
 {type:'shelf',x:14,y:137,w:24,h:149},
 {type:'sofa',x:43,y:211,w:125,h:83,label:'Sofa',action:'rest',at:[185,247]},
 {type:'table',x:264,y:219,w:101,h:69,label:'Lesetisch',action:'read',at:[248,250]},
 {type:'door',x:180,y:320,w:75,h:43,label:'Ausgang',action:'map',at:[220,334]}]},
 shop:{title:'Midnight Chapters',sub:'Dein Buchladen',desc:'Alte Bücher, warme Lichter und ein Hauch von Geheimnis.',spawn:[220,337],floor:'#815c48',objects:[
 {type:'shelf',x:24,y:39,w:126,h:50,label:'Vorrat',action:'stock',at:[88,108]},
 {type:'shelf',x:158,y:39,w:124,h:50},
 {type:'shelf',x:290,y:39,w:125,h:50},
 {type:'shelf',x:26,y:132,w:58,h:90,label:'Bücherregal',action:'stock',at:[101,176]},
 {type:'shelf',x:163,y:144,w:99,h:49,label:'Altes Regal',action:'investigate',at:[213,211]},
 {type:'counter',x:315,y:129,w:98,h:67,label:'Verkaufstresen',action:'sell',at:[299,171]},
 {type:'sofa',x:38,y:257,w:99,h:48,label:'Leseecke',action:'read',at:[151,281]},
 {type:'table',x:279,y:265,w:92,h:54,label:'Kaffeetisch',action:'coffee',at:[264,287]},
 {type:'door',x:190,y:348,w:60,h:18,label:'Ausgang',action:'map',at:[220,333]}]},
 plaza:{title:'Marktplatz',sub:'Ravenwood',desc:'Das Herz der Stadt. Zwischen den Gassen finden sich alte Geheimnisse.',spawn:[220,339],floor:'#77766d',objects:[
 {type:'house',x:21,y:30,w:130,h:108,label:'Buchladen',action:'go-shop',at:[86,153]},
 {type:'house2',x:283,y:30,w:130,h:108,label:'Café',action:'go-cafe',at:[348,153]},
 {type:'notice',x:183,y:281,w:65,h:43,label:'Tierhilfe-Aushang',action:'petadopt',at:[266,305]},
 {type:'fountain',x:164,y:152,w:112,h:81,label:'Brunnen',action:'relax',at:[220,249]},
 {type:'tree',x:28,y:244,w:63,h:76},
 {type:'tree',x:345,y:249,w:63,h:77},
 {type:'npc',who:'Nicole',x:107,y:195,w:27,h:40,label:'Nicole',action:'nicole',at:[148,232]},
 {type:'npc',who:'Mikhail',x:302,y:221,w:27,h:40,label:'Mikhail',action:'mikhail',at:[292,270]},
 {type:'npc',who:'Dimitri',x:113,y:287,w:27,h:40,label:'Dimitri',action:'dimitri',at:[159,321]},
 {type:'door',x:190,y:350,w:60,h:15,label:'Stadtkarte',action:'map',at:[220,333]}]},
 cafe:{title:'Café am Brunnen',sub:'Marktplatz',desc:'Der Duft frisch gemahlener Bohnen erfüllt den Raum.',spawn:[220,338],floor:'#826a55',objects:[
 {type:'counter',x:28,y:42,w:143,h:77,label:'Café-Theke',action:'cafe',at:[98,136]},
 {type:'table',x:273,y:58,w:115,h:72,label:'Fensterplatz',action:'coffee',at:[265,145]},
 {type:'table',x:39,y:231,w:95,h:65},
 {type:'table',x:289,y:232,w:102,h:65},
 {type:'npc',who:'Nicole',x:177,y:155,w:27,h:40,label:'Nicole',action:'nicole',at:[215,193]},
 {type:'npc',who:'Alexander',x:208,y:65,w:27,h:40,label:'Alexander',action:'alexander',at:[222,128]},
 {type:'plant',x:384,y:155,w:28,h:39},
 {type:'door',x:190,y:350,w:60,h:15,label:'Ausgang',action:'map',at:[220,333]}]}
};
let cv,ctx,raf=0,sceneName='',pos=[220,340],target=null,route=[],selected=null,drawTime=0;
function rect(c,x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function ellipse(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function line(c,x,y,X,Y,col,width=1){c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(c,p,col){c.fillStyle=col;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function rnd(i){return ((Math.sin(i*127.1+311.7)*43758.5453)%1+1)%1}
function shadow(c,x,y,w,h){ellipse(c,x+w/2,y+h*.94,w*.58,h*.17,'#17131855')}
function tree(c,x,y,w,h){shadow(c,x,y,w,h);rect(c,x+w*.44,y+h*.45,w*.12,h*.52,'#5d4031',3);for(let i=0;i<14;i++){let a=i*2.39,r=w*.32*Math.sqrt(i/14);ellipse(c,x+w/2+Math.cos(a)*r,y+h*.36+Math.sin(a)*r,w*.25,h*.22,['#aa6740','#c58b4d','#8b493b','#657058','#d6a461'][i%5])}}
function plant(c,x,y,w,h){rect(c,x+w*.22,y+h*.64,w*.56,h*.36,'#a16c50',3);for(let i=0;i<6;i++)ellipse(c,x+w*.5+Math.cos(i*2.4)*w*.30,y+h*.42+Math.sin(i*2.4)*h*.19,w*.18,h*.21,['#516b52','#718967','#8c9a6d'][i%3]);}
function house(c,x,y,w,h,n){shadow(c,x,y,w,h);rect(c,x+10,y+h*.33,w-20,h*.65,n?'#776e62':'#8c6758',3);poly(c,[[x,y+h*.39],[x+w*.5,y],[x+w,y+h*.39]],n?'#485a50':'#58313b');line(c,x+12,y+h*.36,x+w*.5,y+5,'#bc9c78',2);line(c,x+w*.5,y+5,x+w-12,y+h*.36,'#bc9c78',2);for(let i=0;i<2;i++){let X=x+19+i*(w-58);rect(c,X,y+h*.49,21,h*.27,'#40322f',2);rect(c,X+3,y+h*.49+3,15,h*.23,'#e1b573',1);line(c,X+10,y+h*.49,X+10,y+h*.76,'#775438',2)}rect(c,x+w/2-12,y+h*.57,24,h*.40,'#3e3836',2);rect(c,x+w/2-10,y+h*.59,20,13,'#c7a576',2);ellipse(c,x+w/2+6,y+h*.81,2,2,'#d7b17b');}
function person(c,x,y,who,scale=1,scenePlayer=false){if(elegancePerson(c,x,y,who,scale,scenePlayer))return;c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,6,12,5,'#21182170');const hair=who==='Mikhail'?'#28242a':who==='Nicole'?'#dec18b':who==='Dimitri'?'#493124':who==='Alexander'?'#8b654b':(typeof state!=='undefined'&&state?.profile?.hair==='Blond'?'#d8b37b':typeof state!=='undefined'&&state?.profile?.hair==='Rot'?'#a55b3d':typeof state!=='undefined'&&state?.profile?.hair==='Schwarz'?'#261f29':'#674431');line(c,-5,-3,-5,9,'#292632',6);line(c,5,-3,5,9,'#292632',6);rect(c,-11,-24,22,25,who==='Mikhail'?'#282d38':who==='Nicole'?'#70826c':who==='Dimitri'?'#3e424b':who==='Alexander'?'#a38b71':outfitColor(),7);if(who==='Player'&&typeof state!=='undefined'&&state?.home){const o=OUTFITS[currentOutfitId()];if(o?.type==='dress')poly(c,[[-9,-9],[9,-9],[15,5],[-15,5]],o.color);if(o?.type==='coat'){line(c,-3,-23,0,-12,o.accent,1.5);line(c,3,-23,0,-12,o.accent,1.5)}else line(c,-5,-22,5,-22,o.accent,1.3)}line(c,-11,-20,-14,-9,'#ad8b75',4);line(c,11,-20,14,-9,'#ad8b75',4);ellipse(c,0,-33,11,13,hair);ellipse(c,0,-31,8.5,9.5,'#dfb79d');poly(c,[[-10,-33],[-6,-43],[7,-43],[10,-34],[2,-37],[-5,-34]],hair);ellipse(c,-3,-31,1,1,'#463741');ellipse(c,3,-31,1,1,'#463741');if(who==='Mikhail'){poly(c,[[-8,-29],[-5,-24],[0,-21],[5,-24],[8,-29],[6,-24],[0,-22],[-6,-24]],'#4b3531');line(c,-5,-19,-3,-23,'#4e4549',1.5);line(c,3,-23,5,-19,'#4e4549',1.5)}if(who==='Nicole'){ellipse(c,-9,-28,3,11,'#dec18b');ellipse(c,9,-28,3,11,'#dec18b')}if(who==='Player'&&typeof state!=='undefined'&&state?.home){const id=currentAccessoryId(),a=ACCESSORIES[id];if(id==='scarf'){rect(c,-9,-24,18,5,a.color,2);rect(c,3,-22,5,14,a.color,1)}else if(id==='gold'){line(c,-5,-22,0,-15,a.color,1);line(c,0,-15,5,-22,a.color,1);ellipse(c,0,-15,2,2,a.color)}else if(id==='bag'){line(c,-8,-24,10,-3,'#997459',2);rect(c,7,-8,10,9,a.color,2)}else if(id==='ribbon'){line(c,-7,-40,7,-40,a.color,3)}}c.restore()}
function furniture(c,o){const {x,y,w,h,type:t}=o;if(t==='pet'){drawPet(c,o);return}if(t==='rack'){shadow(c,x,y,w,h);rect(c,x,y,w,h,'#58434a',5);rect(c,x+4,y+4,w-8,h-8,'#ae8b77',3);line(c,x+8,y+12,x+w-8,y+12,'#dabb94',3);for(let i=0;i<Math.floor(w/23);i++){let xx=x+10+i*23;poly(c,[[xx+5,y+18],[xx+14,y+18],[xx+20,y+28],[xx+15,y+35],[xx+17,y+h-8],[xx+2,y+h-8],[xx+4,y+35],[xx-1,y+28]],['#815065','#768a77','#baa389','#44434c'][i%4]);line(c,xx+9,y+12,xx+9,y+18,'#c6af8b',1.5)}return}
if(t==='flowerstand'){shadow(c,x,y,w,h);rect(c,x,y,w,h,'#694f44',6);rect(c,x+5,y+5,w-10,h-10,'#b19174',3);for(let i=0;i<Math.floor(w/25);i++){let X=x+14+i*25;rect(c,X-5,y+h-26,15,17,'#7f695a',3);for(let j=0;j<5;j++){let xx=X+Math.cos(j*2.4)*9,yy=y+20+Math.sin(j*2.4)*10;line(c,X+2,y+h-25,xx,yy,'#4e7055',1.5);ellipse(c,xx,yy,7,6,['#a95669','#d2aa87','#a48baa','#e0c3a9'][i%4])}}return}
if(t==='mirror'){rect(c,x,y,w,h,'#ae8768',6);rect(c,x+4,y+4,w-8,h-8,'#9badae',5);line(c,x+6,y+h*.6,x+w-6,y+9,'#c9d6d2',2);return}
if(t==='wardrobe'){shadow(c,x,y,w,h);rect(c,x,y,w,h,'#514038',4);rect(c,x+3,y+3,w-6,h-6,'#97775e',3);line(c,x+w/2,y+4,x+w/2,y+h-4,'#60483e',2);ellipse(c,x+w/2-5,y+h/2,2,2,'#d7b58b');ellipse(c,x+w/2+5,y+h/2,2,2,'#d7b58b');return}
if(t==='notice'){rect(c,x+4,y+7,5,h+11,'#604938',2);rect(c,x+w-9,y+7,5,h+11,'#604938',2);rect(c,x,y,w,h,'#795a45',4);rect(c,x+5,y+5,w-10,h-11,'#d5bb90',2);c.fillStyle='#59453b';c.font='bold 10px system-ui';c.textAlign='center';c.fillText('TIERHILFE',x+w/2,y+20);for(let j=0;j<3;j++)line(c,x+13,y+27+j*6,x+w-13,y+27+j*6,'#8e775b',1);return}
if(t==='water'){rect(c,x,y,w,h,'#4c6870',20);rect(c,x+6,y+5,w-12,h-10,'#69888b',16);for(let i=0;i<36;i++){let xx=x+15+rnd(i+71)*(w-50),yy=y+13+rnd(i+15)*(h-25);line(c,xx,yy,xx+12+rnd(i)*16,yy,'#c1d0bd55',1.4)}return}if(t==='bench'){shadow(c,x,y,w,h);rect(c,x,y,w,h,'#53382e',5);rect(c,x+4,y+3,w-8,12,'#b38962',3);rect(c,x+4,y+18,w-8,12,'#936d52',3);return}if(t==='plaque'){shadow(c,x,y,w,h);rect(c,x,y,w,h,'#74736c',5);rect(c,x+6,y+6,w-12,h-12,'#b3a68b',3);ellipse(c,x+w/2,y+14,6,6,'#93685e');for(let i=0;i<3;i++)line(c,x+13,y+25+i*5,x+w-13,y+25+i*5,'#61574c',1);return}if(t==='npc'){person(c,x+w/2,y+h,o.who,.9);return}if(t==='tree'){tree(c,x,y,w,h);return}if(t==='house'||t==='house2'){house(c,x,y,w,h,t==='house2');return}if(t==='plant'){plant(c,x,y,w,h);return}if(t==='door'){rect(c,x,y,w,h,'#332c30',3);rect(c,x+4,y+3,w-8,h-6,'#a07859',2);return}
shadow(c,x,y,w,h);
if(t==='shelf'){rect(c,x,y,w,h,'#412f29',4);rect(c,x+3,y+3,w-6,h-6,'#714936',2);let rows=h>60?3:2;for(let j=0;j<rows;j++){let Y=y+5+j*(h-9)/rows;rect(c,x+6,Y,w-12,(h-10)/rows-3,'#2d2927');for(let i=0;i<Math.floor((w-14)/8);i++){let ht=(h-14)/rows*(.65+rnd(i+j*13)*.3);let X=x+7+i*8;rect(c,X,Y+(h-10)/rows-4-ht,6,ht,['#84566a','#bcc18b','#bb9168','#496b67','#b66553','#665b80'][Math.floor(rnd(i+j*21)*6)],1);line(c,X+1,Y+(h-10)/rows-8,X+5,Y+(h-10)/rows-8,'#d3bda57a')}rect(c,x+3,Y+(h-10)/rows-3,w-6,4,'#a47b57')}}
else if(t==='sofa'){rect(c,x,y,w,h,'#482b35',10);rect(c,x+5,y+4,w-10,h-8,sceneName==='home'?furnishColor('sofa','#754354'):'#754354',9);rect(c,x+10,y+20,w-20,h-26,sceneName==='home'?furnishColor('sofa','#9b5b69'):'#9b5b69',6);line(c,x+w/2,y+22,x+w/2,y+h-8,'#744451',2);rect(c,x+2,y+14,11,h-15,'#623841',5);rect(c,x+w-13,y+14,11,h-15,'#623841',5);rect(c,x+17,y+8,15,13,'#bba17b',3)}
else if(t==='bed'){rect(c,x,y,w,h,'#47342d',5);rect(c,x+6,y+11,w-12,h-17,'#d3bda7',5);rect(c,x+11,y+15,w*.40,23,'#f1dfca',5);rect(c,x+w*.51,y+15,w*.38,23,'#e5d3c3',5);rect(c,x+7,y+44,w-14,h-49,sceneName==='home'?furnishColor('bed','#845061'):'#845061',3);for(let i=0;i<5;i++)line(c,x+8,y+48+i*9,x+w-8,y+48+i*9,'#a96d7b',.7)}
else if(t==='bath'){rect(c,x,y,w,h,'#5a6660',4);rect(c,x+8,y+8,w-16,h-16,'#a6bab2',4);for(let j=0;j<4;j++)for(let i=0;i<3;i++)line(c,x+10+i*24,y+12+j*23,x+28+i*24,y+12+j*23,'#6e8d86');rect(c,x+9,y+8,w-18,12,'#d9d4c6',4);ellipse(c,x+w/2,y+h*.67,6,6,'#586b6a');}
else if(t==='counter'||t==='kitchen'){rect(c,x,y,w,h,'#513830',5);rect(c,x+3,y+3,w-6,h-12,'#a17a5e',4);line(c,x+5,y+h-10,x+w-5,y+h-10,'#c6a37e',3);rect(c,x+9,y+9,w*.31,h*.40,'#3e4144',3);rect(c,x+12,y+12,w*.31-6,h*.40-6,t==='counter'?'#879d91':'#9a9a91',2);if(t==='kitchen'){for(let i=0;i<2;i++)ellipse(c,x+w*.69+i*18,y+h*.30,7,7,'#3e3538')}else{rect(c,x+w*.62,y+12,17,21,'#d0b38b',1);line(c,x+w*.64,y+17,x+w*.75,y+17,'#84654d')}}
else if(t==='table'){ellipse(c,x+w/2,y+h/2,w/2,h/2,'#51352c');ellipse(c,x+w/2,y+h/2-3,w/2-4,h/2-4,'#b08863');rect(c,x+w*.28,y+h*.29,w*.23,h*.35,'#594655',2);ellipse(c,x+w*.67,y+h*.47,8,7,'#e3cfb4');ellipse(c,x+w*.67,y+h*.47,5,4,'#513a2b')}
else if(t==='fountain'){ellipse(c,x+w/2,y+h/2,w/2,h/2,'#4e514e');ellipse(c,x+w/2,y+h/2,w/2-5,h/2-5,'#a3a99b');ellipse(c,x+w/2,y+h/2,w/2-11,h/2-11,'#5c838a');ellipse(c,x+w/2,y+h/2,20,15,'#a6b0a7');rect(c,x+w/2-7,y+9,14,h/2,'#877f74',4);ellipse(c,x+w/2,y+8,14,7,'#d8d0b7');for(let i=0;i<5;i++)ellipse(c,x+w/2-25+i*12,y+h*.62+Math.sin(i)*4,4,1,'#c2d8d4')}
}
function drawFloor(c,scene){if(scene==='home'&&eleganceFloor(c))return;if(scene!=='home'&&cityFloor(c,scene))return;const s=WORLD[scene];if(scene==='lake'){rect(c,0,0,W,H,'#455746');rect(c,10,10,W-20,H-20,s.floor,8);rect(c,80,183,280,160,'#9b8c70',36);for(let i=0;i<100;i++){let x=rnd(i+5)*W,y=185+rnd(i+109)*190;ellipse(c,x,y,2.4,1.3,['#b77d52','#d0b272','#834e46'][i%3])}return}const outdoor=scene==='plaza';rect(c,0,0,W,H,outdoor?'#424f46':'#47363a');rect(c,10,10,W-20,H-20,s.floor,8);if(outdoor){for(let j=0;j<23;j++)for(let i=0;i<16;i++){let x=i*30+(j%2)*-15,y=j*18;rect(c,x+2,y+2,27,15,['#858276','#908b7b','#777d73','#938878'][Math.floor(rnd(i+j*16)*4)],3)}for(let i=0;i<42;i++){let x=rnd(i)*W,y=rnd(i+75)*H;ellipse(c,x,y,3,1.3,['#b67745','#825042','#c7aa66'][i%3])}}
else{for(let i=0;i<20;i++){let x=i*24;rect(c,x+10,10,23,H-20,['#89624c','#805a45','#795340','#906a50'][Math.floor(rnd(i)*4)]);for(let j=0;j<5;j++)line(c,x+10,(j*83+i*13)%H,x+33,(j*83+i*13)%H,'#5e4236',.7)}rect(c,11,11,W-22,21,'#48363a');for(let x=14;x<W-20;x+=48)rect(c,x,14,44,12,'#59434a',2);if(scene==='home')drawRugModel(c,24,235,140,98,currentFurnish('rug'));else if(scene==='shop'){rect(c,24,235,140,98,'#67434e',16);rect(c,29,240,130,88,'#80515b',12);c.strokeStyle='#c19f7c';c.lineWidth=1;c.strokeRect(35,246,118,76)}}}
function drawScene(){if(!cv||!ctx)return;let c=ctx,objects=sceneObjects(sceneName);drawFloor(c,sceneName);decorateFloor(c,sceneName);for(const o of objects){if(['npc','pet','child'].includes(o.type))continue;if(sceneName==='home')drawCottageObject(c,o);else if(!cityReady(sceneName)){furniture(c,o);decorateObject(c,o)}}if(sceneName==="nursery"){if(cityReady("nursery"))drawNurseryFurniture(c);drawNurseryBaby(c)}drawSceneActors(c,objects);const hour=typeof state!=='undefined'&&state?Math.floor(state.minutes/60)%24:12;lighting(c,hour,sceneName);socAtmosphere(c,sceneName);if(sceneActivity)drawActivityEffect(c);else for(const o of objects.filter(o=>o.action))drawInteractionMarker(c,o)}
function clearPath(){cancelSceneActivity();walkingActive=false;walkingPhase=0;walkingBlend=0;walkingDX=0;cancelAnimationFrame(raf);raf=0;cv=null;ctx=null;target=null;route=[];selected=null}
function pass(x,y){if(sceneName==='home'&&!eleganceWalkable(x,y)||sceneName!=='home'&&!cityWalkable(sceneName,x,y))return false;if(x<18||x>422||y<30||y>344)return false;return !sceneObjects(sceneName).some(o=>{if(['door','pet','child'].includes(o.type))return false;const [ox,oy,ow,oh]=o.footprint||[o.x,o.y,o.w,o.h];return x>ox-11&&x<ox+ow+11&&y>oy-5&&y<oy+oh+13})}
function pathTo(x,y){const step=10;const cells=[];for(let Y=34;Y<=344;Y+=step)for(let X=20;X<=420;X+=step)if(pass(X,Y))cells.push([X,Y]);if(!cells.length)return [];const nearest=(a,b)=>cells.reduce((best,p)=>Math.hypot(p[0]-a,p[1]-b)<Math.hypot(best[0]-a,best[1]-b)?p:best,cells[0]);const a=nearest(...pos),b=nearest(x,y),key=p=>p.join(','),valid=new Set(cells.map(key));let queue=[a],prev=new Map([[key(a),null]]),found=null;for(let i=0;i<queue.length;i++){let p=queue[i];if(key(p)===key(b)){found=p;break}for(let [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){let q=[p[0]+dx,p[1]+dy];if(!prev.has(key(q))&&valid.has(key(q))){prev.set(key(q),p);queue.push(q)}}}if(!found)return [];let out=[];while(found){out.unshift(found);found=prev.get(key(found))}return smoothWalkRoute(out)}
function walkSegmentClear(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/2));for(let i=1;i<=n;i++){const t=i/n;if(!pass(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false}return true}
function smoothWalkRoute(raw){
 let a=pos,idx=0,out=[];
 while(idx<raw.length){
  let j=raw.length-1;
  while(j>idx&&!walkSegmentClear(a,raw[j]))j--;
  const p=raw[j];if(Math.hypot(p[0]-a[0],p[1]-a[1])>.01)out.push(p);
  a=p;idx=j+1;
 }
 return out.length?out:[raw.at(-1)]
}
function attachScene(canvas,name,onSelect){if(sceneName!==name)playerFacing='down';clearPath();cv=canvas;ctx=cv.getContext('2d');cv.width=W*2;cv.height=H*2;ctx.scale(2,2);sceneName=name;pos=(state.position||WORLD[name].spawn).slice();if(!pass(...pos))pos=WORLD[name].spawn.slice();drawScene();let tap=null;cv.addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY,e.pointerId]});cv.addEventListener('pointercancel',()=>tap=null);cv.addEventListener('pointerup',e=>{const start=tap;tap=null;if(sceneActivity||!start||start[2]!==e.pointerId||Math.hypot(e.clientX-start[0],e.clientY-start[1])>10)return;const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let actions=sceneObjects(name).filter(o=>o.action);let nearest=actions.map(o=>[o,Math.hypot(x-o.at[0],y-o.at[1])]).sort((a,b)=>a[1]-b[1])[0];let o=nearest&&nearest[1]<18?nearest[0]:actions.filter(o=>sceneActorHit(o,x,y)).sort((a,b)=>b.y+b.h-a.y-a.h)[0]||actions.find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);walkTo(o?o.at:[x,y],o||null,onSelect)});}
function walkTo(point,o,onSelect){
 cancelAnimationFrame(raf);raf=0;selected=o;route=pathTo(...point);
 if(!route.length){walkingActive=false;walkingBlend=0;onSelect(null,false);drawScene();return}
 walkingActive=true;walkingPhase=0;walkingBlend=0;faceRoute();onSelect(o,false);drawScene();
 let last=null,speed=0;
 function frame(ts){
  const dt=Math.max(0,Math.min((ts-(last??ts))/1000,.05));last=ts;
  let remain=0,from=pos;for(const p of route){remain+=Math.hypot(p[0]-from[0],p[1]-from[1]);from=p}
  if(remain<.01){
   if(route.length)pos=route.at(-1);route=[];if(o?.type==='npc')updateFacing(o.x+o.w/2-pos[0],o.y+o.h-pos[1]);walkingActive=false;walkingBlend=0;walkingDX=0;raf=0;state.position=pos.slice();save();drawScene();onSelect(o,true);return
  }
  // Controlled acceleration/braking; use leftover travel in the same frame
  // so the figure never stutters at a navigation grid corner.
  const goal=Math.min(112,Math.sqrt(2*450*remain));
  speed=Math.min(goal,speed+450*dt);
  let budget=Math.min(remain,speed*dt),moved=0;
  while(route.length){
   const p=route[0],dx=p[0]-pos[0],dy=p[1]-pos[1],d=Math.hypot(dx,dy);
   if(d<.01){pos=p;route.shift();continue}
   updateFacing(dx,dy);walkingDX+=(dx/d-walkingDX)*Math.min(1,dt*12);
   const v=Math.min(d,budget);pos=v>=d?p:[pos[0]+dx/d*v,pos[1]+dy/d*v];
   moved+=v;budget-=v;
   if(v>=d)route.shift();else break;
   if(budget<=0)break;
  }
  walkingPhase+=moved*.108;walkingBlend=Math.min(1,speed/70,remain/12);
  drawScene();raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame)
}
function drawMap(c,hero=false){c.save();c.scale(c.canvas.width/W,c.canvas.height/H);if(cityFloor(c,hero||!mapDistrict?'map':'district')){if(!hero)socAtmosphere(c,'map',true);drawMapLabels(c,hero);c.restore();return;}const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2b4240');g.addColorStop(1,'#667257');rect(c,0,0,W,H,g);for(let i=0;i<60;i++){let x=rnd(i+9)*W,y=rnd(i+209)*H;if(x<34||x>407||y<28||y>367||i%4===0)tree(c,x-13,y-17,27,35)}
 c.lineCap='round';for(const [id,x,y] of (hero?MAP_LAYOUT:activeMapLayout())){if(id==='plaza')continue;line(c,220,188,x,y,'#504c43',14);line(c,220,188,x,y,'#b79b7e',9)}
 ellipse(c,68,323,58,37,'#4d6b74');ellipse(c,68,323,45,26,'#789393');
 for(const [id,x,y] of (hero?MAP_LAYOUT:activeMapLayout())){if(id==='plaza'||id==='lake')continue;house(c,x-47,y-41,94,77,['cafe','home','flowers'].includes(id));if(id==='flowers')for(let i=0;i<4;i++){ellipse(c,x-23+i*15,y+20,7,5,['#a96a79','#d1b480','#9b83a6'][i%3])}if(id==='clothes'){rect(c,x-24,y-6,48,13,'#6c4758',2);line(c,x-18,y+1,x+18,y+1,'#d0a892',2)}}
 furniture(c,{type:'fountain',x:180,y:151,w:80,h:62});
 if(hero){rect(c,0,0,W,H,'#211d3055');ellipse(c,220,43,22,22,'#ddc6a0');ellipse(c,230,36,19,19,'#384449');for(let i=0;i<35;i++)ellipse(c,rnd(i+300)*W,rnd(i+500)*85,1,1,'#e7d4b8')}
 else for(const [id,x,y,label] of (hero?MAP_LAYOUT:activeMapLayout())){c.font='bold 13px system-ui';let width=c.measureText(label).width+14;rect(c,x-width/2,y+29,width,23,id===state.location?'#8b5360':'#30282df2',6);c.fillStyle='#f2d8be';c.textAlign='center';c.fillText(label,x,y+45)}
 c.restore()}
function portrait(c,who){let w=c.canvas.width,h=c.canvas.height;c.save();c.scale(w/440,h/300);let g=c.createLinearGradient(0,0,440,300);g.addColorStop(0,'#231e29');g.addColorStop(.55,who==='Mikhail'?'#58404a':'#637163');g.addColorStop(1,'#211c25');rect(c,0,0,440,300,g);for(let i=0;i<12;i++){ellipse(c,22+rnd(i)*400,35+rnd(i+31)*235,12+rnd(i)*28,12+rnd(i)*28,'#d7b78a13')}let hair=who==='Mikhail'?'#28242b':who==='Dimitri'?'#3e2d29':who==='Alexander'?'#8b654b':'#81543a',skin=c.createLinearGradient(165,0,267,0);skin.addColorStop(0,'#a87965');skin.addColorStop(.4,'#e3b299');skin.addColorStop(1,'#b8806b');ellipse(c,220,128,64,92,hair);poly(c,[[110,300],[128,226],[186,194],[253,194],[313,228],[334,300]],who==='Mikhail'?'#252730':who==='Dimitri'?'#3a3b45':who==='Alexander'?'#91816d':'#65755e');rect(c,198,161,44,62,skin,11);ellipse(c,220,128,51,67,skin);poly(c,[[170,121],[159,82],[178,52],[215,40],[251,53],[279,82],[261,111],[249,88],[218,72],[190,92]],hair);if(who==='Nicole'){ellipse(c,164,151,17,73,hair);ellipse(c,274,151,17,73,hair)}line(c,188,119,208,116,'#654738',3);line(c,232,116,252,119,'#654738',3);ellipse(c,199,127,11,4,'#eee0d5');ellipse(c,241,127,11,4,'#eee0d5');ellipse(c,200,127,4,4,who==='Mikhail'?'#829396':'#718566');ellipse(c,240,127,4,4,'#829396');line(c,218,132,215,151,'#9d705e',2);line(c,215,151,224,153,'#a87567',2);line(c,203,169,237,169,'#935c59',3);if(who==='Mikhail'){poly(c,[[186,203],[220,249],[199,300],[151,223]],'#383641');poly(c,[[254,203],[220,249],[241,300],[289,223]],'#383641')}c.restore()}
/* Low-cost hand-painted detail: floors, stitching, wood grain and warm lights. */
function decorateFloor(c,scene){if(scene==='lake'||scene==='home'&&eleganceReady()||cityReady(scene))return;const outdoor=scene==='plaza';c.save();if(outdoor){for(let i=0;i<100;i++){let x=rnd(i+120)*W,y=rnd(i+420)*H;line(c,x,y,x+2,y+2,i%2?'#b9a99150':'#514c4455',.7)}for(const [x,y] of [[152,46],[278,46],[18,365],[420,365]]){ellipse(c,x,y,17,13,'#c59b5e25');rect(c,x-2,y-14,4,24,'#38352e',1);rect(c,x-5,y-23,10,12,'#e1ba7e',2);line(c,x-7,y-24,x+7,y-24,'#4d4036',3)}}else{for(let i=0;i<125;i++){let x=15+rnd(i+44)*410,y=35+rnd(i+246)*320;line(c,x,y,x,y+5+rnd(i+77)*12,i%3?'#b6926940':'#48302433',.5)}for(const x of [65,220,375]){rect(c,x-27,8,54,23,'#342b30',2);rect(c,x-23,11,46,16,'#c7aa7b',1);line(c,x,11,x,27,'#655047',2);line(c,x-23,19,x+23,19,'#655047',2);poly(c,[[x-23,31],[x+23,31],[x+52,115],[x-8,115]],'#ffdd9b10')}if(scene==='cafe')for(const [x,y] of [[87,263],[338,264]]){ellipse(c,x,y,58,43,'#5d414c');ellipse(c,x,y,53,38,'#a0846d');ellipse(c,x,y,49,34,'#634852')}}c.restore()}
function decorateObject(c,o){const {x,y,w,h,type:t}=o;c.save();if(t==='shelf'){for(let i=0;i<Math.floor(w/9);i++){let X=x+8+i*9;line(c,X,y+5,X+3,y+5,'#e4bb8d90',1)}line(c,x+3,y+h-2,x+w-3,y+h-2,'#d7ad835c',1)}
else if(t==='sofa'){for(let i=0;i<Math.floor(w/12);i++)ellipse(c,x+9+i*12,y+10,1.3,1.3,'#d2aa8c');line(c,x+12,y+h-7,x+w-12,y+h-7,'#c39b8b',.7)}
else if(t==='bed'){for(let i=0;i<5;i++){line(c,x+13+i*(w-26)/4,y+47,x+13+i*(w-26)/4,y+h-9,'#ddb4a744',.7)}line(c,x+10,y+h-10,x+w-10,y+h-10,'#c7a890',1.2)}
else if(t==='table'){ellipse(c,x+w*.67+12,y+h*.47,2,4,'#e2c6a9');ellipse(c,x+w*.39,y+h*.61,3,1,'#c5ad8b');line(c,x+w*.31,y+h*.35,x+w*.41,y+h*.35,'#c49f7b',1)}
else if(t==='house'||t==='house2'){for(let i=0;i<5;i++)line(c,x+13+i*5,y+h*.36-i*3,x+w-13-i*5,y+h*.36-i*3,'#d2a77e40',.8);rect(c,x+w*.24,y+h*.41,w*.52,11,'#3f3334',2);c.fillStyle='#ddc1a0';c.font='6px system-ui';c.textAlign='center';c.fillText(t==='house'?'MIDNIGHT':'CAFÉ',x+w*.5,y+h*.41+8)}
else if(t==='plant'){for(let i=0;i<5;i++)line(c,x+w*.5,y+h*.7,x+w*.5+Math.cos(i*2.39)*w*.27,y+h*.27+Math.sin(i*2.39)*h*.15,'#bac58b55',.8)}c.restore()}
function lighting(c,hour,scene){sceneLight(c,hour,scene)}
