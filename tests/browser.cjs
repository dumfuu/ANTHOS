const pw=require('playwright');
module.exports=async (type=process.env.BROWSER||'chrome')=>type==='webkit'?pw.webkit.launch():pw.chromium.launch({
 channel:type,headless:true,args:['--enable-unsafe-swiftshader','--no-first-run','--disable-crash-reporter']
});
