(function(){
var S=document.getElementById('bm-s'),show=true,cs=[[120,190],[560,190],[340,90]],cx=340,cy=190,hw=90;
var poles=[[cx+hw-12,cy,1],[cx-hw+12,cy,-1]];
var starts=[[poles[0][0]+8,cy]];[40,52,64,76,90,105,120,135,150].forEach(function(a){[a,-a].forEach(function(b){var t=b*Math.PI/180;starts.push([poles[0][0]+8*Math.cos(t),cy+8*Math.sin(t)]);});});
/* mirror image: trace from S backwards for symmetry on the far side */
var back=[[poles[1][0]-8,cy]];[40,52,64].forEach(function(a){[180-a,-(180-a)].forEach(function(b){var t=b*Math.PI/180;back.push([poles[1][0]+8*Math.cos(t),cy+8*Math.sin(t)]);});});
var lines=fieldLines(poles,starts,680,380,8)+fieldLines([[poles[1][0],cy,1],[poles[0][0],cy,-1]],back,680,380,8).replace(/rotate\(([-0-9.]+)\)/g,function(m,a){return 'rotate('+(+a+180)+')';});
function draw(){var s='';if(show)s+=lines;
  s+='<rect x="'+(cx-hw)+'" y="'+(cy-20)+'" width="'+hw+'" height="40" fill="#1d6fd6"/><rect x="'+cx+'" y="'+(cy-20)+'" width="'+hw+'" height="40" fill="#d7261e"/>';
  s+='<text x="'+(cx-hw+18)+'" y="'+(cy+7)+'" fill="#fff" font-weight="800" font-size="20">S</text><text x="'+(cx+hw-30)+'" y="'+(cy+7)+'" fill="#fff" font-weight="800" font-size="20">N</text>';
  cs.forEach(function(p){var b=magB(poles,p[0],p[1]);s+=compass(p[0],p[1],Math.atan2(b[1],b[0])*180/Math.PI);});
  S.innerHTML=s;document.querySelectorAll('#bm-k button').forEach(function(b){b.classList.toggle('on',(b.dataset.k==='1'&&show)||(b.dataset.k==='0'&&!show));});}
S.addEventListener('click',function(e){var r=S.getBoundingClientRect(),x=(e.clientX-r.left)*680/r.width,y=(e.clientY-r.top)*380/r.height;
  if(x>cx-hw-10&&x<cx+hw+10&&y>cy-30&&y<cy+30)return;cs.push([x,y]);if(cs.length>14)cs.shift();draw();
  var b=magB(poles,x,y),m=Math.hypot(b[0],b[1]);document.getElementById('bm-o').innerHTML='Compass placed. Its north pole (red) points along the field line there. '+(m>2e-4?'You are close to a pole: the field is <b>strong</b> here (lines crowded).':'Far from the poles the field is <b>weaker</b> (lines spread out).');});
document.querySelectorAll('#bm-k button').forEach(function(b){b.onclick=function(){if(b.dataset.k==='c')cs=[];else show=b.dataset.k==='1';draw();};});
draw();
})();
