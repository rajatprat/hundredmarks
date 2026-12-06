(function(){
var S=document.getElementById('ac-s'),O=document.getElementById('ac-o'),T=document.getElementById('ac-t');
var X0=60,W=420,XS=W/40;
function X(t){return X0+t*XS;}
function wire(y,I,col){var s='<line x1="510" y1="'+y+'" x2="620" y2="'+y+'" stroke="#9aa0ad" stroke-width="6" stroke-linecap="round"/>';
  if(Math.abs(I)<0.08)return s+'<text x="565" y="'+(y+24)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#5b6272">no current</text>';
  var r=I>0,a=r?600:530,b=r?530:600;
  return s+'<line x1="'+b+'" y1="'+y+'" x2="'+a+'" y2="'+y+'" stroke="'+col+'" stroke-width="3"/><polygon points="'+(a+(r?10:-10))+','+y+' '+a+','+(y-7)+' '+a+','+(y+7)+'" fill="'+col+'"/><text x="565" y="'+(y+24)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+col+'">'+(r?'→ forward':'← backward')+'</text>';}
function axes(y0,lab){var s='<line x1="'+X0+'" y1="'+y0+'" x2="'+(X0+W)+'" y2="'+y0+'" stroke="#9aa0ad"/><line x1="'+X0+'" y1="'+(y0-50)+'" x2="'+X0+'" y2="'+(y0+50)+'" stroke="#9aa0ad"/>';
  s+='<text x="'+(X0-8)+'" y="'+(y0-36)+'" text-anchor="end" font-size="11" fill="#5b6272">+</text><text x="'+(X0-8)+'" y="'+(y0+44)+'" text-anchor="end" font-size="11" fill="#5b6272">−</text>';
  s+='<text x="'+X0+'" y="'+(y0-58)+'" font-size="13" font-weight="800" fill="#1f2430">'+lab+'</text>';
  for(var t=0;t<=40;t+=10)s+='<text x="'+X(t)+'" y="'+(y0+66)+'" text-anchor="middle" font-size="10" fill="#5b6272">'+t+' ms</text><line x1="'+X(t)+'" y1="'+(y0+50)+'" x2="'+X(t)+'" y2="'+(y0+54)+'" stroke="#9aa0ad"/>';
  return s;}
function draw(){
  var t=+T.value;document.getElementById('ac-tl').textContent=t+' ms';
  var s='',yD=80,yA=235,A=40;
  s+=axes(yD,'DC (battery)')+'<line x1="'+X0+'" y1="'+(yD-30)+'" x2="'+(X0+W)+'" y2="'+(yD-30)+'" stroke="#1d6fd6" stroke-width="2.5"/>';
  s+=axes(yA,'AC (wall socket, 50 Hz)');
  var d='';for(var k=0;k<=400;k++){var tt=k/10;d+=(k?'L':'M')+X(tt).toFixed(1)+','+(yA-A*Math.sin(2*Math.PI*tt/20)).toFixed(1);}
  s+='<path d="'+d+'" fill="none" stroke="#c77700" stroke-width="2.5"/>';
  s+='<rect x="'+X(0)+'" y="'+(yA-A-6)+'" width="'+(X(20)-X(0))+'" height="'+(2*A+12)+'" fill="#e8f5e9" opacity="0.5"/><text x="'+(X(20)-6)+'" y="'+(yA-A+8)+'" text-anchor="end" font-size="11" font-weight="800" fill="#2e7d32">one cycle = 20 ms</text>';
  var ia=Math.sin(2*Math.PI*t/20);
  s+='<line x1="'+X(t)+'" y1="20" x2="'+X(t)+'" y2="'+(yA+50)+'" stroke="#b3261e" stroke-dasharray="4 4"/>';
  s+='<circle cx="'+X(t)+'" cy="'+(yD-30)+'" r="6" fill="#1d6fd6"/><circle cx="'+X(t)+'" cy="'+(yA-A*ia)+'" r="6" fill="#c77700"/>';
  s+=wire(yD,1,'#1d6fd6')+wire(yA,ia,'#c77700');
  S.innerHTML=s;
  var where=Math.abs(ia)<0.08?'is <b>zero</b> for an instant: it is turning round':(ia>0?'flows <b>forward</b>':'flows <b>backward</b>');
  O.innerHTML='At '+t+' ms the DC always flows <b>forward</b>, with the same size. The AC '+where+'. AC is zero at 0, 10, 20, 30 and 40 ms: it changes direction every 10 ms, which is 100 times a second.';
}
T.addEventListener('input',draw);draw();
var P=document.getElementById('tr-p'),TO=document.getElementById('tr-o');
[1000,11000,33000,132000].forEach(function(v,i){var b=document.createElement('button');b.type='button';b.textContent=(v/1000)+' kV';b.onclick=function(){show(v,b);};P.appendChild(b);if(i===0)show(v,b);});
function show(v,btn){[].forEach.call(P.children,function(x){x.classList.toggle('on',x===btn);});
  var I=100000/v,L=I*I*5,pc=L/1000;
  function f(x){return x>=100?Math.round(x).toLocaleString('en-IN'):(Math.round(x*100)/100);}
  TO.innerHTML='Voltage '+v.toLocaleString('en-IN')+' V → current I = P/V = 1,00,000 / '+v.toLocaleString('en-IN')+' = <b>'+f(I)+' A</b><br>Heat lost in the lines = I²R = '+f(I)+'² × 5 = <b>'+f(L)+' W</b>, that is <b>'+(pc<1?String(+pc.toPrecision(2)):f(pc))+'%</b> of the power sent.';}
})();
