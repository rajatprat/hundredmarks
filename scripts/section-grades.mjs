import fs from 'node:fs/promises';import path from 'node:path';import {parseHTML} from 'linkedom';
const root=new URL('../',import.meta.url).pathname,site=path.join(root,'site'),DOMAIN='https://hundredmarks.com';
const routes=JSON.parse(await fs.readFile(path.join(root,'routes.json'))),records=JSON.parse(await fs.readFile(path.join(root,'content/new-grades/chapters.json'))).sort((a,b)=>a.grade-b.grade||a.subject.localeCompare(b.subject)||(a.part||0)-(b.part||0)||a.chapter-b.chapter);
const template=await fs.readFile(path.join(site,'cbse/class-10/science/electricity/electric-current-and-circuit/index.html'),'utf8');
const {document:base}=parseHTML(template),baseHead=base.head.innerHTML,header=base.querySelector('.site-header').outerHTML,footer=base.querySelector('.site-footer').outerHTML;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const subject=r=>r.subject==='science'?'Science':'Social Science';
const clean=s=>s.replace(/\s*p{1,2}\.\s*\d+(?:\s*(?:to|–|-)\s*\d+)?\s*$/i,'').replace(/^\s*(?:\d+(?:\.\d+)*\.?\s+|[A-Z]\.\s*)/,'').trim();
const plain=s=>s.replace(/\s+/g,' ').trim();
const shorten=(s,n)=>s.length<=n?s:s.slice(0,n-1).replace(/\s+\S*$/,'')+'…';
const pageFile=u=>path.join(site,u.slice(1),'index.html');
const entries=[],chapterPages=[],manifest=[];
function flattenSection(el){const clone=el.cloneNode(true);while(clone.children.length===1&&clone.firstElementChild.matches('div.wrap,div.in')){const child=clone.firstElementChild;clone.innerHTML=child.innerHTML;}return clone;}
function contentNode(html){const {document:d}=parseHTML('<html><head></head><body><div id="content">'+html+'</div></body></html>');return d.querySelector('#content');}
function adapt(html){html=html.replace('These are study notes based on the supplied material; use the textbook and your teacher’s guidance alongside them.','Use the textbook and your teacher’s guidance alongside these study notes.');const c=contentNode(html);c.querySelectorAll('style,script').forEach(e=>e.remove());
 for(const el of c.querySelectorAll('*')){
  if(!el.closest('svg'))el.removeAttribute('style');
  if(el.classList.contains('wrap')||el.classList.contains('in')){el.classList.remove('wrap','in');}
  const classes=el.classList;
  if(el.localName==='div'&&['def','key','warn','watch','tip','exam','ex','note'].some(k=>classes.contains(k))){const kind=classes.contains('def')?'def':classes.contains('warn')||classes.contains('watch')?'warn':classes.contains('key')||classes.contains('tip')||classes.contains('exam')?'tip':'';el.className='box'+(kind?' '+kind:'');}
  if(classes.contains('trio')||classes.contains('two')||classes.contains('grid2'))el.className='see';
  if(classes.contains('formula')||classes.contains('calc'))el.classList.add('eq');
  if(classes.contains('act'))el.classList.add('activity');
  if(classes.contains('t')||classes.contains('label')){el.className='label';}
 }
 for(const table of [...c.querySelectorAll('table')]){if(!table.parentElement.classList.contains('tscroll')){const div=c.ownerDocument.createElement('div');div.className='tscroll';table.replaceWith(div);div.append(table);}}
 for(const p of [...c.querySelectorAll('p')])if(!p.id&&!p.hasAttribute('role')&&!p.textContent.trim()&&!p.children.length)p.remove();
 for(const el of c.querySelectorAll('h4')){const h=c.ownerDocument.createElement('h3');h.innerHTML=el.innerHTML;if(el.id)h.id=el.id;el.replaceWith(h);}
 return c.innerHTML;}
