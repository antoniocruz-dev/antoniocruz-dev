// Uso: node render.js   (gera PNGs, SVG, MP4 e GIF em ../)  — requer playwright e ffmpeg
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os'),cp=require('child_process');
const out=path.resolve(__dirname,'..'),url=f=>'file://'+path.resolve(__dirname,f);
const FPS=30,DUR=5;
(async()=>{
 const b=await chromium.launch();
 // PNGs estáticos em alta definição (2x)
 let p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});
 await p.goto(url('logo.html')+'?t=3.2');await p.evaluate(()=>window.ready);
 await p.screenshot({path:`${out}/logo-wolf-softwares-perfil-2160.png`});
 p=await b.newPage({viewport:{width:2400,height:800},deviceScaleFactor:2});
 await p.goto(url('lockup-pronto.html'));await p.evaluate(()=>window.ready);
 await p.screenshot({path:`${out}/logo-wolf-softwares-horizontal-transparente.png`,omitBackground:true});
 p=await b.newPage({viewport:{width:1000,height:1000},deviceScaleFactor:2});
 await p.goto(url('lockup-pronto.html')+'?mode=symbol');await p.evaluate(()=>window.ready);
 await p.screenshot({path:`${out}/simbolo-lobo-transparente.png`,omitBackground:true});
 // SVG do símbolo
 const sym=JSON.parse(fs.readFileSync(path.join(__dirname,'wolf-symbol.json')));const [x,y,w,h]=sym.bbox;
 fs.writeFileSync(`${out}/simbolo-lobo.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}"><defs><clipPath id="c"><path d="${sym.sil}"/></clipPath></defs><g clip-path="url(#c)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0a1736"/>${sym.polys}</g></svg>`);
 // Vídeos
 for(const [mode,H,name] of [['square',1080,'logo-animada-1080x1080'],['story',1920,'logo-animada-story-1080x1920']]){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'wolf-'));
  const pg=await b.newPage({viewport:{width:1080,height:H}});
  await pg.goto(url('logo.html')+`?mode=${mode}&cap=1`);await pg.evaluate(()=>window.ready);
  for(let i=0;i<FPS*DUR;i++){await pg.evaluate(t=>window.setT(t),i/FPS);await pg.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`})}
  cp.execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.png -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -movflags +faststart ${out}/${name}.mp4`);
  if(mode==='square')cp.execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.png -vf "fps=15,scale=540:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4" -loop 0 ${out}/logo-animada-preview.gif`);
  fs.rmSync(dir,{recursive:true});await pg.close();
 }
 await b.close();
})();
