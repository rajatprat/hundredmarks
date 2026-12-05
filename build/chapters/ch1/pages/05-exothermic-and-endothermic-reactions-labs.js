(function(){
var B={A:{x:40,liq:'#dceaf7',add:'#f7f6f1',end:24,liqEnd:'#dceaf7',name:'potassium sulphate'},
       B:{x:190,liq:'#dceaf7',add:'#ffffff',end:13,liqEnd:'#e4eef8',name:'ammonium nitrate'},
       C:{x:340,liq:'#dceaf7',add:'#f2f1ee',end:33,liqEnd:'#7fb6ea',name:'anhydrous copper sulphate'},
       D:{x:490,liq:'#7fb6ea',add:'#6b6b6b',end:28,liqEnd:'#b9d6c4',name:'iron filings'}};
var g=document.getElementById('tp-beakers'),h='';
Object.keys(B).forEach(function(k){var b=B[k],x=b.x;
  h+='<g id="bk-'+k+'"><rect x="'+(x+6)+'" y="150" width="98" height="110" fill="'+b.liq+'" id="liq-'+k+'"/>'+
  '<g id="pow-'+k+'" opacity="0" fill="'+b.add+'" stroke="#888780" stroke-width=".8"><circle cx="'+(x+30)+'" cy="252" r="5"/><circle cx="'+(x+44)+'" cy="255" r="4"/><circle cx="'+(x+58)+'" cy="252" r="5"/><circle cx="'+(x+72)+'" cy="255" r="4"/><circle cx="'+(x+40)+'" cy="246" r="4"/><circle cx="'+(x+64)+'" cy="246" r="4"/></g>'+
  '<path d="M'+(x)+' 90 L'+(x+6)+' 96 V258 Q'+(x+6)+' 266 '+(x+14)+' 266 H'+(x+96)+' Q'+(x+104)+' 266 '+(x+104)+' 258 V96 L'+(x+110)+' 90" fill="none" stroke="#5f5e5a" stroke-width="2.2"/>'+
  '<rect x="'+(x+80)+'" y="40" width="9" height="200" rx="4.5" fill="#fff" stroke="#888780"/>'+
  '<rect id="mc-'+k+'" x="'+(x+82.5)+'" y="160" width="4" height="74" fill="#e24b4a"/><circle cx="'+(x+84.5)+'" cy="240" r="7" fill="#e24b4a" stroke="#b3261e"/>'+
  '<text x="'+(x+40)+'" y="70" text-anchor="middle" font-weight="800" font-size="22">'+k+'</text>'+
  '<text id="rd-'+k+'" x="'+(x+55)+'" y="292" text-anchor="middle" font-weight="800">25 °C</text>'+
  '<text id="lb-'+k+'" x="'+(x+55)+'" y="312" text-anchor="middle" font-size="14" font-weight="800"></text></g>';});
g.innerHTML=h;
var L=Lab('lab-temp','<b>Your turn:</b> all four start at 25 °C. Add a substance to each beaker and watch its thermometer.');
L.onReset=function(){document.querySelectorAll('#tp-table [data-e],#tp-table [data-r]').forEach(function(td){td.textContent='?';td.className='';});};
function y(T){return 160-(T-25)*4.5;}
['A','B','C','D'].forEach(function(k){
  L.btn(k).addEventListener('click',async function(){
    var my=L.tok,b=B[k];this.disabled=true;
    var pow=L.$('pow-'+k),liq=L.$('liq-'+k),mc=L.$('mc-'+k),rd=L.$('rd-'+k),lb=L.$('lb-'+k);
    pow.setAttribute('opacity',1);
    L.say('Stirring '+b.name+' into beaker '+k+'…');
    var ok=await L.tw(3200,function(t){var e=ease(t),T=25+(b.end-25)*e,top=y(T);
      mc.setAttribute('y',top.toFixed(1));mc.setAttribute('height',(234-top).toFixed(1));
      rd.textContent=Math.round(T)+' °C';
      liq.setAttribute('fill',mix(b.liq,b.liqEnd,e));
      if(k!=='D')pow.setAttribute('opacity',(1-e).toFixed(2));
      else pow.setAttribute('fill',mix('#6b6b6b','#b5651d',e));
    },my);
    if(!ok)return;
    var exo=b.end>25;
    lb.textContent=exo?'Exothermic':'Endothermic';lb.setAttribute('fill',exo?'#b3261e':'#1d6fd6');
    var e=document.querySelector('#tp-table [data-e="'+k+'"]'),r=document.querySelector('#tp-table [data-r="'+k+'"]');
    e.textContent=b.end+' °C';r.textContent=exo?'Exothermic':'Endothermic';r.className=exo?'no':'';r.style.color=exo?'#b3261e':'#1d6fd6';r.style.fontWeight='800';
    var notes={A:'Temperature fell a little (25 → 24 °C). Heat was <b>taken in</b>, so this is <b>endothermic</b>.',
      B:'Temperature fell a lot (25 → 13 °C)! Heat was <b>taken in</b>, so this is <b>endothermic</b>. This is how instant ice packs work.',
      C:'Temperature rose (25 → 33 °C), and the white powder turned the water <b>blue</b>. Heat was <b>given out</b>, so this is <b>exothermic</b>.',
      D:'Temperature rose a little (25 → 28 °C). The iron filings turned brownish and the blue colour started to fade. Heat was <b>given out</b>, so this is <b>exothermic</b>.'};
    L.say('<b>Beaker '+k+':</b> '+notes[k]);
  });
});
})();
