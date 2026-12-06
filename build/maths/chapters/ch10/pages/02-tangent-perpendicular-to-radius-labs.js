(function(){
drawFigs({'g-thm':{pts:{O:[0,0],P:[0,-3],X:[-4.5,-3],Y:[4.5,-3],Q:[2.6,-3]},circ:[['O',3]],segs:[['X','Y',{color:'#c62828',w:2.6}],['O','P'],['O','Q',{dash:true,color:'#6b7280'}]],right:[['O','P','Y']],off:{P:[0,-1],Q:[0,-1],X:[0,-1],Y:[0,-1],O:[-1,0.3]},W:300,label:'NCERT Fig 10.5'},
 'g-q4':{pts:{O:[0,0],A:[0,3],B:[0,-3],P:[-4,3],Q:[4,3],R:[-4,-3],S:[4,-3]},circ:[['O',3]],segs:[['P','Q',{color:'#c62828',w:2.6}],['R','S',{color:'#c62828',w:2.6}],['A','B']],right:[['O','A','Q'],['O','B','R']],off:{O:[1,0],A:[0.4,1],B:[0.4,-1],P:[0,1],Q:[0,1],R:[0,-1],S:[0,-1]},W:300,label:'Tangents at the ends of diameter AB'},
 'g-q41':{pts:{O:[0,0],A:[0,3],B:[0,-3],L1:[-4.5,4.6],L2:[4.5,4.6],T1:[-4.5,3],T2:[4.5,3],S1:[-4.5,1],S2:[4.5,1],a1:[4.6,4.6],a2:[8,4.6],b1:[4.6,3],b2:[8,3],c1:[4.6,1],c2:[8,1]},circ:[['O',3]],segs:[['L1','L2',{color:'#6b7280'}],['T1','T2',{color:'#2e7d32',w:2.6}],['S1','S2',{color:'#e08a00',w:2.6}],['A','B',{dash:true,color:'#6b7280'}]],right:[['O','A','T2']],lens:[['a1','a2','given line l',1],['b1','b2','tangent',1],['c1','c2','secant',1]],hide:['L1','L2','T1','T2','S1','S2','a1','a2','b1','b2','c1','c2'],off:{A:[0.5,0.9],B:[0,-1],O:[1,0]},W:340,label:'Ex 10.1 Q4'}});
function run(){var x=+$('sp-x').value,r=4;$('sp-xl').textContent=Math.abs(x);
  var P={O:[0,0],P:[0,-r],X:[-7,-r],Y:[7,-r]},S={pts:P,circ:[['O',r]],segs:[['X','Y',{color:'#c62828',w:2.6}],['O','P',{color:'#1d6fd6',w:3}]],right:[['O','P','Y']],hide:['X','Y'],off:{P:[0,-1],O:[-1,0.3]},W:340,label:'OQ versus OP'};
  if(x!==0){P.Q=[x,-r];S.segs.push(['O','Q',{color:'#e08a00',w:2.6}]);S.off.Q=[0,-1];}
  $('sp-g').innerHTML=geoSVG(S);
  var oq=Math.sqrt(r*r+x*x);
  $('sp-o').innerHTML=x===0?'Q is at P itself: OQ = OP = 4 cm. Every other position gives a longer OQ.':'OQ = √(OP² + PQ²) = √(16 + '+(x*x)+') = √'+(16+x*x)+(Number.isInteger(oq)?' = '+oq:' ≈ '+oq.toFixed(2))+' cm &gt; OP = 4 cm. Q is outside the circle.<br>The farther Q moves from P, the longer OQ gets. OP, the perpendicular, is the shortest.';}
$('sp-x').addEventListener('input',run);run();
})();
