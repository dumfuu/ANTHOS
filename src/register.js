// Stable botanical IDs. These additions extend only the visual studio's register.
const plants=Object.fromEntries(Object.entries(flora).map(([id,s])=>[id,{...s,palette:s.colors.map(k=>[k,tones[k]])}]));
const relatives=[
 'Paeonia garden peony','Lilium oriental lily','Rosa hybrid tea garden rose','Gerbera jamesonii Transvaal daisy','Hydrangea macrophylla hortensia','Lavandula angustifolia','Bellis perennis marguerite','Tulipa','Helianthus annuus','Dianthus caryophyllus clove pink','Phalaenopsis moth orchid','Gypsophila paniculata babys breath','Chrysanthemum morifolium mum','Ranunculus asiaticus Persian buttercup','Dahlia pinnata','Anemone coronaria windflower','Iris germanica bearded','Zantedeschia arum','Narcissus trumpet','Freesia refracta','Eustoma prairie gentian','Lathyrus odoratus','Magnolia grandiflora','Cosmos bipinnatus Mexican aster',
 'Eucalyptus cinerea silver dollar','Rumohra adiantiformis fern','Ruscus aculeatus butcher broom','Olea europaea','Jacobaea maritima silver ragwort','Hedera helix','Gaultheria shallon lemon leaf','Asparagus setaceus plumosa','Pittosporum tobira','Bear grass Xerophyllum'];
