(function(){
var d=1,core=0,S=document.getElementById('so-s'),O=document.getElementById('so-o'),cx=340,cy=180,L=150,Rr=38;
function draw(){var nPos=d>0?cx+L:cx-L,sPos=d>0?cx-L:cx+L,poles=[[nPos,cy,1],[sPos,cy,-1]],s='';
  var dir=d>0?0:180,starts=[],back=[];[60,75,90,105,120,135].forEach(function(an){[an,-an].forEach(function(b){var t=(b+dir)*Math.PI/180;starts.push([nPos+10*Math.cos(t),cy+10*Math.sin(t)]);});});
  starts.push([nPos+(d>0?10:-10),cy]);back.push([sPos+(d>0?-10:10),cy]);[60,75].forEach(function(an){[an,-an].forEach(function(b){var t=(b+dir+180)*Math.PI/180;back.push([sPos+10*Math.cos(t),cy+10*Math.sin(t)]);});});
  var lines=fieldLines(poles,starts,680,360,12)+fieldLines([[sPos,cy,1],[nPos,cy,-1]],back,680,360,12).replace(/rotate\(([-0-9.]+)\)/g,function(m,a){return 'rotate('+(+a+180)+')';});s+=lines;
  /* inside straight lines */
  [-24,-12,0,12,24].forEach(function(o){s+='<line x1="'+(cx-L)+'" y1="'+(cy+o)+'" x2="'+(cx+L)+'" y2="'+(cy+o)+'" stroke="#5f5e5a" stroke-width="1.6"/><path d="M-6 -5 L4 0 L-6 5" fill="none" stroke="#d7261e" stroke-width="2.2" transform="translate('+cx+' '+(cy+o)+') rotate('+(d>0?0:180)+')"/>';});
  if(core)s+='<rect x="'+(cx-L-25)+'" y="'+(cy-16)+'" width="'+(2*L+50)+'" height="32" fill="#9aa1ad" opacity=".75"/>';
  for(var i=0;i<=14;i++){var x=cx-L+i*(2*L/14);s+='<ellipse cx="'+x+'" cy="'+cy+'" rx="7" ry="'+Rr+'" fill="none" stroke="#c26a2b" stroke-width="3"/>';}
  s+='<text x="'+nPos+'" y="'+(cy-Rr-14)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#d7261e">N</text><text x="'+sPos+'" y="'+(cy-Rr-14)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#1d6fd6">S</text>';
  s+=compass(nPos+(d>0?70:-70),cy,d>0?0:180)+compass(sPos+(d>0?-70:70),cy,d>0?0:180);
  S.innerHTML=s;
  document.querySelectorAll('#so-d button').forEach(function(b){b.classList.toggle('on',+b.dataset.d===d);});document.querySelectorAll('#so-i button').forEach(function(b){b.classList.toggle('on',+b.dataset.i===core);});
  O.innerHTML='Field lines come out of the '+(d>0?'right':'left')+' end and go into the '+(d>0?'left':'right')+' end, just like a bar magnet: the '+(d>0?'right':'left')+' end is <b>N</b>. Inside, the lines are <b>parallel and equally spaced</b>: a uniform field.'+(core?' With a <b>soft iron core</b>, the iron becomes strongly magnetised: an <b>electromagnet</b>.':' Reverse the current and the poles swap.');}
document.querySelectorAll('#so-d button').forEach(function(b){b.onclick=function(){d=+b.dataset.d;draw();};});
document.querySelectorAll('#so-i button').forEach(function(b){b.onclick=function(){core=+b.dataset.i;draw();};});draw();
})();
