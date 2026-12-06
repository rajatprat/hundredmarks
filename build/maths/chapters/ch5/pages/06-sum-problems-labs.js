(function(){
var Pk=$('hn-q');
[['Example 13',['24','-3','78']],['Ex 5.3 Q4',['9','8','636']],['Ex 5.3 Q3(vi)',['2','8','90']],['54, 51, … = 513',['54','-3','513']],['Odd numbers = 100',['1','2','100']],['Impossible',['1','2','50']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('hn-a').value=t[1][0];$('hn-d').value=t[1][1];$('hn-s').value=t[1][2];run();};Pk.appendChild(b);});
function b(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function co(n,v,first){if(n===0)return '';var s=n<0?(first?'−':' − '):(first?'':' + '),a=Math.abs(n);return s+((a===1&&v)?'':a)+v;}
function run(){
  var a=Qp($('hn-a').value),d=Qp($('hn-d').value),S=Qp($('hn-s').value),O=$('hn-o');$('hn-e').textContent='';
  if(!a||!d||!S){$('hn-e').textContent='Use numbers, fractions or decimals.';O.innerHTML='';return;}
  var L=['S = n/2 [2a + (n − 1)d]: '+Qs(S)+' = n/2 [2 × '+b(a)+' + (n − 1) × '+b(d)+']'];
  L.push('Multiply by 2 and expand: '+Qs(Qmul(Q(2),S))+' = n[2 × '+b(a)+' − '+b(d)+' + '+b(d)+'n] = '+Qterm(d,'n²',true)+Qterm(Qsub(Qmul(Q(2),a),d),'n',Qz(d)));
  var A=d,B=Qsub(Qmul(Q(2),a),d),C=Qmul(Q(-2),S),l=[A,B,C].reduce(function(m,q){return lcm(m,q.d);},1);
  var ai=A.n*(l/A.d),bi=B.n*(l/B.d),ci=C.n*(l/C.d),g=gcd(gcd(Math.abs(ai),Math.abs(bi)),Math.abs(ci))||1;ai/=g;bi/=g;ci/=g;if(ai<0||(ai===0&&bi<0)){ai=-ai;bi=-bi;ci=-ci;}
  var cand=[];
  if(ai===0){L.push('d = 0, so this is a linear equation: '+co(bi,'n',true)+co(ci,'',false)+' = 0');if(bi!==0)cand=[Q(-ci,bi)];}
  else{L.push('Quadratic in n: <b>'+co(ai,'n²',true)+co(bi,'n',false)+co(ci,'',false)+' = 0</b>');
    var o=quadExact(ai,bi,ci);L.push('D = '+mn(bi)+'² − 4('+mn(ai)+')('+mn(ci)+') = '+mn(o.D));
    if(o.type==='none'){L.push('<span class="bad"><b>D &lt; 0: no real n. No number of terms gives this sum.</b></span>');O.innerHTML=L.join('<br>');return;}
    if(!o.rational&&o.type!=='equal'){L.push('n = '+o.pm+', which is not a whole number. <span class="bad"><b>No number of terms gives exactly this sum.</b></span>');O.innerHTML=L.join('<br>');return;}
    cand=o.type==='equal'?[Qp(o.exact[0])]:[Qp(o.exact[1]),Qp(o.exact[0])];
    L.push('n = '+cand.map(Qs).join(' or '));}
  var good=[];cand.forEach(function(q){if(q.d!==1||q.n<1)L.push('n = '+Qs(q)+': <span class="bad">rejected</span> ('+(q.n<1?'not positive':'not a whole number')+').');else{good.push(q.n);L.push('n = '+q.n+': <span class="ok">valid</span>.');}});
  if(!good.length)L.push('<span class="bad"><b>No number of terms gives exactly this sum.</b></span>');
  else if(good.length===1)L.push('<b>Answer: '+good[0]+' terms.</b>');
  else{L.push('<b>Both '+good[0]+' and '+good[1]+' terms give the sum '+Qs(S)+'.</b> '+(good[1]===good[0]+1?'The '+good[1]+'th term is 0, so adding it changes nothing.':'The terms from the '+(good[0]+1)+'th to the '+good[1]+'th add up to 0 (positive and negative terms cancel).'));
    var last=Qadd(a,Qmul(Q(good[1]-1),d));if(last.n<0)L.push('In a real-life problem where the terms count objects (logs, seats, money), check the terms: with '+good[1]+' terms the last term would be '+Qs(last)+', which is impossible, so only <b>'+good[0]+'</b> would be valid.');}
  O.innerHTML=L.join('<br>');
}
$('hn-go').onclick=run;['hn-a','hn-d','hn-s'].forEach(function(k){$(k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
