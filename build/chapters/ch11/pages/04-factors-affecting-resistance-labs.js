(function(){
var W=[['Nichrome, length l',6,1,1,'#8a8a8a'],['Nichrome, length 2l',12,2,1,'#8a8a8a'],['Thicker nichrome, length l',3,1,2,'#8a8a8a'],['Copper, same size as (1)',0.001,1,1,'#c26a2b']];
var w=0,S=document.getElementById('fr-s'),O=document.getElementById('fr-o');
function draw(){var d=W[w],I=1.5/d[1],c=cCell(110,40,1),a=cMeter(330,40,'A',I>3?'off scale!':I.toFixed(3)+' A'),k=cKey(520,40,true),s='';
  var len=120*d[2],th=4+5*(d[3]-1),x1=320-len/2,x2=320+len/2;
  s+=cWire([[c.r,40],[a.l,40]])+cWire([[a.r,40],[k.l,40]])+cWire([[k.r,40],[600,40],[600,160],[x2,160]])+cWire([[x1,160],[40,160],[40,40],[c.l,40]]);
  s+='<line x1="'+x1+'" y1="160" x2="'+x2+'" y2="160" stroke="'+d[4]+'" stroke-width="'+th+'" stroke-linecap="round"/><text x="320" y="'+(190)+'" text-anchor="middle" font-size="13" font-weight="800">'+d[0]+'</text>';
  s+=c.svg+a.svg+k.svg;S.innerHTML=s;
  document.querySelectorAll('#fr-w button').forEach(function(b){b.classList.toggle('on',+b.dataset.w===w);});
  O.innerHTML=['Reading with wire (1): note it, then try the others.','The wire is <b>twice as long</b>: the current has <b>halved</b> (compared to wire 1). So resistance has <b>doubled</b>: R ∝ l.','A <b>thicker</b> wire (double the area) of the same length: the current <b>increases</b> (doubles). Resistance has <b>halved</b>: R ∝ 1/A.','<b>Copper</b> of the same size has an extremely low resistance, so a very large current flows and the ammeter goes off scale. Same size, different material, different resistance: R depends on the <b>material</b>.'][w];}
document.querySelectorAll('#fr-w button').forEach(function(b){b.onclick=function(){w=+b.dataset.w;draw();};});draw();
var M=[['Copper',1.62e-8],['Aluminium',2.63e-8],['Tungsten',5.2e-8],['Iron',10e-8],['Manganese',1.84e-6],['Nichrome',100e-6]],sel=document.getElementById('rc-m');
M.forEach(function(m,i){sel.add(new Option(m[0]+' (ρ = '+m[1].toExponential(2).replace('e',' × 10^')+' Ω m)',i));});sel.value=4;
function sci(x,p){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return m.toFixed(p||2)+' × 10<sup>'+e+'</sup>';}
function calc(){var rho=M[+sel.value][1],l=parseFloat(document.getElementById('rc-l').value),d=parseFloat(document.getElementById('rc-d').value),o=document.getElementById('rc-o');
  if(!(l>0)||!(d>0)){o.textContent='Enter a positive length and diameter.';return;}
  var A=Math.PI*Math.pow(d*1e-3,2)/4,R=rho*l/A;
  o.innerHTML='A = πd²/4 = 3.14 × ('+d+' × 10<sup>−3</sup> m)² / 4 = '+sci(A)+' m²<br>R = ρl/A = '+sci(rho)+' × '+l+' / '+sci(A)+' = <b>'+(R>=100?R.toFixed(0):R>=1?R.toFixed(2):R.toPrecision(3))+' Ω</b>';}
['rc-m','rc-l','rc-d'].forEach(function(id){document.getElementById(id).addEventListener('input',calc);});calc();
})();
