/* Logical nav meshes filled from the final painted assets. */
const CITY_WALK={
 shop:{top:130,bottom:318,left:32,right:408,exit:[185,255]},
 cafe:{top:130,bottom:318,left:32,right:408,exit:[185,255]},
 clothes:{top:130,bottom:318,left:32,right:408,exit:[185,255]},
 flowers:{top:130,bottom:318,left:32,right:408,exit:[185,255]},
 plaza:{top:120,bottom:344,left:18,right:422},
 lake:{top:190,bottom:344,left:20,right:420}
};
const CITY_LIGHTS={home:[[285,74,26],[28,239,24]],shop:[],cafe:[],clothes:[],flowers:[],plaza:[],lake:[]};

function cityObject(type,x,y,w,h,label,action,at){return {type,x,y,w,h,...(action?{label,action,at}:{})}}
function defineCityScene(name,walk,objects,lights,spawn=[220,340]){
 CITY_WALK[name]=walk;CITY_LIGHTS[name]=lights;WORLD[name].objects=objects;WORLD[name].spawn=spawn;
}
defineCityScene('shop',{top:141,bottom:330,left:35,right:419,exit:[174,267]},[
 cityObject('shelf',81,25,74,114,'Vorrat','stock',[97,155]),
 cityObject('shelf',175,24,90,116),
 cityObject('shelf',286,25,73,112),
 cityObject('shelf',10,136,24,150,'Bücherregal','stock',[52,205]),
 cityObject('shelf',120,141,66,70,'Altes Regal','investigate',[204,216]),
 cityObject('counter',283,139,139,54,'Verkaufstresen','sell',[320,209]),
 cityObject('sofa',34,220,122,71,'Leseecke','read',[176,268]),
 cityObject('table',304,239,92,65,'Kaffeetisch','coffee',[287,274]),
 cityObject('door',169,328,104,41,'Ausgang','map',[220,334])
],[[115,88,26],[213,86,26],[166,188,30],[48,230,30],[365,265,24]]);
defineCityScene('clothes',{top:132,bottom:337,left:34,right:418,exit:[165,276]},[
 cityObject('rack',63,57,108,74,'Alltagsmode','clothesalltag',[116,147]),
 cityObject('table',190,67,61,67),
 cityObject('rack',270,58,118,73,'Arbeitskleidung','clothesarbeit',[323,147]),
 cityObject('rack',15,120,54,130,'Abendmode','clothesdate',[88,218]),
 cityObject('mirror',359,93,61,107,'Umkleide','wardrobe',[341,195]),
 cityObject('counter',327,225,102,73),
 cityObject('sofa',24,256,47,44),
 cityObject('door',161,336,118,43,'Ausgang','map',[220,334])
],[[202,96,23],[239,96,23],[25,125,23],[406,213,29],[15,290,21]]);
defineCityScene('flowers',{top:146,bottom:325,left:36,right:410,exit:[179,261]},[
 cityObject('flowerstand',43,56,118,109,'Blumenstrauß wählen','giftshop',[105,182]),
 cityObject('shelf',173,60,95,85,'Geschenke','giftshop',[220,166]),
 cityObject('flowerstand',282,52,115,113,'Blumen & Geschenke','giftshop',[330,182]),
 cityObject('shelf',11,121,26,132),
 cityObject('table',23,224,95,92,'Kleine Aufmerksamkeiten','giftshop',[137,273]),
 cityObject('counter',295,202,123,104),
 cityObject('plant',390,118,33,81),
 cityObject('door',179,325,82,46,'Ausgang','map',[220,334])
],[[52,112,23],[63,116,22],[176,42,27],[386,114,23],[54,265,24],[394,244,24]]);
defineCityScene('lake',{top:175,bottom:327,left:32,right:408,exit:[164,280]},[
 cityObject('water',0,0,440,164),
 cityObject('bench',53,128,83,48,'Uferbank','lakeRest',[99,194]),
 cityObject('plaque',336,129,57,45,'Gedenktafel','plaque',[365,194]),
 cityObject('tree',0,0,38,172),
 cityObject('tree',404,0,36,172),
 cityObject('door',165,324,113,60,'Stadtkarte','map',[220,334])
],[[42,154,29],[146,312,29],[292,312,29]]);

