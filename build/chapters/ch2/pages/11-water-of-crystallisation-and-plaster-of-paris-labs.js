(function(){
var L=Lab('lab-cus','<b>Your turn:</b> the boiling tube has blue copper sulphate crystals. Heat them.');
L.btn('water').disabled=true;L.onReset=function(){L.btn('water').disabled=true;};
L.btn('heat').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var s=L.$('cs-solid'),d=L.$('cs-drops'),f=L.$('cs-flame');f.setAttribute('opacity',1);L.say('Heating…');
  var ok=await L.tw(6000,function(t){var e=ease(t);s.setAttribute('fill',mix('#2f7fd4','#f4f3ef',e));s.setAttribute('stroke',mix('#1b4f8f','#b4b2a9',e));
    d.setAttribute('opacity',Math.min(1,t*1.8).toFixed(2));if(t>.2)L.$('cs-wl').setAttribute('opacity',1);if(t>.4)L.sign('colour');},my);
  if(!ok)return;f.setAttribute('opacity',0);
  L.$('cs-l1').textContent='Copper sulphate';L.$('cs-l2').textContent='CuSO₄ (white)';L.btn('water').disabled=false;
  L.say('The blue crystals turned <b>white</b>, and <b>water droplets</b> collected near the mouth of the tube. The crystals lost their <b>water of crystallisation</b>: CuSO<sub>4</sub>·5H<sub>2</sub>O → CuSO<sub>4</sub> + 5H<sub>2</sub>O. Now let it cool and add a few drops of water.');});
L.btn('water').addEventListener('click',async function(){var my=L.tok;this.disabled=true;var w=L.$('cs-wd'),s=L.$('cs-solid');
  for(var i=0;i<3;i++){w.setAttribute('opacity',1);if(!await L.tw(400,function(t){w.setAttribute('cx',(380-60*t).toFixed(1));w.setAttribute('cy',(60+180*t*t).toFixed(1));},my))return;w.setAttribute('opacity',0);}
  var ok=await L.tw(1500,function(t){s.setAttribute('fill',mix('#f4f3ef','#2f7fd4',ease(t)));s.setAttribute('stroke',mix('#b4b2a9','#1b4f8f',t));},my);
  if(!ok)return;L.$('cs-l1').textContent='Copper sulphate again';L.$('cs-l2').textContent='CuSO₄·5H₂O (blue)';L.sign('temp');
  L.say('<b>The blue colour is back!</b> The white copper sulphate took the water back into its crystals. (The tube also gets warm: this step gives out heat.)');});

/* POP setting */
var m=document.getElementById('pop-m'),dots=document.getElementById('pop-dots'),st=document.getElementById('pop-st'),tm=document.getElementById('pop-tm'),msg=document.getElementById('pop-msg'),go=document.getElementById('pop-go'),anim=0;
function reset(){anim++;m.setAttribute('fill','#fbfaf6');m.setAttribute('stroke','#d3d1c7');dots.setAttribute('opacity',1);st.textContent='White powder (Plaster of Paris)';tm.textContent='';msg.innerHTML='Plaster of Paris is a soft white powder.';go.disabled=false;}
go.onclick=function(){var my=++anim,t0=performance.now();go.disabled=true;
  (function f(n){if(my!==anim)return;var t=Math.min(1,(n-t0)/6000);
    dots.setAttribute('opacity',Math.max(0,1-t*4).toFixed(2));
    m.setAttribute('fill',t<.25?mix('#fbfaf6','#e8eef2',t*4):mix('#e8eef2','#f4f2ec',(t-.25)/.75));m.setAttribute('stroke',t<.5?'#c9d4de':mix('#c9d4de','#888780',(t-.5)*2));
    tm.textContent=Math.round(t*30)+' min';
    if(t<.25){st.textContent='Mixing with water…';}else if(t<.7){st.textContent='Soft paste: can be shaped';msg.innerHTML='It is a smooth <b>paste</b> now. This is when doctors wrap it around a broken arm.';}
    else{st.textContent='Hard solid mass (gypsum)';msg.innerHTML='<b>It has set hard!</b> Plaster of Paris took up water and turned back into <b>gypsum</b>: CaSO<sub>4</sub>·½H<sub>2</sub>O + 1½H<sub>2</sub>O → CaSO<sub>4</sub>·2H<sub>2</sub>O. This is also why POP must be kept away from moisture.';}
    if(t<1)requestAnimationFrame(f);})(t0);};
document.getElementById('pop-reset').onclick=reset;reset();
})();
