import {readFile,writeFile,readdir,mkdir,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {parseHTML} from 'linkedom';
import {chemistryTex} from './chemistry-tex.mjs';
import {physicsTex} from './physics-tex.mjs';
import {mathsTex,renderMathsInline} from './maths-tex.mjs';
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
await copyFile(path.join(base,'scripts/physics-tex.mjs'),path.join(site,'assets/physics-tex.mjs'));
await copyFile(path.join(base,'scripts/maths-tex.mjs'),path.join(site,'assets/maths-tex.mjs'));
await writeFile(path.join(site,'assets/equations.mjs'),`import {chemistryTex} from '/assets/chemistry-tex.mjs';
import {physicsTex} from '/assets/physics-tex.mjs';
import {mathsTex,renderMathsInline} from '/assets/maths-tex.mjs';
const kind=document.querySelector('article')?.dataset.equationKind;
const formatter=kind==='maths'?mathsTex:kind==='physics'?physicsTex:chemistryTex;
const selector='.eq,.big-eq,.bal-f,.bal-op';
function render(el){if(['political science','economics'].includes(kind))return;if(!el.textContent.trim()||el.querySelector('.katex')||el.querySelector('button,input,svg'))return;const lines=formatter(el.innerHTML,document);const fragments=lines.map(tex=>{const span=document.createElement('span');span.className='math-line';katex.render(tex,span,{displayMode:kind==='maths',throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'});return span});el.replaceChildren(...fragments)}
const observer=new MutationObserver(records=>{const targets=new Set();for(const record of records){const parent=record.target.nodeType===1?record.target:record.target.parentElement;const nearest=parent?.closest(selector);if(nearest)targets.add(nearest);for(const node of record.addedNodes)if(node.nodeType===1){if(node.matches(selector))targets.add(node);node.querySelectorAll(selector).forEach(el=>targets.add(el))}}for(const el of targets)render(el);if(kind==='maths')renderMathsInline(document.querySelector('article'),document,katex)});
document.querySelectorAll(selector).forEach(render);if(kind==='maths')renderMathsInline(document.querySelector('article'),document,katex);observer.observe(document.querySelector('article'),{subtree:true,childList:true,characterData:true});
function updateTables(){for(const wrap of document.querySelectorAll('.tscroll')){const overflow=wrap.scrollWidth>wrap.clientWidth+1;let hint=wrap.previousElementSibling;if(!hint?.classList.contains('table-scroll-hint')){hint=document.createElement('p');hint.className='table-scroll-hint';hint.textContent='Scroll sideways to see all columns.';wrap.before(hint)}hint.hidden=!overflow;if(overflow){wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable study table')}else{wrap.removeAttribute('tabindex');wrap.removeAttribute('role');wrap.removeAttribute('aria-label')}}}
const tableResize=new ResizeObserver(updateTables);document.querySelectorAll('.tscroll,.tscroll>table').forEach(el=>tableResize.observe(el));document.fonts.ready.then(updateTables);`);
let count=0,pages=0;
async function process(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const filename=path.join(dir,entry.name);if(entry.isDirectory()){await process(filename);continue}if(!filename.endsWith('.html'))continue;let html=await readFile(filename,'utf8');if(!/<article(?:\s|>)/.test(html))continue;
 const {document}=parseHTML(html);const isPhysics=document.querySelector('article')?.dataset.equationKind==='physics';const isMaths=document.querySelector('article')?.dataset.equationKind==='maths';const formatter=isMaths?mathsTex:isPhysics?physicsTex:chemistryTex;const isPoliticalScience=['political science','economics'].includes(document.querySelector('article')?.dataset.equationKind);const candidates=isPoliticalScience?[]:[...document.querySelectorAll('.eq,.big-eq')];
 for(const cell of (isPhysics||isMaths||isPoliticalScience?[]:document.querySelectorAll('article td')))if(/[→⇌↔]/.test(cell.textContent)&&!cell.querySelector('.eq,.big-eq,button,input,svg,a'))candidates.push(cell);
 for(const el of candidates){if(!el.textContent.trim()||el.querySelector('.katex,button,input,svg'))continue;const lines=formatter(el.innerHTML,document,isPhysics);el.innerHTML=lines.map(tex=>'<span class="math-line">'+katex.renderToString(tex,{displayMode:isMaths,throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'})+'</span>').join('');el.classList.add('typeset-equation');count++}
 if(isMaths)renderMathsInline(document.querySelector('article'),document,katex);
 const head=document.querySelector('head');head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="/assets/katex/katex.min.css"><link rel="stylesheet" href="/assets/equations.css"><script defer src="/assets/katex/katex.min.js"></script><script defer src="/assets/katex/mhchem.min.js"></script><script type="module" src="/assets/equations.mjs"></script>');
 await writeFile(filename,'<!DOCTYPE html>\n'+document.documentElement.outerHTML);pages++;
}}
await writeFile(path.join(site,'assets/equations.css'),'.eq,.big-eq{font-family:inherit;font-size:1.05rem!important;font-weight:400;overflow-x:auto;padding:16px;max-width:100%;text-align:left}.math-line{display:block;width:max-content;min-width:0;max-width:none;padding:5px 0}.math-line .katex{font-size:1.12em}.math-line>.katex-display{margin:.25em 0;text-align:left}.bal-f .math-line,.bal-op .math-line{display:inline-block;padding:0}.typeset-equation{overflow-x:auto}.table-scroll-hint{font-size:.875rem;color:#5b6272;margin:12px 0 6px}.table-scroll-hint[hidden]{display:none}.inline-math{font-family:inherit!important;display:inline!important;border:0!important;vertical-align:baseline!important}.inline-math .katex{font-size:1.05em}.tscroll:focus-visible{outline:3px solid #254dd9;outline-offset:3px}.wrap article table{display:block;max-width:100%;overflow-x:auto}.wrap article .tscroll{width:100%;max-width:100%;min-width:0}.wrap article .tscroll>table{display:table;max-width:none;min-width:100%;overflow:visible}.katex .mord.text{font-family:inherit}td.typeset-equation .math-line{white-space:nowrap}@media(max-width:650px){.eq,.big-eq{font-size:1rem!important}.math-line .katex{font-size:1.05em}}');
await process(path.join(site,'cbse'));console.log('KaTeX: rendered',count,'equation blocks/table cells across',pages,'lesson and chapter pages; local fonts and live-widget renderer installed.');

// Content hashes prevent existing visitors from retaining an old topic catalog or formatter.
const hash=text=>createHash('sha256').update(text).digest('hex').slice(0,12);
const topicVersion=hash(await readFile(path.join(site,'assets/topics.json')));
const searchPath=path.join(site,'assets/search.js');await writeFile(searchPath,(await readFile(searchPath,'utf8')).replace("fetch('/assets/topics.json')","fetch('/assets/topics.json?v="+topicVersion+"')"));
const mathPath=path.join(site,'assets/equations.mjs');let math=await readFile(mathPath,'utf8');for(const name of ['physics-tex.mjs','chemistry-tex.mjs','maths-tex.mjs']){math=math.replace("'/assets/"+name+"'","'/assets/"+name+"?v="+hash(await readFile(path.join(site,'assets',name)))+"'")}await writeFile(mathPath,math);
async function versionHTML(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory()){await versionHTML(p);continue}if(!p.endsWith('.html'))continue;let html=await readFile(p,'utf8');const paths=new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g)].map(m=>m[1]));for(const asset of paths){const version=hash(await readFile(path.join(site,asset)));html=html.replaceAll('"'+asset+'"','"'+asset+'?v='+version+'"')}await writeFile(p,html)}}
await versionHTML(site);
