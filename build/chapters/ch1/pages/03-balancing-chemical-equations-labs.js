(function(){
var EQS=[
 {n:'Mg + O₂',l:['Mg','O2'],r:['MgO'],a:[2,1,2]},
 {n:'H₂ + Cl₂',l:['H2','Cl2'],r:['HCl'],a:[1,1,2]},
 {n:'H₂ + N₂',l:['H2','N2'],r:['NH3'],a:[3,1,2]},
 {n:'Na + H₂O',l:['Na','H2O'],r:['NaOH','H2'],a:[2,2,2,1]},
 {n:'CH₄ + O₂',l:['CH4','O2'],r:['CO2','H2O'],a:[1,2,1,2]},
 {n:'Fe + H₂O',l:['Fe','H2O'],r:['Fe3O4','H2'],a:[3,4,1,4]},
 {n:'Al + CuCl₂',l:['Al','CuCl2'],r:['AlCl3','Cu'],a:[2,3,2,3]},
 {n:'H₂S + O₂',l:['H2S','O2'],r:['H2O','SO2'],a:[2,3,2,2]},
 {n:'BaCl₂ + Al₂(SO₄)₃',l:['BaCl2','Al2(SO4)3'],r:['BaSO4','AlCl3'],a:[3,1,3,2]},
 {n:'Pb(NO₃)₂ (heat)',l:['Pb(NO3)2'],r:['PbO','NO2','O2'],a:[2,2,4,1]}
];
var pick=document.getElementById('bal-pick'),eqEl=document.getElementById('bal-eq'),tb=document.getElementById('bal-table'),msg=document.getElementById('bal-msg');
var cur=0,co=[];
function gcd(a,b){return b?gcd(b,a%b):a;}
function render(){
  var E=EQS[cur],all=E.l.concat(E.r),h='';
  all.forEach(function(f,i){
    if(i===E.l.length) h+='<span class="bal-op">→</span>';
    else if(i>0) h+='<span class="bal-op">+</span>';
    h+='<span class="bal-sp"><span class="bal-step"><button aria-label="Decrease" data-i="'+i+'" data-d="-1">−</button><b>'+co[i]+'</b><button aria-label="Increase" data-i="'+i+'" data-d="1">+</button></span><span class="bal-f">'+(co[i]>1?'<em>'+co[i]+'</em>':'')+fmt(f)+'</span></span>';
  });
  eqEl.innerHTML=h;
  var L={},R={},order=[];
  function add(side,f,c){var a=parseFormula(f);for(var e in a){if(order.indexOf(e)<0)order.push(e);side[e]=(side[e]||0)+a[e]*c;}}
  E.l.forEach(function(f,i){add(L,f,co[i]);});E.r.forEach(function(f,i){add(R,f,co[i+E.l.length]);});
  var t='<thead><tr><th>Element</th><th>LHS</th><th>RHS</th><th></th></tr></thead><tbody>',ok=true;
  order.forEach(function(e){var eq=(L[e]||0)===(R[e]||0);if(!eq)ok=false;t+='<tr><td>'+e+'</td><td>'+(L[e]||0)+'</td><td>'+(R[e]||0)+'</td><td class="'+(eq?'yes':'no')+'">'+(eq?'✓ equal':'✗ not equal')+'</td></tr>';});
  tb.innerHTML=t+'</tbody>';
  var g=co.reduce(gcd);
  tb.classList.toggle('done',ok);
  if(ok&&g===1) msg.innerHTML='<span class="ok">Balanced!</span> Every element has the same number of atoms on both sides, and these are the smallest whole numbers. Try another equation.';
  else if(ok) msg.innerHTML='Balanced, but <b>not with the smallest numbers</b>. All the coefficients can be divided by '+g+'. Make them smaller.';
  else msg.innerHTML='Not balanced yet. Look at the red rows in the table and change the coefficients.';
}
function load(i){cur=i;co=EQS[i].a.map(function(){return 1;});
  pick.querySelectorAll('button').forEach(function(b,j){b.classList.toggle('on',j===i);});render();}
EQS.forEach(function(E,i){var b=document.createElement('button');b.textContent=E.n;b.onclick=function(){load(i);};pick.appendChild(b);});
eqEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;co[i]=Math.max(1,Math.min(12,co[i]+(+b.dataset.d)));render();});
document.getElementById('bal-reset').onclick=function(){load(cur);};
document.getElementById('bal-hint').onclick=function(){
  var E=EQS[cur],all=E.l.concat(E.r),g=co.reduce(gcd);
  for(var i=0;i<co.length;i++){ if(co[i]!==E.a[i]){
    msg.innerHTML='<b>Hint:</b> try putting <b>'+E.a[i]+'</b> in front of '+fmt(all[i])+'.'+(g>1?' Also remember to use the smallest numbers.':'');return;}}
  msg.innerHTML='You already have it. It is balanced!';
};
load(0);
})();
