(function(){
/* diamond: tetrahedral-ish projected network */
var d=document.getElementById('dia'),h='',pts=[];
for(var r=0;r<3;r++)for(var c=0;c<7;c++){var x=110+c*70+(r%2)*35,y=50+r*70;pts.push([x,y,r,c]);}
pts.forEach(function(p,i){pts.forEach(function(q,j){if(j<=i)return;var dx=q[0]-p[0],dy=q[1]-p[1],D=Math.sqrt(dx*dx+dy*dy);if(D<80&&D>20)h+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="#85b7eb" stroke-width="2.5"/>';});});
pts.forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#444441"/>';});
d.innerHTML=h;
/* graphite layers */
var g=document.getElementById('gr-layers');
function layer(y0,id,col){var s='<g id="'+id+'">';for(var k=0;k<7;k++){var cx=100+k*66,cy=y0;var pp=[];for(var a=0;a<6;a++){var t=Math.PI/6+a*Math.PI/3;pp.push((cx+22*Math.cos(t)).toFixed(1)+','+(cy+12*Math.sin(t)).toFixed(1));}
  s+='<polygon points="'+pp.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="2.5"/>';}return s+'</g>';}
g.innerHTML=layer(50,'gr-top','#2c2c2a')+layer(110,'gr-mid','#5f5e5a')+layer(170,'gr-bot','#888780')+
  '<g stroke="#c9ced8" stroke-dasharray="3 4"><line x1="70" y1="64" x2="70" y2="96"/><line x1="70" y1="124" x2="70" y2="156"/></g><text x="40" y="84" font-family="Nunito, sans-serif" font-size="12" fill="#5b6272">weak</text>';
var pushed=false;
document.getElementById('gr-push').onclick=function(){var t0=performance.now(),from=pushed?90:0,to=pushed?0:90;pushed=!pushed;
  (function f(n){var t=Math.min(1,(n-t0)/800),x=from+(to-from)*ease(t);document.getElementById('gr-top').setAttribute('transform','translate('+x.toFixed(1)+' 0)');if(t<1)requestAnimationFrame(f);})(t0);
  document.getElementById('gr-msg').innerHTML=pushed?'<b>The top layer slid easily!</b> The forces between layers are weak, so they slide over one another. That\'s why graphite feels slippery and leaves a mark on paper.':'Back in place. Push again to see it slide.';
  this.textContent=pushed?'Push it back':'Push the top layer';};
/* C60 schematic */
var c=document.getElementById('c60'),s='<circle cx="320" cy="110" r="90" fill="#f4f3ef" stroke="#444441" stroke-width="2"/>';
function poly(cx,cy,r,n,rot,fill){var p=[];for(var a=0;a<n;a++){var t=rot+a*2*Math.PI/n;p.push((cx+r*Math.cos(t)).toFixed(1)+','+(cy+r*Math.sin(t)).toFixed(1));}return '<polygon points="'+p.join(' ')+'" fill="'+fill+'" stroke="#444441" stroke-width="2"/>';}
s+=poly(320,110,26,5,-Math.PI/2,'#2c2c2a');
for(var k=0;k<5;k++){var t=-Math.PI/2+k*2*Math.PI/5+Math.PI/5;s+=poly(320+58*Math.cos(t),110+58*Math.sin(t),25,6,t,'#ffffff');}
for(k=0;k<5;k++){var t2=-Math.PI/2+k*2*Math.PI/5;s+=poly(320+78*Math.cos(t2),110+78*Math.sin(t2),14,5,t2,'#2c2c2a');}
s+='<text x="470" y="80" font-family="Nunito, sans-serif" font-size="14" fill="#5b6272">pentagons (dark)</text><text x="470" y="100" font-family="Nunito, sans-serif" font-size="14" fill="#5b6272">and hexagons:</text><text x="470" y="120" font-family="Nunito, sans-serif" font-size="14" fill="#5b6272">like a football</text>';
c.innerHTML=s;
})();
