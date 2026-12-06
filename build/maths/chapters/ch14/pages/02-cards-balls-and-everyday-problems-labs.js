(function(){
var S=[['♠','spades',0],['♣','clubs',0],['♥','hearts',1],['♦','diamonds',1]],R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function g(a,b){while(b){var t=a%b;a=b;b=t;}return a;}
var EV=[['ace',function(s,r){return r==='A';}],['king',function(s,r){return r==='K';}],['red king',function(s,r){return r==='K'&&S[s][2];}],['face card',function(s,r){return 'JQK'.indexOf(r)>=0&&r.length===1;}],['red face card',function(s,r){return 'JQK'.indexOf(r)>=0&&r.length===1&&S[s][2];}],['spade',function(s,r){return s===0;}],['jack of hearts',function(s,r){return s===2&&r==='J';}],['queen of diamonds',function(s,r){return s===3&&r==='Q';}],['black card',function(s,r){return !S[s][2];}],['not a face card',function(s,r){return !('JQK'.indexOf(r)>=0&&r.length===1);}],['king or queen',function(s,r){return r==='K'||r==='Q';}],['black, not face',function(s,r){return !S[s][2]&&!('JQK'.indexOf(r)>=0&&r.length===1);}],['even number card',function(s,r){return ['2','4','6','8','10'].indexOf(r)>=0;}]];
var Pk=$('cd-q');EV.forEach(function(e,i){var b=document.createElement('button');b.type='button';b.textContent=e[0];b.onclick=function(){show(i);};Pk.appendChild(b);});
function show(i){var e=EV[i],n=0,h='<table style="border-collapse:separate;border-spacing:3px;font-size:13px"><tbody>';
  S.forEach(function(su,si){h+='<tr><td style="font-weight:800;padding-right:6px;white-space:nowrap;color:'+(su[2]?'#c62828':'#111')+'">'+su[0]+' '+su[1]+'</td>';
    R.forEach(function(r){var on=e[1](si,r);if(on)n++;h+='<td style="min-width:26px;text-align:center;padding:5px 2px;border-radius:5px;border:1px solid '+(on?'#f59e0b':'#d1d5db')+';background:'+(on?'#fde68a':'#fff')+';color:'+(su[2]?'#c62828':'#111')+';font-weight:'+(on?800:500)+'">'+r+'</td>';});h+='</tr>';});
  $('cd-g').innerHTML=h+'</tbody></table>';var d=g(n,52);
  $('cd-o').innerHTML='Event: <b>'+e[0]+'</b>. Favourable cards (highlighted): <b>'+n+'</b> out of 52.<br>P = '+n+'/52'+(d>1?' = <b>'+(n/d)+'/'+(52/d)+'</b>':'')+(d===1?'':'')+' ≈ '+(n/52).toFixed(3)+'. &nbsp; P(not this) = '+(52-n)+'/52.';}
show(3);
})();
