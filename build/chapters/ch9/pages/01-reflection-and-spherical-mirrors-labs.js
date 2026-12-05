(function(){
var k='cc',p='F',S=document.getElementById('mt-s'),O=document.getElementById('mt-o'),AX=165,X0=520,FP=110;
var INFO={P:'The <b>pole (P)</b> is the centre of the reflecting surface. It is the only one of these points that lies on the mirror itself.',
 C:'The <b>centre of curvature (C)</b> is the centre of the hollow sphere this mirror was cut from. For a concave mirror it is in front; for a convex mirror it is behind the mirror.',
 R:'The <b>radius of curvature (R)</b> is the distance from the pole to the centre of curvature (PC). It equals 2f.',
 A:'The <b>principal axis</b> is the line through P and C. It meets the mirror at a right angle at the pole.',
 F:'The <b>principal focus (F)</b>: ',
 f:'The <b>focal length (f)</b> is the distance PF. Here PF is exactly half of PC: R = 2f.',
 M:'The <b>aperture</b> is the width (diameter) of the reflecting surface. We only study mirrors whose aperture is much smaller than R.'};
function draw(){var cc=k==='cc',c=cc?-16:16,Fx=cc?X0-FP:X0+FP,Cx=cc?X0-2*FP:X0+2*FP,s='';
  function hl(q){return p===q?'#d7261e':'#1f2430';}
  s+='<line x1="10" y1="'+AX+'" x2="750" y2="'+AX+'" stroke="'+(p==='A'?'#d7261e':'#9aa1ad')+'" stroke-width="'+(p==='A'?3:1.5)+'"/>';
  s+='<path d="M'+(X0+c)+' '+(AX-130)+' Q'+(X0-c)+' '+AX+' '+(X0+c)+' '+(AX+130)+'" fill="none" stroke="#1f2430" stroke-width="4"/>';
  var hx='';for(var y=-122;y<=122;y+=14){var t=y/130;hx+='M'+(X0+c*t*t+4)+' '+(AX+y)+' l10 -8 ';}s+='<path d="'+hx+'" stroke="#7a808c" stroke-width="1.5"/>';
  [-80,-40,40,80].forEach(function(dy){var y=AX+dy;s+='<line x1="10" y1="'+y+'" x2="'+X0+'" y2="'+y+'" stroke="#d7261e" stroke-width="1.8" opacity=".75"/>';
    if(cc){var dx=Fx-X0,dyy=AX-y,tt=1.6;s+='<line x1="'+X0+'" y1="'+y+'" x2="'+(X0+dx*tt)+'" y2="'+(y+dyy*tt)+'" stroke="#1d6fd6" stroke-width="1.8" opacity=".75"/>';}
    else{var dx2=X0-Fx,dy2=y-AX;s+='<line x1="'+X0+'" y1="'+y+'" x2="'+(X0+dx2*1.2)+'" y2="'+(y+dy2*1.2)+'" stroke="#1d6fd6" stroke-width="1.8" opacity=".75"/><line x1="'+X0+'" y1="'+y+'" x2="'+Fx+'" y2="'+AX+'" stroke="#1d6fd6" stroke-width="1.5" stroke-dasharray="6 5" opacity=".75"/>';}});
  if(p==='R')s+='<line x1="'+Cx+'" y1="'+(AX+40)+'" x2="'+X0+'" y2="'+(AX+40)+'" stroke="#d7261e" stroke-width="3"/><text x="'+(Cx+X0)/2+'" y="'+(AX+62)+'" text-anchor="middle" font-weight="800" fill="#d7261e">R</text>';
  if(p==='f')s+='<line x1="'+Fx+'" y1="'+(AX+40)+'" x2="'+X0+'" y2="'+(AX+40)+'" stroke="#d7261e" stroke-width="3"/><text x="'+(Fx+X0)/2+'" y="'+(AX+62)+'" text-anchor="middle" font-weight="800" fill="#d7261e">f</text>';
  if(p==='M')s+='<line x1="'+(X0+(cc?40:-40))+'" y1="'+(AX-130)+'" x2="'+(X0+(cc?40:-40))+'" y2="'+(AX+130)+'" stroke="#d7261e" stroke-width="3"/><text x="'+(X0+(cc?52:-52))+'" y="'+(AX-120)+'" font-weight="800" fill="#d7261e" text-anchor="'+(cc?'start':'end')+'">M</text><text x="'+(X0+(cc?52:-52))+'" y="'+(AX+130)+'" font-weight="800" fill="#d7261e" text-anchor="'+(cc?'start':'end')+'">N</text>';
  [['P',X0],['F',Fx],['C',Cx]].forEach(function(q){if(q[1]>0&&q[1]<760)s+='<circle cx="'+q[1]+'" cy="'+AX+'" r="'+(p===q[0]?7:5)+'" fill="'+hl(q[0])+'"/><text x="'+q[1]+'" y="'+(AX+28)+'" text-anchor="middle" font-size="18" font-weight="800" fill="'+hl(q[0])+'">'+q[0]+'</text>';});
  S.innerHTML=s;
  O.innerHTML=INFO[p]+(p==='F'?(cc?'parallel rays <b>actually meet</b> at F after reflecting from the concave mirror. F is in front of the mirror, so it is a <b>real</b> focus.':'parallel rays spread out after reflecting from the convex mirror. They only <b>appear to come from</b> F behind the mirror (dashed lines), so F is a <b>virtual</b> focus.'):'');
  document.querySelectorAll('#mt-k button').forEach(function(b){b.classList.toggle('on',b.dataset.k===k);});document.querySelectorAll('#mt-p button').forEach(function(b){b.classList.toggle('on',b.dataset.p===p);});}
document.querySelectorAll('#mt-k button').forEach(function(b){b.onclick=function(){k=b.dataset.k;draw();};});
document.querySelectorAll('#mt-p button').forEach(function(b){b.onclick=function(){p=b.dataset.p;draw();};});
draw();
})();
