(function(){
function g(a,b){while(b){var t=a%b;a=b;b=t;}return a;}
var EV=[['sum chosen below',null],['doublet (same number)',function(a,b){return a===b;}],['at least one 5',function(a,b){return a===5||b===5;}],['no 5 at all',function(a,b){return a!==5&&b!==5;}],['sum is prime',function(a,b){return [2,3,5,7,11].indexOf(a+b)>=0;}],['product is 12',function(a,b){return a*b===12;}],['sum ≥ 10',function(a,b){return a+b>=10;}],['blue > grey',function(a,b){return a>b;}],['sum is 13',function(a,b){return a+b===13;}]];
var cur=0,Sel=$('dd-s');for(var s=2;s<=12;s++){var o=document.createElement('option');o.value=s;o.textContent=s;Sel.appendChild(o);}Sel.value='8';
Sel.onchange=function(){cur=0;show();};
var Pk=$('dd-q');EV.forEach(function(e,i){var b=document.createElement('button');b.type='button';b.textContent=e[0];b.onclick=function(){cur=i;show();};Pk.appendChild(b);});
function show(){var e=EV[cur],sv=+Sel.value,f=e[1]||function(a,b){return a+b===sv;},name=e[1]?e[0]:'sum = '+sv,n=0;
  var h='<table style="border-collapse:separate;border-spacing:3px;font-size:13px"><thead><tr><th style="font-size:11px">blue ↓ grey →</th>';for(var b=1;b<=6;b++)h+='<th>'+b+'</th>';h+='</tr></thead><tbody>';
  for(var a=1;a<=6;a++){h+='<tr><th>'+a+'</th>';for(b=1;b<=6;b++){var on=f(a,b);if(on)n++;h+='<td style="min-width:44px;text-align:center;padding:5px 2px;border-radius:5px;border:1px solid '+(on?'#f59e0b':'#d1d5db')+';background:'+(on?'#fde68a':'#fff')+';font-weight:'+(on?800:500)+'">('+a+', '+b+')</td>';}h+='</tr>';}
  $('dd-g').innerHTML=h+'</tbody></table>';var d=g(n,36)||36;
  $('dd-o').innerHTML='Event: <b>'+name+'</b>. Favourable outcomes: <b>'+n+'</b> of 36.<br>P = '+(n===0?'<b>0</b> (impossible event)':(n===36?'<b>1</b> (sure event)':(d>1?n+'/36 = <b>'+(n/d)+'/'+(36/d)+'</b>':'<b>'+n+'/36</b>')))+(n>0&&n<36?' ≈ '+(n/36).toFixed(3):'');}
show();
})();
