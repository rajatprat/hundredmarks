const supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ';
const escape=s=>s.replace(/[{}%&#_$]/g,c=>'\\'+c);
export function mathsText(raw){
 const tokens=String(raw).match(/\d+(?:\.\d+)?|[A-Za-z]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+|\s+|./gu)||[];
 let out='';for(let i=0;i<tokens.length;i++){const t=tokens[i];
 if(/^\s+$/.test(t)){out+=' ';continue}
 if(/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+$/.test(t)){out+='^{'+[...t].map(c=>supers.indexOf(c)<10?supers.indexOf(c):c==='ⁿ'?'n':c==='⁺'?'+':'-').join('')+'}';continue}
 if(t==='√'){const next=tokens[++i];out+='\\sqrt{'+(next||'')+'}';continue}
 if(/^[A-Za-z]+$/.test(t)){out+=(t.length===1||(/^[a-z]{2,3}$/.test(t)&&!['or','so','cm'].includes(t)))?t:'\\text{'+escape(t)+'}';continue}
 const ops={'×':'\\times ','÷':'\\div ','−':'-','→':'\\longrightarrow ','⇒':'\\Rightarrow ','≠':'\\ne ','≤':'\\le ','≥':'\\ge ','∈':'\\in ','…':'\\ldots ','✓':'\\checkmark ','π':'\\pi ','∞':'\\infty '};
 out+=ops[t]||escape(t);
 }return out.replace(/([a-zA-Z0-9]+)\s*\/\s*([a-zA-Z0-9]+)/g,'\\frac{$1}{$2}');
}
export function mathsTex(html,document){const root=document.createElement('div');root.innerHTML=html;
 if(root.querySelector('.fr')){for(const f of root.querySelectorAll('.fr'))f.replaceWith('§FRAC'+mathsText(f.children[0].textContent)+'§OVER'+mathsText(f.children[1].textContent)+'§END');}
 return [mathsText(root.textContent).replace(/§\\text\{FRAC\}(.*?)§\\text\{OVER\}(.*?)§\\text\{END\}/g,'\\frac{$1}{$2}')];
}
export function renderMathsInline(root,document,katex){
 for(const f of [...root.querySelectorAll('.fr')]){if(f.closest('.katex,.big-eq,.eq'))continue;const tex='\\frac{'+mathsText(f.children[0].textContent)+'}{'+mathsText(f.children[1].textContent)+'}';f.className='inline-math';f.innerHTML=katex.renderToString(tex,{throwOnError:true,output:'htmlAndMathml'});}
 const walk=node=>{for(const child of [...node.childNodes]){if(child.nodeType===1){if(child.matches('script,style,svg,button,input,textarea,select,.katex,.inline-math,.eq,.big-eq,.lab-tag'))continue;walk(child);}else if(child.nodeType===3){const raw=child.textContent;const re=/(?:√(?:\d+|[a-z])|[a-zA-Z0-9]+[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+|\b[a-zA-Z0-9]+\/[a-zA-Z0-9]+\b)/gu;let m,last=0,frag=document.createDocumentFragment(),found=false;while((m=re.exec(raw))){found=true;frag.append(document.createTextNode(raw.slice(last,m.index)));const span=document.createElement('span');span.className='inline-math';span.innerHTML=katex.renderToString(mathsText(m[0]),{throwOnError:true,output:'htmlAndMathml'});frag.append(span);last=re.lastIndex;}if(found){frag.append(document.createTextNode(raw.slice(last)));child.replaceWith(frag);}}}};walk(root);
}
