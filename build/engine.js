/* Shared virtual-lab engine */
var NS='http://www.w3.org/2000/svg';
function rand(a,b){return a+Math.random()*(b-a);}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
function mix(c1,c2,t){var a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16);
  var r=Math.round(((a>>16)&255)*(1-t)+((b>>16)&255)*t),g=Math.round(((a>>8)&255)*(1-t)+((b>>8)&255)*t),bl=Math.round((a&255)*(1-t)+(b&255)*t);
  return '#'+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1);}
function Lab(id,intro){
  var L={root:document.getElementById(id),tok:0};
  if(!L.root) return null;
  L.svg=L.root.querySelector('svg'); L.tpl=L.svg?L.svg.innerHTML:'';
  L.$=function(s){return L.svg.querySelector('#'+s);};
  L.obs=L.root.querySelector('.obs');
  L.say=function(h){if(L.obs)L.obs.innerHTML=h;};
  L.sign=function(s){var c=L.root.querySelector('.chips [data-s="'+s+'"]'); if(c) c.classList.add('on');};
  L.btn=function(a){return L.root.querySelector('[data-a="'+a+'"]');};
  L.tw=function(ms,fn,my){return new Promise(function(res){
    var t0=performance.now();
    function f(n){ if(my!==L.tok) return res(false);
      var t=Math.min(1,Math.max(0,(n-t0)/ms)); fn(t);
      if(t<1) requestAnimationFrame(f); else res(true); }
    requestAnimationFrame(f);});};
  L.wait=function(ms,my){return new Promise(function(r){setTimeout(function(){r(my===L.tok);},ms);});};
  L.el=function(parent,tag,attrs){var c=document.createElementNS(NS,tag);for(var k in attrs)c.setAttribute(k,attrs[k]);parent.appendChild(c);return c;};
  L.dot=function(parent,attrs){return L.el(parent,'circle',attrs);};
  L.reset=function(){L.tok++; if(L.svg) L.svg.innerHTML=L.tpl;
    L.root.querySelectorAll('.chips span').forEach(function(c){c.classList.remove('on');});
    L.root.querySelectorAll('.ctrl button').forEach(function(b){b.disabled=false;});
    L.say(intro); if(L.onReset) L.onReset(); };
  var rb=L.btn('reset'); if(rb) rb.addEventListener('click',L.reset);
  L.say(intro);
  return L;
}
/* Formula parser: "Ca(OH)2" -> {Ca:1,O:2,H:2} */
function parseFormula(f){
  var stack=[{}],i=0;
  function num(){var m=f.slice(i).match(/^\d+/);if(m){i+=m[0].length;return parseInt(m[0]);}return 1;}
  while(i<f.length){var ch=f[i];
    if(ch==='('){stack.push({});i++;}
    else if(ch===')'){i++;var n=num(),top=stack.pop(),cur=stack[stack.length-1];for(var k in top)cur[k]=(cur[k]||0)+top[k]*n;}
    else{var m=f.slice(i).match(/^[A-Z][a-z]?/);i+=m[0].length;var n2=num(),c=stack[stack.length-1];c[m[0]]=(c[m[0]]||0)+n2;}
  }
  return stack[0];
}
/* "H2SO4" -> "H<sub>2</sub>SO<sub>4</sub>" */
function fmt(f){return f.replace(/(\d+)/g,'<sub>$1</sub>');}
/* ---------- Chemistry drawing helpers ---------- */
var ATOMC={C:'#444441',H:'#9c9a92',O:'#e24b4a',N:'#378add',Cl:'#4f9e3a',Br:'#993c1d',S:'#d4a400',F:'#3fae9a'};
/* Structural formula of a carbon chain.
   o = {n, bonds:[order between C1-C2, C2-C3...], fg:'OH'|'Cl'|'Br'|'CHO'|'COOH'|'CO'(ketone on C2)|null}
   returns {svg, formula, w, h} */