Object.values(plants).forEach((p,i)=>{
 p.alias=relatives[i];p.shape=p.green?(['XB','XH'].includes(p.id)?'Fern':'Leafy'):('AA AC AJ AM AN AO AU'.includes(p.id)?'Layered':'AB AK AQ AR AS AW'.includes(p.id)?'Lily-like':'AD AG AI AP AX'.includes(p.id)?'Ray':'AE AH'.includes(p.id)?'Rounded':'AF AT'.includes(p.id)?'Spike':'Filler');
 p.form=p.green?(p.id==='XF'?'Trailing':'Sprig'):'AF AL AT AV'.includes(p.id)?'Spray':'Single';
});
const palette=s=>s.split('|').map(k=>k.includes(':')?k.split(':'):[k,tones[k]]);
plants.AC.palette.push(...palette('Cerise:c74e83|Antique mauve:b79aae'));
plants.AE.palette.push(['Rose pink','cf789d']);
function register(id,name,alias,r,shape,form,colors){
 plants[id]={id,name,alias,r,shape,form,green:id[0]==='X',palette:palette(colors)};
}
register('BA','Alstroemeria','Peruvian lily Lily of the Incas',.91,'Lily-like','Spray','Lilac:b889c6|Orchid pink:d76da8|Deep mauve:85518d|Ivory lime:f4f0de|Yellow:f3d35e|Orange:e99548|Red:c83d4d|Pale lavender:d8c3e7');
register('BB','Stock','Matthiola incana gillyflower',.48,'Spike','Spray','White:f5f4e9|Green ivory:dce4c3|Pastel pink:e6b6cb|Lavender:b79acf|Purple:79519b');
register('BC','Limonium','Caspia statice sea lavender',.66,'Filler','Spray','Dusty lavender:b1a3bb|Silver lilac:cbc4d3|Purple:86619e|White:eae6d8|Pastel pink:ddb3cc');
register('BD','Spray rose','Rosa floribunda sweetheart cluster rose',.92,'Layered','Spray','Ivory:f5eacb|White:f9f7ef|Blush:eabcc7|Pink:d977a0|Peach:e7aa82|Red:c92e43|Yellow:eed15e|Antique mauve:b79aae|Lavender:aa8bc4|Cerise:c74e83');
register('BE','Disbud mum','Chrysanthemum morifolium football chrysanthemum',1.02,'Rounded','Single','Pastel pink:e8b4c1|Rose pink:d47798|Cream:f5f0e4|Green:b5c88a|Yellow:ebc64e');
register('BF','Button mum','Santini spray chrysanthemum pompon',.78,'Rounded','Spray','Dusty pink:c69ab4|Pastel pink:e7b6cc|Mauve:9f79af|White:f3f0df|Lime green:a9c66a|Yellow:e9cb50|Burgundy:a63c64');
register('BG','King protea','Protea cynaroides sugarbush',1.29,'Layered','Single','Fynbos:da4664|Porcelain:f8e4cc|Rouge:9e1b40|Apricot');
register('BH','Poppy','Papaver orientale oriental poppy',.91,'Cup','Single','Vermilion:f44721|Shell:ffccb9|White|Blackberry:703762|Saffron:ffb324');
register('BI','Bleeding heart','Lamprocapnos spectabilis dicentra',.67,'Pendant','Spray','Carmine:e33161|White|Blush|Plum');
register('BJ','Foxglove','Digitalis purpurea fairy bells',.54,'Spike','Spray','Mulberry:c84aa0|Cream|Apricot|Violet');
register('BK','Lotus','Nelumbo nucifera sacred lotus',1.15,'Layered','Single','Dawn:ff95b8|White|Lemon:fee779|Blue');
register('BL','Lupine','Lupinus bluebonnet',.44,'Spike','Spray','Indigo:6140c3|Pearl:e2efff|Raspberry:e34074|Golden:eb9c21');
register('BM','Pincushion','Leucospermum cordifolium protea',.86,'Rounded','Single','Flame:ef531a|Amber:ef9f10|Guava:e9415b');
register('BN','Lily of the valley','Convallaria majalis may bells',.4,'Pendant','Spray','Snow:fffef6|Tea rose:ffb4c7|Ice:badaff');
register('BO','Cornflower','Centaurea cyanus bachelor button',.57,'Ray','Single','Cornflower:4662f4|Plum|Rose:e568a2|Ivory');
register('BP','Passionflower','Passiflora caerulea passion vine',.95,'Ray','Single','Pearl:f6f5e8|Orchid:b887d9|Scarlet:ee3454');
register('BQ','Fuchsia','Fuchsia magellanica lady eardrops',.73,'Pendant','Spray','Ruby:f72962|Chalk:fff4ec|Peach|Violet');
register('BR','Bird of paradise','Strelitzia reginae crane flower',1.01,'Sculptural','Single','Tangerine:ff7616|Alba:fff6ea|Gold:ffbf1b');
register('BS','Cherry blossom','Prunus serrulata sakura',.86,'Filler','Spray','Yoshino:ffdee6|Kanzan:f58fa8|White');
register('BT','Anthurium','Anthurium andraeanum flamingo laceleaf',.91,'Sculptural','Single','Lipstick:e92138|Lime:bcd84a|Blush|Plum|White');
register('BU','Forget-me-not','Myosotis sylvatica',.56,'Filler','Spray','Sky:6cafff|Lilac|Pink|White');
register('BV','Scabiosa','Scabiosa atropurpurea mourning bride',.83,'Ray','Single','Merlot:822247|Periwinkle|White|Pink');
register('BW','Banksia','Banksia integrifolia bottlebrush',.63,'Spike','Single','Honey:e3a02e|Rust:b74931|Lemon:f0d962');
register('BX','Hellebore','Helleborus orientalis Lenten rose',.85,'Cup','Single','Speckled cream:f9dfca|Aubergine:763350|Pistachio:c4d882|Rose:c65374');
register('BY','Dandelion clock','Taraxacum officinale puffball',.74,'Rounded','Single','Feather:fff9e6|Frost|Peach');
register('BZ','Gloriosa','Gloriosa superba flame lily',.93,'Lily-like','Single','Fire:dc1932|Orange|Pink|Lime');
[
 ['Monstera','Monstera deliciosa split leaf','Leafy','Emerald|Moss|Sea glass'],
 ['Mimosa','Acacia dealbata silver wattle','Fern','Silver sage|Olive|Jade'],
 ['Pampas','Cortaderia selloana grass','Plume','Straw|Ivory|Blush'],
 ['Hypericum','Hypericum androsaemum berries','Berry','Red|Burgundy|Cream|Apple'],
 ['Fan palm','Livistona chinensis','Leafy','Dark green|Spring|Bronze'],
 ['Honesty','Lunaria annua silver dollar','Sprig','Frost|Straw|Pale sage'],
 ['Moonfern','luminous vein fern','Fantasy','Mint:69edcf|Moon:b4c8ff|Violet'],
 ['Stardust','star buds','Fantasy','Honey:ffd770|Pink|Blue'],
 ['Crystalleaf','quartz','Fantasy','Ice:87ecff|Lilac|Emerald'],
 ['Nightvine','trailing bells','Fantasy','Blue|Plum|Sea glass'],
 ['Firefly sprig','glowing lights','Fantasy','Lime|Yellow|Coral'],
 ['Aurora','prism grass','Fantasy','Opal:6bdac7|Pink|Periwinkle']
].forEach(([name,alias,shape,colors],i)=>register('X'+String.fromCharCode(75+i),name,alias,.51,shape,i===9?'Trailing':'Sprig',colors));
const wideSprays='AF AT AR AL AH AQ AV BA BB BC BD BF BI BJ BL BN BQ BR BS BU BW'.split(' ');
function botanical(m,id,f,c){
 if(id==='AE')return mophead(m,f,c);
 if(id==='AC'&&samePigment(c,'b79aae'))return antique(m,f,c);
 (blooms[id]||garden[id])(m,f,c);
}
const samePigment=(c,h)=>c.join()===col(h).join();
