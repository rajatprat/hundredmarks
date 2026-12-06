(function(){
/* parse "3", "-2", "3/4", "-1/2" into [num,den] */
function pf(t){t=(t||'').trim().replace(/−/g,'-').replace(/\s/g,'');var m=t.match(/^(-?\d+)(?:\/(\d+))?$/);if(!m)return null;var n=+m[1],d=m[2]?+m[2]:1;if(!d)return null;var g=gcd(n,d)||1;return[n/g,d/g];}
function fs(f){return f[1]===1?String(f[0]).replace('-','−'):(f[0]<0?'−':'')+Math.abs(f[0])+'/'+f[1];}
function run(){
  var s=pf($('sb-s').value),p=pf($('sb-p').value),O=$('sb-o');$('sb-e').textContent='';
  if(!s||!p){$('sb-e').textContent='Type whole numbers or fractions like 3/4 or −1/2.';O.innerHTML='';return;}
  var k=lcm(s[1],p[1]);
  var b=-s[0]*k/s[1],c=p[0]*k/p[1];
  function t(v,x){return v===0?'':(v<0?' − ':' + ')+(Math.abs(v)===1&&x?'':Math.abs(v))+x;}
  var L=['x² − (sum)x + (product) = x² − ('+fs(s)+')x + ('+fs(p)+')'];
  function ft(fr,x){if(fr[0]===0)return '';var v=Math.abs(fr[0]),m=fr[1]===1?(v===1&&x?'':v):v+'/'+fr[1];return (fr[0]<0?' − ':' + ')+m+(x?(fr[1]>1?' ':'')+x:'');}
  L.push('= x²'+ft([-s[0],s[1]],'x')+ft(p,''));
  if(k>1)L.push('Multiply by k = '+k+' to clear the fractions:');
  L.push(k>1?'<b>'+k+'x²'+t(b,'x')+t(c,'')+'</b>':'This is already the answer: <b>x²'+t(b,'x')+t(c,'')+'</b>');
  var r=quadRoots(k,b,c);
  L.push(r.length===2?'Its zeroes are '+r.map(nf).join(' and ')+'. Check: sum = '+frac(r[0]+r[1])+', product = '+frac(r[0]*r[1])+' ✓':r.length===1?'It has two equal zeroes, both '+nf(r[0])+'.':'<span style="color:var(--muted)">This polynomial has no real zeroes (its graph does not meet the x-axis), but the answer is still correct.</span>');
  O.innerHTML=L.join('<br>');
}
$('sb-go').onclick=run;['sb-s','sb-p'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
