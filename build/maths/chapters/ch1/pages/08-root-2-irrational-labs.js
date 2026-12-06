(function(){
var P=$('pg-p'),O=$('pg-o');
[2,3,5,7,11,13,4,9].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent='√'+n;b.onclick=function(){show(n,b);};P.appendChild(b);if(i===0)setTimeout(function(){show(n,b);},0);});
function show(p,btn){
  [].forEach.call(P.children,function(x){x.classList.toggle('on',x===btn);});
  var r=Math.sqrt(p),sq=r%1===0,L=[];
  L.push('1. Assume, to the contrary, that √'+p+' is rational.');
  L.push('2. Then √'+p+' = a/b, where a and b are coprime integers and b ≠ 0.');
  L.push('3. So b√'+p+' = a. Squaring both sides: <b>'+p+'b² = a²</b>.');
  L.push('4. So '+p+' divides a².');
  if(!sq){
    L.push('5. '+p+' is prime, so by Theorem 1.2, <b>'+p+' divides a</b>. Write a = '+p+'c.');
    L.push('6. Then '+p+'b² = '+(p*p)+'c², so <b>b² = '+p+'c²</b>. So '+p+' divides b², and hence <b>'+p+' divides b</b>.');
    L.push('7. '+p+' divides both a and b. This <b>contradicts</b> that a and b are coprime.');
    L.push('8. So the assumption is false: <span class="ok">√'+p+' is irrational.</span> ∎');
  } else {
    L.push('5. <span class="bad">Stop.</span> We want "'+p+' divides a² ⇒ '+p+' divides a", but '+p+' is <b>not prime</b>, so Theorem 1.2 cannot be used. (Example: '+p+' divides '+r+'² = '+p+', but '+p+' does not divide '+r+'.)');
    L.push('6. No contradiction can be reached, and none should be: √'+p+' = '+r+' = '+r+'/1 is <b>rational</b>. Check: a = '+r+', b = 1 gives '+p+' × 1² = '+p+' = '+r+'² ✓');
  }
  O.innerHTML=L.join('<br>');
}
})();
