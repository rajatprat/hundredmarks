(function(){
var Pk=$('gs-q');
[['Gauss 1 to 10',['1','1','10']],['Money box',['100','50','21']],['Example 11',['8','-5','22']],['2, 7, 12 (10 terms)',['2','5','10']],['Fractions',['1/15','1/60','11']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('gs-a').value=t[1][0];$('gs-d').value=t[1][1];$('gs-n').value=t[1][2];run();};Pk.appendChild(b);});
function b(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function run(){
  var a=Qp($('gs-a').value),d=Qp($('gs-d').value),n=parseInt($('gs-n').value,10),O=$('gs-o'),G=$('gs-g');$('gs-e').textContent='';
  if(!a||!d){$('gs-e').textContent='a and d must be numbers, fractions or decimals.';O.innerHTML='';G.innerHTML='';return;}
  if(!(n>=1&&n<=200)||String(n)!==$('gs-n').value.trim()){$('gs-e').textContent='n must be a whole number from 1 to 200.';O.innerHTML='';G.innerHTML='';return;}
  var t=[];for(var i=0;i<n;i++)t.push(Qadd(a,Qmul(Q(i),d)));
  var l=t[n-1],al=Qadd(a,l),S=Qmul(Q(n,2),al);
  var vals=t.map(function(q){return q.n/q.d;}),allPos=vals.every(function(v){return v>=0;});
  if(allPos&&n<=30){
    var W=Math.min(560,40+n*Math.max(14,Math.min(36,520/n))),H=220,bw=(W-40)/n,top=al.n/al.d,sc=(H-40)/(top||1);
    var s='';for(i=0;i<n;i++){var x=20+i*bw,h1=vals[i]*sc,h2=vals[n-1-i]*sc;
      s+='<rect x="'+x+'" y="'+(H-20-h1)+'" width="'+(bw-2)+'" height="'+h1+'" fill="#64a0e8"/>';
      s+='<rect x="'+x+'" y="'+(H-20-h1-h2)+'" width="'+(bw-2)+'" height="'+h2+'" fill="#f2a65a"/>';}
    s+='<rect x="20" y="'+(H-20-top*sc)+'" width="'+(n*bw-2)+'" height="'+(top*sc)+'" fill="none" stroke="#c62828" stroke-width="2" stroke-dasharray="6 4"/>';
    s+='<text x="'+(20+n*bw/2)+'" y="'+(H-4)+'" text-anchor="middle" font-size="12" font-weight="800">n = '+n+' columns</text>';
    G.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;border:1px solid var(--line);border-radius:10px;background:#fff" role="img" aria-label="Staircase of terms and its upside-down copy forming a rectangle">'+s+'</svg><div style="font-size:13px;color:var(--muted)"><span style="color:#1d6fd6;font-weight:800">Blue</span>: the terms a₁ … aₙ. <span style="color:#d9822b;font-weight:800">Orange</span>: the same terms upside down (aₙ … a₁). Every column is a + l = '+Qs(al)+' tall.</div>';
  } else G.innerHTML='<div style="font-size:13px;color:var(--muted)">(The picture is drawn when all terms are 0 or positive and n ≤ 30. The working below always applies.)</div>';
  var L=[];
  L.push('Terms: '+t.slice(0,Math.min(n,6)).map(Qs).join(', ')+(n>6?', …, '+Qs(l):''));
  L.push('Pairs from both ends: '+Qs(t[0])+' + '+b(l)+(n>1?' = '+Qs(t[1])+' + '+b(t[n-2]):'')+' = <b>'+Qs(al)+'</b> each');
  L.push('Sₙ = n/2 [2a + (n − 1)d] = '+n+'/2 [2 × '+b(a)+' + '+(n-1)+' × '+b(d)+'] = '+n+'/2 × '+b(Qadd(Qmul(Q(2),a),Qmul(Q(n-1),d)))+' = <b>'+Qs(S)+'</b>');
  L.push('Check with Sₙ = n/2 (a + l): l = a<sub>'+n+'</sub> = '+Qs(l)+', so S = '+n+'/2 × ('+Qs(a)+' + '+b(l)+') = '+n+'/2 × '+b(al)+' = <b>'+Qs(S)+'</b> ✓');
  O.innerHTML=L.join('<br>');
}
$('gs-go').onclick=run;['gs-a','gs-d','gs-n'].forEach(function(k){$(k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
