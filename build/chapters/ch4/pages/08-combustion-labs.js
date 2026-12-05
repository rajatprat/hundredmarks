(function(){
/* Activity 4.3 */
var S=[{n:'Naphthalene',sooty:true,txt:'Naphthalene (moth balls) is an <b>unsaturated</b> compound with a lot of carbon. It burns with a <b>yellow flame and thick black smoke</b>, and the plate is coated with black <b>soot</b> (unburnt carbon).'},
       {n:'Camphor',sooty:true,txt:'Camphor also burns with a <b>yellow, smoky flame</b> and leaves <b>soot</b> on the plate: not all its carbon gets enough oxygen.'},
       {n:'Alcohol (ethanol)',sooty:false,txt:'Alcohol burns with a <b>clean, pale blue flame</b>. No smoke, and the plate stays clean: the burning is <b>complete</b>, giving only CO<sub>2</sub> and water.'}];
var cur=0,L=Lab('lab-burn','');
function setup(){var s=S[cur];L.$('bu-name').textContent=s.n;L.$('bu-sub').innerHTML=cur===2?'<ellipse cx="320" cy="238" rx="30" ry="6" fill="#dceaf7" stroke="#85b7eb"/>':'<ellipse cx="320" cy="238" rx="30" ry="7" fill="#f4f3ef" stroke="#b4b2a9"/><circle cx="310" cy="232" r="6" fill="#ffffff" stroke="#b4b2a9"/><circle cx="326" cy="230" r="7" fill="#ffffff" stroke="#b4b2a9"/>';
  document.querySelectorAll('#bu-pick button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===cur);});
  L.say('<b>Your turn:</b> '+s.n.toLowerCase()+' is on the spatula, under a metal plate. Set it on fire and watch the flame and the plate.');}
L.onReset=setup;setup();
document.querySelectorAll('#bu-pick button').forEach(function(b){b.onclick=function(){cur=+b.dataset.k;L.reset();};});
L.btn('burn').addEventListener('click',async function(){var my=L.tok,s=S[cur];this.disabled=true;
  var fire=L.$('bu-fire'),sm=L.$('bu-smoke'),soot=L.$('bu-soot'),last=0;
  if(!s.sooty){L.$('bu-f1').setAttribute('fill','#85b7eb');L.$('bu-f1').setAttribute('opacity','.75');L.$('bu-f2').setAttribute('fill','#378add');L.$('bu-f2').setAttribute('opacity','.6');L.$('bu-f1').setAttribute('d','M0 -80 Q28 -40 20 -10 Q0 6 -20 -10 Q-28 -40 0 -80 Z');}
  fire.setAttribute('opacity',1);L.sign('flame');L.$('bu-tag').textContent=s.sooty?'yellow, smoky flame':'clean blue flame';
  var ok=await L.tw(6000,function(t){
    if(s.sooty&&t-last>.012){last=t;var c=L.dot(sm,{cx:(320+rand(-10,10)).toFixed(1),cy:130,r:rand(4,8).toFixed(1),opacity:.7});var dx=rand(-50,50);
      L.tw(900,function(u){c.setAttribute('cy',(130-62*u).toFixed(1));c.setAttribute('cx',(320+dx*u).toFixed(1));c.setAttribute('opacity',(.7*(1-u)).toFixed(2));},my).then(function(){c.remove();});
      if(t>.15)L.sign('smoke');}
    if(s.sooty){soot.setAttribute('opacity',Math.min(1,t*1.3).toFixed(2));if(t>.4)L.sign('soot');}
  },my);
  if(!ok)return;L.say(s.txt);});

/* Activity 4.4 */
var B=Lab('lab-bun',''),air=document.getElementById('bn-air'),vessel=false,blk=0,sm=null;
function fl(h,w){return 'M0 '+(-h)+' Q'+w+' '+(-h*.45)+' '+(w*.65)+' -6 Q0 6 '+(-w*.65)+' -6 Q'+(-w)+' '+(-h*.45)+' 0 '+(-h)+' Z';}
function upd(){var a=+air.value/100,h=150-60*a,yel=mix('#f2a623','#378add',a),in2=mix('#fcde5a','#85b7eb',a);
  B.$('bn-f1').setAttribute('d',fl(h,26-6*a));B.$('bn-f1').setAttribute('fill',yel);B.$('bn-f1').setAttribute('opacity',(1-.3*a).toFixed(2));
  B.$('bn-f2').setAttribute('d',fl(h*.5,14));B.$('bn-f2').setAttribute('fill',in2);
  B.$('bn-hole').setAttribute('width',(2+10*a).toFixed(1));
  B.$('bn-lab').textContent=a<.35?'Yellow, sooty flame':a<.7?'Partly blue flame':'Blue, clean flame';
  B.$('bn-lab2').textContent=a<.35?'little air → incomplete burning':a<.7?'more air → less soot':'enough air → complete burning';
  B.$('bn-vessel').setAttribute('opacity',vessel?1:0);
  B.say(a<.35?'<b>Air hole closed:</b> not enough oxygen mixes with the gas. The flame is tall, <b>yellow and smoky</b>: incomplete combustion releases soot.'+(vessel?' Look, the vessel bottom is turning <b>black</b>!':' Try putting a vessel on top.'):a<.7?'Opening the air hole: the flame turns <b>bluer</b> and less smoky.':'<b>Air hole open:</b> plenty of oxygen. A short, <b>clean blue flame</b>: complete combustion, more heat, no soot. This is how a well-adjusted gas stove burns.');}
air.addEventListener('input',upd);
B.btn('vessel').addEventListener('click',function(){vessel=!vessel;this.textContent=vessel?'Remove the vessel':'Put a cooking vessel on top';upd();});
(function tick(){var a=+air.value/100;if(a<.35&&Math.random()<.5){var g=B.$('bn-smoke');if(g){var c=B.dot(g,{cx:(320+rand(-8,8)).toFixed(1),cy:(196-150+60*a).toFixed(0),r:rand(3,7).toFixed(1),opacity:.6}),y0=+c.getAttribute('cy'),dx=rand(-40,40),t0=performance.now();
  (function f(n){var u=Math.min(1,(n-t0)/900);c.setAttribute('cy',(y0-(vessel?Math.min(u*60,y0-84):u*60)).toFixed(1));c.setAttribute('cx',(320+dx*u).toFixed(1));c.setAttribute('opacity',(.6*(1-u)).toFixed(2));if(u<1)requestAnimationFrame(f);else c.remove();})(t0);}
  if(vessel){blk=Math.min(1,blk+.01);B.$('bn-black').setAttribute('opacity',blk.toFixed(2));}}
  setTimeout(tick,60);})();
upd();
})();
