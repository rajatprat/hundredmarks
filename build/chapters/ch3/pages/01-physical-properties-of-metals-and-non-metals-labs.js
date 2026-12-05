(function(){
var L=Lab('lab-heatc','<b>Your turn:</b> heat the copper wire near the clamp. Watch the pin at the far end.');
L.btn('heat').addEventListener('click',async function(){var my=L.tok;this.disabled=true;L.$('hc3-flame').setAttribute('opacity',1);
  var hot=L.$('hc3-hot'),pin=L.$('hc3-pin');L.say('Heating… heat is travelling along the wire.');
  if(!await L.tw(5000,function(t){hot.setAttribute('x2',(84+456*t).toFixed(1));hot.setAttribute('opacity',(.85-.5*t).toFixed(2));},my))return;
  L.$('hc3-wax').setAttribute('fill','#fbf3d0');
  if(!await L.tw(800,function(t){pin.setAttribute('transform','translate(0 '+(100*t*t).toFixed(1)+')');pin.setAttribute('opacity',(1-t*.3).toFixed(2));},my))return;
  L.say('<b>The wax melted and the pin dropped!</b> Heat travelled all the way along the copper wire. But the wire did not melt. Metals are <b>good conductors of heat</b> and have <b>high melting points</b>.');});

var S=[['Iron','Fe','m'],['Copper','Cu','m'],['Aluminium','Al','m'],['Magnesium','Mg','m'],['Sodium','Na','na'],['Carbon (coal)','C','c'],['Graphite','C','g'],['Sulphur','S','s'],['Iodine','I','i']];
var T=['Surface','Hardness','Malleability','Ductility','Conducts electricity','Sonority'];
function res(k,t){
  var M={m:['Lustrous (after sandpaper)','Hard','Flattens into sheet','Can be drawn into wire','Yes, bulb glows','Rings'],
    na:['Lustrous when freshly cut','Very soft: cut with a knife!','Malleable','Ductile','Yes, bulb glows','Not sonorous (too soft)'],
    c:['Dull','Brittle','Breaks into pieces','No','No','No'],
    g:['Slightly shiny, grey','Soft, slippery','Breaks / flakes','No','Yes! (exception)','No'],
    s:['Dull yellow','Brittle','Breaks into powder','No','No','No'],
    i:['Lustrous! (exception)','Brittle','Breaks into pieces','No','No','No']};
  return M[k][t];}
var EXC={'na|1':1,'g|4':1,'i|0':1};
var tb=document.getElementById('mt-table'),out=document.getElementById('mt-out');
function draw(){var h='<thead><tr><th>Element</th>'+T.map(function(t){return '<th>'+t+'</th>';}).join('')+'</tr></thead><tbody>';
  S.forEach(function(s,r){h+='<tr><td><b>'+s[0]+'</b> ('+s[1]+')</td>';T.forEach(function(_,c){h+='<td data-r="'+r+'" data-c="'+c+'"><button class="tbtn">Test</button></td>';});h+='</tr>';});tb.innerHTML=h+'</tbody>';}
function fill(td){var r=+td.dataset.r,c=+td.dataset.c,k=S[r][2],x=res(k,c),ex=EXC[k+'|'+c];td.innerHTML=ex?'<b style="color:#a15c00">'+x+'</b>':x;td.classList.add('done');return x;}
draw();
tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var td=b.parentNode,x=fill(td),s=S[+td.dataset.r],t=T[+td.dataset.c];
  out.innerHTML='<b>'+s[0]+', '+t.toLowerCase()+':</b> '+x+(EXC[s[2]+'|'+td.dataset.c]?' <i>This is one of the exceptions!</i>':'');});
document.getElementById('mt-all').onclick=function(){tb.querySelectorAll('td[data-r]').forEach(fill);out.innerHTML='Table complete. Exceptions are in orange: sodium is soft, graphite conducts, iodine is lustrous.';};
document.getElementById('mt-clr').onclick=function(){draw();out.innerHTML='Pick a test.';};
})();
