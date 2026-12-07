(function(){
function cm(){var v=readInt('cm-a',1,1e12);if(v===null){$('cm-o').innerHTML='Enter the amount you paid, in rupees.';$('cm-g').innerHTML='';return;}
 var t=v<=5000000?0:(v<=20000000?1:2),N=['District Commission','State Commission','National Commission'],R=['up to ₹50 lakh','above ₹50 lakh to ₹2 crore','above ₹2 crore'],h='';
 N.forEach(function(n,i){h+='<div style="padding:8px;margin:4px 0;border-radius:8px;border:2px solid '+(i===t?'#16a34a':'#e2e8f0')+';background:'+(i===t?'#f0fdf4':'#fff')+'"><b>'+n+'</b> · '+R[i]+(i===t?' ← <b>yours</b>':'')+'</div>';});
 $('cm-g').innerHTML=h;var old=v<=10000000?'District':(v<=100000000?'State':'National');
 $('cm-o').innerHTML='₹'+fmtN(v)+' → <b>'+N[t]+'</b> (current limits, 2021 rules).'+(old!==N[t].split(' ')[0]?' Under the old limits NCERT gives, this would have gone to the <b>'+old+'</b> Commission.':'')+(t===0?' Most everyday complaints (phones, appliances, fees, tickets) go here.':'');}
$('cm-a').oninput=cm;cm();
var S=[['g','She purchases a wall clock from a retail outlet.'],['c','She realises that the dealer has given her defective material.'],['e','She goes and complains to the dealer and the branch office, to no effect.'],['b','She engages a professional person.'],['a','She files a case in the District Consumer Disputes Redressal Commission.'],['d','She starts attending the commission proceedings.'],['f','She is asked to produce the bill and warranty before the commission.'],['h','Within a few months, the dealer is ordered to replace her clock with a new one at no extra cost.']];
var sh=S.slice(),done;
function reset(){done=0;for(var i=sh.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=sh[i];sh[i]=sh[j];sh[j]=t;}var q=$('ar-q');q.innerHTML='';
 sh.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent='('+s[0]+') '+s[1];b.style.textAlign='left';b.onclick=function(){if(b.disabled)return;
  var ok=s[0]===S[done][0]||((done===3||done===4)&&(s[0]==='a'||s[0]==='b'));if(ok){done++;b.disabled=true;b.textContent=done+'. '+s[1];b.style.background='#dcfce7';
   $('ar-o').innerHTML=done===S.length?'<span class="ok">Done!</span> Order: g, c, e, b, a, d, f, h. Steps (b) and (a) can also be swapped: she may file the case first and then engage a professional. Both are accepted.':'<span class="ok">Right.</span> Step '+done+' done. What comes next?';}
  else $('ar-o').innerHTML='<span class="bad">Not yet.</span> Think: what has to happen before that?';};q.appendChild(b);});
 $('ar-o').innerHTML='Tap the steps in the order they happen.';}
$('ar-r').onclick=reset;reset();
})();
