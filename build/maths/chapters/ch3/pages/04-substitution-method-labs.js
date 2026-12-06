(function(){
var Pk=$('sb-q');
[['Example 4',['7','-15','2','1','2','3']],['Example 6 (0 = 0)',['2','3','9','4','6','18']],['Example 7 (no solution)',['1','2','4','2','4','12']],['Aftab',['1','-7','-42','1','-3','6']],['Decimals',['0.2','0.3','1.3','0.4','0.5','2.3']],['Fractions',['3/2','-5/3','-2','1/3','1/2','13/6']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){['a1','b1','c1','a2','b2','c2'].forEach(function(k,i){$('sb-'+k).value=t[1][i];});run();};Pk.appendChild(b);});
function expr(p,q,v){/* p + q·v */var s=Qz(p)?'':Qs(p);var t=Qterm(q,v,!s);return (s+t)||'0';}
function run(){
  var v=['a1','b1','c1','a2','b2','c2'].map(function(k){return Qp($('sb-'+k).value||'');}),O=$('sb-o');$('sb-e').textContent='';
  if(v.some(function(x){return !x;})){$('sb-e').textContent='Use numbers, fractions (3/2) or decimals (0.4).';O.innerHTML='';return;}
  var E=[[v[0],v[1],v[2]],[v[3],v[4],v[5]]];
  if(E.some(function(e){return Qz(e[0])&&Qz(e[1]);})){$('sb-e').textContent='a and b cannot both be 0.';O.innerHTML='';return;}
  /* choose equation i and variable j (0=x,1=y) */
  var pick=null;for(var i=0;i<2&&!pick;i++)for(var j=0;j<2&&!pick;j++){var c=E[i][j];if(c.d===1&&Math.abs(c.n)===1)pick=[i,j];}
  if(!pick){for(i=0;i<2&&!pick;i++)for(j=0;j<2&&!pick;j++)if(!Qz(E[i][j]))pick=[i,j];}
  var i0=pick[0],j0=pick[1],o=1-i0,V=['x','y'],u=V[j0],w=V[1-j0];
  var e=E[i0],cu=e[j0],cw=e[1-j0],cc=e[2];
  var p=Qdiv(cc,cu),q=Qdiv(Q(-cw.n,cw.d),cu);   /* u = p + q w */
  var L=['<b>Step 1.</b> From ('+(i0+1)+') '+Qeq(e[0],e[1],e[2])+', make '+u+' the subject: <b>'+u+' = '+expr(p,q,w)+'</b>'];
  var f=E[o],fu=f[j0],fw=f[1-j0],fc=f[2];
  var coef=Qadd(Qmul(fu,q),fw),rhs=Qsub(fc,Qmul(fu,p));
  L.push('<b>Step 2.</b> Substitute into ('+(o+1)+') '+Qeq(f[0],f[1],f[2])+': '+(fu.n===1&&fu.d===1?'':Qs(fu))+'('+expr(p,q,w)+')'+Qterm(fw,w,false)+' = '+Qs(fc));
  L.push('Collect the '+w+' terms: '+Qterm(coef,w,true).replace(/^$/,'0·'+w)+' = '+Qs(rhs));
  if(Qz(coef)){L.push(Qz(rhs)?'The '+w+' terms cancel and we get <b>0 = 0</b>, a <b>true</b> statement. So there are <b>infinitely many solutions</b> (the lines coincide): every pair with '+u+' = '+expr(p,q,w)+'.':'The '+w+' terms cancel and we get <b>0 = '+Qs(rhs)+'</b>, a <b>false</b> statement. So there is <b>no solution</b> (the lines are parallel).');O.innerHTML=L.join('<br>');return;}
  var wv=Qdiv(rhs,coef);L.push('So <b>'+w+' = '+Qs(wv)+'</b>.');
  var uv=Qadd(p,Qmul(q,wv));L.push('<b>Step 3.</b> Back into '+u+' = '+expr(p,q,w)+': <b>'+u+' = '+Qs(uv)+'</b>.');
  var X=j0===0?uv:wv,Y=j0===0?wv:uv;
  function chk(e){return Qs(Qadd(Qmul(e[0],X),Qmul(e[1],Y)));}
  L.push('<b>Check:</b> (1) gives '+chk(E[0])+' = '+Qs(E[0][2])+' ✓ &nbsp; (2) gives '+chk(E[1])+' = '+Qs(E[1][2])+' ✓');
  O.innerHTML=L.join('<br>');
}
$('sb-go').onclick=run;['a1','b1','c1','a2','b2','c2'].forEach(function(k){$('sb-'+k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
