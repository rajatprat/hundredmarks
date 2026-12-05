(function(){
/* NaOH amount = 8 drop-units; each HCl drop removes 1, each NaOH drop adds 1 */
var L=Lab('lab-neu','<b>Your turn:</b> the test tube has colourless sodium hydroxide (NaOH) solution. First add phenolphthalein.');
var base=8,php=false,drops=0,busy=false;
function lock(){L.btn('hcl').disabled=!php;L.btn('naoh').disabled=!php;}
L.onReset=function(){base=8;php=false;drops=0;busy=false;lock();};lock();
function colour(){var liq=L.$('nu-liq');
  if(!php){liq.setAttribute('fill','#e6f1fb');return;}
  liq.setAttribute('fill',base>0?mix('#f7c6df','#e85fa8',Math.min(1,base/8)):'#e6f1fb');
  L.$('nu-state').textContent=base>0?'Still basic (pink)':base===0?'Neutral (colourless)':'Acidic (colourless)';}
async function drop(col,my){var b=L.$('nu-ball');b.setAttribute('fill',col);b.setAttribute('opacity',1);
  await L.tw(300,function(t){b.setAttribute('cy',(108+50*t*t).toFixed(1));},my);b.setAttribute('opacity',0);b.setAttribute('cy',108);}
L.btn('php').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  await drop('#f4f8fc',my);await drop('#f4f8fc',my);php=true;lock();colour();
  L.$('nu-lbl').textContent='NaOH + phenolphthalein';
  L.say('The solution turned <b>pink</b>: phenolphthalein shows the solution is <b>basic</b>. Now add hydrochloric acid one drop at a time and watch carefully.');});
L.btn('hcl').addEventListener('click',async function(){if(busy)return;busy=true;var my=L.tok;
  await drop('#e6f1fb',my);if(my!==L.tok)return;busy=false;base--;drops++;L.$('nu-n').textContent=drops;colour();
  L.say(base>1?'The pink is getting <b>lighter</b>. The acid is using up the base. Keep going…':
    base===1?'Very pale pink now. Almost all the base is used up…':
    base===0?'<b>The pink has disappeared!</b> All the NaOH has been neutralised by the HCl: NaOH + HCl → NaCl + H<sub>2</sub>O. The solution is now neutral. Now try adding a drop of NaOH.':
    'Still colourless. There is now extra acid, and phenolphthalein stays colourless in acid too.');});
L.btn('naoh').addEventListener('click',async function(){if(busy)return;busy=true;var my=L.tok;
  await drop('#e6f1fb',my);if(my!==L.tok)return;busy=false;base++;colour();
  L.say(base>0?'<b>The pink is back!</b> The new drops of NaOH have nothing left to neutralise them, so the solution is basic again.':'Still colourless. The extra acid neutralised that drop of base. Add another.');});

/* ---- copper oxide ---- */
var C=Lab('lab-cuo','<b>Your turn:</b> the beaker has black copper oxide powder. Add dilute hydrochloric acid slowly while stirring.');
C.btn('add').addEventListener('click',async function(){var my=C.tok;this.disabled=true;
  var liq=C.$('cx-liq'),pw=C.$('cx-pow'),rod=C.$('cx-rod');rod.setAttribute('opacity',1);
  if(!await C.tw(1500,function(t){var y=250-110*t;liq.setAttribute('y',y);liq.setAttribute('height',250-y);},my))return;
  C.say('Stirring…');
  var ok=await C.tw(5500,function(t){var e=ease(t);rod.setAttribute('x2',(330+18*Math.sin(t*30)).toFixed(1));
    pw.setAttribute('opacity',(1-e).toFixed(2));liq.setAttribute('fill',mix('#dceaf7','#3fa89a',e));if(t>.3)C.sign('colour');if(t>.6)C.sign('state');},my);
  if(!ok)return;rod.setAttribute('opacity',0);
  C.$('cx-lbl').textContent='Copper(II) chloride solution (blue-green)';
  C.say('The black powder has <b>dissolved</b> and the solution is <b>blue-green</b>. Copper(II) chloride formed: CuO + 2HCl → CuCl<sub>2</sub> + H<sub>2</sub>O. A metal oxide + an acid gave a <b>salt + water</b>, just like a base would.');});
})();
