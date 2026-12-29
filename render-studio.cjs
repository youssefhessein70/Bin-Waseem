const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url');
const out=path.join(__dirname,'ben-waseem-studio');fs.mkdirSync(out,{recursive:true});
for(const kind of ['welcome','shop','branches','quality','reviews'])for(const mobile of [false,true]){
 const url=pathToFileURL(path.join(__dirname,'banner-studio.html')).href+'?kind='+kind+'&mobile='+(mobile?'1':'0');
 const dest=path.join(out,kind+'-'+(mobile?'mobile':'desktop')+'.png');
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'bw-studio-'));
 const r=spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-sandbox','--disable-gpu','--no-first-run','--allow-file-access-from-files','--virtual-time-budget=1500','--user-data-dir='+profile,'--screenshot='+dest,'--window-size='+(mobile?'750,920':'1920,720'),url],{windowsHide:true,timeout:30000,encoding:'utf8'});
 if(!fs.existsSync(dest))throw Error(r.stderr||'Render failed');
 console.log(path.basename(dest));
}
