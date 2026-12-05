(function(){
var S=document.getElementById('pa-s'),O=document.getElementById('pa-o');
function r2(x){return Math.round(x*100)/100;}
function draw(){var R=[+document.getElementById('pa-1').value,+document.getElementById('pa-2').value,+document.getElementById('pa-3').value],V=+document.getElementById('pa-v').value;
  ['pa-1','pa-2','pa-3'].forEach(function(id,i){document.getElementById(id+'l').textContent=R[i]+' Ω';});document.getElementById('pa-vl').textContent=V+' V';
  var inv=1/R[0]+1/R[1]+1/R[2],Rp=1/inv,I=V/Rp,Is=R.map(function(x){return V/x;}),s='';
  var c=cCell(250,40,Math.min(4,Math.max(1,Math.round(V/3))),V+' V'),k=cKey(420,40,true),a=cMeter(110,40,'A',r2(I)+' A');
  var X=330,Y=470,ys=[120,185,250];
  s+=cWire([[c.r,40],[k.l,40]])+cWire([[k.r,40],[560,40],[560,185],[Y,185]])+cWire([[X,185],[60,185],[60,40],[a.l,40]])+cWire([[a.r,40],[c.l,40]]);
  s+=c.svg+k.svg+a.svg+cWire([[X,ys[0]],[X,ys[2]]])+cWire([[Y,ys[0]],[Y,ys[2]]]);
  ys.forEach(function(y,i){var r=cRes(400,y,'R'+'₁₂₃'[i]+' = '+R[i]+' Ω');s+=cWire([[X,y],[r.l,y]])+cWire([[r.r,y],[Y,y]])+r.svg+'<text x="'+(Y+8)+'" y="'+(y-6)+'" font-size="12" font-weight="800" fill="#1d6fd6">I'+'₁₂₃'[i]+' = '+r2(Is[i])+' A</text>';});
  s+='<circle cx="'+X+'" cy="185" r="4" fill="#1f2430"/><circle cx="'+Y+'" cy="185" r="4" fill="#1f2430"/><text x="'+(X-10)+'" y="205" text-anchor="end" font-weight="800">X</text><text x="'+(Y+8)+'" y="205" font-weight="800">Y</text>';
  s+='<text x="400" y="282" text-anchor="middle" font-size="13" font-weight="800" fill="#b3261e">each resistor has the full '+V+' V across it</text>';
  S.innerHTML=s;
  O.innerHTML='1/Rp = '+R.map(function(x){return '1/'+x;}).join(' + ')+' = '+inv.toFixed(4)+' → Rp = <b>'+r2(Rp)+' Ω</b> (smaller than the smallest, '+Math.min.apply(null,R)+' Ω).<br>Branch currents: '+Is.map(function(x){return r2(x);}).join(' + ')+' = <b>'+r2(I)+' A</b> = the ammeter reading = V/Rp ✓. The smallest resistor takes the biggest current.';}
['pa-1','pa-2','pa-3','pa-v'].forEach(function(id){document.getElementById(id).addEventListener('input',draw);});draw();
})();
