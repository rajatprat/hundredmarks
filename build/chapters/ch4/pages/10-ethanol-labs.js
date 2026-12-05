(function(){
var L=Lab('lab-na','<b>Your turn:</b> the beaker has absolute ethanol. Drop in a rice-grain-sized piece of sodium.');
L.onReset=function(){L.btn('test').disabled=true;};
L.btn('drop').addEventListener('click',async function(){var my=L.tok;this.disabled=true;var m=L.$('na-m'),bub=L.$('na-bub'),last=0;
  if(!await L.tw(600,function(t){m.setAttribute('y',(50+190*t*t).toFixed(1));},my))return;
  L.sign('gas');L.say('<b>Steady fizzing!</b> Bubbles of gas rise from the sodium. (It is gentler than sodium in water: no fire, no darting around.)');
  var ok=await L.tw(5000,function(t){m.setAttribute('width',(16*(1-t*.75)).toFixed(1));m.setAttribute('x',(320-8*(1-t*.75)).toFixed(1));
    if(t-last>.018){last=t;var x=320+rand(-8,8),b=L.dot(bub,{cx:x.toFixed(1),cy:240,r:rand(1.5,3).toFixed(1)});L.tw(800,function(u){b.setAttribute('cy',(240-100*u).toFixed(1));},my).then(function(){b.remove();});}},my);
  if(!ok)return;L.btn('test').disabled=false;
  L.say('The sodium has nearly disappeared, and gas was given off. Which gas? Test it with a burning splinter.');});
L.btn('test').addEventListener('click',async function(){var my=L.tok;this.disabled=true;var s=L.$('na-spl'),p=L.$('na-pop');s.setAttribute('opacity',1);
  if(!await L.tw(700,function(t){s.setAttribute('transform','translate('+(80*(1-t)).toFixed(0)+' 0)');},my))return;
  L.$('na-sf').setAttribute('opacity',0);p.setAttribute('opacity',1);L.sign('pop');
  await L.tw(500,function(t){p.setAttribute('font-size',(26+14*t).toFixed(0));},my);
  L.say('<b>Pop!</b> The gas burns with a pop sound: it is <b>hydrogen</b>. 2Na + 2CH<sub>3</sub>CH<sub>2</sub>OH → 2CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>Na<sup>+</sup> (sodium ethoxide) + H<sub>2</sub>.');});
/* dehydration diagram */
var e=lineSVG({atoms:[['C',140,95],['C',210,95],['H',140,40],['H',140,150],['H',85,95],['H',210,40],['O',210,150],['H',258,150],['H',265,95]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[6,7,1],[1,8,1]]},{fs:18});
var p=lineSVG({atoms:[['C',470,95],['C',530,95],['H',430,55],['H',430,135],['H',570,55],['H',570,135]],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},{fs:18});
document.getElementById('dh').innerHTML=e+'<ellipse cx="140" cy="150" rx="18" ry="16" fill="none" stroke="#e24b4a" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="234" cy="150" rx="40" ry="17" fill="none" stroke="#e24b4a" stroke-width="2" stroke-dasharray="5 4"/>'
 +'<text x="200" y="192" text-anchor="middle" font-family="Nunito, sans-serif" font-size="13" fill="#b3261e" font-weight="800">this H + this OH leave as H₂O</text>'
 +'<g font-family="Nunito, sans-serif" font-size="14" fill="#5b6272" text-anchor="middle"><text x="385" y="82">conc. H₂SO₄</text><text x="385" y="124">443 K</text></g><path d="M345 100 H425" stroke="#1f2430" stroke-width="2.5" marker-end="url(#ar)"/><defs><marker id="ar" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" transform="scale(1.2)" fill="#1f2430"/></marker></defs>'
 +p+'<text x="596" y="102" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#1f2430">+ H₂O</text>';
})();
