/* No build dependencies. Source order is explicit to keep file:// support. */
const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const core='catalogue grammar math mesh petals flowers foliage arrange paper ornaments compose register florist garden fronds design arrangement materials jewellery illumination collections'.split(' ');
const app='renderer settings camera sharing gift interface main'.split(' ');
const bundle=parts=>parts.map(n=>'\n// ---- '+n+' ----\n'+read('src/'+n+'.js')).join('\n');
function build(dir='dist'){
 fs.mkdirSync(dir,{recursive:true});
 let html=read('src/template.html').replace('/* CSS */',()=>read('src/style.css')).replace('/* JS */',()=>"'use strict';\n(()=>{\nconst thumbs="+read('src/thumbs.json')+';\n'+bundle(core.concat(app))+'\n})();');
 for(let file of ['index.html','ANTHOS_V0.1.html'])fs.writeFileSync(path.join(dir,file),html);
}
module.exports={build,bundle,core};
if(require.main===module) build(process.argv[2]);
