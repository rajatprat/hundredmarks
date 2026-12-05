(function(){
/* coin in bowl */
var wet=false,g=document.getElementById('cn-g');
function coin(){var s='';
  s+='<path d="M120 120 L170 250 H430 L480 120" fill="none" stroke="#5f5e5a" stroke-width="4"/>';
  if(wet)s+='<path d="M131 148 L170 248 H430 L469 148 Z" fill="#cfe6fb" opacity=".9"/><line x1="131" y1="148" x2="469" y2="148" stroke="#378add" stroke-width="2"/>';
  s+='<ellipse cx="200" cy="243" rx="22" ry="6" fill="#d9a21b" stroke="#8a6410"/><text x="200" y="270" text-anchor="middle" font-size="13" fill="#5b6272">real coin</text>';
  s+='<g transform="translate(605 78)"><ellipse cx="0" cy="0" rx="20" ry="12" fill="#fff" stroke="#1f2430" stroke-width="2"/><circle cx="-4" cy="0" r="6" fill="#1f2430"/></g><text x="605" y="108" text-anchor="middle" font-size="13" fill="#5b6272">eye</text>';
  if(!wet){s+='<line x1="200" y1="243" x2="480" y2="129" stroke="#d7261e" stroke-width="2"/><line x1="480" y1="129" x2="585" y2="80" stroke="#d7261e" stroke-width="2" stroke-dasharray="6 5"/><text x="500" y="160" font-size="14" fill="#b3261e" font-weight="800">blocked by the rim</text>';}
  else{/* ray from coin to surface point then bends to eye */s+='<path d="M200 243 L280 148 L585 82" fill="none" stroke="#d7261e" stroke-width="2.5"/><line x1="280" y1="148" x2="200" y2="165" stroke="#d7261e" stroke-width="1.6" stroke-dasharray="6 5"/>'+
    '<line x1="280" y1="105" x2="280" y2="200" stroke="#9aa1ad" stroke-width="1.5" stroke-dasharray="4 4"/><ellipse cx="200" cy="168" rx="22" ry="6" fill="#d9a21b" opacity=".45" stroke="#8a6410" stroke-dasharray="3 3"/><line x1="224" y1="172" x2="300" y2="205" stroke="#5b6272" stroke-width="1"/><text x="304" y="210" font-size="13" fill="#5b6272">coin seems to be here</text>';}
  g.innerHTML=s;
  document.getElementById('cn-o').innerHTML=wet?'<b>The coin is visible again!</b> Light from the coin bends <b>away from the normal</b> as it leaves water. It now clears the rim and reaches your eye. Your brain traces the ray back in a straight line (dashed), so the coin looks <b>raised</b>.':'You moved back until the rim of the bowl just hides the coin. Light from the coin travels in a straight line and is blocked by the rim. Now pour water without moving.';
  document.getElementById('cn-b').textContent=wet?'Empty the bowl':'Pour water';}
document.getElementById('cn-b').onclick=function(){wet=!wet;coin();};coin();
/* glass slab */
var n=1.52,ir=document.getElementById('sl-i'),G=document.getElementById('sl-g');
function slab(){var i=+ir.value*Math.PI/180,r=Math.asin(Math.sin(i)/n),T=140,x1=150,x2=490,yA=110,yB=yA+T,s='';
  document.getElementById('sl-il').textContent=(+ir.value)+'°';
  document.querySelectorAll('#sl-n button').forEach(function(b){b.classList.toggle('on',+b.dataset.n===n);});
  s+='<rect x="'+x1+'" y="'+yA+'" width="'+(x2-x1)+'" height="'+T+'" fill="#e3f1fb" stroke="#378add" stroke-width="2"/>';
  s+='<text x="'+(x1-8)+'" y="'+(yA+5)+'" text-anchor="end" font-weight="800">A</text><text x="'+(x2+8)+'" y="'+(yA+5)+'" font-weight="800">B</text><text x="'+(x2+8)+'" y="'+(yB+5)+'" font-weight="800">C</text><text x="'+(x1-8)+'" y="'+(yB+5)+'" text-anchor="end" font-weight="800">D</text>';
  var Ox=260,Oy=yA,L1=110,Ex=Ox-L1*Math.sin(i),Ey=Oy-L1*Math.cos(i),Px=Ox+T*Math.tan(r),Py=yB,Hx=Px+L1*Math.sin(i),Hy=Py+L1*Math.cos(i);
  var Qx=Ox+T*Math.tan(i)*1.0,Qy=yB; /* incident extended */
  s+='<line x1="'+Ox+'" y1="'+(Oy-80)+'" x2="'+Ox+'" y2="'+(Oy+60)+'" stroke="#9aa1ad" stroke-dasharray="5 5" stroke-width="1.5"/><line x1="'+Px+'" y1="'+(Py-60)+'" x2="'+Px+'" y2="'+(Py+80)+'" stroke="#9aa1ad" stroke-dasharray="5 5" stroke-width="1.5"/>';
  s+='<line x1="'+Ex+'" y1="'+Ey+'" x2="'+Ox+'" y2="'+Oy+'" stroke="#d7261e" stroke-width="3"/><line x1="'+Ox+'" y1="'+Oy+'" x2="'+Px+'" y2="'+Py+'" stroke="#d7261e" stroke-width="3"/><line x1="'+Px+'" y1="'+Py+'" x2="'+Hx+'" y2="'+Hy+'" stroke="#d7261e" stroke-width="3"/>';
  s+='<line x1="'+Ox+'" y1="'+Oy+'" x2="'+(Ox+(T+L1)*Math.tan(i)*Math.cos(0)*1)+'" y2="'+(Oy+(T+L1))+'" stroke="#d7261e" stroke-width="1.5" stroke-dasharray="6 5" opacity=".7"/>';
  s+='<circle cx="'+Ox+'" cy="'+Oy+'" r="4" fill="#1f2430"/><text x="'+(Ox+8)+'" y="'+(Oy-8)+'" font-weight="800">O</text><circle cx="'+Px+'" cy="'+Py+'" r="4" fill="#1f2430"/><text x="'+(Px+8)+'" y="'+(Py+20)+'" font-weight="800">O′</text>';
  s+='<text x="'+(Ex-6)+'" y="'+(Ey-4)+'" text-anchor="end" font-weight="800" fill="#b3261e">E</text><text x="'+(Hx+6)+'" y="'+(Hy+4)+'" font-weight="800" fill="#b3261e">H</text>';
  var shift=(Math.tan(i)-Math.tan(r))*T*Math.cos(i);
  s+='<text x="20" y="345" font-size="15" font-weight="800">i = '+(+ir.value)+'°,  r = '+(r*180/Math.PI).toFixed(1)+'°,  e = '+(+ir.value)+'°</text>';
  G.innerHTML=s;
  document.getElementById('sl-o').innerHTML=(+ir.value===0)?'<b>i = 0°:</b> the ray falls along the normal and goes straight through. No bending, no shift.':
   'Entering at O the ray bends <b>towards</b> the normal (r = '+(r*180/Math.PI).toFixed(1)+'° is less than i). Leaving at O′ it bends <b>away</b> by the same amount, so the emergent angle e equals i and <b>O′H is parallel to EO</b>. The dashed line is the incident ray extended; the gap between it and O′H is the <b>lateral displacement</b>. Try diamond: it bends light much more, so the shift is bigger.';}
ir.addEventListener('input',slab);
document.querySelectorAll('#sl-n button').forEach(function(b){b.onclick=function(){n=+b.dataset.n;slab();};});
slab();
})();
