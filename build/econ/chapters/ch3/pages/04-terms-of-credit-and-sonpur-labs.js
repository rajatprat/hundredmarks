(function(){
function rs(v){return '₹'+fmtN(Math.round(v));}
function emi(){var P=readInt('emi-p',1000,100000000),R=+$('emi-r').value,N=+$('emi-n').value;$('emi-rv').textContent=R;$('emi-nv').textContent=N;
 if(P===null){$('emi-o').innerHTML='Enter a loan of at least ₹1,000.';$('emi-g').innerHTML='';return;}
 var r=R/1200,n=N*12,e=Math.round(P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)),tot=e*n,int=tot-P,pi=Math.round(P/tot*100);
 $('emi-g').innerHTML=bar100([['Principal',pi,'#1d6fd6'],['Interest',100-pi,'#e08a00']],'Total repaid split into principal and interest');
 $('emi-o').innerHTML='Monthly instalment (EMI): <b>'+rs(e)+'</b> for '+n+' months.<br>Total repaid = '+rs(e)+' × '+n+' = <b>'+rs(tot)+'</b>.<br>Interest paid = '+rs(tot)+' − '+rs(P)+' = <b>'+rs(int)+'</b>, which is '+Math.round(int/P*100)+'% of the loan.'+
  (R===12&&N===10&&P===500000?'<br>So Megha repays about ₹8.6 lakh for a ₹5 lakh loan.':'')+(N>=20?'<br>Longer loans mean smaller instalments but much more total interest.':'');}
['emi-p','emi-r','emi-n'].forEach(function(k){$(k).oninput=emi;});emi();
var S=[['Shyamal (small farmer)','<b>Land:</b> 1.5 acres. Needs a loan every season for cultivation.<br><b>Earlier:</b> village <b>moneylender</b> at <b>5% per month (60% a year)</b>.<br><b>Now:</b> an <b>agricultural trader</b> at <b>3% per month</b>. The trader supplies farm inputs on credit at the start of the season, repaid at harvest.<br><b>Hidden condition:</b> Shyamal must <b>promise to sell his crop to the trader</b>. Prices are low after harvest, so the trader buys cheap and sells later when prices rise. The trader gets prompt repayment <i>and</i> a profit on the crop.'],
 ['Arun (medium farmer)','<b>Land:</b> 7 acres. One of the <b>few</b> in Sonpur to get a <b>bank loan</b> for cultivation.<br><b>Interest:</b> <b>8.5% per year</b>. <b>Repayment:</b> any time in the next <b>3 years</b>.<br><b>Plan:</b> repay after harvest by selling part of the crop; store the rest in <b>cold storage</b>, and get a fresh bank loan <b>against the cold storage receipt</b> (a facility for farmers who have taken crop loans from the bank). He can wait and sell when prices rise.'],
 ['Rama (landless labourer)','<b>Work:</b> agricultural labourer on a neighbour\'s field; there are several months a year with <b>no work</b>.<br><b>Needs credit for:</b> daily expenses, sudden illness, family functions.<br><b>Lender:</b> her <b>employer</b>, a medium landowner, at <b>5% per month</b>. She repays <b>by working for him</b>.<br><b>Situation:</b> she usually takes a <b>fresh loan before the old one is repaid</b>; she now owes <b>₹5,000</b>. The landowner does not treat her well, but she stays because he is her only source of loans. For the landless in Sonpur, <b>landowner-employers are the only source of credit</b>.']];
var q=$('sp-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=function(){$('sp-o').innerHTML=s[1];};q.appendChild(b);});
$('sp-o').innerHTML='Tap a person to see who lends to them and on what terms.';
function cost(){var a=readInt('cc-a',1000,10000000),m=readInt('cc-m',1,36);if(a===null||m===null){$('cc-o').innerHTML='Enter a loan of at least ₹1,000 and 1–36 months.';$('cc-g').innerHTML='';return;}
 var L=[['Moneylender (5%/month)',5*m,'#dc2626'],['Landowner, Rama (5%/month)',5*m,'#dc2626'],['Trader, Shyamal (3%/month)',3*m,'#e08a00'],['Bank, Arun (8.5%/year)',8.5*m/12,'#16a34a']],mx=5*m,h='';
 L.forEach(function(x){var v=a*x[1]/100;h+='<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:13px"><span style="width:44%;min-width:120px">'+x[0]+'</span><div style="flex:1;background:#f1f5f9;border-radius:4px;height:20px"><div style="width:'+(x[1]/mx*100)+'%;background:'+x[2]+';height:20px;border-radius:4px"></div></div><b style="width:70px;text-align:right">'+rs(v)+'</b></div>';});
 $('cc-g').innerHTML=h;var hi=a*5*m/100,lo=a*8.5*m/1200;
 $('cc-o').innerHTML='Interest on '+rs(a)+' for '+m+' month'+(m>1?'s':'')+': moneylender '+rs(a)+' × 5% × '+m+' = <b>'+rs(hi)+'</b>; bank '+rs(a)+' × 8.5% × '+m+'/12 = <b>'+rs(lo)+'</b>. The informal loan costs about <b>'+Math.round(hi/lo)+' times</b> as much. And Shyamal also loses money selling his crop cheaply to the trader.';}
['cc-a','cc-m'].forEach(function(k){$(k).oninput=cost;});cost();
sortGame('fi-g',[['f','Formal','#1d6fd6'],['i','Informal','#e08a00']],[
 ['Bank loan to Arun','f','Banks are formal lenders, supervised by the RBI.','is a bank supervised by the RBI?'],
 ['Krishak Cooperative','f','Cooperatives are formal sources, like banks.','are cooperatives grouped with banks or with moneylenders?'],
 ['Village moneylender','i','No one supervises the moneylender; he sets any rate.','does any organisation supervise a moneylender?'],
 ['Agricultural trader','i','Traders lend privately on their own terms.','does the RBI check a trader\'s loans?'],
 ['Landowner-employer of Rama','i','Employers are informal lenders.','is the landowner a registered lender?'],
 ['Relatives and friends','i','Loans from relatives are informal, even if they are interest-free.','is a loan from an uncle supervised by anyone?']]);
})();
