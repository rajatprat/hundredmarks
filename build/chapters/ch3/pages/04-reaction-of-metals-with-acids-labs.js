(function(){
var M=[['Mg','Magnesium','#9c9a92',1,36],['Al','Aluminium','#c4ccd2',.7,32],['Zn','Zinc','#8f9aa5',.45,29],['Fe','Iron','#6b6b6b',.22,27],['Cu','Copper','#c8723a',0,25]];
var g=document.getElementById('ra-tubes'),h='';
M.forEach(function(m,i){var x=80+i*120;
  h+='<path d="M'+(x-21)+' 120 H'+(x+21)+' V230 A21 21 0 0 1 '+(x-21)+' 230 Z" fill="#dceaf7"/>'+
  '<rect id="ra-m'+i+'" x="'+(x-12)+'" y="40" width="24" height="10" rx="2" fill="'+m[2]+'"/>'+
  '<g id="ra-b'+i+'" fill="none" stroke="#1d6fd6" stroke-width="1.1"></g>'+
  '<path d="M'+(x-22)+' 50 V230 A22 22 0 0 0 '+(x+22)+' 230 V50" fill="none" stroke="#888780" stroke-width="2"/>'+
  '<rect x="'+(x+8)+'" y="30" width="7" height="200" rx="3.5" fill="#fff" stroke="#888780"/><rect id="ra-t'+i+'" x="'+(x+10)+'" y="190" width="3" height="36" fill="#e24b4a"/><circle cx="'+(x+11.5)+'" cy="230" r="5" fill="#e24b4a"/>'+
  '<text x="'+x+'" y="276" text-anchor="middle" font-weight="800">'+m[1]+'</text><text id="ra-d'+i+'" x="'+x+'" y="294" text-anchor="middle" font-size="13" fill="#5b6272">25 °C</text>';});
g.innerHTML=h;
var L=Lab('lab-race','<b>Your turn:</b> five test tubes of dilute HCl, each with a thermometer. Drop in the metals and compare.');
L.btn('go').addEventListener('click',async function(){var my=L.tok;this.disabled=true;var last=[0,0,0,0,0];
  if(!await L.tw(600,function(t){M.forEach(function(m,i){L.$('ra-m'+i).setAttribute('y',(40+190*t*t).toFixed(1));});},my))return;
  L.say('Watch the bubbles and the thermometers…');
  var ok=await L.tw(7000,function(t){M.forEach(function(m,i){var x=80+i*120;
    if(m[3]>0&&t-last[i]>.012/m[3]){last[i]=t;var b=L.dot(L.$('ra-b'+i),{cx:(x+rand(-14,4)).toFixed(1),cy:225,r:rand(1.4,2.8).toFixed(1)});L.tw(700,function(u){b.setAttribute('cy',(225-100*u).toFixed(1));},my).then(function(){b.remove();});}
    var T=25+(m[4]-25)*ease(t),top=190-(T-25)*6;L.$('ra-t'+i).setAttribute('y',top.toFixed(1));L.$('ra-t'+i).setAttribute('height',(226-top).toFixed(1));L.$('ra-d'+i).textContent=Math.round(T)+' °C';});},my);
  if(!ok)return;
  L.say('<b>Magnesium</b> bubbled fastest and got hottest (about 36 °C), then <b>aluminium, zinc</b> and <b>iron</b>. <b>Copper</b>: no bubbles, no temperature change. Reactivity: <b>Mg &gt; Al &gt; Zn &gt; Fe</b>, and Cu does not react. <i>(Temperatures are sample readings.)</i>');});
})();
