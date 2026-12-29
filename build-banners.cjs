const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const os = require('node:os');
const out = path.join(__dirname,'ben-waseem-banners');
const assets = path.join(out,'assets');
fs.mkdirSync(assets,{recursive:true});
const downloads = 'C:/Users/YoussefHussein/Downloads/';
const items = [
  ['welcome','أهلاً بك في عالم بن وسيم','videoframe_73.png','#160e0a','#b87835','50% 48%'],
  ['shop','تسوق قهوتك المفضلة من بن وسيم','fb40ce1d677f1f5bb98711171c1465ff.jpg','#29170e','#cb8649','50% 52%'],
  ['branches','زور فروع بن وسيم اليوم','60972c68f511e7469e27c33da8a1b4fb.jpg','#21160e','#ce9552','50% 64%'],
  ['quality','جودة القهوة تبدأ من الحبة','videoframe_1460.png','#100e0b','#b58b51','50% 44%'],
  ['reviews','قيّم تجربتك في فروع بن وسيم','64d331ce36ef3367f54428f748614e6a.jpg','#eee4d4','#88613c','50% 75%']
];
for(const [id, ,file] of items) fs.copyFileSync(downloads+file,path.join(assets,id+path.extname(file)));
// Remove embedded metadata from the display copy while preserving the original artwork.
const logo = fs.readFileSync(path.join(__dirname,'logo.svg'),'utf8').replace(/<metadata[\s\S]*?<\/metadata>/g,'');
fs.writeFileSync(path.join(assets,'logo.svg'),logo);
function page(item,mobile){
  const [id,title,file,bg,accent,pos]=item;
  const light=id==='reviews';
  const img=id+path.extname(file);
  return `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>
  *{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden}
  body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:${bg};color:${light?'#382418':'#f7eddf'}}
  .canvas{position:relative;width:100vw;height:100vh;overflow:hidden;isolation:isolate}
  .art{position:absolute;overflow:hidden;left:0;top:0;width:59%;height:100%;z-index:-2}
  .blur{position:absolute;inset:-30px;background:url('${img}') ${pos}/cover;filter:blur(32px) brightness(.63)}
  .photo{position:absolute;height:112%;width:auto;left:50%;top:-6%;transform:translateX(-50%);object-fit:contain;object-position:center;mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
  .art:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,${bg}66 0%,transparent 18%,transparent 67%,${bg} 100%)}
  .shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,transparent 40%,${bg} 63%)}
  .copy{position:absolute;right:6.3%;top:50%;transform:translateY(-50%);width:42%;text-align:right}
  .logo{width:94px;height:94px;background:#f5ebdd;border-radius:50%;display:grid;place-items:center;padding:9px;margin-bottom:35px;box-shadow:0 0 0 1px ${accent}66}
  .logo img{width:100%;height:100%;object-fit:contain}
  .rule{display:flex;align-items:center;gap:12px;margin-bottom:18px;color:${accent}}
  .rule:before{content:"";height:2px;width:54px;background:currentColor}
  .rule:after{content:"";width:7px;height:7px;border:1px solid currentColor;transform:rotate(45deg)}
  h1{font-size:78px;line-height:1.36;font-weight:650;letter-spacing:0;margin:0;max-width:800px;text-wrap:balance}
  .edge{position:absolute;right:2.2%;top:8%;bottom:8%;width:1px;background:${accent}55}
  ${mobile?`
  .art{width:100%;height:70%;top:auto;bottom:0}
  .blur{display:none}.photo{width:100%;height:100%;left:0;transform:none;mask-image:none;top:0;object-fit:cover;object-position:${pos}}
  .art:after{background:linear-gradient(180deg,${bg} 0%,${bg}77 10%,transparent 28%,transparent 85%,${bg}55 100%)}
  .shade{background:linear-gradient(180deg,${bg} 0%,${bg} 25%,${bg}44 40%,transparent 57%)}
  .copy{right:7%;left:7%;top:5%;transform:none;width:auto}
  .logo{width:76px;height:76px;padding:7px;margin-bottom:24px}
  .rule{margin-bottom:12px}.rule:before{width:38px}
  h1{font-size:56px;line-height:1.3;max-width:640px;text-wrap:initial}
  .edge{display:none}
  `:''}
  </style><div class="canvas"><div class="art"><div class="blur"></div><img class="photo" src="${img}"></div><div class="shade"></div><div class="edge"></div><section class="copy"><div class="logo"><img src="logo.svg"></div><div class="rule"></div><h1>${title}</h1></section></div></html>`;
}
for(const item of items) for(const mobile of [false,true]) fs.writeFileSync(path.join(assets,item[0]+(mobile?'-mobile':'-desktop')+'.html'),page(item,mobile));
const {spawnSync}=require('node:child_process');
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
for(const item of items)for(const mobile of [false,true]){
 const name=item[0]+(mobile?'-mobile':'-desktop');
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'bw-render-'));
 const result=spawnSync(chrome,['--headless=new','--no-sandbox','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+profile,'--screenshot='+path.join(out,name+'.png'),'--window-size='+(mobile?'750,920':'1920,720'),pathToFileURL(path.join(assets,name+'.html')).href],{windowsHide:true,encoding:'utf8',timeout:30000});
 if(!fs.existsSync(path.join(out,name+'.png')))throw Error(result.stderr||'Render failed');
 console.log(name);
}
