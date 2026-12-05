import http from 'node:http';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../dist/server/index.js',import.meta.url),'utf8');
const worker=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default;
http.createServer(async(req,res)=>{try{const request=new Request('http://localhost:8873'+req.url,{method:req.method,headers:req.headers});const response=await worker.fetch(request,{},{});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(e){console.error(e);res.writeHead(500);res.end('Preview failed')}}).listen(8873,'127.0.0.1',()=>console.log('Local: http://localhost:8873'));
