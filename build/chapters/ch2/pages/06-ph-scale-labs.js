(function(){
var PHC=['#d7261e','#e8452a','#f26b2c','#f7932f','#fbb735','#f5d63c','#d2e04a','#8cc63f','#3fae49','#1f9b80','#1d7fb8','#2a5fae','#3a4aa0','#4b3a8f','#5a2d82'];
var bar=document.getElementById('ph-bar'),h='';
for(var i=0;i<15;i++){var x=40+i*38.6;h+='<rect x="'+x.toFixed(1)+'" y="30" width="38.6" height="40" fill="'+PHC[i]+'"/><text x="'+(x+19.3).toFixed(1)+'" y="90" text-anchor="middle" font-family="Nunito, sans-serif" font-size="14" font-weight="800" fill="#1f2430">'+i+'</text>';}
bar.innerHTML=h;

var EX=['1M hydrochloric acid','Gastric juice in your stomach (about 1.2)','Lemon juice (about 2.2)','Vinegar, colourless aerated drink','Tomato juice','Coffee','Carrot juice, saliva after a meal','Pure water (neutral)','Blood (about 7.4), egg white','Baking soda solution','Milk of magnesia (about 10)','Ammonia solution','Lime water','Bleach','1M sodium hydroxide'];
var r=document.getElementById('phx-r'),msg=document.getElementById('phx-msg');
function phx(){var p=+r.value;
  document.getElementById('phx-paper').setAttribute('fill',PHC[p]);
  document.getElementById('phx-num').textContent=p;document.getElementById('phx-num').setAttribute('fill',(p<3||p>10)?'#ffffff':'#1f2430');
  var hw=Math.max(4,420*(14-p)/14),ow=Math.max(4,420*p/14);
  document.getElementById('phx-h').setAttribute('width',hw.toFixed(0));document.getElementById('phx-oh').setAttribute('width',ow.toFixed(0));
  var k=document.getElementById('phx-kind');
  k.textContent=p<3?'Strongly acidic':p<7?'Weakly acidic':p===7?'Neutral':p<12?'Weakly basic':'Strongly basic';
  k.setAttribute('fill',p<7?'#c0392b':p===7?'#2f7d32':'#5b3fb5');
  msg.innerHTML='<b>pH '+p+':</b> e.g. '+EX[p]+'. '+(p<7?'There are <b>more H<sup>+</sup></b> than OH<sup>−</sup> ions.':p===7?'H<sup>+</sup> and OH<sup>−</sup> are <b>equal</b>.':'There are <b>more OH<sup>−</sup></b> than H<sup>+</sup> ions.')+' <i>(Bar lengths show the idea only, not exact amounts.)</i>';}
r.addEventListener('input',phx);phx();

var T=[['Saliva (before meal)',7.4],['Saliva (after meal)',5.8],['Lemon juice',2.2],['Colourless aerated drink',3.5],['Carrot juice',6],['Coffee',5],['Tomato juice',4.2],['Tap water',7],['1M NaOH',14],['1M HCl',0]];
var tb=document.getElementById('t22-table');
function nat(p){return p<7?'Acidic':p===7?'Neutral':p<7.5?'Slightly basic':'Basic';}
function row(i,done){var t=T[i],p=t[1],c=PHC[Math.round(p)];
  return '<td>'+(i+1)+'</td><td>'+t[0]+'</td>'+(done?'<td><span class="sw" style="background:'+c+'"></span></td><td>about '+p+'</td><td>'+nat(p)+'</td>':'<td colspan="3"><button class="tbtn" data-i="'+i+'">Dip pH paper</button></td>');}
function draw(all){tb.innerHTML='<thead><tr><th>#</th><th>Solution</th><th>Colour of pH paper</th><th>Approx. pH</th><th>Nature</th></tr></thead><tbody>'+T.map(function(_,i){return '<tr id="t22-'+i+'">'+row(i,all)+'</tr>';}).join('')+'</tbody>';}
draw(false);
tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;document.getElementById('t22-'+i).innerHTML=row(i,true);});
document.getElementById('t22-all').onclick=function(){draw(true);};
document.getElementById('t22-clr').onclick=function(){draw(false);};

var g=document.getElementById('mgr-tubes'),hh='';
[['A','Hydrochloric acid',160],['B','Acetic acid',440]].forEach(function(t){var x=t[2];
  hh+='<path d="M'+(x-19)+' 90 H'+(x+19)+' V180 A19 19 0 0 1 '+(x-19)+' 180 Z" fill="#dceaf7"/><path d="M'+(x-20)+' 30 V180 A20 20 0 0 0 '+(x+20)+' 180 V30" fill="none" stroke="#888780" stroke-width="2"/>'+
  '<rect id="mgr-rib'+t[0]+'" x="'+(x-3)+'" y="0" width="6" height="60" fill="#b4b2a9" opacity="0"/><g id="mgr-b'+t[0]+'" fill="none" stroke="#1d6fd6" stroke-width="1.2"></g>'+
  '<text x="'+x+'" y="222" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#1f2430">'+t[0]+': '+t[1]+'</text>';});
g.innerHTML=hh;
var running=0;
document.getElementById('mgr-go').onclick=function(){var my=++running;this.disabled=true;
  var rA=document.getElementById('mgr-ribA'),rB=document.getElementById('mgr-ribB'),t0=performance.now(),la=0,lb=0;
  [rA,rB].forEach(function(r){r.setAttribute('opacity',1);});
  function bub(gid,x){var gg=document.getElementById(gid),c=document.createElementNS(NS,'circle'),y0=rand(140,190),xx=x+rand(-12,12);c.setAttribute('cx',xx.toFixed(1));c.setAttribute('cy',y0.toFixed(1));c.setAttribute('r',rand(1.5,3).toFixed(1));gg.appendChild(c);
    var s=performance.now();(function f(n){var u=Math.min(1,(n-s)/700);c.setAttribute('cy',(y0-(y0-92)*u).toFixed(1));if(u<1)requestAnimationFrame(f);else c.remove();})(s);}
  (function loop(n){if(my!==running)return;var el=n-t0,t=Math.min(1,el/6000);
    rA.setAttribute('y',(20+80*Math.min(1,el/600)).toFixed(1));rB.setAttribute('y',(20+80*Math.min(1,el/600)).toFixed(1));
    if(el>600){rA.setAttribute('height',(60*(1-t)).toFixed(1));rB.setAttribute('height',(60*(1-t*.25)).toFixed(1));
      if(n-la>40&&t<1){la=n;bub('mgr-bA',160);}if(n-lb>260&&t<1){lb=n;bub('mgr-bB',440);}}
    if(t<1)requestAnimationFrame(loop);else{document.getElementById('mgr-msg').innerHTML='Test tube <b>A (HCl)</b> fizzed much more vigorously, and its magnesium is almost used up. HCl is a <b>strong acid</b>: it gives many more H<sup>+</sup> ions than acetic acid (a <b>weak acid</b>), so it reacts faster.';document.getElementById('mgr-go').disabled=false;running++;}})(t0);
  document.getElementById('mgr-msg').innerHTML='Watch both test tubes…';};
})();
