(function(){
var n=1,R=4.0,rec=[],C=document.getElementById('oh-c'),G=document.getElementById('oh-g'),T=document.getElementById('oh-t'),O=document.getElementById('oh-o');
var noise=[0,0.02,-0.03,0.01,-0.02];
function V(){return 1.5*n*(1-0.02*n)+noise[n];}
function draw(){var v=V(),i=v/R;
  var c=cCell(110,40,n),a=cMeter(330,40,'A',i.toFixed(2)+' A'),k=cKey(360,150,true),w=cRes(200,150,'nichrome XY'),vm=cMeter(200,220,'V',v.toFixed(2)+' V');
  var s=cWire([[c.r,40],[a.l,40]])+cWire([[a.r,40],[380,40],[380,150],[k.r,150]])+cWire([[k.l,150],[w.r,150]])+cWire([[w.l,150],[30,150],[30,40],[c.l,40]]);
  s+=cWire([[w.l-10,150],[w.l-10,220],[vm.l,220]])+cWire([[vm.r,220],[w.r+10,220],[w.r+10,150]])+'<circle cx="'+(w.l-10)+'" cy="150" r="4" fill="#1f2430"/><circle cx="'+(w.r+10)+'" cy="150" r="4" fill="#1f2430"/>';
  s+=c.svg+a.svg+k.svg+w.svg+vm.svg;C.innerHTML=s;
  /* graph */var g='',x0=40,y0=210,W=240,H=190,imax=1.6,vmax=6.4;
  g+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+W)+'" y2="'+y0+'" stroke="#1f2430" stroke-width="2"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0-H)+'" stroke="#1f2430" stroke-width="2"/>';
  g+='<text x="'+(x0+W)+'" y="'+(y0+30)+'" text-anchor="end" font-size="13" font-weight="800">Current I (A) →</text><text x="'+(x0-6)+'" y="'+(y0-H-6)+'" font-size="13" font-weight="800">V (V)</text>';
  for(var q=0;q<=4;q++){var xx=x0+W*q*0.4/imax,yy=y0-H*q*1.6/vmax;g+='<text x="'+xx+'" y="'+(y0+16)+'" font-size="11" text-anchor="middle">'+(q*0.4).toFixed(1)+'</text><text x="'+(x0-6)+'" y="'+(yy+4)+'" font-size="11" text-anchor="end">'+(q*1.6).toFixed(1)+'</text>';}
  if(rec.length>=2){var m=rec.reduce(function(s,r){return s+r[1]/r[0];},0)/rec.length;g+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+W)+'" y2="'+(y0-H*m*imax/vmax)+'" stroke="#1d6fd6" stroke-width="2" stroke-dasharray="6 5"/>';}
  rec.forEach(function(r){g+='<circle cx="'+(x0+W*r[0]/imax)+'" cy="'+(y0-H*r[1]/vmax)+'" r="5" fill="#d7261e"/>';});
  G.innerHTML=g;
  document.querySelectorAll('#oh-n button').forEach(function(b){b.classList.toggle('on',+b.dataset.n===n);});
  O.innerHTML='With <b>'+n+' cell'+(n>1?'s':'')+'</b>: ammeter reads <b>'+i.toFixed(2)+' A</b>, voltmeter reads <b>'+v.toFixed(2)+' V</b> across the nichrome wire. V/I = '+(v/i).toFixed(2)+' Ω. '+(rec.length<4?'Record readings for all four cases.':'All four are in: the points lie on one straight line through the origin, and V/I ≈ <b>'+R.toFixed(1)+' Ω</b> every time. That constant is the <b>resistance</b>.');}
function table(){var h='<tr><th>Cells</th><th>Current I (A)</th><th>Potential difference V (V)</th><th>V/I (Ω)</th></tr>';rec.slice().sort(function(a,b){return a[2]-b[2];}).forEach(function(r){h+='<tr><td>'+r[2]+'</td><td>'+r[0].toFixed(2)+'</td><td>'+r[1].toFixed(2)+'</td><td><b>'+(r[1]/r[0]).toFixed(2)+'</b></td></tr>';});T.innerHTML=h;}
document.querySelectorAll('#oh-n button').forEach(function(b){b.onclick=function(){n=+b.dataset.n;draw();};});
document.getElementById('oh-r').onclick=function(){var v=V(),i=v/R;rec=rec.filter(function(r){return r[2]!==n;});rec.push([i,v,n]);table();draw();};
document.getElementById('oh-x').onclick=function(){rec=[];table();draw();};
draw();
})();
