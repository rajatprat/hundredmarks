(function(){
var Q=$('pc-q');
[91,97,1,2,51,221,2027,1001,7429].forEach(function(n){var b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=function(){$('pc-n').value=n;run();};Q.appendChild(b);});
function run(){
  var n=readInt('pc-n',1,1e10),O=$('pc-o');$('pc-e').textContent='';
  if(n===null){$('pc-e').textContent='Type a whole number from 1 to 10,000,000,000.';O.innerHTML='';return;}
  if(n===2||n===3){O.innerHTML='<b>'+n+'</b> is <span class="ok">prime</span>: its only factors are 1 and '+n+'. (There is no smaller prime to test.)';return;}
  if(n===1){O.innerHTML='<b>1</b> has only one factor (itself). It is <b>neither prime nor composite</b>.';return;}
  var r=Math.sqrt(n),ps=[];for(var d=2;d<=r;d++)if(isPrime(d))ps.push(d);
  var hit=null,rows=[];
  for(var i=0;i<ps.length;i++){var p=ps[i];if(n%p===0){hit=p;rows.push('÷ '+p+' = '+fmtN(n/p)+' exactly <span class="bad">← a factor!</span>');break;}
    if(rows.length<12)rows.push('÷ '+p+' leaves remainder '+(n%p));else if(rows.length===12)rows.push('… (and so on)');}
  var s='√'+fmtN(n)+' ≈ '+(Math.round(r*100)/100)+', so we test the primes up to '+Math.floor(r)+(ps.length?': '+(ps.length>15?ps.slice(0,15).join(', ')+', … ('+ps.length+' primes)':ps.join(', ')):' (there are none)')+'.<div class="work">'+(rows.length?fmtN(n)+' '+rows.join('<br>'+fmtN(n)+' '):'nothing to test')+'</div>';
  if(hit)s+='<b>'+fmtN(n)+' = '+hit+' × '+fmtN(n/hit)+'</b>, so it is <span class="bad">composite</span>.';
  else s+='No prime up to √'+fmtN(n)+' divides it, so <b>'+fmtN(n)+'</b> is <span class="ok">prime</span>.';
  O.innerHTML=s;}
$('pc-b').onclick=run;$('pc-n').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
