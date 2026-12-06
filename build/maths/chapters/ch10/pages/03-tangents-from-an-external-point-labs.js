(function(){
function tp(r,d){var x=r*r/d,y=r*Math.sqrt(d*d-r*r)/d;return [[x,y],[x,-y]];}
function cs(d,lab){var r=2,P={O:[0,0],P:[d,0],z1:[-2.6,-2.5],z2:[4.6,2.5]},S={pts:P,circ:[['O',r]],segs:[],hide:['O','z1','z2'],W:200,pad:24,label:lab,off:{P:[0,-1]}};
  if(d<r){P.L1=[-2.6,1.6];P.L2=[2.6,-1.6];P.M1=[-2.6,-0.6];P.M2=[2.6,0.4];S.segs=[['L1','L2',{color:'#e08a00'}],['M1','M2',{color:'#e08a00'}]];S.hide.push('L1','L2','M1','M2');P.lo=[0,-2.3];S.hide.push('lo');}
  else if(d===r){P.A=[r,-2.4];P.B=[r,2.4];S.segs=[['A','B',{color:'#2e7d32',w:2.6}]];S.hide.push('A','B');S.off.P=[1,-0.4];}
  else{var T=tp(r,d);P.T1=T[0];P.T2=T[1];var e=function(a){return [d+(a[0]-d)*1.25,(a[1])*1.25];};P.E1=e(T[0]);P.E2=e(T[1]);S.segs=[['P','E1',{color:'#2e7d32',w:2.6}],['P','E2',{color:'#2e7d32',w:2.6}]];S.hide.push('E1','E2');S.off.P=[1,0];S.off.T1=[-0.2,1];S.off.T2=[-0.2,-1];}
  return '<div style="flex:1;min-width:170px;text-align:center">'+geoSVG(S)+'<div style="font-weight:800;margin-top:4px">'+lab+'</div></div>';}
$('g-cases').innerHTML='<div style="display:flex;gap:10px;flex-wrap:wrap">'+cs(0.8,'P inside: none')+cs(2,'P on: one')+cs(4.2,'P outside: two')+'</div>';
var T=tp(3,6.5);
drawFigs({'g-thm2':{pts:{O:[0,0],P:[6.5,0],Q:T[0],R:T[1]},circ:[['O',3]],segs:[['P','Q',{color:'#2e7d32',w:2.6}],['P','R',{color:'#2e7d32',w:2.6}],['O','Q'],['O','R'],['O','P',{dash:true,color:'#6b7280'}]],right:[['O','Q','P'],['O','R','P']],off:{O:[-1,0],P:[1,0],Q:[0,1],R:[0,-1]},W:340,label:'NCERT Fig 10.7'},
 'g-ex1':{pts:{O:[0,0],A:[-4,-3],B:[4,-3],P:[0,-3]},circ:[['O',5],['O',3,{color:'#1d6fd6'}]],segs:[['A','B',{color:'#c62828',w:2.6}],['O','P'],['O','A',{dash:true,color:'#6b7280'}]],right:[['O','P','B']],lens:[['O','P','3'],['O','A','5',-1]],off:{O:[0,1],P:[0,-1],A:[-1,-0.3],B:[1,-0.3]},W:300,label:'NCERT Fig 10.8 (radii 5 and 3)'},
 'g-ex3':{pts:{O:[0,0],P:[3,4],Q:[3,-4],R:[3,0],T:[25/3,0]},circ:[['O',5]],segs:[['P','Q'],['O','T',{dash:true,color:'#6b7280'}],['O','P'],['T','P',{color:'#2e7d32',w:2.6}],['T','Q',{color:'#2e7d32',w:2.6}]],right:[['O','P','T'],['O','R','P']],lens:[['P','R','4'],['O','R','3',1],['O','P','5',-1]],off:{O:[-1,0],R:[-0.8,-1],T:[1,0],P:[0,1],Q:[0,-1]},W:340,label:'NCERT Fig 10.10'}});
var Pk=$('ep-q');[['inside',[3,2]],['on the circle',[3,3]],['r 3, d 5',[3,5]],['r 5, d 13',[5,13]],['far away',[3,12]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('ep-r').value=t[1][0];$('ep-d').value=t[1][1];run();};Pk.appendChild(b);});
function sq(v){var r=Math.sqrt(v);if(Math.abs(r-Math.round(r))<1e-9)return String(Math.round(r));var k=1,m=v;if(Number.isInteger(v)){for(var i=Math.floor(Math.sqrt(v));i>1;i--)if(v%(i*i)===0){k=i;m=v/(i*i);break;}return (k>1?k:'')+'√'+m+' ≈ '+r.toFixed(2);}return r.toFixed(2);}
function run(){var r=+$('ep-r').value,d=+$('ep-d').value,O=$('ep-o'),L=[];$('ep-rl').textContent=r;$('ep-dl').textContent=d;
  var P={O:[0,0],P:[d,0]},S={pts:P,circ:[['O',r]],segs:[],off:{O:[-1,0],P:[0.6,-1]},W:360,label:'tangents from P'};P.lft=[-r,0];P.rt=[Math.max(d,r)+0.5,0];S.hide=['lft','rt'];
  if(d>0)S.segs.push(['O','P',{dash:true,color:'#6b7280'}]);
  if(d<r){L.push('OP = '+d+' &lt; r = '+r+': P is <b>inside</b> the circle. Every line through P cuts the circle twice, so there is <b>no tangent</b> through P.');}
  else if(d===r){P.A=[r,-r*0.9];P.B=[r,r*0.9];S.segs.push(['A','B',{color:'#2e7d32',w:2.6}],['O','P']);S.right=[['O','P','B']];S.hide.push('A','B');
    L.push('OP = r: P is <b>on</b> the circle. Exactly <b>one</b> tangent: the line through P perpendicular to OP.');}
  else{var t=tp(r,d);P.Q=t[0];P.R=t[1];S.segs.push(['P','Q',{color:'#2e7d32',w:2.6}],['P','R',{color:'#2e7d32',w:2.6}],['O','Q'],['O','R']);S.right=[['O','Q','P'],['O','R','P']];S.off.Q=[0,1];S.off.R=[0,-1];S.off.P=[1,0];
    var v=d*d-r*r,half=Math.asin(r/d)*180/Math.PI;
    L.push('P is <b>outside</b>: exactly <b>two</b> tangents, PQ and PR.');
    L.push('PQ = PR = √(OP² − r²) = √('+(d*d)+' − '+(r*r)+') = √'+v+(Number.isInteger(v)?' = ':' ≈ ')+'<b>'+sq(v)+' cm</b>');
    L.push('Angle between the tangents ∠QPR ≈ '+(2*half).toFixed(1)+'°; angle at the centre ∠QOR ≈ '+(180-2*half).toFixed(1)+'°. Together: 180° (see the next page).');}
  $('ep-g').innerHTML=geoSVG(S);O.innerHTML=L.join('<br>');}
['ep-r','ep-d'].forEach(function(id){$(id).addEventListener('input',run);});run();
})();
