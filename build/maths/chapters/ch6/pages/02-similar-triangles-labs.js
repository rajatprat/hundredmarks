(function(){
drawFigs({'g-def':{pts:{A:[1.6,3.6],B:[0,0],C:[4.2,0],D:[7.2,2.4],E:[6.1,0],F:[8.9,0]},segs:[['A','B'],['B','C'],['C','A'],['D','E'],['E','F'],['F','D']],ang:[['B','A','C','',1],['C','B','A','',2],['A','C','B','',3],['E','D','F','',1],['F','E','D','',2],['D','F','E','',3]],W:440,label:'Triangle ABC similar to triangle DEF, with matching angles marked'}});
function run(){var a=$('cr-1').value.toUpperCase().trim(),b=$('cr-2').value.toUpperCase().trim(),O=$('cr-o');$('cr-e').textContent='';
  if(!/^[A-Z]{3}$/.test(a)||!/^[A-Z]{3}$/.test(b)||new Set(a).size<3||new Set(b).size<3){$('cr-e').textContent='Type three different capital letters for each triangle.';O.innerHTML='';return;}
  var L=['Matching vertices: '+[0,1,2].map(function(i){return a[i]+' ↔ '+b[i];}).join(', ')];
  L.push('<b>Equal angles:</b> '+[0,1,2].map(function(i){return '∠'+a[i]+' = ∠'+b[i];}).join(', '));
  var pr=[[0,1],[1,2],[2,0]];
  L.push('<b>Proportional sides:</b> '+pr.map(function(p){return a[p[0]]+a[p[1]]+'/'+b[p[0]]+b[p[1]];}).join(' = '));
  L.push('Also correct: Δ'+a[1]+a[0]+a[2]+' ~ Δ'+b[1]+b[0]+b[2]+' and Δ'+a[2]+a[1]+a[0]+' ~ Δ'+b[2]+b[1]+b[0]+'. Wrong: Δ'+a+' ~ Δ'+b[1]+b[0]+b[2]+' (it would pair '+a[0]+' with '+b[1]+').');
  O.innerHTML=L.join('<br>');}
$('cr-go').onclick=run;['cr-1','cr-2'].forEach(function(k){$(k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
