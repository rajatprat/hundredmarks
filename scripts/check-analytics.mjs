import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('../site/assets/analytics.js',import.meta.url),'utf8');
for(const hostname of ['hundredmarks.com','www.hundredmarks.com','localhost','hundredmarks-class10-science.rajat175.chatgpt.site']){
 const scripts=[];const context={location:{hostname},document:{createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}}};context.window=context;vm.createContext(context);vm.runInContext(source,context);vm.runInContext(source,context);
 const production=hostname==='hundredmarks.com'||hostname==='www.hundredmarks.com';
 assert.equal(scripts.length,production?1:0,hostname);
 const configs=(context.dataLayer||[]).filter(e=>e[0]==='config');assert.equal(configs.length,production?1:0,hostname);
 if(production)assert.equal(configs[0][1],'G-9M25DZ6L5F');
}
const routes=JSON.parse(await readFile(new URL('../routes.json',import.meta.url),'utf8'));
for(const url of Object.keys(routes.pages)){
 const path='../site/'+(url==='/'?'index.html':url.slice(1)+'/index.html');const html=await readFile(new URL(path,import.meta.url),'utf8');assert.equal((html.match(/src="\/assets\/analytics\.js(?:\?[^"\s]*)?"/g)||[]).length,1,url);
}
console.log('PASS: Analytics on all '+Object.keys(routes.pages).length+' pages, production-only collection and duplicate-load protection');
