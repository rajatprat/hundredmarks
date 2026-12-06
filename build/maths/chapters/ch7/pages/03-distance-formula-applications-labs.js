(function(){
var Pk=$('sh-q');[['Example 2 (square)','(1, 7) (4, 2) (-1, -1) (-4, 4)'],['Q5 friends','(3, 4) (6, 7) (9, 4) (6, 1)'],['Q6 (ii)','(-3, 5) (3, 1) (0, 3) (-1, -4)'],['Q6 (iii)','(4, 5) (7, 6) (4, 3) (1, 2)'],['Rhombus','(3, 0) (4, 5) (-1, 4) (-2, -1)'],['Example 1','(3, 2) (-2, -3) (2, 3)'],['Example 3','(3, 1) (6, 4) (8, 6)'],['Isosceles','(5, -2) (6, 4) (7, -2)']].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('sh-in').value=t[1];run();};Pk.appendChild(b);});
function d2(a,b){return Qadd(Qmul(Qsub(a[0],b[0]),Qsub(a[0],b[0])),Qmul(Qsub(a[1],b[1]),Qsub(a[1],b[1])));}
function eq(a,b){return Qz(Qsub(a,b));}
function cross(a,b,c){return Qsub(Qmul(Qsub(b[0],a[0]),Qsub(c[1],a[1])),Qmul(Qsub(b[1],a[1]),Qsub(c[0],a[0])));}
function sgn(q){return q.n>0?1:q.n<0?-1:0;}
function segX(p1,p2,p3,p4){return sgn(cross(p1,p2,p3))*sgn(cross(p1,p2,p4))<0&&sgn(cross(p3,p4,p1))*sgn(cross(p3,p4,p2))<0;}
function run(){var m=$('sh-in').value.match(/\(\s*[-−]?[\d./]+\s*,\s*[-−]?[\d./]+\s*\)/g),O=$('sh-o'),G=$('sh-g');$('sh-e').textContent='';
  var P=m?m.map(function(s){var v=s.replace(/[()\s]/g,'').split(',');return[Qp(v[0]),Qp(v[1])];}):[];
  if(!(P.length===3||P.length===4)||P.some(function(p){return !p[0]||!p[1];})){$('sh-e').textContent='Type 3 or 4 points like (2, 3).';O.innerHTML='';G.innerHTML='';return;}
  var N='ABCD'.slice(0,P.length),L=[],f=function(q){return q.n/q.d;};
  function D(i,j){var q=d2(P[i],P[j]);return {q:q,s:N[i]+N[j]+'² = '+Qs(q)+' (so '+N[i]+N[j]+' = '+rootStr(q)+')'};}
  var fp=P.map(function(p){return[f(p[0]),f(p[1])];}),b=gridBounds(fp,1);b.W=380;b.pts=fp.map(function(p,i){return[p[0],p[1],N[i],0,-9];});
  b.segs=fp.map(function(p,i){var q=fp[(i+1)%fp.length];return[p[0],p[1],q[0],q[1]];});
  if(P.length===4){b.segs.push([fp[0][0],fp[0][1],fp[2][0],fp[2][1],'#9aa3b2',1],[fp[1][0],fp[1][1],fp[3][0],fp[3][1],'#9aa3b2',1]);}
  G.innerHTML=(b.xmax-b.xmin<=40&&b.ymax-b.ymin<=40)?gridSVG(b):'';
  /* collinear triples */
  var tri=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]].filter(function(t){return t[2]<P.length;});
  var col=tri.filter(function(t){return Qz(cross(P[t[0]],P[t[1]],P[t[2]]));});
  if(P.length===3){var s=[D(0,1),D(1,2),D(0,2)];L.push(s.map(function(x){return x.s;}).join('<br>'));
    if(col.length){L.push('<span class="bad"><b>The two shorter distances add up to the longest: the points are collinear (no triangle).</b></span>');}
    else{var q=s.map(function(x){return x.q;}).sort(function(a,c){return f(a)-f(c);}),kind=[];
      var e01=eq(s[0].q,s[1].q),e12=eq(s[1].q,s[2].q),e02=eq(s[0].q,s[2].q);
      if(e01&&e12)kind.push('equilateral');else if(e01||e12||e02)kind.push('isosceles');else kind.push('scalene');
      if(eq(Qadd(q[0],q[1]),q[2]))kind.push('right-angled (smaller squares add up to the largest: '+Qs(q[0])+' + '+Qs(q[1])+' = '+Qs(q[2])+')');
      L.push('<span class="ok"><b>A triangle: '+kind.join(', ')+'.</b></span>');}
    O.innerHTML=L.join('<br>');return;}
  var S=[D(0,1),D(1,2),D(2,3),D(3,0)],Dg=[D(0,2),D(1,3)];
  L.push('<b>Sides:</b> '+S.map(function(x){return x.s;}).join('; ')+'<br><b>Diagonals:</b> '+Dg.map(function(x){return x.s;}).join('; '));
  if(col.length){L.push('<span class="bad"><b>'+col.map(function(t){return N[t[0]]+', '+N[t[1]]+', '+N[t[2]];}).join(' and ')+' are collinear, so these points do not form a quadrilateral.</b></span>');O.innerHTML=L.join('<br>');return;}
  if(segX(P[0],P[1],P[2],P[3])||segX(P[1],P[2],P[3],P[0])){L.push('<span class="bad"><b>The sides cross each other: these points are not taken in order around a quadrilateral.</b></span> Try a different order.');O.innerHTML=L.join('<br>');return;}
  var all=eq(S[0].q,S[1].q)&&eq(S[1].q,S[2].q)&&eq(S[2].q,S[3].q),opp=eq(S[0].q,S[2].q)&&eq(S[1].q,S[3].q),dg=eq(Dg[0].q,Dg[1].q),k;
  if(all&&dg)k='a <b>square</b> (all sides equal, diagonals equal)';else if(all)k='a <b>rhombus</b> (all sides equal, diagonals not equal)';
  else if(opp&&dg)k='a <b>rectangle</b> (opposite sides equal, diagonals equal)';else if(opp)k='a <b>parallelogram</b> (opposite sides equal, diagonals not equal)';
  else k='a quadrilateral that is not a square, rhombus, rectangle or parallelogram';
  L.push('<span class="ok"><b>ABCD is '+k.replace(/<\/?b>/g,'')+'.</b></span>');O.innerHTML=L.join('<br>');}
$('sh-go').onclick=run;$('sh-in').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
