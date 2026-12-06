(function(){
function gTool(id,mode){
 function n2(x){var v=Math.round(x*100)/100;return (v<0?'−':'')+String(Math.abs(v));}
 function n4(x){var v=Math.round(x*10000)/10000;return (v<0?'−':'')+String(Math.abs(v));}
 function parse(){var cs=$(id+'-c').value.split(/[,;\n]+/).map(function(s){return s.trim();}).filter(Boolean),fs=$(id+'-f').value.split(/[,;\s]+/).map(function(s){return s.trim();}).filter(Boolean);
  if(cs.length<2)return 'Enter at least two classes, like 0-10, 10-20, 20-30.';
  if(cs.length!==fs.length)return 'You entered '+cs.length+' classes but '+fs.length+' frequencies. They must match.';
  var C=[],F=[];for(var i=0;i<cs.length;i++){var m=cs[i].replace(/–|—/g,'-').match(/^(-?\d*\.?\d+)\s*-\s*(-?\d*\.?\d+)$/);if(!m)return 'Could not read the class "'+cs[i]+'". Write it like 10-20.';
    var a=parseFloat(m[1]),b=parseFloat(m[2]);if(!(b>a))return 'In "'+cs[i]+'" the upper limit must be bigger than the lower.';C.push([a,b]);
    var f=Number(fs[i]);if(!(f>=0)||Math.floor(f)!==f)return 'Frequencies must be whole numbers (0 or more).';F.push(f);}
  for(i=1;i<C.length;i++)if(C[i][0]<C[i-1][1])return 'Classes overlap or are out of order near "'+cs[i]+'".';
  return {C:C,F:F};}
 function cont(C){var gap=0;for(var i=1;i<C.length;i++){var g=C[i][0]-C[i-1][1];if(g>0)gap=g;}
  if(!gap)return {C:C,adj:0};var half=gap/2;return {C:C.map(function(c){return [c[0]-half,c[1]+half];}),adj:half};}
 function run(){var P=parse(),E=$(id+'-e'),O=$(id+'-o');E.textContent='';
  if(typeof P==='string'){E.textContent=P;O.innerHTML='';$(id+'-g').innerHTML='';return;}
  var C=P.C,F=P.F,N=F.reduce(function(s,f){return s+f;},0);if(!N){E.textContent='The total frequency is 0.';O.innerHTML='';return;}
  var X=C.map(function(c){return (c[0]+c[1])/2;}),k=C.length,mid=Math.floor((k-1)/2),fmax=Math.max.apply(null,F);
  var ai=F.indexOf(fmax);var a=X[mid];
  var W=C.map(function(c){return c[1]-c[0];}),eq=W.every(function(w){return Math.abs(w-W[0])<1e-9;}),h=eq?W[0]:null;
  var D=X.map(function(x){return x-a;});
  function gcd(p,q){p=Math.round(Math.abs(p)*1000);q=Math.round(Math.abs(q)*1000);while(q){var t=p%q;p=q;q=t;}return p/1000;}
  var g=0;D.forEach(function(d){g=gcd(g,d);});h=g||1;var hIsSize=eq&&Math.abs(W[0]-h)<1e-9;
  var U=D.map(function(d){return d/h;}),sfx=0,sfd=0,sfu=0;for(var i=0;i<k;i++){sfx+=F[i]*X[i];sfd+=F[i]*D[i];sfu+=F[i]*U[i];}
  var mean=sfx/N,cf=[],c=0;F.forEach(function(f){c+=f;cf.push(c);});
  var t='<div style="overflow-x:auto"><table style="font-size:14px"><thead><tr><th>Class</th><th>f</th><th>x (class mark)</th>'+(mode==='mean'?'<th>f·x</th><th>d = x − '+n2(a)+'</th><th>u = d/'+n2(h)+'</th><th>f·u</th>':'')+(mode==='median'?'<th>cf</th>':'')+'</tr></thead><tbody>';
  for(i=0;i<k;i++)t+='<tr><td>'+n2(C[i][0])+' − '+n2(C[i][1])+'</td><td>'+F[i]+'</td><td>'+n4(X[i])+'</td>'+(mode==='mean'?'<td>'+n4(F[i]*X[i])+'</td><td>'+n4(D[i])+'</td><td>'+n4(U[i])+'</td><td>'+n4(F[i]*U[i])+'</td>':'')+(mode==='median'?'<td>'+cf[i]+'</td>':'')+'</tr>';
  t+='<tr><td><b>Total</b></td><td><b>'+N+'</b></td><td></td>'+(mode==='mean'?'<td><b>'+n4(sfx)+'</b></td><td></td><td></td><td><b>'+n4(sfu)+'</b></td>':'')+(mode==='median'?'<td></td>':'')+'</tr></tbody></table></div>';
  var L=[],mk={};
  if(mode==='mean'){L.push('<b>Direct method:</b> x̄ = Σfx / Σf = '+n4(sfx)+' / '+N+' = <b>'+n2(mean)+'</b>');
    L.push('<b>Assumed mean</b> (a = '+n2(a)+', a class mark in the middle): x̄ = a + Σfd/Σf = '+n2(a)+' + ('+n4(sfd)+')/'+N+' = <b>'+n2(a+sfd/N)+'</b>');
    L.push('<b>Step deviation</b> (h = '+n2(h)+(hIsSize?', the class size':', a common factor of all the d values')+'): x̄ = a + h × Σfu/Σf = '+n2(a)+' + '+n2(h)+' × ('+n4(sfu)+')/'+N+' = <b>'+n2(a+h*sfu/N)+'</b>');
    L.push('All three agree, as they must.');mk.mean=mean;}
  else{var cc=cont(C),CC=cc.C;if(cc.adj)L.push('The classes have gaps, so first make them continuous by moving each limit by '+n2(cc.adj)+': '+n2(CC[0][0])+' − '+n2(CC[0][1])+', '+n2(CC[1][0])+' − '+n2(CC[1][1])+', …');
    var w=CC.map(function(c){return c[1]-c[0];});
    if(mode==='mode'){var m=ai,hh=w[m];if(!w.every(function(x){return Math.abs(x-w[0])<1e-9;}))L.push('<i>Note: class sizes are unequal; the formula below assumes equal sizes, so treat the result as approximate.</i>');
      var ties=F.filter(function(f){return f===fmax;}).length;if(ties>1)L.push('<i>Note: more than one class has the highest frequency '+fmax+' (multimodal). NCERT only asks single-mode questions; the first such class is used below.</i>');
      var f1=F[m],f0=m>0?F[m-1]:0,f2=m<k-1?F[m+1]:0,den=2*f1-f0-f2;
      L.push('Modal class (highest frequency '+f1+'): <b>'+n2(CC[m][0])+' − '+n2(CC[m][1])+'</b>');
      L.push('l = '+n2(CC[m][0])+', h = '+n2(hh)+', f₁ = '+f1+', f₀ = '+f0+(m===0?' (no class before)':'')+', f₂ = '+f2+(m===k-1?' (no class after)':''));
      if(den===0){L.push('2f₁ − f₀ − f₂ = 0, so the formula cannot be used here.');}
      else{var mo=CC[m][0]+(f1-f0)/den*hh;L.push('Mode = l + (f₁ − f₀)/(2f₁ − f₀ − f₂) × h = '+n2(CC[m][0])+' + ('+(f1-f0)+'/'+den+') × '+n2(hh)+' = <b>'+n2(mo)+'</b>');mk.mode=mo;}
      L.push('(For comparison, the mean is '+n2(mean)+'.)');}
    else{var half=N/2,j=0;while(cf[j]<=half&&j<k-1)j++;if(cf[j]<half)j=k-1;
      var cfb=j>0?cf[j-1]:0,lj=CC[j][0],hj=w[j],med=lj+(half-cfb)/F[j]*hj;
      L.push('n = '+N+', so n/2 = '+n2(half)+'.');
      L.push('Median class: the first class whose cf is more than '+n2(half)+': <b>'+n2(CC[j][0])+' − '+n2(CC[j][1])+'</b> (cf '+cf[j]+')');
      L.push('l = '+n2(lj)+', cf (before it) = '+cfb+', f = '+F[j]+', h = '+n2(hj));
      L.push('Median = l + ((n/2 − cf)/f) × h = '+n2(lj)+' + (('+n2(half)+' − '+cfb+')/'+F[j]+') × '+n2(hj)+' = <b>'+n2(med)+'</b>');mk.median=med;
      L.push('(For comparison: mean '+n2(mean)+'.)');}}
  O.innerHTML=t+L.join('<br>');
  var CC2=cont(C).C,x0=CC2[0][0],x1=CC2[k-1][1],Wd=Math.min(560,Math.max(300,k*60)),H=220,pl=34,pr=12,pt=30,pb=34,sx=(Wd-pl-pr)/(x1-x0),sy=(H-pt-pb)/(fmax||1);
  var s='<svg viewBox="0 0 '+Wd+' '+H+'" style="width:100%;max-width:'+Wd+'px;border:1px solid var(--line);border-radius:10px;background:#fff" role="img" aria-label="histogram">';
  for(i=0;i<k;i++){var bx=pl+(CC2[i][0]-x0)*sx,bw=(CC2[i][1]-CC2[i][0])*sx,bh=F[i]*sy,hl=(mode==='mode'&&i===ai)||(mode==='median'&&mk.median!=null&&mk.median>=CC2[i][0]&&mk.median<=CC2[i][1]);
    s+='<rect x="'+bx+'" y="'+(H-pb-bh)+'" width="'+bw+'" height="'+bh+'" fill="'+(hl?'#f59e0b':'#93c5fd')+'" stroke="#1e3a8a" stroke-width="1"/><text x="'+(bx+bw/2)+'" y="'+(H-pb-bh-4)+'" font-size="11" text-anchor="middle" font-weight="700">'+F[i]+'</text>';
    if(k<=10||i%2===0)s+='<text x="'+bx+'" y="'+(H-pb+14)+'" font-size="10" text-anchor="middle" fill="#374151">'+n2(CC2[i][0])+'</text>';}
  s+='<text x="'+(Wd-pr)+'" y="'+(H-pb+14)+'" font-size="10" text-anchor="end" fill="#374151">'+n2(x1)+'</text><line x1="'+pl+'" y1="'+(H-pb)+'" x2="'+(Wd-pr)+'" y2="'+(H-pb)+'" stroke="#111"/>';
  [['mean','#2e7d32'],['mode','#c62828'],['median','#6d28d9']].forEach(function(q){var v=mk[q[0]];if(v==null)return;var px=pl+(v-x0)*sx;s+='<line x1="'+px+'" y1="18" x2="'+px+'" y2="'+(H-pb)+'" stroke="'+q[1]+'" stroke-width="2" stroke-dasharray="5 3"/><text x="'+(px+3)+'" y="13" font-size="11" font-weight="800" fill="'+q[1]+'">'+q[0]+' '+n2(v)+'</text>';});
  $(id+'-g').innerHTML=s+'</svg>';}
 $(id+'-go').onclick=run;
 return {set:function(c,f){$(id+'-c').value=c;$(id+'-f').value=f;run();},run:run};
}
var T=gTool('gn','median'),Pk=$('gn-q');
[['Table 13.12 (53 students)',['0-10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-90, 90-100','5,3,4,3,3,4,7,9,7,8']],['Example 7 heights',['135-140, 140-145, 145-150, 150-155, 155-160, 160-165','4,7,18,11,6,5']],['Example 8 (x = 9, y = 15)',['0-100, 100-200, 200-300, 300-400, 400-500, 500-600, 600-700, 700-800, 800-900, 900-1000','2,5,9,12,17,20,15,9,7,4']],['Q1 electricity',['65-85, 85-105, 105-125, 125-145, 145-165, 165-185, 185-205','4,5,13,20,14,8,4']],['Q4 leaves (gaps)',['118-126, 127-135, 136-144, 145-153, 154-162, 163-171, 172-180','3,5,9,12,5,4,2']],['Q5 lamps',['1500-2000, 2000-2500, 2500-3000, 3000-3500, 3500-4000, 4000-4500, 4500-5000','14,56,60,86,74,62,48']],['Q7 weights',['40-45, 45-50, 50-55, 55-60, 60-65, 65-70, 70-75','2,3,8,6,6,3,2']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){T.set(t[1][0],t[1][1]);};Pk.appendChild(b);});
T.run();
})();
