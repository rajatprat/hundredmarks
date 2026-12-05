(function(){
var ids=['se-1','se-2','se-3','se-v'],S=document.getElementById('se-s'),O=document.getElementById('se-o');
function r2(x){return Math.round(x*100)/100;}
function draw(){var R=[+document.getElementById('se-1').value,+document.getElementById('se-2').value,+document.getElementById('se-3').value],V=+document.getElementById('se-v').value;
  ['se-1','se-2','se-3'].forEach(function(id,i){document.getElementById(id+'l').textContent=R[i]+' Ω';});document.getElementById('se-vl').textContent=V+' V';
  var Rs=R[0]+R[1]+R[2],I=V/Rs,s='';
  var c=cCell(320,40,Math.min(4,Math.max(1,Math.round(V/3))),V+' V'),k=cKey(520,40,true);
  var xs=[150,320,490],res=xs.map(function(x,i){return cRes(x,170,'R'+'₁₂₃'[i]+' = '+R[i]+' Ω');});
  var a1=cMeter(70,105,'A');
  s+=cWire([[c.r,40],[k.l,40]])+cWire([[k.r,40],[600,40],[600,170],[res[2].r,170]])+cWire([[res[2].l,170],[res[1].r,170]])+cWire([[res[1].l,170],[res[0].r,170]])+cWire([[res[0].l,170],[40,170],[40,40],[c.l,40]]);
  s+=c.svg+k.svg+res.map(function(r){return r.svg;}).join('');
  /* meters showing same current at 3 places */
  [[235,170],[405,170],[600,105]].forEach(function(p){s+='<rect x="'+(p[0]-30)+'" y="'+(p[1]+14)+'" width="60" height="20" rx="5" fill="#e6f0fd"/><text x="'+p[0]+'" y="'+(p[1]+28)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#1d6fd6">'+r2(I)+' A</text>';});
  res.forEach(function(r,i){s+='<text x="'+xs[i]+'" y="'+215+'" text-anchor="middle" font-size="13" font-weight="800" fill="#b3261e">V'+'₁₂₃'[i]+' = '+r2(I*R[i])+' V</text>';});
  s+='<text x="320" y="248" text-anchor="middle" font-size="13" fill="#5b6272">blue boxes: ammeter readings at three different places</text>';
  S.innerHTML=s;
  O.innerHTML='Rs = '+R.join(' + ')+' = <b>'+Rs+' Ω</b>. Current I = V/Rs = '+V+'/'+Rs+' = <b>'+r2(I)+' A</b>, the <b>same</b> at every point. Voltages: '+R.map(function(x,i){return r2(I*x);}).join(' + ')+' = <b>'+r2(V)+' V</b> = battery voltage ✓. The biggest resistor gets the biggest share of the voltage.';}
ids.forEach(function(id){document.getElementById(id).addEventListener('input',draw);});draw();
})();
