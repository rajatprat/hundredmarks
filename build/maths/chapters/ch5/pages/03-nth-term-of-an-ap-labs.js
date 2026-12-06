(function(){
var Pk=$('nt-q');
[['Example 3: a₁₀ of 2, 7, 12',['2','5','10','47']],['Example 4: −81 in 21, 18, …',['21','-3','35','-81']],['Example 6: 301?',['5','6','10','301']],['Ex 5.2 Q6: −150?',['11','-3','10','-150']],['Fractions',['-3','5/2','11','22']],['Decimals',['-18.9','2.5','10','3.6']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('nt-a').value=t[1][0];$('nt-d').value=t[1][1];$('nt-n').value=t[1][2];$('nt-v').value=t[1][3];(/\?|−81|−150/.test(t[0])?two:one)();};Pk.appendChild(b);});
function get(){var A=$('nt-a').value,D=$('nt-d').value,a=Qp(A),d=Qp(D);$('nt-e').textContent='';if(!a||!d){$('nt-e').textContent='a and d must be numbers, fractions or decimals.';$('nt-o').innerHTML='';return null;}return{a:a,d:d,dec:(A+D+$('nt-v').value).indexOf('.')>=0};}
function F(q,dec){return dec?String(+(q.n/q.d).toFixed(6)).replace('-','−'):Qs(q);}
function b(q,dec){return q.n<0?'('+F(q,dec)+')':F(q,dec);}
function one(){var g=get();if(!g)return;var n=parseInt($('nt-n').value,10);
  if(!(n>=1)||String(n)!==$('nt-n').value.trim()){$('nt-e').textContent='n must be a positive whole number.';$('nt-o').innerHTML='';return;}
  var an=Qadd(g.a,Qmul(Q(n-1),g.d));
  $('nt-o').innerHTML='aₙ = a + (n − 1)d<br>a<sub>'+n+'</sub> = '+F(g.a,g.dec)+' + ('+n+' − 1) × '+b(g.d,g.dec)+' = '+F(g.a,g.dec)+' + '+(n-1)+' × '+b(g.d,g.dec)+' = '+F(g.a,g.dec)+' + '+b(Qmul(Q(n-1),g.d),g.dec)+' = <b>'+F(an,g.dec)+'</b>';}
function two(){var g=get();if(!g)return;var v=Qp($('nt-v').value);
  if(!v){$('nt-e').textContent='Type the number to look for.';$('nt-o').innerHTML='';return;}
  var L=['Set aₙ = '+F(v,g.dec)+': '+F(g.a,g.dec)+' + (n − 1) × '+b(g.d,g.dec)+' = '+F(v,g.dec)];
  if(Qz(g.d)){L.push(Qz(Qsub(v,g.a))?'d = 0, so <b>every</b> term equals '+F(v,g.dec)+'.':'d = 0, so every term is '+F(g.a,g.dec)+'. <span class="bad"><b>'+F(v,g.dec)+' is not a term.</b></span>');$('nt-o').innerHTML=L.join('<br>');return;}
  var r=Qsub(v,g.a);L.push('(n − 1) × '+b(g.d,g.dec)+' = '+F(v,g.dec)+' − '+b(g.a,g.dec)+' = '+F(r,g.dec));
  var m=Qdiv(r,g.d);L.push('n − 1 = '+F(r,g.dec)+' ÷ '+b(g.d,g.dec)+' = '+Qs(m));var n=Qadd(m,Q(1));L.push('n = '+Qs(m)+' + 1 = <b>'+Qs(n)+'</b>');
  if(n.d!==1)L.push('<span class="bad"><b>n is not a whole number, so '+F(v,g.dec)+' is not a term of this AP.</b></span>');
  else if(n.n<1)L.push('<span class="bad"><b>n is not positive, so '+F(v,g.dec)+' is not a term of this AP.</b></span> (The AP moves away from this number.)');
  else L.push('<span class="ok"><b>'+F(v,g.dec)+' is the '+n.n+(n.n%10===1&&n.n%100!==11?'st':n.n%10===2&&n.n%100!==12?'nd':n.n%10===3&&n.n%100!==13?'rd':'th')+' term.</b></span>');
  $('nt-o').innerHTML=L.join('<br>');}
$('nt-go1').onclick=one;$('nt-go2').onclick=two;$('nt-n').addEventListener('keydown',function(e){if(e.key==='Enter')one();});$('nt-v').addEventListener('keydown',function(e){if(e.key==='Enter')two();});two();
})();
