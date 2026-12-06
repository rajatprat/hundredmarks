(function(){
function card(svg,lab){return '<div style="flex:1;min-width:120px;max-width:160px;text-align:center">'+svg+'<div style="font-weight:800;font-size:14px">'+lab+'</div></div>';}
$('g-gallery').innerHTML='<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">'+
 card(solidSVG([{t:'box',w:4,h:2.4,d:2.6}],{W:150,pad:16}),'cuboid')+card(solidSVG([{t:'box',w:3,h:3,d:3}],{W:150,pad:16}),'cube')+
 card(solidSVG([{t:'cyl',r:1.4,h:3.4}],{W:150,pad:16}),'cylinder')+card(solidSVG([{t:'cone',r:1.6,h:3.4}],{W:150,pad:16}),'cone')+
 card(solidSVG([{t:'bowl',r:1.6},{t:'dome',r:1.6}],{W:150,pad:16}),'sphere')+card(solidSVG([{t:'dome',r:1.8}],{W:150,pad:16}),'hemisphere')+'</div>';
var LB={cyl:['r','h',''],cone:['r','h',''],sph:['r','',''],hemi:['r','',''],cube:['edge a','',''],cuboid:['l','b','h']};
function lab(){var t=$('bs-t').value,l=LB[t];$('bs-l1').textContent=l[0];$('bs-l2').textContent=l[1];$('bs-l3').textContent=l[2];
  $('bs-b').style.display=l[1]?'':'none';$('bs-c').style.display=l[2]?'':'none';}
$('bs-t').onchange=function(){lab();var t=$('bs-t').value;if(t==='cuboid'&&!$('bs-c').value){$('bs-a').value='10';$('bs-b').value='6';$('bs-c').value='4';}run();};
function n(x){return String(Math.round(x*1000)/1000);}
function run(){lab();var t=$('bs-t').value,a=parseFloat($('bs-a').value),b=parseFloat($('bs-b').value),c=parseFloat($('bs-c').value),pv=$('bs-p').value==='227'?22/7:3.14,ps=$('bs-p').value==='227'?'22/7':'3.14',E=$('bs-e'),O=$('bs-o'),L=[],G;E.textContent='';
  var need=LB[t].filter(function(x){return x;}).length,vals=[a,b,c].slice(0,need);
  if(vals.some(function(v){return !(v>0);})){E.textContent='Enter positive numbers in every box.';O.innerHTML='';$('bs-g').innerHTML='';return;}
  if(t==='cyl'){L.push('CSA = 2πrh = 2 × '+ps+' × '+a+' × '+b+' = <b>'+n(2*pv*a*b)+'</b>');L.push('TSA = 2πr(h + r) = <b>'+n(2*pv*a*(a+b))+'</b>');L.push('Volume = πr²h = <b>'+n(pv*a*a*b)+'</b>');G=[{t:'cyl',r:a,h:b}];}
  if(t==='cone'){var l=Math.sqrt(a*a+b*b);L.push('Slant height l = √('+n(a*a)+' + '+n(b*b)+') = '+(Number.isInteger(l)?l:'≈ '+n(l)));L.push('CSA = πrl = <b>'+n(pv*a*l)+'</b>');L.push('TSA = πr(l + r) = <b>'+n(pv*a*(l+a))+'</b>');L.push('Volume = ⅓πr²h = <b>'+n(pv*a*a*b/3)+'</b>');G=[{t:'cone',r:a,h:b}];}
  if(t==='sph'){L.push('Surface area = 4πr² = <b>'+n(4*pv*a*a)+'</b>');L.push('Volume = ⁴⁄₃πr³ = <b>'+n(4*pv*a*a*a/3)+'</b>');G=[{t:'bowl',r:a},{t:'dome',r:a}];}
  if(t==='hemi'){L.push('CSA = 2πr² = <b>'+n(2*pv*a*a)+'</b>');L.push('TSA = 3πr² = <b>'+n(3*pv*a*a)+'</b>');L.push('Volume = ⅔πr³ = <b>'+n(2*pv*a*a*a/3)+'</b>');G=[{t:'dome',r:a}];}
  if(t==='cube'){L.push('CSA (4 side faces) = 4a² = <b>'+n(4*a*a)+'</b>');L.push('TSA = 6a² = <b>'+n(6*a*a)+'</b>');L.push('Volume = a³ = <b>'+n(a*a*a)+'</b>');G=[{t:'box',w:a,h:a,d:a}];}
  if(t==='cuboid'){L.push('CSA = 2h(l + b) = <b>'+n(2*c*(a+b))+'</b>');L.push('TSA = 2(lb + bh + hl) = <b>'+n(2*(a*b+b*c+c*a))+'</b>');L.push('Volume = lbh = <b>'+n(a*b*c)+'</b>');G=[{t:'box',w:a,h:c,d:b}];}
  L.push('(Areas in square units, volumes in cubic units of whatever unit you entered.)');
  O.innerHTML=L.join('<br>');$('bs-g').innerHTML=solidSVG(G,{W:240,pad:20});}
$('bs-go').onclick=run;run();
})();
