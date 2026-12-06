(function(){
var Pk=$('qf-q');
[['Example 1',['2','-7','3']],['x² − 2x − 4',['1','-2','-4']],['Negative a',['-1','6','-7']],['Pole',['1','7','-60']],['Equal roots',['9','-12','4']],['No real roots',['2','-4','3']],['Fractions',['1','-1/2','-1/2']],['Decimals',['0.5','1.5','-2']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('qf-a').value=t[1][0];$('qf-b').value=t[1][1];$('qf-c').value=t[1][2];run();};Pk.appendChild(b);});
function co(n,v,first){if(n===0)return '';var s=n<0?(first?'−':' − '):(first?'':' + '),a=Math.abs(n);return s+((a===1&&v)?'':a)+v;}
function quad(a,b,c){return co(a,'x²',true)+co(b,'x',false)+co(c,'',false)+' = 0';}
function p(n){return n<0?'('+mn(n)+')':String(n);}
function run(){
  var O=$('qf-o');$('qf-e').textContent='';
  var q=['a','b','c'].map(function(k){return Qp($('qf-'+k).value||'');});
  if(q.some(function(x){return !x;})){$('qf-e').textContent='Use numbers, fractions (1/2) or decimals (0.5).';O.innerHTML='';return;}
  if(Qz(q[0])){$('qf-e').textContent='a cannot be 0 (then it is not quadratic).';O.innerHTML='';return;}
  var L=[],l=q.reduce(function(m,x){return lcm(m,x.d);},1);
  var a=q[0].n*(l/q[0].d),b=q[1].n*(l/q[1].d),c=q[2].n*(l/q[2].d);
  if(Math.abs(b*b)>1e12||Math.abs(4*a*c)>1e12){$('qf-e').textContent='Numbers too large.';O.innerHTML='';return;}
  if(l>1)L.push('Clear fractions/decimals: multiply every term by '+l+': <b>'+quad(a,b,c)+'</b>');
  var g=gcd(gcd(Math.abs(a),Math.abs(b)),Math.abs(c));if(g>1){a/=g;b/=g;c/=g;L.push('Divide every term by the common factor '+g+': <b>'+quad(a,b,c)+'</b>');}
  if(a<0){a=-a;b=-b;c=-c;L.push('a is negative: multiply every term by −1 (the roots do not change): <b>'+quad(a,b,c)+'</b>');}
  L.push('<b>Step 1.</b> a = '+mn(a)+', b = '+mn(b)+', c = '+mn(c));
  var D=b*b-4*a*c,o=quadExact(a,b,c);
  L.push('<b>Step 2.</b> D = b² − 4ac = '+p(b)+'² − 4 × '+p(a)+' × '+p(c)+' = '+(b*b)+' '+(4*a*c<0?'+ '+Math.abs(4*a*c):'− '+(4*a*c))+' = <b>'+mn(D)+'</b>');
  if(D<0){L.push('D is <b>negative</b>. No real number has a negative square, so this equation has <b>no real roots</b>.');O.innerHTML=L.join('<br>');return;}
  var rt=o.surd?'√'+D+' = √('+(o.surd[0]*o.surd[0])+' × '+o.surd[1]+') = '+surdStr(o.surd[0],o.surd[1]):(D===0?'√0 = 0':'√'+D+' = '+Math.round(Math.sqrt(D)));
  L.push('<b>Step 3.</b> '+rt+(o.surd&&o.surd[0]===1?' (cannot be simplified)':''));
  var sq=o.surd?surdStr(o.surd[0],o.surd[1]):String(Math.round(Math.sqrt(D)));
  var nb=b===0?'':mn(-b)+' ';L.push('<b>Step 4.</b> x = (−b ± √D)/2a = ('+nb+'±'+' '+sq+')/'+p(2*a));
  if(D===0)L.push('D = 0, so both roots are the same: x = '+mn(-b)+'/'+p(2*a)+' = <b>'+o.exact[0]+'</b> (repeated). <span class="ok">Two equal roots.</span>');
  else if(o.rational){var s=Math.round(Math.sqrt(D));L.push(b===0?'x = '+s+'/'+p(2*a)+' = <b>'+o.exact[0]+'</b> &nbsp; or &nbsp; x = −'+s+'/'+p(2*a)+' = <b>'+o.exact[1]+'</b>':'x = ('+mn(-b)+' + '+s+')/'+p(2*a)+' = <b>'+o.exact[0]+'</b> &nbsp; or &nbsp; x = ('+mn(-b)+' − '+s+')/'+p(2*a)+' = <b>'+o.exact[1]+'</b>');}
  else L.push('Simplify (cancel any factor common to every term): <b>x = '+o.pm+'</b><br>So x = '+o.exact[0]+' ≈ '+nf(o.v[1]).replace('≈ ','')+' &nbsp; or &nbsp; x = '+o.exact[1]+' ≈ '+nf(o.v[0]).replace('≈ ',''));
  O.innerHTML=L.join('<br>');
}
$('qf-go').onclick=run;['a','b','c'].forEach(function(k){$('qf-'+k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
