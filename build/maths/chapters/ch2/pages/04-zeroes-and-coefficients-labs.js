(function(){
function m(x){return String(x).replace('-','−');}
function draw(){
  var p=+$('zc-p').value,q=+$('zc-q').value,a=+$('zc-a').value;$('zc-pl').textContent=m(p);$('zc-ql').textContent=m(q);$('zc-al').textContent=m(a);
  var O=$('zc-o');if(a===0){O.innerHTML='a cannot be 0: then there is no x² term and the polynomial is not quadratic.';return;}
  var b=-a*(p+q),c=a*p*q;
  function fx(v,s){return (v<0?' − ':' + ')+nf(Math.abs(v))+s;}
  O.innerHTML='p(x) = '+(a===1?'':a===-1?'−':m(a))+'(x '+(p<0?'+ '+nf(-p):'− '+nf(p))+')(x '+(q<0?'+ '+nf(-q):'− '+nf(q))+')<br>= '+(a===1?'':a===-1?'−':m(a))+'[x² − ('+nf(p+q)+')x + ('+nf(p*q)+')]<br>= <b>'+polyStr([a,b,c])+'</b>, so a = '+m(a)+', b = '+nf(b)+', c = '+nf(c)+'.<br>'+
   'Sum of zeroes: '+nf(p)+' + '+nf(q)+' = <b>'+nf(p+q)+'</b> &nbsp;and&nbsp; −b/a = −('+nf(b)+')/'+(a<0?'('+m(a)+')':m(a))+' = <b>'+nf(-b/a)+'</b> ✓<br>'+
   'Product: '+nf(p)+' × '+nf(q)+' = <b>'+nf(p*q)+'</b> &nbsp;and&nbsp; c/a = '+nf(c)+'/'+(a<0?'('+m(a)+')':m(a))+' = <b>'+nf(c/a)+'</b> ✓<br><span style="color:var(--muted)">Change a: b and c change, but −b/a and c/a stay the same, because the zeroes did not change.</span>';
}
['zc-p','zc-q','zc-a'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
