(function(){
function U(a,r){return [r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];}
var r=3,A1=-35,A2=35;
function fig(mode,a1,a2,lab){var P={O:[0,0],A:U(a1,r),B:U(a2,r),P:U((a1+a2)/2,r),Q:U((a1+a2)/2+180,r)},S={pts:P,circ:[['O',r]],segs:[],off:{O:[-1,0],P:[1,0],Q:[-1,0]},W:320,label:lab};
  S.off.A=[0.5,-1];S.off.B=[0.5,1];
  if(mode==='sec'){S.wedge=[['O',r,a1,a2,{fill:'rgba(109,40,217,.30)'}],['O',r,a2,a1+360,{fill:'rgba(224,138,0,.14)'}]];S.segs=[['O','A',{w:2.4}],['O','B',{w:2.4}]];}
  else{S.wedge=[['O',r,a1,a2,{fill:'rgba(109,40,217,.30)',seg:1}],['O',r,a2,a1+360,{fill:'rgba(224,138,0,.14)',seg:1}]];S.segs=[['A','B',{w:2.4,color:'#c62828'}]];}
  return geoSVG(S);}
$('g-sec').innerHTML=fig('sec',A1,A2,'Minor sector OAPB (dark), major sector OAQB (light)');
$('g-seg').innerHTML=fig('seg',A1,A2,'Minor segment APB (dark), major segment AQB (light)');
function run(){var a=+$('ss-a').value,m=$('ss-m').value;$('ss-al').textContent=a;
  var a1=-a/2,a2=a/2;$('ss-g').innerHTML=fig(m,a1,a2,m==='sec'?'Sectors':'Segments');
  var L=[];
  if(m==='sec'){L.push('Dark region OAPB: angle '+a+'°, which is '+(a/360*100).toFixed(1)+'% of the circle.');L.push('Light region OAQB: angle 360° − '+a+'° = '+(360-a)+'°.');
    L.push(a<180?'The dark one is the <b>minor sector</b>.':(a>180?'Now the dark one is bigger: it is the <b>major sector</b>, and the light one is the minor sector.':'Both are <b>semicircles</b> (180° each).'));}
  else{L.push('Chord AB cuts the circle into the dark piece APB and the light piece AQB.');
    L.push(a<180?'The dark one (on the side away from the centre) is the <b>minor segment</b>.':(a>180?'Now the centre is inside the dark piece, so it is the <b>major segment</b>.':'AB passes through the centre: it is a diameter, and both pieces are <b>semicircles</b>.'));
    L.push('Notice: the minor segment never contains the centre O.');}
  $('ss-o').innerHTML=L.join('<br>');}
['ss-a','ss-m'].forEach(function(id){$(id).addEventListener('input',run);$(id).addEventListener('change',run);});run();
})();
