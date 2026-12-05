(function(){
var g=document.getElementById('rt-g'),h='';
[['A',140,'Air + water','#dceaf7',0],['B',320,'Water only (no air)','#dceaf7',1],['C',500,'Dry air only','#ffffff',2]].forEach(function(t){var x=t[1];
  h+='<path d="M'+(x-29)+' 110 H'+(x+29)+' V230 A29 29 0 0 1 '+(x-29)+' 230 Z" fill="'+t[3]+'"/>';
  if(t[4]===1)h+='<rect x="'+(x-29)+'" y="100" width="58" height="12" fill="#f2d27a" opacity=".8"/>';
  if(t[4]===2)h+='<g fill="#f4f3ef" stroke="#b4b2a9"><circle cx="'+(x-12)+'" cy="248" r="6"/><circle cx="'+(x+6)+'" cy="252" r="6"/><circle cx="'+(x)+'" cy="240" r="5"/><circle cx="'+(x+14)+'" cy="244" r="5"/></g>';
  h+='<rect x="'+(x-10)+'" y="80" width="6" height="150" fill="#8f969b" id="rt-n'+t[0]+'"/><rect x="'+(x+4)+'" y="80" width="6" height="150" fill="#8f969b" id="rt-m'+t[0]+'"/>'+
  '<g id="rt-s'+t[0]+'" fill="#a0522d" opacity="0"><rect x="'+(x-11)+'" y="120" width="8" height="18" rx="3"/><rect x="'+(x+3)+'" y="150" width="8" height="22" rx="3"/><rect x="'+(x-11)+'" y="190" width="8" height="14" rx="3"/><rect x="'+(x+3)+'" y="100" width="8" height="12" rx="3"/></g>'+
  '<path d="M'+(x-30)+' 70 V230 A30 30 0 0 0 '+(x+30)+' 230 V70" fill="none" stroke="#888780" stroke-width="2"/><rect x="'+(x-34)+'" y="58" width="68" height="16" rx="4" fill="#9a7650"/>'+
  '<text x="'+x+'" y="48" font-size="18" font-weight="800" fill="#1f2430">'+t[0]+'</text><text x="'+x+'" y="292" font-size="14" font-weight="800" fill="#1f2430">'+t[2]+'</text>';});
g.innerHTML=h;
var r=document.getElementById('rt-r'),msg=document.getElementById('rt-msg');
function upd(){var d=+r.value,t=d/7;document.getElementById('rt-day').textContent='Day '+Math.floor(d);
  document.getElementById('rt-sA').setAttribute('opacity',Math.min(1,t*1.4).toFixed(2));
  ['rt-nA','rt-mA'].forEach(function(id){document.getElementById(id).setAttribute('fill',mix('#8f969b','#8a5a3a',Math.min(1,t)));});
  msg.innerHTML=d<1?'All nails are clean and grey. Drag the slider to let days pass.':d<4?'Tube A: reddish-brown spots of <b>rust</b> are appearing. Tubes B and C: no change.':'Tube A: the nails are clearly <b>rusted</b>. Tube B (no air) and tube C (no moisture): <b>no rust</b>. Iron needs <b>both air and water</b> to rust.';}
r.addEventListener('input',upd);upd();
})();
