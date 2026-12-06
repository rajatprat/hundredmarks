(function(){
drawFigs({'g-e1':{pts:{A:[3,5.2],B:[3,0],C:[0,0]},segs:[['A','B',{w:3}],['B','C'],['C','A',{color:'#e08a00'}]],right:[['A','B','C']],ang:[['B','C','A','60°',1]],lens:[['B','C','15 m'],['A','B','h']],W:280,label:'NCERT Fig 9.4'},
 'g-e2':{pts:{A:[3,5],B:[3,3.7],D:[3,0],C:[0.86,0]},segs:[['A','D',{w:3}],['D','C'],['C','B',{color:'#e08a00'}]],right:[['B','D','C']],ang:[['D','C','B','60°',1]],lens:[['A','B','1.3 m'],['B','D','3.7 m'],['C','B','ladder']],W:260,label:'NCERT Fig 9.5'},
 'g-e3':{pts:{A:[6,6],E:[6,1.5],B:[6,0],D:[0,1.5],C:[0,0]},segs:[['A','B',{w:3}],['C','B'],['C','D',{color:'#2e7d32',w:3}],['D','E',{dash:true,color:'#6b7280'}],['D','A',{color:'#e08a00'}]],right:[['A','E','D']],ang:[['E','D','A','45°',1]],lens:[['C','D','1.5 m'],['D','E','28.5 m']],W:300,label:'NCERT Fig 9.6'},
 'g-q2':{pts:{B:[0,0],A:[0,4.62],C:[8,0]},segs:[['A','B',{w:3}],['B','C',{dash:true,color:'#6b7280'}],['A','C',{color:'#2e7d32',w:3}]],right:[['A','B','C']],ang:[['B','C','A','30°',1]],lens:[['B','C','8 m'],['A','B','AB'],['A','C','AC']],W:300,label:'Broken tree'}});
var STD={30:{sin:[Q(1,2),1],cos:[Q(1,2),3],tan:[Q(1,3),3]},45:{sin:[Q(1,2),2],cos:[Q(1,2),2],tan:[Q(1),1]},60:{sin:[Q(1,2),3],cos:[Q(1,2),1],tan:[Q(1),3]}};
var Pk=$('rt-q');[['Example 1',['60','adj','15']],['Ex 9.1 Q1 (rope)',['30','hyp','20']],['Ex 9.1 Q4',['30','adj','30']],['Ex 9.1 Q5 (kite)',['60','opp','60']],['Slide (Q3)',['60','opp','3']],['Any angle: 35°',['35','adj','20']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('rt-a').value=t[1][0];$('rt-k').value=t[1][1];$('rt-v').value=t[1][2];run();};Pk.appendChild(b);});
function fm(c,m){if(Qz(c))return '0';if(m===1)return Qs(c);var n=c.n,d=c.d;return (n===1?'':(n===-1?'−':n))+'√'+m+(d===1?'':'/'+d);}
function mul(v,f){return [Qmul(v,f[0]),f[1]];}
function dv(v,f){return [Qdiv(v,Qmul(f[0],Q(f[1]))),f[1]];}
function run(){var vs=$('rt-v').value.trim().replace(/-/g,'−'),a=parseFloat($('rt-a').value),k=$('rt-k').value,v=Qp($('rt-v').value||''),O=$('rt-o'),G=$('rt-g');$('rt-e').textContent='';
  if(!(a>0&&a<90)||!v||v.n<=0){$('rt-e').textContent='Angle between 0° and 90°, and a positive length.';O.innerHTML='';G.innerHTML='';return;}
  var t=a*Math.PI/180,V=v.n/v.d,opp,adj,hyp,L=[],S=STD[a];
  if(k==='adj'){opp=V*Math.tan(t);hyp=V/Math.cos(t);}else if(k==='opp'){adj=V/Math.tan(t);hyp=V/Math.sin(t);opp=V;}else{opp=V*Math.sin(t);adj=V*Math.cos(t);hyp=V;}
  if(k==='adj')adj=V;
  function ex(x,s){return S?fm(s[0],s[1])+(s[1]!==1?' ≈ '+x.toFixed(2):''):'≈ '+x.toFixed(2);}
  if(k==='adj'){L.push('Known: ground distance (adjacent) = '+vs+' m.');
    L.push('Height: tan '+a+'° = h/'+vs+', so h = '+vs+' × tan '+a+'° '+(S?'= ':'')+'<b>'+ex(opp,S&&mul(v,S.tan))+' m</b>');
    L.push('Slant: cos '+a+'° = '+vs+'/s, so s = '+vs+' ÷ cos '+a+'° '+(S?'= ':'')+'<b>'+ex(hyp,S&&dv(v,S.cos))+' m</b>');}
  else if(k==='opp'){L.push('Known: height (opposite) = '+vs+' m.');
    L.push('Ground distance: tan '+a+'° = '+vs+'/d, so d = '+vs+' ÷ tan '+a+'° '+(S?'= ':'')+'<b>'+ex(adj,S&&dv(v,S.tan))+' m</b>');
    L.push('Slant: sin '+a+'° = '+vs+'/s, so s = '+vs+' ÷ sin '+a+'° '+(S?'= ':'')+'<b>'+ex(hyp,S&&dv(v,S.sin))+' m</b>');}
  else{L.push('Known: slant length (hypotenuse) = '+vs+' m.');
    L.push('Height: sin '+a+'° = h/'+vs+', so h '+(S?'= ':'')+'<b>'+ex(opp,S&&mul(v,S.sin))+' m</b>');
    L.push('Ground distance: cos '+a+'° = d/'+vs+', so d '+(S?'= ':'')+'<b>'+ex(adj,S&&mul(v,S.cos))+' m</b>');}
  if(!S)L.push('(For angles other than 30°, 45°, 60° the values are decimals from a calculator; in Class 10 exams the angles are always standard.)');
  O.innerHTML=L.join('<br>');
  G.innerHTML=geoSVG({pts:{O:[0,0],F:[adj,0],T:[adj,opp]},segs:[['O','F'],['F','T',{w:3}],['O','T',{color:'#e08a00'}]],right:[['O','F','T']],ang:[['F','O','T',a+'°',1]],hide:['O','F','T'],W:Math.min(360,Math.max(180,80+200*adj/Math.max(adj,opp))),label:'Right triangle'});}
$('rt-go').onclick=run;$('rt-v').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
