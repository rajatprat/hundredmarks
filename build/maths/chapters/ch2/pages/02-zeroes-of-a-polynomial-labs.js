(function(){
var Q=$('sp-q');
[[2,-8,6],[3,5,-2],[6,-7,-3],[1,-2,-8],[4,-4,1],[4,8,0],[1,0,-15],[1,1,1]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=poly(t[0],t[1],t[2]);b.onclick=function(){$('sp-a').value=t[0];$('sp-b').value=t[1];$('sp-c').value=t[2];run();};Q.appendChild(b);});
function sg(n){return n<0?' − '+Math.abs(n):' + '+n;}
function cf(n,v,first){if(n===0)return '';var a=Math.abs(n),s=(n<0?(first?'−':' − '):(first?'':' + '));return s+(a===1&&v?'':a)+v;}
function poly(a,b,c){var s=cf(a,'x²',true)+cf(b,'x',false)+(c?(c<0?' − ':' + ')+Math.abs(c):'');return s||'0';}
function lin(p,q,v){v=v||'x';return '('+(p===1?'':p===-1?'−':String(p).replace('-','−'))+v+(q<0?' − '+(-q):q>0?' + '+q:'')+')';}
function ri(id){var v=($(id).value||'').trim().replace('−','-');return /^-?\d+$/.test(v)?parseInt(v,10):null;}
function run(){
  var a=ri('sp-a'),b=ri('sp-b'),c=ri('sp-c'),O=$('sp-o');$('sp-e').textContent='';
  if(a===null||b===null||c===null||a===0||Math.abs(a)>99||Math.abs(b)>999||Math.abs(c)>999){$('sp-e').textContent='Enter whole numbers, with a not 0 (up to 2–3 digits).';O.innerHTML='';return;}
  var L=['<b>'+poly(a,b,c)+'</b>'];
  if(c===0){var g=gcd(a,b);if(a<0)g=-g;L.push('No constant term, so take out the common factor '+(g===1?'':g)+'x:');
    L.push(poly(a,b,c)+' = '+(g===1?'':g===-1?'−':g)+'x'+lin(a/g,b/g));L.push('Zeroes: x = 0 and x = '+frac(-b/a)+'.');O.innerHTML=L.join('<br>');return;}
  var P=a*c,m=null,n=null;
  for(var i=1;i<=Math.abs(P)||i===1;i++){if(P!==0&&P%i)continue;var j=P/i;[[i,j],[-i,-j]].forEach(function(t){if(m===null&&t[0]+t[1]===b){m=t[0];n=t[1];}});if(m!==null)break;if(i>Math.abs(P))break;}
  L.push('a × c = '+a+' × '+String(c).replace('-','−')+' = '+String(P).replace('-','−')+'. We need two numbers with product '+String(P).replace('-','−')+' and sum '+String(b).replace('-','−')+'.');
  if(m===null){
    var r=quadRoots(a,b,c);
    L.push('<span class="bad">No such pair of whole numbers exists</span>, so this cannot be split with whole numbers.');
    if(b===0&&c*a<0){L.push('But it has the form ax² − k: use a² − b² = (a − b)(a + b). Zeroes: x = ±√'+frac(-c/a)+', that is, '+nf(r[1])+' and '+nf(r[0])+'.');}
    else if(!r.length)L.push('In fact this polynomial has <b>no real zeroes</b> at all: its graph never meets the x-axis (see the next page).');
    else L.push('Its zeroes are not rational: about '+r.map(nf).join(' and ')+'. (You will find such zeroes with the quadratic formula in Chapter 4.)');
    O.innerHTML=L.join('<br>');return;}
  if(Math.abs(m)<Math.abs(n)||(Math.abs(m)===Math.abs(n)&&m>n)){var t=m;m=n;n=t;}
  L.push('The numbers are <b>'+String(m).replace('-','−')+'</b> and <b>'+String(n).replace('-','−')+'</b> (check: '+String(m).replace('-','−')+' × '+String(n).replace('-','−')+' = '+String(P).replace('-','−')+', '+String(m).replace('-','−')+' + '+String(n).replace('-','−')+' = '+String(b).replace('-','−')+').');
  L.push('Split: '+cf(a,'x²',true)+cf(m,'x',false)+cf(n,'x',false)+(c<0?' − ':' + ')+Math.abs(c));
  var g1=gcd(a,m);if(a<0)g1=-g1;var p=a/g1,q=m/g1,g2=n/p;
  if(Math.abs(g2-Math.round(g2))<1e-9&&Math.abs(g2*q-c)<1e-9){
    L.push('Group: '+(g1===1?'':g1===-1?'−':g1)+'x'+lin(p,q)+(g2<0?' − ':' + ')+Math.abs(g2)+lin(p,q));
    L.push('= '+lin(g1,g2)+lin(p,q));
  }
  var r1=-q/p,r2=-g2/g1;var zs=[r1,r2].sort(function(x,y){return x-y;});
  L.push(Math.abs(r1-r2)<1e-9?'Zeroes: <b>'+frac(r1)+'</b> and <b>'+frac(r2)+'</b> (two equal zeroes: a perfect square).':'Zeroes: <b>'+frac(zs[0])+'</b> and <b>'+frac(zs[1])+'</b>.');
  O.innerHTML=L.join('<br>');
}
$('sp-go').onclick=run;['sp-a','sp-b','sp-c'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
