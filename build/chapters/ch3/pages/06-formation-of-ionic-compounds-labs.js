(function(){
var EL={Na:[2,8,1],Mg:[2,8,2],Cl:[2,8,7],O:[2,6]};
var C={Na:'#8e6ad8',Mg:'#8f8d86',Cl:'#4f9e3a',O:'#e24b4a'};
var CASES={
 'NaCl':{atoms:[['Na',180],['Cl',460]],moves:[[0,1]],res:'Na⁺ (2,8) and Cl⁻ (2,8,8). Sodium gave 1 electron to chlorine. Both now have full outer shells.'},
 'MgCl₂':{atoms:[['Cl',110],['Mg',320],['Cl',530]],moves:[[1,0],[1,2]],res:'Mg²⁺ (2,8) and 2 Cl⁻ (2,8,8). Magnesium gave one electron to each chlorine atom.'},
 'Na₂O':{atoms:[['Na',110],['O',320],['Na',530]],moves:[[0,1],[2,1]],res:'2 Na⁺ (2,8) and O²⁻ (2,8). Each sodium gave 1 electron to oxygen.'},
 'MgO':{atoms:[['Mg',180],['O',460]],moves:[[0,1],[0,1]],res:'Mg²⁺ (2,8) and O²⁻ (2,8). Magnesium gave both its outer electrons to oxygen.'}};
var R=[16,32,50,68],cur='NaCl',anim=0,state;
var A=document.getElementById('et-atoms'),E=document.getElementById('et-e'),LB=document.getElementById('et-lbl'),msg=document.getElementById('et-msg'),pk=document.getElementById('et-pick');
function el(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e;}
function draw(){anim++;A.innerHTML='';E.innerHTML='';LB.innerHTML='';var cs=CASES[cur];state={atoms:[]};
  cs.atoms.forEach(function(a,i){var sym=a[0],x=a[1],y=140,cfg=EL[sym],n=cfg.length;
    for(var s=1;s<=n;s++)el(A,'circle',{cx:x,cy:y,r:R[s],fill:'none',stroke:'#c9ced8','stroke-width':1.2});
    el(A,'circle',{cx:x,cy:y,r:R[0],fill:C[sym]});var t=el(A,'text',{x:x,y:y+5,'text-anchor':'middle','font-family':'Nunito, sans-serif','font-size':13,'font-weight':800,fill:'#fff'});t.textContent=sym;
    var outer=[],slots=[];
    cfg.forEach(function(cnt,s){var tot=s===0?2:8,rr=R[s+1];
      for(var k=0;k<tot;k++){var ang=-Math.PI/2+k*2*Math.PI/tot,px=x+rr*Math.cos(ang),py=y+rr*Math.sin(ang);
        if(k<cnt){var d=el(E,'circle',{cx:px.toFixed(1),cy:py.toFixed(1),r:4.5,fill:s===n-1?C[sym]:'#5b6272',stroke:'#fff','stroke-width':1});if(s===n-1)outer.push(d);}
        else if(s===n-1)slots.push([px,py]);}});
    var lab=el(LB,'text',{x:x,y:262,'font-size':16,'font-weight':800,fill:'#1f2430'});lab.textContent=sym+' ('+cfg.join(',')+')';
    var ch=el(LB,'text',{x:x,y:284,'font-size':14,'font-weight':800,fill:'#5b6272'});ch.textContent='neutral atom';
    state.atoms.push({sym:sym,x:x,outer:outer,slots:slots,lab:lab,ch:ch,cfg:cfg.slice()});});
  pk.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.k===cur);});
  msg.innerHTML='Forming <b>'+cur+'</b>. Coloured dots are the <b>outer electrons</b>. Click <b>Transfer the electrons</b>.';document.getElementById('et-go').disabled=false;}
Object.keys(CASES).forEach(function(k){var b=document.createElement('button');b.dataset.k=k;b.textContent=k;b.onclick=function(){cur=k;draw();};pk.appendChild(b);});
document.getElementById('et-go').onclick=function(){var my=anim,cs=CASES[cur];this.disabled=true;var i=0;
  function next(){if(my!==anim)return;if(i>=cs.moves.length){finish();return;}var mv=cs.moves[i++],from=state.atoms[mv[0]],to=state.atoms[mv[1]];
    var e=from.outer.pop(),slot=to.slots.shift(),x0=+e.getAttribute('cx'),y0=+e.getAttribute('cy'),t0=performance.now();
    (function f(n){if(my!==anim)return;var t=Math.min(1,(n-t0)/1100),u=ease(t);e.setAttribute('cx',(x0+(slot[0]-x0)*u).toFixed(1));e.setAttribute('cy',(y0+(slot[1]-y0)*u-60*Math.sin(Math.PI*t)).toFixed(1));
      if(t<1)requestAnimationFrame(f);else{e.setAttribute('fill','#f2a623');from.cfg[from.cfg.length-1]--;to.cfg[to.cfg.length-1]++;next();}})(t0);}
  function finish(){state.atoms.forEach(function(a){var c=a.cfg.slice();if(c[c.length-1]===0)c.pop();var q=EL[a.sym].reduce(function(s,v){return s+v;},0)-c.reduce(function(s,v){return s+v;},0);
    var sign=q>0?(q>1?q+'+':'+'):(q<0?(-q>1?(-q)+'−':'−'):'');var sup=sign.replace(/2/g,'²').replace(/\+/g,'⁺').replace(/−/g,'⁻');a.lab.textContent=a.sym+sup+' ('+c.join(',')+')';
    a.ch.textContent=q>0?'cation (lost '+q+' e⁻)':'anion (gained '+(-q)+' e⁻)';a.ch.setAttribute('fill',q>0?'#b3261e':'#1d6fd6');
    if(q>0){var outerShell=A.querySelectorAll('circle');}});
    msg.innerHTML='<b>Done!</b> '+CASES[cur].res+' The oppositely charged ions attract each other: an <b>ionic bond</b>. (Orange dots are the transferred electrons.)';}
  next();};
document.getElementById('et-reset').onclick=draw;draw();
})();
