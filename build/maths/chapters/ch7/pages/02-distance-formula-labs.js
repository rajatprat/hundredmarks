(function(){
$('g-pq').innerHTML=gridSVG({xmin:-6,xmax:7,ymin:-4,ymax:5,W:400,segs:[[-5,-3,6,4,'#1d6fd6'],[-5,-3,6,-3,'#2e7d32',1],[6,-3,6,4,'#e08a00',1]],pts:[[6,4,'P(6, 4)',0,-10],[-5,-3,'Q(−5, −3)',0,18],[6,-3,'T',10,14,'#1f2430']],label:'Right triangle PTQ with legs 11 and 7'})+'<div style="font-size:13px;color:var(--muted)"><span style="color:#2e7d32;font-weight:800">QT = 11</span> (change in x), <span style="color:#b26a00;font-weight:800">TP = 7</span> (change in y), PQ is the hypotenuse.</div>';
var Pk=$('ds-q');[['P(6,4), Q(−5,−3)',['6','4','-5','-3']],['Towns (0,0), (36,15)',['0','0','36','15']],['(2,3), (4,1)',['2','3','4','1']],['(−5,7), (−1,3)',['-5','7','-1','3']],['Same y',['-2','4','3','4']],['Fractions',['1/2','1','-3/2','5/2']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a','b','c','d'].forEach(function(k,i){$('ds-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function br(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function run(){var v=['a','b','c','d'].map(function(k){return Qp($('ds-'+k).value||'');}),O=$('ds-o'),G=$('ds-g');$('ds-e').textContent='';
  if(v.some(function(x){return !x;})){$('ds-e').textContent='Use numbers, fractions (1/2) or decimals.';O.innerHTML='';G.innerHTML='';return;}
  var dx=Qsub(v[2],v[0]),dy=Qsub(v[3],v[1]),d2=Qadd(Qmul(dx,dx),Qmul(dy,dy)),f=function(q){return q.n/q.d;};
  var L=['x₂ − x₁ = '+Qs(v[2])+' − '+br(v[0])+' = <b>'+Qs(dx)+'</b> &nbsp; y₂ − y₁ = '+Qs(v[3])+' − '+br(v[1])+' = <b>'+Qs(dy)+'</b>'];
  L.push('PQ² = '+br(dx)+'² + '+br(dy)+'² = '+Qs(Qmul(dx,dx))+' + '+Qs(Qmul(dy,dy))+' = '+Qs(d2));
  var ex=rootStr(d2),dec=Math.sqrt(f(d2)),rt='√'+(d2.d===1?d2.n:'('+Qs(d2)+')');if(Qz(d2)){L.push('PQ = <b>0</b>: P and Q are the same point.');O.innerHTML=L.join('<br>');$('ds-g').innerHTML='';return;}L.push('PQ = '+(rt===ex?'<b>'+ex+'</b>':rt+' = <b>'+ex+'</b>')+(Math.abs(dec-Math.round(dec*1000)/1000)>1e-9?' ≈ '+(Math.round(dec*1000)/1000):''));
  O.innerHTML=L.join('<br>');
  var P=[f(v[0]),f(v[1])],Qq=[f(v[2]),f(v[3])],b=gridBounds([P,Qq],1);if(b.xmax-b.xmin>40||b.ymax-b.ymin>40){G.innerHTML='';return;}
  b.W=380;b.segs=[[P[0],P[1],Qq[0],Qq[1],'#1d6fd6'],[P[0],P[1],Qq[0],P[1],'#2e7d32',1],[Qq[0],P[1],Qq[0],Qq[1],'#e08a00',1]];b.pts=[[P[0],P[1],'P',0,-9],[Qq[0],Qq[1],'Q',0,-9]];b.label='Distance PQ as the hypotenuse of a right triangle';G.innerHTML=gridSVG(b);}
$('ds-go').onclick=run;['a','b','c','d'].forEach(function(k){$('ds-'+k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
