(function(){
var L=Lab('lab-cao','<b>Your turn:</b> there are white lumps of quick lime (calcium oxide) in the beaker. Add water slowly.');
var added=false,hot=0;
var touch=L.btn('touch');touch.disabled=true;
L.onReset=function(){added=false;hot=0;touch.disabled=true;};
L.btn('water').addEventListener('click',async function(){
  var my=L.tok;L.btn('water').disabled=true;
  var liq=L.$('cao-liq'),st=L.$('cao-stream'),lumps=L.$('cao-lumps'),steam=L.$('cao-steam'),merc=L.$('cao-merc'),temp=L.$('cao-temp'),hiss=L.$('cao-hiss');
  st.setAttribute('opacity',1);L.say('Adding water slowly…');
  if(!await L.tw(1600,function(t){var lv=310-70*t;liq.setAttribute('y',lv);liq.setAttribute('height',310-lv);st.setAttribute('y2',lv);},my))return;
  st.setAttribute('opacity',0);added=true;touch.disabled=false;
  L.say('<b>Hiss!</b> The quick lime reacts strongly with the water. Watch the thermometer…');
  var ok=await L.tw(6000,function(t){
    var e=ease(t);
    hiss.setAttribute('opacity',t<.85?(0.6+0.4*Math.sin(t*40)).toFixed(2):(1-(t-.85)/.15).toFixed(2));
    steam.setAttribute('opacity',(Math.min(1,t*3)*(0.55+0.3*Math.sin(t*20))).toFixed(2));
    steam.setAttribute('transform','translate(0 '+(-8*Math.sin(t*12)).toFixed(1)+')');
    lumps.setAttribute('opacity',(1-e).toFixed(2));
    liq.setAttribute('fill',mix('#cfe3f6','#f3f1ea',e));
    var top=250-170*e;merc.setAttribute('y',top.toFixed(1));merc.setAttribute('height',(290-top).toFixed(1));
    hot=e;temp.textContent=Math.round(25+55*e)+' °C';
    if(t>.25)L.sign('temp');
  },my);
  if(!ok)return;
  hiss.setAttribute('opacity',0);
  L.$('cao-lbl').textContent='Calcium hydroxide';L.$('cao-lbl2').textContent='(slaked lime, milky)';
  L.say('The lumps have turned into a milky liquid: <b>calcium hydroxide (slaked lime)</b>. The temperature shot up, so a <b>lot of heat</b> was given out. Now touch the beaker.');
});
touch.addEventListener('click',function(){
  if(!added)return;L.$('cao-heat').setAttribute('opacity',1);
  L.say(hot>.5?'<b>Ouch, very hot!</b> Calcium oxide + water → calcium hydroxide + <b>heat</b>. Only <b>one product</b> formed from two reactants, so this is a <b>combination reaction</b>.':'It is getting warm… wait a few seconds.');
});

var day=document.getElementById('wall-day'),lbl=document.getElementById('wall-lbl'),msg=document.getElementById('wall-msg');
function wall(){var d=+day.value,t=d/3;
  lbl.textContent='Day '+(d<1?0:d<2?1:d<3?2:3);
  document.getElementById('wall-rect').setAttribute('fill',mix('#e3e0d6','#fdfdfb',t));
  document.getElementById('wall-wet').setAttribute('opacity',Math.max(0,1-t*2.2).toFixed(2));
  document.getElementById('wall-shine').setAttribute('opacity',Math.max(0,(t-.5)*2*.85).toFixed(2));
  msg.innerHTML=d<0.5?'<b>Just painted.</b> The wall is wet and dull. It is coated with calcium hydroxide, Ca(OH)<sub>2</sub>.':
    d<2.5?'<b>Drying…</b> Calcium hydroxide is slowly reacting with carbon dioxide in the air: Ca(OH)<sub>2</sub> + CO<sub>2</sub> → CaCO<sub>3</sub> + H<sub>2</sub>O':
    '<b>Shiny!</b> A thin layer of calcium carbonate (CaCO<sub>3</sub>, the same chemical as marble) now covers the wall.';}
day.addEventListener('input',wall);wall();
})();
