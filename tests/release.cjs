const {spawnSync}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs');
process.chdir(require('node:path').resolve(__dirname,'..'));
const {build}=require('../build.cjs');build();
const raw=fs.readFileSync('dist/index.html');
assert(raw.equals(fs.readFileSync('dist/ANTHOS_V1.0.html')));
if(process.argv.includes('--packaged')){
 assert(raw.equals(fs.readFileSync('index.html')));
 assert(raw.equals(fs.readFileSync('standalone/ANTHOS_V1.0.html')));
}
fs.mkdirSync('proof',{recursive:true});
for(const suite of ['core','flora','design','finishes','codec','bridge','ui','album','interactions','sharing','lighting','publisher','stress']){
 const path='tests/'+suite+(suite==='bridge'?'.mjs':'.cjs');
 const r=spawnSync(process.execPath,[path],{stdio:'inherit'});
 if(r.status!==0)process.exit(r.status||1);
}
console.log('Release checks passed',process.env.BROWSER||'chrome');
