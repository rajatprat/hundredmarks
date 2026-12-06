(function(){
function rad(a){return a*Math.PI/180;}
var r=3;function V(a,b){var m=rad((a+b)/2),h=rad((b-a)/2);return [r*Math.cos(m)/Math.cos(h),r*Math.sin(m)/Math.cos(h)];}
function U(a){return [r*Math.cos(rad(a)),r*Math.sin(rad(a))];}
var G='#2e7d32';
$('g-q8').innerHTML=geoSVG({pts:{O:[0,0],A:V(195,255),B:V(255,345),C:V(345,460),D:V(100,195),P:U(255),Q:U(345),R:U(100),S:U(195)},circ:[['O',r]],segs:[['A','P',{color:'#c62828',w:3}],['A','S',{color:'#c62828',w:3}],['P','B',{color:'#1d6fd6',w:3}],['B','Q',{color:'#1d6fd6',w:3}],['Q','C',{color:'#e08a00',w:3}],['C','R',{color:'#e08a00',w:3}],['R','D',{color:G,w:3}],['D','S',{color:G,w:3}]],hide:['O'],W:330,label:'NCERT Fig 10.12: equal colours = equal tangents'});
function tri(A,B,C,O,rr,D,E,F,lab,lens){return geoSVG({pts:{A:A,B:B,C:C,O:O,D:D,E:E,F:F},circ:[['O',rr]],segs:[['A','B',{color:G,w:2.4}],['B','C',{color:G,w:2.4}],['C','A',{color:G,w:2.4}],['O','D',{dash:true,color:'#6b7280'}]],right:[['O','D','B']],lens:lens||[],off:{O:[1,0.2],D:[0,-1]},W:320,label:lab});}
function foot(P,Q,O){var dx=Q[0]-P[0],dy=Q[1]-P[1],t=((O[0]-P[0])*dx+(O[1]-P[1])*dy)/(dx*dx+dy*dy);return [P[0]+t*dx,P[1]+t*dy];}
var A=[-1,12],B=[8,0],C=[-6,0],O=[0,4];
$('g-tri').innerHTML=tri(A,B,C,O,4,[0,0],foot(C,A,O),foot(A,B,O),'Tangent lengths x, y, z',[['A','F','x'],['F','B','y'],['B','D','y'],['D','C','z'],['C','E','z'],['E','A','x']]);
$('g-q12').innerHTML=tri(A,B,C,O,4,[0,0],foot(C,A,O),foot(A,B,O),'NCERT Fig 10.14',[['B','D','8 cm'],['D','C','6 cm'],['O','D','4',1]]);
function lab(){var m=$('tc-m').value;$('tc-l1').textContent=m==='r'?'BD':'AB';$('tc-l2').textContent=m==='r'?'DC':'BC';$('tc-l3').textContent=m==='r'?'r':'CA';}
$('tc-m').onchange=function(){lab();};
var Pk=$('tc-q');[['Ex 10.2 Q12',['r','8','6','4']],['sides 7, 8, 9',['s','7','8','9']],['right triangle 6, 8, 10',['s','6','8','10']],['impossible: r too big',['r','4','3','4']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('tc-m').value=t[1][0];$('tc-a').value=t[1][1];$('tc-b').value=t[1][2];$('tc-c').value=t[1][3];lab();run();};Pk.appendChild(b);});
function n2(x){return String(Math.round(x*100)/100);}
function run(){lab();var m=$('tc-m').value,a=parseFloat($('tc-a').value),b=parseFloat($('tc-b').value),c=parseFloat($('tc-c').value),E=$('tc-e'),O2=$('tc-o'),L=[];E.textContent='';
  if(!(a>0&&b>0&&c>0)){E.textContent='Enter three positive numbers.';O2.innerHTML='';$('tc-g').innerHTML='';return;}
  var AB,BC,CA,x,y,z,s,rr;
  if(m==='r'){y=a;z=b;rr=c;if(y*z<=rr*rr){E.textContent='No such triangle: BD × DC must be more than r² (here '+n2(y*z)+' ≤ '+n2(rr*rr)+'). The circle is too big for that base.';O2.innerHTML='';$('tc-g').innerHTML='';return;}
    x=rr*rr*(y+z)/(y*z-rr*rr);AB=x+y;CA=x+z;BC=y+z;s=x+y+z;
    L.push('Let the tangent from A be x. Then AB = x + '+n2(y)+', AC = x + '+n2(z)+', BC = '+n2(BC)+', s = x + '+n2(y+z)+'.');
    L.push('Area two ways: √[s · x · '+n2(z)+' · '+n2(y)+'] = r·s. Squaring: '+n2(rr*rr)+'(x + '+n2(y+z)+') = '+n2(y*z)+'x, so <b>x = '+n2(x)+'</b>.');
    L.push('<b>AB = '+n2(AB)+' cm, AC = '+n2(CA)+' cm</b>, BC = '+n2(BC)+' cm.');}
  else{AB=a;BC=b;CA=c;if(AB+BC<=CA||BC+CA<=AB||CA+AB<=BC){E.textContent='These sides do not make a triangle (each side must be less than the sum of the other two).';O2.innerHTML='';$('tc-g').innerHTML='';return;}
    s=(AB+BC+CA)/2;x=s-BC;y=s-CA;z=s-AB;var ar=Math.sqrt(s*x*y*z);rr=ar/s;
    L.push('s = ('+n2(AB)+' + '+n2(BC)+' + '+n2(CA)+')/2 = '+n2(s)+'.');
    L.push('Tangent lengths: from A, x = s − BC = <b>'+n2(x)+'</b>; from B, y = s − CA = <b>'+n2(y)+'</b>; from C, z = s − AB = <b>'+n2(z)+'</b>.');
    L.push('Area (Heron) = '+n2(ar)+', so radius r = area ÷ s = <b>'+n2(rr)+' cm</b>.');}
  O2.innerHTML=L.join('<br>');
  var Bp=[0,0],Cp=[BC,0],ax=(AB*AB-CA*CA+BC*BC)/(2*BC),Ap=[ax,Math.sqrt(Math.max(AB*AB-ax*ax,0))],Op=[y,rr];
  $('tc-g').innerHTML=tri(Ap,Bp,Cp,Op,rr,[y,0],foot(Cp,Ap,Op),foot(Ap,Bp,Op),'Your triangle',[['B','D',n2(y)],['D','C',n2(z)]]);}
$('tc-go').onclick=run;run();
})();
