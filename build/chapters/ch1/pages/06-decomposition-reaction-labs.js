(function(){
/* ---- heating lab (Activity 1.5 and 1.6) ---- */
var sub='fe';
var H=Lab('lab-heat','<b>Your turn:</b> the tube has light green ferrous sulphate crystals. Heat the tube. (You can switch to lead nitrate using the buttons.)');
function applySub(){
  var solid=H.$('ht-solid');
  if(sub==='fe'){solid.setAttribute('fill','#9ad08a');solid.setAttribute('stroke','#5f8f55');H.$('ht-l1').textContent='Ferrous sulphate';H.$('ht-l2').textContent='(green crystals)';
    H.say('<b>Your turn:</b> the tube has light green ferrous sulphate crystals. Heat the tube.');}
  else{solid.setAttribute('fill','#ffffff');solid.setAttribute('stroke','#9c9a92');H.$('ht-l1').textContent='Lead nitrate';H.$('ht-l2').textContent='(white powder)';
    H.say('<b>Your turn:</b> the tube has white lead nitrate powder. Heat the tube.');}
  H.btn('fe').classList.toggle('on',sub==='fe');H.btn('pb').classList.toggle('on',sub==='pb');
}
var heated=false;
H.onReset=function(){heated=false;applySub();};
H.btn('fe').addEventListener('click',function(){sub='fe';H.reset();});
H.btn('pb').addEventListener('click',function(){sub='pb';H.reset();});
applySub();
H.btn('heat').addEventListener('click',async function(){
  var my=H.tok;['heat','fe','pb'].forEach(function(a){H.btn(a).disabled=true;});
  var solid=H.$('ht-solid'),flame=H.$('ht-flame'),drops=H.$('ht-drops'),fumes=H.$('ht-fumes'),snd=H.$('ht-sound');
  flame.setAttribute('opacity',1);
  H.say('Heating…');
  var last=0,told=0;
  function puff(col){var c=H.dot(fumes,{cx:240,cy:121,r:4,fill:col,opacity:.75});var dx=rand(-70,-30),dy=rand(-90,-70);
    H.tw(1800,function(u){c.setAttribute('cx',(240+dx*u).toFixed(1));c.setAttribute('cy',(121+dy*u).toFixed(1));c.setAttribute('r',(4+10*u).toFixed(1));c.setAttribute('opacity',(.75*(1-u)).toFixed(2));},my).then(function(){c.remove();});}
  var ok=await H.tw(8000,function(t){
    if(sub==='fe'){
      if(t<.35){var e=t/.35;solid.setAttribute('fill',mix('#9ad08a','#ece9dc',e));drops.setAttribute('opacity',Math.min(1,e*1.5).toFixed(2));
        if(t>.15&&told<1){told=1;H.sign('colour');H.say('The crystals are <b>losing water</b>: see the tiny drops near the mouth of the tube? The green colour is fading to white.');}}
      else{var e2=Math.min(1,(t-.35)/.45);solid.setAttribute('fill',mix('#ece9dc','#8b2e16',e2));solid.setAttribute('stroke','#5a1d0d');
        if(t-last>.025){last=t;puff('#d9d6cc');}
        if(told<2){told=2;H.sign('gas');H.say('Now the solid is breaking down! <b>Gases</b> are coming out of the tube, and the solid is turning <b>reddish-brown</b>.');}}
    }else{
      snd.setAttribute('opacity',(t>.05&&t<.6)?(0.5+0.5*Math.sin(t*90)).toFixed(2):0);
      solid.setAttribute('fill',mix('#ffffff','#e7c84a',Math.min(1,t/.8)));
      if(t>.12&&t-last>.022){last=t;puff('#a0522d');}
      if(t>.15&&told<1){told=1;H.sign('gas');H.say('<b>Crackle, crackle!</b> Brown fumes are coming out of the tube.');}
      if(t>.5&&told<2){told=2;H.sign('colour');}
    }
  },my);
  if(!ok)return;
  flame.setAttribute('opacity',0);heated=true;
  if(sub==='fe'){H.$('ht-l1').textContent='Ferric oxide, Fe₂O₃';H.$('ht-l2').textContent='(reddish-brown solid)';
    H.say('<b>Done.</b> Green ferrous sulphate broke down into <b>reddish-brown ferric oxide</b> plus two gases, <b>sulphur dioxide and sulphur trioxide</b>. One reactant → three products: a <b>decomposition</b> reaction. Try the smell button.');}
  else{H.$('ht-l1').textContent='Lead oxide, PbO';H.$('ht-l2').textContent='(yellowish solid)';
    H.say('<b>Done.</b> Lead nitrate broke down into <b>lead oxide</b> (yellowish solid), brown <b>nitrogen dioxide</b> gas and <b>oxygen</b>. One reactant → three products: a <b>decomposition</b> reaction.');}
});
H.btn('smell').addEventListener('click',function(){
  if(!heated){H.say('Heat the tube first. There is nothing to smell yet.');return;}
  H.say(sub==='fe'?'You gently wave the air towards your nose: a sharp smell of <b>burning sulphur</b>. That comes from the sulphur dioxide and sulphur trioxide gases.':
    '<b>Stop! Do not smell this one.</b> The brown gas is nitrogen dioxide, which is poisonous. Just observe its brown colour from a distance.');
});

/* ---- electrolysis lab (Activity 1.7) ---- */
var E=Lab('lab-elec','<b>Your turn:</b> both test tubes are full of water. Switch on the current.');
var done=false;
function lockTests(){E.btn('tA').disabled=true;E.btn('tB').disabled=true;}
E.onReset=function(){done=false;lockTests();};lockTests();
E.btn('on').addEventListener('click',async function(){
  var my=E.tok;this.disabled=true;E.$('el-led').setAttribute('fill','#e24b4a');
  var gA=E.$('el-gA'),gB=E.$('el-gB'),bub=E.$('el-bub'),hA=0,hB=0,last=0;
  E.say('Current is flowing… watch both electrodes.');
  function bubble(x,top){var y0=rand(240,330),b=E.dot(bub,{cx:(x+rand(-3,3)).toFixed(1),cy:y0.toFixed(1),r:rand(1.5,3).toFixed(1)});
    E.tw(rand(700,1100),function(u){b.setAttribute('cy',(y0-(y0-top())*u).toFixed(1));},my).then(function(){b.remove();});}
  var ok=await E.tw(9000,function(t){
    hA=110*t;hB=55*t;gA.setAttribute('height',hA.toFixed(1));gB.setAttribute('height',hB.toFixed(1));
    if(t-last>.012){last=t;bubble(225,function(){return 80+hA;});if(Math.random()<.5)bubble(375,function(){return 80+hB;});}
    if(t>.15)E.sign('gas');
  },my);
  if(!ok)return;
  done=true;E.btn('tA').disabled=false;E.btn('tB').disabled=false;
  E.say('Look at the gas in the two tubes: tube A has about <b>double</b> the gas of tube B. Which gases are they? Test each one with a burning candle.');
});
async function test(which){
  var my=E.tok,c=E.$('el-candle'),cf=E.$('el-cf'),pop=E.$('el-pop');
  cf.setAttribute('transform','');cf.setAttribute('fill','#f2a623');pop.setAttribute('opacity',0);
  var x=which==='A'?272:422;c.setAttribute('transform','translate('+x+' 70)');c.setAttribute('opacity',1);
  if(!await E.wait(500,my))return;
  if(which==='A'){
    pop.setAttribute('x',which==='A'?246:396);pop.setAttribute('y',38);
    await E.tw(600,function(t){pop.setAttribute('opacity',(1-t*.3).toFixed(2));cf.setAttribute('transform','scale('+(1+1.2*Math.sin(t*Math.PI)).toFixed(2)+')');cf.setAttribute('fill',t<.5?'#85b7eb':'#f2a623');},my);
    ['el-nA','el-nA2','el-lA'].forEach(function(id){E.$(id).setAttribute('opacity',1);});
    E.say('<b>POP!</b> Gas A burns with a pop sound. That is the test for <b>hydrogen</b>. Tube A had double the volume, so <b>hydrogen is double</b>.');
  }else{
    await E.tw(900,function(t){cf.setAttribute('transform','scale('+(1+.9*t).toFixed(2)+')');cf.setAttribute('fill',mix('#f2a623','#fcde5a',t));},my);
    ['el-nB','el-lB'].forEach(function(id){E.$(id).setAttribute('opacity',1);});
    E.say('The candle flame becomes <b>bigger and brighter</b>. Gas B helps burning, so it is <b>oxygen</b>. Electricity broke water into hydrogen and oxygen: 2H<sub>2</sub>O → 2H<sub>2</sub> + O<sub>2</sub>.');
  }
}
E.btn('tA').addEventListener('click',function(){test('A');});
E.btn('tB').addEventListener('click',function(){test('B');});

/* ---- silver chloride lab (Activity 1.8) ---- */
var A=Lab('lab-agcl','<b>Your turn:</b> both dishes contain white silver chloride. Put dish 1 in sunlight. Dish 2 stays in the dark for comparison.');
A.btn('sun').addEventListener('click',async function(){
  var my=A.tok;this.disabled=true;A.$('ag-sun').setAttribute('opacity',1);A.$('ag-rays').setAttribute('opacity',1);
  A.say('Sunlight is falling on dish 1…');
  var ok=await A.tw(6000,function(t){A.$('ag-p1').setAttribute('fill',mix('#ffffff','#8d8c96',ease(t)));
    A.$('ag-l1').textContent=t<.95?'turning grey…':'grey';if(t>.3)A.sign('colour');},my);
  if(!ok)return;
  A.say('Dish 1 has turned <b>grey</b>, but dish 2, kept in the dark, is still <b>white</b>. So <b>light</b> caused the change: 2AgCl → 2Ag + Cl<sub>2</sub>. The grey colour is tiny particles of <b>silver metal</b>.');
});
})();
