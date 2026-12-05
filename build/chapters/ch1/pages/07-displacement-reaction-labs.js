(function(){
var L=Lab('lab-nail','<b>Your turn:</b> both tubes have blue copper sulphate solution. Dip the two clean iron nails into tube B.');
function lock(){L.btn('wait').disabled=true;L.btn('out').disabled=true;}
L.onReset=lock;lock();
L.btn('dip').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  L.$('nl-nails').style.transform='translate(0px,0px)';if(!await L.wait(1300,my))return;
  L.btn('wait').disabled=false;L.say('The nails are hanging in the blue solution. Now wait 20 minutes (we will fast-forward).');});
L.btn('wait').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var sol=L.$('nl-solB'),clock=L.$('nl-clock'),irons=L.svg.querySelectorAll('#nl-nails .iron');
  var ok=await L.tw(6000,function(t){var e=ease(t);
    clock.textContent=Math.round(20*t)+' min';
    sol.setAttribute('fill',mix('#4a90d9','#bcdcb4',e));
    irons.forEach(function(n){n.setAttribute('fill',mix('#8f969b','#a0522d',Math.min(1,e*1.2)));});
    if(t>.3)L.sign('colour');},my);
  if(!ok)return;
  L.$('nl-solL').textContent='Pale green now';
  L.btn('out').disabled=false;
  L.say('20 minutes are over. Compare tube B with tube A: the <b>blue colour has faded</b> to pale green. Now take the nails out.');});
L.btn('out').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  L.$('nl-nails').style.transform='translate(200px,-40px)';if(!await L.wait(1300,my))return;
  L.say('Compare the dipped nails with the nail kept aside: they are coated with a <b>reddish-brown layer of copper</b>. Iron displaced copper: Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu.');});

/* ---- will it react? ---- */
var RANK={Zn:4,Fe:3,Cu:2,Ag:1};
var MET={Zn:'Zinc',Fe:'Iron',Cu:'Copper',Ag:'Silver'};
var SOL={ZnSO4:['Zinc sulphate','Zn','colourless'],FeSO4:['Iron sulphate','Fe','pale green'],CuSO4:['Copper sulphate','Cu','blue'],AgNO3:['Silver nitrate','Ag','colourless']};
var EQ={'Zn|FeSO4':'Zn + FeSO<sub>4</sub> → ZnSO<sub>4</sub> + Fe','Zn|CuSO4':'Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu','Zn|AgNO3':'Zn + 2AgNO<sub>3</sub> → Zn(NO<sub>3</sub>)<sub>2</sub> + 2Ag',
 'Fe|CuSO4':'Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu','Fe|AgNO3':'Fe + 2AgNO<sub>3</sub> → Fe(NO<sub>3</sub>)<sub>2</sub> + 2Ag','Cu|AgNO3':'Cu + 2AgNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2Ag'};
var SEEN={'Zn|FeSO4':'The pale green colour fades and a dark grey layer of iron forms on the zinc.','Zn|CuSO4':'The blue colour fades and reddish-brown copper forms on the zinc.','Zn|AgNO3':'Shiny grey silver crystals form on the zinc.',
 'Fe|CuSO4':'The blue colour fades to pale green and the iron gets a brown copper coating.','Fe|AgNO3':'Silver crystals form on the iron and the solution turns pale green.','Cu|AgNO3':'Shiny silver crystals grow on the copper and the solution slowly turns blue.'};
var m=null,s=null,mEl=document.getElementById('wir-metal'),sEl=document.getElementById('wir-sol'),out=document.getElementById('wir-out');
function upd(){
  mEl.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.k===m);});
  sEl.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.k===s);});
  if(!m||!s){out.innerHTML=m?'Now choose a solution.':'Pick a metal and a solution.';return;}
  var other=SOL[s][1],name=MET[m]+' in '+SOL[s][0].toLowerCase()+' solution: ';
  if(other===m){out.innerHTML=name+'<b>no change</b>. The metal is already the same as the metal in the solution, so there is nothing to displace.';return;}
  if(RANK[m]>RANK[other]){var k=m+'|'+s;out.innerHTML='<span class="ok">Yes, it reacts!</span> '+MET[m]+' is <b>more reactive</b> than '+MET[other].toLowerCase()+', so it displaces it.<br>'+SEEN[k]+'<div class="eq" style="margin:8px 0 0">'+EQ[k]+'</div>';}
  else out.innerHTML='<span class="bad">No reaction.</span> '+MET[m]+' is <b>less reactive</b> than '+MET[other].toLowerCase()+', so it cannot push it out. The '+SOL[s][2]+' solution stays as it is.';
}
Object.keys(MET).forEach(function(k){var b=document.createElement('button');b.dataset.k=k;b.textContent=MET[k]+' ('+k+')';b.onclick=function(){m=k;upd();};mEl.appendChild(b);});
Object.keys(SOL).forEach(function(k){var b=document.createElement('button');b.dataset.k=k;b.innerHTML=SOL[k][0]+' ('+fmt(k)+')';b.onclick=function(){s=k;upd();};sEl.appendChild(b);});
})();
