(function(){
$('g-tower').innerHTML=gridSVG({xmin:-2,xmax:38,ymin:-2,ymax:17,W:420,step:2,segs:[[0,0,36,15,'#1d6fd6']],pts:[[0,0,'A(0, 0)',26,-8],[36,15,'B(36, 15)',-8,-9],[12,5,'P',0,-10,'#2e7d32'],[24,10,'',0,0,'#9aa3b2']],label:'P divides AB in the ratio 1 to 2'})+'<div style="font-size:13px;color:var(--muted)">AB cut into 3 equal parts: AP is 1 part, PB is 2 parts.</div>';
var Pk=$('sf-q');[['Example 6 (3 : 1)',['4','-3','8','5','3','1']],['Tower (1 : 2)',['0','0','36','15','1','2']],['Q1 (2 : 3)',['-1','7','4','-3','2','3']],['Mid-point (1 : 1)',['-6','10','3','-8','1','1']],['Trisection (1 : 2)',['2','-2','-7','4','1','2']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a','b','c','d','m','n'].forEach(function(k,i){$('sf-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function br(q){return q.n<0?'('+Qs(q)+')':Qs(q);}
function run(){var v=['a','b','c','d','m','n'].map(function(k){return Qp($('sf-'+k).value||'');}),O=$('sf-o'),G=$('sf-g');$('sf-e').textContent='';
  if(v.some(function(x){return !x;})){$('sf-e').textContent='Use numbers or fractions.';O.innerHTML='';G.innerHTML='';return;}
  var m=v[4],n=v[5];if(m.n<=0||n.n<=0){$('sf-e').textContent='For internal division, both parts of the ratio must be positive.';O.innerHTML='';G.innerHTML='';return;}
  var s=Qadd(m,n),x=Qdiv(Qadd(Qmul(m,v[2]),Qmul(n,v[0])),s),y=Qdiv(Qadd(Qmul(m,v[3]),Qmul(n,v[1])),s),fr=Qdiv(m,s);
  var L=['m₁ = '+Qs(m)+', m₂ = '+Qs(n)+'; A(x₁, y₁) = ('+Qs(v[0])+', '+Qs(v[1])+'), B(x₂, y₂) = ('+Qs(v[2])+', '+Qs(v[3])+')'];
  L.push('x = (m₁x₂ + m₂x₁)/(m₁ + m₂) = ('+Qs(m)+' × '+br(v[2])+' + '+Qs(n)+' × '+br(v[0])+')/'+Qs(s)+' = '+Qs(Qadd(Qmul(m,v[2]),Qmul(n,v[0])))+'/'+Qs(s)+' = <b>'+Qs(x)+'</b>');
  L.push('y = (m₁y₂ + m₂y₁)/(m₁ + m₂) = ('+Qs(m)+' × '+br(v[3])+' + '+Qs(n)+' × '+br(v[1])+')/'+Qs(s)+' = '+Qs(Qadd(Qmul(m,v[3]),Qmul(n,v[1])))+'/'+Qs(s)+' = <b>'+Qs(y)+'</b>');
  L.push('<span class="ok"><b>P('+Qs(x)+', '+Qs(y)+')</b></span>, which is '+Qs(fr)+' of the way from A to B.');
  O.innerHTML=L.join('<br>');
  var f=function(q){return q.n/q.d;},A=[f(v[0]),f(v[1])],B=[f(v[2]),f(v[3])],P=[f(x),f(y)],bd=gridBounds([A,B],1);
  if(bd.xmax-bd.xmin>40||bd.ymax-bd.ymin>40){G.innerHTML='';return;}bd.W=380;bd.segs=[[A[0],A[1],B[0],B[1]]];bd.pts=[[A[0],A[1],'A',0,-9,'#1d6fd6'],[B[0],B[1],'B',0,-9,'#1d6fd6'],[P[0],P[1],'P',0,-9,'#2e7d32']];bd.label='Point P on segment AB';G.innerHTML=gridSVG(bd);}
$('sf-go').onclick=run;['a','b','c','d','m','n'].forEach(function(k){$('sf-'+k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
