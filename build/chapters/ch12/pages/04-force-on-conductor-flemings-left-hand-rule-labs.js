(function(){
var c=1,b=1,S=document.getElementById('fl-s'),O=document.getElementById('fl-o'),ir=document.getElementById('fl-i');
function draw(){var I=+ir.value,x0=320,s='';document.getElementById('fl-il').textContent=c===0?'off':I+' A';
  /* magnet pole face (top view): circle region */
  s+='<rect x="210" y="60" width="220" height="200" rx="14" fill="'+(b>0?'#fde3e3':'#e3eefc')+'" stroke="'+(b>0?'#d7261e':'#1d6fd6')+'" stroke-width="2"/>';
  s+='<text x="320" y="24" text-anchor="middle" font-size="13" fill="#5b6272">magnet pole seen from above: '+(b>0?'S on top, N underneath → field points UP, towards you (⊙)':'N on top, S underneath → field points DOWN, away from you (⊗)')+'</text>';
  for(var gx=235;gx<420;gx+=40)for(var gy=85;gy<250;gy+=40){s+=b>0?'<circle cx="'+gx+'" cy="'+gy+'" r="6" fill="none" stroke="#5f5e5a"/><circle cx="'+gx+'" cy="'+gy+'" r="2" fill="#5f5e5a"/>':'<path d="M'+(gx-5)+' '+(gy-5)+' L'+(gx+5)+' '+(gy+5)+' M'+(gx+5)+' '+(gy-5)+' L'+(gx-5)+' '+(gy+5)+'" stroke="#5f5e5a" stroke-width="1.5"/>';}
  /* force: B at top, A at bottom. current B->A = down on screen (-y). F = I x B; B up(+z): (-y) x (+z) = -x (left) */
  var F=c===0?0:-c*b,dx=F*I*14;
  if(c!==0)s+='<line x1="'+x0+'" y1="40" x2="'+x0+'" y2="290" stroke="#c26a2b" stroke-width="10" opacity=".22"/>';
  s+='<line x1="'+(x0+dx)+'" y1="40" x2="'+(x0+dx)+'" y2="290" stroke="#9aa1ad" stroke-width="10"/>';
  s+='<text x="'+(x0+dx+14)+'" y="44" font-weight="800">B</text><text x="'+(x0+dx+14)+'" y="292" font-weight="800">A</text>';
  if(c!==0){var y1=c>0?120:200,y2=c>0?200:120;s+='<line x1="'+(x0+dx+30)+'" y1="'+y1+'" x2="'+(x0+dx+30)+'" y2="'+y2+'" stroke="#1d6fd6" stroke-width="3"/><path d="M'+(x0+dx+22)+' '+(y2-(c>0?10:-10))+' L'+(x0+dx+30)+' '+y2+' L'+(x0+dx+38)+' '+(y2-(c>0?10:-10))+'" fill="none" stroke="#1d6fd6" stroke-width="3"/><text x="'+(x0+dx+44)+'" y="164" font-size="13" font-weight="800" fill="#1d6fd6">current</text>';
    s+='<line x1="'+(x0+dx)+'" y1="160" x2="'+(x0+dx+F*90)+'" y2="160" stroke="#d7261e" stroke-width="4"/><path d="M'+(x0+dx+F*90-F*12)+' 150 L'+(x0+dx+F*90)+' 160 L'+(x0+dx+F*90-F*12)+' 170" fill="none" stroke="#d7261e" stroke-width="4"/><text x="'+(x0+dx+F*96)+'" y="150" text-anchor="'+(F<0?'end':'start')+'" font-weight="800" fill="#d7261e">FORCE</text>';}
  s+='<text x="20" y="312" font-size="12" fill="#5b6272">Faint brown line = rod\'s starting position. Grey = where it is pushed.</text>';
  S.innerHTML=s;
  document.querySelectorAll('#fl-c button').forEach(function(x){x.classList.toggle('on',+x.dataset.c===c);});document.querySelectorAll('#fl-b button').forEach(function(x){x.classList.toggle('on',+x.dataset.b===b);});
  O.innerHTML=c===0?'No current: no force. The rod hangs straight.':'The rod is displaced to the <b>'+(F<0?'left':'right')+'</b>. '+(c>0&&b>0?'This matches NCERT: current B→A with the field upward pushes the rod left. ':'')+'Try reversing the current <i>or</i> the field: the force reverses. Increase the current: the rod moves further.';}
document.querySelectorAll('#fl-c button').forEach(function(x){x.onclick=function(){c=+x.dataset.c;draw();};});
document.querySelectorAll('#fl-b button').forEach(function(x){x.onclick=function(){b=+x.dataset.b;draw();};});ir.addEventListener('input',draw);draw();
})();