function chainSVG(o){
  var n=o.n,bonds=o.bonds||[],fg=o.fg||null,dx=64,x0=60,y=90,parts=[],lines=[];
  var subs=[];for(var i=0;i<n;i++)subs.push([]);
  var used=[];for(i=0;i<n;i++){used[i]=(i>0?bonds[i-1]||1:0)+(i<n-1?bonds[i]||1:0);}
  var last=n-1,extraRight=[];
  if(fg==='OH'||fg==='Cl'||fg==='Br'){used[last]+=1;extraRight=fg==='OH'?['O','H']:[fg];}
  if(fg==='CHO'){used[last]+=3;subs[last].push(['up','O',2]);extraRight=['H'];}
  if(fg==='COOH'){used[last]+=3;subs[last].push(['up','O',2]);extraRight=['O','H'];}
  if(fg==='CO'){used[1]+=2;subs[1].push(['up','O',2]);}
  var H=0,el=[];function T(x,yy,s,c){el.push('<text x="'+x+'" y="'+(yy+6)+'" text-anchor="middle" font-family="Nunito, sans-serif" font-size="18" font-weight="800" fill="'+(c||ATOMC[s]||'#1f2430')+'">'+s+'</text>');}
  function Lb(x1,y1,x2,y2,ord){ord=ord||1;var ddx=x2-x1,ddy=y2-y1,L=Math.sqrt(ddx*ddx+ddy*ddy),px=-ddy/L*4,py=ddx/L*4;
    for(var k=0;k<ord;k++){var off=(k-(ord-1)/2);lines.push('<line x1="'+(x1+px*off*2).toFixed(1)+'" y1="'+(y1+py*off*2).toFixed(1)+'" x2="'+(x2+px*off*2).toFixed(1)+'" y2="'+(y2+py*off*2).toFixed(1)+'" stroke="#5b6272" stroke-width="2"/>');}}
  var leftPad=0;
  for(i=0;i<n;i++){var cx=x0+i*dx;T(cx,y,'C');
    if(i<n-1)Lb(cx+12,y,cx+dx-12,y,bonds[i]||1);
    var free=4-used[i],slots=[];
    var upTaken=subs[i].some(function(s){return s[0]==='up';});
    subs[i].forEach(function(s){if(s[0]==='up'){Lb(cx,y-12,cx,y-38,s[2]);T(cx,y-50,s[1]);}});
    var order;
    if(n===1)order=['left','up','down','right'];
    else if(i===0)order=free>=3?['left','up','down']:free===2?['ul','dl']:['left'];
    else if(i===last&&!extraRight.length)order=free>=3?['right','up','down']:free===2?['ur','dr']:['right'];
    else order=upTaken?['down']:['up','down'];
    for(var k=0;k<free&&k<order.length;k++){var d=order[k];H++;
      if(d==='up'){Lb(cx,y-12,cx,y-38);T(cx,y-50,'H');}if(d==='down'){Lb(cx,y+12,cx,y+38);T(cx,y+50,'H');}
      if(d==='left'){Lb(cx-12,y,cx-38,y);T(cx-50,y,'H');}if(d==='right'){Lb(cx+12,y,cx+38,y);T(cx+50,y,'H');}
      if(d==='ul'){Lb(cx-9,y-9,cx-28,y-28);T(cx-38,y-38,'H');}if(d==='dl'){Lb(cx-9,y+9,cx-28,y+28);T(cx-38,y+38,'H');}
      if(d==='ur'){Lb(cx+9,y-9,cx+28,y-28);T(cx+38,y-38,'H');}if(d==='dr'){Lb(cx+9,y+9,cx+28,y+28);T(cx+38,y+38,'H');}}
  }
  var xr=x0+last*dx;extraRight.forEach(function(s,j){var px=xr+(j+1)*56;Lb(px-44,y,px-12,y);T(px,y,s);if(s==='H')H++;});
  var w=xr+(extraRight.length?extraRight.length*56:0)+80;
  var nO=(fg==='OH'||fg==='CO'||fg==='CHO')?1:fg==='COOH'?2:0;
  var f='C'+(n>1?n:'')+'H'+(H>1?H:'')+(fg==='Cl'?'Cl':fg==='Br'?'Br':'')+(nO?'O'+(nO>1?nO:''):'');
  return {svg:lines.join('')+el.join(''),w:w,h:180,formula:f,H:H};
}
/* Electron-dot structure. spec = {atoms:[[sym,x,y],...], bonds:[[a,b,order],...], lone:[[atom,angleDeg],...]}
   each atom's own electrons share its colour */
