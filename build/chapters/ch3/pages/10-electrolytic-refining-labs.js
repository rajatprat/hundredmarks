(function(){
var L=Lab('lab-ref','<b>Your turn:</b> impure copper anode on the left, a thin pure copper cathode on the right. Switch on the current.');
L.btn('on').addEventListener('click',async function(){var my=L.tok;this.disabled=true;var ions=L.$('rf-ions'),mud=L.$('rf-mud'),last=0,lastM=0,imp=L.svg.querySelectorAll('#rf-imp circle');
  L.say('Current is flowing… copper ions (Cu²⁺) travel from the anode to the cathode.');
  var ok=await L.tw(8000,function(t){var an=L.$('rf-an'),ca=L.$('rf-ca');
    an.setAttribute('width',(60-36*t).toFixed(1));an.setAttribute('x',(190+18*t).toFixed(1));ca.setAttribute('width',(8+30*t).toFixed(1));
    if(t-last>.02){last=t;var y=rand(130,250),e=L.el(ions,'text',{x:250,y:y.toFixed(0)});e.textContent='Cu²⁺';
      L.tw(1400,function(u){e.setAttribute('x',(250+150*u).toFixed(1));e.setAttribute('opacity',(u<.85?1:(1-u)/.15).toFixed(2));},my).then(function(){e.remove();});}
    if(t-lastM>.1&&imp.length){lastM=t;var k=Math.floor(t*10)%imp.length,c=imp[k];if(c.getAttribute('opacity')!=='0'){c.setAttribute('opacity',0);L.dot(mud,{cx:rand(190,250).toFixed(1),cy:rand(258,266).toFixed(1),r:3.5});}}
    if(t>.3)L.$('rf-mudl').setAttribute('opacity',1);},my);
  if(!ok)return;
  L.say('The <b>anode got thinner</b> and the <b>cathode got thicker</b> with pure copper. The insoluble impurities fell to the bottom as <b>anode mud</b>. Pure copper has moved from the anode to the cathode.');});
})();
