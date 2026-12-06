(function(){
function draw(){
  var a=+$('mt-a').value,b=+$('mt-b').value;$('mt-al').textContent=a+' min';$('mt-bl').textContent=b+' min';
  var L=lcm(a,b),span=Math.max(Math.ceil(L*1.25),Math.max(a,b)*2),X0=40,W=570,sc=W/span,s='';
  function X(t){return X0+t*sc;}
  s+='<line x1="'+X0+'" y1="120" x2="'+(X0+W)+'" y2="120" stroke="#9aa0ad" stroke-width="1.5"/>';
  var step=span<=60?10:span<=150?30:span<=400?60:span<=900?120:300;
  for(var t=0;t<=span;t+=step){s+='<line x1="'+X(t)+'" y1="116" x2="'+X(t)+'" y2="124" stroke="#9aa0ad"/><text x="'+X(t)+'" y="140" text-anchor="middle" font-size="11" fill="#5b6272">'+t+'</text>';}
  s+='<text x="'+X0+'" y="156" font-size="11" fill="#5b6272">time in minutes →</text>';
  s+='<text x="'+(X0-6)+'" y="44" text-anchor="end" font-size="13" font-weight="800" fill="#1d6fd6">S</text><text x="'+(X0-6)+'" y="84" text-anchor="end" font-size="13" font-weight="800" fill="#c77700">R</text>';
  s+='<line x1="'+X0+'" y1="40" x2="'+(X0+W)+'" y2="40" stroke="#e8f1fc" stroke-width="6"/><line x1="'+X0+'" y1="80" x2="'+(X0+W)+'" y2="80" stroke="#fff1d6" stroke-width="6"/>';
  if(L<=span)s+='<rect x="'+(X(L)-9)+'" y="24" width="18" height="102" rx="9" fill="#e8f5e9" stroke="#2e7d32"/><text x="'+X(L)+'" y="16" text-anchor="'+(X(L)>X0+W-70?'end':'middle')+'" font-size="12" font-weight="800" fill="#2e7d32">together at '+L+' min</text>';
  for(t=a;t<=span;t+=a)s+='<circle cx="'+X(t)+'" cy="40" r="5" fill="#1d6fd6"/>';
  for(t=b;t<=span;t+=b)s+='<circle cx="'+X(t)+'" cy="80" r="5" fill="#c77700"/>';
  s+='<circle cx="'+X0+'" cy="40" r="5" fill="#2e7d32"/><circle cx="'+X0+'" cy="80" r="5" fill="#2e7d32"/>';
  $('mt-s').innerHTML=s;
  $('mt-o').innerHTML='Dots show when each person is back at the start. Sonia: '+a+', '+(2*a)+', '+(3*a)+', … Ravi: '+b+', '+(2*b)+', '+(3*b)+', …<br>First common time = LCM('+a+', '+b+') = <b>'+L+' minutes</b>. By then Sonia has done '+(L/a)+' round'+(L/a>1?'s':'')+' and Ravi '+(L/b)+'.'+(gcd(a,b)===1?' ('+a+' and '+b+' are coprime, so the LCM is simply '+a+' × '+b+'.)':'');
}
['mt-a','mt-b'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
