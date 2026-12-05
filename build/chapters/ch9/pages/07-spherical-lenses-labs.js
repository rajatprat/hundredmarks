(function(){
var k='cx',S=document.getElementById('lt-s'),AX=160,X0=380,FP=150;
function draw(){var cx=k==='cx',s='';
  s+='<line x1="10" y1="'+AX+'" x2="750" y2="'+AX+'" stroke="#9aa1ad" stroke-width="1.5"/>';
  s+=cx?'<path d="M'+X0+' '+(AX-130)+' Q'+(X0+30)+' '+AX+' '+X0+' '+(AX+130)+' Q'+(X0-30)+' '+AX+' '+X0+' '+(AX-130)+'Z" fill="#d6ecfa" stroke="#1f2430" stroke-width="2.5"/>':
   '<path d="M'+(X0-16)+' '+(AX-130)+' L'+(X0+16)+' '+(AX-130)+' Q'+(X0+2)+' '+AX+' '+(X0+16)+' '+(AX+130)+' L'+(X0-16)+' '+(AX+130)+' Q'+(X0-2)+' '+AX+' '+(X0-16)+' '+(AX-130)+'Z" fill="#d6ecfa" stroke="#1f2430" stroke-width="2.5"/>';
  [-90,-45,45,90].forEach(function(dy){var y=AX+dy;s+='<line x1="10" y1="'+y+'" x2="'+X0+'" y2="'+y+'" stroke="#d7261e" stroke-width="2"/>';
    if(cx){var t=1.9;s+='<line x1="'+X0+'" y1="'+y+'" x2="'+(X0+FP*t)+'" y2="'+(y-dy*t)+'" stroke="#1d6fd6" stroke-width="2"/>';}
    else{s+='<line x1="'+X0+'" y1="'+y+'" x2="'+(X0+FP*2.3)+'" y2="'+(y+dy*2.3)+'" stroke="#1d6fd6" stroke-width="2"/><line x1="'+X0+'" y1="'+y+'" x2="'+(X0-FP)+'" y2="'+AX+'" stroke="#1d6fd6" stroke-width="1.5" stroke-dasharray="6 5"/>';}});
  [['O',X0],['F₁',X0-FP],['F₂',X0+FP]].forEach(function(q){s+='<circle cx="'+q[1]+'" cy="'+AX+'" r="5" fill="#1f2430"/><text x="'+q[1]+'" y="'+(AX+28)+'" text-anchor="middle" font-size="17" font-weight="800">'+q[0]+'</text>';});
  s+='<line x1="'+X0+'" y1="'+(AX+118)+'" x2="'+(cx?X0+FP:X0-FP)+'" y2="'+(AX+118)+'" stroke="#1b9e4b" stroke-width="3"/><text x="'+(cx?X0+FP/2:X0-FP/2)+'" y="'+(AX+140)+'" text-anchor="middle" font-weight="800" fill="#1b9e4b">f</text>';
  S.innerHTML=s;
  document.getElementById('lt-o').innerHTML=cx?'A <b>convex lens</b> bends parallel rays <b>towards each other</b>; they actually meet at the principal focus <b>F₂</b> on the other side. Light from the other side would meet at F₁.':'A <b>concave lens</b> bends parallel rays <b>away from each other</b>. Traced backwards (dashed), they appear to come from the principal focus <b>F₁</b> on the same side as the incoming light.';
  document.querySelectorAll('#lt-k button').forEach(function(b){b.classList.toggle('on',b.dataset.k===k);});}
document.querySelectorAll('#lt-k button').forEach(function(b){b.onclick=function(){k=b.dataset.k;draw();};});draw();
})();
