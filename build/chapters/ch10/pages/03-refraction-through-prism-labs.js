(function(){
var A=[340,50],B=[190,310],C=[490,310],ir=document.getElementById('pr-i'),S=document.getElementById('pr-s'),O=document.getElementById('pr-o');
function L(p,q,c,w,dash){return '<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||2.5)+'"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
function draw(){var i=+ir.value,t=prismTrace(A,B,C,0.5,i,1.52),s='';document.getElementById('pr-il').textContent=i+'°';
  s+='<polygon points="'+A+' '+B+' '+C+'" fill="#e3f1fb" stroke="#378add" stroke-width="2.5"/>';
  s+='<text x="'+A[0]+'" y="'+(A[1]-10)+'" text-anchor="middle" font-weight="800">A</text><text x="'+(B[0]-12)+'" y="'+(B[1]+6)+'" text-anchor="end" font-weight="800">B</text><text x="'+(C[0]+12)+'" y="'+(C[1]+6)+'" font-weight="800">C</text>';
  if(!t||!t.d2){S.innerHTML=s;O.innerHTML='At this angle no ray emerges from face AC (it is reflected inside). Increase the angle of incidence.';return;}
  var P=[t.E[0]-t.d0[0]*190,t.E[1]-t.d0[1]*190],Sx=[t.F[0]+t.d2[0]*200,t.F[1]+t.d2[1]*200],Ext=[t.E[0]+t.d0[0]*330,t.E[1]+t.d0[1]*330];
  s+=L([t.E[0]+t.nAB[0]*70,t.E[1]+t.nAB[1]*70],[t.E[0]-t.nAB[0]*50,t.E[1]-t.nAB[1]*50],'#9aa1ad',1.5,true);
  s+=L([t.F[0]-t.nAC[0]*50,t.F[1]-t.nAC[1]*50],[t.F[0]+t.nAC[0]*70,t.F[1]+t.nAC[1]*70],'#9aa1ad',1.5,true);
  s+=L(t.E,Ext,'#d7261e',1.5,true)+L(P,t.E,'#d7261e')+L(t.E,t.F,'#d7261e')+L(t.F,Sx,'#d7261e');
  s+='<text x="'+(P[0]-4)+'" y="'+(P[1]+4)+'" text-anchor="end" font-weight="800" fill="#b3261e">P</text><text x="'+(t.E[0]-14)+'" y="'+(t.E[1]-6)+'" text-anchor="end" font-weight="800">E</text><text x="'+(t.F[0]+12)+'" y="'+(t.F[1]-6)+'" font-weight="800">F</text><text x="'+(Sx[0]+4)+'" y="'+(Sx[1]+4)+'" font-weight="800" fill="#b3261e">S</text>';
  var D=i+t.e-60;
  s+='<text x="20" y="335" font-size="15" font-weight="800">∠A = 60°,  i = '+i+'°,  r = '+t.r1.toFixed(1)+'°,  e = '+t.e.toFixed(1)+'°,  D = '+D.toFixed(1)+'°</text>';
  S.innerHTML=s;
  O.innerHTML='At E the ray enters glass and bends <b>towards</b> the normal (r = '+t.r1.toFixed(1)+'°). At F it leaves and bends <b>away</b> from the normal (e = '+t.e.toFixed(1)+'°). The dashed red line is where the ray would have gone without the prism; the emergent ray FS is turned towards the base by <b>D = '+D.toFixed(1)+'°</b>. (For a prism, D = i + e − A.)';}
ir.addEventListener('input',draw);draw();
})();
