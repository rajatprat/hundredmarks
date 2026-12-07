(function(){
var S=[['1. Text sent','The text of the magazine is sent from London to the Delhi office <b>through the Internet</b>.'],
 ['2. Design orders','Designers in Delhi get orders on how to design it from London using <b>telecommunication facilities</b>.'],
 ['3. Designing','The designing is done <b>on a computer</b>.'],
 ['4. Delivery','After printing, the magazines are sent <b>by air</b> to London (transport technology).'],
 ['5. Payment','Payment from a bank in London to a bank in Delhi is made <b>instantly through the Internet (e-banking)</b>.']];
var q=$('it-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=function(){$('it-o').innerHTML=s[1];};q.appendChild(b);});
$('it-o').innerHTML='A news magazine for London readers is designed and printed in Delhi. Tap each step.';
var I='#e08a00',C='#dc2626';
function upd(){var t=+$('tb-t').value,qv=+$('tb-q').value;$('tb-tv').textContent=t;$('tb-qv').textContent=qv>=100?'no limit':qv+' lakh';
 var pc=Math.round(250*(1+t/100)),sh;
 if(pc<=250)sh=75;else if(pc<=400)sh=75-(pc-250)/150*45;else sh=Math.max(0,30-(pc-400)/100*30);
 sh=Math.round(sh);var cap=qv<100&&qv<sh;if(cap)sh=qv;
 $('tb-g').innerHTML='<div style="font-size:13px;margin:4px 0">Price in shops: Indian toy <b>₹400</b> · Chinese toy <b>₹250 + '+t+'% tax = ₹'+pc+'</b></div>'+bar100([['Indian toys',100-sh,I],['Chinese toys',sh,C]],'Toy sales share');
 var m='Chinese price = 250 × (1 + '+t+'/100) = <b>₹'+pc+'</b>. ';
 if(t===0&&!cap)m+='No barrier: Chinese toys take most sales; buyers pay least; Indian makers suffer.';
 else{m+=(cap?'The <b>quota</b> stops imports at '+qv+' lakh toys, so Chinese toys cannot take more than '+qv+'% of sales however cheap they are. ':'')+'Indian toy makers now sell <b>'+(100-sh)+'%</b> of toys. ';
  m+=(t>0?'Buyers of imported toys pay ₹'+(pc-250)+' more. ':'')+'Indian makers <b>prosper</b>, but buyers get <b>less choice</b>, and prices are likely to rise (through the tax, or as cheap imports run short under a quota).';}
 $('tb-o').innerHTML=m+'<br><small>Prices and shares are illustrative.</small>';}
$('tb-t').oninput=upd;$('tb-q').oninput=upd;upd();
})();
