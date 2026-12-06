(function(){
function draw(){
  var a=+$('t12-a').value,d=+$('t12-d').value;$('t12-al').textContent=a;$('t12-dl').textContent=d+(isPrime(d)?' (prime)':' (not prime)');
  var a2=a*a,d1=a2%d===0,d2=a%d===0,s;
  s='a = '+a+' = '+powStr(factorize(a))+', &nbsp; a² = '+a2+' = '+powStr(factorize(a2))+'<br>';
  s+='Does '+d+' divide a² = '+a2+'? '+(d1?'<span class="ok">yes</span> ('+a2+' = '+d+' × '+(a2/d)+')':'<span class="bad">no</span>')+'. &nbsp; Does '+d+' divide a = '+a+'? '+(d2?'<span class="ok">yes</span>':'<span class="bad">no</span>')+'.<br>';
  if(!d1)s+='The theorem only talks about divisors of a², so there is nothing to check here. Move the sliders.';
  else if(d2)s+='Both are yes'+(isPrime(d)?', exactly as Theorem 1.2 promises for the prime '+d+'.':'. (It happens to work this time, but '+d+' is not prime, so the theorem does not promise it.)');
  else s+='<b>'+d+' divides a² but not a.</b> This can happen only because '+d+' is <b>not prime</b>. With a prime divisor it is impossible.';
  $('t12-o').innerHTML=s;
}
['t12-a','t12-d'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
