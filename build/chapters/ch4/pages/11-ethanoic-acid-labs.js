(function(){
/* 4.7 */
var P=Lab('lab-ph','<b>Your turn:</b> both test tubes hold dilute acids. First dip blue litmus, then try universal indicator.');
P.onReset=function(){P.btn('lit').disabled=false;};
P.btn('lit').addEventListener('click',async function(){var my=P.tok;this.disabled=true;var a=P.$('ph-la'),b=P.$('ph-lb');
  [a,b].forEach(function(x){x.setAttribute('opacity',1);});
  if(!await P.tw(600,function(t){a.setAttribute('y',(70+90*t).toFixed(0));b.setAttribute('y',(70+90*t).toFixed(0));},my))return;
  if(!await P.tw(900,function(t){var c=mix('#378add','#e24b4a',t);a.setAttribute('fill',c);b.setAttribute('fill',c);},my))return;
  P.say('<b>Both turned blue litmus red.</b> Litmus only tells us "acid or not", so both are acids. It can\'t say which is stronger. Now try universal indicator.');});
P.btn('ui').addEventListener('click',async function(){var my=P.tok;this.disabled=true;var a=P.$('ph-a'),b=P.$('ph-b');
  if(!await P.tw(1200,function(t){a.setAttribute('fill',mix('#f4f6fb','#f28c28',t));b.setAttribute('fill',mix('#f4f6fb','#d7261e',t));},my))return;
  P.$('ph-va').textContent='pH ≈ 3';P.$('ph-vb').textContent='pH ≈ 1';
  P.say('<b>Not equally strong!</b> HCl turns the indicator <b>red (pH ≈ 1)</b>: it is fully ionised, a strong acid. Acetic acid turns it <b>orange (pH ≈ 3)</b>: it is only partly ionised, a <b>weak acid</b>.');});

/* 4.8 */
var E=Lab('lab-es','<b>Your turn:</b> the test tube has 1 mL ethanol + 1 mL glacial acetic acid + a few drops of conc. H<sub>2</sub>SO<sub>4</sub>. Warm it in the water bath.');
E.onReset=function(){E.btn('pour').disabled=true;};
E.btn('warm').addEventListener('click',async function(){var my=E.tok;this.disabled=true;E.$('es-fire').setAttribute('opacity',1);
  if(!await E.tw(3500,function(t){E.$('es-time').textContent='Warming… '+Math.round(t*5)+' min';E.$('es-liq').setAttribute('fill',mix('#f4f6fb','#fbf3dc',t));},my))return;
  E.$('es-fire').setAttribute('opacity',0);E.btn('pour').disabled=false;E.$('es-time').textContent='5 minutes done';
  E.say('Warmed for five minutes. An ester has formed, but the sharp smell of the acid hides it. Pour it into water to smell it properly.');});
E.btn('pour').addEventListener('click',async function(){var my=E.tok;this.disabled=true;var tb=E.$('es-tube');
  if(!await E.tw(1200,function(t){tb.setAttribute('transform','translate('+(290*ease(Math.min(1,t*1.4))).toFixed(0)+' '+(-40*Math.sin(Math.PI*Math.min(1,t*1.4))).toFixed(0)+') rotate('+(110*Math.max(0,t-.5)*2).toFixed(0)+' 210 150)');},my))return;
  tb.setAttribute('opacity',0);E.$('es-bk').setAttribute('fill','#efe8f2');E.$('es-smell').setAttribute('opacity',1);E.$('es-note').textContent='sweet, fruity smell!';E.sign('smell');
  E.say('<b>A sweet, fruity smell!</b> That\'s the <b>ester</b>, ethyl ethanoate: CH<sub>3</sub>COOH + CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub> + H<sub>2</sub>O. Esters like this are used in perfumes and flavours.');});

/* 4.9 */
var cur='A',L=Lab('lab-co3','');
function intro(){L.$('c3-a').textContent=cur==='A'?'Sodium carbonate':'Sodium hydrogencarbonate';L.btn('sA').classList.toggle('on',cur==='A');L.btn('sB').classList.toggle('on',cur==='B');
  L.say('<b>Your turn:</b> the first tube has '+(cur==='A'?'sodium carbonate':'sodium hydrogencarbonate')+'. The second has clear lime water. Add dilute ethanoic acid.');}
L.onReset=intro;intro();
L.btn('sA').addEventListener('click',function(){cur='A';L.reset();});L.btn('sB').addEventListener('click',function(){cur='B';L.reset();});
L.btn('acid').addEventListener('click',async function(){var my=L.tok;this.disabled=true;L.btn('sA').disabled=true;L.btn('sB').disabled=true;
  var fz=L.$('c3-fizz'),lb=L.$('c3-lbub'),pw=L.$('c3-pow'),lime=L.$('c3-lime'),last=0;L.$('c3-acid').setAttribute('opacity',1);L.sign('gas');
  L.say('<b>Fizz!</b> Gas bubbles rise and pass into the lime water…');
  var ok=await L.tw(6000,function(t){if(t-last>.01){last=t;var b=L.dot(fz,{cx:rand(146,174).toFixed(1),cy:255,r:rand(1.5,3).toFixed(1)});L.tw(700,function(u){b.setAttribute('cy',(255-85*u).toFixed(1));},my).then(function(){b.remove();});
      if(Math.random()<.6){var c=L.dot(lb,{cx:rand(394,406).toFixed(1),cy:250,r:rand(1.5,3).toFixed(1)});L.tw(900,function(u){c.setAttribute('cy',(250-108*u).toFixed(1));},my).then(function(){c.remove();});}}
    pw.setAttribute('opacity',(1-t).toFixed(2));lime.setAttribute('fill',mix('#d6e8f8','#f2f0e8',ease(t)));if(t>.5)L.sign('milky');},my);
  if(!ok)return;L.$('c3-b').textContent='Lime water (milky!)';
  L.say('Lime water turned <b>milky</b>, so the gas is <b>carbon dioxide</b>. '+(cur==='A'?'2CH<sub>3</sub>COOH + Na<sub>2</sub>CO<sub>3</sub> → 2CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub>.':'CH<sub>3</sub>COOH + NaHCO<sub>3</sub> → CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub>.')+' Try the other salt too.');});
})();
