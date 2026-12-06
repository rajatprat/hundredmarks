(function(){
function run(){
  $('hl-e').textContent='';
  var raw=['hl-a','hl-b','hl-c'].map(function(id){return($(id).value||'').trim();});
  var ns=[];for(var i=0;i<3;i++){if(i===2&&raw[2]==='')continue;var v=readInt(['hl-a','hl-b','hl-c'][i],2,1e9);if(v===null){$('hl-e').textContent='Use whole numbers from 2 to 1,000,000,000 (the third box can be left empty).';$('hl-t').innerHTML='';$('hl-o').innerHTML='';return;}ns.push(v);}
  var fs=ns.map(factorize),ps={};fs.forEach(function(f){Object.keys(f).forEach(function(p){ps[p]=1;});});
  ps=Object.keys(ps).map(Number).sort(function(a,b){return a-b;});
  var mins={},maxs={};ps.forEach(function(p){var e=fs.map(function(f){return f[p]||0;});mins[p]=Math.min.apply(null,e);maxs[p]=Math.max.apply(null,e);});
  var h='<table style="margin:12px 0 4px"><thead><tr><th>Number</th>'+ps.map(function(p){return '<th>Power of '+p+'</th>';}).join('')+'</tr></thead><tbody>';
  ns.forEach(function(n,i){h+='<tr><td>'+fmtN(n)+' = '+powStr(fs[i])+'</td>'+ps.map(function(p){var e=fs[i][p]||0,c=e===mins[p]&&mins[p]>0?'min':(e===maxs[p]?'max':'');return '<td>'+(c?'<span class="pw '+c+'">'+e+'</span>':e)+'</td>';}).join('')+'</tr>';});
  h+='<tr><td><b>Smallest → HCF</b></td>'+ps.map(function(p){return '<td>'+mins[p]+'</td>';}).join('')+'</tr>';
  h+='<tr><td><b>Greatest → LCM</b></td>'+ps.map(function(p){return '<td>'+maxs[p]+'</td>';}).join('')+'</tr></tbody></table>';
  $('hl-t').innerHTML=h;
  var hf={},lf={};ps.forEach(function(p){if(mins[p])hf[p]=mins[p];lf[p]=maxs[p];});
  var H=ns.reduce(gcd),Lc=Object.keys(lf).reduce(function(a,p){return a*BigInt(p)**BigInt(lf[p]);},1n);function fb(x){return x.toLocaleString('en-IN');}
  var list=ns.map(fmtN).join(', ');
  var hs=Object.keys(hf).length?(powStr(hf)!==String(H)?powStr(hf)+' = ':''):'',ls=powStr(lf)!==Lc.toString()?powStr(lf)+' = ':'';
  $('hl-o').innerHTML='HCF('+list+') = '+hs+'<b>'+fmtN(H)+'</b>'+(Object.keys(hf).length?'':' (no prime is common to all of them)')+'<br>LCM('+list+') = '+ls+'<b>'+fb(Lc)+'</b>'+
   (H===1?(ns.length===2?'<br>The HCF is 1, so these two numbers are <b>coprime</b>.':'<br>The HCF is 1: no number except 1 divides all three. (That does not mean every pair is coprime: 6, 10 and 15 have HCF 1, but 6 and 10 share 2.)'):'')+
   (ns.length===2?'<br>Check: HCF × LCM = '+fmtN(H)+' × '+fb(Lc)+' = '+fb(BigInt(H)*Lc)+', and '+fmtN(ns[0])+' × '+fmtN(ns[1])+' = '+fb(BigInt(ns[0])*BigInt(ns[1]))+' (equal, see the next page).':'');
}
$('hl-go').onclick=run;['hl-a','hl-b','hl-c'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
