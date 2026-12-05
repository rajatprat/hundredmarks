(function(){
var PHC=['#d7261e','#e8452a','#f26b2c','#f7932f','#fbb735','#f5d63c','#d2e04a','#8cc63f','#3fae49','#1f9b80','#1d7fb8','#2a5fae','#3a4aa0','#4b3a8f','#5a2d82'];
var S=[['NaCl','Sodium chloride','HCl','strong','NaOH','strong',7],['KNO3','Potassium nitrate','HNO3','strong','KOH','strong',7],
 ['AlCl3','Aluminium chloride','HCl','strong','Al(OH)3','weak',3],['ZnSO4','Zinc sulphate','H2SO4','strong','Zn(OH)2','weak',5],
 ['CuSO4','Copper sulphate','H2SO4','strong','Cu(OH)2','weak',4],['CH3COONa','Sodium acetate','CH3COOH','weak','NaOH','strong',9],
 ['Na2CO3','Sodium carbonate','H2CO3','weak','NaOH','strong',11],['NaHCO3','Sodium hydrogencarbonate','H2CO3','weak','NaOH','strong',8],
 ['NH4Cl','Ammonium chloride','HCl','strong','NH4OH','weak',5]];
var pick=document.getElementById('sph-pick'),tb=document.querySelector('#sph-table tbody'),done={},anim=0;
function kind(p){return p===7?'Neutral':p<7?'Acidic':'Basic';}
S.forEach(function(s,i){var b=document.createElement('button');b.innerHTML=fmt(s[0]);b.title=s[1];b.onclick=function(){test(i);};pick.appendChild(b);});
function test(i){var s=S[i],my=++anim,t0=performance.now();
  pick.querySelectorAll('button').forEach(function(b,j){b.classList.toggle('on',j===i);});
  document.getElementById('sph-salt').textContent=s[1];
  var a=document.getElementById('sph-acid'),b=document.getElementById('sph-base');
  a.innerHTML=fmt(s[2]).replace(/<sub>/g,'<tspan baseline-shift="sub" font-size="12">').replace(/<\/sub>/g,'</tspan>')+' ('+s[3]+')';
  b.innerHTML=fmt(s[4]).replace(/<sub>/g,'<tspan baseline-shift="sub" font-size="12">').replace(/<\/sub>/g,'</tspan>')+' ('+s[5]+')';
  var paper=document.getElementById('sph-paper'),ph=document.getElementById('sph-ph'),k=document.getElementById('sph-kind');ph.textContent='pH ?';k.textContent='';
  (function f(n){if(my!==anim)return;var t=Math.min(1,(n-t0)/900);paper.setAttribute('fill',mix('#f3f1ea',PHC[s[6]],t));
    if(t<1)requestAnimationFrame(f);else{ph.textContent='pH ≈ '+s[6];k.textContent=kind(s[6]);k.setAttribute('fill',s[6]===7?'#2f7d32':s[6]<7?'#c0392b':'#5b3fb5');
      if(!done[i]){done[i]=1;var tr=document.createElement('tr');tr.innerHTML='<td>'+s[1]+' ('+fmt(s[0])+')</td><td><span class="sw" style="background:'+PHC[s[6]]+'"></span>'+s[6]+'</td><td>'+fmt(s[2])+' ('+s[3]+')</td><td>'+fmt(s[4])+' ('+s[5]+')</td><td><b>'+kind(s[6])+'</b></td>';tb.appendChild(tr);}}})(t0);}
})();
