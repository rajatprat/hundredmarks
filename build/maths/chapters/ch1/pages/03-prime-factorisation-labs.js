(function(){
var Q=$('pf-q');
[60,140,3825,5005,7429,32760,123456789,1024].forEach(function(n){var b=document.createElement('button');b.type='button';b.textContent=fmtN(n);b.onclick=function(){$('pf-n').value=n;run();};Q.appendChild(b);});
function run(){
  var n=readInt('pf-n',2,1e10),O=$('pf-o'),T=$('pf-t');$('pf-e').textContent='';
  if(n===null){$('pf-e').textContent='Type a whole number from 2 to 10,000,000,000.';O.innerHTML='';T.innerHTML='';return;}
  var ps=primeList(n),cur=n,rows='';
  ps.forEach(function(p){rows+='<tr><td>'+p+'</td><td>'+fmtN(cur)+'</td></tr>';cur/=p;});
  rows+='<tr><td></td><td>1</td></tr>';
  var f=factorize(n);
  if(ps.length===1){O.innerHTML='<b>'+fmtN(n)+'</b> is <span class="ok">prime</span>. Its prime factorisation is just '+fmtN(n)+' itself.';T.innerHTML='';return;}
  O.innerHTML='<b>'+fmtN(n)+' = '+ps.join(' × ')+'</b><br>With powers: <b>'+fmtN(n)+' = '+powStr(f)+'</b><br>Check: multiplying these primes back gives '+fmtN(ps.reduce(function(a,b){return a*b;},1))+' ✓';
  var tree=ps.length<=14?factorTreeSVG(n).svg:'<p style="color:#5b6272">(The tree is too tall to draw here; the ladder shows the same primes.)</p>';
  T.innerHTML='<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><table style="width:auto;margin:0"><thead><tr><th>÷</th><th>Ladder</th></tr></thead><tbody>'+rows+'</tbody></table><div style="flex:1 1 280px">'+tree+'</div></div>';
}
$('pf-b').onclick=run;$('pf-n').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
