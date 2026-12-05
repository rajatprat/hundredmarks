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
