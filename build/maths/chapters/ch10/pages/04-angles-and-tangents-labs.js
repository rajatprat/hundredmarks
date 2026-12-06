(function(){
function rad(a){return a*Math.PI/180;}
function tp(r,d){var x=r*r/d,y=r*Math.sqrt(d*d-r*r)/d;return [[x,y],[x,-y]];}
function kite(theta,lab,showAng){var r=3,d=r/Math.sin(rad(theta/2)),t=tp(r,d),S={pts:{O:[0,0],T:[d,0],P:t[0],Q:t[1]},circ:[['O',r]],segs:[['T','P',{color:'#2e7d32',w:2.6}],['T','Q',{color:'#2e7d32',w:2.6}],['O','P'],['O','Q'],['O','T',{dash:true,color:'#6b7280'}],['P','Q',{color:'#e08a00'}]],right:[['O','P','T'],['O','Q','T']],off:{O:[-1,0],T:[1,0],P:[0,1],Q:[0,-1]},W:360,label:lab};
  if(showAng)S.ang=[['P','T','Q',theta+'°',1,16,44,0.22],['P','O','Q',(180-theta)+'°',1,14,40,0.25]];return geoSVG(S);}
$('g-kite').innerHTML=kite(70,'The kite OPTQ',true);
var r=3,ph=rad(25),C=[r*Math.cos(ph),r*Math.sin(ph)],A=[(r-r*Math.sin(ph))/Math.cos(ph),r],B=[(r+r*Math.sin(ph))/Math.cos(ph),-r];
$('g-q9').innerHTML=geoSVG({pts:{O:[0,0],P:[0,r],Q:[0,-r],C:C,A:A,B:B,X:[-4,r],Y:[6.2,r],X2:[-4,-r],Y2:[6.2,-r]},circ:[['O',r]],segs:[['X','Y',{color:'#c62828',w:2.4}],['X2','Y2',{color:'#c62828',w:2.4}],[ 'A','B',{color:'#2e7d32',w:2.6}],['P','Q',{dash:true,color:'#6b7280'}],['O','A',{color:'#e08a00'}],['O','B',{color:'#e08a00'}],['O','C']],right:[['A','O','B']],hide:['X2','Y2'],off:{P:[0,1],Q:[0,-1],O:[-1,0],A:[0.3,1],B:[0.3,-1],C:[1,0.2],X:[0,1],Y:[0,1]},W:330,label:'NCERT Fig 10.13 (X′Y′ is the lower line)'});
function V(a,b){var m=rad((a+b)/2),h=rad((b-a)/2);return [r*Math.cos(m)/Math.cos(h),r*Math.sin(m)/Math.cos(h)];}
function U(a){return [r*Math.cos(rad(a)),r*Math.sin(rad(a))];}
$('g-q13').innerHTML=geoSVG({pts:{O:[0,0],A:V(190,260),B:V(260,350),C:V(350,440),D:V(80,190),P:U(260),Q:U(350),R:U(80),S:U(190)},circ:[['O',r]],segs:[['A','B',{color:'#2e7d32',w:2.4}],['B','C',{color:'#2e7d32',w:2.4}],['C','D',{color:'#2e7d32',w:2.4}],['D','A',{color:'#2e7d32',w:2.4}],['O','A',{color:'#e08a00'}],['O','B',{color:'#e08a00'}],['O','C',{color:'#e08a00'}],['O','D',{color:'#e08a00'}],['O','P',{dash:true,color:'#6b7280'}],['O','Q',{dash:true,color:'#6b7280'}],['O','R',{dash:true,color:'#6b7280'}],['O','S',{dash:true,color:'#6b7280'}]],off:{O:[-0.6,0.8]},W:330,label:'Ex 10.2 Q13'});
var Pk=$('ang-q');[['Ex 10.2 Q2: ∠POQ = 110°',['O','110']],['Ex 10.2 Q3: ∠PTQ = 80°',['T','80']],['Example 2 check: ∠OPQ = 25°',['OPQ','25']],['∠PTQ = 60°',['T','60']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('ang-k').value=t[1][0];$('ang-v').value=t[1][1];run();};Pk.appendChild(b);});
function f(x){return (Math.round(x*100)/100)+'°';}
function run(){var k=$('ang-k').value,v=parseFloat($('ang-v').value),th,how,E=$('ang-e');E.textContent='';
  if(isNaN(v)){E.textContent='Enter an angle.';return;}
  if(k==='T'){th=v;how='Given ∠PTQ = θ = '+f(v)+'.';}
  else if(k==='O'){th=180-v;how='∠PTQ = 180° − ∠POQ = 180° − '+f(v)+' = '+f(th)+'.';}
  else if(k==='OPQ'){th=2*v;how='∠PTQ = 2∠OPQ = 2 × '+f(v)+' = '+f(th)+'.';}
  else if(k==='TPQ'){th=180-2*v;how='∠TPQ = 90° − θ/2, so θ = 180° − 2 × '+f(v)+' = '+f(th)+'.';}
  else{th=180-2*v;how='∠POT = 90° − θ/2, so θ = 180° − 2 × '+f(v)+' = '+f(th)+'.';}
  if(!(th>0&&th<180)){E.textContent='Not possible: the angle between two tangents must be between 0° and 180°. Check the value for the angle you chose.';$('ang-o').innerHTML='';$('ang-g').innerHTML='';return;}
  $('ang-o').innerHTML=how+'<br>∠PTQ = <b>'+f(th)+'</b> &nbsp; ∠POQ = <b>'+f(180-th)+'</b><br>∠OTP = ∠OTQ = <b>'+f(th/2)+'</b> &nbsp; ∠POT = ∠QOT = <b>'+f(90-th/2)+'</b><br>∠TPQ = ∠TQP = <b>'+f(90-th/2)+'</b> &nbsp; ∠OPQ = ∠OQP = <b>'+f(th/2)+'</b><br>Check: ∠PTQ + ∠POQ = 180° ✓';
  $('ang-g').innerHTML=th>=20?kite(Math.round(th*100)/100,'Your figure',true):'<p style="color:#6b7280">(Angle too small to draw clearly: T would be very far away.)</p>';}
$('ang-go').onclick=run;$('ang-v').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
