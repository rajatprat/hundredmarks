(function(){
/* schematic circuit */
var s='',R='#d7261e',K='#1f2430',G='#1b9e4b';
s+='<text x="20" y="30" font-weight="800">Mains</text>';
s+='<line x1="20" y1="70" x2="660" y2="70" stroke="'+R+'" stroke-width="4"/><line x1="20" y1="120" x2="660" y2="120" stroke="'+K+'" stroke-width="4"/><line x1="20" y1="170" x2="660" y2="170" stroke="'+G+'" stroke-width="4"/>';
s+='<text x="24" y="62" font-size="13" fill="'+R+'" font-weight="800">live (red)</text><text x="24" y="112" font-size="13" font-weight="800">neutral (black)</text><text x="24" y="162" font-size="13" fill="'+G+'" font-weight="800">earth (green)</text>';
s+='<rect x="140" y="58" width="44" height="24" rx="4" fill="#fff" stroke="'+K+'" stroke-width="2"/><text x="162" y="74" text-anchor="middle" font-size="11" font-weight="800">FUSE</text>';
s+='<rect x="200" y="50" width="70" height="80" rx="6" fill="#f1f3f7" stroke="'+K+'" stroke-width="2"/><text x="235" y="94" text-anchor="middle" font-size="12" font-weight="800">METER</text>';
s+='<rect x="290" y="50" width="60" height="80" rx="6" fill="#f1f3f7" stroke="'+K+'" stroke-width="2"/><text x="320" y="88" text-anchor="middle" font-size="11" font-weight="800">MAIN</text><text x="320" y="102" text-anchor="middle" font-size="11" font-weight="800">SWITCH</text>';
[[420,'bulb'],[510,'fan'],[600,'iron (metal body)']].forEach(function(a,i){var x=a[0];
  s+='<line x1="'+x+'" y1="70" x2="'+x+'" y2="210" stroke="'+R+'" stroke-width="2.5"/><line x1="'+(x+20)+'" y1="120" x2="'+(x+20)+'" y2="210" stroke="'+K+'" stroke-width="2.5"/>';
  s+='<rect x="'+(x-8)+'" y="200" width="44" height="44" rx="8" fill="#fff" stroke="'+K+'" stroke-width="2"/><text x="'+(x+14)+'" y="266" text-anchor="middle" font-size="12">'+a[1]+'</text>';
  s+='<circle cx="'+x+'" cy="92" r="4" fill="#fff" stroke="'+K+'" stroke-width="2"/><text x="'+(x-6)+'" y="146" text-anchor="end" font-size="10" fill="#5b6272">switch</text><line x1="'+(x-4)+'" y1="140" x2="'+x+'" y2="140" stroke="#5b6272"/>';
  if(i===2)s+='<path d="M'+(x+34)+' 222 L'+(x+48)+' 222 L'+(x+48)+' 170" fill="none" stroke="'+G+'" stroke-width="2.5"/>';});
s+='<text x="672" y="290" text-anchor="end" font-size="12" fill="#5b6272">all appliances are in parallel across live and neutral</text>';
document.getElementById('dc').innerHTML=s;
/* overload tester */
var A=[['LED bulb',10],['Tube light',40],['Ceiling fan',75],['TV',150],['Iron',1000],['Room heater',2000],['Electric oven',2000],['Geyser',3000]],on={},cap=5;
var box=document.getElementById('ov-a'),O=document.getElementById('ov-o');
A.forEach(function(a,i){var b=document.createElement('button');b.textContent=a[0]+' ('+a[1]+' W)';b.onclick=function(){on[i]=!on[i];b.classList.toggle('on',on[i]);upd();};box.appendChild(b);});
document.querySelectorAll('#ov-c button').forEach(function(b){b.onclick=function(){cap=+b.dataset.c;document.querySelectorAll('#ov-c button').forEach(function(x){x.classList.toggle('on',x===b);});upd();};});
function upd(){var P=0,list=[];A.forEach(function(a,i){if(on[i]){P+=a[1];list.push(a[0]);}});var I=P/220;
  document.querySelectorAll('#ov-c button').forEach(function(x){x.classList.toggle('on',+x.dataset.c===cap);});
  O.innerHTML=!list.length?'Switch on appliances. Each draws I = P/V from the 220 V supply; in parallel, the currents add up.':
   'On: '+list.join(', ')+'. Total power = '+P+' W. Current = '+P+'/220 = <b>'+I.toFixed(2)+' A</b> on a '+cap+' A circuit. '+(I>cap?'<span style="color:#b3261e;font-weight:800">OVERLOADED! The '+cap+' A fuse melts and cuts off the supply.</span> Without it, the wires would overheat and could start a fire.':'<span style="color:#1b9e4b;font-weight:800">Safe:</span> below the '+cap+' A rating.');}
upd();
})();
