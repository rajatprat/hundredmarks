(function(){
/* lvl: 0 none,1 steam,2 hot,3 cold gentle,4 cold violent */
var M=[{n:'Potassium',c:'#c9ccd1',lvl:4,f:'lilac'},{n:'Sodium',c:'#c9ccd1',lvl:4,f:'yellow'},{n:'Calcium',c:'#d9d6cc',lvl:3},{n:'Magnesium',c:'#9c9a92',lvl:2},
 {n:'Aluminium',c:'#c4ccd2',lvl:1,eq:'2Al + 3H₂O → Al₂O₃ + 3H₂'},{n:'Zinc',c:'#8f9aa5',lvl:1,eq:'Zn + H₂O → ZnO + H₂'},{n:'Iron',c:'#6b6b6b',lvl:1,eq:'3Fe + 4H₂O → Fe₃O₄ + 4H₂'},
 {n:'Lead',c:'#7c838a',lvl:0},{n:'Copper',c:'#c8723a',lvl:0},{n:'Gold',c:'#e2b33c',lvl:0}];
var MODE={cold:3,hot:2,steam:1},NAME={cold:'in cold water',hot:'in hot water',steam:'with steam'};
var cur=1,mode='cold';var L=Lab('lab-water','');
var pk=document.getElementById('wt-pick');
M.forEach(function(m,i){var b=document.createElement('button');b.textContent=m.n;b.onclick=function(){cur=i;L.reset();};pk.appendChild(b);});
document.querySelectorAll('#wt-mode button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;L.reset();};});
function setup(){var m=M[cur];L.$('wt-metal').setAttribute('fill',m.c);L.$('wt-name').textContent=m.n;L.$('wt-cond').textContent=NAME[mode];
  pk.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i===cur);});
  document.querySelectorAll('#wt-mode button').forEach(function(b){b.classList.toggle('on',b.dataset.m===mode);});
  L.$('wt-liq').setAttribute('fill',mode==='cold'?'#dceaf7':mode==='hot'?'#e7dfe8':'#eef0f3');
  L.$('wt-steam').setAttribute('opacity',mode==='cold'?0:mode==='hot'?.5:1);
  if(mode==='steam')L.$('wt-liq').setAttribute('opacity',.35);
  L.say('<b>Your turn:</b> '+m.n.toLowerCase()+' '+NAME[mode]+'. Choose a metal and water type, then add the metal.');}
L.onReset=setup;setup();
L.btn('drop').addEventListener('click',async function(){var my=L.tok,m=M[cur],need=MODE[mode];this.disabled=true;
  var met=L.$('wt-metal'),bub=L.$('wt-bub'),fire=L.$('wt-fire'),tag=L.$('wt-tag');
  var reacts=m.lvl>=need&&!(mode!=='cold'&&m.lvl>=3)?true:m.lvl>=need;
  if(!await L.tw(700,function(t){met.setAttribute('y',(40+(m.lvl>=2&&reacts?78:180)*t*t).toFixed(1));},my))return;
  var y0=+met.getAttribute('y');
  if(!reacts||m.lvl===0){L.say('<b>No reaction.</b> '+m.n+' does not react '+NAME[mode]+'.'+(m.lvl===0?' Lead, copper, silver and gold do not react with water at all.':m.lvl===1?' Try <b>steam</b>.':m.lvl===2?' Try <b>hot water</b>.':''));tag.textContent='No reaction';tag.setAttribute('fill','#5b6272');return;}
  var rate=m.lvl===4?1:m.lvl===3?.6:m.lvl===2?.45:.35,last=0,float=(m.lvl===3||m.lvl===2);
  if(m.lvl===4){fire.setAttribute('fill',m.f==='lilac'?'#c08ef0':'#f2a623');fire.setAttribute('opacity',1);}
  var ok=await L.tw(5000,function(t){
    var x=320+(m.lvl===4?120*Math.sin(t*14):0),y=float?Math.max(112,y0-60*Math.min(1,t*2)):y0;
    met.setAttribute('x',(x-14).toFixed(1));met.setAttribute('y',y.toFixed(1));
    if(m.lvl===4){met.setAttribute('width',(28*(1-t*.8)).toFixed(1));fire.setAttribute('transform','translate('+x.toFixed(1)+' '+(y).toFixed(1)+')');}
    if(t-last>.02/rate){last=t;var b=L.dot(bub,{cx:(x+rand(-12,12)).toFixed(1),cy:(y+16).toFixed(1),r:rand(1.5,3).toFixed(1)});var by=y+16;
      L.tw(600,function(u){b.setAttribute('cy',(by-(by-120)*u).toFixed(1));},my).then(function(){b.remove();});}},my);
  if(!ok)return;
  var R={4:'<b>Violent reaction!</b> '+m.n+' darts around, fizzes and the hydrogen <b>catches fire</b> ('+(m.f==='lilac'?'lilac':'yellow')+' flame). '+(m.n==='Sodium'?'2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> + heat.':'2K + 2H<sub>2</sub>O → 2KOH + H<sub>2</sub> + heat.'),
    3:'<b>Bubbles, and the calcium floats!</b> Hydrogen bubbles stick to its surface. No fire: not enough heat. Ca + 2H<sub>2</sub>O → Ca(OH)<sub>2</sub> + H<sub>2</sub>.',
    2:'<b>Magnesium reacts with hot water</b> and floats on hydrogen bubbles. Mg + 2H<sub>2</sub>O → Mg(OH)<sub>2</sub> + H<sub>2</sub>.',
    1:'<b>'+m.n+' reacts with steam</b>, forming its oxide and hydrogen: '+(m.eq||'')+'.'};
  var txt=R[m.lvl];if(m.lvl>=3&&mode!=='cold')txt+=' (It would react even with cold water.)';if(m.lvl===2&&mode==='steam')txt='Magnesium reacts with steam too (it already reacts with hot water). Mg + H<sub>2</sub>O → MgO + H<sub>2</sub>.';
  tag.textContent=m.lvl===4?'Catches fire!':'Hydrogen gas';L.say(txt);});
})();
