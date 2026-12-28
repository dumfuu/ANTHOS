// Studio examples use the same recipe and layer format as saved designs.
function collection(index){
 const d=blank([3163,782,9923,17856,997,3862][index]);
 const add=(id,color,count=1,opts={})=>{
  const c=typeof color==='number'?colorsFor(id)[color-1][1]:color;
  let arr=d[assetType(id)];
  const a=item(id,c,hash(d.seed+id+arr.length));
  if(plants[id])a.n=count;
  arr.push(Object.assign(a,opts));return a;
 };
 switch(index){
 case 0:
  add('AE',2,2);add('BE',1,3);add('BD',1,3);add('BA',3,3);add('BB',1,3);add('BC',1,4);add('XA',1,4);
  add('W4','f3e4ef',1,{shape:'Ruffled',height:103});
  add('W10','b291cf',1,{shape:'Full length',lining:'Metallic',inner:'f4ce8a',coverage:100});
  add('TW','eed4a4');break;
 case 1:
  add('BF',1,4);add('AC',9,5);add('BD',8,4);add('BA',8,3);add('BB',4,2);add('BC',3,3);add('XD',1,5);
  add('W11','fffbf2');add('W2','996f88',1,{shape:'Asymmetrical',inner:'e2c9d7'});add('TB','9574b6');break;
 case 2:
  add('BA',4,4);add('BD',4,4);add('BD',9,3);add('BC',5,4);add('XC',2,4);
  add('W5','eebccb',1,{inner:'ffe9ed'});add('TW','efedf4');break;
 case 3:
  add('AC',8,4);add('AP',1,3);add('BG',2,1,{place:'Centre'});add('BE',1,2);
  add('XQ',1,6);add('XR',1,3);add('XT',2,3);
  add('W8','34345b',1,{inner:'d6a866',lining:'Metallic'});add('TB','876491');add('TM',1,1,{animation:'Flicker',brightness:104,size:137,position:-24});
  d.light={mode:'Moonlight'};break;
 case 4:
  add('AI',1,5);add('BO',1,8);add('BH',1,4);add('BW',1,2);add('BU',1,4);add('XD',2,4);add('XM',1,4);
  add('W1','bf895e');add('TT','e3c794');add('TC','ffeddb',1,{text:'Sunshine'});d.light={mode:'Golden glow'};d.settings.style='N';break;
 case 5:
  add('AA',1,6);add('AB',2,3);add('AK',1,5);add('BI',1,3);add('XF',1,6);add('XP',1,4);add('TP','efd4a8');d.settings.style='C';break;
 }
 return validate(d);
}
const titles=['Lavender skies','Heirloom rose','Blush letters','The night garden','September sun','Bridal cascade'];