function dotSVG(spec){
  var out=[],COL=['#1d6fd6','#d85a30','#2f7d32','#8e6ad8','#a15c00','#c2185b','#0f6e56','#5f5e5a','#b3261e'];
  spec.atoms.forEach(function(a,i){out.push('<text x="'+a[1]+'" y="'+(a[2]+8)+'" text-anchor="middle" font-family="Nunito, sans-serif" font-size="24" font-weight="800" fill="#1f2430">'+a[0]+'</text>');});
  function dot(x,y,c,cross){if(cross)out.push('<g stroke="'+c+'" stroke-width="2.2"><line x1="'+(x-4)+'" y1="'+(y-4)+'" x2="'+(x+4)+'" y2="'+(y+4)+'"/><line x1="'+(x-4)+'" y1="'+(y+4)+'" x2="'+(x+4)+'" y2="'+(y-4)+'"/></g>');else out.push('<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+c+'"/>');}
  spec.bonds.forEach(function(b){var A=spec.atoms[b[0]],B=spec.atoms[b[1]],mx=(A[1]+B[1])/2,my=(A[2]+B[2])/2,dx=B[1]-A[1],dy=B[2]-A[2],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,px=-uy,py=ux;
    for(var k=0;k<b[2];k++){var off=(k-(b[2]-1)/2)*13;dot(mx-ux*6+px*off,my-uy*6+py*off,COL[b[0]%COL.length],b[0]%2===1);dot(mx+ux*6+px*off,my+uy*6+py*off,COL[b[1]%COL.length],b[1]%2===1);}});
  spec.lone.forEach(function(l){var A=spec.atoms[l[0]],r=26,a=l[1]*Math.PI/180,cx=A[1]+Math.cos(a)*r,cy=A[2]+Math.sin(a)*r,px=-Math.sin(a)*6,py=Math.cos(a)*6;
    dot(cx+px,cy+py,COL[l[0]%COL.length],l[0]%2===1);dot(cx-px,cy-py,COL[l[0]%COL.length],l[0]%2===1);});
  return out.join('');
}
/* Line (structural) drawing from a spec {atoms:[[sym,x,y]],bonds:[[a,b,order]]}; autoH adds H to C atoms */
function lineSVG(s,opt){opt=opt||{};var o=[];s.bonds.forEach(function(b){var A=s.atoms[b[0]],B=s.atoms[b[1]],dx=B[1]-A[1],dy=B[2]-A[2],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,px=-uy*5,py=ux*5,ra=A[0]==='•'?3:14,rb=B[0]==='•'?3:14;
  for(var k=0;k<b[2];k++){var off=k-(b[2]-1)/2;o.push('<line x1="'+(A[1]+ux*ra+px*off*2).toFixed(1)+'" y1="'+(A[2]+uy*ra+py*off*2).toFixed(1)+'" x2="'+(B[1]-ux*rb+px*off*2).toFixed(1)+'" y2="'+(B[2]-uy*rb+py*off*2).toFixed(1)+'" stroke="#5b6272" stroke-width="2.2"/>');}});
  var fs=opt.fs||20;s.atoms.forEach(function(a){if(a[0]==='•')return;o.push('<text x="'+a[1]+'" y="'+(a[2]+fs*0.35)+'" text-anchor="middle" font-family="Nunito, sans-serif" font-size="'+fs+'" font-weight="800" fill="'+(ATOMC[a[0]]||'#1f2430')+'">'+a[0]+'</text>');});return o.join('');}
function autoH(s,dist){dist=dist||48;var atoms=s.atoms.slice(),bonds=s.bonds.slice(),n=s.atoms.length;
  for(var i=0;i<n;i++){if(atoms[i][0]!=='C')continue;var used=0,dirs=[];
    bonds.forEach(function(b){if(b[0]===i||b[1]===i){used+=b[2];var j=b[0]===i?b[1]:b[0];dirs.push(Math.atan2(atoms[j][2]-atoms[i][2],atoms[j][1]-atoms[i][1]));}});
    var free=4-used,cands=[];for(var k=0;k<8;k++)cands.push(k*Math.PI/4);
    for(var f=0;f<free;f++){var best=null,bs=-1;cands.forEach(function(c){var m=Math.PI;dirs.forEach(function(d){var df=Math.abs(Math.atan2(Math.sin(c-d),Math.cos(c-d)));if(df<m)m=df;});if(m>bs){bs=m;best=c;}});
      dirs.push(best);var hx=atoms[i][1]+Math.cos(best)*dist,hy=atoms[i][2]+Math.sin(best)*dist;atoms.push(['H',hx,hy]);bonds.push([i,atoms.length-1,1]);}}
  return {atoms:atoms,bonds:bonds};}
function fitChain(svg,g,r,minW){var W=Math.max(minW||560,r.w);svg.setAttribute('viewBox','0 0 '+W+' 180');g.innerHTML='<g transform="translate('+((W-r.w)/2).toFixed(0)+' 0)">'+r.svg+'</g>';}
/* ===== Ray diagram tool: rayTool(rootId, type) type: 'concave-mirror'|'convex-mirror'|'convex-lens'|'concave-lens' ===== */
function rayTool(id,type){
  var root=document.getElementById(id);if(!root)return;
  var mirror=type.indexOf('mirror')>0,conv=type.indexOf('convex')===0;
  var W=760,H=360,AX=180,FP=80,X0=mirror?610:380,HO=50,FCM=10;
  /* signed focal length in px (sign convention, light from left) */
  var f=mirror?(conv?FP:-FP):(conv?FP:-FP);
  var presets=mirror&&!conv?[['At infinity','inf'],['Beyond C',-2.6],['At C',-2],['Between C and F',-1.5],['At F',-1],['Between F and P',-0.55]]:
    !mirror&&conv?[['At infinity','inf'],['Beyond 2F₁',-2.6],['At 2F₁',-2],['Between F₁ and 2F₁',-1.5],['At F₁',-1],['Between F₁ and O',-0.55]]:
    [['At infinity','inf'],['Far away',-3],['Near the '+(mirror?'mirror':'lens'),-0.9]];
  var NS='http://www.w3.org/2000/svg';
  root.innerHTML='<div class="lab-tag">Interactive · move the object and watch the image</div>'+
   '<div class="pick rt-pre"></div>'+
   '<div class="inrow" style="align-items:center"><span style="font-weight:700">Object distance:</span><input type="range" class="rt-u" min="0.3" max="3.3" step="0.05" value="2.6" aria-label="Object distance in focal lengths" style="flex:1;max-width:360px;border:0;padding:0"><b class="rt-ul"></b></div>'+
   '<div style="overflow-x:auto"><svg viewBox="0 0 '+W+' '+H+'" style="min-width:560px;width:100%;font-family:Nunito,sans-serif" role="img" aria-label="Ray diagram"><defs><marker id="'+id+'-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="context-stroke" stroke-width="2"/></marker></defs><g class="rt-g"></g></svg></div>'+
   '<div class="rt-out"></div>';
  var g=root.querySelector('.rt-g'),ur=root.querySelector('.rt-u'),pre=root.querySelector('.rt-pre'),out=root.querySelector('.rt-out'),inf=false,cur=null;
  presets.forEach(function(p){var b=document.createElement('button');b.textContent=p[0];b.onclick=function(){cur=p[0];if(p[1]==='inf'){inf=true;}else{inf=false;ur.value=-p[1];}draw();};pre.appendChild(b);});
  ur.addEventListener('input',function(){inf=false;cur=null;draw();});
  function L(x1,y1,x2,y2,c,dash,arr,w){return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||2.2)+'"'+(dash?' stroke-dasharray="7 6"':'')+(arr?' marker-mid="url(#'+id+'-a)"':'')+'/>';}
  function ray(pts,c,dash){/* polyline with arrow at midpoint of each segment */var s='';for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
      s+='<path d="M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' L'+mx.toFixed(1)+' '+my.toFixed(1)+' L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="2.2"'+(dash?' stroke-dasharray="7 6"':' marker-mid="url(#'+id+'-a)"')+'/>';}return s;}
  function arrowObj(x,top,c,dash){var dir=top<AX?1:-1;return '<line x1="'+x.toFixed(1)+'" y1="'+AX+'" x2="'+x.toFixed(1)+'" y2="'+top.toFixed(1)+'" stroke="'+c+'" stroke-width="4"'+(dash?' stroke-dasharray="6 5"':'')+'/><path d="M'+(x-8).toFixed(1)+' '+(top+10*dir).toFixed(1)+' L'+x.toFixed(1)+' '+top.toFixed(1)+' L'+(x+8).toFixed(1)+' '+(top+10*dir).toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="4"'+(dash?' stroke-dasharray="6 5"':'')+'/>';}
  /* extend a line from point p in direction d to the canvas edge */
  function toEdge(p,d){var ts=[];if(d[0]>0)ts.push((W-6-p[0])/d[0]);if(d[0]<0)ts.push((6-p[0])/d[0]);if(d[1]>0)ts.push((H-6-p[1])/d[1]);if(d[1]<0)ts.push((6-p[1])/d[1]);var t=Math.min.apply(null,ts.filter(function(x){return x>0;}));return [p[0]+d[0]*t,p[1]+d[1]*t];}
  function lbl(x,t,below){return '<circle cx="'+x+'" cy="'+AX+'" r="3.5" fill="#1f2430"/><text x="'+x+'" y="'+(AX+(below?22:-10))+'" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2430">'+t+'</text>';}
  function draw(){
    var s='',u=-(+ur.value)*FP,R='#d7261e',B='#1d6fd6',G='#1b9e4b';
    root.querySelector('.rt-ul').textContent=inf?'at infinity':(+ur.value*FCM).toFixed(1)+' cm  ('+(+ur.value).toFixed(2)+' f)';
    pre.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.textContent===cur);});
    s+=L(6,AX,W-6,AX,'#9aa1ad',false,false,1.5);
    /* optic */
    if(mirror){var c=conv?14:-14;s+='<path d="M'+(X0+c)+' '+(AX-140)+' Q'+(X0-c)+' '+AX+' '+(X0+c)+' '+(AX+140)+'" fill="none" stroke="#1f2430" stroke-width="4"/>';
            var hx='';for(var k=-132;k<=132;k+=14){var t=k/140,xm=X0+c*t*t;hx+='M'+(xm+4)+' '+(AX+k)+' l10 -8 ';}s+='<path d="'+hx+'" stroke="#7a808c" stroke-width="1.5"/>';
      s+=lbl(X0,'P',true);
      var Fx=X0+(conv?FP:-FP),Cx=X0+(conv?2*FP:-2*FP);s+=lbl(Fx,'F',true)+lbl(Cx,'C',true);}
    else{s+=conv?'<path d="M'+X0+' '+(AX-140)+' Q'+(X0+30)+' '+AX+' '+X0+' '+(AX+140)+' Q'+(X0-30)+' '+AX+' '+X0+' '+(AX-140)+'Z" fill="#d6ecfa" stroke="#1f2430" stroke-width="2.5"/>':
      '<path d="M'+(X0-16)+' '+(AX-140)+' L'+(X0+16)+' '+(AX-140)+' Q'+(X0+2)+' '+AX+' '+(X0+16)+' '+(AX+140)+' L'+(X0-16)+' '+(AX+140)+' Q'+(X0-2)+' '+AX+' '+(X0-16)+' '+(AX-140)+'Z" fill="#d6ecfa" stroke="#1f2430" stroke-width="2.5"/>';
      s+=lbl(X0,'O',true)+lbl(X0-FP,'F₁',true)+lbl(X0+FP,'F₂',true)+lbl(X0-2*FP,'2F₁',true)+lbl(X0+2*FP,'2F₂',true);}
    var info={};
    if(inf){/* parallel rays from left */
      [-60,-30,30,60].forEach(function(dy){var y=AX+dy,P0=[6,y],hit=[X0,y];
        if(mirror){var Fp=[X0+f*-1*0+ (conv?FP:-FP),AX];/* focus point */ Fp=[conv?X0+FP:X0-FP,AX];
          s+=ray([P0,hit],R);
          var d=conv?[hit[0]-Fp[0],hit[1]-Fp[1]]:[Fp[0]-hit[0],Fp[1]-hit[1]];var e=toEdge(hit,d);s+=ray([hit,e],B);
          if(conv)s+=L(hit[0],hit[1],Fp[0],Fp[1],B,true);}
        else{var Fq=conv?[X0+FP,AX]:[X0-FP,AX];s+=ray([P0,hit],R);
          var d2=conv?[Fq[0]-hit[0],Fq[1]-hit[1]]:[hit[0]-Fq[0],hit[1]-Fq[1]];s+=ray([hit,toEdge(hit,d2)],B);if(!conv)s+=L(hit[0],hit[1],Fq[0],Fq[1],B,true);}});
      var fx=mirror?(conv?X0+FP:X0-FP):(conv?X0+FP:X0-FP);s+='<circle cx="'+fx+'" cy="'+AX+'" r="7" fill="'+G+'"/>';
      info={pos:'At the focus '+(mirror?'F':(conv?'F₂':'F₁'))+(conv&&mirror?', behind the mirror':(!conv&&!mirror?' (same side as object)':'')),size:'Highly diminished, point-sized',nat:(mirror?!conv:conv)?'Real and inverted':'Virtual and erect',u:'∞',v:(mirror?(conv?'+':'−'):(conv?'+':'−'))+FCM+' cm',m:'≈ 0'};
    }else{
      var xo=X0+u,yo=AX-HO,v,m,top=[xo,yo];
      if(mirror){var den=1/f-1/u;v=Math.abs(den)<1e-9?Infinity:1/den;m=-v/u;}else{var den2=1/f+1/u;v=Math.abs(den2)<1e-9?Infinity:1/den2;m=v/u;}
      s+=arrowObj(xo,yo,'#1f2430')+'<text x="'+xo+'" y="'+(yo-12)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#1f2430">Object</text>';
      var hit1=[X0,yo];s+=ray([top,hit1],R);
      if(mirror){var Fp2=[conv?X0+FP:X0-FP,AX];var d1=conv?[hit1[0]-Fp2[0],hit1[1]-Fp2[1]]:[Fp2[0]-hit1[0],Fp2[1]-hit1[1]];s+=ray([hit1,toEdge(hit1,d1)],R);
        var P=[X0,AX];s+=ray([top,P],B);var d2b=[-(P[0]-top[0]),P[1]-top[1]];s+=ray([P,toEdge(P,d2b)],B);
        if(isFinite(v)&&v>0){var xi=X0+v,yi=AX-m*HO;s+=L(hit1[0],hit1[1],xi,yi,R,true)+L(P[0],P[1],xi,yi,B,true);}
      }else{var Fq2=conv?[X0+FP,AX]:[X0-FP,AX];var dd=conv?[Fq2[0]-hit1[0],Fq2[1]-hit1[1]]:[hit1[0]-Fq2[0],hit1[1]-Fq2[1]];s+=ray([hit1,toEdge(hit1,dd)],R);
        var O=[X0,AX];s+=ray([top,O],B);s+=ray([O,toEdge(O,[O[0]-top[0],O[1]-top[1]])],B);
        if(isFinite(v)&&v<0){var xi2=X0+v,yi2=AX-m*HO;s+=L(hit1[0],hit1[1],xi2,yi2,R,true)+L(O[0],O[1],xi2,yi2,B,true);}else if(!conv){s+=L(hit1[0],hit1[1],Fq2[0],Fq2[1],R,true);}}
      if(isFinite(v)&&Math.abs(v)<4000){var xI=X0+v,yI=AX-m*HO,real=mirror?v<0:v>0;
        if(xI>0&&xI<W&&yI>-200&&yI<H+200){s+=arrowObj(xI,Math.max(8,Math.min(H-8,yI)),G,!real)+'<text x="'+xI+'" y="'+(m<0?Math.min(H-4,yI+26):Math.max(16,yI-12))+'" text-anchor="middle" font-size="14" font-weight="800" fill="'+G+'">Image</text>';}
        else s+='<text x="'+(mirror?20:W-20)+'" y="40" text-anchor="'+(mirror?'start':'end')+'" font-size="14" font-weight="800" fill="'+G+'">Image is far away, outside this diagram</text>';}
      var um=u/FP*FCM,vm=v/FP*FCM,real2=mirror?v<0:v>0;
      if(!isFinite(v)||Math.abs(v)>4000){info={pos:'At infinity',size:'Highly enlarged',nat:'Real and inverted (rays come out parallel)',u:um.toFixed(1)+' cm',v:'∞',m:'∞'};}
      else{var am=Math.abs(m);info={pos:posText(v,real2),size:am>1.03?'Enlarged ('+am.toFixed(2)+'×)':am<0.97?'Diminished ('+am.toFixed(2)+'×)':'Same size',nat:real2?'Real and inverted':'Virtual and erect',u:um.toFixed(1)+' cm',v:(vm>0?'+':'')+vm.toFixed(1)+' cm',m:(m>0?'+':'')+m.toFixed(2)};}
    }
    g.innerHTML=s;
    out.innerHTML='<table class="rt-t"><tr><th>Image position</th><td>'+info.pos+'</td></tr><tr><th>Size</th><td>'+info.size+'</td></tr><tr><th>Nature</th><td><b>'+info.nat+'</b></td></tr>'+
      '<tr><th>Numbers (f = '+(f>0?'+':'−')+FCM+' cm)</th><td>u = '+info.u+(info.u==='∞'?'':'')+', v = '+info.v+', m = '+info.m+'</td></tr></table>'+
      '<p style="font-size:14px;color:#5b6272;margin:6px 0 0"><span style="color:#d7261e">■</span> ray parallel to the axis &nbsp; <span style="color:#1d6fd6">■</span> ray through the '+(mirror?'pole P':'optical centre O')+' &nbsp; dashed lines = rays extended backwards (virtual)</p>';
  }
  function posText(v,real){var a=Math.abs(v)/FP;function zone(){if(Math.abs(a-1)<.03)return 'At '+(mirror?'F':'F');if(Math.abs(a-2)<.04)return mirror?'At C':(v>0?'At 2F₂':'At 2F₁');
      if(a<1)return mirror?'Between P and F':'Between O and F';if(a<2)return mirror?'Between F and C':(v>0?'Between F₂ and 2F₂':'Between F₁ and 2F₁');return mirror?'Beyond C':(v>0?'Beyond 2F₂':'Beyond 2F₁');}
    var z=zone();if(mirror)return z+(v>0?' (behind the mirror)':' (in front of the mirror)');return z+(v>0?' (other side of the lens)':' (same side as the object)');}
  draw();
}
/* ===== Schematic eye with rays. o={lens:0..1 thickness, src:'far'|'near', focusX:number(where rays meet), corr:null|'concave'|'convex', labels:bool} returns svg string (viewBox 0 0 700 340) ===== */
function eyeSVG(o){
  var cy=170,CX=430,RR=120,LX=345,RET=545,s='';
  s+='<circle cx="'+CX+'" cy="'+cy+'" r="'+RR+'" fill="#fbfbf8" stroke="#5f5e5a" stroke-width="3"/>';
  s+='<path d="M502 84 A112 112 0 0 1 502 256" fill="none" stroke="#d4537e" stroke-width="7" opacity=".7"/>';
  s+='<path d="M'+(CX-RR+12)+' '+(cy-62)+' Q'+(CX-RR-34)+' '+cy+' '+(CX-RR+12)+' '+(cy+62)+'" fill="#e3f1fb" stroke="#378add" stroke-width="2.5"/>';
  s+='<rect x="'+(LX-4)+'" y="'+(cy-78)+'" width="8" height="40" fill="#5b3a29"/><rect x="'+(LX-4)+'" y="'+(cy+38)+'" width="8" height="40" fill="#5b3a29"/>';
  var rx=9+11*o.lens;s+='<ellipse cx="'+LX+'" cy="'+cy+'" rx="'+rx.toFixed(1)+'" ry="38" fill="#cfe6fb" stroke="#1d6fd6" stroke-width="2.5"/>';
  s+='<path d="M'+(LX)+' '+(cy-78)+' L'+(LX)+' '+(cy-110)+' M'+LX+' '+(cy+78)+' L'+LX+' '+(cy+110)+'" stroke="#c97b63" stroke-width="7"/>';
  s+='<path d="M'+(CX+RR-6)+' '+(cy-14)+' L'+(CX+RR+70)+' '+(cy-22)+' L'+(CX+RR+70)+' '+(cy+22)+' L'+(CX+RR-6)+' '+(cy+14)+'" fill="#f4c49c" stroke="#a8673d" stroke-width="2"/>';
  var C='#d7261e',D=[-30,0,30],ret=542,fx=o.focusX,ys;
  function seg(x1,y1,x2,y2,dash){return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+C+'" stroke-width="2"'+(dash?' stroke-dasharray="5 5"':'')+'/>';}
  var srcX=o.src==='far'?20:(o.srcX||150),inY={};
  if(o.corr){var KX=250;s+=o.corr==='concave'?'<path d="M'+(KX-10)+' '+(cy-70)+' L'+(KX+10)+' '+(cy-70)+' Q'+(KX+1)+' '+cy+' '+(KX+10)+' '+(cy+70)+' L'+(KX-10)+' '+(cy+70)+' Q'+(KX-1)+' '+cy+' '+(KX-10)+' '+(cy-70)+'Z" fill="#e6f4ea" stroke="#1b9e4b" stroke-width="2.5"/>':
      '<path d="M'+KX+' '+(cy-70)+' Q'+(KX+20)+' '+cy+' '+KX+' '+(cy+70)+' Q'+(KX-20)+' '+cy+' '+KX+' '+(cy-70)+'Z" fill="#e6f4ea" stroke="#1b9e4b" stroke-width="2.5"/>';}
  D.forEach(function(d){var y0=cy+d,yl;
    if(o.src==='far'){if(o.corr){s+=seg(srcX,y0,250,y0);yl=cy+d*(o.corr==='concave'?1.35:0.7);s+=seg(250,y0,LX,yl);}else{yl=y0;s+=seg(srcX,y0,LX,yl);}}
    else{var yk=cy+d*(250-srcX)/(LX-srcX);if(o.corr){s+=seg(srcX,cy,250,yk);yl=cy+d*(o.corr==='convex'?0.95:1.1);s+=seg(250,yk,LX,yl);}else{yl=y0;s+=seg(srcX,cy,LX,yl);}}
    if(fx<=ret){s+=seg(LX,yl,fx,cy);var k=(ret-fx)/(fx-LX);s+=seg(fx,cy,ret,cy-(yl-cy)*k);}
    else{var yr=yl+(cy-yl)*(ret-LX)/(fx-LX);s+=seg(LX,yl,ret,yr);s+=seg(ret,yr,fx,cy,true);}});
  if(o.src==='near')s+='<circle cx="'+srcX+'" cy="'+cy+'" r="6" fill="#1f2430"/>';
  var sharp=Math.abs(fx-542)<4;s+='<circle cx="'+(fx<=ret?fx:fx)+'" cy="'+cy+'" r="5" fill="'+(sharp?'#1b9e4b':'#e8862a')+'"/>';
  if(o.labels!==false){s+='<g font-family="Nunito, sans-serif" font-size="13" fill="#5b6272"><text x="'+(CX-RR-8)+'" y="'+(cy-98)+'" text-anchor="end">cornea</text><text x="'+LX+'" y="'+(cy-118)+'" text-anchor="middle">ciliary muscle</text><text x="'+LX+'" y="'+(cy+132)+'" text-anchor="middle">eye lens</text><text x="'+(RET+6)+'" y="'+(cy-100)+'">retina</text><text x="'+(CX+RR+72)+'" y="'+(cy+40)+'" text-anchor="end">optic nerve</text>'+(o.corr?'<text x="250" y="'+(cy+90)+'" text-anchor="middle" fill="#1b9e4b" font-weight="800">'+(o.corr==='concave'?'concave lens':'convex lens')+'</text>':'')+'</g>';}
  return s;}
