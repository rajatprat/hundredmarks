(function(){
function L(a,b,c){return b?function(x){return (c-a*x)/b;}:null;}
$('g-ex1').innerHTML=plotSVG([L(1,3,6),L(2,-3,12)],{xmin:-2,xmax:9,ymin:-6,ymax:5,ticks:true,id:'e',colors:['#1d6fd6','#c77700'],marks:[[0,2,'A',-6,9],[6,0,'B (6, 0)',-12],[0,-4,'P',-6,9],[3,-2,'Q',12]],label:'Lines x + 3y = 6 and 2x − 3y = 12 meeting at (6, 0)'});
var T=[[[L(1,2,4),L(2,1,5)],'(i) Intersecting: one solution',[[2,1]]],[[L(1,2,4),L(1,2,8)],'(ii) Parallel: no solution',[]],[[L(2,3,9),L(4,6,18)],'(iii) Coincident: infinitely many',[]]];
$('g-three').innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px">'+T.map(function(t,i){return '<div>'+plotSVG(t[0],{xmin:-2,xmax:8,ymin:-2,ymax:6,W:220,H:170,id:'t'+i,colors:['#1d6fd6',i===2?'#c77700':'#c77700'],marks:t[2],label:t[1]})+'<div style="text-align:center;font-weight:800;font-size:14px">'+t[1]+'</div></div>';}).join('')+'</div>';
$('g-tri').innerHTML=plotSVG([L(1,-1,-1),L(3,2,12)],{xmin:-3,xmax:7,ymin:-2,ymax:7,ticks:true,id:'r',colors:['#1d6fd6','#c77700'],polys:[[[[-1,0],[4,0],[2,3]]]],marks:[[-1,0,'(−1, 0)',-10,-8],[4,0,'(4, 0)',-10,8],[2,3,'(2, 3)']],label:'Triangle with vertices (−1, 0), (4, 0), (2, 3)'});
/* plotter */
var Q=$('tl-q');
[['Example 1',[1,3,6,2,-3,12]],['Parallel',[1,2,4,2,4,12]],['Coincident',[2,3,9,4,6,18]],['Champa',[-2,1,-2,-4,1,-4]],['Fraction answer',[7,-15,2,1,2,3]],['Vertical line',[1,0,3,1,1,5]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a1','b1','c1','a2','b2','c2'].forEach(function(k,i){$('tl-'+k).value=t[1][i];});run();};Q.appendChild(b);});
function rn(id){var t=($(id).value||'').trim().replace(/−/g,'-');var m=t.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+))?$/);if(!m)return null;return m[2]?(+m[1])/(+m[2]):+m[1];}
function eq(a,b,c){var s=polyStr([a,0]).replace(/x$/,'')==='0'?'':'';var t='';if(a)t+=(a===1?'':a===-1?'−':nf(a).replace('≈ ',''))+'x';if(b){t+=(t?(b<0?' − ':' + '):(b<0?'−':''))+(Math.abs(b)===1?'':nf(Math.abs(b)).replace('≈ ',''))+'y';}return (t||'0')+' = '+nf(c).replace('≈ ','');}
function run(){
  var v=['a1','b1','c1','a2','b2','c2'].map(function(k){return rn('tl-'+k);}),O=$('tl-o');$('tl-e').textContent='';
  if(v.some(function(x){return x===null;})){$('tl-e').textContent='Use numbers only (fractions like 3/2 are fine).';return;}
  var a1=v[0],b1=v[1],c1=v[2],a2=v[3],b2=v[4],c2=v[5];
  if((!a1&&!b1)||(!a2&&!b2)){$('tl-e').textContent='In each equation, a and b cannot both be 0.';return;}
  var D=a1*b2-a2*b1,sol=null,kind;
  if(Math.abs(D)>1e-12){sol=[(c1*b2-c2*b1)/D,(a1*c2-a2*c1)/D];kind='int';}
  else{var same=Math.abs(a1*c2-a2*c1)<1e-9&&Math.abs(b1*c2-b2*c1)<1e-9;kind=same?'coin':'par';}
  var cx=sol&&Math.abs(sol[0])<40?sol[0]:0,cy=sol&&Math.abs(sol[1])<40?sol[1]:0,R=Math.max(8,sol?Math.max(Math.abs(sol[0]-cx),Math.abs(sol[1]-cy))+4:8);
  var xmin=Math.floor(cx-R),xmax=Math.ceil(cx+R),ymin=Math.floor(cy-R*0.75),ymax=Math.ceil(cy+R*0.75);
  var fns=[],vl=[],cols=['#1d6fd6','#c77700'];
  [[a1,b1,c1],[a2,b2,c2]].forEach(function(e,i){if(e[1])fns.push(L(e[0],e[1],e[2]));else{fns.push(function(){return NaN;});vl.push([e[2]/e[0],cols[i]]);}});
  $('tl-g').innerHTML=plotSVG(fns,{xmin:xmin,xmax:xmax,ymin:ymin,ymax:ymax,ticks:(xmax-xmin)<=24,id:'u',colors:cols,vlines:vl,marks:sol?[[sol[0],sol[1],'('+frac(sol[0])+', '+frac(sol[1])+')']]:[],label:'Two lines'});
  var s='<span style="color:#1d6fd6;font-weight:800">L₁: '+eq(a1,b1,c1)+'</span> &nbsp; <span style="color:#c77700;font-weight:800">L₂: '+eq(a2,b2,c2)+'</span><br>';
  if(kind==='int'){var nice=[sol[0],sol[1]].every(function(z){return Math.abs(z*2-Math.round(z*2))<1e-9;});
    s+='The lines <b>intersect</b> at one point: <b>x = '+frac(sol[0])+', y = '+frac(sol[1])+'</b>. Unique solution, so the pair is <b>consistent</b>.'+(nice?'':'<br><span style="color:var(--muted)">This answer is hard to read off graph paper. Algebra (next pages) gives it exactly.</span>');}
  else if(kind==='par')s+='The lines are <b>parallel</b>: they never meet. <b>No solution</b>, so the pair is <b>inconsistent</b>.';
  else s+='The two equations give the <b>same line</b> (coincident). Every point on it is a solution: <b>infinitely many solutions</b>. The pair is <b>dependent</b> (and consistent).';
  O.innerHTML=s;
}
$('tl-go').onclick=run;['a1','b1','c1','a2','b2','c2'].forEach(function(k){$('tl-'+k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
