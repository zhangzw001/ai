const fs = require('fs'), path = require('path');
const root=__dirname, read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sources=JSON.parse(read('src/manifest.json'));
const script=sources.map(f=>read('src/'+f)).join('');
const html=read('src/shell.html').replace('@@SCRIPT@@',()=>script).replace(/@@ASSET:(image-\d+\.webp)@@/g,(_,name)=>'data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',name)).toString('base64'));
if(/@@(?:SCRIPT|ASSET:)/.test(html))throw Error('unresolved placeholder');
fs.writeFileSync(path.join(root,'index.html'),html);
console.log('Built index.html ('+Buffer.byteLength(html)+' bytes)');
