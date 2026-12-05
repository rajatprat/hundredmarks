// Shared by build-time rendering and live lesson widgets.
const subscript='₀₁₂₃₄₅₆₇₈₉',superscript='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
const escapeText=s=>s.replace(/\\/g,'\\textbackslash{}').replace(/[{}%&#_$]/g,c=>'\\'+c).replace(/\^/g,'\\textasciicircum{}').replace(/~/g,'\\textasciitilde{}');
const text=s=>'\\text{'+escapeText(s)+'}';
export function chemistryTex(html,document){
 const root=document.createElement('div');root.innerHTML=html;
 const conditions=[];
 for(const e of root.querySelectorAll('.arrow-cond')){const label=e.querySelector('small')?.textContent||'';const marker='§'+conditions.length+'§';conditions.push(label);e.replaceWith(marker)}
 for(const e of root.querySelectorAll('sub'))e.replaceWith(e.textContent);
 for(const e of root.querySelectorAll('sup'))e.replaceWith('^{'+e.textContent.replaceAll('−','-')+'}');
 for(const e of root.querySelectorAll('br'))e.replaceWith('\n');
 let raw=root.textContent.replace(/[₀-₉]/g,c=>String(subscript.indexOf(c))).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,s=>'^{'+[...s].map(c=>superscript.indexOf(c)<10?superscript.indexOf(c):c==='⁺'?'+':'-').join('')+'}').replaceAll('−','-').replaceAll('–','-').replaceAll('·','.').replaceAll('1½','3/2').replaceAll('½','1/2');
 raw=raw.replace(/—\((.*?)\)→/g,(_,label)=>{const marker='§'+conditions.length+'§';conditions.push(label);return marker});
 const formula=/^(?:(?:\d+(?:\/\d+)?)\s*)?(?:e\^\{[^}]+\}|(?:[A-Z][a-z]?\d*|\([A-Za-z0-9]+\)\d+)(?:(?:[A-Z][a-z]?\d*|\([A-Za-z0-9]+\)\d+)|[-=](?=[A-Z])|\^\{[^}]+\}|\((?:s|l|g|aq)\)|\.\d*(?:\/\d+)?(?=[A-Z]))*)(?![a-zA-Z0-9])/;
 const lines=raw.split('\n').map(line=>{
  let tex='',plain='';const flush=()=>{if(plain){tex+=text(plain);plain=''}};
  while(line.length){
   let m=line.match(/^§(\d+)§/);if(m){flush();tex+='\\xrightarrow{'+text(conditions[+m[1]])+'}';line=line.slice(m[0].length);continue}
   m=line.match(formula);if(m&&m[0]){flush();tex+='\\ce{'+m[0]+'}';line=line.slice(m[0].length);continue}
   const c=line[0];const ops={'→':'\\longrightarrow','⇌':'\\rightleftharpoons','↔':'\\longleftrightarrow','+':'+','=':'=','>':'>','×':'\\times','↑':'\\uparrow','↓':'\\downarrow'};
   if(ops[c]){flush();tex+=' '+ops[c]+' ';}else plain+=c;
   line=line.slice(1);
  }flush();return tex;
 }).filter(s=>s.trim());
 return lines;
}
