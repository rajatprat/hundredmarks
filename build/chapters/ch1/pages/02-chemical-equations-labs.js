(function(){
var COL={H:['#f1efe8',1],O:['#e24b4a'],C:['#444441'],N:['#378add'],S:['#e6b800',1],Mg:['#8f8d86'],Fe:['#b5651d'],Zn:['#7f8c9a'],Ca:['#d9954a'],
  Cl:['#4f9e3a'],Na:['#8e6ad8'],K:['#b06ad8'],Cu:['#c8723a'],Pb:['#5f6b7a'],Al:['#9fb0bb',1],Ag:['#b8bfc6',1],I:['#7a3fa8'],Ba:['#2f9e8f'],Mn:['#d4537e'],Br:['#993c1d']};
var NAMES={H:'Hydrogen',O:'Oxygen',C:'Carbon',N:'Nitrogen',S:'Sulphur',Mg:'Magnesium',Fe:'Iron',Zn:'Zinc',Ca:'Calcium',Cl:'Chlorine',Na:'Sodium',K:'Potassium',Cu:'Copper',Pb:'Lead',Al:'Aluminium',Ag:'Silver',I:'Iodine',Ba:'Barium',Mn:'Manganese',Br:'Bromine'};
var LIST=['H2O','CO2','H2SO4','Ca(OH)2','2H2O','3Fe','Fe3O4','4H2O','Pb(NO3)2','Al2(SO4)3','6CO2','C6H12O6'];
var pick=document.getElementById('ac-pick'),inp=document.getElementById('ac-in'),err=document.getElementById('ac-err');
var out=document.getElementById('ac-out'),title=document.getElementById('ac-title'),work=document.getElementById('ac-work');
var VALID=/^\d*(?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+$/;
function show(f){
  var m=f.match(/^(\d*)(.*)$/),coef=m[1]?parseInt(m[1]):1,core=m[2];
  var at=parseFormula(core),html='',lines=[];
  title.innerHTML=(coef>1?coef:'')+fmt(core);
  for(var el in at){
    var n=at[el]*coef,c=COL[el]||['#777'];
    var balls='';for(var i=0;i<Math.min(n,24);i++)balls+='<span class="atom'+(c[1]?' light':'')+'" style="background:'+c[0]+'">'+el+'</span>';
    if(n>24)balls+=' …';
    html+='<div class="ac-row"><span class="el">'+(NAMES[el]||el)+' ('+el+')</span><span>'+balls+'</span><span class="n">'+n+'</span></div>';
    lines.push(el+': '+(coef>1?coef+' × '+at[el]+' = ':'')+n);
  }
  out.innerHTML=html;
  var total=0;for(var e in at)total+=at[e]*coef;
  var br=[],re=/\(([^)]+)\)(\d+)/g,mm;while((mm=re.exec(core))){br.push('Bracket rule: ('+fmt(mm[1])+')<sub>'+mm[2]+'</sub> means the group '+fmt(mm[1])+' is taken '+mm[2]+' times.');}
  if(coef>1)br.push('Coefficient rule: the '+coef+' in front multiplies every atom by '+coef+'.');
  work.innerHTML=(br.length?br.join('<br>')+'<br>':'')+lines.join('<br>')+'<br><b>Total atoms = '+total+'</b>';
  pick.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.f===f);});
}
LIST.forEach(function(f){var b=document.createElement('button');b.dataset.f=f;var m=f.match(/^(\d*)(.*)$/);b.innerHTML=m[1]+fmt(m[2]);b.onclick=function(){err.textContent='';show(f);};pick.appendChild(b);});
function go(){
  var v=inp.value.replace(/\s+/g,'');
  if(!v){err.textContent='Type a formula first, for example H2SO4.';return;}
  if(!VALID.test(v)){err.textContent='That does not look like a formula. Use capital letters for elements (e.g. NaCl, not nacl) and numbers for counts.';return;}
  var at=parseFormula(v.replace(/^\d+/,'')),unknown=Object.keys(at).filter(function(e){return !NAMES[e];});
  if(unknown.length){err.textContent='This counter does not know the element "'+unknown[0]+'". Check the spelling of the symbol.';return;}
  err.textContent='';show(v);
}
document.getElementById('ac-go').onclick=go;
inp.addEventListener('keydown',function(e){if(e.key==='Enter')go();});
inp.addEventListener('input',function(){err.textContent='';});
show('Ca(OH)2');
})();
