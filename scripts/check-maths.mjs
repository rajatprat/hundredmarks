import assert from'node:assert/strict';
import{readFile,readdir}from'node:fs/promises';
import{parseHTML}from'linkedom';
import{mathsTex}from'./maths-tex.mjs';
const base=new URL('../',import.meta.url);
const{document}=parseHTML('<html></html>');
const q=mathsTex('x = <span class="fr"><span>−b ± <span class="sq">√<span>b² − 4ac</span></span></span><span>2a</span></span>',document)[0];
assert.equal(q,String.raw`x = \frac{-b \pm  \sqrt{b^{2} - 4ac}}{2a}`);
assert.equal(mathsTex('<span class="sq">√<span>(x₂ − x₁)² + (y₂ − y₁)²</span></span>',document)[0],String.raw`\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}`);
assert.equal(mathsTex('x = (−b ± √(b² − 4ac))/2a',document)[0],String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`);
const chapters=JSON.parse(await readFile(new URL('content/maths-chapters.json',base),'utf8'));
assert.deepEqual(chapters.map(c=>c[0]),Array.from({length:14},(_,i)=>i+1));let count=0;
for(const[num,slug]of chapters){const dir=new URL('site/cbse/class-10/maths/'+slug+'/',base);for(const entry of await readdir(dir,{withFileTypes:true})){const file=new URL(entry.name+(entry.isDirectory()?'/index.html':''),dir);const{document:d}=parseHTML(await readFile(file,'utf8'));assert.equal(d.querySelectorAll('.fr,.sq,.katex-error').length,0,file.pathname);assert(d.querySelector('article[data-equation-kind="maths"]'));assert(d.querySelector('link[rel="canonical"]').href.includes('/cbse/class-10/maths/'+slug));count++;}}
console.log('PASS:',chapters.length,'Maths chapters,',count,'pages and grouped fractions/radicals');
