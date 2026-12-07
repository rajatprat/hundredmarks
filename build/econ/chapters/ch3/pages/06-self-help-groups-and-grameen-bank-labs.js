(function(){
function shg(){var m=+$('shg-m').value,s=+$('shg-s').value,t=+$('shg-t').value;$('shg-mv').textContent=m;$('shg-sv').textContent=s;$('shg-tv').textContent=t;
 var pool=m*s*t,el=t>=12,pct=Math.min(100,Math.round(t/12*100));
 $('shg-g').innerHTML='<div style="font-size:13px;margin-bottom:4px">Progress to bank-loan eligibility (NCERT: after a year or two of regular saving)</div><div style="background:#f1f5f9;border-radius:6px;height:22px"><div style="width:'+pct+'%;height:22px;border-radius:6px;background:'+(el?'#16a34a':'#e08a00')+'"></div></div>';
 $('shg-o').innerHTML='Group savings = '+m+' members × ₹'+s+' × '+t+' month'+(t>1?'s':'')+' = <b>₹'+fmtN(pool)+'</b>.<br>'+
  (pool>=5000?'Small loans the group could give: for example a goat (≈₹5,000) or seeds for one member, at a lower rate than the moneylender\'s.<br>':'With ₹'+fmtN(pool)+' the group can already give a tiny loan, for seeds or raw material, at a lower rate than the moneylender\'s.<br>')+
  (el?'<span class="ok">Eligible.</span> With regular saving for '+t+' months, the group can apply for a <b>bank loan in the group\'s name</b>. Banks often lend a few times the group\'s savings, with <b>no collateral</b>, because the whole group is responsible.':'Keep saving regularly. After about <b>12 months</b> the group becomes eligible for a bank loan.');}
['shg-m','shg-s','shg-t'].forEach(function(k){$(k).oninput=shg;});shg();
})();
