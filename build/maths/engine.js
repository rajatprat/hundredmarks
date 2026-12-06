/* Hundred Marks – maths helpers. Everything responds to the student; nothing moves on its own. */
function $(id){return document.getElementById(id);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function isPrime(n){if(n<2||n%1)return false;for(var d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
/* {2:3,3:2,5:1} for 360 */
function factorize(n){var f={},d=2;while(n>1&&d*d<=n){while(n%d===0){f[d]=(f[d]||0)+1;n/=d;}d++;}if(n>1)f[n]=(f[n]||0)+1;return f;}
function primeList(n){var f=factorize(n),o=[];Object.keys(f).map(Number).sort(function(a,b){return a-b;}).forEach(function(p){for(var i=0;i<f[p];i++)o.push(p);});return o;}
var SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
function sup(k){return String(k).split('').map(function(c){return SUP[+c];}).join('');}
/* "2³ × 3² × 5" */
function powStr(f){var ks=Object.keys(f).map(Number).sort(function(a,b){return a-b;});if(!ks.length)return '1';return ks.map(function(p){return f[p]>1?p+sup(f[p]):String(p);}).join(' × ');}
function fmtN(n){return n.toLocaleString('en-IN');}
function readInt(id,lo,hi){var v=($(id).value||'').replace(/[, ]/g,'');if(!/^\d+$/.test(v))return null;v=+v;return(v>=lo&&v<=hi)?v:null;}

/* Step-by-step reveal: <div class="reveal"><div class="st">…</div>…</div> */
(function(){
  document.querySelectorAll('.reveal').forEach(function(box){
    var st=[].slice.call(box.querySelectorAll(':scope > .st'));if(!st.length)return;
    var shown=1;
    var bar=document.createElement('div');bar.className='rv-bar';
    var b1=document.createElement('button');b1.className='tbtn';b1.type='button';
    var b2=document.createElement('button');b2.className='tbtn';b2.type='button';b2.textContent='Show all steps';
    var b3=document.createElement('button');b3.className='tbtn';b3.type='button';b3.textContent='Start again';
    bar.appendChild(b1);bar.appendChild(b2);bar.appendChild(b3);box.appendChild(bar);
    function upd(){st.forEach(function(e,i){e.hidden=i>=shown;});var left=st.length-shown;
      b1.textContent=left?'Show next step ('+left+' left)':'All steps shown';b1.disabled=!left;b2.hidden=!left;b3.hidden=shown<2;}
    b1.onclick=function(){if(shown<st.length){shown++;upd();}};
    b2.onclick=function(){shown=st.length;upd();};
    b3.onclick=function(){shown=1;upd();};
    upd();
  });
})();

/* Quick-check multiple choice: <div class="mcq" data-ans="b"><p>Q</p><button data-k="a">…</button>…<div class="fb"></div></div> */
(function(){
  document.querySelectorAll('.mcq').forEach(function(q){
    var fb=q.querySelector('.fb'),ans=q.getAttribute('data-ans');
    q.querySelectorAll('button[data-k]').forEach(function(b){
      b.type='button';
      b.onclick=function(){
        q.querySelectorAll('button[data-k]').forEach(function(x){x.classList.remove('right','wrong');});
        var ok=b.getAttribute('data-k')===ans;b.classList.add(ok?'right':'wrong');
        if(ok)q.querySelector('button[data-k="'+ans+'"]').classList.add('right');
        fb.innerHTML=(ok?'<span class="ok">Correct.</span> ':'<span class="bad">Not quite. Try again.</span> ')+(ok?(q.getAttribute('data-why')||''):'');
      };
    });
  });
})();

/* Factor tree SVG. Splits by the smallest prime each time (left leaf = prime). */
function factorTreeSVG(n,maxDepth){
  var nodes=[],x0=40,dx=56,dy=58,depth=0,cur=n,y=28;
  var s='',x=x0+40;
  var steps=[];while(cur>1&&!isPrime(cur)&&steps.length<(maxDepth||99)){var p=primeList(cur)[0];steps.push([cur,p,cur/p]);cur=cur/p;}
  var W=Math.max(260,x0+80+dx*(steps.length+1)),H=y+dy*(steps.length)+40;
  var cx=x0+20;
  function circ(cx,cy,v,prime){var w=Math.max(30,String(v).length*10+14);
    return '<rect x="'+(cx-w/2)+'" y="'+(cy-15)+'" width="'+w+'" height="30" rx="15" fill="'+(prime?'#e8f5e9':'#fff')+'" stroke="'+(prime?'#2e7d32':'#9aa0ad')+'" stroke-width="1.6"/><text x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" font-size="15" font-weight="800" fill="'+(prime?'#2e7d32':'#1f2430')+'">'+fmtN(v)+'</text>';}
  var px=cx+60,py=y;
  s+=circ(px,py,n,isPrime(n));
  steps.forEach(function(t,i){var ly=py+dy,lx=px-50,rx=px+50;
    s+='<line x1="'+px+'" y1="'+(py+15)+'" x2="'+lx+'" y2="'+(ly-15)+'" stroke="#9aa0ad" stroke-width="1.5"/><line x1="'+px+'" y1="'+(py+15)+'" x2="'+rx+'" y2="'+(ly-15)+'" stroke="#9aa0ad" stroke-width="1.5"/>';
    s+=circ(lx,ly,t[1],true)+circ(rx,ly,t[2],isPrime(t[2])||t[2]===1);
    px=rx;py=ly;});
  W=Math.max(W,px+60);
  return {svg:'<svg viewBox="0 0 '+W+' '+(py+30)+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif" role="img" aria-label="Factor tree of '+n+'">'+s+'</svg>',steps:steps};
}

/* Graph of y = f(x). o: {xmin,xmax,ymin,ymax,W,H,marks:[[x,y,label]],color,label,grid:true} */
function plotSVG(fns,o){
  o=o||{};var xmin=o.xmin==null?-5:o.xmin,xmax=o.xmax==null?5:o.xmax,ymin=o.ymin==null?-5:o.ymin,ymax=o.ymax==null?5:o.ymax;
  var W=o.W||420,H=o.H||300,pad=18;
  function X(x){return pad+(x-xmin)/(xmax-xmin)*(W-2*pad);}
  function Y(y){return H-pad-(y-ymin)/(ymax-ymin)*(H-2*pad);}
  var s='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#fff"/>';
  if(o.grid!==false){for(var gx=Math.ceil(xmin);gx<=xmax;gx++)s+='<line x1="'+X(gx)+'" y1="'+Y(ymin)+'" x2="'+X(gx)+'" y2="'+Y(ymax)+'" stroke="#eef0f4"/>';
    var st=(ymax-ymin)>24?5:1;for(var gy=Math.ceil(ymin/st)*st;gy<=ymax;gy+=st)s+='<line x1="'+X(xmin)+'" y1="'+Y(gy)+'" x2="'+X(xmax)+'" y2="'+Y(gy)+'" stroke="#eef0f4"/>';}
  s+='<line x1="'+X(xmin)+'" y1="'+Y(0)+'" x2="'+X(xmax)+'" y2="'+Y(0)+'" stroke="#1f2430" stroke-width="1.4"/><line x1="'+X(0)+'" y1="'+Y(ymin)+'" x2="'+X(0)+'" y2="'+Y(ymax)+'" stroke="#1f2430" stroke-width="1.4"/>';
  s+='<text x="'+(X(xmax)-4)+'" y="'+(Y(0)-6)+'" text-anchor="end" font-size="13" font-weight="800">x</text><text x="'+(X(0)+6)+'" y="'+(Y(ymax)+12)+'" font-size="13" font-weight="800">y</text>';
  if(o.ticks){for(var tx=Math.ceil(xmin);tx<=xmax;tx++){if(!tx)continue;s+='<text x="'+X(tx)+'" y="'+(Y(0)+14)+'" text-anchor="middle" font-size="10" fill="#5b6272">'+String(tx).replace('-','−')+'</text>';}}
  (Array.isArray(fns)?fns:[fns]).forEach(function(f,i){
    var d='',pen=false,N=400;for(var k=0;k<=N;k++){var x=xmin+(xmax-xmin)*k/N,y=f(x);
      if(!isFinite(y)||y>ymax+50||y<ymin-50){pen=false;continue;}
      y=Math.max(ymin-1,Math.min(ymax+1,y));d+=(pen?'L':'M')+X(x).toFixed(1)+','+Y(y).toFixed(1);pen=true;}
    s+='<path d="'+d+'" fill="none" stroke="'+((o.colors&&o.colors[i])||'#1d6fd6')+'" stroke-width="2.6" clip-path="url(#pc'+(o.id||'')+')"/>';});
  (o.vlines||[]).forEach(function(v,i){if(v[0]<xmin||v[0]>xmax)return;s+='<line x1="'+X(v[0])+'" y1="'+Y(ymin)+'" x2="'+X(v[0])+'" y2="'+Y(ymax)+'" stroke="'+(v[1]||'#1d6fd6')+'" stroke-width="2.6"/>';});
  (o.polys||[]).forEach(function(pg){s+='<polygon points="'+pg[0].map(function(p){return X(p[0])+','+Y(p[1]);}).join(' ')+'" fill="'+(pg[1]||'rgba(29,111,214,.18)')+'"/>';});
  (o.marks||[]).forEach(function(m){s+='<circle cx="'+X(m[0])+'" cy="'+Y(m[1])+'" r="5.5" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+(m[2]?'<text x="'+(X(m[0])+(m[4]||0))+'" y="'+(Y(m[1])+(m[3]>0?m[3]+5:(m[3]||-10)))+'" text-anchor="'+(m[4]>0?'start':(m[4]<0?'end':'middle'))+'" font-size="12" font-weight="800" fill="#c62828" paint-order="stroke" stroke="#fff" stroke-width="3">'+m[2]+'</text>':'');});
  return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;border:1px solid var(--line);border-radius:10px" role="img" aria-label="'+(o.label||'graph')+'"><defs><clipPath id="pc'+(o.id||'')+'"><rect x="'+pad+'" y="'+pad+'" width="'+(W-2*pad)+'" height="'+(H-2*pad)+'"/></clipPath></defs>'+s+'</svg>';
}
/* real roots of ax^2+bx+c */
function quadRoots(a,b,c){var D=b*b-4*a*c;if(Math.abs(D)<1e-9)return[-b/(2*a)];if(D<0)return[];var r=Math.sqrt(D);return[(-b-r)/(2*a),(-b+r)/(2*a)].sort(function(p,q){return p-q;});}
/* nice number formatting: 1.5, −2, 0.333… */
function nf(x){if(Math.abs(x)<1e-9)x=0;var r=Math.round(x*1000)/1000;var s=(Math.abs(r-x)>1e-9?'≈ ':'')+String(r);return s.replace('-','−');}
/* fraction from decimal (small denominators) */
function frac(x){if(Math.abs(x-Math.round(x))<1e-9)return String(Math.round(x)).replace('-','−');for(var q=2;q<=24;q++){var p=x*q;if(Math.abs(p-Math.round(p))<1e-9){return (p<0?'−':'')+Math.abs(Math.round(p))+'/'+q;}}return nf(x);}

/* "x² − 3x − 4" from coefficients (numbers), variable v */
function polyStr(cs,v){v=v||'x';var n=cs.length-1,out='';cs.forEach(function(c,i){var p=n-i;if(Math.abs(c)<1e-12)return;var a=Math.abs(c),s=out?(c<0?' − ':' + '):(c<0?'−':'');var num=(a===1&&p>0)?'':nf(a).replace('≈ ','');out+=s+num+(p>1?v+SUP_(p):p===1?v:'');});return out||'0';}
function SUP_(p){return p===2?'²':p===3?'³':sup(p);}

/* Exact fractions: Q(n,d) -> {n,d}; operations return reduced fractions */
function Q(n,d){d=d==null?1:d;if(d<0){n=-n;d=-d;}var g=gcd(n,d)||1;return {n:n/g,d:d/g};}
function Qp(t){t=String(t).trim().replace(/−/g,'-');var m=t.match(/^(-?\d+)(?:\.(\d+))?(?:\/(\d+))?$/);if(!m)return null;var n,d;if(m[2]){d=Math.pow(10,m[2].length);n=parseInt(m[1]+m[2],10);if(m[1][0]==='-'&&n>0)n=-n;}else{n=+m[1];d=1;}if(m[3])d*=+m[3];if(!d)return null;return Q(n,d);}
function Qadd(a,b){return Q(a.n*b.d+b.n*a.d,a.d*b.d);}
function Qsub(a,b){return Q(a.n*b.d-b.n*a.d,a.d*b.d);}
function Qmul(a,b){return Q(a.n*b.n,a.d*b.d);}
function Qdiv(a,b){return Q(a.n*b.d,a.d*b.n);}
function Qz(a){return a.n===0;}
function Qs(a){return (a.n<0?'−':'')+Math.abs(a.n)+(a.d===1?'':'/'+a.d);}
/* term "3x", "−y", "(2/3)x" with sign handling; first=true omits leading + */
function Qterm(c,v,first){if(Qz(c))return '';var neg=c.n<0,ab=Q(Math.abs(c.n),c.d),m=(ab.n===1&&ab.d===1&&v)?'':(ab.d===1?String(ab.n):'('+ab.n+'/'+ab.d+')');return (first?(neg?'−':''):(neg?' − ':' + '))+m+(v||'');}
function Qeq(a,b,c,vx,vy){vx=vx||'x';vy=vy||'y';var s=Qterm(a,vx,true);s+=Qterm(b,vy,!s);return (s||'0')+' = '+Qs(c);}
/* ---- exact quadratic helpers (Ch4) ---- */
function sqf(n){var k=1,m=n;for(var d=2;d*d<=m;d++){while(m%(d*d)===0){m/=d*d;k*=d;}}return[k,m];}
function surdStr(k,m){return m===1?String(k):(k===1?'':k)+'√'+m;}
function mn(x){return String(x).replace('-','−');}
/* integer a,b,c (a≠0) -> {D,type:'two'|'equal'|'none',exact:[str],v:[num],surd:[k,m]|null} */
function quadExact(a,b,c){
  var D=b*b-4*a*c,o={D:D,v:quadRoots(a,b,c),surd:null};
  if(D<0){o.type='none';o.exact=[];return o;}
  if(D===0){o.type='equal';var r=Q(-b,2*a);o.exact=[Qs(r),Qs(r)];return o;}
  o.type='two';var s=Math.round(Math.sqrt(D));
  if(s*s===D){var r1=Q(-b+s,2*a),r2=Q(-b-s,2*a);o.exact=a>0?[Qs(r1),Qs(r2)]:[Qs(r2),Qs(r1)];o.rational=true;return o;}
  var km=sqf(D),k=km[0],m=km[1];o.surd=km;var g=gcd(gcd(Math.abs(b),k),Math.abs(2*a));
  var bb=-b/g,kk=k/g,den=2*a/g;if(den<0){bb=-bb;den=-den;}
  function one(sg){var t=(bb?mn(bb)+(sg>0?' + ':' − '):(sg>0?'':'−'))+surdStr(kk,m);return den===1?t:'('+t+')/'+den;}
  o.exact=[one(1),one(-1)];o.pm=(den===1?'':'(')+(bb?mn(bb)+' ± ':'±')+surdStr(kk,m)+(den===1?'':')/'+den);return o;}
/* ---- bar chart for sequences (Ch5) ---- vals: numbers, labels: strings */
function barsSVG(vals,o){o=o||{};var n=vals.length,bw=Math.max(18,Math.min(44,520/n)),W=50+n*bw,H=o.H||210,pt=22,pb=34;
  var vmin=Math.min(0,Math.min.apply(null,vals)),vmax=Math.max(0,Math.max.apply(null,vals));if(vmax===vmin)vmax=vmin+1;
  function Y(v){return pt+(vmax-v)/(vmax-vmin)*(H-pt-pb);}
  var s='<line x1="30" y1="'+Y(0)+'" x2="'+(W-10)+'" y2="'+Y(0)+'" stroke="#1f2430" stroke-width="1.3"/>',pts=[];
  vals.forEach(function(v,i){var x=34+i*bw,y=Math.min(Y(v),Y(0)),h=Math.abs(Y(v)-Y(0));
    s+='<rect x="'+x+'" y="'+y+'" width="'+(bw-6)+'" height="'+Math.max(h,1)+'" rx="3" fill="'+(o.colors&&o.colors[i]||(v<0?'#e57373':'#64a0e8'))+'"/>';
    if(o.labels&&n<=16)s+='<text x="'+(x+(bw-6)/2)+'" y="'+(v<0?Y(v)+13:Y(v)-5)+'" text-anchor="middle" font-size="'+(bw<30?9:11)+'" font-weight="800">'+o.labels[i]+'</text>';
    if(n<=20||i%5===0)s+='<text x="'+(x+(bw-6)/2)+'" y="'+(H-10)+'" text-anchor="middle" font-size="10" fill="#5b6272">'+(o.idx?o.idx(i):'a'+(i+1))+'</text>';
    pts.push((x+(bw-6)/2)+','+Y(v));});
  if(o.line!==false&&n>1)s+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="#c62828" stroke-width="1.6" stroke-dasharray="5 4"/>';
  return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;border:1px solid var(--line);border-radius:10px;background:#fff" role="img" aria-label="'+(o.label||'bar chart of terms')+'">'+s+'</svg>';}
/* ---- geometry diagrams (Ch6+) ----
 spec: {pts:{A:[x,y],...} (maths coords, y up), circ:[['O',r,{color,dash,w,fill}]], segs:[['A','B',opts?]], lens:[['A','B','3 cm',side±1]], ang:[['B','A','C','60°',n]], right:[['A','D','B']], par:[['D','E',k]], fill:[['A','B','C','rgba()']], hide:['X'], W, label}
 opts: {dash:true,color:'#…',w:2} */
function geoSVG(S){
  var P=S.pts,ks=Object.keys(P),W=S.W||360,pad=S.pad||(S.lens&&S.lens.length?46:30),xs=ks.map(function(k){return P[k][0];}),ys=ks.map(function(k){return P[k][1];});
  (S.circ||[]).forEach(function(c){var o=P[c[0]];xs.push(o[0]-c[1],o[0]+c[1]);ys.push(o[1]-c[1],o[1]+c[1]);});
  var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys),sc=(W-2*pad)/Math.max(x1-x0,1e-9);
  var H=S.H||Math.round((y1-y0)*sc+2*pad);if(S.H)sc=Math.min(sc,(H-2*pad)/Math.max(y1-y0,1e-9));
  function X(p){return pad+(p[0]-x0)*sc;}function Y(p){return H-pad-(p[1]-y0)*sc;}
  var cx=xs.reduce(function(a,b){return a+b;},0)/ks.length,cy=ys.reduce(function(a,b){return a+b;},0)/ks.length,s='';
  (S.circ||[]).forEach(function(c){var o=c[2]||{};s+='<circle cx="'+X(P[c[0]])+'" cy="'+Y(P[c[0]])+'" r="'+c[1]*sc+'" fill="'+(o.fill||'none')+'" stroke="'+(o.color||'#6d28d9')+'" stroke-width="'+(o.w||2.2)+'"'+(o.dash?' stroke-dasharray="6 5"':'')+'/>';});
  (S.wedge||[]).forEach(function(w){var o=P[w[0]],r=w[1],a1=w[2]*Math.PI/180,a2=w[3]*Math.PI/180,op=w[4]||{},cx=X(o),cy=Y(o),R=r*sc,
    sx=cx+R*Math.cos(a1),sy=cy-R*Math.sin(a1),ex=cx+R*Math.cos(a2),ey=cy-R*Math.sin(a2),lg=(w[3]-w[2])>180?1:0,
    d=(op.seg?'M'+sx+' '+sy:'M'+cx+' '+cy+' L'+sx+' '+sy)+' A'+R+' '+R+' 0 '+lg+' 0 '+ex+' '+ey+' Z';
    if(Math.abs(w[3]-w[2])>=360)d='M'+(cx+R)+' '+cy+' A'+R+' '+R+' 0 1 0 '+(cx-R)+' '+cy+' A'+R+' '+R+' 0 1 0 '+(cx+R)+' '+cy+' Z';
    s+='<path d="'+d+'" fill="'+(op.fill||'rgba(109,40,217,.18)')+'" stroke="'+(op.color||'none')+'" stroke-width="'+(op.w||0)+'"/>';});
  (S.fill||[]).forEach(function(f){var pts=f.slice(0,-1),col=f[f.length-1];s+='<polygon points="'+pts.map(function(k){return X(P[k])+','+Y(P[k]);}).join(' ')+'" fill="'+col+'"/>';});
  (S.segs||[]).forEach(function(g){var a=P[g[0]],b=P[g[1]],o=g[2]||{};s+='<line x1="'+X(a)+'" y1="'+Y(a)+'" x2="'+X(b)+'" y2="'+Y(b)+'" stroke="'+(o.color||'#1d6fd6')+'" stroke-width="'+(o.w||2.2)+'"'+(o.dash?' stroke-dasharray="6 5"':'')+' stroke-linecap="round"/>';});
  (S.par||[]).forEach(function(g){var a=P[g[0]],b=P[g[1]],n=g[2]||1,mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2,ang=Math.atan2(Y(b)-Y(a),X(b)-X(a));
    for(var i=0;i<n;i++){var ox=mx+Math.cos(ang)*(i*7-(n-1)*3.5),oy=my+Math.sin(ang)*(i*7-(n-1)*3.5);
      s+='<path d="M'+(ox-7*Math.cos(ang-0.5))+','+(oy-7*Math.sin(ang-0.5))+' L'+ox+','+oy+' L'+(ox-7*Math.cos(ang+0.5))+','+(oy-7*Math.sin(ang+0.5))+'" fill="none" stroke="#c62828" stroke-width="2"/>';}});
  (S.right||[]).forEach(function(r){var a=P[r[0]],v=P[r[1]],b=P[r[2]],ux=X(a)-X(v),uy=Y(a)-Y(v),wx=X(b)-X(v),wy=Y(b)-Y(v),lu=Math.hypot(ux,uy),lw=Math.hypot(wx,wy),k=11;
    ux*=k/lu;uy*=k/lu;wx*=k/lw;wy*=k/lw;s+='<path d="M'+(X(v)+ux)+','+(Y(v)+uy)+' L'+(X(v)+ux+wx)+','+(Y(v)+uy+wy)+' L'+(X(v)+wx)+','+(Y(v)+wy)+'" fill="none" stroke="#5b6272" stroke-width="1.5"/>';});
  (S.ang||[]).forEach(function(r){var a=P[r[0]],v=P[r[1]],b=P[r[2]],n=r[4]||1,a1=Math.atan2(Y(a)-Y(v),X(a)-X(v)),a2=Math.atan2(Y(b)-Y(v),X(b)-X(v)),d=a2-a1;
    while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    var R0=r[5]||16;for(var i=0;i<n;i++){var R=R0+i*4,sx=X(v)+R*Math.cos(a1),sy=Y(v)+R*Math.sin(a1),ex=X(v)+R*Math.cos(a1+d),ey=Y(v)+R*Math.sin(a1+d);
      s+='<path d="M'+sx+','+sy+' A'+R+','+R+' 0 0,'+(d>0?1:0)+' '+ex+','+ey+'" fill="none" stroke="#e08a00" stroke-width="1.8"/>';}
    if(r[3]){var m=a1+d*(r[7]||0.5),R2=r[6]||(R0+18);s+='<text x="'+(X(v)+R2*Math.cos(m))+'" y="'+(Y(v)+R2*Math.sin(m)+4)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#b26a00">'+r[3]+'</text>';}});
  (S.lens||[]).forEach(function(l){var a=P[l[0]],b=P[l[1]],mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2,dx=X(b)-X(a),dy=Y(b)-Y(a),L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
    var sg=l[3]||(((mx-X([cx,cy]))*nx+(my-Y([cx,cy]))*ny)>=0?1:-1),hx=nx*sg,anc=hx>0.6?'start':hx<-0.6?'end':'middle',off=anc==='middle'?13:8;s+='<text x="'+(mx+nx*off*sg)+'" y="'+(my+ny*off*sg+4)+'" text-anchor="'+anc+'" font-size="12" font-weight="700" fill="#1f2430">'+l[2]+'</text>';});
  ks.forEach(function(k){if((S.hide||[]).indexOf(k)>=0)return;var p=P[k],dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1,o=(S.off&&S.off[k])||[dx/L,dy/L];
    s+='<circle cx="'+X(p)+'" cy="'+Y(p)+'" r="2.6" fill="#1f2430"/><text x="'+(X(p)+o[0]*14)+'" y="'+(Y(p)-o[1]*14+5)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#1f2430">'+k+'</text>';});
  return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;background:#fff;border:1px solid var(--line);border-radius:10px" role="img" aria-label="'+(S.label||'geometry figure')+'">'+s+'</svg>';
}
function drawFigs(F){Object.keys(F).forEach(function(id){var el=$(id);if(el)el.innerHTML=geoSVG(F[id]);});}
/* ---- coordinate-plane diagrams (Ch7) ----
 o: {xmin,xmax,ymin,ymax,W, pts:[[x,y,'A(1, 2)',dx,dy,color]], segs:[[x1,y1,x2,y2,color,dash]], polys:[[[x,y]...],fill], step, label} */
function gridSVG(o){
  var xmin=o.xmin,xmax=o.xmax,ymin=o.ymin,ymax=o.ymax,W=o.W||380,pad=26,sc=(W-2*pad)/(xmax-xmin),H=Math.round((ymax-ymin)*sc+2*pad),st=o.step||1;
  function X(x){return pad+(x-xmin)*sc;}function Y(y){return H-pad-(y-ymin)*sc;}
  var s='<rect width="'+W+'" height="'+H+'" fill="#fff"/>',lab=sc*st>=16;
  for(var gx=Math.ceil(xmin/st)*st;gx<=xmax+1e-9;gx+=st)s+='<line x1="'+X(gx)+'" y1="'+Y(ymin)+'" x2="'+X(gx)+'" y2="'+Y(ymax)+'" stroke="#e8ecf2"/>';
  for(var gy=Math.ceil(ymin/st)*st;gy<=ymax+1e-9;gy+=st)s+='<line x1="'+X(xmin)+'" y1="'+Y(gy)+'" x2="'+X(xmax)+'" y2="'+Y(gy)+'" stroke="#e8ecf2"/>';
  if(ymin<=0&&ymax>=0)s+='<line x1="'+X(xmin)+'" y1="'+Y(0)+'" x2="'+X(xmax)+'" y2="'+Y(0)+'" stroke="#1f2430" stroke-width="1.4"/><text x="'+(X(xmax)-4)+'" y="'+(Y(0)-6)+'" text-anchor="end" font-size="13" font-weight="800">x</text>';
  if(xmin<=0&&xmax>=0)s+='<line x1="'+X(0)+'" y1="'+Y(ymin)+'" x2="'+X(0)+'" y2="'+Y(ymax)+'" stroke="#1f2430" stroke-width="1.4"/><text x="'+(X(0)+6)+'" y="'+(Y(ymax)+12)+'" font-size="13" font-weight="800">y</text>';
  if(lab&&ymin<=0&&ymax>=0)for(gx=Math.ceil(xmin/st)*st;gx<=xmax+1e-9;gx+=st){if(Math.abs(gx)<1e-9)continue;s+='<text x="'+X(gx)+'" y="'+(Y(0)+13)+'" text-anchor="middle" font-size="9.5" fill="#6b7280">'+mn(+gx.toFixed(2))+'</text>';}
  if(lab&&xmin<=0&&xmax>=0)for(gy=Math.ceil(ymin/st)*st;gy<=ymax+1e-9;gy+=st){if(Math.abs(gy)<1e-9)continue;s+='<text x="'+(X(0)-4)+'" y="'+(Y(gy)+3)+'" text-anchor="end" font-size="9.5" fill="#6b7280">'+mn(+gy.toFixed(2))+'</text>';}
  (o.polys||[]).forEach(function(p){s+='<polygon points="'+p[0].map(function(q){return X(q[0])+','+Y(q[1]);}).join(' ')+'" fill="'+(p[1]||'rgba(29,111,214,.12)')+'"/>';});
  (o.segs||[]).forEach(function(g){s+='<line x1="'+X(g[0])+'" y1="'+Y(g[1])+'" x2="'+X(g[2])+'" y2="'+Y(g[3])+'" stroke="'+(g[4]||'#1d6fd6')+'" stroke-width="2.2"'+(g[5]?' stroke-dasharray="6 5"':'')+' stroke-linecap="round"/>';});
  (o.pts||[]).forEach(function(p){var dx=p[3]==null?0:p[3],dy=p[4]==null?-10:p[4];s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.2" fill="'+(p[5]||'#c62828')+'" stroke="#fff" stroke-width="1.3"/>'+(p[2]?'<text x="'+(X(p[0])+dx)+'" y="'+(Y(p[1])+dy)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+(p[5]||'#c62828')+'" paint-order="stroke" stroke="#fff" stroke-width="3">'+p[2]+'</text>':'');});
  return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;border:1px solid var(--line);border-radius:10px" role="img" aria-label="'+(o.label||'coordinate plane')+'">'+s+'</svg>';}
/* bounds helper: pts [[x,y]...] -> {xmin..} with margin, square-ish */
function gridBounds(P,m){m=m==null?1:m;var xs=P.map(function(p){return p[0];}).concat([0]),ys=P.map(function(p){return p[1];}).concat([0]);
  return{xmin:Math.floor(Math.min.apply(null,xs))-m,xmax:Math.ceil(Math.max.apply(null,xs))+m,ymin:Math.floor(Math.min.apply(null,ys))-m,ymax:Math.ceil(Math.max.apply(null,ys))+m};}
/* exact distance string from squared integer-or-rational distance (Q) */
function rootStr(q){if(q.n===0)return '0';if(q.d===1){var km=sqf(q.n);return km[1]===1?String(km[0]):surdStr(km[0],km[1]);}var km1=sqf(q.n*q.d);return km1[1]===1?Qs(Q(km1[0],q.d)):'('+surdStr(km1[0],km1[1])+')/'+q.d;}

/* solidSVG: simple side views of combined solids. parts listed bottom to top:
   {t:'cyl'|'cone'|'icone'|'dome'|'bowl'|'box', r (or w for box), h, d (box depth), fill, lab, cav:true (draw dashed, hollow)}
   cone: base at bottom, apex up. icone: apex at bottom, base up. dome: hemisphere flat face down. bowl: hemisphere flat face up.
   Each part may carry y (start height) to overlap; else stacked. o: {W, k (ellipse ratio), dims:[[x1,y1,x2,y2,text]]} */
function solidSVG(parts,o){o=o||{};var W=o.W||300,k=o.k||0.28,pad=o.pad||48,y=0,maxr=0,ymax=0,ymin=0,L=[];
  parts.forEach(function(p){var h=p.t==='dome'||p.t==='bowl'?p.r:p.h,y0=(p.y!=null?p.y:y);p._y=y0;p._h=h;if(p.y==null&&!p.cav)y=y0+h;maxr=Math.max(maxr,p.r||p.w/2+(p.d||0)*0.35);ymax=Math.max(ymax,y0+h+(p.r||0)*k);ymin=Math.min(ymin,y0-(p.r||(p.d||0)*0.5)*k);});
  (o.dims||[]).forEach(function(d){maxr=Math.max(maxr,Math.abs(d[0]),Math.abs(d[2]));});
  var sc=(W-2*pad)/(2*maxr),H=Math.round((ymax-ymin)*sc+2*pad),cx=W/2;
  function X(x){return cx+x*sc;}function Y(v){return H-pad-(v-ymin)*sc;}
  var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+W+'px;display:block;margin:auto" role="img" aria-label="'+(o.label||'solid')+'">';
  function ell(yv,r,full,dash){var ry=r*k*sc,rx=r*sc;if(full)return '<ellipse cx="'+cx+'" cy="'+Y(yv)+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="#374151" stroke-width="1.6"'+(dash?' stroke-dasharray="5 4"':'')+'/>';
    return '<path d="M'+X(-r)+' '+Y(yv)+' A'+rx+' '+ry+' 0 0 0 '+X(r)+' '+Y(yv)+'" fill="none" stroke="#374151" stroke-width="1.6"'+(dash?' stroke-dasharray="5 4"':'')+'/><path d="M'+X(-r)+' '+Y(yv)+' A'+rx+' '+ry+' 0 0 1 '+X(r)+' '+Y(yv)+'" fill="none" stroke="#9ca3af" stroke-width="1.2" stroke-dasharray="4 4"/>';}
  var gx=0,gy=0;
  parts.forEach(function(p,i){s+='<g transform="translate('+gx+' '+gy+')">';var y0=p._y,h=p._h,r=p.r,f=p.cav?(p.fill||'rgba(255,255,255,.85)'):(p.fill||['#ddd6fe','#fde68a','#bbf7d0','#bfdbfe','#fecaca'][i%5]),st=p.cav?' stroke-dasharray="5 4"':'',top=(parts[i+1]&&!parts[i+1].cav)?false:true;
    if(p.t==='cyl'){s+='<path d="M'+X(-r)+' '+Y(y0)+' L'+X(-r)+' '+Y(y0+h)+' A'+r*sc+' '+r*k*sc+' 0 0 0 '+X(r)+' '+Y(y0+h)+' L'+X(r)+' '+Y(y0)+' A'+r*sc+' '+r*k*sc+' 0 0 1 '+X(-r)+' '+Y(y0)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6"'+st+'/>';
      s+='<path d="M'+X(-r)+' '+Y(y0+h)+' A'+r*sc+' '+r*k*sc+' 0 0 1 '+X(r)+' '+Y(y0+h)+'" fill="none" stroke="#374151" stroke-width="1.6"'+(p.topHidden?' stroke-dasharray="4 4"':'')+st+'/>';
      if(top&&!p.cav)s+='<ellipse cx="'+cx+'" cy="'+Y(y0+h)+'" rx="'+r*sc+'" ry="'+r*k*sc+'" fill="#f5f3ff" stroke="#374151" stroke-width="1.6"/>';
      if(i===0||p.cav)s+=ell(y0,r,false,p.cav);}
    else if(p.t==='cone'||p.t==='icone'){var ya=p.t==='cone'?y0:y0+h,yb=p.t==='cone'?y0+h:y0;
      s+='<path d="M'+X(-r)+' '+Y(ya)+' L'+X(0)+' '+Y(yb)+' L'+X(r)+' '+Y(ya)+' A'+r*sc+' '+r*k*sc+' 0 0 1 '+X(-r)+' '+Y(ya)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6"'+st+'/>';
      if(p.t==='icone')s+='<ellipse cx="'+cx+'" cy="'+Y(ya)+'" rx="'+r*sc+'" ry="'+r*k*sc+'" fill="'+(top?'#f5f3ff':f)+'" stroke="#374151" stroke-width="1.6"'+st+'/>';
      else if(i===0||p.cav)s+=ell(ya,r,false,p.cav);}
    else if(p.t==='dome'||p.t==='bowl'){var yf=p.t==='dome'?y0:y0+r,sw=p.t==='dome'?1:0;
      s+='<path d="M'+X(-r)+' '+Y(yf)+' A'+r*sc+' '+r*sc+' 0 0 '+sw+' '+X(r)+' '+Y(yf)+' A'+r*sc+' '+r*k*sc+' 0 0 '+(p.t==='dome'?1:0)+' '+X(-r)+' '+Y(yf)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6"'+st+'/>';
      if(p.t==='bowl')s+=(top&&!p.cav)?'<ellipse cx="'+cx+'" cy="'+Y(yf)+'" rx="'+r*sc+'" ry="'+r*k*sc+'" fill="#f5f3ff" stroke="#374151" stroke-width="1.6"/>':'<path d="M'+X(-r)+' '+Y(yf)+' A'+r*sc+' '+r*k*sc+' 0 0 0 '+X(r)+' '+Y(yf)+'" fill="none" stroke="#374151" stroke-width="1.6"'+st+'/>';
      else if(i===0||p.cav)s+=ell(yf,r,false,p.cav);}
    else if(p.t==='box'){var w=p.w/2,d=(p.d||p.w)*0.35,dx=d*sc,dy=d*sc*0.6;
      s+='<path d="M'+X(-w)+' '+Y(y0)+' L'+X(w)+' '+Y(y0)+' L'+X(w)+' '+Y(y0+h)+' L'+X(-w)+' '+Y(y0+h)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6"/>';
      s+='<path d="M'+X(-w)+' '+Y(y0+h)+' L'+(X(-w)+dx)+' '+(Y(y0+h)-dy)+' L'+(X(w)+dx)+' '+(Y(y0+h)-dy)+' L'+X(w)+' '+Y(y0+h)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6" opacity=".85"/>';
      s+='<path d="M'+X(w)+' '+Y(y0)+' L'+(X(w)+dx)+' '+(Y(y0)-dy)+' L'+(X(w)+dx)+' '+(Y(y0+h)-dy)+' L'+X(w)+' '+Y(y0+h)+' Z" fill="'+f+'" stroke="#374151" stroke-width="1.6" opacity=".7"/>';s+='</g>';gx+=dx/2;gy-=dy/2;return;}
    s+='</g>';
  });
  (o.dims||[]).forEach(function(d){var x1=X(d[0]),y1=Y(d[1]),x2=X(d[2]),y2=Y(d[3]),mx=(x1+x2)/2,my=(y1+y2)/2,vert=Math.abs(x1-x2)<1;
    s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#c62828" stroke-width="1.4"/><circle cx="'+x1+'" cy="'+y1+'" r="2.2" fill="#c62828"/><circle cx="'+x2+'" cy="'+y2+'" r="2.2" fill="#c62828"/>';
    s+='<text x="'+(vert?mx+(d[5]==='l'?-6:6):mx)+'" y="'+(vert?my+4:my-6)+'" font-size="12.5" font-weight="700" fill="#c62828" text-anchor="'+(vert?(d[5]==='l'?'end':'start'):'middle')+'" paint-order="stroke" stroke="#fff" stroke-width="3">'+d[4]+'</text>';});
  return s+'</svg>';}
