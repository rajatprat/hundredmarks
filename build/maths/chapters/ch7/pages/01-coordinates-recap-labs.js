(function(){
$('g-quad').innerHTML=gridSVG({xmin:-5,xmax:5,ymin:-4,ymax:4,W:380,pts:[[3,2,'(3, 2)'],[-3,2,'(−3, 2)'],[-3,-2,'(−3, −2)',0,18],[3,-2,'(3, −2)',0,18],[0,0,'O',-9,14,'#1f2430']],label:'Four quadrants with one point in each'})+
 '<div style="font-size:13px;color:var(--muted)">Quadrant I is top right; II top left; III bottom left; IV bottom right.</div>';
var CAT='(4,8) (3,9) (3,8) (1,6) (1,5) (3,3) (6,3) (8,5) (8,6) (6,8) (6,9) (5,8) (4,8)\n(3.5,7) (3,6) (4,6) (3.5,7)\n(5.5,7) (5,6) (6,6) (5.5,7)\n(4,5) (4.5,4) (5,5) (4,5)\n(0,5) (4,5) (0,6)\n(9,5) (5,5) (9,6)';
var Pk=$('pp-q');[['NCERT picture puzzle',CAT],['A triangle','(2, 3) (-3, 1) (-1, -4) (2, 3)'],['A square','(1, 7) (4, 2) (-1, -1) (-4, 4) (1, 7)']].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('pp-in').value=t[1];run();};Pk.appendChild(b);});
function run(){var lines=$('pp-in').value.split(/\n|;/),paths=[],all=[];$('pp-e').textContent='';
  lines.forEach(function(l){var m=l.match(/\(\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*\)/g);if(!m)return;var p=m.map(function(s){var v=s.replace(/[()\s]/g,'').split(',');return[+v[0],+v[1]];});paths.push(p);all=all.concat(p);});
  if(!all.length){$('pp-e').textContent='Type points like (2, 3).';$('pp-g').innerHTML='';$('pp-o').innerHTML='';return;}
  var b=gridBounds(all,1),segs=[],pts=[];if(b.xmax-b.xmin>40||b.ymax-b.ymin>40){$('pp-e').textContent='Keep the numbers between about −20 and 20.';return;}
  paths.forEach(function(p){for(var i=1;i<p.length;i++)segs.push([p[i-1][0],p[i-1][1],p[i][0],p[i][1]]);p.forEach(function(q){pts.push([q[0],q[1],'']);});});
  b.W=420;b.segs=segs;b.pts=pts;b.label='Plotted points';$('pp-g').innerHTML=gridSVG(b);
  var q=all[0];$('pp-o').innerHTML='Plotted '+all.length+' points in '+paths.length+' path'+(paths.length>1?'s':'')+'. First point ('+mn(q[0])+', '+mn(q[1])+') is in '+(q[0]===0||q[1]===0?'no quadrant (it is on an axis)':'quadrant '+(q[0]>0?(q[1]>0?'I':'IV'):(q[1]>0?'II':'III')))+'.';}
$('pp-go').onclick=run;run();
})();
