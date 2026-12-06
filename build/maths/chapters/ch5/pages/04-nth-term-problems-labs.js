(function(){
var Pk=$('tt-q');
[['Example 5',['3','5','7','9']],['Ex 5.2 Q7',['11','38','16','73']],['Ex 5.2 Q8',['3','12','50','106']],['Ex 5.2 Q9',['3','4','9','-8']],['Fractions',['2','1/2','6','5/2']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['k','vk','m','vm'].forEach(function(id,i){$('tt-'+id).value=t[1][i];});run();};Pk.appendChild(b);});
function b(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function run(){
  var O=$('tt-o');$('tt-e').textContent='';
  var k=parseInt($('tt-k').value,10),m=parseInt($('tt-m').value,10),vk=Qp($('tt-vk').value),vm=Qp($('tt-vm').value);
  if(!(k>=1&&m>=1)||String(k)!==$('tt-k').value.trim()||String(m)!==$('tt-m').value.trim()){$('tt-e').textContent='Term numbers must be positive whole numbers.';O.innerHTML='';return;}
  if(k===m){$('tt-e').textContent='Give two different terms.';O.innerHTML='';return;}
  if(!vk||!vm){$('tt-e').textContent='Values must be numbers, fractions or decimals.';O.innerHTML='';return;}
  var L=[];
  L.push('a<sub>'+k+'</sub> = a + '+(k-1)+'d = '+Qs(vk)+' … (1) &nbsp; and &nbsp; a<sub>'+m+'</sub> = a + '+(m-1)+'d = '+Qs(vm)+' … (2)');
  var steps=m-k,diff=Qsub(vm,vk),d=Qdiv(diff,Q(steps));
  L.push('Subtract (1) from (2): '+steps+'d = '+Qs(vm)+' − '+b(vk)+' = '+Qs(diff)+', so <b>d = '+Qs(d)+'</b>');
  var a=Qsub(vk,Qmul(Q(k-1),d));
  L.push('From (1): a = '+Qs(vk)+' − '+(k-1)+' × '+b(d)+' = <b>'+Qs(a)+'</b>');
  var t=[];for(var i=0;i<5;i++)t.push(Qs(Qadd(a,Qmul(Q(i),d))));
  L.push('The AP: <b>'+t.join(', ')+', …</b>');
  var c=Qsub(a,d);L.push('General term: aₙ = '+Qs(a)+' + (n − 1) × '+b(d)+' = <b>'+(Qterm(d,'n',true)||'')+(Qz(c)?'':(c.n<0?' − ':(Qz(d)?'':' + '))+Qs(Q(Math.abs(c.n),c.d)))+(Qz(d)&&Qz(c)?'0':'')+'</b>');
  O.innerHTML=L.join('<br>');
}
$('tt-go').onclick=run;['k','vk','m','vm'].forEach(function(id){$('tt-'+id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
