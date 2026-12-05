(function(){
/* ---- Table 2.1 ---- */
var SOL=[['HCl','Hydrochloric acid','a'],['H2SO4','Sulphuric acid','a'],['HNO3','Nitric acid','a'],['CH3COOH','Acetic acid','a'],
 ['NaOH','Sodium hydroxide','b'],['Ca(OH)2','Calcium hydroxide','b'],['KOH','Potassium hydroxide','b'],['Mg(OH)2','Magnesium hydroxide','b'],['NH4OH','Ammonium hydroxide','b'],['H2O','Distilled water','n']];
var IND=[{n:'Red litmus',paper:'#e05a4f',a:['#e05a4f','No change (red)'],b:['#4a7fd4','Turns blue'],w:['#e05a4f','No change (red)']},
 {n:'Blue litmus',paper:'#4a7fd4',a:['#e05a4f','Turns red'],b:['#4a7fd4','No change (blue)'],w:['#4a7fd4','No change (blue)']},
 {n:'Phenolphthalein',a:['#f4f8fc','Colourless'],b:['#e85fa8','Pink'],w:['#f4f8fc','Colourless']},
 {n:'Methyl orange',a:['#e0453a','Red'],b:['#f2c12e','Yellow'],w:['#f2c12e','Yellow']},
 {n:'Turmeric',a:['#f4c430','Yellow (no change)'],b:['#a0402a','Reddish-brown'],w:['#f4c430','Yellow (no change)']}];
var tb=document.getElementById('ind-table');
var h='<thead><tr><th>Solution</th>'+IND.map(function(i){return '<th>'+i.n+'</th>';}).join('')+'</tr></thead><tbody>';
SOL.forEach(function(s,r){h+='<tr><td><b>'+fmt(s[0])+'</b><br><small>'+s[1]+'</small></td>';IND.forEach(function(i,c){h+='<td data-r="'+r+'" data-c="'+c+'"><button class="tbtn">Test</button></td>';});h+='</tr>';});
tb.innerHTML=h+'</tbody>';
var drop=document.getElementById('ind-drop'),paper=document.getElementById('ind-paper'),wet=document.getElementById('ind-wet'),cap=document.getElementById('ind-cap'),dr=document.getElementById('ind-dropper');
var anim=0;
function res(r,c){var s=SOL[r],i=IND[c];return i[s[2]==='n'?'w':s[2]];}
function fill(td,r,c){var x=res(r,c);td.innerHTML='<span class="sw" style="background:'+x[0]+(x[0]==='#f4f8fc'?';border:1px solid #ccc':'')+'"></span>'+x[1];td.classList.add('done');}
function show(r,c){var my=++anim,s=SOL[r],i=IND[c],x=res(r,c),t0=performance.now();
  drop.setAttribute('fill','#e6f1fb');
  if(i.paper){paper.setAttribute('opacity',1);paper.setAttribute('fill',i.paper);wet.setAttribute('opacity',0);dr.setAttribute('opacity',0);}
  else{paper.setAttribute('opacity',0);wet.setAttribute('opacity',0);dr.setAttribute('opacity',1);}
  cap.textContent=s[1]+' + '+i.n.toLowerCase()+'…';
  (function f(n){if(my!==anim)return;var t=Math.min(1,Math.max(0,(n-t0)/1200));
    if(i.paper){wet.setAttribute('opacity',1);wet.setAttribute('fill',mix(i.paper,x[0],ease(t)));}
    else{dr.setAttribute('cy',(40+70*Math.min(1,t*2)).toFixed(1));if(t>.5){dr.setAttribute('opacity',0);drop.setAttribute('fill',mix('#e6f1fb',x[0],ease((t-.5)*2)));}}
    if(t<1)requestAnimationFrame(f);else cap.textContent=s[1]+' + '+i.n.toLowerCase()+': '+x[1]+(s[2]==='a'?'  → acid':s[2]==='b'?'  → base':'  → neutral');})(t0);}
tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var td=b.parentNode,r=+td.dataset.r,c=+td.dataset.c;show(r,c);fill(td,r,c);});
document.getElementById('ind-all').onclick=function(){tb.querySelectorAll('td[data-r]').forEach(function(td){fill(td,+td.dataset.r,+td.dataset.c);});cap.textContent='Table complete. Look at the acid rows and the base rows: see the pattern?';};
document.getElementById('ind-clear').onclick=function(){tb.querySelectorAll('td[data-r]').forEach(function(td){td.innerHTML='<button class="tbtn">Test</button>';td.classList.remove('done');});anim++;paper.setAttribute('opacity',0);wet.setAttribute('opacity',0);drop.setAttribute('fill','#e6f1fb');cap.textContent='Click any "Test" button in the table';};

