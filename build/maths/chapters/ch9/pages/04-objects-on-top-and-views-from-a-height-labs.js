(function(){
var r3=Math.sqrt(3);
drawFigs({'g-e4':{pts:{A:[0,0],B:[0,10],D:[0,17.32],P:[17.32,0]},segs:[['A','B',{w:4}],['B','D',{color:'#c62828',w:3}],['A','P'],['P','B',{color:'#e08a00'}],['P','D',{color:'#2e7d32'}]],right:[['B','A','P']],ang:[['A','P','B','30°',1,16,80,0.4],['A','P','D','45°',2,40,62,1.25]],lens:[['A','B','10 m'],['B','D','BD']],W:300,label:'NCERT Fig 9.7'},
 'g-q9':{pts:{A:[0,50],B:[0,0],D:[28.87,0],C:[28.87,16.67]},segs:[['A','B',{w:3}],['C','D',{w:3}],['B','D'],['D','A',{color:'#e08a00'}],['B','C',{color:'#2e7d32'}]],right:[['A','B','D'],['C','D','B']],ang:[['B','D','A','60°',1],['D','B','C','30°',1]],lens:[['A','B','50 m'],['C','D','b'],['B','D','d']],W:300,label:'Ex 9.1 Q9'},
 'g-e6':{pts:{P:[0,18.93],D:[0,8],C:[0,0],A:[18.93,0],B:[18.93,8],Q:[18.93,18.93]},segs:[['P','C',{w:3}],['A','B',{w:3}],['C','A'],['P','Q',{dash:true,color:'#6b7280'}],['B','D',{dash:true,color:'#6b7280'}],['P','B',{color:'#e08a00'}],['P','A',{color:'#2e7d32'}]],right:[['P','D','B']],ang:[['Q','P','B','30°',1,16,74,0.45],['Q','P','A','45°',2,40,62,1.25]],lens:[['A','B','8 m']],W:300,label:'NCERT Fig 9.9'},
 'g-q12':{pts:{E:[0,0],O:[0,7],F:[7,0],M:[7,7],T:[7,19.12]},segs:[['E','O',{w:4}],['F','T',{w:3}],['E','F'],['O','M',{dash:true,color:'#6b7280'}],['O','T',{color:'#2e7d32'}],['O','F',{color:'#e08a00'}]],right:[['T','M','O']],ang:[['M','O','T','60°',1],['M','O','F','45°',1]],lens:[['E','O','7 m'],['M','T','x']],W:280,label:'Ex 9.1 Q12'}});
function N(a,b){return {a:a,b:b||Q(0)};}
function add(x,y){return N(Qadd(x.a,y.a),Qadd(x.b,y.b));}
function sub(x,y){return N(Qsub(x.a,y.a),Qsub(x.b,y.b));}
function mul(x,y){return N(Qadd(Qmul(x.a,y.a),Qmul(Q(3),Qmul(x.b,y.b))),Qadd(Qmul(x.a,y.b),Qmul(x.b,y.a)));}
function inv(x){var D=Qsub(Qmul(x.a,x.a),Qmul(Q(3),Qmul(x.b,x.b)));return N(Qdiv(x.a,D),Qdiv(Q(-x.b.n,x.b.d),D));}
function val(x){return x.a.n/x.a.d+r3*x.b.n/x.b.d;}
function rs(c){return c.n===1&&c.d===1?'':Qs(c);}
function fmt(x){var A=x.a,B=x.b;
  if(Qz(B))return Qs(A);
  if(Qz(A)){var s=(B.n<0?'−':'')+(Math.abs(B.n)===1?'':Math.abs(B.n))+'√3';return B.d===1?s:s+'/'+B.d;}
  if(A.d===B.d&&Math.abs(A.n)===Math.abs(B.n)){var c=Q(Math.abs(B.n),B.d),pre=c.d===1?rs(c):(c.n===1?'':String(c.n)),suf=c.d===1?'':'/'+c.d;
    if(A.n===B.n)return (A.n<0?'−':'')+pre+'(√3 + 1)'+suf;
    return (B.n<0?'−':'')+pre+'(√3 − 1)'+suf;}
  return '('+Qs(A)+(B.n<0?' − ':' + ')+Qs(Q(Math.abs(B.n),B.d))+'√3)';}
function ap(x){return Qz(x.b)?'':' ≈ '+val(x).toFixed(2)+' m';}
var TAN={30:N(Q(0),Q(1,3)),45:N(Q(1)),60:N(Q(0),Q(1))},COT={30:N(Q(0),Q(1)),45:N(Q(1)),60:N(Q(0),Q(1,3))};
var TT={30:'1/√3',45:'1',60:'√3'};
var Pk=$('st-q');[['Example 4 (flagstaff)',['30','45','low','10']],['Ex 9.1 Q7 (transmission tower)',['45','60','low','20']],['Ex 9.1 Q8 (statue)',['45','60','up','1.6']],['Flagpole 5 m (practice Q3)',['45','60','up','5']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('st-a').value=t[1][0];$('st-b').value=t[1][1];$('st-k').value=t[1][2];$('st-v').value=t[1][3];run();};Pk.appendChild(b);});
function run(){var ds=$('st-v').value.trim(),a=+$('st-a').value,b=+$('st-b').value,k=$('st-k').value,vq=Qp($('st-v').value||''),O=$('st-o'),G=$('st-g');$('st-e').textContent='';
  if(!vq||vq.n<=0){$('st-e').textContent='Enter a positive length.';O.innerHTML='';G.innerHTML='';return;}
  if(b<=a){$('st-e').textContent='The top of the object is higher, so its angle must be bigger than the angle to the bottom.';O.innerHTML='';G.innerHTML='';return;}
  var v=N(vq),L=[],B,U,d,T;
  if(k==='low'){B=v;d=mul(B,COT[a]);T=mul(d,TAN[b]);U=sub(T,B);
    L.push('Bottom of the object (top of the building): tan '+a+'° = '+ds+'/d, so <b>d = '+fmt(d)+' m</b>'+ap(d)+'.');
    L.push('Top of the object: tan '+b+'° = total/d, so total = '+fmt(d)+' × '+TT[b]+' = '+fmt(T)+' m.');
    L.push('Object = total − building = <b>'+fmt(U)+' m</b>'+ap(U)+'.');}
  else{U=v;var r=sub(mul(COT[a],TAN[b]),N(Q(1)));B=mul(U,inv(r));d=mul(B,COT[a]);T=add(B,U);
    L.push('Let the lower part (building or pedestal) be h. Bottom angle: d = h × cot '+a+'°. Top angle: (h + '+ds+') = d × tan '+b+'°.');
    L.push('So h × (cot '+a+'° × tan '+b+'° − 1) = '+ds+', i.e. h × '+fmt(r)+' = '+ds+'.');
    L.push('<b>h = '+fmt(B)+' m</b>'+ap(B)+'; distance d = '+fmt(d)+' m'+ap(d)+'.');}
  O.innerHTML=L.join('<br>');
  var Bv=val(B),Tv=val(T),Dv=val(d);
  G.innerHTML=geoSVG({pts:{A:[0,0],B:[0,Bv],D:[0,Tv],P:[Dv,0]},segs:[['A','B',{w:4}],['B','D',{color:'#c62828',w:3}],['A','P'],['P','B',{color:'#e08a00'}],['P','D',{color:'#2e7d32'}]],right:[['B','A','P']],ang:[['A','P','B',a+'°',1,16,80,0.4],['A','P','D',b+'°',2,40,62,1.2]],hide:['A','B','D','P'],W:300,label:'Object on a building'});}
$('st-go').onclick=run;$('st-v').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
