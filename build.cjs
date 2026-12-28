/* No build dependencies. Source order is explicit to keep file:// support. */
const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const core='catalogue grammar math mesh petals flowers foliage arrange paper ornaments compose register florist garden fronds design arrangement materials jewellery illumination collections serialization'.split(' ');
const app='renderer settings camera sharing gift interface widgets library inspector studio album publishing publisher-device send main'.split(' ');
const bundle=parts=>parts.map(n=>'\n// ---- '+n+' ----\n'+read('src/'+n+'.js')).join('\n');
function build(dir='dist'){
 fs.mkdirSync(dir,{recursive:true});
 let html=read('src/template.html').replace('/* CSS */',()=>read('src/style.css')+'\n'+read('src/studio.css')+'\n'+read('src/occasion.css')).replace('/* JS */',()=>"'use strict';\n(()=>{\nconst thumbs="+read('src/thumbs.json')+';\n'+bundle(core.concat(app))+'\n})();');
 const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
 const digest=require('node:crypto').createHash('sha256').update(script).digest('base64');
 html=html.replace('SCRIPT_DIGEST',digest);
 for(let file of ['index.html','ANTHOS_V1.0.html'])fs.writeFileSync(path.join(dir,file),html);
}
module.exports={build,bundle,core};
if(require.main===module) build(process.argv[2]);
