(function(){
function foot(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy];}
function lerp(a,b,t){return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
function d(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
function ar(a,b,c){return Math.abs((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))/2;}
function f2(x){return (Math.round(x*100)/100).toFixed(2);}
var A=[2,4.2],B=[0,0],C=[6,0],D=lerp(A,B,0.6),E=lerp(A,C,0.6),M=foot(D,A,C),N=foot(E,A,B);
drawFigs({'g-proof':{pts:{A:A,B:B,C:C,D:D,E:E,M:M,N:N},segs:[['A','B'],['B','C'],['C','A'],['D','E',{color:'#c62828'}],['B','E',{dash:true,color:'#6b7280'}],['C','D',{dash:true,color:'#6b7280'}],['D','M',{color:'#2e7d32',w:1.6}],['E','N',{color:'#2e7d32',w:1.6}]],par:[['D','E',1],['B','C',1]],right:[['A','M','D'],['A','N','E']],off:{M:[0.9,0.5],N:[-0.9,0.5],D:[-1,0],E:[1,0]},W:380,label:'Figure for the proof of the Basic Proportionality Theorem'},
 'g-q1a':{pts:{A:[2.2,4.5],B:[0,0],C:[5,0],D:[1.47,3],E:[3.13,3]},segs:[['A','B'],['B','C'],['C','A'],['D','E',{color:'#c62828'}]],par:[['D','E',1],['B','C',1]],lens:[['A','D','1.5 cm'],['D','B','3 cm'],['A','E','1 cm'],['E','C','EC = ?']],W:320,label:'NCERT Fig 6.17 (i)'}});
function draw(){var t=+$('bp-t').value,ax=+$('bp-a').value,a=[ax,4],b=[0,0],c=[6,0],dd=lerp(a,b,t),ee=lerp(a,c,t),sh=$('bp-s').checked;
  var segs=[['A','B'],['B','C'],['C','A'],['D','E',{color:'#c62828'}]],fill=[];
  if(sh){segs.push(['B','E',{dash:true,color:'#6b7280'}],['C','D',{dash:true,color:'#6b7280'}]);fill=[['B','D','E','rgba(29,111,214,.18)'],['D','E','C','rgba(242,166,90,.30)']];}
  $('bp-g').innerHTML=geoSVG({pts:{A:a,B:b,C:c,D:dd,E:ee},segs:segs,fill:fill,par:[['D','E',1],['B','C',1]],off:{D:[-1,0.2],E:[1,0.2]},W:420,H:260,label:'Triangle with a line DE parallel to BC'});
  var AD=d(a,dd),DB=d(dd,b),AE=d(a,ee),EC=d(ee,c);
  var s='AD = '+f2(AD)+', DB = '+f2(DB)+' &nbsp;→&nbsp; AD/DB = <b>'+f2(AD/DB)+'</b><br>AE = '+f2(AE)+', EC = '+f2(EC)+' &nbsp;→&nbsp; AE/EC = <b>'+f2(AE/EC)+'</b><br><span class="ok"><b>Always equal while DE ∥ BC</b></span>, however you move D or reshape the triangle.';
  if(sh)s+='<br>Areas: ar(ADE) = '+f2(ar(a,dd,ee))+', <span style="color:#1d6fd6;font-weight:800">ar(BDE) = '+f2(ar(b,dd,ee))+'</span>, <span style="color:#d9822b;font-weight:800">ar(DEC) = '+f2(ar(dd,ee,c))+'</span>. The blue and orange triangles share base DE and lie between the parallels, so their areas are always equal: the heart of the proof.';
  $('bp-o').innerHTML=s;}
['bp-t','bp-a'].forEach(function(id){$(id).addEventListener('input',draw);});$('bp-s').addEventListener('change',draw);draw();
})();
