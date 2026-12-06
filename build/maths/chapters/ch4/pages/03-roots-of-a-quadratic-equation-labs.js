(function(){
$('g-roots').innerHTML=plotSVG(function(x){return 2*x*x-3*x+1;},{xmin:-2,xmax:3,ymin:-2,ymax:6,ticks:true,id:'r',marks:[[0.5,0,'1/2',18],[1,0,'1',18]],label:'Parabola y = 2x² − 3x + 1 crossing the x-axis at 1/2 and 1'});
var Pk=$('rc-q');
[['2x² − 3x + 1, x = 1/2',['2','-3','1','1/2']],['2x² + 3x + 1, x = −1/2',['2','3','1','-1/2']],['x² − x − 6, x = −2',['1','-1','-6','-2']],['x² + 2x − 15, x = −3',['1','2','-15','-3']],['3x² − 5x + 2, x = 2/3',['3','-5','2','2/3']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a','b','c','x'].forEach(function(k,i){$('rc-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function br(q){return q.n<0?'('+Qs(q)+')':Qs(q);}function bx(q){return '('+Qs(q)+')';}
function run(){
  var v=['a','b','c','x'].map(function(k){return Qp($('rc-'+k).value||'');}),O=$('rc-o'),G=$('rc-g');$('rc-e').textContent='';
  if(v.some(function(x){return !x;})){$('rc-e').textContent='Use numbers, fractions (2/3) or decimals.';O.innerHTML='';G.innerHTML='';return;}
  if(Qz(v[0])){$('rc-e').textContent='a cannot be 0 (then it is not quadratic).';O.innerHTML='';G.innerHTML='';return;}
  var a=v[0],b=v[1],c=v[2],x=v[3],x2=Qmul(x,x),t1=Qmul(a,x2),t2=Qmul(b,x),val=Qadd(Qadd(t1,t2),c);
  var L=[];
  L.push('Put x = '+Qs(x)+' in '+Qterm(a,'x²',true)+Qterm(b,'x',false)+(Qz(c)?'':(c.n<0?' − ':' + ')+Qs(Q(Math.abs(c.n),c.d)))+':');
  L.push(Qs(a)+' × '+bx(x)+'² + '+br(b)+' × '+bx(x)+' + '+br(c));
  L.push('= '+Qs(a)+' × '+Qs(x2)+' + '+br(t2)+' + '+br(c)+' &nbsp;(note '+bx(x)+'² = '+Qs(x2)+')');
  L.push('= '+Qs(t1)+' + '+br(t2)+' + '+br(c)+' = <b>'+Qs(val)+'</b>');
  L.push(Qz(val)?'<span class="ok"><b>It is 0, so x = '+Qs(x)+' is a root.</b></span>':'<span class="bad"><b>Not 0, so x = '+Qs(x)+' is not a root.</b></span>');
  var A=a.n/a.d,B=b.n/b.d,C=c.n/c.d,X=x.n/x.d,r=quadRoots(A,B,C);
  var l=[a,b,c].reduce(function(m,q){return lcm(m,q.d);},1),ex=quadExact(a.n*(l/a.d),b.n*(l/b.d),c.n*(l/c.d));
  L.push(ex.type==='none'?'(This equation has no real roots.)':ex.type==='equal'?'(This equation has one repeated root: '+ex.exact[0]+', '+ex.exact[0]+'.)':'(The roots of this equation are '+ex.exact[1]+' and '+ex.exact[0]+'.)');
  O.innerHTML=L.join('<br>');
  var xs=[X,-B/(2*A)-3,-B/(2*A)+3].concat(r),xmin=Math.floor(Math.min.apply(null,xs))-1,xmax=Math.ceil(Math.max.apply(null,xs))+1,ys=[0],f=function(t){return A*t*t+B*t+C;};
  for(var i=0;i<=60;i++)ys.push(f(xmin+(xmax-xmin)*i/60));
  var ymin=Math.floor(Math.min.apply(null,ys))-1,ymax=Math.ceil(Math.max.apply(null,ys))+1;if(ymax-ymin>60){ymin=Math.max(ymin,-30);ymax=Math.min(ymax,30);}
  var Y=f(X);var mk=Y>=ymin&&Y<=ymax?[[X,Y,'x = '+Qs(x),Y>(ymin+ymax)/2?18:-10]]:[];
  G.innerHTML=plotSVG(f,{xmin:xmin,xmax:xmax,ymin:ymin,ymax:ymax,ticks:xmax-xmin<=20,grid:(ymax-ymin)<=60,id:'rc',marks:mk,colors:['#1d6fd6'],label:'Graph of the quadratic with the tested point'})+'<div style="font-size:13px;color:var(--muted)">The red dot is (x, value). It sits <b>on the x-axis</b> only when the value is 0, i.e. when x is a root.</div>';
}
$('rc-go').onclick=run;['a','b','c','x'].forEach(function(k){$('rc-'+k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
