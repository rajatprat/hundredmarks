(function(){
function rn(id){var t=($(id).value||'').trim().replace(/−/g,'-');var m=t.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+))?$/);if(!m)return null;return m[2]?(+m[1])/(+m[2]):+m[1];}
function r(p,q){return q===0?(p===0?'0/0 (not defined)':'not defined (÷ 0)'):Qs(Qdiv(Qp(String(p))||Q(0),Qp(String(q))));}
function run(){
  var v=['a1','b1','c1','a2','b2','c2'].map(function(k){return rn('rt-'+k);}),O=$('rt-o');$('rt-e').textContent='';
  if(v.some(function(x){return x===null;})){$('rt-e').textContent='Numbers only (fractions like 3/2 are fine).';O.innerHTML='';return;}
  var a1=v[0],b1=v[1],c1=v[2],a2=v[3],b2=v[4],c2=v[5];
  if((!a1&&!b1)||(!a2&&!b2)){$('rt-e').textContent='a and b cannot both be 0 in an equation.';O.innerHTML='';return;}
  var ab=Math.abs(a1*b2-a2*b1)<1e-12,bc=Math.abs(b1*c2-b2*c1)<1e-12&&Math.abs(a1*c2-a2*c1)<1e-12;
  var zero=[a2,b2,c2].some(function(x){return x===0;});
  var s='a₁/a₂ = '+r(a1,a2)+', &nbsp; b₁/b₂ = '+r(b1,b2)+', &nbsp; c₁/c₂ = '+r(c1,c2)+'<br>';
  if(zero)s+='<span style="color:var(--muted)">A coefficient in equation 2 is 0, so the test uses cross-products: a₁b₂ = '+nf(a1*b2)+', a₂b₁ = '+nf(a2*b1)+'.</span><br>';
  if(!ab){var q=['a1','b1','c1','a2','b2','c2'].map(function(k){return Qp($('rt-'+k).value);}),D=Qsub(Qmul(q[0],q[4]),Qmul(q[3],q[1])),x=Qdiv(Qsub(Qmul(q[1],q[5]),Qmul(q[4],q[2])),D),y=Qdiv(Qsub(Qmul(q[2],q[3]),Qmul(q[5],q[0])),D);s+='a₁/a₂ ≠ b₁/b₂ → lines <b>intersect</b>: <b>exactly one solution</b>, consistent. (It is x = '+Qs(x)+', y = '+Qs(y)+'.)';}
  else if(bc)s+='a₁/a₂ = b₁/b₂ = c₁/c₂ → lines <b>coincide</b>: <b>infinitely many solutions</b>, dependent and consistent.';
  else s+='a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → lines are <b>parallel</b>: <b>no solution</b>, inconsistent.';
  O.innerHTML=s;
}
$('rt-go').onclick=run;['a1','b1','c1','a2','b2','c2'].forEach(function(k){$('rt-'+k).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
