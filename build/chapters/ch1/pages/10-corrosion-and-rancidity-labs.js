(function(){
var r=document.getElementById('ru-r'),msg=document.getElementById('ru-msg');
function rust(){var d=+r.value,t=d/30;
  document.getElementById('ru-day').textContent='Day '+d;
  document.getElementById('ru-spots').setAttribute('opacity',Math.min(1,t*1.3).toFixed(2));
  msg.innerHTML=d<4?'All three nails are shiny grey. Drag the slider to let days pass.':
   d<15?'The nail in <b>damp air</b> is getting reddish-brown spots of <b>rust</b>. The painted nail and the nail in dry air are still fine.':
   'The nail in damp air is badly <b>rusted</b>. The <b>painted</b> nail (no contact with air and water) and the nail in <b>dry air</b> (no moisture) have not rusted. Rusting needs <b>both</b> air and moisture.';}
r.addEventListener('input',rust);rust();

var c=document.getElementById('ch-r'),cm=document.getElementById('ch-msg');
function chips(){var w=+c.value,t=w/12;
  document.getElementById('ch-wk').textContent='Week '+w;
  document.querySelectorAll('#ch-a ellipse').forEach(function(e){e.setAttribute('fill',mix('#f4c542','#a88a3a',Math.min(1,t*1.2)));});
  document.getElementById('ch-smell').setAttribute('opacity',Math.max(0,(t-.3)*1.5).toFixed(2));
  document.getElementById('ch-l').textContent=t>.5?'Rancid: bad smell and taste':'';
  cm.innerHTML=w<2?'Two packets, same chips. One has ordinary air inside, the other is filled with nitrogen. Drag the slider.':
   w<7?'The oil in the chips in the <b>air packet</b> is slowly being <b>oxidised</b> by oxygen. They are starting to look dull.':
   'The chips in the air packet have become <b>rancid</b>: bad smell and taste. The chips in the <b>nitrogen</b> packet are still fresh, because there is no oxygen to oxidise the oil.';}
c.addEventListener('input',chips);chips();
})();
