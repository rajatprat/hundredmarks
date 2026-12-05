(function(){
/* Activity 4.5 */
var NEED=5,n=0,L=Lab('lab-ox','');
function setup(){n=0;L.say('<b>Your turn:</b> warm ethanol is in the test tube. Add purple alkaline KMnO<sub>4</sub> one drop at a time and watch the colour.');}
L.onReset=setup;setup();
L.btn('drop').addEventListener('click',async function(){var my=L.tok,b=this;b.disabled=true;var d=L.$('ox-drop'),liq=L.$('ox-liq');
  d.setAttribute('opacity',1);if(!await L.tw(500,function(t){d.setAttribute('cy',(62+88*t*t).toFixed(1));},my))return;d.setAttribute('opacity',0);d.setAttribute('cy',62);
  n++;L.$('ox-cnt').textContent='Drops added: '+n;
  if(n<=NEED){liq.setAttribute('fill','#c9a3d6');
    if(!await L.tw(900,function(t){liq.setAttribute('fill',mix('#c9a3d6','#f4f6fb',t));},my))return;L.sign('dec');
    L.$('ox-st').textContent=n<NEED?'Ethanol being oxidised…':'All ethanol oxidised';
    L.say(n<NEED?'The purple colour <b>disappeared</b>! The permanganate was <b>used up</b> oxidising some ethanol into ethanoic acid. Add another drop.':'Colour disappeared again, but this time all the ethanol has now been turned into <b>ethanoic acid</b>. What will the next drop do?');}
  else{var c=mix('#f4f6fb','#8e3fa3',Math.min(1,.35+(n-NEED)*.2));liq.setAttribute('fill',c);L.sign('stay');L.$('ox-st').textContent='Excess KMnO₄: purple stays';
    L.say('<b>The purple colour stays now.</b> No ethanol is left to oxidise, so the extra permanganate has nothing to react with. CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>3</sub>COOH (oxidation).');}
  b.disabled=false;});

/* hydrogenation */
var hg=document.getElementById('hy-g'),done=false;
function eth(){var r=chainSVG({n:2,bonds:[2]});hg.innerHTML='<g transform="translate(200 0)">'+r.svg+'</g><g id="hy-h2" font-family="Nunito, sans-serif" font-weight="800" font-size="20"><text x="480" y="60" fill="#9c9a92">H–H</text></g><text x="480" y="100" font-family="Nunito, sans-serif" font-size="13" fill="#5b6272">Ni catalyst</text>';}
eth();
document.getElementById('hy-go').onclick=function(){var btn=this;if(done){done=false;eth();btn.textContent='Add H₂ (nickel catalyst)';document.getElementById('hy-msg').innerHTML='Ethene, CH<sub>2</sub>=CH<sub>2</sub>: unsaturated, with one double bond.';return;}
  btn.disabled=true;var h=document.getElementById('hy-h2'),t0=performance.now();
  (function f(nw){var t=Math.min(1,(nw-t0)/900);h.setAttribute('transform','translate('+(-200*ease(t)).toFixed(0)+' 0)');h.setAttribute('opacity',(1-t*.8).toFixed(2));if(t<1)requestAnimationFrame(f);else{
    var r=chainSVG({n:2});hg.innerHTML='<g transform="translate(220 0)">'+r.svg+'</g>';done=true;btn.disabled=false;btn.textContent='↺ Back to ethene';
    document.getElementById('hy-msg').innerHTML='<b>Ethane, CH<sub>3</sub>–CH<sub>3</sub>.</b> The double bond opened up and one H added to each carbon. Now only single bonds: <b>saturated</b>.';}})(t0);};

/* bromine water */
var B=Lab('lab-br','<b>Your turn:</b> tube 1 has vegetable oil (unsaturated), tube 2 has hexane (saturated). Add orange bromine water to both.');
B.btn('add').addEventListener('click',async function(){var my=B.tok;this.disabled=true;var a=B.$('br-a'),b=B.$('br-b');
  if(!await B.tw(600,function(t){a.setAttribute('fill',mix('#fbf6dc','#e8862a',t));b.setAttribute('fill',mix('#f4f6fb','#e8862a',t));},my))return;
  B.say('Both turned orange. Shake and watch…');if(!await B.wait(700,my))return;
  if(!await B.tw(2200,function(t){a.setAttribute('fill',mix('#e8862a','#fbf6dc',t));},my))return;
  B.say('<b>Vegetable oil decolourised the bromine water</b>: bromine <b>added</b> across its C=C double bonds. <b>Hexane stayed orange</b>: it has only single bonds, so no addition can happen. Decolourising = unsaturated.');});

/* substitution */
var SB=['CH₄','CH₃Cl','CH₂Cl₂','CHCl₃','CCl₄'],NM=['methane','chloromethane','dichloromethane','trichloromethane (chloroform)','tetrachloromethane'],k=0,sun=false,sg=document.getElementById('sb-g');
function drawM(){var pos=[[320,40],[400,100],[320,160],[240,100]],s='<line x1="320" y1="100" x2="320" y2="56" stroke="#5b6272" stroke-width="2.4"/><line x1="320" y1="100" x2="384" y2="100" stroke="#5b6272" stroke-width="2.4"/><line x1="320" y1="100" x2="320" y2="144" stroke="#5b6272" stroke-width="2.4"/><line x1="320" y1="100" x2="256" y2="100" stroke="#5b6272" stroke-width="2.4"/>';
  s+='<circle cx="320" cy="100" r="16" fill="#fff"/><text x="320" y="107" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="#444441">C</text>';
  pos.forEach(function(p,i){var cl=i<k;s+='<text x="'+p[0]+'" y="'+(p[1]+7)+'" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="'+(cl?'#4f9e3a':'#9c9a92')+'">'+(cl?'Cl':'H')+'</text>';});
  s+=sun?'<g transform="translate(560 50)"><circle r="20" fill="#fcde5a"/><g stroke="#f2a623" stroke-width="3">'+[0,1,2,3,4,5,6,7].map(function(i){var a=i*Math.PI/4;return '<line x1="'+(26*Math.cos(a)).toFixed(1)+'" y1="'+(26*Math.sin(a)).toFixed(1)+'" x2="'+(36*Math.cos(a)).toFixed(1)+'" y2="'+(36*Math.sin(a)).toFixed(1)+'"/>';}).join('')+'</g></g>':'';
  s+='<text x="60" y="190" font-family="Nunito, sans-serif" font-weight="800" font-size="16" fill="#1f2430">'+SB[k]+'  '+NM[k]+'</text>';sg.innerHTML=s;}
drawM();
document.getElementById('sb-sun').onclick=function(){sun=!sun;this.textContent='☀ Sunlight: '+(sun?'ON':'OFF');drawM();};
document.getElementById('sb-r').onclick=function(){k=0;drawM();document.getElementById('sb-msg').innerHTML='Methane, CH<sub>4</sub>. Chlorine is ready. Is the sun shining?';};
document.getElementById('sb-go').onclick=function(){var m=document.getElementById('sb-msg');
  if(!sun){m.innerHTML='<b>Nothing happens.</b> Saturated hydrocarbons are fairly unreactive. Chlorine needs <b>sunlight</b> to react. Switch the sunlight on.';return;}
  if(k>=4){m.innerHTML='All four hydrogens have been replaced: CCl<sub>4</sub>. Nothing left to substitute.';return;}
  k++;drawM();m.innerHTML=(k===1?'<b>CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl.</b> A chlorine atom <b>took the place</b> of one hydrogen; the hydrogen left as HCl.':'Another Cl replaced another H: '+SB[k-1]+' + Cl₂ → '+SB[k]+' + HCl.')+' Click again to replace the next one.';};
})();
