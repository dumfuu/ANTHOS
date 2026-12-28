// Stable V0.1 registers. Never reorder or recycle published positions.
// The named pigment is the midtone. Inner and tip tones are derived in petals.js.
const tones={
 White:'fffaf2',Ivory:'fff0d2',Cream:'ffe4a8','Pale pink':'ffc4cf',Blush:'ff9aaa',Pink:'ff719b','Deep pink':'ec3469',
 Red:'dc173c',Burgundy:'9e204e',Peach:'ff9b69',Coral:'ff524f',Orange:'ff741c',Yellow:'ffcd35',
 Lavender:'bc97ee',Purple:'9053d0',Blue:'6a9bfa',Green:'b0d979',Apricot:'ffc27e',
 Plum:'ac518a',Wine:'8b2252',Violet:'6943be',Lilac:'d7b5ff',Periwinkle:'909bff',
 'Silver sage':'8db9a5','Blue gum':'519f9b','Deep teal':'207269','Forest':'226443','Fern':'48943e','Spring':'95c749',
 'Jade':'279260','Laurel':'307a47','Lime':'93c641','Olive':'739449','Grey green':'729a79','Pale sage':'aed193',
 'Silver':'c0d4cf','Frost':'dce4d2','Sea glass':'84b3ad','Emerald':'147353','Moss':'679939','Dark green':'17563d',
 'Apple':'9fc54c','Chartreuse':'c2d964','Straw':'d9b76a','Reed':'7eac44','Bronze':'af7547'
};
const flora={};
function plant(id,name,radius,colors,look){
 flora[id]={id,name,r:radius,colors:colors.split('|'),look,green:id[0]==='X'};
}
plant('AA','Peony',1.04,'White|Pale pink|Deep pink|Coral|Burgundy|Peach|Cream','A deep cup of crimped petals with a ruffled heart.');
plant('AB','Lily',1.16,'White|Pink|Yellow|Orange|Deep pink|Peach','Six swept tepals open around long pollen-tipped filaments.');
plant('AC','Rose',.84,'Red|White|Pink|Blush|Peach|Burgundy|Yellow|Lavender','Broad folded guards shelter a tight spiral.');
plant('AD','Gerbera',.9,'Coral|Pink|Orange|Yellow|Red|White|Deep pink','Two ranks of slender rays surround a dark disc.');
plant('AE','Hydrangea',1.22,'Blue|Pale pink|White|Lavender|Green|Periwinkle','A dome of branching, four-lobed florets.');
plant('AF','Lavender',.29,'Purple|Lavender|Violet|White','A slender spike of staggered buds.');
plant('AG','Daisy',.59,'White|Blush|Yellow|Pink','White or tinted rays frame a raised gold disc.');
plant('AH','Tulip',.66,'Red|Yellow|Pale pink|White|Purple|Orange|Coral','Three inner and three outer petals form an upright cup.');
plant('AI','Sunflower',1.2,'Yellow|Orange|Burgundy|Cream','Pointed rays surround a broad spiral seed head.');
plant('AJ','Carnation',.71,'Pink|White|Red|Peach|Deep pink|Green','A fluted calyx and a tightly serrated crown.');
plant('AK','Orchid',.95,'White|Purple|Pale pink|Yellow|Deep pink','Paired wings and a vivid projecting lip.');
plant('AL',"Baby's breath",.55,'White|Pale pink|Cream','A branching spray with tiny star-shaped flowers.');
plant('AM','Chrysanthemum',.89,'Yellow|White|Pink|Burgundy|Green|Orange','Rows of slim incurving florets.');
plant('AN','Ranunculus',.69,'Peach|White|Pink|Coral|Yellow|Red','Closely nested cups around a small green eye.');
plant('AO','Dahlia',.96,'Burgundy|Pink|Orange|White|Yellow|Coral|Plum','Geometric tiers of rolled, pointed petals.');
plant('AP','Anemone',.81,'White|Red|Purple|Blush|Blue','Broad overlapping petals and an inky center.');
plant('AQ','Iris',.95,'Violet|Blue|White|Yellow|Lilac','Three upright standards and three bearded falls.');
plant('AR','Calla lily',.66,'White|Yellow|Pink|Wine|Orange','A rolled spathe tapers to a single pointed tip.');
plant('AS','Daffodil',.77,'Yellow|White|Cream|Apricot','A flared trumpet sits above six pale lobes.');
plant('AT','Freesia',.64,'White|Yellow|Purple|Pink|Orange','An arched spray of graduated trumpets and buds.');
plant('AU','Lisianthus',.75,'Lilac|White|Pale pink|Purple|Green','Rippling skirts enclose an open golden throat.');
plant('AV','Sweet pea',.61,'Pink|Lilac|White|Deep pink|Blue','Paired wing petals fold under a wavy banner.');
plant('AW','Magnolia',1.09,'Ivory|Pale pink|Deep pink|Cream','Sculpted spoon petals and a prominent central cone.');
plant('AX','Cosmos',.75,'Deep pink|White|Blush|Burgundy|Orange','Eight notched rays form a light, open saucer.');
plant('XA','Eucalyptus',.45,'Silver sage|Blue gum|Deep teal','Pairs of round, silvery leaves climb an arching stem.');
plant('XB','Leatherleaf fern',.47,'Fern|Forest|Spring','Tapered fronds carry rows of folded leaflets.');
plant('XC','Ruscus',.37,'Jade|Laurel|Lime','Pointed blades alternate along a thin branch.');
plant('XD','Olive branches',.4,'Olive|Grey green|Pale sage','Narrow opposing leaves flash pale undersides.');
plant('XE','Dusty miller',.48,'Silver|Frost|Sea glass','Deeply lobed silver leaves form a soft collar.');
plant('XF','Ivy',.44,'Emerald|Moss|Dark green','Three-pointed leaves trail from a bending vine.');
plant('XG','Salal',.52,'Forest|Jade|Apple','Large glossy ovals add a dark frame.');
plant('XH','Asparagus fern',.4,'Spring|Fern|Olive','Fine needles spread from airy side branches.');
plant('XI','Pittosporum',.43,'Laurel|Chartreuse|Pale sage','Rounded leaves form pale-edged rosettes.');
plant('XJ','Decorative grass',.32,'Reed|Straw|Bronze','Narrow blades sweep past the flower heads.');
const inks={
 br:['Brown','b27b4e'], w:['White','fffaf3'], i:['Ivory','f5dfb9'], be:['Beige','d7b494'], k:['Black','34313f'], gy:['Grey','9394a1'],
 p:['Pink','f6a4b6'], bu:['Burgundy','922442'], r:['Red','da2643'], lv:['Lavender','c2a2e9'], pu:['Purple','78499e'],
 b:['Blue','6b90ce'], sg:['Sage green','98b99a'], dg:['Dark green','235746'], pe:['Peach','ffb392'], g:['Gold','edb954'], s:['Silver','c0cbd8']
};
const papers=['No wrapping','Kraft paper','Matte florist paper','Translucent film','Tissue paper','Korean folds','Newsprint','Burlap','Star print'];
const paperNotes=['Bare stems, with or without a tie.','Broad creases with a warm kraft undertone.','Solid color and crisp offset corners.','Clear tinted panels with a bright folded edge.','Fine uneven pleats and soft peaks.','Overlapping double points with contrast lining.','Short columns of printed rules.','Crosswoven bands on a coarse weave.','Small four-point stars on folded paper.'];
const trims={R:['Ribbon','Satin band with two trailing ends'],B:['Bow','Folded silk loops and fishtail ends'],T:['Twine','Three turns of spun cord'],L:['Lace','Scalloped openwork collar'],P:['Pearls','A graduated string of beads'],H:['Heart charm','Faceted enamel pendant'],C:['Gift card','Hanging paper tag with a sprig'],S:['String','Looped cord with a hanging knot']};
const styles={R:['Rounded','A compact dome with an even outer edge.'],N:['Natural','Looser spacing with changes in height and tilt.'],C:['Cascading','A raised back and a longer, trailing front.']};
const examples=[
 ['First light',"2-AC5,2-AC1,2-AC8,2-AH2,1-AP4,3-XC1#37",'Peach, crimson and lavender roses with yellow tulips and an anemone.'],
 ['Velvet evening',"'k2'iB:12-AC1,4-XD2#47",'A dozen red roses, olive branches and an ivory bow.'],
 ['Porcelain',"'i4+p5'wR:7-AA2,2-AA1,3-XA1#26",'Pale peonies with white blooms and silver sage eucalyptus.'],
 ['Moon garden',"'w3'sS:5-AB1,4-XG1@N#72",'White lilies above dark salal, tied with silver string.'],
 ['Provence',"'br1'iT:14-AF1,6-AF2,3-XD3@N#56",'Two lavender shades with olive leaves and kraft paper.'],
 ['After April',"'lv2'wB:5-AH3,4-AS2,3-AT3,3-XA1@N#25",'Pink tulips, white daffodils and purple freesia.'],
 ['Solstice',"'br7'brT:5-AI1,5-AG1,3-XJ2#94",'Sunflowers, white daisies and straw-colored grass.'],
 ['Snowfall',"'gy2'wL+wP:4-AW1,5-AP1,3-AL1,4-XE1#19",'Ivory magnolias and white anemones with pearls and lace.'],
 ['Love letter',"'i4+bu5'pB+gH:5-AA3,6-AC4,3-AL1,4-XA1#24|Always, you.",'Deep pink peonies, blush roses and a gold heart.'],
 ['Blue hour',"'b2'iR:3-AE1,2-AE6,2-AE3,3-XI1#17",'Blue, periwinkle and white hydrangeas with pittosporum.'],
 ['Wayside',"'br6'brT:6-AX1,5-AG1,4-AF2,4-XH1@N#41",'Cosmos, daisies and lavender in printed paper.'],
 ['One for you',"1-AC1#12",'A single red rose with its own folded leaves.'],
 ['Grand salon',"'i4+bu5'gB+iC:8-AA4,9-AC5,6-AO1,4-AE2,4-AB1,8-XA1,5-XB2#58",'Coral peonies, peach roses, dahlias, hydrangeas and lilies.'],
 ['Greenhouse',"'sg2'iL:5-AR1,4-AU2,3-AE5,3-XB1,4-XI3@N#33",'Callas, white lisianthus and green hydrangeas with ferns.'],
 ['Confetti',"'pe8'puR:5-AD1,4-AD4,4-AD7,3-AD6,4-XC3#59",'Four gerbera colors against lime ruscus and star print.'],
 ['Trailing silk',"'i3+sg5'iB+gP:4-AK1,5-AC4,4-AV2,6-XF1,4-XJ1@C#36",'Orchids, blush roses and lilac sweet peas over trailing ivy.']
];
const comparison="4-AA2,4-AC6,3-AG1,4-XF1,3-XA1";
const lessons=[
 ['A single stem','1-AC1','1 is the quantity. AC means rose and 1 selects red.'],
 ['A handful','5-AC1','Change the quantity to 5 for five red roses.'],
 ['Two species','5-AC1,3-AA2','Add three pale pink peonies after the comma.'],
 ['Two rose colors','3-AC1,2-AC2','Three red roses and two white roses share the same species code.'],
 ['Add greenery','3-AC1,2-AC2,4-XA1','The last entry adds four silver sage eucalyptus stems.'],
 ['Fold the paper',"'br1:5-AC1",'Brown (br) kraft (1) surrounds five red roses.'],
 ['Tie a ribbon',"'br1'wR:5-AC1",'A second apostrophe adds a white (w) ribbon (R).'],
 ['Layer two sheets',"'w4+sg2'iB:5-AC1",'White tissue inside sage matte paper, an ivory bow and five red roses.'],
 ['Choose a shape','5-AC1,3-XF1@C#7','Five red roses and three emerald ivy stems cascade. Seed 7 fixes the variation.'],
 ['Write a note','1-AC1|For you, always.','The bar separates a single red rose from the exact note “For you, always.”'],
 ['Send a gift',"'p5'wB+gH:5-AA2,3-XA1@N#9|For Noor",'Pink Korean folds, a white bow and gold heart frame five pale pink peonies and three eucalyptus stems in Natural style, seed 9. The note reads “For Noor”.']
];
