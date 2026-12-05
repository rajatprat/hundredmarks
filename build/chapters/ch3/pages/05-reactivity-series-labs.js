(function(){
var L=Lab('lab-cufe','<b>Your turn:</b> a copper wire in pale green iron sulphate, and an iron nail in blue copper sulphate. Wait 20 minutes.');
L.btn('wait').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var ok=await L.tw(6000,function(t){var e=ease(t);L.$('cf-clock').textContent=Math.round(20*t)+' min';
    L.$('cf-sol').setAttribute('fill',mix('#4a90d9','#bcdcb4',e));L.$('cf-nail').setAttribute('fill',mix('#8f969b','#a0522d',e));L.$('cf-tip').setAttribute('fill',mix('#8f969b','#a0522d',e));if(t>.3)L.sign('colour');},my);
  if(!ok)return;L.$('cf-r1').textContent='No change';L.$('cf-r2').textContent='Brown coating, blue faded';
  L.say('The <b>copper wire</b> in iron sulphate: <b>no change</b>. The <b>iron nail</b> in copper sulphate: brown copper coating, and the blue faded to pale green. Iron displaced copper, so <b>iron is more reactive than copper</b>.');});

var S=[['K','Potassium'],['Na','Sodium'],['Ca','Calcium'],['Mg','Magnesium'],['Al','Aluminium'],['Zn','Zinc'],['Fe','Iron'],['Pb','Lead'],['H','[Hydrogen]'],['Cu','Copper'],['Hg','Mercury'],['Ag','Silver'],['Au','Gold']];
var g=document.getElementById('rs-list'),h='';
S.forEach(function(s,i){var y=14+i*28,t=i/12,c=mix('#d7261e','#3a6fd6',t);
  h+='<rect x="150" y="'+y+'" width="'+(300-i*12)+'" height="24" rx="6" fill="'+(s[0]==='H'?'#f1f2f5':c)+'" opacity="'+(s[0]==='H'?1:.85)+'"/>'+
  '<text x="162" y="'+(y+17)+'" font-family="Nunito, sans-serif" font-size="15" font-weight="800" fill="'+(s[0]==='H'?'#5b6272':'#fff')+'">'+s[0]+'  '+s[1]+'</text>';});
h+='<text x="40" y="30" font-family="Nunito, sans-serif" font-size="14" font-weight="800" fill="#b3261e">Most</text><text x="40" y="48" font-family="Nunito, sans-serif" font-size="14" font-weight="800" fill="#b3261e">reactive</text>'+
 '<line x1="70" y1="60" x2="70" y2="340" stroke="#5b6272" stroke-width="2"/><path d="M64 334 L70 346 L76 334 Z" fill="#5b6272"/>'+
 '<text x="40" y="370" font-family="Nunito, sans-serif" font-size="14" font-weight="800" fill="#1d6fd6">Least reactive</text>'+
 '<text x="500" y="140" font-family="Nunito, sans-serif" font-size="13" fill="#5b6272">above H: displace</text><text x="500" y="158" font-family="Nunito, sans-serif" font-size="13" fill="#5b6272">hydrogen from acids</text>'+
 '<text x="500" y="300" font-family="Nunito, sans-serif" font-size="13" fill="#5b6272">below H: do not</text>';
g.innerHTML=h;

var Q=[{m:'B',a:0,why:'B displaces iron (so B &gt; Fe) but not zinc (so Zn &gt; B). B sits between Zn and Fe.'},
 {m:'A',a:1,why:'A displaces copper (A &gt; Cu) but not iron (Fe &gt; A). A sits between Fe and Cu.'},
 {m:'C',a:2,why:'C displaces only silver (C &gt; Ag) and nothing else (Cu &gt; C). C sits between Cu and Ag.'},
 {m:'D',a:3,why:'D displaces nothing, not even silver. D is below Ag.'}];
var OPT=['Between Zn and Fe','Between Fe and Cu','Between Cu and Ag','Below Ag'];
var box=document.getElementById('abcd-q'),msg=document.getElementById('abcd-msg'),ok={};
Q.forEach(function(q,i){var d=document.createElement('div');d.style.margin='8px 0';d.innerHTML='<b>Metal '+q.m+':</b> ';var p=document.createElement('div');p.className='pick';p.style.margin='4px 0';
  OPT.forEach(function(o,j){var b=document.createElement('button');b.textContent=o;b.onclick=function(){p.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.style.borderColor='';x.style.color='';});
    if(j===q.a){b.classList.add('on');ok[q.m]=1;msg.innerHTML='<span class="ok">Correct!</span> '+q.why;}else{b.style.borderColor='#b3261e';b.style.color='#b3261e';delete ok[q.m];msg.innerHTML='<span class="bad">Not quite.</span> Look at metal '+q.m+'\'s row again: which solutions did it displace?';}
    if(Object.keys(ok).length===4)msg.innerHTML+='<br><b>All placed!</b> Order of decreasing reactivity: <b>B &gt; A &gt; C &gt; D</b>.';};p.appendChild(b);});
  d.appendChild(p);box.appendChild(d);});
})();
