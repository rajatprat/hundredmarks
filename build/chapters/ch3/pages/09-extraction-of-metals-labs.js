(function(){
var ore='zns',air='ex';
var L=Lab('lab-roast','');
function setup(){L.$('ro-ore-l').textContent=ore==='zns'?'Zinc sulphide (ZnS)':'Zinc carbonate (ZnCO₃)';L.$('ro-ore').setAttribute('fill',ore==='zns'?'#a89d7a':'#d9d2c0');
  L.btn('zns').classList.toggle('on',ore==='zns');L.btn('znc').classList.toggle('on',ore==='znc');L.btn('ex').classList.toggle('on',air==='ex');L.btn('lim').classList.toggle('on',air==='lim');
  L.say('<b>Your turn:</b> choose the ore and the air supply, then heat strongly.');}
L.onReset=setup;setup();
['zns','znc'].forEach(function(k){L.btn(k).addEventListener('click',function(){ore=k;L.reset();});});
['ex','lim'].forEach(function(k){L.btn(k).addEventListener('click',function(){air=k;L.reset();});});
L.btn('heat').addEventListener('click',async function(){var my=L.tok;this.disabled=true;['zns','znc','ex','lim'].forEach(function(k){L.btn(k).disabled=true;});
  var ag=L.$('ro-air'),gas=L.$('ro-gas'),last=0,lastA=0,right=(ore==='zns'&&air==='ex')||(ore==='znc'&&air==='lim');
  ag.setAttribute('opacity',1);
  var ok=await L.tw(5000,function(t){L.$('ro-glow').setAttribute('opacity',(.7*Math.min(1,t*2)).toFixed(2));
    L.$('ro-ore').setAttribute('fill',mix(ore==='zns'?'#a89d7a':'#d9d2c0','#f4f3ef',ease(t)));
    if(t-lastA>(air==='ex'?.015:.06)){lastA=t;var a=L.dot(ag,{cx:70,cy:rand(110,170).toFixed(1),r:3});L.tw(900,function(u){a.setAttribute('cx',(70+200*u).toFixed(1));a.setAttribute('opacity',(1-u).toFixed(2));},my).then(function(){a.remove();});}
    if(t-last>.03){last=t;var c=L.dot(gas,{cx:320,cy:56,r:5,fill:ore==='zns'?'#e7d96a':'#cfd6de',opacity:.8});L.tw(1500,function(u){c.setAttribute('cy',(56-50*u).toFixed(1));c.setAttribute('r',(5+8*u).toFixed(1));c.setAttribute('opacity',(.8*(1-u)).toFixed(2));},my).then(function(){c.remove();});}},my);
  if(!ok)return;L.$('ro-glow').setAttribute('opacity',0);L.$('ro-ore-l').textContent='Zinc oxide (ZnO)';L.$('ro-gas-l').textContent=ore==='zns'?'SO₂':'CO₂';
  var base=ore==='zns'?'This is <b>roasting</b>: 2ZnS + 3O<sub>2</sub> → 2ZnO + 2SO<sub>2</sub>. Roasting is done in <b>excess air</b>, because oxygen is needed to react with the sulphide.':
    'This is <b>calcination</b>: ZnCO<sub>3</sub> → ZnO + CO<sub>2</sub>. The carbonate simply breaks down on heating, so only <b>limited air</b> is needed.';
  L.say((right?'<span class="ok">Correct choice!</span> ':'<span class="bad">Check the air supply.</span> ')+base+' Next, the zinc oxide is reduced with carbon: ZnO + C → Zn + CO.');});

var T=Lab('lab-thermit','<b>Your turn:</b> there is a gap between the two rails. The crucible holds iron(III) oxide and aluminium powder. Ignite it.');
T.btn('go').addEventListener('click',async function(){var my=T.tok;this.disabled=true;var sp=T.$('th-spark'),last=0;
  T.say('<b>Whoosh!</b> A violent, very hot reaction: aluminium is taking oxygen from iron oxide…');
  if(!await T.tw(2200,function(t){T.$('th-mix').setAttribute('fill',mix('#8a6a5a','#ffb347',Math.min(1,t*2)));
    if(t-last>.02){last=t;for(var k=0;k<3;k++){(function(){var c=T.dot(sp,{cx:320,cy:52,r:2.5}),a=rand(-2.8,-.3),d=rand(30,90);T.tw(500,function(u){c.setAttribute('cx',(320+Math.cos(a)*d*u).toFixed(1));c.setAttribute('cy',(52+Math.sin(a)*d*u).toFixed(1));c.setAttribute('opacity',(1-u).toFixed(2));},my).then(function(){c.remove();});})();}}},my))return;
  if(!await T.tw(1500,function(t){T.$('th-stream').setAttribute('height',(96*t).toFixed(1));},my))return;
  if(!await T.tw(2000,function(t){T.$('th-fill').setAttribute('y',(226-40*t).toFixed(1));T.$('th-fill').setAttribute('height',(40*t).toFixed(1));},my))return;
  T.$('th-stream').setAttribute('height',0);T.$('th-gap').textContent='joined!';T.$('th-gap').setAttribute('fill','#2f7d32');
  await T.tw(2500,function(t){T.$('th-fill').setAttribute('fill',mix('#e8452a','#8f969b',t));T.$('th-mix').setAttribute('fill',mix('#ffb347','#d3d1c7',t));},my);
  T.say('Molten iron flowed into the gap and cooled, <b>joining the rails</b>. Fe<sub>2</sub>O<sub>3</sub> + 2Al → 2Fe + Al<sub>2</sub>O<sub>3</sub> + <b>heat</b>. So much heat is given out that the iron forms as a <b>liquid</b>.');});

var R={Zn:2,Mg:3,Cu:1},OX=['Zinc oxide','Magnesium oxide','Copper oxide'],OXM=['Zn','Mg','Cu'],ME=['Zn','Mg','Cu'],N={Zn:'Zinc',Mg:'Magnesium',Cu:'Copper'};
var EQ={'Mg|Zn':'Mg + ZnO → MgO + Zn','Zn|Cu':'Zn + CuO → ZnO + Cu','Mg|Cu':'Mg + CuO → MgO + Cu'};
var t=document.getElementById('oxm-t'),h='<thead><tr><th>Heated with →</th>'+ME.map(function(m){return '<th>'+N[m]+'</th>';}).join('')+'</tr></thead><tbody>';
OX.forEach(function(o,i){h+='<tr><td><b>'+o+'</b></td>'+ME.map(function(m){return '<td><button class="tbtn" data-o="'+OXM[i]+'" data-m="'+m+'">?</button></td>';}).join('')+'</tr>';});
t.innerHTML=h+'</tbody>';
t.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var o=b.dataset.o,m=b.dataset.m,msg=document.getElementById('oxm-msg');
  if(o===m){b.parentNode.innerHTML='—';msg.innerHTML='Same metal: nothing to displace.';return;}
  if(R[m]>R[o]){b.parentNode.innerHTML='<b class="ok">Displacement</b>';msg.innerHTML=N[m]+' is more reactive than '+N[o].toLowerCase()+', so it takes the oxygen: <b>'+EQ[m+'|'+o]+'</b>.';}
  else{b.parentNode.innerHTML='No reaction';msg.innerHTML=N[m]+' is <b>less</b> reactive than '+N[o].toLowerCase()+', so it cannot take its oxygen.';}});
})();
