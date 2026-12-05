(function(){
var cur='A',milky=0;
var L=Lab('lab-co2','');
function intro(){L.$('c2-a').textContent=cur==='A'?'Sodium carbonate':'Sodium hydrogencarbonate';
  L.btn('sA').classList.toggle('on',cur==='A');L.btn('sB').classList.toggle('on',cur==='B');L.btn('more').disabled=true;milky=0;
  L.say('<b>Your turn:</b> test tube '+cur+' has white '+(cur==='A'?'sodium carbonate':'sodium hydrogencarbonate')+'. The second tube has clear lime water. Add dilute HCl.');}
L.onReset=intro;intro();
L.btn('sA').addEventListener('click',function(){cur='A';L.reset();});
L.btn('sB').addEventListener('click',function(){cur='B';L.reset();});
function bubbling(my,dur,onT){var fz=L.$('c2-fizz'),lb=L.$('c2-lbub'),last=0;
  return L.tw(dur,function(t){
    if(t-last>.008){last=t;var x=rand(146,174),b=L.dot(fz,{cx:x.toFixed(1),cy:255,r:rand(1.5,3).toFixed(1)});
      L.tw(700,function(u){b.setAttribute('cy',(255-85*u).toFixed(1));},my).then(function(){b.remove();});
      if(Math.random()<.6){var x2=rand(394,406),c=L.dot(lb,{cx:x2.toFixed(1),cy:250,r:rand(1.5,3).toFixed(1)});
        L.tw(900,function(u){c.setAttribute('cy',(250-108*u).toFixed(1));},my).then(function(){c.remove();});}}
    onT(t);},my);}
L.btn('acid').addEventListener('click',async function(){
  var my=L.tok;this.disabled=true;['sA','sB'].forEach(function(k){L.btn(k).disabled=true;});
  var ac=L.$('c2-acid'),pw=L.$('c2-pow'),lime=L.$('c2-lime');
  ac.setAttribute('opacity',1);L.sign('gas');
  L.say('<b>Fizz!</b> Lots of gas bubbles are coming out, and they are bubbling through the lime water. Watch the lime water…');
  var ok=await bubbling(my,6000,function(t){pw.setAttribute('opacity',(1-t).toFixed(2));milky=ease(t);lime.setAttribute('fill',mix('#d6e8f8','#f2f0e8',milky));lime.setAttribute('fill-opacity',1);
    if(t>.4)L.sign('colour');});
  if(!ok)return;
  L.$('c2-b').textContent='Lime water (milky!)';L.$('c2-note').textContent='milky = CaCO₃ precipitate';
  L.btn('more').disabled=false;
  L.say('The lime water has turned <b>milky</b>. The gas is <b>carbon dioxide</b>: Ca(OH)<sub>2</sub> + CO<sub>2</sub> → CaCO<sub>3</sub>(white) + H<sub>2</sub>O. '+(cur==='A'?'Na<sub>2</sub>CO<sub>3</sub> + 2HCl → 2NaCl + H<sub>2</sub>O + CO<sub>2</sub>.':'NaHCO<sub>3</sub> + HCl → NaCl + H<sub>2</sub>O + CO<sub>2</sub>.')+' Now try passing even more gas.');
});
L.btn('more').addEventListener('click',async function(){
  var my=L.tok;this.disabled=true;var lime=L.$('c2-lime'),ac=L.$('c2-acid');
  L.say('Passing <b>excess</b> carbon dioxide…');
  var ok=await bubbling(my,6000,function(t){lime.setAttribute('fill',mix('#f2f0e8','#d6e8f8',ease(t)));});
  if(!ok)return;
  L.$('c2-b').textContent='Lime water (clear again)';L.$('c2-note').textContent='Ca(HCO₃)₂ dissolves';
  L.say('The milkiness has <b>disappeared</b>! Excess CO<sub>2</sub> turned the insoluble calcium carbonate into <b>calcium hydrogencarbonate</b>, which dissolves: CaCO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub> → Ca(HCO<sub>3</sub>)<sub>2</sub>.');
});
})();
