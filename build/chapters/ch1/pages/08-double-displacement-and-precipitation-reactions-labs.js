(function(){
var P=[
 {a:'Sodium sulphate',b:'Barium chloride',col:'#ffffff',edge:'#c9c5b8',n1:'White precipitate',n2:'(barium sulphate)',
  done:'A <b>white precipitate</b> of <b>barium sulphate</b> formed: Na<sub>2</sub>SO<sub>4</sub> + BaCl<sub>2</sub> → BaSO<sub>4</sub>(s) + 2NaCl. Sodium chloride stays dissolved.'},
 {a:'Lead nitrate',b:'Potassium iodide',col:'#f5c518',edge:'#c99a00',n1:'Yellow precipitate',n2:'(lead iodide)',
  done:'A <b>yellow precipitate</b> of <b>lead iodide</b> formed: Pb(NO<sub>3</sub>)<sub>2</sub> + 2KI → PbI<sub>2</sub>(s) + 2KNO<sub>3</sub>. (This is Activity 1.2 again!)'},
 {a:'Silver nitrate',b:'Sodium chloride',col:'#f4f4f2',edge:'#b4b2a9',n1:'White, curdy precipitate',n2:'(silver chloride)',
  done:'A <b>white, curdy precipitate</b> of <b>silver chloride</b> formed: AgNO<sub>3</sub> + NaCl → AgCl(s) + NaNO<sub>3</sub>.'}];
var cur=0;
var L=Lab('lab-mix','');
function intro(){var p=P[cur];L.$('mx-a').textContent=p.a;L.$('mx-b').textContent=p.b;
  ['p0','p1','p2'].forEach(function(k,i){L.btn(k).classList.toggle('on',i===cur);});
  L.say('<b>Your turn:</b> both test tubes hold clear, colourless solutions: '+p.a.toLowerCase()+' and '+p.b.toLowerCase()+'. Mix them.');}
L.onReset=intro;intro();
[0,1,2].forEach(function(i){L.btn('p'+i).addEventListener('click',function(){cur=i;L.reset();});});
L.btn('mix').addEventListener('click',async function(){
  var my=L.tok,p=P[cur];['mix','p0','p1','p2'].forEach(function(k){L.btn(k).disabled=true;});
  var pour=L.$('mx-pour'),st=L.$('mx-stream'),liq=L.$('mx-liq'),src=L.$('mx-src'),cloud=L.$('mx-cloud'),ppt=L.$('mx-ppt'),parts=L.$('mx-parts');
  pour.style.transform='translate(50px,-100px) rotate(70deg)';
  if(!await L.wait(1000,my))return;
  st.setAttribute('opacity',1);cloud.setAttribute('fill',p.col);
  if(!await L.tw(1600,function(t){var top=200-60*t;liq.setAttribute('y',top);liq.setAttribute('height',(290-top).toFixed(1));st.setAttribute('y2',top);src.setAttribute('opacity',1-t);
    cloud.setAttribute('y',top);cloud.setAttribute('height',(290-top).toFixed(1));cloud.setAttribute('opacity',(Math.min(1,t*1.6)*.6).toFixed(2));},my))return;
  st.setAttribute('opacity',0);pour.style.transform='';L.sign('state');if(cur===1)L.sign('colour');
  L.$('mx-a').textContent=p.a+' (poured)';L.$('mx-b').textContent='Mixture';L.say('Look! As the solutions mix, a cloudy <b>solid</b> appears straight away. Now let it settle…');
  var arr=[];for(var i=0;i<40;i++)arr.push({c:L.dot(parts,{cx:rand(383,417).toFixed(1),cy:rand(145,250).toFixed(1),r:rand(1.2,2.4).toFixed(1),fill:p.col,stroke:p.edge,'stroke-width':.5}),y1:rand(258,284)});
  arr.forEach(function(o){o.y0=+o.c.getAttribute('cy');});
  var ok=await L.tw(3500,function(t){var e=ease(t);cloud.setAttribute('opacity',(.6*(1-e)).toFixed(2));ppt.setAttribute('fill',p.col);ppt.setAttribute('stroke',p.edge);ppt.setAttribute('y',(290-30*e).toFixed(1));
    arr.forEach(function(o){o.c.setAttribute('cy',(o.y0+(o.y1-o.y0)*e).toFixed(1));});},my);
  if(!ok)return;
  ['mx-pl','mx-p1','mx-p2'].forEach(function(id){L.$(id).setAttribute('opacity',1);});
  L.$('mx-p1').textContent=p.n1;L.$('mx-p2').textContent=p.n2;
  L.say(p.done+' The partners swapped, so this is a <b>double displacement</b> reaction, and because a precipitate formed, it is also a <b>precipitation reaction</b>.');
  ['p0','p1','p2'].forEach(function(k){L.btn(k).disabled=false;});
});

/* ---- ion swap animation ---- */
var pos0={na:[110,110],so4:[190,110],ba:[440,110],cl:[520,110]},pos1={na:[440,90],so4:[190,150],ba:[250,150],cl:[520,90]};
var els={};Object.keys(pos0).forEach(function(k){els[k]=document.getElementById('sw-'+k);});
var swapped=false,anim=0;
function place(a,b,t){Object.keys(els).forEach(function(k){var x=a[k][0]+(b[k][0]-a[k][0])*t,y=a[k][1]+(b[k][1]-a[k][1])*t;els[k].setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');});}
place(pos0,pos0,0);
function go(to){var my=++anim,a=swapped?pos1:pos0,b=to?pos1:pos0,t0=performance.now();
  (function f(n){if(my!==anim)return;var t=Math.min(1,Math.max(0,(n-t0)/1400));place(a,b,ease(t));if(t<1)requestAnimationFrame(f);else{swapped=to;done(to);}})(t0);}
function done(to){var l1=document.getElementById('sw-l1'),l2=document.getElementById('sw-l2'),m=document.getElementById('sw-msg');
  if(to){l1.textContent='Barium sulphate: precipitate (sinks)';l1.setAttribute('x','220');l1.setAttribute('y','215');l2.textContent='Sodium chloride (stays dissolved)';l2.setAttribute('y','140');
    m.innerHTML='Ba²⁺ paired up with SO₄²⁻ to make <b>barium sulphate</b>, which cannot dissolve, so it sinks as a precipitate. Na⁺ and Cl⁻ make <b>sodium chloride</b>, which stays dissolved.';}
  else{l1.textContent='Sodium sulphate';l1.setAttribute('x','160');l1.setAttribute('y','200');l2.textContent='Barium chloride';l2.setAttribute('y','200');
    m.innerHTML='Two couples: Na⁺ with SO₄²⁻, and Ba²⁺ with Cl⁻.';}}
document.getElementById('sw-go').onclick=function(){if(!swapped)go(true);};
document.getElementById('sw-back').onclick=function(){if(swapped)go(false);};
})();
