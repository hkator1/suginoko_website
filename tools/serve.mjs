// Tiny static server for dist/ (clean URLs, Japanese paths). usage: node tools/serve.mjs [port]
import http from 'http'; import fs from 'fs'; import path from 'path';
const root=path.resolve('dist'), port=+process.argv[2]||8766;
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
export function serve(p=port){return new Promise(r=>{const s=http.createServer((q,res)=>{
  let u=decodeURIComponent(q.url.split('?')[0]); let f=path.join(root,u); if(!f.startsWith(root)){res.writeHead(403);return res.end()}
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory()) f=path.join(f,'index.html');
  if(!fs.existsSync(f)){res.writeHead(404,{'content-type':'text/html'});return res.end('404')}
  res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res);
}).listen(p,()=>r(s));});}
if(import.meta.url===`file://${process.argv[1]}`){await serve(); console.log('http://localhost:'+port);}
