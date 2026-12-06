(function(){
var Pk=$('el-q');
[['Example 8',['9','-4','2000','7','-3','2000']],['Example 9',['2','3','8','4','6','7']],['3.3 Q1 (i)',['1','1','5','2','-3','4']],['3.3 Q1 (iii)',['3','-5','4','9','-2','7']],['Fractions',['1/2','2/3','-1','1','-1/3','3']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a1','b1','c1','a2','b2','c2'].forEach(function(k,i){$('el-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function scale(e,k){return e.map(function(c){return Qmul(c,k);});}
function lcmArr(e){return e.reduce(function(m,c){return lcm(m,c.d);},1);}
function run(){
  var v=['a1','b1','c1','a2','b2','c2'].map(function(k){return Qp($('el-'+k).value||'');}),O=$('el-o');$('el-e').textContent='';
  if(v.some(function(x){return !x;})){$('el-e').textContent='Use numbers, fractions (3/2) or decimals (0.4).';O.innerHTML='';return;}
  var E=[[v[0],v[1],v[2]],[v[3],v[4],v[5]]],L=[];
  if(E.some(function(e){return Qz(e[0])&&Qz(e[1]);})){$('el-e').textContent='a and b cannot both be 0.';O.innerHTML='';return;}
  E=E.map(function(e,i){var m=lcmArr(e);if(m>1){var s=scale(e,Q(m));L.push('Clear fractions: multiply ('+(i+1)+') by '+m+': '+Qeq(s[0],s[1],s[2]));return s;}return e;});
  var j=+$('el-v').value,V=['x','y'],el=V[j],kp=V[1-j];
  var p=E[0][j],q=E[1][j];
  if(Qz(p)||Qz(q)){var only=Qz(p)?0:1;L.push(el+' is already missing from equation ('+(only+1)+'), so solve that one directly.');}
  var A=Math.abs(p.n),B=Math.abs(q.n),M=(A&&B)?lcm(A,B):1,m1=A?M/A:0,m2=B?M/B:0;
  var e1=Qz(p)?E[0]:scale(E[0],Q(m1)),e2=Qz(q)?E[1]:scale(E[1],Q(m2)),R;
  if(!Qz(p)&&!Qz(q)){
    L.push('<b>Step 1.</b> Make the '+el+'-coefficients equal (LCM '+M+'): '+(m1>1?'(1) × '+m1:'(1) as it is')+' → '+Qeq(e1[0],e1[1],e1[2])+'; '+(m2>1?'(2) × '+m2:'(2) as it is')+' → '+Qeq(e2[0],e2[1],e2[2]));
    var same=(e1[j].n>0)===(e2[j].n>0);
    R=e1.map(function(c,i){return same?Qsub(c,e2[i]):Qadd(c,e2[i]);});
    L.push('<b>Step 2.</b> The '+el+' terms have '+(same?'the same sign, so <b>subtract</b>':'opposite signs, so <b>add</b>')+': '+Qeq(R[0],R[1],R[2]));
  } else {R=Qz(p)?E[0]:E[1];}
  var ck=R[1-j];
  if(Qz(ck)){L.push(Qz(R[2])?'Both variables vanished: <b>0 = 0</b> is true, so there are <b>infinitely many solutions</b> (coincident lines).':'Both variables vanished: <b>0 = '+Qs(R[2])+'</b> is false, so there is <b>no solution</b> (parallel lines).');O.innerHTML=L.join('<br>');return;}
  var kv=Qdiv(R[2],ck);L.push('<b>Step 3.</b> So <b>'+kp+' = '+Qs(kv)+'</b>.');
  var base=Qz(E[0][j])?E[1]:E[0];var rest=Qsub(base[2],Qmul(base[1-j],kv)),ev=Qdiv(rest,base[j]);
  L.push('<b>Step 4.</b> Substitute into '+Qeq(base[0],base[1],base[2])+': '+Qterm(base[j],el,true)+' = '+Qs(rest)+', so <b>'+el+' = '+Qs(ev)+'</b>.');
  var X=j===0?ev:kv,Y=j===0?kv:ev;
  L.push('<b>Answer:</b> x = '+Qs(X)+', y = '+Qs(Y)+'.');
  O.innerHTML=L.join('<br>');
}
$('el-go').onclick=run;$('el-v').onchange=run;['a1','b1','c1','a2','b2','c2'].forEach(function(k){$('el-'+k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
