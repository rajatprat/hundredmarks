(function(){
function lerp(a,b,t){return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
var A=[0,0],X=[6.5,2.2],Yp=[5.2,-2.6],pts={A:A},segs=[['A','B5'],['A','C5']],nm=[];
for(var i=1;i<=5;i++){pts['B'+i]=lerp(A,X,i/5);pts['C'+i]=lerp(A,Yp,i/5);segs.push(['B'+i,'C'+i,{color:i===5?'#1d6fd6':'#c62828',w:i===5?2.4:1.6}]);}
var hide=['B5','C5'];pts.B=pts.B5;pts.C=pts.C5;
drawFigs({'g-steps':{pts:pts,segs:segs,hide:['B5','C5'],W:420,label:'Lines joining matching equal steps on two arms are all parallel'},
 'g-ex3':{pts:{P:[2,4.4],Q:[0,0],R:[4,0],S:[1.09,2.4],T:[2.91,2.4]},segs:[['P','Q'],['Q','R'],['R','P'],['S','T',{color:'#c62828'}]],ang:[['P','S','T','',1],['P','R','Q','',1]],off:{S:[-1,0],T:[1,0]},W:300,label:'NCERT Fig 6.16'}});
function draw(){var u=+$('cv-d').value,v=+$('cv-e').value;$('cv-dl').textContent=u.toFixed(1);$('cv-el').textContent=v.toFixed(1);
  var a=[1.8,4],b=[0,0],c=[6,0],d=lerp(a,b,u),e=lerp(a,c,v),par=Math.abs(u-v)<1e-9;
  var ang=Math.round(Math.atan2(e[1]-d[1],e[0]-d[0])*180/Math.PI*10)/10;
  $('cv-g').innerHTML=geoSVG({pts:{A:a,B:b,C:c,D:d,E:e},segs:[['A','B'],['B','C'],['C','A'],['D','E',{color:par?'#2e7d32':'#c62828'}]],par:par?[['D','E',1],['B','C',1]]:[],off:{D:[-1,0.2],E:[1,0.2]},W:400,H:250,label:'Triangle with line DE'});
  function r(x){var q=Q(Math.round(x*10),Math.round((1-x)*10));return Qs(q);}
  $('cv-o').innerHTML='AD/DB = '+r(u)+' &nbsp;&nbsp; AE/EC = '+r(v)+'<br>'+(par?'<span class="ok"><b>Equal ratios: DE is parallel to BC</b></span> (it makes 0° with BC).':'<span class="bad"><b>Different ratios: DE is not parallel to BC.</b></span> DE is tilted by '+Math.abs(ang)+'° relative to BC.');}
['cv-d','cv-e'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
