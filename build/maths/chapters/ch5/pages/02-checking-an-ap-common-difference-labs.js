(function(){
var Pk=$('ck-q');
[['Example 1','3/2, 1/2, -1/2, -3/2'],['4, 10, 16, 22','4, 10, 16, 22'],['−2, 2, −2, 2','-2, 2, -2, 2, -2'],['1,1,1,2,2,2','1, 1, 1, 2, 2, 2, 3'],['Decimals','-1.2, -3.2, -5.2, -7.2'],['Squares','1, 9, 25, 49'],['1, 25, 49, 73','1, 25, 49, 73']].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('ck-in').value=t[1];run();};Pk.appendChild(b);});
function run(){
  var raw=$('ck-in').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s;}),O=$('ck-o');$('ck-e').textContent='';
  var v=raw.map(Qp);
  if(v.some(function(x){return !x;})){$('ck-e').textContent='Each term must be a number, fraction (3/2) or decimal. Simplify surds first (√8 = 2√2).';O.innerHTML='';return;}
  if(v.length<3||v.length>15){$('ck-e').textContent='Type 3 to 15 terms.';O.innerHTML='';return;}
  var dec=raw.join('').indexOf('.')>=0;function f(q){return dec?String(+(q.n/q.d).toFixed(6)).replace('-','−'):Qs(q);}
  function b(q){return q.n<0?'('+f(q)+')':f(q);}
  var L=[],D=[],ok=true;
  for(var i=1;i<v.length;i++){var d=Qsub(v[i],v[i-1]);D.push(d);var same=Qz(Qsub(d,D[0]));if(!same)ok=false;
    L.push('a'+(i+1)+' − a'+i+' = '+f(v[i])+' − '+b(v[i-1])+' = <b>'+f(d)+'</b> '+(same?'<span class="ok">✓</span>':'<span class="bad">✗ different</span>'));}
  if(ok){var d0=D[0],n1=Qadd(v[v.length-1],d0),n2=Qadd(n1,d0);L.push('<span class="ok"><b>All differences are equal: it is an AP.</b></span> a = '+f(v[0])+', d = '+f(d0)+'. Next two terms: <b>'+f(n1)+', '+f(n2)+'</b>.');}
  else L.push('<span class="bad"><b>The differences are not all equal: not an AP.</b></span>');
  O.innerHTML=L.join('<br>');
}
$('ck-go').onclick=run;$('ck-in').addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});run();
})();
