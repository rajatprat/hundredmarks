(function(){
drawFigs({'g-k':{pts:{A:[0,0],B:[2.83,0],C:[2.83,1]},segs:[['A','B'],['B','C'],['C','A']],right:[['A','B','C']],ang:[['B','A','C','',1]],lens:[['B','C','k'],['C','A','3k'],['A','B','2√2 k']],W:320,label:'Right triangle with sin A = 1/3'}});
var Pk=$('or-k');[['tan A = 4/3',['tan','4','3']],['sin A = 1/3',['sin','1','3']],['sin A = 3/4',['sin','3','4']],['cot A = 8/15',['cot','8','15']],['sec θ = 13/12',['sec','13','12']],['sin θ = 4/3 (impossible)',['sin','4','3']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('or-t').value=t[1][0];$('or-p').value=t[1][1];$('or-q').value=t[1][2];run();};Pk.appendChild(b);});
function S(c,m){return{c:c,m:m};}
function root(q){var km=sqf(q.n*q.d);return S(Q(km[0],q.d),km[1]);}
function div(X,Y){var km=sqf(X.m*Y.m);return S(Qdiv(Qmul(X.c,Q(km[0])),Qmul(Y.c,Q(Y.m))),km[1]);}
function kS(X){var f=fmt(X);return f==='1'?'k':(X.c.d!==1?'('+f+')k':f+'k');}
function kq(q){return kS(S(q,1));}
function kq2(q){var t=Qs(q);return t==='1'?'k²':(q.d!==1?'('+t+')k²':t+'k²');}
function fmt(X){if(X.m===1)return Qs(X.c);var n=X.c.n,d=X.c.d;return (n===1?'':n)+'√'+X.m+(d===1?'':'/'+d);}
function run(){var t=$('or-t').value,p=Qp($('or-p').value||''),q=Qp($('or-q').value||''),O=$('or-o');$('or-e').textContent='';
  if(!p||!q||p.n<=0||q.n<=0){$('or-e').textContent='Use positive numbers or fractions.';O.innerHTML='';return;}
  var r=Qdiv(p,q),v=r.n/r.d;
  if((t==='sin'||t==='cos')&&v>=1){O.innerHTML='<span class="bad"><b>Impossible for an acute angle.</b></span> '+t+' A = '+(t==='sin'?'opposite':'adjacent')+' ÷ hypotenuse, and the hypotenuse is the longest side, so '+t+' A must be less than 1 (it equals 1 only when the angle is '+(t==='sin'?'90°':'0°')+', which is not acute).';return;}
  if((t==='sec'||t==='cosec')&&v<=1){O.innerHTML='<span class="bad"><b>Impossible for an acute angle.</b></span> '+t+' A = hypotenuse ÷ a shorter side, so it must be more than 1.';return;}
  var o,a,h,L=[];
  var P_=S(p,1),Q_=S(q,1);
  if(t==='sin'){o=P_;h=Q_;}else if(t==='cos'){a=P_;h=Q_;}else if(t==='tan'){o=P_;a=Q_;}else if(t==='cot'){a=P_;o=Q_;}else if(t==='sec'){h=P_;a=Q_;}else{h=P_;o=Q_;}
  var nm={o:'opposite',a:'adjacent',h:'hypotenuse'};
  L.push(t+' A = '+Qs(r)+': take the two sides as '+(o?'opposite = '+kq(o.c):'')+(o&&(a||h)?', ':'')+(a?'adjacent = '+kq(a.c):'')+(a&&h?', ':'')+(h?'hypotenuse = '+kq(h.c):'')+'.');
  if(!h){var hs=Qadd(Qmul(o.c,o.c),Qmul(a.c,a.c));h=root(hs);L.push('Hypotenuse² = '+kq2(Qmul(o.c,o.c))+' + '+kq2(Qmul(a.c,a.c))+' = '+kq2(hs)+', so hypotenuse = <b>'+kS(h)+'</b>.');}
  else if(!o){var os=Qsub(Qmul(h.c,h.c),Qmul(a.c,a.c));o=root(os);L.push('Opposite² = '+kq2(Qmul(h.c,h.c))+' − '+kq2(Qmul(a.c,a.c))+' = '+kq2(os)+', so opposite = <b>'+kS(o)+'</b>.');}
  else{var as=Qsub(Qmul(h.c,h.c),Qmul(o.c,o.c));a=root(as);L.push('Adjacent² = '+kq2(Qmul(h.c,h.c))+' − '+kq2(Qmul(o.c,o.c))+' = '+kq2(as)+', so adjacent = <b>'+kS(a)+'</b>.');}
  L.push('<b>sin A</b> = '+fmt(div(o,h))+' &nbsp; <b>cos A</b> = '+fmt(div(a,h))+' &nbsp; <b>tan A</b> = '+fmt(div(o,a)));
  L.push('<b>cosec A</b> = '+fmt(div(h,o))+' &nbsp; <b>sec A</b> = '+fmt(div(h,a))+' &nbsp; <b>cot A</b> = '+fmt(div(a,o)));
  L.push('(Surds in denominators are rationalised, e.g. 3/√7 = 3√7/7.)');
  O.innerHTML=L.join('<br>');}
$('or-go').onclick=run;['or-p','or-q'].forEach(function(k){$(k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
