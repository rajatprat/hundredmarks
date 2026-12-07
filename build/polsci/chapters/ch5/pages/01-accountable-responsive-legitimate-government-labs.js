(function(){
var C=[['Non-democratic government','Decides <b>very fast</b>: no debate in an assembly, no worry about majorities or public opinion. But the decision may <b>not be accepted</b> by the people, so it runs into protests and problems while being carried out.'],
 ['Democratic government','Takes <b>more time</b>: debate, committees, consultation, following procedures. But because procedures were followed, the decision is <b>more acceptable</b> to the people and so <b>more effective</b> in practice.'],
 ['The verdict','Speed is not the only cost. A fast decision that people reject can cost more in the end. NCERT: "the cost of time that democracy pays is perhaps worth it."']];
var P=$('ct-q');C.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c[0];b.onclick=function(){$('ct-o').innerHTML='<b>'+c[0]+'</b><br>'+c[1];};P.appendChild(b);});
$('ct-o').innerHTML='Imagine both governments must decide where to build a new dam. Tap each.';
function bars(rows,cols,note){var h='<div style="display:flex;flex-wrap:wrap;gap:12px;font-size:13px;margin-bottom:6px">'+cols.map(function(c){return '<span><i style="display:inline-block;width:12px;height:12px;background:'+c[1]+';border-radius:2px;margin-right:4px;vertical-align:-1px"></i>'+c[0]+'</span>';}).join('')+'</div>';
 rows.forEach(function(r){h+='<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:13px"><span style="width:82px;text-align:right;'+(r[0]==='South Asia'?'font-weight:800':'')+'">'+r[0]+'</span><div style="flex:1;display:flex;height:18px;border-radius:4px;overflow:hidden;background:#f1f5f9">';
  r[1].forEach(function(v,i){h+='<div style="width:'+v+'%;background:'+cols[i][1]+';color:#fff;font-size:11px;text-align:center;line-height:18px">'+(v>=8?v:'')+'</div>';});h+='</div><span style="width:34px">'+r[1][0]+'%</span></div>';});
 return h+'<div style="font-size:12px;color:#64748b">'+note+'</div>';}
var Q=[['Democracy or dictatorship?',function(){$('sa-g').innerHTML=bars([['South Asia',[62,10,28]],['Bangladesh',[69,6,25]],['India',[70,9,21]],['Nepal',[62,10,28]],['Pakistan',[37,14,49]],['Sri Lanka',[71,11,18]]],[['Democracy is preferable','#1d6fd6'],['Sometimes dictatorship is better','#dc2626'],['Doesn\'t matter to me','#94a3b8']],'Source: SDSA Team, State of Democracy in South Asia, 2007.');
  $('sa-o').innerHTML='Democracy is preferred over dictatorship <b>everywhere except Pakistan</b>, where more people (49%) said it does not matter.';}],
 ['Is democracy suitable here?',function(){$('sa-g').innerHTML=bars([['South Asia',[88]],['Bangladesh',[93]],['Sri Lanka',[92]],['India',[92]],['Pakistan',[84]],['Nepal',[79]]],[['Very suitable or suitable for my country','#16a34a']],'Source: SDSA, 2007.');
  $('sa-o').innerHTML='Very few doubt that democracy suits their own country: <b>88%</b> across South Asia.';}],
 ['Rule by elected leaders?',function(){$('sa-g').innerHTML=bars([['South Asia',[94]],['Sri Lanka',[98]],['Bangladesh',[96]],['India',[95]],['Nepal',[94]],['Pakistan',[81]]],[['Agree or strongly agree with rule by leaders elected by the people','#7c3aed']],'Source: SDSA, 2007.');
  $('sa-o').innerHTML='Even where democracy was not the regime at the time, a large majority wanted to be ruled by <b>elected</b> leaders. This is legitimacy.';}]];
var R=$('sa-q');Q.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q[0];b.onclick=q[1];R.appendChild(b);});Q[0][1]();
})();
