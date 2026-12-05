(function(){
/* ---- conductivity ---- */
var SOL=[{n:'Dilute HCl',g:1,c:'#dceaf7',ions:['H⁺','Cl⁻'],m:'The bulb <b>glows brightly</b>. HCl gives H<sup>+</sup> and Cl<sup>−</sup> ions in water, and these carry the current.'},
 {n:'Dilute H₂SO₄',g:1,c:'#dceaf7',ions:['H⁺','SO₄²⁻'],m:'The bulb <b>glows brightly</b>. H<sub>2</sub>SO<sub>4</sub> gives H<sup>+</sup> and SO<sub>4</sub><sup>2−</sup> ions.'},
 {n:'Glucose solution',g:0,c:'#eef2f6',ions:[],m:'The bulb <b>does not glow</b>. Glucose contains hydrogen, but it does not form ions in water.'},
 {n:'Alcohol solution',g:0,c:'#eef2f6',ions:[],m:'The bulb <b>does not glow</b>. Alcohol has hydrogen too, but it gives no ions. So it is not an acid.'},
 {n:'NaOH solution',g:1,c:'#e3ecf4',ions:['Na⁺','OH⁻'],m:'The bulb <b>glows</b>. A base also gives ions in water: Na<sup>+</sup> and OH<sup>−</sup>.'},
 {n:'Acetic acid',g:.35,c:'#e3ecf4',ions:['H⁺','CH₃COO⁻'],m:'The bulb glows <b>dimly</b>. Acetic acid is a <b>weak acid</b>: it gives only a few ions.'},
 {n:'Distilled water',g:0,c:'#f1f6fb',ions:[],m:'The bulb <b>does not glow</b>. Pure water has almost no ions.'},
 {n:'Rain water',g:.2,c:'#e8eef4',ions:['H⁺'],m:'The bulb glows <b>very faintly</b>. Rain water has dissolved gases like CO<sub>2</sub> that form a few ions.'}];
var cur=0,on=false;
var L=Lab('lab-cond','');
var pick=document.getElementById('cd-pick');
SOL.forEach(function(s,i){var b=document.createElement('button');b.textContent=s.n;b.onclick=function(){cur=i;L.reset();};pick.appendChild(b);});
function setup(){var s=SOL[cur];L.$('cd-liq').setAttribute('fill',s.c);L.$('cd-name').textContent=s.n;on=false;
  pick.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i===cur);});
  var g=L.$('cd-ions');g.innerHTML='';s.ions.forEach(function(t,k){for(var j=0;j<(s.g>=1?4:s.g>0?1:0);j++){L.el(g,'text',{x:rand(236,364).toFixed(0),y:rand(228,292).toFixed(0),fill:k===0?'#b3261e':'#1d6fd6','data-v':'1'}).textContent=t;}});
  L.say('<b>Your turn:</b> the beaker has <b>'+s.n.toLowerCase()+'</b>. Switch on the current. (Pick another solution with the buttons.)');}
L.onReset=setup;setup();
L.btn('on').addEventListener('click',async function(){var my=L.tok,s=SOL[cur];this.disabled=true;
  L.$('cd-lever').setAttribute('x2',395);L.$('cd-lever').setAttribute('y2',47);
  var ions=L.svg.querySelectorAll('#cd-ions text');
  await L.tw(800,function(t){L.$('cd-glow').setAttribute('opacity',(s.g*t*.9).toFixed(2));L.$('cd-bulb').setAttribute('fill',mix('#f4f3ef','#fff4b0',s.g*t));
    ions.forEach(function(e,i){e.setAttribute('transform','translate('+(Math.sin(t*6+i)*6).toFixed(1)+' 0)');});},my);
  L.$('cd-res').textContent=s.g>=1?'Bulb glows: conducts':s.g>0?'Bulb glows dimly':'Bulb stays off';
  L.say(s.m);});

/* ---- dry vs wet litmus ---- */
var H=Lab('lab-hcl','<b>Your turn:</b> add concentrated sulphuric acid to the salt to make HCl gas, and let it flow over a dry and a wet blue litmus paper.');
H.btn('go').addEventListener('click',async function(){var my=H.tok;this.disabled=true;var gas=H.$('hc-gas'),last=0;
  H.say('NaCl + H<sub>2</sub>SO<sub>4</sub> → NaHSO<sub>4</sub> + HCl. The HCl gas is flowing over both papers…');
  var ok=await H.tw(5000,function(t){
    if(t-last>.02){last=t;var c=H.dot(gas,{cx:118,cy:80,r:4,opacity:.8});H.tw(2200,function(u){var x=u<.1?118:118+(440*(u-.1)/.9),y=u<.1?80-20*u*10:60+20*(u-.1);c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('opacity',(.8*(1-u)).toFixed(2));},my).then(function(){c.remove();});}
    if(t>.35)H.$('hc-wet').setAttribute('fill',mix('#4a7fd4','#e05a4f',Math.min(1,(t-.35)/.5)));},my);
  if(!ok)return;
  H.$('hc-d1').textContent='no change';H.$('hc-d2').textContent='turned red!';
  H.say('The <b>dry</b> paper stays blue, but the <b>wet</b> paper turns <b>red</b>. HCl acts as an acid only when <b>water</b> is present: HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>−</sup>.');});

/* ---- dilution ---- */
var D=Lab('lab-dil','<b>Try both ways</b>, but only in this virtual lab! On the left: water. On the right: concentrated acid.');
D.btn('safe').addEventListener('click',async function(){var my=D.tok;this.disabled=true;var s=D.$('dl-s1');s.setAttribute('opacity',1);
  var ok=await D.tw(3000,function(t){s.setAttribute('y2',(40+108*Math.min(1,t*4)).toFixed(1));D.$('dl-l').setAttribute('fill',mix('#dceaf7','#e6ecdd',t));D.$('dl-l').setAttribute('y',(150-12*t).toFixed(1));D.$('dl-l').setAttribute('height',(89+12*t).toFixed(1));},my);
  if(!ok)return;s.setAttribute('opacity',0);D.$('dl-ok').setAttribute('opacity',1);
  D.say('<b>Safe.</b> The acid entered a large amount of water slowly, so the heat spread out. The beaker got warm, but nothing splashed.');});
D.btn('bad').addEventListener('click',async function(){var my=D.tok;this.disabled=true;var s=D.$('dl-s2'),sp=D.$('dl-spl'),bm=D.$('dl-boom');s.setAttribute('opacity',1);
  if(!await D.tw(700,function(t){s.setAttribute('y2',(40+150*t).toFixed(1));},my))return;
  s.setAttribute('opacity',0);
  await D.tw(1200,function(t){sp.setAttribute('opacity',1);sp.setAttribute('transform','translate(0 '+(-40*Math.sin(t*Math.PI)).toFixed(1)+')');bm.setAttribute('opacity',(1-t*.3).toFixed(2));},my);
  D.say('<b>Dangerous!</b> The small amount of water heated up suddenly and boiled. Hot acid <b>splashed out</b>. This can cause serious burns and can even crack the glass. <b>Always add acid to water, never water to acid.</b>');});
})();
