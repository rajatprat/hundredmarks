(function(){
function num(id,lo,hi){var v=parseFloat(($(id).value||'').replace(/,/g,''));return(isFinite(v)&&v>=lo&&v<=hi)?v:null;}
function r2(x){return Math.round(x*100)/100;}
function bank(){var d=num('bk-d',1,1e6),c=+$('bk-c').value,i=num('bk-i',0,20),l=num('bk-l',0,30);$('bk-cv').textContent=c;
 if(d===null||i===null||l===null){$('bk-o').innerHTML='Enter deposits (1 or more), deposit rate 0–20 and loan rate 0–30.';$('bk-g').innerHTML='';return;}
 var cash=d*c/100,loan=d-cash,paid=d*i/100,earn=loan*l/100,prof=earn-paid;
 $('bk-g').innerHTML=bar100([['Cash kept',c,'#94a3b8'],['Given as loans',100-c,'#1d6fd6']],'Deposits split');
 $('bk-o').innerHTML='Cash kept for withdrawals = '+r2(d)+' × '+c+'% = <b>₹'+r2(cash)+' lakh</b>. Loans = '+r2(d)+' − '+r2(cash)+' = <b>₹'+r2(loan)+' lakh</b>.<br>'+
  'Interest earned from borrowers = '+r2(loan)+' × '+l+'% = <b>₹'+r2(earn)+' lakh</b>.<br>Interest paid to depositors = '+r2(d)+' × '+i+'% = <b>₹'+r2(paid)+' lakh</b>.<br>'+
  (prof>=0?'Bank\'s income = '+r2(earn)+' − '+r2(paid)+' = <b>₹'+r2(prof)+' lakh</b>. This gap is the bank\'s main source of income (staff and other costs come out of it).':'<span class="bad">Loss of ₹'+r2(-prof)+' lakh!</span> The loan rate must be higher than the deposit rate, or the bank cannot survive.')+
  (c>=20?'<br>Keeping so much cash idle means fewer loans and less income. Banks keep only what daily withdrawals need.':'');}
['bk-d','bk-c','bk-i','bk-l'].forEach(function(k){$(k).oninput=bank;});bank();
function rs(v){return '₹'+fmtN(Math.round(v));}
function swap(step){var a=readInt('sw-a',1000,1000000),r=+$('sw-r').value;$('sw-rv').textContent=r;
 if(a===null){$('sw-o').innerHTML='Enter a loan from ₹1,000 to ₹10,00,000.';$('sw-g').innerHTML='';return;}
 var yr=12*r/100,o1=a*(1+yr),o1b=o1*(1+yr),n2=a*(1+yr),tot=o1b+n2,inc=1.6*a,short=tot-inc;
 var rows=[['Year 1 · start','Borrows '+rs(a)+' from the moneylender at '+r+'% a month ('+(12*r)+'% a year).'],
  ['Year 1 · pests','Crop fails. Income from groundnut: <b>₹0</b>. Nothing to repay with.'],
  ['Year 1 · end','Owes '+rs(a)+' + interest '+rs(a*yr)+' = <b>'+rs(o1)+'</b>.'],
  ['Year 2','The unpaid '+rs(o1)+' keeps earning interest: becomes <b>'+rs(o1b)+'</b>. She also takes a fresh '+rs(a)+' loan, which becomes '+rs(n2)+'. Total owed: <b>'+rs(tot)+'</b>.'],
  ['Year 2 · harvest','Normal crop. Say she earns '+rs(inc)+' (1.6 times the loan). Shortfall: '+rs(tot)+' − '+rs(inc)+' = <b class="bad">'+rs(short)+'</b>. She must sell part of her land. <b>Debt trap.</b>']];
 var h='';rows.slice(0,step+1).forEach(function(x,i){h+='<div style="padding:6px 8px;margin:4px 0;border-left:4px solid '+(i===1||i===4?'#dc2626':'#94a3b8')+';background:#f8fafc;font-size:14px"><b>'+x[0]+':</b> '+x[1]+'</div>';});
 $('sw-g').innerHTML=h;$('sw-o').innerHTML=step<4?'Tap the next step.':'Change the interest rate: even at 1% a month, the crop failure leaves her short. At 5% (NCERT\'s moneylender rate for Shyamal) the shortfall is much bigger. High interest + high risk + no support = debt trap.';}
var cur=0,q=$('sw-q');['Year 1 start','Pests','End of year 1','Year 2','Harvest'].forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){cur=i;swap(i);};q.appendChild(b);});
$('sw-a').oninput=function(){swap(cur);};$('sw-r').oninput=function(){swap(cur);};swap(0);
var T=[['Why did they need credit?','<b>Salim:</b> working capital: to pay extra workers and buy raw materials to complete a large order on time.<br><b>Swapna:</b> to meet expenses of cultivation (seeds, fertilisers, pesticides) for her groundnut crop.'],
 ['What was the risk?','<b>Salim:</b> low; he had a firm order from a large trader and an advance payment.<br><b>Swapna:</b> high; crop failure from pests or weather, a moneylender loan (usually high interest), and no support if the crop failed.'],
 ['What was the outcome?','<b>Salim:</b> delivered on time, made a good profit, repaid the loans; better off.<br><b>Swapna:</b> crop failed, debt grew, fresh loan could not cover the old one, sold part of her land; worse off (debt trap).']];
var p=$('ss-q');T.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('ss-o').innerHTML=t[1];};p.appendChild(b);});
$('ss-o').innerHTML='Tap a question to fill NCERT\'s table.';
})();
