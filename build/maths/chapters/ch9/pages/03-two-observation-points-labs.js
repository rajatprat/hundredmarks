(function(){
var r3=Math.sqrt(3);
drawFigs({'g-e5':{pts:{A:[0,3.46],B:[0,0],C:[2,0],D:[6,0]},segs:[['A','B',{w:3}],['B','D'],['A','C',{color:'#e08a00'}],['A','D',{color:'#2e7d32'}]],right:[['A','B','C']],ang:[['B','C','A','60°',1],['B','D','A','30°',1]],lens:[['B','C','x'],['C','D','40 m'],['A','B','h']],W:360,label:'NCERT Example 5'},
 'g-q10':{pts:{A:[0,3.46],B:[0,0],P:[2,0],D:[8,0],C:[8,3.46]},segs:[['A','B',{w:3}],['C','D',{w:3}],['B','D'],['P','A',{color:'#e08a00'}],['P','C',{color:'#2e7d32'}]],right:[['A','B','P'],['C','D','P']],ang:[['B','P','A','60°',1],['D','P','C','30°',1]],lens:[['B','P','x'],['P','D','80 − x']],W:380,label:'Ex 9.1 Q10'},
 'g-q14':{pts:{O:[0,0],F:[1.73,0],G:[5.2,0],P:[1.73,3],Q:[5.2,3]},segs:[['O','G',{dash:true,color:'#6b7280'}],['P','Q',{dash:true,color:'#6b7280'}],['O','P',{color:'#e08a00'}],['O','Q',{color:'#2e7d32'}],['P','F',{dash:true}],['Q','G',{dash:true}]],right:[['P','F','O'],['Q','G','O']],ang:[['F','O','P','60°',1,26,48,0.75],['G','O','Q','30°',1,16,40,0.45]],lens:[['P','Q','travelled'],['Q','G','87 m']],W:380,label:'Balloon from the girl\'s eye (O)'}});
/* numbers a + b√3 with rational a, b */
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
var COT={30:N(Q(0),Q(1)),45:N(Q(1)),60:N(Q(0),Q(1,3))};
var TXT={30:'√3',45:'1',60:'1/√3'};
var Pk=$('tw-q');[['Example 5',['same','60','30','40']],['Ex 9.1 Q11 (canal)',['same','60','30','20']],['Ex 9.1 Q10 (poles)',['opp','60','30','80']],['Example 7 idea: 45° & 30°, opposite',['opp','45','30','12']],['45° & 30°, same side',['same','45','30','50']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('tw-m').value=t[1][0];$('tw-a').value=t[1][1];$('tw-b').value=t[1][2];$('tw-d').value=t[1][3];run();};Pk.appendChild(b);});
function lab(){$('tw-dl').textContent=$('tw-m').value==='same'?'distance between the two points':'total distance between the points';}
$('tw-m').onchange=function(){lab();run();};
function run(){lab();var ds=$('tw-d').value.trim(),m=$('tw-m').value,a=+$('tw-a').value,b=+$('tw-b').value,dq=Qp($('tw-d').value||''),O=$('tw-o'),G=$('tw-g');$('tw-e').textContent='';
  if(!dq||dq.n<=0){$('tw-e').textContent='Enter a positive distance.';O.innerHTML='';G.innerHTML='';return;}
  var d=N(dq),L=[];
  if(m==='same'){
    if(a===b){$('tw-e').textContent='Two different points on the same side cannot see the top at the same angle. Choose two different angles.';O.innerHTML='';G.innerHTML='';return;}
    if(a<b){var t=a;a=b;b=t;L.push('(Swapped so that the bigger angle '+a+'° belongs to the nearer point.)');}
    var h=mul(d,inv(sub(COT[b],COT[a]))),x=mul(h,COT[a]),far=add(x,d);
    L.push('Nearer point: tan '+a+'° = h/x, so x = h × cot '+a+'° = h × '+TXT[a]+'.');
    L.push('Farther point: tan '+b+'° = h/(x + '+ds+'), so x + '+ds+' = h × '+TXT[b]+'.');
    L.push('Subtract: '+ds+' = h × ('+TXT[b]+' − '+TXT[a]+'), so <b>h = '+fmt(h)+' m</b>'+ap(h)+'.');
    L.push('Nearer distance x = <b>'+fmt(x)+' m</b>'+ap(x)+'; farther distance = '+fmt(far)+' m'+ap(far)+'.');
    var X=val(x),F=val(far),H=val(h);
    G.innerHTML=geoSVG({pts:{T:[0,H],B:[0,0],P:[X,0],R:[F,0]},segs:[['T','B',{w:3}],['B','R'],['P','T',{color:'#e08a00'}],['R','T',{color:'#2e7d32'}]],right:[['T','B','P']],ang:[['B','P','T',a+'°',1],['B','R','T',b+'°',1]],lens:[['P','R',ds+' m']],hide:['T','B','P','R'],W:380,label:'Same side'});
  }else{
    var hh=mul(d,inv(add(COT[a],COT[b]))),x1=mul(hh,COT[a]),x2=mul(hh,COT[b]);
    L.push('Left: x = h × '+TXT[a]+'. Right: y = h × '+TXT[b]+'.');
    L.push('x + y = '+ds+', so h × ('+TXT[a]+' + '+TXT[b]+') = '+ds+', <b>h = '+fmt(hh)+' m</b>'+ap(hh)+'.');
    L.push('Distances: <b>'+fmt(x1)+' m</b>'+ap(x1)+' and <b>'+fmt(x2)+' m</b>'+ap(x2)+'.');
    var A1=val(x1),A2=val(x2),HH=val(hh);
    G.innerHTML=geoSVG({pts:{T:[A1,HH],F:[A1,0],P:[0,0],R:[A1+A2,0]},segs:[['T','F',{w:3}],['P','R'],['P','T',{color:'#e08a00'}],['R','T',{color:'#2e7d32'}]],right:[['T','F','P']],ang:[['F','P','T',a+'°',1],['F','R','T',b+'°',1]],lens:[['P','R',ds+' m',-1]],hide:['T','F','P','R'],W:380,label:'Opposite sides'});
  }
  O.innerHTML=L.join('<br>');}
$('tw-go').onclick=run;$('tw-d').addEventListener('keydown',function(e){if(e.key==='Enter')run();});run();
})();
