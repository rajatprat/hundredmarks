(function(){
function f(n){return Math.round(n).toLocaleString('en-IN');}
function pc(){var a=+$('pc-a').value,b=+$('pc-b').value,c=+$('pc-c').value,d=+$('pc-d').value;
 if(!(b>0&&d>0)){$('pc-o').innerHTML='Population must be more than 0.';return;}
 var x=a/b*1,y=c/d*1;
 $('pc-o').innerHTML='Total income: X = ₹'+f(a)+' crore, Y = ₹'+f(c)+' crore → by total, <b>'+(a>=c?'X':'Y')+'</b> looks richer.<br>'+
  'Per capita: X = '+f(a)+' ÷ '+b+' = <b>₹'+f(x*1e7/1e7)+'</b> per person; Y = '+f(c)+' ÷ '+d+' = <b>₹'+f(y)+'</b> per person.<br>'+
  '(Crore ÷ crore cancels, so the answer is in rupees per person.)<br>By per capita income, <b>'+(x>=y?'X':'Y')+'</b> is better off'+((a>=c)!==(x>=y)?' — the opposite of what total income suggested!':'.');}
['pc-a','pc-b','pc-c','pc-d'].forEach(function(i){$(i).addEventListener('input',pc);});pc();
var G=[['Low income',0,1175,'#dc2626','≤ $1,175'],['Lower-middle',1176,4635,'#f59e0b','$1,176–4,635'],['Upper-middle',4636,14375,'#3b82f6','$4,636–14,375'],['High income',14376,Infinity,'#16a34a','> $14,375']];
function wb(){var v=+$('wb-a').value,g=G.filter(function(x){return v>=x[1]&&v<=x[2];})[0]||G[0];
 var h='<div style="display:flex;border-radius:6px;overflow:hidden;font-size:11px;color:#fff;text-align:center;line-height:1.3">';
 G.forEach(function(x){h+='<div style="flex:1;padding:5px 2px;background:'+x[3]+';'+(x===g?'outline:3px solid #0f172a;outline-offset:-3px;font-weight:800':'opacity:.5')+'">'+x[0]+'<br>'+x[4]+'</div>';});
 h+='</div>';
 $('wb-g').innerHTML=h;$('wb-o').innerHTML='US$ '+v.toLocaleString('en-US')+' per person per year → <b>'+g[0]+'</b>. India (about $2,760 in 2025) is in the <b>lower-middle</b> group.';}
$('wb-a').addEventListener('input',wb);
var Q=$('wb-q');[['Try $900',900],['Try $3,000',3000],['Try $9,000',9000],['Try $50,000',50000]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('wb-a').value=t[1];wb();};Q.appendChild(b);});wb();
var A=[9500,10500,9800,10000,10200],B=[500,500,500,500,48000];
function row(n,v,c){var mx=48000,h='<div style="margin:6px 0"><b style="font-size:14px">'+n+'</b>';v.forEach(function(x,i){h+='<div style="display:flex;align-items:center;gap:6px;font-size:12px"><span style="width:62px">Citizen '+['I','II','III','IV','V'][i]+'</span><div style="flex:1;background:#f1f5f9;border-radius:3px"><div style="width:'+(x/mx*100)+'%;min-width:2px;background:'+c+';height:10px;border-radius:3px"></div></div><span style="width:56px">₹'+f(x)+'</span></div>';});return h+'</div>';}
var S=[['Show incomes',function(){$('av-g').innerHTML=row('Country A',A,'#16a34a')+row('Country B',B,'#dc2626');$('av-o').innerHTML='Before calculating: which country do you think has the higher average?';}],
 ['Average of A',function(){$('av-o').innerHTML='<b>Country A:</b> 9,500 + 10,500 + 9,800 + 10,000 + 10,200 = <b>50,000</b>. Average = 50,000 ÷ 5 = <b>₹10,000</b>.';}],
 ['Average of B',function(){$('av-o').innerHTML='<b>Country B:</b> 500 + 500 + 500 + 500 + 48,000 = <b>50,000</b>. Average = 50,000 ÷ 5 = <b>₹10,000</b>.';}],
 ['The surprise',function(){$('av-o').innerHTML='Both averages are <b>₹10,000</b>! But in A everyone earns close to ₹10,000, while in B four out of five earn just ₹500. Same average, very different lives: the average hides the distribution.';}],
 ['Lottery: be a random citizen',function(){var i=Math.floor(Math.random()*5);$('av-o').innerHTML='The lottery made you citizen '+['I','II','III','IV','V'][i]+'. In Country A you would earn <b>₹'+f(A[i])+'</b>; in Country B, <b>₹'+f(B[i])+'</b>. In B there is a 4 in 5 chance of earning only ₹500. Tap again to redraw.';}]];
var P=$('av-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=s[1];P.appendChild(b);});S[0][1]();
function mf(){var a=+$('mf-a').value,k=$('mf-b').value.split(',').filter(function(x){return x.trim()!=='';}).map(function(x){return +x.replace(/[^0-9.\-]/g,'');});
 k=k.filter(function(x){return !isNaN(x);});var n=k.length+1,t=a*n,s=k.reduce(function(p,c){return p+c;},0),m=t-s;
 if(!k.length){$('mf-o').innerHTML='Enter the known incomes separated by commas.';return;}
 $('mf-o').innerHTML='Number of people (with the missing one) = '+k.length+' + 1 = <b>'+n+'</b>.<br>Step 1: Total = '+f(a)+' × '+n+' = <b>₹'+f(t)+'</b>.<br>Step 2: Known incomes = '+k.map(f).join(' + ')+' = <b>₹'+f(s)+'</b>.<br>Step 3: Missing income = '+f(t)+' − '+f(s)+' = <b>₹'+f(m)+'</b>.'+(m<0?'<br><b>Impossible!</b> The known incomes already exceed the total; check the numbers.':'');}
['mf-a','mf-b'].forEach(function(i){$(i).addEventListener('input',mf);});mf();
})();
