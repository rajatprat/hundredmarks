(function(){
var base=[[0,0],[4,0],[4,2.5],[2,4],[0,2.5]],N=['A','B','C','D','E'],N2=['P','Q','R','S','T'];
function fig(pts,names,unitW){var o={};names.forEach(function(n,i){o[n]=pts[i];});var segs=names.map(function(n,i){return[n,names[(i+1)%names.length]];});
  var w=Math.max.apply(null,pts.map(function(p){return p[0];}));return geoSVG({pts:o,segs:segs,W:Math.round(w*unitW+60),label:'house shape'});}
function ang(p,i){var a=p[(i+p.length-1)%p.length],v=p[i],b=p[(i+1)%p.length],u=[a[0]-v[0],a[1]-v[1]],w=[b[0]-v[0],b[1]-v[1]];return Math.round(Math.acos((u[0]*w[0]+u[1]*w[1])/Math.hypot(u[0],u[1])/Math.hypot(w[0],w[1]))*180/Math.PI);}
function len(p,i){var a=p[i],b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1]);}
function draw(){var sx=+$('sc-x').value,sy=+$('sc-y').value;$('sc-xl').textContent=sx;$('sc-yl').textContent=sy;
  var p2=base.map(function(p){return[p[0]*sx,p[1]*sy];});
  $('sc-g1').innerHTML=fig(base,N,34);$('sc-g2').innerHTML=fig(p2,N2,34);
  var r=N.map(function(n,i){return Math.round(len(p2,i)/len(base,i)*100)/100;}),a1=N.map(function(n,i){return ang(base,i);}),a2=N.map(function(n,i){return ang(p2,i);});
  var same=sx===sy;
  $('sc-o').innerHTML='Side ratios (new ÷ old): '+N.map(function(n,i){return N2[i]+N2[(i+1)%5]+'/'+n+N[(i+1)%5]+' = '+r[i];}).join(', ')+
   '<br>Angles: '+N.map(function(n,i){return '∠'+n+' = '+a1[i]+'°, ∠'+N2[i]+' = '+a2[i]+'°';}).join('; ')+'<br>'+
   (same?'<span class="ok"><b>Same factor both ways: every side is multiplied by '+sx+' and every angle stays the same. The figures are similar (scale factor '+sx+').</b></span>':'<span class="bad"><b>Different factors: the side ratios are not all equal and the angles at D, C and E change. The shape is different, so the figures are not similar.</b></span>');}
['sc-x','sc-y'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
drawFigs({
 'g-sqrect':{pts:{A:[0,0],B:[2,0],C:[2,2],D:[0,2],P:[3.5,0],Q:[7.5,0],R:[7.5,2],S:[3.5,2]},segs:[['A','B'],['B','C'],['C','D'],['D','A'],['P','Q'],['Q','R'],['R','S'],['S','P']],lens:[['A','B','2 cm',1],['A','D','2 cm',-1],['P','Q','4 cm',1],['P','S','2 cm',-1]],right:[['B','A','D'],['Q','P','S']],W:420,label:'Square and rectangle'},
 'g-sqrh':{pts:{A:[0,0],B:[2.1,0],C:[2.1,2.1],D:[0,2.1],P:[3.4,0],Q:[7.6,0],R:[9.04,3.95],S:[4.84,3.95]},segs:[['A','B'],['B','C'],['C','D'],['D','A'],['P','Q'],['Q','R'],['R','S'],['S','P']],lens:[['A','B','2.1 cm',1],['P','Q','4.2 cm',1],['Q','R','4.2 cm'],['S','P','4.2 cm']],right:[['B','A','D']],W:440,label:'Square and rhombus'}});
})();
