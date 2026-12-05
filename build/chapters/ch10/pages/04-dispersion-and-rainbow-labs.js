(function(){
var k=1,S=document.getElementById('dp-s'),O=document.getElementById('dp-o');
var COL=[['Violet','#7f3fbf',1.64],['Indigo','#4b3fbf',1.615],['Blue','#1d6fd6',1.59],['Green','#1b9e4b',1.565],['Yellow','#e3b91b',1.54],['Orange','#ef8a1e',1.515],['Red','#d7261e',1.49]];
var A=[230,60],B=[120,280],C=[340,280];
function L(p,q,c,w){return '<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||2.2)+'"/>';}
function draw(){var s='<polygon points="'+A+' '+B+' '+C+'" fill="#e3f1fb" stroke="#378add" stroke-width="2.5"/>';
  var t0=prismTrace(A,B,C,0.55,50,1.53);var P=[t0.E[0]-t0.d0[0]*170,t0.E[1]-t0.d0[1]*170];
  s+='<rect x="'+(P[0]-14)+'" y="'+(P[1]-30)+'" width="8" height="60" fill="#444441"/>';
  s+=L(P,t0.E,'#f2c230',5)+'<text x="'+(P[0]+4)+'" y="'+(P[1]-36)+'" font-weight="800">White light</text>';
  if(k===1){var labs=[];COL.forEach(function(c,j){var t=prismTrace(A,B,C,0.55,50,c[2]);var end=segHit(t.F,t.d2,[640,20],[640,330]);var q=end?end[1]:[t.F[0]+t.d2[0]*300,t.F[1]+t.d2[1]*300];
      s+=L(t.E,t.F,c[1],1.6)+L(t.F,q,c[1],2.6);labs.push([q[1],c]);});
    labs.sort(function(a,b){return a[0]-b[0];});var y0=labs[3][0]-3*17;labs.forEach(function(l,j){var ty=y0+j*17;s+='<line x1="642" y1="'+l[0].toFixed(1)+'" x2="652" y2="'+ty+'" stroke="'+l[1][1]+'"/><text x="655" y="'+(ty+4)+'" font-size="12" font-weight="800" fill="'+l[1][1]+'">'+l[1][0]+'</text>';});s+='<line x1="640" y1="20" x2="640" y2="330" stroke="#5f5e5a" stroke-width="4"/><text x="632" y="16" text-anchor="end" font-size="13" fill="#5b6272">screen</text>';
    O.innerHTML='Each colour bends by a different amount. <b>Red</b> (top) is bent the <b>least</b>; <b>violet</b> (bottom) the <b>most</b>. The band VIBGYOR on the screen is the <b>spectrum</b>.';}
  else{var A2=[470,300],B2=[580,80],C2=[360,80];s+='<polygon points="'+A2+' '+B2+' '+C2+'" fill="#e3f1fb" stroke="#378add" stroke-width="2.5"/>';
    var exitPts=[];COL.forEach(function(c){var t=prismTrace(A,B,C,0.55,50,c[2]);var h=segHit(t.F,t.d2,C2,A2);if(!h)return;s+=L(t.E,t.F,c[1],1.6)+L(t.F,h[1],c[1],2.4);
      var ac=[A2[0]-C2[0],A2[1]-C2[1]],Ln=Math.hypot(ac[0],ac[1]),n=[-ac[1]/Ln,ac[0]/Ln];var d1=snellV(t.d2,n,1/c[2]);var h2=segHit(h[1],d1,A2,B2)||segHit(h[1],d1,B2,C2);if(!h2)return;
      s+=L(h[1],h2[1],c[1],1.6);exitPts.push(h2[1]);});
    if(exitPts.length){var m=exitPts[Math.floor(exitPts.length/2)];s+='<line x1="'+m[0]+'" y1="'+m[1]+'" x2="690" y2="'+(m[1]-(t0.d0[1]/t0.d0[0])*(690-m[0])).toFixed(1)+'" stroke="#f2c230" stroke-width="6"/><text x="690" y="'+(m[1]-40)+'" text-anchor="end" font-weight="800">White light again</text>';}
    O.innerHTML='Newton placed an identical prism <b>upside down</b>. It bends each colour back by the same amount, so all seven colours recombine and <b>white light</b> comes out. Conclusion: sunlight is made of these seven colours.';}
  S.innerHTML=s;document.querySelectorAll('#dp-k button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===k);});}
document.querySelectorAll('#dp-k button').forEach(function(b){b.onclick=function(){k=+b.dataset.k;draw();};});draw();
})();
