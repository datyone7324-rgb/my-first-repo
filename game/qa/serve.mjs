import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2]; const port = +process.argv[3]||8123;
http.createServer((req,res)=>{ let p = decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
 const f=path.join(root,p); fs.readFile(f,(e,d)=>{ if(e){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'content-type': f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'}); res.end(d);});
}).listen(port,()=>console.log('serving',port));
