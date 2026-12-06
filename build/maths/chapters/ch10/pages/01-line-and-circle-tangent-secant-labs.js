(function(){
function panel(d,lab,pts2){var r=2,P={O:[0,0],P:[-3.2,d],Q:[3.2,d],z1:[-3.2,-2.2],z2:[3.2,3.1]},S={pts:P,circ:[['O',r]],segs:[['P','Q',{color:'#c62828'}]],hide:['O','z1','z2'],W:200,pad:24,label:lab,off:{P:[0,1],Q:[0,1]}};
  if(pts2==2){var h=Math.sqrt(r*r-d*d);P.A=[-h,d];P.B=[h,d];S.off.A=[-1,-0.9];S.off.B=[1,-0.9];}
  if(pts2==1){P.A=[0,d];S.off.A=[0,1];}
  return '<div style="flex:1;min-width:170px;text-align:center">'+geoSVG(S)+'<div style="font-weight:800;margin-top:4px">'+lab+'</div></div>';}
$('g-three').innerHTML='<div style="display:flex;gap:10px;flex-wrap:wrap">'+panel(2.7,'(i) no common point',0)+panel(0.9,'(ii) secant',2)+panel(2,'(iii) tangent',1)+'</div>';
var r0=2;$('g-par').innerHTML=geoSVG({pts:{O:[0,0],P:[-3.4,0.6],Q:[3.4,0.6],L:[-3.4,1.4],M:[3.4,1.4],P1:[-3.4,2],Q1:[3.4,2],P2:[-3.4,-2],Q2:[3.4,-2]},circ:[['O',2]],segs:[['P','Q',{color:'#c62828'}],['L','M',{color:'#e08a00',dash:true}],['P1','Q1',{color:'#2e7d32',w:3}],['P2','Q2',{color:'#2e7d32',w:3}]],hide:['O','L','M'],off:{P:[-1,0],Q:[1,0],P1:[-1,0],Q1:[1,0],P2:[-1,0],Q2:[1,0]},W:330,label:'Two tangents parallel to secant PQ'});
var Pk=$('lc-q');[['secant',[4,2.5]],['tangent',[4,4]],['misses',[4,5.5]],['through the centre',[4,0]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('lc-r').value=t[1][0];$('lc-d').value=t[1][1];run();};Pk.appendChild(b);});
function nf2(x){return String(Math.round(x*100)/100);}
function run(){var r=+$('lc-r').value,d=+$('lc-d').value,O=$('lc-o');$('lc-rl').textContent=r;$('lc-dl').textContent=d;
  var P={O:[0,0],X:[-r-2.2,d],Y:[r+2.2,d],F:[0,d]},S={pts:P,circ:[['O',r]],segs:[['X','Y',{color:'#c62828',w:2.6}]],hide:['X','Y'],off:{F:[0.35,1],O:[-0.7,-0.7]},W:340,label:'line and circle'},L=[];
  P.lo=[0,-r-0.2];S.hide.push('lo');
  if(d>0)S.segs.push(['O','F',{dash:true,color:'#6b7280'}]);
  if(d<r){var h=Math.sqrt(r*r-d*d);P.A=[-h,d];P.B=[h,d];S.off.A=[-0.5,-1];S.off.B=[0.5,-1];if(d>0){S.segs.push(['O','B',{color:'#1d6fd6'}]);S.right=[['O','F','B']];S.lens=[['O','B','r = '+r,-1]];}
    var c2=r*r-d*d,rt=Math.sqrt(c2),exact=Math.abs(rt*100-Math.round(rt*100))<1e-9;
    L.push('d = '+d+' &lt; r = '+r+': the line cuts the circle at two points A and B, so it is a <b>secant</b>.');
    L.push('Half-chord = √(r² − d²) = √('+(+(r*r).toFixed(4))+' − '+(+(d*d).toFixed(4))+') = √'+(+c2.toFixed(4))+(exact?' = '+nf2(rt):' ≈ '+nf2(rt))+' cm, so chord AB = <b>'+nf2(2*rt)+' cm</b>.'+(d===0?' (d = 0: the line passes through the centre, so AB is a diameter.)':''));}
  else if(d===r){P.A=[0,d];S.off.A=[0,1];S.right=[['O','A','Y']];S.hide.push('F');L.push('d = r = '+r+': the line touches the circle at one point A. It is a <b>tangent</b>, and A is the point of contact.');L.push('Notice the right angle at A: the radius OA is perpendicular to the tangent. The next page proves this always happens.');}
  else{L.push('d = '+d+' &gt; r = '+r+': the line passes outside the circle. <b>Non-intersecting</b>: no common point.');}
  if(d>=r)S.right=S.right||[['O','F','Y']];
  $('lc-g').innerHTML=geoSVG(S);O.innerHTML=L.join('<br>');}
['lc-r','lc-d'].forEach(function(id){$(id).addEventListener('input',run);});run();
})();
