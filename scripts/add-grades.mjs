import fs from 'node:fs/promises';
import path from 'node:path';
import {parseHTML} from 'linkedom';
const root=new URL('../',import.meta.url).pathname,site=path.join(root,'site'),source=path.join(root,'content/new-grades');
for(const grade of [8,9])await fs.rm(path.join(site,'cbse','class-'+grade),{recursive:true,force:true});
const records=JSON.parse(await fs.readFile(path.join(source,'chapters.json'))).sort((a,b)=>a.grade-b.grade||a.subject.localeCompare(b.subject)||(a.part||0)-(b.part||0)||a.chapter-b.chapter);
const checks=JSON.parse(await fs.readFile(path.join(source,'self-checks.json')));
const routes=JSON.parse(await fs.readFile(path.join(root,'routes.json'))),catalog=JSON.parse(await fs.readFile(path.join(root,'catalog.json')));
const topics=JSON.parse(await fs.readFile(path.join(site,'assets/topics.json'))).map(t=>({...t,grade:10}));
const domain='https://hundredmarks.com',name=s=>s==='science'?'Science':'Social Science',esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const book=r=>r.subject==='social-science'?`Understanding Society: India and Beyond · Part ${r.part}`:r.grade===8?'Curiosity':'Exploration';
const bookLink=r=>`https://ncert.nic.in/textbook/pdf/${r.grade===8?'hecu1':r.subject==='science'?'iesc1':'iest'+r.part}ps.pdf`;
const discipline=r=>r.subject==='science'?'Science':r.part===1?({1:'Introduction',2:'Geography',3:'Geography',4:'History',5:'History',6:'Political Science',7:'Political Science',8:'Economics',9:'Economics'}[r.chapter]):({1:'Geography',2:'Geography',3:'History',4:'Political Science',5:'Economics',6:'Economics'}[r.chapter]);
for(const r of records){r.base=`/cbse/class-${r.grade}/${r.subject}`;r.url=r.base+(r.part?`/part-${r.part}`:'')+'/'+slug(r.title);r.discipline=discipline(r);}
const file=u=>path.join(site,u==='/'?'index.html':u.slice(1)+'/index.html');
const originalHome=await fs.readFile(file('/'),'utf8');
const {document:homeDoc}=parseHTML(originalHome);
const header=homeDoc.querySelector('.site-header').outerHTML,footer=homeDoc.querySelector('.site-footer').outerHTML;
const coverage='CBSE Class 8 Science; Class 9 Science and Social Science; Class 10 Science, Maths, Political Science and Economics.';
const breadcrumbs=items=>'<div class="crumbs">'+items.map(([n,u])=>`<a href="${u}">${esc(n)}</a>`).join(' / ')+'</div>';
const chain=r=>[['Home','/'],['CBSE','/cbse'],[`Class ${r.grade}`,`/cbse/class-${r.grade}`],[name(r.subject),r.base],...(r.part?[[`Part ${r.part}`,r.base+`/part-${r.part}`]]:[])];
function meta(d,u,title,description,crumbs){
 d.documentElement.lang='en-IN';d.title=title+' | hundredmarks';
 for(const e of [...d.querySelectorAll('meta[name="description"],meta[name="claude:search"],link[rel="canonical"],meta[property^="og:"],script[type="application/ld+json"]')])e.remove();
 d.head.insertAdjacentHTML('beforeend',`<meta name="description" content="${esc(description)}"><link rel="canonical" href="${domain+u}"><meta property="og:title" content="${esc(d.title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${domain+u}"><meta property="og:type" content="article"><meta property="og:site_name" content="hundredmarks"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'LearningResource',name:title,url:domain+u,description,inLanguage:'en-IN',educationalLevel:`CBSE Class ${u.match(/class-(\d+)/)?.[1]||'8–10'}`},{'@type':'BreadcrumbList',itemListElement:crumbs.map(([n,p],i)=>({'@type':'ListItem',position:i+1,name:n,item:domain+p}))}]}).replace(/</g,'\\u003c')}</script>`);
 routes.pages[u]={title:d.title,description,noindex:false};
}
async function save(u,d){await fs.mkdir(path.dirname(file(u)),{recursive:true});await fs.writeFile(file(u),'<!doctype html>\n'+d.documentElement.outerHTML);if(u!=='/'){routes.redirects[u+'/']=u;routes.redirects[u+'/index.html']=u;}}
async function hub(u,title,lead,body,crumbs){const {document:d}=parseHTML(originalHome);d.querySelector('main').innerHTML=breadcrumbs(crumbs)+`<section class="page-intro"><div class="eyebrow">CBSE · Learning library</div><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p></section>`+body;d.querySelectorAll('script[src="/assets/browse.js"],script[src="/assets/search.js"]').forEach(e=>e.remove());meta(d,u,title,lead,[...crumbs,[title,u]]);await save(u,d);}
function cards(list){return '<div class="cards chapter-grid">'+list.map(r=>`<a class="card" href="${r.url}"><span class="badge">${r.part?'Part '+r.part+' · ':''}Chapter ${r.chapter}</span><h3>${esc(r.title)}</h3><p>${esc(r.discipline)} · Notes, activities, worked answers and revision.</p><span class="bottom">Study chapter</span></a>`).join('')+'</div>';}
function subjectCard(grade,subject,count,description){return `<a class="card" href="/cbse/class-${grade}/${subject}"><span class="symbol">${subject==='science'?'Sc':'SS'}</span><h3>${name(subject)}</h3><p>${count} chapters · ${esc(description)}</p><span class="bottom">Explore ${name(subject)}</span></a>`;}
// These chapters retain the supplied explanations and SVG diagrams. Drafting prompts and
// unsupported editorial audits are excluded; source-specific uncertainty stays explicit.
let promptsRemoved=0,cautions=0;
for(const r of records){
 const {document:d}=parseHTML((await fs.readFile(path.join(source,r.file),'utf8')).replaceAll('[CHECK]','Textbook detail: confirm with your teacher').replaceAll('Hundred Marks','hundredmarks').replaceAll('no image prompt needed.','').replaceAll('and an image prompt to redraw it.','and the ideas to revise.').replaceAll('use an image prompt above','draw a labelled sketch').replaceAll('The image prompt above uses','Use').replaceAll('All read on zoomed page images.','').replaceAll('Maps were read on zoomed page images.',''));
 for(const e of [...d.querySelectorAll('.imgp,.img,.prompt')])if(/image prompt|illustration|textbook diagram|draw|render|photo/i.test(e.textContent)){e.remove();promptsRemoved++;}
 for(const e of [...d.querySelectorAll('.box,.warn')])if(/^(?:Before using image prompts|Watch out with image prompts)/i.test(e.textContent.trim()))e.remove();
 // Remove hidden authoring comments and the coverage audit, which is a source production record.
 const cov=d.getElementById('coverage');if(cov)cov.remove();
 for(const e of [...d.querySelectorAll('p')])if(/Audited twice against the PDF|pass 1 for coverage|pass 2 for facts/.test(e.textContent))e.remove();
 // Speculative textbook corrections are not presented as established facts.
 for(const e of [...d.querySelectorAll('.chk')]){
  if(!e.isConnected)continue;
  const warning=e.closest('.warn,.box.watch');
  if(warning){warning.remove();cautions++;continue;}
  if(/How to use this page/.test(e.parentElement.textContent)){e.parentElement.innerHTML=`<b>How to study:</b> Read the key ideas, try the activities, then answer the practice questions before opening the solutions. Printed page numbers refer to the NCERT textbook. Extra material is labelled separately.`;continue;}
  e.textContent='Textbook detail: confirm with your teacher';e.className='hm-source-caution';cautions++;
 }
 // Avoid publishing an unverified, time-sensitive party count from a source activity.
 for(const li of d.querySelectorAll('li'))if(li.textContent.includes('National parties: 6 (Dec 2026)'))li.innerHTML='Use the Election Commission of India’s latest list to identify recognised national and state parties. Record the date of the list because recognition can change. <a href="https://www.eci.gov.in/">Election Commission of India</a>';
 for(const el of d.querySelectorAll('p,div.ex'))if(/marks anything to verify/.test(el.textContent)&&el.textContent.length<500)el.textContent='Printed page numbers refer to the NCERT textbook. Beyond NCERT labels identify additional examples. Where a textbook diagram is ambiguous, confirm the interpretation with your teacher.';
 d.querySelectorAll('button.copy').forEach(e=>e.remove());
 for(const e of d.querySelectorAll('p'))if(/Use real archival photos with permission rather than AI images/.test(e.textContent))e.textContent=e.textContent.replace(/Use real archival photos with permission rather than AI images of real people\./,'Consult the textbook for these portraits.');
 const heroLead=d.querySelector('header p');if(heroLead)heroLead.textContent=`Study ${r.title} with key ideas, concept explanations, activities, practice questions and quick revision. Based on NCERT ${book(r)}.`;

 // Static navigation works even without scripts, and is kept outside the source CSS selectors.
 d.body.insertAdjacentHTML('afterbegin',`<div class="hm-header"><a href="/" aria-label="hundredmarks home"><img src="/assets/hundredmarks-logo.png" alt="hundredmarks" width="220" height="60"></a><div class="hm-links"><a href="/cbse">All classes</a><a href="/cbse/class-${r.grade}">Class ${r.grade}</a><a href="${r.base}">${name(r.subject)}</a></div></div><div class="hm-context">${breadcrumbs(chain(r))}<p>${esc(book(r))} · ${r.part?'Part '+r.part+' · ':''}Chapter ${r.chapter} · ${esc(r.discipline)}</p></div><div class="hm-tools"><span>Read, practise, revisit.</span><button type="button" id="hm-complete" aria-pressed="false">Mark as studied</button><button type="button" id="hm-print">Print notes</button><span id="hm-saved" role="status"></span><p>Your study marker is saved on this browser.</p></div>`);
 const quiz=checks[`${r.grade}-${r.part||0}-${r.chapter}`];if(!quiz)throw Error('Missing self-check '+r.url);
 const siblings=records.filter(x=>x.grade===r.grade&&x.subject===r.subject),i=siblings.indexOf(r);
 const nav=`<div class="hm-chapters" aria-label="Chapter navigation">${i>0?`<a href="${siblings[i-1].url}"><small>Previous chapter</small>${esc(siblings[i-1].title)}</a>`:'<span></span>'}<a href="${r.part?r.base+'/part-'+r.part:r.base}"><small>Browse</small>All chapters</a>${i<siblings.length-1?`<a href="${siblings[i+1].url}"><small>Next chapter</small>${esc(siblings[i+1].title)}</a>`:'<span></span>'}</div>`;
 const study=`<section class="hm-check" id="self-check"><div class="hm-check-inner"><div class="hm-eyebrow">Pause and recall</div><h2>Check your understanding</h2><form id="hm-quiz"><fieldset><legend>${esc(quiz[0])}</legend>${quiz[1].map((a,j)=>`<label><input required type="radio" name="answer" value="${j}"> ${esc(a)}</label>`).join('')}</fieldset><button type="submit">Check answer</button><p id="hm-feedback" role="status"></p></form><details><summary>Show explanation</summary><p>${esc(quiz[3])}</p></details><p class="hm-source">Textbook reference: <a href="${bookLink(r)}">NCERT ${esc(book(r))}</a>. These are study notes based on the supplied material; use the textbook and your teacher’s guidance alongside them.</p></div></section>${nav}`;
 d.body.insertAdjacentHTML('beforeend',study);
 d.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="/assets/new-grades.css"><link rel="icon" href="/assets/favicon.svg"><script defer src="/assets/analytics.js"></script><script defer src="/assets/study-tools.js"></script>');
 d.body.dataset.chapter=r.url;d.body.dataset.correct=String(quiz[2]);d.body.dataset.explanation=quiz[3];
 const desc=`Study CBSE Class ${r.grade} ${name(r.subject)}${r.part?' Part '+r.part:''} Chapter ${r.chapter}: ${r.title}. Clear notes, activities, practice answers and revision.`;
 meta(d,r.url,`${r.title} · Class ${r.grade} ${name(r.subject)}${r.part?' Part '+r.part:''} Chapter ${r.chapter}`,desc,[...chain(r),[r.title,r.url]]);
 for(const a of [...d.querySelectorAll('a[href^="#"]')]){const id=a.getAttribute('href').slice(1);if(id&&!d.getElementById(id))a.remove();}
 for(const a of [...d.querySelectorAll('a[href]')]){const h=a.getAttribute('href');if(/\.html(?:#|$)/.test(h)&&!/^https?:/.test(h)){const target=records.find(x=>x.file===path.basename(h.split('#')[0]));if(target)a.setAttribute('href',target.url+(h.includes('#')?'#'+h.split('#')[1]:''));}}
 await save(r.url,d);
 topics.push({title:r.title,url:r.url,grade:r.grade,subject:name(r.subject),chapter:r.chapter,chapterName:r.title,part:r.part||null});
 for(const h of d.querySelectorAll('h2[id],section[id] > h2,section[id] > div.wrap > h2')){const id=h.id||h.closest('section').id;if(id&&id!=='coverage'&&id!=='self-check')topics.push({title:h.textContent.trim()+' · '+r.title,url:r.url+'#'+id,grade:r.grade,subject:name(r.subject),chapter:r.chapter,chapterName:r.title,part:r.part||null});}
}
for(const grade of [8,9]){
 const subjects=grade===8?['science']:['science','social-science'];
 await hub(`/cbse/class-${grade}`,`CBSE Class ${grade}`,`Choose a subject, find your chapter and build understanding one concept at a time.`, '<div class="cards">'+subjects.map(s=>subjectCard(grade,s,records.filter(r=>r.grade===grade&&r.subject===s).length,s==='science'?(grade===8?'Curiosity':'Exploration'):'Understanding Society: India and Beyond, Parts 1 and 2')).join('')+'</div><div class="notice">Chapter lists follow the newer NCERT textbooks. Use your school’s prescribed edition when planning revision.</div>',[['Home','/'],['CBSE','/cbse']]);
 for(const subject of subjects){const list=records.filter(r=>r.grade===grade&&r.subject===subject),u=`/cbse/class-${grade}/${subject}`;
 const intro=`${list.length} chapters with explanations, activities, worked answers and quick revision. ${subject==='science'?(grade===8?'Curiosity':'Exploration'):'Understanding Society: India and Beyond, Parts 1 and 2'}.`;
 let body='<div class="notice">'+(subject==='science'?`All ${list.length} textbook chapters are available.`:'Part 1 has 9 chapters; Part 2 has 6 chapters. Numbering restarts in each part. Geography, History, Political Science and Economics stay together in the integrated Social Science subject.')+'</div>';
 if(subject==='science')body+=cards(list);else for(const part of [1,2]){const partList=list.filter(r=>r.part===part);body+=`<div class="section-head"><h2>Part ${part}</h2><a href="${u}/part-${part}">Browse Part ${part}</a></div>`+cards(partList);await hub(u+`/part-${part}`,`Class 9 Social Science · Part ${part}`,`Understanding Society: India and Beyond · ${partList.length} chapters, in textbook order.`,cards(partList),[['Home','/'],['CBSE','/cbse'],['Class 9','/cbse/class-9'],['Social Science',u]]);}
 await hub(u,`Class ${grade} ${name(subject)}`,intro,body,[['Home','/'],['CBSE','/cbse'],[`Class ${grade}`,`/cbse/class-${grade}`]]);
 }
}
const classCards='<div class="cards">'+[8,9,10].map(g=>`<a class="card" href="/cbse/class-${g}"><span class="badge">Available now</span><h3>Class ${g}</h3><p>${g===8?'Science · 13 chapters':g===9?'Science · 13 chapters. Social Science · 15 chapters across Parts 1 and 2.':'Science, Maths, Political Science and Economics.'}</p><span class="bottom">Explore Class ${g}</span></a>`).join('')+'</div>';
await hub('/cbse','Find your class. Start exploring.','Choose CBSE Class 8, 9 or 10. Lessons are organised by class, subject and chapter.',classCards,[['Home','/']]);
// Rebuild the homepage around the expanded library while retaining Class 10's established sections.
{
 const d=homeDoc;
 const select=d.querySelector('#class');select.innerHTML='<option value="8">Class 8</option><option value="9">Class 9</option><option value="10" selected>Class 10</option>';
 d.querySelector('#coverage').textContent='Class 8: Science. Class 9: Science and Social Science. Class 10: Science, Maths and Social Science resources.';
 d.querySelector('#browse-status').textContent='Choose your class to see the available subjects.';
 d.querySelector('.hero .button').setAttribute('href','/cbse');d.querySelector('.hero .button').textContent='Explore classes';
 const section=d.createElement('section');section.id='classes';section.innerHTML='<div class="section-head"><div><div class="eyebrow">CBSE · Classes 8–10</div><h2>A place for your next chapter.</h2><p class="muted">Choose your class to find the right learning path.</p></div></div>'+classCards;
 d.querySelector('.proof').insertAdjacentElement('afterend',section);
 d.querySelector('.proof').innerHTML='<span><strong>Board → Class → Subject</strong> · a place for every lesson</span><span><strong>Classes 8, 9 and 10</strong> · Science, Maths &amp; Social Science</span><span><strong>Built for understanding</strong></span>';
 const search=d.querySelector('#find');search.querySelector('p').textContent='Search Science, Maths and Social Science across Classes 8, 9 and 10. Add a class number to narrow your results.';search.querySelector('input').placeholder='Try class 8 light, class 9 cell or elections';
 const roadmap=d.querySelector('.roadmap p');if(roadmap)roadmap.textContent='Class 8 Science and Class 9 Science and Social Science now join the Class 10 library. More subjects will be added as lessons become available.';
 meta(d,'/','School Learning for CBSE Classes 8, 9 and 10','Explore hundredmarks study notes, activities and revision for CBSE Classes 8, 9 and 10, organised by class, subject and chapter.',[['Home','/']]);await save('/',d);
}
// Give every existing page access to the new classes, including Class 10 lessons.
for(const u of Object.keys(routes.pages)){
 const p=file(u);let s=await fs.readFile(p,'utf8');
 s=s.replace('<a class="nav-cta" href="/cbse/class-10">Class 10</a>','<a href="/cbse/class-8">Class 8</a><a href="/cbse/class-9">Class 9</a><a class="nav-cta" href="/cbse/class-10">Class 10</a>');
 s=s.replace(/<p>Current library: CBSE Class 10[^<]*<\/p>/g,`<p>Current library: ${coverage}</p>`);
 if(/^\/cbse\/class-[89](\/|$)/.test(u)){const grade=u.match(/class-(\d+)/)[1];s=s.replace('class="nav-cta" href="/cbse/class-10"','href="/cbse/class-10"').replace('href="/cbse/class-'+grade+'"','class="nav-cta" aria-current="location" href="/cbse/class-'+grade+'"');}
 if(u==='/about')s=s.replace(/Current library:[\s\S]*?(?=<\/p>)/,'Current library: '+coverage);
 if(u==='/icse')s=s.replace(/CBSE Class 10 Science and Maths/g,'CBSE Classes 8, 9 and 10');
 await fs.writeFile(p,s);
}
catalog.boards[0].classes.unshift(...[8,9].map(g=>({number:g,subjects:(g===8?['science']:['science','social-science']).map(s=>({slug:s,status:'available',textbook:s==='science'?(g===8?'Curiosity':'Exploration'):'Understanding Society: India and Beyond',availableChapters:s==='science'?Array.from({length:13},(_,i)=>i+1):undefined,parts:s==='social-science'?[{number:1,availableChapters:[1,2,3,4,5,6,7,8,9]},{number:2,availableChapters:[1,2,3,4,5,6]}]:undefined}))})));
await fs.writeFile(path.join(root,'catalog.json'),JSON.stringify(catalog,null,2)+'\n');
await fs.writeFile(path.join(site,'assets/topics.json'),JSON.stringify(topics));
await fs.writeFile(path.join(root,'routes.json'),JSON.stringify(routes,null,2)+'\n');
if(Object.keys(routes.redirects).length>2000)throw Error('Redirect limit exceeded');
await fs.writeFile(path.join(site,'_redirects'),Object.entries(routes.redirects).map(([a,b])=>`${a} ${b} 301\n`).join(''));
await fs.writeFile(path.join(site,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.entries(routes.pages).filter(([,m])=>!m.noindex).map(([u])=>'<url><loc>'+domain+u+'</loc></url>').join('')+'</urlset>');
await fs.copyFile(path.join(root,'scripts/new-grades.css'),path.join(site,'assets/new-grades.css'));
await fs.copyFile(path.join(root,'scripts/study-tools.js'),path.join(site,'assets/study-tools.js'));
await fs.copyFile(path.join(root,'scripts/multiclass-search.js'),path.join(site,'assets/search.js'));
await fs.copyFile(path.join(root,'scripts/multiclass-browse.js'),path.join(site,'assets/browse.js'));
// A little extra space for the new header links without changing existing content layout.
await fs.appendFile(path.join(site,'assets/site.css'),'\n.site-header nav{gap:18px}@media(max-width:650px){.site-header nav{flex-wrap:wrap;justify-content:flex-start;gap:12px 18px}}\n');
await fs.appendFile(path.join(site,'assets/lesson-shell.css'),'\n.site-header nav{gap:18px}@media(max-width:650px){.site-header nav{flex-wrap:wrap;justify-content:flex-start;gap:12px 18px}}\n');
console.log(`Added ${records.length} chapters; removed ${promptsRemoved} drafting prompts; handled ${cautions} source cautions. ${Object.keys(routes.pages).length} pages, ${topics.length} searchable entries.`);