function makePart(r,title,id,html,kind='concept'){const p={r,title:clean(title),id,html:adapt(html),kind};p.slug=slug(p.title)||id;p.url=r.url+'/'+p.slug;return p;}
for(const r of records){r.base=`/cbse/class-${r.grade}/${r.subject}`;r.url=r.base+(r.part?`/part-${r.part}`:'')+'/'+slug(r.title);r.parts=[];
 const {document:d}=parseHTML(await fs.readFile(pageFile(r.url),'utf8'));r.original=d;
 const concepts=flattenSection(d.querySelector('#concepts'));const kids=[...concepts.children];let current=null,intro=[];
 const commit=()=>{if(current){r.parts.push(makePart(r,current.title,current.id,current.nodes.map(n=>n.outerHTML).join('')));current=null;}};
 for(const child of kids){
  if(child.matches('h2'))continue;
  if(child.matches('.part')&&child.querySelector('h3')){commit();const clone=child.cloneNode(true),h=clone.querySelector('h3'),title=h.textContent,id=clone.id||slug(clean(title));h.remove();r.parts.push(makePart(r,title,id,clone.outerHTML));continue;}
  if(child.matches('h3')){commit();const title=child.textContent,id=child.id||slug(clean(title));const h=child.cloneNode(true);h.remove();current={title,id,nodes:[]};continue;}
  if(current)current.nodes.push(child.cloneNode(true));else intro.push(child.outerHTML);
 }
 commit();
 if(intro.length&&r.parts.length)r.parts[0].html=adapt(intro.join(''))+r.parts[0].html;
 if(!r.parts.length)r.parts.push(makePart(r,'Key concepts','concepts',concepts.innerHTML));
 // Merge short neighbouring explanations so a heading alone never becomes a page.
 for(let i=0;i<r.parts.length;){const p=r.parts[i],count=plain(contentNode(p.html).textContent).split(' ').length;if(count<90&&r.parts.length>1){const anchor=contentNode(p.html).querySelector('[id="'+p.id+'"]')?'':' id="'+esc(p.id)+'"';const block='<section'+anchor+'><h2>'+esc(p.title)+'</h2>'+p.html+'</section>';if(i===0){r.parts[1].html=block+r.parts[1].html;}else{r.parts[i-1].html+=block;}r.parts.splice(i,1);}else i++;}
 const specs=[['boxes','Textbook Notes and Questions','textbook-notes'],['activities','Activities and Investigations','activities'],['figures','Diagrams and Visual Guide','diagrams'],['numbers','Formulas, Units and Numericals','formulas-and-numericals'],['tables','Tables, Facts and Comparisons','tables-and-comparisons'],['facts','Key Terms, Dates and People','key-facts'],['terms',r.subject==='science'?'Key Terms and Numericals':'Key Terms, Dates and People','key-terms'],['maps','Map Work','map-work'],['mapwork','Map Work','map-work'],['watch','Common Mistakes and Points to Remember','common-mistakes'],['exam','NCERT Questions and Answers','ncert-solutions'],['revise','Quick Revision','quick-revision'],['revision','Quick Revision','quick-revision']];
 for(const [id,title,slugName] of specs){
  // Figure inventories are editorial drafts until their actual images are ready.
  if(id==='figures'){const hidden=r.url+'/diagrams';delete routes.pages[hidden];routes.redirects[hidden]=r.url;delete routes.redirects[hidden+'/'];delete routes.redirects[hidden+'/index.html'];continue;}
  const section=d.getElementById(id);if(!section)continue;const clone=flattenSection(section);clone.querySelector('h2')?.remove();const p=makePart(r,title,id,`<section id="${id}">${clone.innerHTML}</section>`,id);p.slug=slugName;p.url=r.url+'/'+p.slug;r.parts.push(p);}
 // Keep map sections whose source uses a different ID.
 for(const section of d.querySelectorAll('section[id]'))if(/map/i.test(section.id)&&!r.parts.some(p=>p.id===section.id)){const c=flattenSection(section);c.querySelector('h2')?.remove();const p=makePart(r,'Map Work',section.id,`<section id="${section.id}">${c.innerHTML}</section>`,'map');p.slug='map-work';p.url=r.url+'/map-work';r.parts.push(p);}
 let practice='';const answerPart=r.parts.find(p=>p.kind==='exam');if(answerPart){const ex=contentNode(answerPart.html),section=ex.querySelector('section'),nodes=[...(section||ex).children];let inPractice=false;for(const el of nodes){if(el.matches('h3')&&/^(?:very short|short answer|long answer|[1-5][ -]marks?|assertion|case.based|extra practice|likely|beyond NCERT practice)/i.test(el.textContent.trim()))inPractice=true;if(inPractice){practice+=el.outerHTML;el.remove();}}answerPart.html=ex.innerHTML;}
 if(!practice){practice='<h3>Written response practice</h3><ol>'+r.parts.filter(p=>p.kind==='concept').slice(0,3).map(p=>'<li><p><b>'+esc(p.title)+'</b>: Write a short explanation in your own words. Include a key definition, one relevant example and the reason it illustrates the idea. Where a process or calculation is involved, show its steps and units.</p><p>Check your response against <a href="'+p.url+'">the topic notes</a>. Correct any missing conditions or unclear terms, then try explaining the idea again without looking.</p></li>').join('')+'</ol>';}
 const testHTML='<h2>Practice questions</h2><p>Try these questions before opening the answers. Use the chapter notes to check your reasoning, then finish with the self-check below.</p>'+practice+d.querySelector('#self-check').innerHTML;const test=makePart(r,'Chapter Practice and Self-Check','self-check',testHTML,'test');test.slug='chapter-test';test.url=r.url+'/chapter-test';r.parts.push(test);
 // Source exercise questions remain together; the additional chapter test is clearly a self-check.
 const used=new Set();for(const p of r.parts){if(used.has(p.url)){p.url+='-'+slug(p.id);p.slug=p.url.split('/').at(-1);}used.add(p.url);}
 r.owner=new Map();const overviewNode=contentNode(adapt(flattenSection(d.querySelector('#glance')).innerHTML));for(const el of overviewNode.querySelectorAll('[id]'))r.owner.set(el.id,r.url);r.owner.set('glance',r.url);r.owner.set('concepts',r.parts[0].url);
 for(const p of r.parts){r.owner.set(p.id,p.url);for(const el of contentNode(p.html).querySelectorAll('[id]'))r.owner.set(el.id,p.url);}
 r.overview=overviewNode.innerHTML;r.svg=d.querySelector('header svg')?.outerHTML||'';
 r.scripts=[...d.querySelectorAll('script:not([src]):not([type])')].filter(s=>!s.textContent.includes("querySelectorAll('.copy')")).map(s=>s.outerHTML).join('');
 for(const p of r.parts){const c=contentNode(p.html);for(const a of [...c.querySelectorAll('a[href^="#"]')]){const id=a.getAttribute('href').slice(1),owner=r.owner.get(id);if(owner)a.setAttribute('href',owner+'#'+id);else a.replaceWith(a.textContent);}p.html=c.innerHTML;}
 const overview=contentNode(r.overview);for(const a of [...overview.querySelectorAll('a[href^="#"]')]){const id=a.getAttribute('href').slice(1),owner=r.owner.get(id);if(owner)a.setAttribute('href',owner+'#'+id);else a.replaceWith(a.textContent);}r.overview=overview.innerHTML;
 entries.push(...r.parts);chapterPages.push(r);
}
const chapterName=r=>(r.part?'Part '+r.part+' · ':'')+'Chapter '+r.chapter+' · '+r.title;
function crumbs(r,p){const a=[['Home','/'],['CBSE','/cbse'],[`Class ${r.grade}`,`/cbse/class-${r.grade}`],[subject(r),r.base],...(r.part?[[`Part ${r.part}`,r.base+'/part-'+r.part]]:[]),[r.title,r.url]];if(p)a.push([p.title,p.url]);return a;}
function breadcrumbHTML(r,p){return '<div class="crumbs">'+crumbs(r,p).map(([n,u])=>`<a href="${u}">${esc(n)}</a>`).join(' / ')+'</div>';}
function aside(r,p){const others=chapterPages.filter(x=>x.grade===r.grade&&x.subject===r.subject&&x.url!==r.url);return `<aside><nav aria-label="Chapter sections"><h2><a href="${r.url}">${esc(chapterName(r))}</a></h2><ol><li><a ${!p?'class="here" aria-current="page"':''} href="${r.url}">Chapter overview</a></li>${r.parts.map(x=>`<li><a ${x===p?'class="here" aria-current="page"':''} href="${x.url}">${esc(x.title)}</a></li>`).join('')}</ol><h2 class="other-h">Other chapters</h2><ul class="other-ch">${others.map(x=>`<li><a href="${x.url}">${esc(chapterName(x))}</a></li>`).join('')}</ul></nav></aside>`;}
function sectionNav(r,p){const i=r.parts.indexOf(p),prev=p?(i>0?r.parts[i-1]:{url:r.url,title:'Chapter overview'}):null,next=p?r.parts[i+1]:r.parts[0];return `<nav class="next" aria-label="Section navigation">${prev?`<a href="${prev.url}"><small>Previous section</small><b>${esc(prev.title)}</b></a>`:'<span></span>'}${next?`<a class="right" href="${next.url}"><small>${p?'Next section':'Start with'}</small><b>${esc(next.title)}</b></a>`:`<a class="right" href="${r.url}"><small>Return to</small><b>Chapter overview</b></a>`}</nav>`;}
const audit=[];
async function writePage(r,p,html){const u=p?.url||r.url,title=p?`${shorten(p.title,55)} | Class ${r.grade} ${subject(r)}${r.part?' P'+r.part:''} Ch ${r.chapter} | hundredmarks`:`${shorten(r.title,65)} | Class ${r.grade} ${subject(r)} Notes | hundredmarks`;
 if(p===r.parts[0]&&!contentNode(html).querySelector('#concepts'))html='<span id="concepts"></span>'+html;
 const content=contentNode(html),wordCount=plain(content.textContent).split(' ').length;
 const lead=p?`Learn ${p.title.toLowerCase()} in Class ${r.grade} ${subject(r)}${r.part?' Part '+r.part:''} Chapter ${r.chapter} (${r.title}). `:`Class ${r.grade} ${subject(r)}${r.part?' Part '+r.part:''} Chapter ${r.chapter}: ${r.title}. `;
 const detail=p?(p.kind==='exam'?'Study worked answers to textbook questions, with explanations and revision practice.':p.kind==='test'?'Test your understanding with a question, instant feedback and an explained answer.':p.kind.startsWith('revis')?'Revise the chapter’s key ideas, definitions and points to remember.':`Clear notes, examples and links to ${r.title.toLowerCase()} activities and revision.`):'Study topic notes, activities, worked answers and quick revision.';
 const description=shorten(lead+detail,164);
 const {document:d}=parseHTML('<html lang="en-IN"><head>'+baseHead+'</head><body></body></html>');
 d.title=title;
 for(const el of d.querySelectorAll('meta[name="description"],link[rel="canonical"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"],script[src="/assets/equations.mjs"]'))el.remove();
 const list=crumbs(r,p),graph=[{'@type':'WebSite','@id':DOMAIN+'/#website',name:'hundredmarks',url:DOMAIN+'/'},{'@type':'Organization','@id':DOMAIN+'/#organization',name:'hundredmarks',url:DOMAIN+'/',logo:DOMAIN+'/assets/hundredmarks-logo.png'},{'@type':'LearningResource',name:p?.title||r.title,headline:p?.title||r.title,description,url:DOMAIN+u,inLanguage:'en-IN',educationalLevel:`CBSE Class ${r.grade}`,learningResourceType:p?.kind==='test'?'Practice questions':'Study notes',isPartOf:{'@type':'Course',name:`Class ${r.grade} ${subject(r)}: ${r.title}`,url:DOMAIN+r.url},teaches:p?[p.title]:r.parts.map(x=>x.title),provider:{'@id':DOMAIN+'/#organization'}},{'@type':'BreadcrumbList',itemListElement:list.map(([n,v],i)=>({'@type':'ListItem',position:i+1,name:n,item:DOMAIN+v}))}];
 const faqs=[...content.querySelectorAll('details')].slice(0,3).map(el=>{const s=el.querySelector('summary'),a=el.querySelector('.ans');return s&&a?{'@type':'Question',name:plain(s.textContent),acceptedAnswer:{'@type':'Answer',text:plain(a.textContent)}}:null;}).filter(Boolean);
 if(faqs.length)graph.push({'@type':'FAQPage',mainEntity:faqs});
 d.head.insertAdjacentHTML('beforeend',`<meta name="description" content="${esc(description)}"><link rel="canonical" href="${DOMAIN+u}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${DOMAIN+u}"><meta property="og:site_name" content="hundredmarks"><meta property="og:image" content="${DOMAIN}/assets/hundredmarks-logo.png"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script><link rel="stylesheet" href="/assets/grade-lessons.css"><script defer src="/assets/section-tools.js"></script>`);
 const notice=`<div class="curriculum-note"><a href="/cbse">CBSE</a> / <a href="/cbse/class-${r.grade}">Class ${r.grade}</a> / <a href="${r.base}">${subject(r)}</a>${r.part?' · Part '+r.part:''} · Chapter ${r.chapter}</div>`;
 const tools=`<div class="ctrl study-controls"><button id="hm-complete" type="button" aria-pressed="false">Mark as studied</button><button id="hm-print" class="ghost" type="button">Print notes</button><span id="hm-saved" role="status"></span></div>`;
 const activeHeader=header.replace('class="nav-cta" href="/cbse/class-10"','href="/cbse/class-10"').replace('href="/cbse/class-'+r.grade+'"','class="nav-cta" aria-current="location" href="/cbse/class-'+r.grade+'"');
 d.body.innerHTML=activeHeader+'<div class="wrap">'+aside(r,p)+`<main><article>${notice}${breadcrumbHTML(r,p)}<h1${p&&!content.querySelector('[id="'+p.id+'"]')?' id="'+esc(p.id)+'"':''}>${esc(p?.title||`Chapter ${r.chapter}: ${r.title}`)}</h1><p class="sub">Class ${r.grade} ${subject(r)}${r.part?' · Part '+r.part:''} · ${p?'Section '+(r.parts.indexOf(p)+1)+' of '+r.parts.length:'Chapter overview'} · about ${Math.max(2,Math.round(wordCount/180))} minutes to read</p>${tools}${html}${sectionNav(r,p)}</article></main></div>`+footer;
 d.body.dataset.chapter=u;if(p?.kind==='test'){d.body.dataset.correct=r.original.body.dataset.correct;d.body.dataset.explanation=r.original.body.dataset.explanation;}
 if(r.scripts&&content.querySelector('svg[id]'))d.body.insertAdjacentHTML('beforeend',r.scripts);
 for(const a of [...d.querySelectorAll('a[href*="#"]')]){const href=a.getAttribute('href');if(href.startsWith(r.url+'#')){const id=href.split('#')[1],target=r.owner.get(id);if(target)a.setAttribute('href',target+'#'+id);}}
 await fs.mkdir(path.dirname(pageFile(u)),{recursive:true});await fs.writeFile(pageFile(u),'<!doctype html>\n'+d.documentElement.outerHTML);
 routes.pages[u]={title,description,noindex:false};audit.push({url:u,title,description,wordCount});
}
for(const r of chapterPages){
 const cardHTML='<h2>Sections in this chapter</h2><div class="cards">'+r.parts.map((p,i)=>`<a class="card" href="${p.url}"><small>Section ${i+1}</small><b>${esc(p.title)}</b><span>${p.kind==='concept'?'Clear explanations and key ideas.':p.kind==='exam'?'Textbook questions with worked answers.':p.kind==='test'?'A quick question with explained feedback.':'Study, practise and revise.'}</span></a>`).join('')+'</div>';
 const intro=`<p>Build your understanding of ${esc(r.title.toLowerCase())} one section at a time. Start with the key ideas, explore the topic notes, then practise and revise.</p>`;
 const overview=intro+cardHTML+`<section id="glance">${r.overview}</section>`+(r.svg?'<figure>'+r.svg+'<figcaption>Chapter illustration</figcaption></figure>':'');
 await writePage(r,null,overview);for(const p of r.parts)await writePage(r,p,p.html);
 manifest.push({grade:r.grade,subject:r.subject,part:r.part,chapter:r.chapter,title:r.title,url:r.url,sections:r.parts.map(p=>({title:p.title,url:p.url,kind:p.kind}))});
}
// Refresh search with actual section URLs instead of links into full-length chapter files.
const oldTopics=JSON.parse(await fs.readFile(path.join(site,'assets/topics.json'))).filter(t=>t.grade===10);
for(const r of chapterPages){oldTopics.push({title:r.title,url:r.url,grade:r.grade,subject:subject(r),chapter:r.chapter,chapterName:r.title,part:r.part});for(const p of r.parts)oldTopics.push({title:p.title,url:p.url,grade:r.grade,subject:subject(r),chapter:r.chapter,chapterName:r.title,part:r.part});}
await fs.writeFile(path.join(site,'assets/topics.json'),JSON.stringify(oldTopics));
await fs.writeFile(path.join(root,'routes.json'),JSON.stringify(routes,null,2)+'\n');
await fs.writeFile(path.join(site,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.entries(routes.pages).filter(([,m])=>!m.noindex).map(([u])=>'<url><loc>'+DOMAIN+u+'</loc></url>').join('')+'</urlset>');
await fs.writeFile(path.join(site,'assets/grade-sections.json'),JSON.stringify(manifest));
await fs.writeFile(path.join(root,'content/new-grades/seo-audit.json'),JSON.stringify(audit,null,2)+'\n');
await fs.copyFile(path.join(root,'scripts/grade-lessons.css'),path.join(site,'assets/grade-lessons.css'));
await fs.copyFile(path.join(root,'scripts/section-tools.js'),path.join(site,'assets/section-tools.js'));
console.log(`Class 10 lesson template applied to ${chapterPages.length} chapter overviews and ${entries.length} separate section pages; search, metadata and sitemap updated.`);
