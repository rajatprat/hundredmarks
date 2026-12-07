import assert from'node:assert/strict';
import katex from'katex';
import{readFile,readdir}from'node:fs/promises';
import{parseHTML}from'linkedom';
import{mathsTex,mathsText,renderMathsInline}from'./maths-tex.mjs';
const base=new URL('../',import.meta.url);
const{document}=parseHTML('<html></html>');
const q=mathsTex('x = <span class="fr"><span>−b ± <span class="sq">√<span>b² − 4ac</span></span></span><span>2a</span></span>',document)[0];
assert.equal(q,String.raw`x = \frac{-b \pm  \sqrt{b^{2} - 4ac}}{2a}`);
assert.equal(mathsTex('<span class="sq">√<span>(x₂ − x₁)² + (y₂ − y₁)²</span></span>',document)[0],String.raw`\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}`);
assert.equal(mathsTex('x = (−b ± √(b² − 4ac))/2a',document)[0],String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`);
// Greek numerators must be converted before LaTeX generation, never inside a command.
assert.equal(mathsText('(θ/360) × πr²'),String.raw`(\frac{\theta }{360}) \times  \pi r^{2}`);
assert.equal(mathsText('α/β'),String.raw`\frac{\alpha }{\beta }`);
assert.equal(mathsText('22/7'),String.raw`\frac{22}{7}`);
const inline=document.createElement('div');inline.textContent='12.56/3 and θ/360';renderMathsInline(inline,document,katex);assert.equal(inline.querySelectorAll('mfrac').length,2);assert.equal(inline.querySelector('mfrac').firstElementChild.textContent,'12.56');
const arcPage=await readFile(new URL('site/cbse/class-10/maths/areas-related-to-circles/area-of-sector-and-length-of-arc/index.html',base),'utf8');
const{document:arc}=parseHTML(arcPage);
const thetaRow=[...arc.querySelectorAll('tr')].find(row=>row.firstElementChild?.textContent.trim()==='θ°');
assert(thetaRow,'sector angle formula row');
assert.equal(thetaRow.querySelectorAll('mfrac').length,2,'both sector and arc formulas must use real fractions');
assert(!thetaRow.textContent.includes('fractheta'),'no literal LaTeX command fragments');
const chapters=JSON.parse(await readFile(new URL('content/maths-chapters.json',base),'utf8'));
assert.deepEqual(chapters.map(c=>c[0]),Array.from({length:14},(_,i)=>i+1));let count=0;
for(const[num,slug]of chapters){const dir=new URL('site/cbse/class-10/maths/'+slug+'/',base);for(const entry of await readdir(dir,{withFileTypes:true})){const file=new URL(entry.name+(entry.isDirectory()?'/index.html':''),dir);const{document:d}=parseHTML(await readFile(file,'utf8'));assert.equal(d.querySelectorAll('.fr,.sq,.katex-error').length,0,file.pathname);assert(d.querySelector('article[data-equation-kind="maths"]'));assert(d.querySelector('link[rel="canonical"]').href.includes('/cbse/class-10/maths/'+slug));count++;}}
console.log('PASS:',chapters.length,'Maths chapters,',count,'pages and grouped fractions/radicals');
