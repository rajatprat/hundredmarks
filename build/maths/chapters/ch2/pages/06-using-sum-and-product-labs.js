(function(){
function rn(id){var t=($(id).value||'').trim().replace(/−/g,'-');var m=t.match(/^(-?\d+)(?:\/(\d+))?$/);if(!m)return null;return m[2]?(+m[1])/(+m[2]):+m[1];}
function run(){
  var a=rn('ab-a'),b=rn('ab-b'),c=rn('ab-c'),O=$('ab-o');$('ab-e').textContent='';
  if(a===null||b===null||c===null||a===0){$('ab-e').textContent='Enter numbers (fractions like 1/2 are fine), with a not 0.';O.innerHTML='';return;}
  var S=-b/a,P=c/a,F=frac;
  var L=['α + β = −b/a = <b>'+F(S)+'</b> &nbsp; · &nbsp; αβ = c/a = <b>'+F(P)+'</b>'];
  L.push('α² + β² = (α + β)² − 2αβ = ('+F(S)+')² − 2('+F(P)+') = <b>'+F(S*S-2*P)+'</b>');
  L.push(P===0?'1/α + 1/β: not defined, because one zero is 0.':'1/α + 1/β = (α + β)/αβ = '+F(S)+' ÷ '+F(P)+' = <b>'+F(S/P)+'</b>');
  L.push('(α − β)² = (α + β)² − 4αβ = '+F(S*S)+' − '+F(4*P)+' = <b>'+F(S*S-4*P)+'</b>'+(S*S-4*P<0?' <span class="bad">(negative, so the zeroes are not real numbers)</span>':''));
  L.push('α³ + β³ = (α + β)³ − 3αβ(α + β) = '+F(S*S*S)+' − '+F(3*P*S)+' = <b>'+F(S*S*S-3*P*S)+'</b>');
  var r=quadRoots(a,b,c);
  L.push('<span style="color:var(--muted)">'+(r.length?'Check with the actual zeroes '+r.map(nf).join(' and ')+(r.length===1?' (equal)':'')+'.':'This polynomial has no real zeroes, but these values still follow from the formulas.')+'</span>');
  O.innerHTML=L.join('<br>');
}
$('ab-go').onclick=run;['ab-a','ab-b','ab-c'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
