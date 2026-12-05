import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../dist/server/index.js',import.meta.url),'utf8');
const worker=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default;
const routes=JSON.parse(await readFile(new URL('../routes.json',import.meta.url),'utf8'));
let links=0;const titles=new Set();
for(const [url,meta]of Object.entries(routes.pages)){
 const r=await worker.fetch(new Request('https://hundredmarks.com'+url));assert.equal(r.status,200,url);const html=await r.text();
 assert(html.includes('href="https://hundredmarks.com'+url+'"'),'canonical '+url);
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];assert(title?.includes('hundredmarks'),'branding '+url);assert(!titles.has(title),'duplicate title '+url);titles.add(title);
 assert(!html.includes('https://hundredmarks.com/class-10-science'),'legacy canonical '+url);
 for(const match of html.matchAll(/(?:href|src)="([^"]*)"/g)){
  const raw=match[1];if(!raw||raw.startsWith('#')||raw.startsWith('data:'))continue;const resolved=new URL(raw,'https://hundredmarks.com'+url);if(resolved.origin!=='https://hundredmarks.com')continue;const dest=resolved.pathname;const target=await worker.fetch(new Request('https://hundredmarks.com'+dest));assert.equal(target.status,200,'internal link '+url+' to '+dest);links++;
 }
}
for(const[old,dest]of Object.entries(routes.redirects)){
 const r=await worker.fetch(new Request('https://hundredmarks.com'+old+'?source=test'));assert.equal(r.status,301,old);assert.equal(r.headers.get('location'),dest+'?source=test');assert.equal((await worker.fetch(new Request('https://hundredmarks.com'+dest))).status,200);
}
assert.equal((await worker.fetch(new Request('https://hundredmarks.com/nonexistent'))).status,404);
assert.equal((await worker.fetch(new Request('https://hundredmarks.com/',{method:'HEAD'}))).status,200);
assert.equal((await worker.fetch(new Request('https://hundredmarks.com/',{method:'POST'}))).status,405);
const sitemap=await(await worker.fetch(new Request('https://hundredmarks.com/sitemap.xml'))).text();assert(!sitemap.includes('/icse'));assert(!sitemap.includes('/class-10-science'));
console.log('PASS:',Object.keys(routes.pages).length,'pages,',links,'internal links,',Object.keys(routes.redirects).length,'301 redirects, canonicals, unique titles, sitemap, 404 and HTTP methods');
