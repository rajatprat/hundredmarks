(function(){
/* mouth pH graph: y = 20 + (8 - pH) * 57 */
function Y(p){return 20+(8-p)*48.57;}
var pts,ph,line=document.getElementById('mouth-line'),dot=document.getElementById('mouth-dot'),lab=document.getElementById('mouth-ph'),msg=document.getElementById('mouth-msg'),busy=false;
function draw(){line.setAttribute('points',pts.map(function(p){return p[0].toFixed(1)+','+Y(p[1]).toFixed(1);}).join(' '));
  var l=pts[pts.length-1];dot.setAttribute('cx',l[0].toFixed(1));dot.setAttribute('cy',Y(l[1]).toFixed(1));dot.setAttribute('fill',l[1]<5.5?'#b3261e':'#5b3fb5');
  lab.textContent='Mouth pH: '+l[1].toFixed(1);lab.setAttribute('fill',l[1]<5.5?'#b3261e':'#1f2430');}
function reset(){pts=[[60,7.0]];ph=7.0;draw();msg.innerHTML='Your mouth starts at a healthy pH of about 7. Try eating something.';}
function go(target,dur,text){if(busy)return;var x0=pts[pts.length-1][0];if(x0>=600){msg.innerHTML='The day is over! Click <b>Restart day</b>.';return;}
  busy=true;var p0=ph,x1=Math.min(620,x0+dur),t0=performance.now();
  (function f(n){var t=Math.min(1,(n-t0)/900),e=1-Math.pow(1-t,3);ph=p0+(target-p0)*e;pts.push([x0+(x1-x0)*t,ph]);draw();
    if(t<1)requestAnimationFrame(f);else{busy=false;msg.innerHTML=text(ph);}})(t0);}
document.querySelectorAll('#mouth [data-m]').forEach(function(b){b.onclick=function(){var m=b.dataset.m;
  if(m==='reset')return reset();
  if(m==='sweet')go(Math.max(4.7,ph-1.9),40,function(p){return '<b>Sugar!</b> Bacteria in your mouth turn it into acid. pH dropped to '+p.toFixed(1)+(p<5.5?', <b>below 5.5</b>: your enamel is being corroded!':'.');});
  if(m==='meal')go(Math.max(4.8,ph-1.3),40,function(p){return 'After a meal, leftover food particles feed the bacteria. pH dropped to '+p.toFixed(1)+(p<5.5?', in the danger zone.':'.');});
  if(m==='wait')go(Math.min(7.0,ph+.6),90,function(p){return 'Saliva slowly brings the pH back up, but it takes a long time. pH is now '+p.toFixed(1)+'.';});
  if(m==='brush')go(7.4,30,function(p){return '<b>Brushing</b> removes food particles, and <b>basic toothpaste neutralises the acid</b>. pH jumped back to '+p.toFixed(1)+'. Your teeth are safe.';});
  if(m==='rinse')go(Math.min(7.0,ph+.8),30,function(p){return 'Rinsing washes away some food and acid. pH is now '+p.toFixed(1)+'. Brushing works better.';});
};});
reset();

var Q=[['Vinegar','Acetic acid'],['Curd (sour milk)','Lactic acid'],['Orange','Citric acid'],['Lemon','Citric acid'],['Tamarind','Tartaric acid'],['Tomato','Oxalic acid'],['Ant sting','Methanoic acid'],['Nettle sting','Methanoic acid'],['Gastric juice (stomach)','Hydrochloric acid']];
var ALL=['Acetic acid','Lactic acid','Citric acid','Tartaric acid','Oxalic acid','Methanoic acid','Hydrochloric acid'];
var order=Q.map(function(_,i){return i;}).sort(function(){return Math.random()-.5;}),k=0,score=0,done=false;
var src=document.getElementById('acq-src'),op=document.getElementById('acq-opts'),fb=document.getElementById('acq-fb'),sc=document.getElementById('acq-score');
function show(){var q=Q[order[k]];done=false;src.textContent=q[0];fb.textContent='Which acid does it contain?';op.innerHTML='';
  ALL.forEach(function(a){var b=document.createElement('button');b.textContent=a;b.onclick=function(){if(done)return;done=true;
    if(a===q[1]){score++;b.classList.add('on');fb.innerHTML='<span class="ok">Correct!</span> '+q[0]+' contains '+q[1].toLowerCase()+'.';}
    else{b.style.borderColor='#b3261e';b.style.color='#b3261e';fb.innerHTML='<span class="bad">Not quite.</span> '+q[0]+' contains <b>'+q[1].toLowerCase()+'</b>.';}
    sc.textContent='Score: '+score+' / '+(k+1);};op.appendChild(b);});}
document.getElementById('acq-next').onclick=function(){if(!done){fb.innerHTML='<span class="bad">Pick an answer first.</span>';return;}
  k++;if(k>=Q.length){src.textContent='Done! '+score+' / '+Q.length;op.innerHTML='';fb.textContent='Click Next to play again.';k=-1;score=0;done=true;order.sort(function(){return Math.random()-.5;});return;}show();};
var nx=document.getElementById('acq-next'),o=nx.onclick;nx.onclick=function(){if(k===-1){k=0;sc.textContent='';show();return;}o();};
show();
})();
