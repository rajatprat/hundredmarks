(function(){
var L=Lab('lab-brine','<b>Your turn:</b> the beaker has brine with a few drops of phenolphthalein. Switch on the current.');
L.btn('on').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var b1=L.$('br-b1'),b2=L.$('br-b2'),cl=L.$('br-cl'),pink=L.$('br-pink'),last=0;
  L.say('Current is flowing… watch both electrodes.');
  function bub(g,x,col){var y0=rand(180,265),c=L.dot(g,{cx:(x+rand(-4,4)).toFixed(1),cy:y0.toFixed(1),r:rand(1.5,3).toFixed(1)});
    L.tw(900,function(u){c.setAttribute('cy',(y0-(y0-150)*u).toFixed(1));},my).then(function(){c.remove();
      if(g===b1&&my===L.tok&&Math.random()<.5){var p=L.dot(cl,{cx:(x+rand(-10,10)).toFixed(1),cy:145,r:5});L.tw(1600,function(u){p.setAttribute('cy',(145-60*u).toFixed(1));p.setAttribute('r',(5+10*u).toFixed(1));p.setAttribute('opacity',(.5*(1-u)).toFixed(2));},my).then(function(){p.remove();});}});}
  var ok=await L.tw(8000,function(t){
    if(t-last>.012){last=t;bub(b1,210);bub(b2,430);}
    cl.setAttribute('opacity',1);
    pink.setAttribute('rx',(60*ease(Math.min(1,t*1.4))).toFixed(1));pink.setAttribute('ry',(55*ease(Math.min(1,t*1.4))).toFixed(1));
    if(t>.2){['br-l1','br-l1b','br-l2'].forEach(function(id){L.$(id).setAttribute('opacity',1);});}
    if(t>.45){L.$('br-l3').setAttribute('opacity',1);L.$('br-l3b').setAttribute('opacity',1);}},my);
  if(!ok)return;
  L.say('<b>Chlorine</b> (greenish-yellow gas) bubbles off at the <b>anode (+)</b> and <b>hydrogen</b> at the <b>cathode (−)</b>. The liquid near the cathode turned <b>pink</b>, showing that <b>sodium hydroxide</b> (an alkali) formed there. 2NaCl + 2H<sub>2</sub>O → 2NaOH + Cl<sub>2</sub> + H<sub>2</sub>.');});

var U={'Sodium hydroxide (NaOH)':['De-greasing metals','Making soaps and detergents','Making paper','Making artificial fibres (like rayon)'],
 'Chlorine (Cl₂)':['Water treatment and swimming pools','Making PVC (plastic pipes)','Disinfectants','Pesticides','Making bleaching powder','Making CFCs'],
 'Hydrogen (H₂)':['Fuels (for example, in rockets)','Making margarine (hardening of oils)','Making ammonia for fertilisers'],
 'HCl (made from H₂ + Cl₂)':['Cleaning steel','Making ammonium chloride','Medicines and cosmetics'],
 'Bleach (from NaOH + Cl₂)':['Household bleaches','Bleaching fabrics']};
var pk=document.getElementById('ca-pick'),out=document.getElementById('ca-out');
Object.keys(U).forEach(function(k,i){var b=document.createElement('button');b.textContent=k;b.onclick=function(){pk.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});
  out.innerHTML='<b>'+k+'</b> is used for:<ul style="margin:6px 0 0">'+U[k].map(function(u){return '<li>'+u+'</li>';}).join('')+'</ul>';};pk.appendChild(b);if(i===0)b.click();});
})();
