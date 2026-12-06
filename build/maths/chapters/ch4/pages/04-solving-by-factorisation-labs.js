(function(){
var Pk=$('fz-q');
[['Example 3',[2,-5,3]],['Example 4',[6,-1,-2]],['Prayer hall',[2,1,-300]],['x² − 3x − 10',[1,-3,-10]],['c = 0',[3,-12,0]],['Perfect square',[100,-20,1]],['Negative a',[-1,45,-324]],['Won\'t factorise',[1,-2,-4]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('fz-a').value=t[1][0];$('fz-b').value=t[1][1];$('fz-c').value=t[1][2];run();};Pk.appendChild(b);});
function m(n){return String(n).replace('-','−');}
function co(n,v,first){/* signed term */if(n===0)return '';var s=n<0?(first?'−':' − '):(first?'':' + '),a=Math.abs(n);return s+((a===1&&v)?'':a)+v;}
function quad(a,b,c){return (co(a,'x²',true)+co(b,'x',false)+co(c,'',false))+' = 0';}
function lin(A,B){return co(A,'x',true)+co(B,'',false);}
function rootOf(A,B){return Qs(Q(-B,A));}
function run(){
  var O=$('fz-o');$('fz-e').textContent='';
  var v=['a','b','c'].map(function(k){var t=($('fz-'+k).value||'').trim().replace(/−/g,'-');return /^-?\d+$/.test(t)?+t:null;});
  if(v.some(function(x){return x===null;})){$('fz-e').textContent='Whole numbers only here (e.g. 6, −1, −2). Clear fractions first by multiplying.';O.innerHTML='';return;}
  var a=v[0],b=v[1],c=v[2],L=[];
  if(a===0){$('fz-e').textContent='a cannot be 0.';O.innerHTML='';return;}
  if(Math.abs(a*c)>1e9){$('fz-e').textContent='Numbers too large.';O.innerHTML='';return;}
  L.push('Equation: <b>'+quad(a,b,c)+'</b>');
  if(a<0){a=-a;b=-b;c=-c;L.push('a is negative, so multiply every term by −1 (roots do not change): <b>'+quad(a,b,c)+'</b>');}
  var g=gcd(gcd(a,Math.abs(b)),Math.abs(c));if(c===0)g=gcd(a,Math.abs(b));
  if(g>1){a/=g;b/=g;c/=g;L.push('Every term is divisible by '+g+'. Divide by '+g+': <b>'+quad(a,b,c)+'</b>');}
  if(c===0&&b===0){L.push('b = 0 and c = 0, so the equation is just x² = 0 (after dividing by '+a+'), i.e. x × x = 0.');L.push('Both factors give x = 0: roots <b>0, 0</b> (repeated).');O.innerHTML=L.join('<br>');return;}
  if(c===0){
    L.push('c = 0, so take out the common factor x: <b>x('+lin(a,b)+') = 0</b>.');
    L.push('x = 0 or '+lin(a,b)+' = 0. Roots: <b>x = 0</b> and <b>x = '+rootOf(a,b)+'</b>.');
    L.push('(Do not divide by x: you would lose the root 0.)');O.innerHTML=L.join('<br>');return;}
  var P=a*c;
  L.push('<b>Step 1.</b> Product a × c = '+a+' × '+(c<0?'('+m(c)+')':c)+' = <b>'+m(P)+'</b>, sum needed = b = <b>'+m(b)+'</b>.');
  var rule=P>0?(b>=0?'ac positive, b positive: both numbers positive.':'ac positive, b negative: both numbers negative.'):(b>=0?'ac negative, b positive: opposite signs, the bigger one positive.':'ac negative, b negative: opposite signs, the bigger one negative.');
  L.push(rule);
  var tried=[],found=null,A=Math.abs(P);
  for(var d=1;d*d<=A;d++){if(A%d)continue;var e=A/d,p,q;
    if(P>0){p=b>=0?d:-d;q=b>=0?e:-e;}else{if(b>=0){p=-d;q=e;}else{p=d;q=-e;}}
    var ok=p+q===b;tried.push('('+m(p)+') × ('+m(q)+') = '+m(P)+', sum '+m(p+q)+(ok?' <span class="ok">✓</span>':''));if(ok&&!found)found=[p,q];
    if(P<0&&b===0&&!ok){}
  }
  var show=tried.length>10?tried.slice(0,10).concat(['… ('+(tried.length-10)+' more pairs)']):tried;
  L.push('<b>Step 2.</b> Try the factor pairs:<br><span style="font-size:15px">'+show.join('<br>')+'</span>');
  if(!found){var D=b*b-4*a*c;
    L.push('<span class="bad"><b>No pair works.</b></span> This quadratic does not factorise with whole numbers.');
    L.push('Reason: b² − 4ac = '+m(b*b)+' − ('+m(4*a*c)+') = <b>'+m(D)+'</b>, which is '+(D<0?'negative: there are <b>no real roots</b> at all.':'not a perfect square, so the roots are irrational (surds).')+(D>=0?' Use the <b>quadratic formula</b> (next page).':''));
    O.innerHTML=L.join('<br>');return;}
  var p=found[0],q=found[1];
  L.push('<b>Step 3.</b> Split the middle term: '+co(a,'x²',true)+co(p,'x',false)+co(q,'x',false)+co(c,'',false)+' = 0');
  var g1=gcd(a,Math.abs(p)),A1=a/g1,B1=p/g1,g2=gcd(Math.abs(q),Math.abs(c));if(q<0)g2=-g2;var A2=q/g2,B2=c/g2;
  if(A1!==A2||B1!==B2){L.push('(grouping error)');O.innerHTML=L.join('<br>');return;}
  var t1=(g1===1?'':g1)+'x',t2=(g2<0?' − ':' + ')+Math.abs(g2);
  L.push('<b>Step 4.</b> Group: '+t1+'('+lin(A1,B1)+')'+t2+'('+lin(A1,B1)+') = 0');
  L.push('Take out the common bracket: <b>('+lin(A1,B1)+')('+lin(g1,g2)+') = 0</b>');
  var r1=rootOf(A1,B1),r2=rootOf(g1,g2);
  if(r1===r2)L.push('Both brackets are the same: a <b>perfect square</b>. Root <b>x = '+r1+'</b>, repeated (roots '+r1+', '+r1+').');
  else L.push('<b>Step 5.</b> '+lin(A1,B1)+' = 0 gives <b>x = '+r1+'</b>; '+lin(g1,g2)+' = 0 gives <b>x = '+r2+'</b>.');
  O.innerHTML=L.join('<br>');
}
$('fz-go').onclick=run;['a','b','c'].forEach(function(k){$('fz-'+k).addEventListener('keydown',function(ev){if(ev.key==='Enter')run();});});run();
})();
