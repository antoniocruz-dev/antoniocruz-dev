// Uso: node render.js  → gera ../banner-roadmap-1080x1350.png e ../banner-roadmap-2160x2700.png
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();
 for(const [s,name] of [[1,'1080x1350'],[2,'2160x2700']]){
  const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:s});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('file://'+path.resolve(__dirname,'banner.html'));await p.evaluate(()=>window.ready);
  await p.screenshot({path:path.resolve(__dirname,'..',`banner-roadmap-${name}.png`)});
 }
 await b.close()})();