/* vector Snell: d unit incident, n unit normal (any orientation), eta=n1/n2 -> refracted unit vector or null (TIR) */
function snellV(d,n,eta){var c=-(n[0]*d[0]+n[1]*d[1]);if(c<0){n=[-n[0],-n[1]];c=-c;}var k=1-eta*eta*(1-c*c);if(k<0)return null;var a=eta*c-Math.sqrt(k);return [eta*d[0]+a*n[0],eta*d[1]+a*n[1]];}
function segHit(p,d,a,b){/* ray p+t d with segment a-b, returns [t,point] */var ex=b[0]-a[0],ey=b[1]-a[1],den=d[0]*ey-d[1]*ex;if(Math.abs(den)<1e-9)return null;var t=((a[0]-p[0])*ey-(a[1]-p[1])*ex)/den,u=((a[0]-p[0])*d[1]-(a[1]-p[1])*d[0])/den;if(t>1e-6&&u>=0&&u<=1)return [t,[p[0]+t*d[0],p[1]+t*d[1]]];return null;}
/* trace a ray through a triangular prism (A apex,B,C) entering face AB at point E with incidence angle i (deg). returns {E,F,d0,d1,d2,r1,r2,e} */
function prismTrace(A,B,C,fracE,iDeg,n){var E=[A[0]+(B[0]-A[0])*fracE,A[1]+(B[1]-A[1])*fracE],ab=[B[0]-A[0],B[1]-A[1]],L=Math.hypot(ab[0],ab[1]),nO=[-ab[1]/L,ab[0]/L];
  var cen=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];if((cen[0]-E[0])*nO[0]+(cen[1]-E[1])*nO[1]>0)nO=[-nO[0],-nO[1]];/* outward */
  var i=iDeg*Math.PI/180,inw=[-nO[0],-nO[1]],ca=Math.cos(i),sa=Math.sin(i);/* rotate inward normal towards apex side so ray goes up-right then bends to base */
  var d0=[inw[0]*ca+inw[1]*sa,-inw[0]*sa+inw[1]*ca];if(d0[1]<inw[1]){d0=[inw[0]*ca-inw[1]*sa,inw[0]*sa+inw[1]*ca];}
  /* we want incoming ray travelling slightly upward-right: choose rotation giving smaller y-component (upward) */
  var dA=[inw[0]*ca+inw[1]*sa,-inw[0]*sa+inw[1]*ca],dB=[inw[0]*ca-inw[1]*sa,inw[0]*sa+inw[1]*ca];d0=dA[1]<dB[1]?dA:dB;
  var d1=snellV(d0,nO,1/n);var h=segHit(E,d1,A,C);if(!h)return null;var F=h[1],ac=[C[0]-A[0],C[1]-A[1]],L2=Math.hypot(ac[0],ac[1]),n2=[-ac[1]/L2,ac[0]/L2];
  var d2=snellV(d1,n2,n);var ang=function(u,v){return Math.acos(Math.min(1,Math.abs(u[0]*v[0]+u[1]*v[1])))*180/Math.PI;};
  return {E:E,F:F,d0:d0,d1:d1,d2:d2,nAB:nO,nAC:n2,r1:ang(d1,nO),r2:ang(d1,n2),e:d2?ang(d2,n2):null};}
