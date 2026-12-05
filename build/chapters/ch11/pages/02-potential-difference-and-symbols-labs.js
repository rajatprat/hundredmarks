(function(){
var s='',rows=[
 ['An electric cell',function(x,y){var c=cCell(x,y,1);return cWire([[x-50,y],[c.l,y]])+cWire([[c.r,y],[x+50,y]])+c.svg;}],
 ['A battery (combination of cells)',function(x,y){var c=cCell(x,y,3);return cWire([[x-60,y],[c.l,y]])+cWire([[c.r,y],[x+60,y]])+c.svg;}],
 ['Plug key or switch (open)',function(x,y){var k=cKey(x,y,false);return cWire([[x-50,y],[k.l,y]])+cWire([[k.r,y],[x+50,y]])+k.svg;}],
 ['Plug key or switch (closed)',function(x,y){var k=cKey(x,y,true);return cWire([[x-50,y],[k.l,y]])+cWire([[k.r,y],[x+50,y]])+k.svg;}],
 ['A wire joint',function(x,y){return cWire([[x-50,y],[x+50,y]])+cWire([[x,y],[x,y+22]])+'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#1f2430"/>';}],
 ['Wires crossing without joining',function(x,y){return cWire([[x-50,y],[x+50,y]])+cWire([[x,y-20],[x,y+20]]);}],
 ['Electric bulb',function(x,y){var b=cBulb(x,y);return cWire([[x-50,y],[b.l,y]])+cWire([[b.r,y],[x+50,y]])+b.svg;}],
 ['A resistor of resistance R',function(x,y){var r=cRes(x,y);return cWire([[x-50,y],[r.l,y]])+cWire([[r.r,y],[x+50,y]])+r.svg;}],
 ['Variable resistance (rheostat)',function(x,y){var r=cRes(x,y);return cWire([[x-50,y],[r.l,y]])+cWire([[r.r,y],[x+50,y]])+r.svg+'<line x1="'+(x-26)+'" y1="'+(y+16)+'" x2="'+(x+24)+'" y2="'+(y-18)+'" stroke="#1f2430" stroke-width="2"/><path d="M'+(x+16)+' '+(y-19)+' L'+(x+26)+' '+(y-20)+' L'+(x+22)+' '+(y-10)+'" fill="none" stroke="#1f2430" stroke-width="2"/>';}],
 ['Ammeter',function(x,y){var m=cMeter(x,y,'A');return cWire([[x-50,y],[m.l,y]])+cWire([[m.r,y],[x+50,y]])+m.svg;}],
 ['Voltmeter',function(x,y){var m=cMeter(x,y,'V');return cWire([[x-50,y],[m.l,y]])+cWire([[m.r,y],[x+50,y]])+m.svg;}]];
rows.forEach(function(r,i){var col=i%2,row=Math.floor(i/2),x=col?510:170,y=40+row*86;
  s+='<rect x="'+(col?350:10)+'" y="'+(y-34)+'" width="320" height="76" rx="10" fill="#f7f8fb" stroke="#e3e6ec"/>';
  s+=r[1](x,y)+'<text x="'+(col?510:170)+'" y="'+(y+34)+'" text-anchor="middle" font-size="13" fill="#5b6272">'+(i+1)+'. '+r[0]+'</text>';});
document.getElementById('sym').innerHTML=s;
})();
