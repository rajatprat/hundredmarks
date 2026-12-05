import {readFile,writeFile,readdir,mkdir,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {parseHTML} from 'linkedom';
import {chemistryTex} from './chemistry-tex.mjs';
const require=createRequire(import.meta.url),katex=require('katex');require('katex/contrib/mhchem');
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),site=path.join(base,'site');
const vendor=path.join(site,'assets/katex');await mkdir(path.join(vendor,'fonts'),{recursive:true});
for(const name of ['katex.min.js','katex.min.css'])await copyFile(path.join(base,'node_modules/katex/dist',name),path.join(vendor,name));
await copyFile(path.join(base,'node_modules/katex/dist/contrib/mhchem.min.js'),path.join(vendor,'mhchem.min.js'));
await copyFile(path.join(base,'node_modules/katex/LICENSE'),path.join(vendor,'LICENSE.txt'));
for(const name of await readdir(path.join(base,'node_modules/katex/dist/fonts')))if(name.endsWith('.woff2'))await copyFile(path.join(base,'node_modules/katex/dist/fonts',name),path.join(vendor,'fonts',name));
// Modern browsers use woff2; avoid broken fallback requests and ship just that format.
const css=await readFile(path.join(vendor,'katex.min.css'),'utf8');await writeFile(path.join(vendor,'katex.min.css'),css.replace(/,url\([^)]*\) format\("(?:woff|truetype)"\)/g,''));
await copyFile(path.join(base,'scripts/chemistry-tex.mjs'),path.join(site,'assets/chemistry-tex.mjs'));
await writeFile(path.join(site,'assets/equations.mjs'),`import {chemistryTex} from '/assets/chemistry-tex.mjs';
const selector='.eq,.big-eq,.bal-f,.bal-op';
function render(el){if(!el.textContent.trim()||el.querySelector('.katex')||el.querySelector('button,input,svg'))return;const lines=chemistryTex(el.innerHTML,document);const fragments=lines.map(tex=>{const span=document.createElement('span');span.className='math-line';katex.render(tex,span,{throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'});return span});el.replaceChildren(...fragments)}
const observer=new MutationObserver(records=>{const targets=new Set();for(const record of records){const parent=record.target.nodeType===1?record.target:record.target.parentElement;const nearest=parent?.closest(selector);if(nearest)targets.add(nearest);for(const node of record.addedNodes)if(node.nodeType===1){if(node.matches(selector))targets.add(node);node.querySelectorAll(selector).forEach(el=>targets.add(el))}}for(const el of targets)render(el)});
document.querySelectorAll(selector).forEach(render);observer.observe(document.querySelector('article'),{subtree:true,childList:true,characterData:true});`);
let count=0,pages=0;
async function process(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const filename=path.join(dir,entry.name);if(entry.isDirectory()){await process(filename);continue}if(!filename.endsWith('.html'))continue;let html=await readFile(filename,'utf8');if(!html.includes('<article>'))continue;
 const {document}=parseHTML(html);const candidates=[...document.querySelectorAll('.eq,.big-eq')];
 for(const cell of document.querySelectorAll('article td'))if(/[→⇌↔]/.test(cell.textContent)&&!cell.querySelector('.eq,.big-eq,button,input,svg,a'))candidates.push(cell);
 for(const el of candidates){if(!el.textContent.trim()||el.querySelector('.katex,button,input,svg'))continue;const lines=chemistryTex(el.innerHTML,document);el.innerHTML=lines.map(tex=>'<span class="math-line">'+katex.renderToString(tex,{throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'})+'</span>').join('');el.classList.add('typeset-equation');count++}
 const head=document.querySelector('head');head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="/assets/katex/katex.min.css"><link rel="stylesheet" href="/assets/equations.css"><script defer src="/assets/katex/katex.min.js"></script><script defer src="/assets/katex/mhchem.min.js"></script><script type="module" src="/assets/equations.mjs"></script>');
 await writeFile(filename,'<!DOCTYPE html>\n'+document.documentElement.outerHTML);pages++;
}}
await writeFile(path.join(site,'assets/equations.css'),'.eq,.big-eq{font-family:inherit;font-size:1.05rem!important;font-weight:400;overflow-x:auto;padding:16px;max-width:100%;text-align:left}.math-line{display:block;width:max-content;min-width:0;max-width:none;padding:5px 0}.math-line .katex{font-size:1.12em}.bal-f .math-line,.bal-op .math-line{display:inline-block;padding:0}.typeset-equation{overflow-x:auto}.wrap article table{display:block;max-width:100%;overflow-x:auto}.katex .mord.text{font-family:inherit}td.typeset-equation .math-line{white-space:nowrap}@media(max-width:650px){.eq,.big-eq{font-size:1rem!important}.math-line .katex{font-size:1.05em}}');
await process(path.join(site,'cbse'));console.log('KaTeX: rendered',count,'equation blocks/table cells across',pages,'lesson and chapter pages; local fonts and live-widget renderer installed.');
