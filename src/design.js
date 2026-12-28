// V1 is declarative. Saving only overrides keeps links portable. All colours are sRGB.
const copy=o=>JSON.parse(JSON.stringify(o));
function fresh(){return crypto.getRandomValues(new Uint32Array(1))[0]}
const blank=(seed=fresh())=>({v:1,seed,groups:[],wraps:[],ties:[],settings:{},light:{},gift:{}});
const arrangements={spacing:[65,153,100],size:[55,158,100],height:[60,149,100],tilt:[0,155,100],variation:[0,100,37],randomness:[0,100,57]};
const placements=['Auto','Even','Centre','Perimeter','Clustered','Unrestricted'];
const folds=['Classic cone','Korean folded','Full length','Asymmetrical','Minimal','Ruffled'];
const sheets=papers.concat('Champagne foil','Silk satin','Gossamer fibre','Embossed linen','Iridescent veil');
const ribbons={...Object.fromEntries(Object.entries(trims).map(([k,v])=>[k,v[0]])),W:'Wide satin',O:'Organza bow',D:'Wax seal',F:'Fairy lights',M:'Mini lantern',J:'Crystal drop',V:'Velvet rosette',G:'Luminous thread'};
const pigments=Object.values(inks).concat([['Champagne','f3ce92'],['Dusty mauve','967286'],['Silver white','eeedf5'],['Heather','9271aa'],['Midnight','242241'],['Seafoam','8acfc1'],['Rosewood','77394b']]);
const frames=palette('Antique gold:c89646|Silver:bfcbd8|Black:272233|Bronze:9d563a');
const glints=palette('Amber:ffac37|Warm white:ffdfac|Cool white:ecf7ff|Blue:4e9aff|Lavender:c194ff|Pink:ff6caa|Emerald:49f69a');
const layers={height:[45,136,100],width:[63,151,100],coverage:[10,122,76],folds:[3,24,9],depth:[0,100,45],asymmetry:[0,100,22],tightness:[0,100,58],edge:[0,100,25],randomness:[0,100,49]};
const trimRanges={size:[45,165,100],width:[34,195,100],position:[-100,100,0],loops:[1,5,2],tails:[15,188,100],thickness:[30,200,100],length:[20,199,100],density:[6,44,22],brightness:[0,200,100]};
const skyModes=['Daylight','Golden glow','Moonlight','Midnight'];
const skies=[
 {ambient:100,color:'fffaf4',power:100,direction:-38},
 {ambient:88,color:'ffb56e',power:136,direction:-59},
 {ambient:49,color:'a7c8ff',power:103,direction:46},
 {ambient:17,color:'929bff',power:51,direction:-66}];