/* ===== Circuit symbols (NCERT style). All return SVG strings. Horizontal components centred at (x,y). ===== */
var CK={w:'#1f2430'};
function cWire(pts,c){return '<polyline points="'+pts.map(function(p){return p.join(',');}).join(' ')+'" fill="none" stroke="'+(c||CK.w)+'" stroke-width="2.5" stroke-linejoin="round"/>';}
function cCell(x,y,n,lab){/* n cells side by side, + on left long plate */var s='',w=22*n;for(var i=0;i<n;i++){var cx=x-w/2+11+i*22;s+='<line x1="'+(cx-5)+'" y1="'+(y-18)+'" x2="'+(cx-5)+'" y2="'+(y+18)+'" stroke="'+CK.w+'" stroke-width="2.5"/><line x1="'+(cx+5)+'" y1="'+(y-9)+'" x2="'+(cx+5)+'" y2="'+(y+9)+'" stroke="'+CK.w+'" stroke-width="5"/>';if(i)s+='<line x1="'+(cx-17)+'" y1="'+y+'" x2="'+(cx-5)+'" y2="'+y+'" stroke="'+CK.w+'" stroke-width="2.5" stroke-dasharray="'+(n>1?'0':'0')+'"/>';}
  s+='<text x="'+(x-w/2-2)+'" y="'+(y-22)+'" font-size="14" font-weight="800" text-anchor="middle">+</text><text x="'+(x+w/2+2)+'" y="'+(y-22)+'" font-size="16" font-weight="800" text-anchor="middle">−</text>';if(lab)s+='<text x="'+x+'" y="'+(y+36)+'" text-anchor="middle" font-size="14" font-weight="800">'+lab+'</text>';return {svg:s,l:x-w/2+6,r:x+w/2-6};}