/* ---- olfactory ---- */
var sm=null,re_=null,NAME={onion:'onion',vanilla:'vanilla',clove:'clove oil'};
function olf(){document.querySelectorAll('#olf-s button').forEach(function(b){b.classList.toggle('on',b.dataset.k===sm);});
  document.querySelectorAll('#olf-r button').forEach(function(b){b.classList.toggle('on',b.dataset.k===re_);});
  var o=document.getElementById('olf-out');if(!sm||!re_){o.innerHTML=sm?'Now choose what to add.':'Choose a smell and a solution.';return;}
  o.innerHTML=re_==='acid'?'You sniff… the smell of <b>'+NAME[sm]+'</b> is <b>still there</b>. The acid did not change the smell.':
    'You sniff… the smell of <b>'+NAME[sm]+'</b> has <b>disappeared</b>! A base removes the smell. So '+NAME[sm]+' can be used as an olfactory indicator for bases.';}
document.querySelectorAll('#olf-s button').forEach(function(b){b.onclick=function(){sm=b.dataset.k;olf();};});
document.querySelectorAll('#olf-r button').forEach(function(b){b.onclick=function(){re_=b.dataset.k;olf();};});

/* ---- red litmus puzzle ---- */
var kinds,paperCol,stage,found,pmsg=document.getElementById('puz-msg'),pp=document.getElementById('puz-paper'),tg=document.getElementById('puz-tubes');
function newPuz(){kinds=['a','b','n'].sort(function(){return Math.random()-.5;});paperCol='red';stage=0;found={};pp.setAttribute('fill','#e05a4f');
  var h='';['X','Y','Z'].forEach(function(l,i){var x=90+i*150;h+='<path d="M'+(x-18)+' 120 H'+(x+18)+' V170 A18 18 0 0 1 '+(x-18)+' 170 Z" fill="#e6f1fb"/><path d="M'+(x-20)+' 40 V170 A20 20 0 0 0 '+(x+20)+' 170 V40" fill="none" stroke="#888780" stroke-width="2"/><text x="'+x+'" y="30" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#1f2430">'+l+'</text><text id="puz-l'+i+'" x="'+x+'" y="212" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#5b6272">?</text>';});
  tg.innerHTML=h;pmsg.innerHTML='You have <b>one red litmus paper</b>. Dip it into the tubes and use what you see to work out which tube is which.';}
function label(i,t,c){var e=document.getElementById('puz-l'+i);e.textContent=t;e.setAttribute('fill',c);}
document.querySelectorAll('#puz [data-t]').forEach(function(b){b.onclick=function(){var i=+b.dataset.t,k=kinds[i],L='XYZ'[i];
  if(paperCol==='red'){
    if(k==='b'){paperCol='blue';pp.setAttribute('fill','#4a7fd4');label(i,'Base','#1d6fd6');found.b=1;pmsg.innerHTML='Tube '+L+' turned the red paper <b>blue</b>. So '+L+' has the <b>base</b>! Now you have a blue paper. Test the other two tubes with it.';}
    else pmsg.innerHTML='Tube '+L+': no change, the paper is still red. So '+L+' is either the acid or the water. Keep testing.';}
  else{
    if(k==='b'){pmsg.innerHTML='You already know '+L+' is the base. Test the other tubes.';return;}
    if(k==='a'){paperCol='red';pp.setAttribute('fill','#e05a4f');label(i,'Acid','#c0392b');found.a=1;
      var w=kinds.indexOf('n');label(w,'Water','#5b6272');pmsg.innerHTML='Tube '+L+' turned the blue paper back to <b>red</b>, so '+L+' has the <b>acid</b>. The remaining tube must be <b>distilled water</b>. <span class="ok">Solved!</span>';}
    else pmsg.innerHTML='Tube '+L+': no change, the blue paper stays blue. So '+L+' is not the acid… it must be the <b>water</b>. Check the last tube to confirm.';}
};});
document.getElementById('puz-new').onclick=newPuz;newPuz();
})();