WORLD.shop.objects.find(o=>o.type==='sofa').footprint=[34,246,122,45];
defineCityScene('cafe',{top:124,bottom:336,left:35,right:410,exit:[172,269]},[
 cityObject('counter',18,85,188,68,'Café-Theke','cafe',[129,169]),
 cityObject('table',297,89,94,49,'Fensterplatz','coffee',[344,155]),
 cityObject('shelf',11,137,23,130),
 cityObject('shelf',398,141,25,137),
 cityObject('table',22,237,105,82),
 cityObject('table',310,238,103,81),
 cityObject('door',172,334,97,47,'Ausgang','map',[220,334])
],[[61,108,25],[192,76,32],[342,94,23],[77,268,22],[364,268,22],[412,217,23]]);
defineCityScene('plaza',{top:148,bottom:336,left:24,right:416,exit:[162,279]},[
 cityObject('house',15,1,199,147,'Buchladen','go-shop',[131,164]),
 cityObject('house2',230,1,202,147,'Café','go-cafe',[331,164]),
 cityObject('fountain',122,150,197,110,'Brunnen','relax',[255,276]),
 cityObject('notice',35,244,63,82,'Tierhilfe-Aushang','petadopt',[114,304]),
 cityObject('tree',0,144,43,157),
 cityObject('tree',397,143,43,159),
 cityObject('door',161,336,118,48,'Stadtkarte','map',[220,338])
],[[105,92,25],[154,92,25],[307,100,24],[357,100,24],[99,273,27]]);
// The fountain's upper spout is visually tall, the lower stone basin is the obstacle.
WORLD.plaza.objects.find(o=>o.type==='fountain').footprint=[122,185,197,75];
defineCityScene('clinic',{top:151,bottom:310,left:42,right:395,exit:[176,265]},[
 cityObject('counter',42,78,115,82,'Empfang','clinicCheck',[161,181]),
 cityObject('table',188,95,84,62,'Sprechzimmer','clinicCheck',[229,179]),
 cityObject('bed',343,80,56,81),
 cityObject('sofa',23,163,75,120,'Wartebereich','clinicWait',[119,228]),
 cityObject('shelf',387,173,35,111),
 cityObject('door',176,303,89,80,'Ausgang','map',[220,334])
],[],[220,334]);
defineCityScene('nursery',{top:190,bottom:329,left:43,right:399},[
 cityObject('bed',59,142,101,93,'Wiege','nurseryCare',[181,239]),
 cityObject('counter',323,174,88,103,'Wickelkommode','nurseryCare',[301,268]),
 cityObject('sofa',11,226,101,111,'Sessel','nurseryDecor',[133,308]),
 cityObject('door',179,329,82,43,'Ins Cottage','nurseryExit',[220,324])
],[],[220,318]);
defineCityScene('school',{top:140,bottom:286,left:32,right:408,exit:[176,265]},[
 cityObject('counter',177,62,86,72,'Lehrerpult','schoolTeacher',[220,158]),
 cityObject('shelf',20,112,54,102,'Schulbibliothek','schoolBooks',[94,207]),
 cityObject('table',328,125,83,87,'Klassentische','schoolTeacher',[300,224]),
 cityObject('door',176,333,89,42,'Ausgang','map',[220,334]),
 cityObject('notice',332,248,45,35,'Abholbereich','schoolPickup',[293,273])
],[],[220,334]);


defineCityScene('manor',{top:177,bottom:306,left:42,right:401,exit:[176,265]},[
 cityObject('sofa',25,136,97,80,'Salon','socManor',[139,215]),cityObject('table',328,125,70,62),cityObject('door',176,310,89,75,'Ausgang','map',[220,334])
],[[215,123,30]]);
defineCityScene('lounge',{top:161,bottom:262,left:70,right:365,exit:[176,265]},[
 cityObject('counter',29,80,132,71,'Bar','socLounge',[150,176]),cityObject('sofa',18,155,59,101),cityObject('sofa',362,155,58,101),cityObject('door',176,300,89,84,'Ausgang','map',[220,334])
],[[215,89,30]]);
defineCityScene('market',{top:155,bottom:227,left:105,right:347,exit:[176,265]},[
 cityObject('shelf',42,91,72,142),cityObject('counter',276,96,116,68,'Einkauf','socMarket',[255,181]),cityObject('door',176,261,89,110,'Ausgang','map',[220,334])
],[],[220,334]);
defineCityScene('residential',{top:175,bottom:287,left:42,right:398,exit:[176,265]},[
 cityObject('sofa',33,139,92,101),cityObject('table',309,132,81,75,'Besuch','socPrivate',[288,217]),cityObject('door',176,300,89,83,'Ausgang','map',[220,334])
],[[62,150,26]]);


defineCityScene('salon',{top:174,bottom:289,left:65,right:375,exit:[176,265]},[cityObject('counter',285,88,100,75,'Beauty Studio','salonOpen',[265,200]),cityObject('door',176,300,89,80,'Ausgang','map',[220,334])],[],[220,334]);
