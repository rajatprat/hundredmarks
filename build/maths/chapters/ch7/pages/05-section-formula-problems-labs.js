(function(){
var Pk=$('rf-k');[['Example 7',['-6','10','3','-8','-4','6']],['Ex 7.2 Q4',['-3','10','6','-8','-1','6']],['Not on AB',['-6','10','3','-8','-4','5']],['Outside AB',['0','0','4','4','6','6']],['Vertical AB',['2','1','2','9','2','3']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a','b','c','d','p','q'].forEach(function(k,i){$('rf-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function br(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function run(){var v=['a','b','c','d','p','q'].map(function(k){return Qp($('rf-'+k).value||'');}),O=$('rf-o');$('rf-e').textContent='';
  if(v.some(function(x){return !x;})){$('rf-e').textContent='Use numbers or fractions.';O.innerHTML='';return;}
  var A=[v[0],v[1]],B=[v[2],v[3]],P=[v[4],v[5]],L=[];
  if(Qz(Qsub(A[0],B[0]))&&Qz(Qsub(A[1],B[1]))){$('rf-e').textContent='A and B must be different points.';O.innerHTML='';return;}
  var i=Qz(Qsub(B[0],A[0]))?1:0,c=['x','y'][i],o=1-i;
  if(i===1)L.push('A and B have the same x-coordinate, so use the y-coordinates.');
  L.push('Let the ratio be k : 1. The '+c+'-coordinate of the dividing point is (k × '+br(B[i])+' + '+br(A[i])+')/(k + 1).');
  /* (k B + A)/(k+1) = P  ->  k (B - P) = P - A */
  var num=Qsub(P[i],A[i]),den=Qsub(B[i],P[i]);
  L.push('Set it equal to '+Qs(P[i])+': k('+Qs(B[i])+' − '+br(P[i])+') = '+Qs(P[i])+' − '+br(A[i])+', so '+Qs(den)+'k = '+Qs(num));
  if(Qz(den)){L.push('<span class="bad"><b>P coincides with B in this coordinate: P is not strictly between A and B.</b></span>');O.innerHTML=L.join('<br>');return;}
  var k=Qdiv(num,den);L.push('k = <b>'+Qs(k)+'</b>');
  var chk=Qdiv(Qadd(Qmul(k,B[o]),A[o]),Qadd(k,Q(1)));
  if(k.n<=0){L.push('<span class="bad"><b>k is not positive, so P is not between A and B</b></span> (it lies on line AB extended, or not on it at all). Internal division needs k &gt; 0.');O.innerHTML=L.join('<br>');return;}
  var r=Q(k.n*1,1),m1=k.n,m2=k.d;
  L.push('Check the other coordinate: (k × '+br(B[o])+' + '+br(A[o])+')/(k + 1) = '+Qs(chk)+(Qz(Qsub(chk,P[o]))?' = '+Qs(P[o])+' ✓':' ≠ '+Qs(P[o])+' ✗'));
  if(!Qz(Qsub(chk,P[o]))){L.push('<span class="bad"><b>The other coordinate does not match: P is not on line AB, so it does not divide AB.</b></span>');O.innerHTML=L.join('<br>');return;}
  L.push('<span class="ok"><b>P divides AB internally in the ratio '+m1+' : '+m2+'.</b></span>');O.innerHTML=L.join('<br>');}
$('rf-go').onclick=run;['a','b','c','d','p','q'].forEach(function(k){$('rf-'+k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
