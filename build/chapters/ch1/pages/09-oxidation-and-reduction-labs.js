(function(){
var L=Lab('lab-cu','<b>Your turn:</b> the china dish has reddish-brown copper powder. Heat it in air.');
L.btn('h2').disabled=true;L.onReset=function(){L.btn('h2').disabled=true;};
L.btn('heat').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var f=L.$('cu-flame'),pw=L.$('cu-pow');f.setAttribute('opacity',1);L.say('Heating the copper in air…');
  var ok=await L.tw(5000,function(t){pw.setAttribute('fill',mix('#b8683a','#2b2b2b',ease(t)));pw.setAttribute('stroke',mix('#8a4a24','#111111',t));if(t>.3)L.sign('colour');},my);
  if(!ok)return;
  L.$('cu-l1').textContent='Copper(II) oxide';L.$('cu-l2').textContent='(black)';
  L.btn('h2').disabled=false;
  L.say('The surface turned <b>black</b>. Oxygen from the air was added to copper, forming <b>copper(II) oxide</b>: 2Cu + O<sub>2</sub> → 2CuO. Copper is <b>oxidised</b>. Now pass hydrogen gas over the hot black powder.');});
L.btn('h2').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var g=L.$('cu-h2'),pp=L.$('cu-h2p'),pw=L.$('cu-pow'),dr=L.$('cu-drops'),last=0;g.setAttribute('opacity',1);
  L.say('Hydrogen gas is flowing over the hot copper oxide…');
  var ok=await L.tw(5500,function(t){
    if(t-last>.04){last=t;var c=L.dot(pp,{cx:500,cy:105,r:3});L.tw(900,function(u){c.setAttribute('cx',(500-100*u).toFixed(1));c.setAttribute('cy',(105+25*u).toFixed(1));c.setAttribute('opacity',(1-u).toFixed(2));},my).then(function(){c.remove();});}
    pw.setAttribute('fill',mix('#2b2b2b','#b8683a',ease(t)));pw.setAttribute('stroke',mix('#111111','#8a4a24',t));dr.setAttribute('opacity',Math.max(0,(t-.4)/.6).toFixed(2));},my);
  if(!ok)return;
  L.$('cu-flame').setAttribute('opacity',0);g.setAttribute('opacity',0);
  L.$('cu-l1').textContent='Copper again';L.$('cu-l2').textContent='(reddish-brown)';
  L.say('The black coating turned <b>brown</b> again, and droplets of <b>water</b> formed: CuO + H<sub>2</sub> → Cu + H<sub>2</sub>O. Copper oxide <b>lost oxygen</b> (reduced) and hydrogen <b>gained oxygen</b> (oxidised). That is a <b>redox</b> reaction.');});

/* ---- redox practice ---- */
var Q=[
 {e:'CuO + H₂ → Cu + H₂O',q:'Which substance is oxidised?',o:['CuO','H₂'],a:1,why:'H₂ gains oxygen and becomes H₂O, so hydrogen is oxidised.'},
 {e:'CuO + H₂ → Cu + H₂O',q:'Which substance is reduced?',o:['CuO','H₂'],a:0,why:'CuO loses oxygen and becomes Cu, so copper oxide is reduced.'},
 {e:'ZnO + C → Zn + CO',q:'Which substance is oxidised?',o:['ZnO','C'],a:1,why:'Carbon gains oxygen and becomes CO, so carbon is oxidised.'},
 {e:'2PbO + C → 2Pb + CO₂',q:'Which substance is reduced?',o:['PbO','C','Pb','CO₂'],a:0,why:'Lead oxide (PbO) loses oxygen and becomes Pb. The answer is PbO, not Pb (Pb is a product).'},
 {e:'MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂',q:'Which substance is oxidised?',o:['MnO₂','HCl'],a:1,why:'HCl loses hydrogen and becomes Cl₂. Loss of hydrogen is oxidation.'},
 {e:'MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂',q:'Which substance is reduced?',o:['MnO₂','HCl'],a:0,why:'MnO₂ loses oxygen and becomes MnCl₂. Loss of oxygen is reduction.'},
 {e:'2Mg + O₂ → 2MgO',q:'Is magnesium oxidised or reduced?',o:['Oxidised','Reduced'],a:0,why:'Magnesium gains oxygen, so it is oxidised.'},
 {e:'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe',q:'Which substance is oxidised?',o:['Fe₂O₃','Al'],a:1,why:'Aluminium gains oxygen and becomes Al₂O₃, so Al is oxidised (and Fe₂O₃ is reduced).'},
 {e:'H₂S + Cl₂ → 2HCl + S',q:'Which substance is oxidised?',o:['H₂S','Cl₂'],a:0,why:'H₂S loses hydrogen and becomes S, so H₂S is oxidised. Cl₂ gains hydrogen (becomes HCl), so it is reduced.'}];
var i=0,score=0,answered=false;
var eq=document.getElementById('rq-eq'),qq=document.getElementById('rq-q'),op=document.getElementById('rq-opts'),fb=document.getElementById('rq-fb'),sc=document.getElementById('rq-score');
function show(){var x=Q[i];answered=false;eq.textContent=x.e;qq.textContent='Q'+(i+1)+' of '+Q.length+': '+x.q;fb.innerHTML='Click your answer.';op.innerHTML='';
  x.o.forEach(function(t,j){var b=document.createElement('button');b.textContent=t;b.onclick=function(){
    if(answered)return;answered=true;if(j===x.a){score++;b.classList.add('on');fb.innerHTML='<span class="ok">Correct!</span> '+x.why;}
    else{b.style.borderColor='#b3261e';b.style.color='#b3261e';op.children[x.a].classList.add('on');fb.innerHTML='<span class="bad">Not quite.</span> '+x.why;}
    sc.textContent='Score: '+score+' / '+(i+1);};op.appendChild(b);});}
document.getElementById('rq-next').onclick=function(){
  if(!answered){fb.innerHTML='<span class="bad">Choose an answer first.</span>';return;}
  i++;if(i>=Q.length){i=0;fb.innerHTML='';eq.textContent='Finished!';qq.textContent='You scored '+score+' out of '+Q.length+'. Click Next to try again.';op.innerHTML='';score=0;answered=true;sc.textContent='';i=-1;return;}
  show();};
var nb=document.getElementById('rq-next');var orig=nb.onclick;nb.onclick=function(){if(i===-1){i=0;show();return;}orig();};
show();
})();