function cRes(x,y,lab,vert,col){var p=[],L=50;for(var i=0;i<=8;i++){var t=-L/2+i*L/8,o=(i===0||i===8)?0:(i%2?9:-9);p.push(vert?[x+o,y+t]:[x+t,y+o]);}
  var s='<polyline points="'+p.map(function(q){return q.join(',');}).join(' ')+'" fill="none" stroke="'+(col||CK.w)+'" stroke-width="2.5" stroke-linejoin="round"/>';
  if(lab)s+=vert?'<text x="'+(x+16)+'" y="'+(y+5)+'" font-size="14" font-weight="800">'+lab+'</text>':'<text x="'+x+'" y="'+(y-16)+'" text-anchor="middle" font-size="14" font-weight="800">'+lab+'</text>';return {svg:s,l:vert?y-L/2:x-L/2,r:vert?y+L/2:x+L/2};}
function cMeter(x,y,t,read){var s='<circle cx="'+x+'" cy="'+y+'" r="16" fill="#fff" stroke="'+CK.w+'" stroke-width="2.5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="15" font-weight="800">'+t+'</text>';
  s+='<text x="'+(x-4)+'" y="'+(y+16)+'" font-size="9" text-anchor="end">+</text>';if(read)s+='<text x="'+x+'" y="'+(y+36)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#1d6fd6">'+read+'</text>';return {svg:s,l:x-16,r:x+16};}
function cKey(x,y,closed){var s='<circle cx="'+(x-14)+'" cy="'+y+'" r="3.5" fill="'+CK.w+'"/><circle cx="'+(x+14)+'" cy="'+y+'" r="3.5" fill="'+CK.w+'"/>';
  s+=closed?'<line x1="'+(x-14)+'" y1="'+y+'" x2="'+(x+14)+'" y2="'+y+'" stroke="'+CK.w+'" stroke-width="2.5"/><text x="'+x+'" y="'+(y-10)+'" text-anchor="middle" font-size="16" font-weight="800">•</text>':'<text x="'+x+'" y="'+(y-8)+'" text-anchor="middle" font-size="16" font-weight="800">( )</text>';
  return {svg:s,l:x-14,r:x+14};}
function cBulb(x,y,glow){var s=(glow?'<circle cx="'+x+'" cy="'+y+'" r="'+(16+10*glow)+'" fill="#fcde5a" opacity="'+(0.25+0.5*glow)+'"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="14" fill="#fff" stroke="'+CK.w+'" stroke-width="2.5"/><line x1="'+(x-10)+'" y1="'+(y-10)+'" x2="'+(x+10)+'" y2="'+(y+10)+'" stroke="'+CK.w+'" stroke-width="2"/><line x1="'+(x-10)+'" y1="'+(y+10)+'" x2="'+(x+10)+'" y2="'+(y-10)+'" stroke="'+CK.w+'" stroke-width="2"/>';return {svg:s,l:x-14,r:x+14};}
/* ===== Magnetic field helpers. poles: [[x,y,q]] (q>0 north). B at point (2D, 1/r^2) ===== */
function magB(poles,x,y){var bx=0,by=0;poles.forEach(function(p){var dx=x-p[0],dy=y-p[1],r2=dx*dx+dy*dy+1,r=Math.sqrt(r2);bx+=p[2]*dx/(r2*r);by+=p[2]*dy/(r2*r);});return [bx,by];}
function fieldLines(poles,starts,W,H,stopR){var out='';starts.forEach(function(st){var x=st[0],y=st[1],pts=[[x,y]];
  for(var i=0;i<900;i++){var b=magB(poles,x,y),m=Math.hypot(b[0],b[1]);if(m===0)break;x+=b[0]/m*3;y+=b[1]/m*3;pts.push([x,y]);
    if(x<-50||x>W+50||y<-50||y>H+50)break;var hit=poles.some(function(p){return p[2]<0&&Math.hypot(x-p[0],y-p[1])<(stopR||6);});if(hit)break;}
  var d='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L');out+='<path d="'+d+'" fill="none" stroke="#5f5e5a" stroke-width="1.6"/>';
  var mid=pts[Math.floor(pts.length/2)],nx=pts[Math.min(pts.length-1,Math.floor(pts.length/2)+2)];if(mid&&nx){var a=Math.atan2(nx[1]-mid[1],nx[0]-mid[0])*180/Math.PI;out+='<path d="M-6 -5 L4 0 L-6 5" fill="none" stroke="#d7261e" stroke-width="2.2" transform="translate('+mid[0].toFixed(1)+' '+mid[1].toFixed(1)+') rotate('+a.toFixed(1)+')"/>';}});return out;}
function compass(x,y,ang,r){r=r||16;return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle r="'+r+'" fill="#fff" stroke="#1f2430" stroke-width="2"/><g transform="rotate('+ang.toFixed(1)+')"><path d="M'+(r-3)+' 0 L0 -4 L0 4 Z" fill="#d7261e"/><path d="M-'+(r-3)+' 0 L0 -4 L0 4 Z" fill="#1d6fd6"/></g><circle r="2" fill="#1f2430"/></g>';}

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

