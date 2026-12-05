(function(){
var done1=false,done2=false,msg=document.getElementById('ox-msg');
function anim(id,to,cb){var e=document.getElementById(id),from=e.getAttribute('fill'),t0=performance.now();(function f(n){var t=Math.min(1,(n-t0)/1000);e.setAttribute('fill',mix(from,to,t));if(t<1)requestAnimationFrame(f);else cb&&cb();})(t0);}
document.getElementById('ox-1').onclick=function(){anim('ox-r1','#4a7fd4',function(){msg.innerHTML='Magnesium oxide solution: red litmus turned <b>blue</b>, blue stayed blue. It is <b>basic</b>. (Metal oxide → basic.)';});};
document.getElementById('ox-2').onclick=function(){anim('ox-b2','#e05a4f',function(){msg.innerHTML='Sulphur dioxide solution: blue litmus turned <b>red</b>, red stayed red. It is <b>acidic</b>. (Non-metal oxide → acidic.)';});};
document.getElementById('ox-r').onclick=function(){['ox-r1','ox-r2'].forEach(function(i){document.getElementById(i).setAttribute('fill','#e05a4f');});['ox-b1','ox-b2'].forEach(function(i){document.getElementById(i).setAttribute('fill','#4a7fd4');});msg.textContent='Two solutions to test: one from a metal, one from a non-metal.';};

var M=[{n:'Sodium',c:'#c9ccd1',glow:40,gc:'#fff3a0',spark:0,end:'#f4f3ef',r:'Burns vigorously with a golden-yellow flame → sodium oxide (white)'},
 {n:'Magnesium',c:'#9c9a92',glow:46,gc:'#fffbe0',spark:0,end:'#f4f3ef',r:'Burns with a dazzling white flame → magnesium oxide (white powder)'},
 {n:'Aluminium (powder)',c:'#c4ccd2',glow:30,gc:'#fffbe0',spark:1,end:'#f4f3ef',r:'Burns with bright white sparks → aluminium oxide'},
 {n:'Zinc',c:'#8f9aa5',glow:20,gc:'#c9f0e1',spark:0,end:'#f4f3ef',r:'Burns on strong heating with a bluish-green flame → zinc oxide (white)'},
 {n:'Iron filings',c:'#6b6b6b',glow:10,gc:'#ffe08a',spark:2,end:'#3a3a3a',r:'Filings burn with bright sparks → iron oxide, Fe₃O₄'},
 {n:'Copper',c:'#c8723a',glow:0,gc:'#fff',spark:0,end:'#222222',r:'Does not burn; gets coated with a black layer of copper(II) oxide'},
 {n:'Lead',c:'#7c838a',glow:0,gc:'#fff',spark:0,end:'#c9b96a',r:'Does not burn; slowly gets a dull oxide layer'},
 {n:'Gold',c:'#e2b33c',glow:0,gc:'#fff',spark:0,end:'#e2b33c',r:'Nothing happens, even at high temperature'}];
var cur=1;var L=Lab('lab-burn','');
var pk=document.getElementById('bn-pick');
M.forEach(function(m,i){var b=document.createElement('button');b.textContent=m.n;b.onclick=function(){cur=i;L.reset();};pk.appendChild(b);});
function setup(){var m=M[cur];L.$('bn-sample').setAttribute('fill',m.c);L.$('bn-name').textContent=m.n;
  pk.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i===cur);});
  L.say('<b>Your turn:</b> choose a metal, then hold it in the flame. Now selected: <b>'+m.n.toLowerCase()+'</b>.');}
L.onReset=setup;setup();
L.btn('burn').addEventListener('click',async function(){var my=L.tok,m=M[cur];this.disabled=true;
  var g=L.$('bn-glow'),s=L.$('bn-sample'),sp=L.$('bn-spark'),last=0;
  var ok=await L.tw(3500,function(t){var e=ease(t);
    g.setAttribute('r',(m.glow*Math.sin(Math.min(1,t*1.3)*Math.PI*.9)).toFixed(1));g.setAttribute('fill',m.gc);
    s.setAttribute('fill',mix(m.c,m.end,e));
    if(m.spark&&t-last>.03){last=t;for(var k=0;k<3;k++){var c=L.dot(sp,{cx:307,cy:111,r:2});var a=rand(0,6.28),d=rand(30,70);
      (function(c,a,d){L.tw(500,function(u){c.setAttribute('cx',(307+Math.cos(a)*d*u).toFixed(1));c.setAttribute('cy',(111+Math.sin(a)*d*u).toFixed(1));c.setAttribute('opacity',(1-u).toFixed(2));},my).then(function(){c.remove();});})(c,a,d);}}},my);
  if(!ok)return;g.setAttribute('r',0);
  L.say('<b>'+m.n+':</b> '+m.r+'.');});
})();
