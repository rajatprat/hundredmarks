(function(){
var Pk=$('bd-q');
[['6, 9, 12, …',['6','3','8']],['6, 3, 0, …',['6','-3','8']],['−7, −9, …',['-7','-2','8']],['1.0, 1.1, …',['1.0','0.1','8']],['0, 1½, 3, …',['0','3/2','8']],['2, 2, 2, …',['2','0','8']],['Ladder',['45','-2','8']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('bd-a').value=t[1][0];$('bd-d').value=t[1][1];$('bd-n').value=t[1][2];run();};Pk.appendChild(b);});
function dec(q,orig){/* show as decimal if user typed decimals */return orig.indexOf('.')>=0?String(+(q.n/q.d).toFixed(6)).replace('-','−'):Qs(q);}
function run(){
  var A=$('bd-a').value,D=$('bd-d').value,a=Qp(A),d=Qp(D),n=parseInt($('bd-n').value,10),O=$('bd-o'),G=$('bd-g');$('bd-e').textContent='';
  if(!a||!d){$('bd-e').textContent='Use numbers, fractions (3/2) or decimals (0.1).';O.innerHTML='';G.innerHTML='';return;}
  if(!(n>=2&&n<=20)){$('bd-e').textContent='Number of terms: 2 to 20.';O.innerHTML='';G.innerHTML='';return;}
  var useDec=(A+D).indexOf('.')>=0,t=[],L=[];
  for(var i=0;i<n;i++){t.push(Qadd(a,Qmul(Q(i),d)));}
  function f(q){return useDec?dec(q,'.'):Qs(q);}
  L.push('a = '+f(a)+', d = '+f(d)+(Qz(d)?' (d = 0: every term is the same)':d.n<0?' (d negative: terms decrease)':' (d positive: terms increase)'));
  L.push('<b>'+t.map(f).join(', ')+', …</b>');
  L.push('How each term is made: '+t.slice(0,4).map(function(q,i){return i===0?'a₁ = '+f(a):'a'+String.fromCharCode(8321+i)+' = '+f(t[i-1])+(d.n<0?' − '+f(Q(-d.n,d.d)):' + '+f(d))+' = '+f(q);}).join('; ')+' …');
  O.innerHTML=L.join('<br>');
  G.innerHTML=barsSVG(t.map(function(q){return q.n/q.d;}),{labels:t.map(f),label:'Bars showing the terms of the AP'});
}
$('bd-go').onclick=run;['bd-a','bd-d','bd-n'].forEach(function(k){$(k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
