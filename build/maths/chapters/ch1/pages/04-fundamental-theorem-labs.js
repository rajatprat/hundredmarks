(function(){
function draw(){
  var a=+$('pw-a').value,n=+$('pw-n').value;$('pw-al').textContent=a;$('pw-nl').textContent=n;
  var f=factorize(a),fn={};Object.keys(f).forEach(function(p){fn[p]=f[p]*n;});
  var v=BigInt(a)**BigInt(n),vs=v.toString(),last=vs.slice(-1);
  var has2=!!f[2],has5=!!f[5];
  var show=vs.length>40?vs.slice(0,18)+'…'+vs.slice(-18)+' ('+vs.length+' digits)':BigInt(vs).toLocaleString('en-IN');
  var why;
  if(has2&&has5)why='Its prime factors include <b>both 2 and 5</b>, so it is divisible by 10 and <span class="ok">ends in 0</span>, for every power n.';
  else if(!has2&&!has5)why='There is <b>no 2 and no 5</b> among its primes, so it can <span class="bad">never end in 0</span>, whatever n is.';
  else if(has2)why='It has the prime 2 but <b>no 5</b>. By the Fundamental Theorem, no 5 can ever appear, so it can <span class="bad">never end in 0</span>.';
  else why='It has the prime 5 but <b>no 2</b>. By the Fundamental Theorem, no 2 can ever appear, so it can <span class="bad">never end in 0</span> (it always ends in 5).';
  $('pw-o').innerHTML=a+'<sup>'+n+'</sup> = <b>'+show+'</b> &nbsp;(last digit <b>'+last+'</b>)<br>Prime factorisation: '+a+' = '+powStr(f)+', so '+a+'<sup>'+n+'</sup> = <b>'+powStr(fn)+'</b><br>'+why;
}
['pw-a','pw-n'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
