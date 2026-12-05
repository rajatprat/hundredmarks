(function(){
/* 4.10 */
var O=Lab('lab-oil','<b>Your turn:</b> both tubes have water with a layer of oil on top. Tube B also has soap. Shake them.');
O.onReset=function(){O.btn('wait').disabled=true;};
function drops(g,n){var d=[];for(var i=0;i<n;i++)d.push(O.dot(g,{cx:rand(0,0),cy:0,r:rand(2,4).toFixed(1)}));return d;}
var dA=[],dB=[],pos=[];
O.btn('shake').addEventListener('click',async function(){var my=O.tok;this.disabled=true;var A=O.$('oi-A'),B=O.$('oi-B');
  dA=drops(O.$('oi-da'),22);dB=drops(O.$('oi-db'),22);pos=[];for(var i=0;i<22;i++)pos.push([rand(5,33),rand(115,240)]);
  dA.forEach(function(d,i){d.setAttribute('cx',(201+pos[i][0]).toFixed(1));d.setAttribute('cy',pos[i][1].toFixed(1));});
  dB.forEach(function(d,i){d.setAttribute('cx',(401+pos[i][0]).toFixed(1));d.setAttribute('cy',pos[i][1].toFixed(1));});
  O.$('oi-la').setAttribute('opacity',0);O.$('oi-lb').setAttribute('opacity',0);
  if(!await O.tw(1500,function(t){var r=(8*Math.sin(t*60)).toFixed(1);A.setAttribute('transform','rotate('+r+' 220 150)');B.setAttribute('transform','rotate('+(-r)+' 420 150)');},my))return;
  A.removeAttribute('transform');B.removeAttribute('transform');O.$('oi-wa').setAttribute('fill','#eef0e4');O.$('oi-wb').setAttribute('fill','#eef0e4');
  O.btn('wait').disabled=false;O.say('Right after shaking, <b>both look cloudy</b>: the oil is broken into tiny droplets in both tubes. Now leave them undisturbed and watch.');});
O.btn('wait').addEventListener('click',async function(){var my=O.tok;this.disabled=true;var la=O.$('oi-la'),lb=O.$('oi-lb');
  var ok=await O.tw(6000,function(t){O.$('oi-clk').textContent='Time passing… '+Math.round(t*10)+' min';
    var ta=Math.min(1,t*3),tb=Math.max(0,(t-.6)/.4)*.35;
    dA.forEach(function(d,i){d.setAttribute('cy',(pos[i][1]-(pos[i][1]-102)*ease(ta)).toFixed(1));});
    dB.forEach(function(d,i){d.setAttribute('cy',(pos[i][1]-(pos[i][1]-102)*tb).toFixed(1));});
    la.setAttribute('opacity',ta.toFixed(2));O.$('oi-wa').setAttribute('fill',mix('#eef0e4','#dceaf7',ta));
    if(ta>=1)O.say('<b>Tube A has already separated</b>: the oil droplets rose and joined into a layer again. Tube B is still cloudy…');},my);
  if(!ok)return;O.$('oi-clk').textContent='After 10 minutes';
  O.say('<b>Tube A separated first, quickly.</b> In <b>tube B</b>, the oil stays spread out as tiny droplets for much longer: the soap has made an <b>emulsion</b>, which is exactly how it lifts oily dirt off clothes.');});

/* micelle */
var M=Lab('lab-mic','<b>Your turn:</b> an oily dirt droplet is stuck in water. Water alone can\'t remove it. Add soap.');
M.onReset=function(){M.btn('rinse').disabled=true;};
function soapMol(g){var s=M.el(g,'g',{});M.el(s,'line',{x1:0,y1:0,x2:34,y2:0,stroke:'#444441','stroke-width':3.5,'stroke-linecap':'round'});M.el(s,'circle',{cx:40,cy:0,r:7,fill:'#e24b4a'});return s;}
M.btn('add').addEventListener('click',async function(){var my=M.tok;this.disabled=true;var g=M.$('mi-soap'),N=16,mols=[],st=[];
  for(var i=0;i<N;i++){var m=soapMol(g),a=i*2*Math.PI/N,sx=rand(60,580),sy=rand(30,290);mols.push(m);st.push([sx,sy,rand(0,360),a]);}
  M.say('Soap molecules spread through the water…');
  var ok=await M.tw(3000,function(t){var e=ease(t);mols.forEach(function(m,i){var s=st[i],a=s[3],tx=320+Math.cos(a)*30,ty=160+Math.sin(a)*30,ang=a*180/Math.PI;
    var x=s[0]+(tx-s[0])*e,y=s[1]+(ty-s[1])*e,r=s[2]+(ang-s[2])*e;m.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+r.toFixed(1)+')');});},my);
  if(!ok)return;M.$('mi-ol').setAttribute('opacity',0);M.btn('rinse').disabled=false;
  M.say('<b>A micelle!</b> The soap tails (black) have dug <b>into the oil</b>; the ionic heads (red) face <b>outward into the water</b>. The oily dirt is now wrapped in a water-friendly coat.');});
M.btn('rinse').addEventListener('click',async function(){var my=M.tok;this.disabled=true;var g=M.$('mi-soap'),o=M.$('mi-oil'),ol=M.$('mi-ol');
  var ok=await M.tw(2000,function(t){var dx=(380*ease(t)).toFixed(0);g.setAttribute('transform','translate('+dx+' 0)');o.setAttribute('cx',320+ +dx);ol.setAttribute('x',320+ +dx);},my);
  if(!ok)return;M.say('<b>Rinsed away!</b> The whole micelle, dirt inside, is carried off by the water. Micelles don\'t clump together because their charged heads <b>repel</b> one another.');});

/* hard water */
var W='soft',C='soap',H=Lab('lab-hw','');
function setup(){H.$('hw-n').textContent=(W==='soft'?'Distilled water':'Hard water')+' + '+(C==='soap'?'soap':'detergent');H.$('hw-n2').textContent=W==='hard'?'contains Ca²⁺ and Mg²⁺ salts':'no dissolved salts';
  document.querySelectorAll('#hw-w1 button').forEach(function(b){b.classList.toggle('on',b.dataset.w===W);});document.querySelectorAll('#hw-c1 button').forEach(function(b){b.classList.toggle('on',b.dataset.c===C);});
  H.say('<b>Your turn:</b> choose the water and the cleaner, add five drops, then shake.');}
H.onReset=setup;setup();
document.querySelectorAll('#hw-w1 button').forEach(function(b){b.onclick=function(){W=b.dataset.w;H.reset();};});
document.querySelectorAll('#hw-c1 button').forEach(function(b){b.onclick=function(){C=b.dataset.c;H.reset();};});
H.btn('shake').addEventListener('click',async function(){var my=H.tok;this.disabled=true;var bad=W==='hard'&&C==='soap',f=H.$('hw-foam'),top=bad?140:70,bubs=[];
  for(var i=0;i<(bad?8:55);i++){var y=rand(top,150);bubs.push([H.dot(f,{cx:rand(286,354).toFixed(1),cy:150,r:rand(4,9).toFixed(1),opacity:0}),y]);}
  var ok=await H.tw(1800,function(t){bubs.forEach(function(b){b[0].setAttribute('cy',(150-(150-b[1])*ease(t)).toFixed(1));b[0].setAttribute('opacity',Math.min(1,t*2).toFixed(2));});
    if(bad){H.$('hw-scum').setAttribute('opacity',t.toFixed(2));H.$('hw-w').setAttribute('fill',mix('#dceaf7','#e8e6de',t));}},my);
  if(!ok)return;
  if(bad){H.sign('scum');H.$('hw-tag').textContent='little foam + scum';H.say('<b>Very little foam, and a white curdy solid (scum)!</b> The Ca<sup>2+</sup>/Mg<sup>2+</sup> ions in hard water reacted with the soap to form an insoluble precipitate. Soap is wasted. Now try <b>detergent</b> in hard water.');}
  else{H.sign('foam');H.$('hw-tag').textContent='lots of foam';H.say(C==='soap'?'<b>Lots of foam</b>, no scum: soap works well in distilled (soft) water. Now try soap in <b>hard water</b>.':W==='hard'?'<b>Lots of foam, no scum!</b> Detergents don\'t form insoluble precipitates with calcium and magnesium ions, so they work even in hard water.':'<b>Lots of foam.</b> Detergent works in soft water too. (So a detergent can\'t tell you whether water is hard!)');}});
})();