const lightRanges={ambient:[0,160,100],power:[0,200,100],direction:[-180,180,-38],bloom:[0,200,85]};
const options={backdrop:['Starfield','Dark','Gradient','Custom'],effect:['Classic','Gradual','Enchanted'],particles:['None','Stars','Petals','Sparkles','Fireflies'],motion:['Static','Pulse','Twinkle'],box:['Classic','Pinstripe','Constellation'],finish:['Matte','Metallic','Satin'],pattern:['Scallop','Diamond','Double'],animation:['Steady','Flicker','Pulse','Twinkle']};
const isHex=s=>typeof s==='string'&&/^[0-9a-f]{6}$/i.test(s);
const whole=(a,b)=>v=>Number.isInteger(v)&&v>=a&&v<=b;
const one=list=>v=>list.includes(v);
const credentialLike=value=>/(?:github_pat_|gh[pousr]_)[a-zA-Z0-9_]{12,}/.test(value);
const string=n=>s=>typeof s==='string'&&!credentialLike(s)&&s.length<=n&&!/[\x00-\x08\x0b-\x1f\x7f]/.test(s);
const bool=v=>typeof v==='boolean',seedTest=whole(0,4294967295);
const limits=o=>Object.fromEntries(Object.entries(o).map(([k,[a,b]])=>[k,whole(a,b)]));
const lightSchema={...limits(lightRanges),mode:one(skyModes),color:isHex};
const itemSchema={
 groups:{id:one(Object.keys(plants)),n:whole(1,100),place:one(placements),...limits(arrangements)},
 wraps:{id:one(sheets.slice(1).map((_,i)=>'W'+(i+1))),inner:isHex,finish:one(options.finish),lining:one(options.finish),shape:one(folds),hidden:bool,...limits(layers)},
 ties:{id:one(Object.keys(ribbons).map(x=>'T'+x)),glow:isHex,animation:one(options.animation),pattern:one(options.pattern),text:string(28),...limits(trimRanges)}
};
const giftSchema={box:one(options.box),paper:isHex,silk:isHex,to:string(66),note:string(550),effect:one(options.effect),backdrop:one(options.backdrop),background:isHex,particles:one(options.particles),motion:one(options.motion),card:bool,light:l=>fields(l,lightSchema)};
function fields(obj,schema){
 return !!obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.entries(obj).every(([k,v])=>Object.hasOwn(schema,k)&&schema[k](v));
}
function counts(d){
 const sums=[0,0];for(let g of d.groups)sums[plants[g.id].green?1:0]+=g.n;
 return sums;
}
function validate(d){
 const check=(v,s='Invalid or unsupported ANTHOS design.')=>{if(!v)throw Error(s)};
 check(fields(d,{v:v=>v===1,seed:seedTest,legacy:string(2048),settings:v=>fields(v,{...limits(arrangements),style:one(Object.keys(styles))}),groups:Array.isArray,wraps:Array.isArray,ties:Array.isArray,light:v=>fields(v,lightSchema),gift:v=>fields(v,giftSchema)}));
 check(Object.keys(blank(0)).every(k=>Object.hasOwn(d,k)));
 check(d.groups.length<=150&&d.wraps.length<=5&&d.ties.length<=16,'Use up to 150 groups, five layers and 16 accessories.');
 for(let key in itemSchema){
  const schema={...itemSchema[key],seed:seedTest,c:isHex};
  for(const x of d[key])check(fields(x,schema)&&seedTest(x.seed)&&isHex(x.c)&&schema.id(x.id)&&(key!=='groups'||schema.n(x.n)));
 }
 const [n,g]=counts(d);check(n<=100&&g<=50,'Allow up to 100 flowers and 50 foliage stems.');
 if(d.legacy!==undefined){
  const old=migrate(parse(d.legacy));
  check(old.seed===d.seed&&old.settings.style===d.settings.style&&['groups','wraps','ties'].every(k=>old[k].length===d[k].length&&old[k].every((a,i)=>Object.keys(a).every(field=>a[field]===d[k][i][field]))),'Inconsistent V0.1 recipe.');
 }
 return d;
}
const assetType=id=>id[0]==='W'?'wraps':id[0]==='T'?'ties':'groups';
function assetName(id){return plants[id]?.name|| (id[0]==='W'?sheets[+id.slice(1)]:ribbons[id[1]])}
function colorsFor(id){return plants[id]?.palette||(id==='TM'?frames:['TF','TG'].includes(id)?glints:pigments)}
function item(id,c=colorsFor(id)[0][1],seed=fresh()){
 const a={id,c,seed};
 if(plants[id])a.n=1;
 if(id[0]==='W'){
  const i=+id.slice(1);a.inner=c;a.shape=i===5?'Korean folded':i===4?'Ruffled':'Classic cone';
  a.finish=i===9?'Metallic':[10,13].includes(i)?'Satin':'Matte';a.lining=a.finish;
 }
 return a;
}
function migrate(spec){
 const d=blank(spec.seed);
 d.legacy=spec.code;d.settings.style=spec.style;
 d.groups=spec.entries.map(({n,id,v},i)=>({...item(id,plants[id].palette[v-1][1],hash(spec.seed+':'+i)),n}));
 d.wraps=spec.wraps.map((x,i)=>item('W'+x.type,inks[x.ink][1],hash('w'+i+spec.seed)));
 d.ties=spec.ties.map((x,i)=>item('T'+x.type,inks[x.ink][1],hash('t'+i+spec.seed)));
 if(spec.note)d.gift.note=spec.note;
 return d;
}
function lightFor(d,gift=false){
 const o=gift&&d.gift.light?d.gift.light:d.light;
 return {mode:'Daylight',bloom:85,...skies[max(0,skyModes.indexOf(o.mode))],...o};
}
function retune(x,defs){for(const k in defs)delete x[k]}
function shuffle(d,key='groups',i=-1){
 if(key==='groups'&&i===-1)d.seed=fresh();
 else for(let [j,a] of d[key].entries())if(i<0||i===j)a.seed=fresh();
}
function accent(d){return d.groups[0]?.c||'deb681'}
