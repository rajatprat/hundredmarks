(function(){
var M={K:['Potassium','High','Never free. Found as compounds (for example, potassium chloride).','Electrolysis of its molten chloride.'],
 Na:['Sodium','High','Never free. Found as sodium chloride (sea water, rock salt).','Electrolysis of molten sodium chloride.'],
 Ca:['Calcium','High','Never free. Found as limestone (CaCO₃) and other compounds.','Electrolysis of molten calcium chloride.'],
 Mg:['Magnesium','High','Never free. Found as compounds, also as MgCl₂ in sea water.','Electrolysis of molten magnesium chloride.'],
 Al:['Aluminium','High','Never free. Ore: bauxite (aluminium oxide).','Electrolytic reduction of aluminium oxide.'],
 Zn:['Zinc','Medium','As sulphide (zinc blende, ZnS) or carbonate (calamine, ZnCO₃).','Roasting or calcination to ZnO, then reduction with carbon.'],
 Fe:['Iron','Medium','Mainly as oxides, e.g. haematite (Fe₂O₃).','Reduction of its oxide with carbon (coke).'],
 Pb:['Lead','Medium','Mainly as sulphide (galena, PbS).','Roasting to oxide, then reduction with carbon.'],
 Cu:['Copper','Low (and medium)','Sometimes free; also as sulphide (Cu₂S) or oxide ores.','From Cu₂S by heating in air alone.'],
 Hg:['Mercury','Low','As cinnabar (HgS).','Heating in air: HgS → HgO → Hg.'],
 Ag:['Silver','Low','Free (native), also as sulphide ore.','Found native; also extracted from its ores.'],
 Au:['Gold','Low','Free, as nuggets and grains.','Found native: no chemical reduction needed.']};
var pk=document.getElementById('mx-pick'),out=document.getElementById('mx-out');
Object.keys(M).forEach(function(k){var b=document.createElement('button');b.textContent=k+' · '+M[k][0];b.onclick=function(){
  pk.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});var m=M[k];
  out.innerHTML='<b>'+m[0]+'</b>: <b>'+m[1]+'</b> reactivity.<br>Found: '+m[2]+'<br>Extracted by: '+m[3];};pk.appendChild(b);});
})();
