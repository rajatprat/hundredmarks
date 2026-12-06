(function(){
function U(a,r){return [r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];}
function piece(kind,lab){var r=2.4,a1=210,a2=330,P={O:[0,0],A:U(a1,r),B:U(a2,r),z1:[-2.6,-2.6],z2:[2.6,2.6]},S={pts:P,circ:[['O',r,{color:'#c4b5fd',w:1.4}]],segs:[],hide:['z1','z2'],off:{O:[0,1],A:[-1,-0.5],B:[1,-0.5]},W:190,pad:24};
  if(kind==='sec'){S.wedge=[['O',r,a1,a2,{fill:'rgba(109,40,217,.30)'}]];S.segs=[['O','A'],['O','B']];}
  if(kind==='tri'){S.fill=[['O','A','B','rgba(224,138,0,.35)']];S.segs=[['O','A'],['O','B'],['A','B']];}
  if(kind==='seg'){S.wedge=[['O',r,a1,a2,{fill:'rgba(46,125,50,.40)',seg:1}]];S.segs=[['A','B']];}
  return '<div style="flex:1;min-width:120px;text-align:center">'+geoSVG(S)+'<div style="font-weight:800">'+lab+'</div></div>';}
$('g-plan').innerHTML='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+piece('sec','sector')+'<b style="font-size:26px">−</b>'+piece('tri','triangle OAB')+'<b style="font-size:26px">=</b>'+piece('seg','segment')+'</div>';
function trig(theta,lab,r,ex){var a1=-90-theta/2,a2=-90+theta/2,P={O:[0,0],A:U(a1,r),B:U(a2,r),M:[0,-r*Math.cos(theta/2*Math.PI/180)]},S={pts:P,circ:[['O',r]],wedge:[['O',r,a1,a2,{fill:'rgba(46,125,50,.30)',seg:1}]],fill:[['O','A','B','rgba(224,138,0,.22)']],segs:[['O','A'],['O','B'],['A','B',{color:'#c62828',w:2.4}],['O','M',{dash:true,color:'#6b7280'}]],right:[['O','M','B']],ang:[['A','O','M',(theta/2)+'°',1,16,36]],off:{O:[0,1],M:[0.6,1],A:[-1,0],B:[1,0]},W:290,label:lab};
  if(ex)S.lens=ex;return geoSVG(S);}
$('g-tri').innerHTML=trig(120,'OM ⊥ AB bisects AB and ∠AOB',3,[['O','A','r',1]]);
$('g-ex2').innerHTML=trig(120,'NCERT Fig 11.7 (r = 21 cm, ∠AOB = 120°)',3,[['O','A','21 cm',-1]]);
var hex=[];for(var i=0;i<6;i++)hex.push(U(90+60*i,3));
var HP={O:[0,0]},HS=[],HW=[];['A','B','C','D','E','F'].forEach(function(k,i){HP[k]=hex[i];});
for(var i=0;i<6;i++){var k=['A','B','C','D','E','F'];HS.push([k[i],k[(i+1)%6],{color:'#6d28d9'}]);HW.push(['O',3,90+60*i,150+60*i,{fill:'rgba(46,125,50,.35)',seg:1}]);}
$('g-q13').innerHTML=geoSVG({pts:HP,circ:[['O',3]],wedge:HW,segs:HS,hide:['A','B','C','D','E','F'],off:{O:[0.6,0.6]},W:280,label:'Six 60° segments (NCERT Fig 11.11)'});
var Pk=$('sg-q');[['Example 2',['21','120','227','1.732']],['Q4 (10, 90°)',['10','90','314','1.732']],['Q5 (21, 60°)',['21','60','227','1.732']],['Q6 (15, 60°)',['15','60','314','1.73']],['Q7 (12, 120°)',['12','120','314','1.73']],['Q13 one design',['28','60','227','1.7']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('sg-r').value=t[1][0];$('sg-t').value=t[1][1];$('sg-p').value=t[1][2];$('sg-s').value=t[1][3];run();};Pk.appendChild(b);});
function nm(x){return String(Math.round(x*10000)/10000);}
function run(){function pq(q){return q.d===1?(q.n===1?'':String(q.n)):'('+Qs(q)+')';}
  var r=Qp($('sg-r').value||''),E=$('sg-e'),O=$('sg-o');E.textContent='';
  if(!r||r.n<=0){E.textContent='Enter a positive radius.';O.innerHTML='';$('sg-g').innerHTML='';return;}
  var th=+$('sg-t').value,pv=$('sg-p').value==='227'?22/7:3.14,ps=$('sg-p').value==='227'?'22/7':'3.14',s3=+$('sg-s').value,R=r.n/r.d,rs=$('sg-r').value.trim(),r2=Qmul(r,r);
  var fr=Qdiv(Q(th),Q(360)),secQ=Qmul(fr,r2),sec=pv*secQ.n/secQ.d,triTxt,tri,L=[];
  if(th===90){var tq=Qdiv(r2,Q(2));tri=tq.n/tq.d;triTxt='½ × '+rs+' × '+rs+' = '+Qs(tq);}
  else{var tq2=Qdiv(r2,Q(4));tri=s3*tq2.n/tq2.d;triTxt='(√3/4) × '+rs+'² = '+pq(tq2)+'√3 ≈ '+nm(tri);}
  var seg=sec-tri,whole=pv*R*R;
  L.push('Sector = '+Qs(fr)+' × '+ps+' × '+rs+'² = '+pq(secQ)+'π ≈ <b>'+nm(sec)+' cm²</b>');
  L.push('ΔOAB = '+triTxt+' cm²'+(th===120?' (base √3r × height r/2)':(th===60?' (equilateral, side '+rs+')':' (right angle at O)')));
  L.push('Minor segment = '+nm(sec)+' − '+nm(tri)+' = <b>'+nm(seg)+' cm²</b>');
  L.push('Major sector = '+nm(whole)+' − '+nm(sec)+' = '+nm(whole-sec)+' cm²');
  L.push('Major segment = '+ps+' × '+rs+'² − minor = '+nm(whole)+' − '+nm(seg)+' = <b>'+nm(whole-seg)+' cm²</b>');
  O.innerHTML=L.join('<br>');$('sg-g').innerHTML=trig(th,'Your segment',3);}
$('sg-go').onclick=run;$('sg-r').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
