(function(){
var S0=60000,P0=15000;
function amt(){var v=readInt('cq-a',1,60000);return v;}
function acc(s,p,hl){function box(n,v,c){return '<div style="flex:1;min-width:130px;border:2px solid '+c+';border-radius:8px;padding:8px;text-align:center"><div style="font-size:13px">'+n+'</div><div style="font-size:20px;font-weight:700">₹'+fmtN(v)+'</div></div>';}
 return '<div style="display:flex;gap:10px;flex-wrap:wrap">'+box('Salim\'s account',s,hl?'#dc2626':'#94a3b8')+box('Prem\'s account',p,hl?'#16a34a':'#94a3b8')+'</div>';}
var st=0;
var S=[['1. Before',function(a){$('cq-g').innerHTML=acc(S0,P0);$('cq-o').innerHTML='Salim has ₹'+fmtN(S0)+' in his demand deposit; Prem has ₹'+fmtN(P0)+'. Salim owes Prem ₹'+fmtN(a)+' for leather.';}],
 ['2. Salim writes cheque',function(a){$('cq-g').innerHTML=acc(S0,P0);$('cq-o').innerHTML='Salim writes a cheque: <i>Pay Prem ₹'+fmtN(a)+'</i>, signs it and gives it to Prem. <b>No cash moves.</b> The cheque is only an instruction to Salim\'s bank.';}],
 ['3. Prem deposits it',function(a){$('cq-g').innerHTML=acc(S0,P0);$('cq-o').innerHTML='Prem deposits the cheque in <b>his own</b> bank account. His bank sends it to Salim\'s bank for payment (clearing).';}],
 ['4. Money transferred',function(a){$('cq-g').innerHTML=acc(S0-a,P0+a,1);$('cq-o').innerHTML='In a short time (NCERT says a couple of days; today usually within a working day), Salim\'s balance <b>falls</b> by ₹'+fmtN(a)+' to ₹'+fmtN(S0-a)+' and Prem\'s <b>rises</b> to ₹'+fmtN(P0+a)+'. The total in the two accounts is unchanged: ₹'+fmtN(S0+P0)+'. The deposit itself moved, like money.';}]];
var q=$('cq-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=function(){var a=amt();if(a===null){$('cq-o').innerHTML='Enter an amount from 1 to 60,000 (Salim\'s balance is ₹60,000).';return;}s[1](a);};q.appendChild(b);});
S[0][1](20000);
sortGame('im-g',[['y','Money','#16a34a'],['n','Not money itself','#e08a00']],[
 ['A ₹100 note','y','Currency authorised by the government.','is it currency issued under RBI authority?'],
 ['A ₹5 coin','y','Coins are currency too.','are coins part of currency?'],
 ['₹8,000 in a savings bank account','y','A demand deposit: it can be withdrawn on demand and used for payments.','can this be withdrawn on demand and used to pay?'],
 ['A cheque book','n','A cheque is only an instruction to the bank. The deposit behind it is the money.','is the cheque itself the money, or the deposit behind it?'],
 ['A debit card','n','The card is a tool to use your demand deposit; the deposit is the money.','what is the card connected to?'],
 ['A UPI app on a phone','n','UPI only moves money between deposits.','does the app hold value of its own?'],
 ['A credit card','n','It is credit: the bank pays now and you repay later.','whose money is spent when you use a credit card?'],
 ['A sack of wheat','n','Grain was money in early times, but today it is a commodity, not a medium of exchange.','would a shop today accept wheat as payment?']]);
})();
