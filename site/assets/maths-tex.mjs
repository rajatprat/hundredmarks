// Convert the supplied lessons' structural fractions and radicals, keeping grouping intact.
const supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ',subs='₀₁₂₃₄₅₆₇₈₉₊₋ₙ';
const escape=s=>s.replace(/[{}%&#_$]/g,c=>'\\'+c);
const functions=new Set(['sin','cos','tan','cot','sec','cosec']);
const operators={'Σ':'\\sum ','≈':'\\approx ','·':'\\cdot ','×':'\\times ','÷':'\\div ','−':'-','–':'-','→':'\\longrightarrow ','⇒':'\\Rightarrow ','⇔':'\\Leftrightarrow ','≠':'\\ne ','≤':'\\le ','≥':'\\ge ','∈':'\\in ','…':'\\ldots ','✓':'\\checkmark ','π':'\\pi ','∞':'\\infty ','α':'\\alpha ','β':'\\beta ','θ':'\\theta ','Δ':'\\triangle ','∠':'\\angle ','∥':'\\parallel ','⊥':'\\perp ','±':'\\pm ','°':'^{\\circ}','≅':'\\cong ','∼':'\\sim '};
export function mathsText(raw){
 const tokens=String(raw).match(/(?:\d+(?:\.\d+)?|[A-Za-zαβθπ]+)(?:[₀₁₂₃₄₅₆₇₈₉₊₋ₙᵢ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+)?\s*\/\s*(?:\d+(?:\.\d+)?|[A-Za-zαβθπ]+)(?:[₀₁₂₃₄₅₆₇₈₉₊₋ₙᵢ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+)?|x̄|\d+(?:\.\d+)?|[A-Za-z]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+|[₀₁₂₃₄₅₆₇₈₉₊₋ₙ]+|\s+|./gu)||[];
 let out='';for(let i=0;i<tokens.length;i++){const t=tokens[i];if(t.includes('/')){const [numerator,denominator]=t.split('/');out+='\\frac{'+mathsText(numerator.trim())+'}{'+mathsText(denominator.trim())+'}';continue}if(t==='x̄'){out+='\\bar{x}';continue}if(t==='ᵢ'){out+='_{i}';continue}
 if(/^\s+$/.test(t)){out+=' ';continue}
 if(/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+$/.test(t)){out+='^{'+[...t].map(c=>supers.indexOf(c)<10?supers.indexOf(c):c==='ⁿ'?'n':c==='⁺'?'+':'-').join('')+'}';continue}
 if(/^[₀₁₂₃₄₅₆₇₈₉₊₋ₙ]+$/.test(t)){out+='_{'+[...t].map(c=>subs.indexOf(c)<10?subs.indexOf(c):c==='ₙ'?'n':c==='₊'?'+':'-').join('')+'}';continue}
 if(t==='√'){let next=tokens[++i]||'';if(next==='('){let depth=1,inner='';while(++i<tokens.length){if(tokens[i]==='(')depth++;if(tokens[i]===')'&&!--depth)break;inner+=tokens[i];}out+='\\sqrt{'+mathsText(inner)+'}';}else out+='\\sqrt{'+mathsText(next)+'}';continue}
 if(/^[A-Za-z]+$/.test(t)){out+=functions.has(t)?(t==='cosec'?'\\operatorname{cosec}':'\\'+t)+' ':(t.length===1||(/^[a-z]{2,3}$/.test(t)&&!['or','so','cm','and','are','the'].includes(t))||/^[A-Z]{2,3}$/.test(t))?t:'\\text{'+escape(t)+'}';continue}
 out+=operators[t]||escape(t);
 }return out;
}
function convert(node){
 if(node.nodeType===3)return mathsText(node.textContent);
 if(node.classList?.contains('fr'))return '\\frac{'+convert(node.children[0])+'}{'+convert(node.children[1])+'}';
 if(node.classList?.contains('sq'))return '\\sqrt{'+convert(node.querySelector('span'))+'}';
 const value=[...node.childNodes].map(convert).join('');
 if(node.tagName==='SUP')return '^{'+value+'}';if(node.tagName==='SUB')return '_{'+value+'}';if(node.tagName==='BR')return '\\quad ';
 return value;
}
export function mathsTex(html,document){const root=document.createElement('div');root.innerHTML=html;
 const raw=root.textContent.replace(/\s+/g,' ').trim();
 const statistics={
 'Σfx/Σf':String.raw`\frac{\sum fx}{\sum f}`,
 'a + Σfd/Σf':String.raw`a+\frac{\sum fd}{\sum f}`,
 'a + h·Σfu/Σf':String.raw`a+h\frac{\sum fu}{\sum f}`,
 'x̄ = a + h × (Σfu / Σf)':String.raw`\bar{x}=a+h\frac{\sum fu}{\sum f}`
 };if(statistics[raw])return[statistics[raw]];
 if(raw==='x̄ = Σfᵢxᵢ / Σfᵢ')return[String.raw`\bar{x}=\frac{\sum f_i x_i}{\sum f_i}`];
 if(raw==='x = (−b ± √(b² − 4ac))/2a')return[String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`];
 return[convert(root)];}

export function renderMathsInline(root,document,katex){
 for(const f of [...root.querySelectorAll('.fr,.sq')]){if(f.closest('.katex,.big-eq,.eq')||f.parentElement.closest('.fr,.sq'))continue;const tex=convert(f);f.className='inline-math';f.innerHTML=katex.renderToString(tex,{throwOnError:true,strict:'ignore',output:'htmlAndMathml'});}
 for(const el of root.querySelectorAll('td,b')){if(el.querySelector('.katex')||el.closest('.katex,.big-eq,.eq,.inline-math,button,svg'))continue;const raw=el.textContent.trim();if(!/[=\/]/.test(raw))continue;const words=raw.match(/[A-Za-z]+/g)||[];if(words.some(w=>w.length>3&&!functions.has(w)&&!['HCF','LCM'].includes(w)))continue;const span=document.createElement('span');span.className='inline-math';span.innerHTML=katex.renderToString(mathsTex(el.innerHTML,document)[0],{throwOnError:true,strict:'ignore',output:'htmlAndMathml'});el.replaceChildren(span);}
 const walk=node=>{for(const child of [...node.childNodes]){if(child.nodeType===1){if(child.matches('script,style,svg,button,input,textarea,select,.katex,.inline-math,.eq,.big-eq,.lab-tag'))continue;walk(child);}else if(child.nodeType===3){const raw=child.textContent;const re=/(?:√(?:\d+|[a-zαβθ])|[a-zA-Zαβθ0-9]+(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+|[₀₁₂₃₄₅₆₇₈₉₊₋ₙ]+)|(?:\d+(?:\.\d+)?|[a-zA-Zαβθπ]+)\/(?:\d+(?:\.\d+)?|[a-zA-Zαβθπ]+))/gu;let m,last=0,frag=document.createDocumentFragment(),found=false;while((m=re.exec(raw))){found=true;frag.append(document.createTextNode(raw.slice(last,m.index)));const span=document.createElement('span');span.className='inline-math';span.innerHTML=katex.renderToString(mathsText(m[0]),{throwOnError:true,strict:'ignore',output:'htmlAndMathml'});frag.append(span);last=re.lastIndex;}if(found){frag.append(document.createTextNode(raw.slice(last)));child.replaceWith(frag);}}}};walk(root);
}
