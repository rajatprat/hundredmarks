(function(){
var k=0,S=document.getElementById('sc-s'),O=document.getElementById('sc-o');
var SET=[['#2f6fe0','Fine air molecules scatter mostly <b>blue</b> light sideways (the blue lines) and let more red pass straight through. Seen from the ground, the scattered light fills the sky: <b>blue sky</b>.',6,3],
 ['#6aa0e8','Medium-sized particles scatter some longer wavelengths too, so the scattered light is a paler, whitish blue (like a hazy sky).',10,4],
 ['#f4f4f4','Large particles, like cloud droplets, scatter <b>all colours</b> almost equally, so the scattered light looks <b>white</b>. That is why clouds are white.',16,6],
 [null,'With <b>no atmosphere</b>, there is nothing to scatter the light. The beam goes straight on and nothing reaches your eye from the sides: the sky looks <b>dark</b>, as it does to astronauts.',0,0]];
function draw(){var c=SET[k],s='<rect x="0" y="0" width="680" height="280" fill="'+(k===3?'#0f1b33':'#eef3f9')+'"/>';
  s+='<rect x="0" y="125" width="680" height="30" fill="#fff6c9" opacity="'+(k===3?.95:.85)+'"/><text x="10" y="145" font-weight="800" fill="'+(k===3?'#fff':'#1f2430')+'">Sunlight (white)</text>';
  if(c[2]){for(var i=0;i<9;i++){var x=190+i*52,y=140+(i%2?-4:4);s+='<circle cx="'+x+'" cy="'+y+'" r="'+c[2]+'" fill="#9aa1ad" stroke="#5f5e5a"/>';
      var ang=(i%2?-1:1)*(50+i*7)*Math.PI/180;var x2=x+Math.cos(ang)*70,y2=y+Math.sin(ang)*-70*(i%2?-1:1);
      s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+20*(i%3-1))+'" y2="'+(i%2?y+80:y-80)+'" stroke="'+c[0]+'" stroke-width="'+c[3]+'" stroke-linecap="round" opacity=".9"/>';}}
  
  s+='<g transform="translate(560 240)"><ellipse rx="18" ry="11" fill="#fff" stroke="#1f2430" stroke-width="2"/><circle r="5" fill="#1f2430"/></g><text x="585" y="266" font-size="13" fill="'+(k===3?'#fff':'#5b6272')+'">your eye</text>';
  s+='<rect x="20" y="215" width="120" height="50" rx="8" fill="'+(k===3?'#000':c[0]==='#f4f4f4'?'#ffffff':c[0])+'" stroke="#5f5e5a"/><text x="80" y="208" text-anchor="middle" font-size="13" fill="'+(k===3?'#fff':'#5b6272')+'">colour of the sky</text>';
  S.innerHTML=s;O.innerHTML=c[1];document.querySelectorAll('#sc-k button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===k);});}
document.querySelectorAll('#sc-k button').forEach(function(b){b.onclick=function(){k=+b.dataset.k;draw();};});draw();
})();
