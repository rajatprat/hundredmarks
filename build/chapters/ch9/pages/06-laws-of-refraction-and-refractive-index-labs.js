(function(){
var M=[['Air',1.0003],['Water',1.33],['Kerosene',1.44],['Crown glass',1.52],['Diamond',2.42]];
var a=document.getElementById('sn-1'),b=document.getElementById('sn-2'),ir=document.getElementById('sn-i'),G=document.getElementById('sn-g'),O=document.getElementById('sn-o');
M.forEach(function(m,i){a.add(new Option(m[0]+' ('+m[1]+')',i));b.add(new Option(m[0]+' ('+m[1]+')',i));});a.value=0;b.value=3;
[a,b].forEach(function(x){x.style.cssText='font:inherit;padding:6px 8px;border:1px solid #c9ced8;border-radius:8px';});
function col(n){return n<1.1?'#ffffff':n<1.4?'#dcecfb':n<1.6?'#c7e2f6':'#a9d0f0';}
function draw(){var n1=M[+a.value][1],n2=M[+b.value][1],i=+ir.value,ri=i*Math.PI/180,sr=n1*Math.sin(ri)/n2,cx=320,cy=170,L=150,s='';
  document.getElementById('sn-il').textContent=i+'°';
  s+='<rect x="0" y="0" width="640" height="'+cy+'" fill="'+col(n1)+'"/><rect x="0" y="'+cy+'" width="640" height="'+(340-cy)+'" fill="'+col(n2)+'"/><line x1="0" y1="'+cy+'" x2="640" y2="'+cy+'" stroke="#378add" stroke-width="2"/>';
  s+='<text x="12" y="24" font-weight="800">'+M[+a.value][0]+' (n = '+n1+')</text><text x="12" y="'+(cy+26)+'" font-weight="800">'+M[+b.value][0]+' (n = '+n2+')</text>';
  s+='<line x1="'+cx+'" y1="10" x2="'+cx+'" y2="330" stroke="#5b6272" stroke-dasharray="6 5"/><text x="'+(cx+6)+'" y="22" font-size="13" fill="#5b6272">normal</text>';
  var ex=cx-L*Math.sin(ri),ey=cy-L*Math.cos(ri);s+='<line x1="'+ex+'" y1="'+ey+'" x2="'+cx+'" y2="'+cy+'" stroke="#d7261e" stroke-width="3"/>';
  var msg;
  if(sr>1){s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+L*Math.sin(ri))+'" y2="'+(cy-L*Math.cos(ri))+'" stroke="#d7261e" stroke-width="3"/>';
    msg='<b>No refracted ray!</b> Going from a denser to a rarer medium at such a large angle, sin r would have to be more than 1. All the light reflects back (total internal reflection, which you will study in Class 12). Reduce the angle.';}
  else{var r=Math.asin(sr),rx=cx+L*Math.sin(r),ry=cy+L*Math.cos(r);s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+rx+'" y2="'+ry+'" stroke="#d7261e" stroke-width="3"/>';
    var rd=r*180/Math.PI;s+='<text x="'+(cx+16)+'" y="'+(cy-50)+'" font-weight="800" fill="#b3261e">i = '+i+'°</text><text x="'+(cx-16)+'" y="'+(cy+60)+'" text-anchor="end" font-weight="800" fill="#b3261e">r = '+rd.toFixed(1)+'°</text>';
    var v1=3/n1,v2=3/n2;
    msg=(i===0?'Along the normal: no bending. ':(n2>n1?'Light goes into an optically <b>denser</b> medium: it slows down and bends <b>towards</b> the normal. ':n2<n1?'Light goes into an optically <b>rarer</b> medium: it speeds up and bends <b>away</b> from the normal. ':'Same medium: no bending. '))+
      (i>0?'<br>sin i / sin r = '+Math.sin(ri).toFixed(3)+' / '+Math.sin(r).toFixed(3)+' = <b>'+(Math.sin(ri)/Math.sin(r)).toFixed(3)+'</b> = n₂/n₁ = '+n2+'/'+n1+'. Move the slider: the ratio stays the same.':'')+
      '<br>Speed of light: '+v1.toFixed(2)+' × 10<sup>8</sup> m/s on top, '+v2.toFixed(2)+' × 10<sup>8</sup> m/s below (v = c/n).';}
  G.innerHTML=s;O.innerHTML=msg;}
[a,b].forEach(function(x){x.addEventListener('change',draw);});ir.addEventListener('input',draw);draw();
})();
