/* Hundred Marks – political science helpers. Everything responds to the student; nothing moves on its own. */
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

/* Sorting game. sortGame(id, cats, items): cats = [[key,label,color]], items = [[text,key,why]].
   Tap a card, then tap a box. Wrong choices explain why; no drag needed (works on phones). */
function sortGame(id,cats,items){
  var root=$(id),sel=null,done=0,tries=0,order=items.map(function(_,i){return i;});
  for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=order[i];order[i]=order[j];order[j]=t;}
  root.innerHTML='<div class="sg-pool"></div><div class="sg-cats"></div><div class="obs sg-fb" aria-live="polite">Tap a card, then tap the box it belongs to.</div><div class="inrow"><button class="tbtn sg-reset" type="button">Start again</button></div>';
  var pool=root.querySelector('.sg-pool'),cw=root.querySelector('.sg-cats'),fb=root.querySelector('.sg-fb');
  order.forEach(function(i){var b=document.createElement('button');b.type='button';b.className='sg-card';b.textContent=items[i][0];b.dataset.i=i;
    b.onclick=function(){if(b.classList.contains('placed'))return;pool.querySelectorAll('.sg-card').forEach(function(x){x.classList.remove('on');});b.classList.add('on');sel=i;fb.innerHTML='Now tap the box where “'+items[i][0]+'” belongs.';};pool.appendChild(b);});
  cats.forEach(function(c){var d=document.createElement('div');d.className='sg-box';d.style.borderColor=c[2]||'#94a3b8';d.innerHTML='<div class="sg-h" style="background:'+(c[2]||'#94a3b8')+'">'+c[1]+'</div><div class="sg-in"></div>';
    d.onclick=function(){if(sel===null){fb.innerHTML='First tap a card.';return;}var it=items[sel];tries++;
      if(it[1]===c[0]){var card=pool.querySelector('[data-i="'+sel+'"]');card.classList.remove('on');card.classList.add('placed');card.tabIndex=-1;card.setAttribute('aria-disabled','true');d.querySelector('.sg-in').appendChild(card);done++;
        fb.innerHTML='<span class="ok">Correct.</span> '+(it[2]||'')+(done===items.length?'<br><b>All '+done+' sorted in '+tries+' tries'+(tries===done?' — perfect!':'.')+'</b>':'');sel=null;}
      else{var right=cats.filter(function(x){return x[0]===it[1];})[0];fb.innerHTML='<span class="bad">Not quite.</span> Think again: '+(it[3]||('this one does not belong to “'+c[1]+'”.'));}};cw.appendChild(d);});
  root.querySelector('.sg-reset').onclick=function(){sortGame(id,cats,items);};
}
/* Clickable timeline. timeline(id, events): events = [[year,title,text,tone]] tone: 'bad'|'good'|'' */
function timeline(id,ev){
  var root=$(id);root.innerHTML='<div class="tl-row"></div><div class="obs tl-txt" aria-live="polite"></div>';
  var row=root.querySelector('.tl-row'),tx=root.querySelector('.tl-txt');
  ev.forEach(function(e,i){var b=document.createElement('button');b.type='button';b.className='tl-dot'+(e[3]?' '+e[3]:'');b.innerHTML='<b>'+e[0]+'</b><span>'+e[1]+'</span>';
    b.onclick=function(){row.querySelectorAll('.tl-dot').forEach(function(x){x.classList.remove('on');});b.classList.add('on');tx.innerHTML='<b>'+e[0]+': '+e[1]+'</b><br>'+e[2]+(i<ev.length-1?'<br><small>Tap the next event to continue.</small>':'');};row.appendChild(b);});
  row.firstChild.click();
}
/* Horizontal 100% bar. bar100(parts,label): parts = [[label,percent,color]] */
function bar100(parts,label){var s='<div class="b100" role="img" aria-label="'+label+'">';
  parts.forEach(function(p){s+='<div style="width:'+p[1]+'%;background:'+p[2]+'" title="'+p[0]+': '+p[1]+'%"><span>'+(p[1]>=8?p[1]+'%':'')+'</span></div>';});
  s+='</div><div class="b100-key">'+parts.map(function(p){return '<span><i style="background:'+p[2]+'"></i>'+p[0]+' '+p[1]+'%</span>';}).join('')+'</div>';return s;}
/* mapTool: tappable SVG map. M={w,h,p:[x0,y1,kx,ky],s:{name:[d,cx,cy]}}
 o: fill{name:col}, ghost[names], base, labels[[name|[lon,lat],text,dx,dy,col,size]], info{name:html}, legend[[col,txt]], hint, note, aria */
function mapLL(M,lon,lat){return[(lon-M.p[0])*M.p[2],(M.p[1]-lat)*M.p[3]];}
function mapTool(id,M,o){
 o=o||{};var fill=o.fill||{},ghost=o.ghost||[],info=o.info||{},NS='http://www.w3.org/2000/svg';
 var svg='<svg viewBox="0 0 '+M.w+' '+M.h+'" class="mapsvg" role="img" aria-label="'+(o.aria||'Map')+'">';
 Object.keys(M.s).forEach(function(n){var g=ghost.indexOf(n)>=0;var f=fill[n]||(g?'#f1f5f9':(o.base||'#dfe7f1'));
  svg+='<path d="'+M.s[n][0]+'" fill="'+f+'" stroke="'+(g?'#cbd5e1':'#94a3b8')+'" stroke-width="'+(o.sw||0.7)+'" data-n="'+n+'"'+(g?' data-g="1"':'')+'/>';});
 (o.labels||[]).forEach(function(L){var c=typeof L[0]==='string'?M.s[L[0]].slice(1):mapLL(M,L[0][0],L[0][1]);var dx=L[2]||0,dy=L[3]||0,tx=c[0]+dx,ty=c[1]+dy,sz=L[5]||(M.w/30);
  if(dx||dy)svg+='<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+tx+'" y2="'+ty+'" stroke="#334155" stroke-width="'+(M.w/450)+'"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+(M.w/220)+'" fill="#334155"/>';
  var yy=ty+(dy<0?-sz*0.35:(dy>0?sz*0.95:sz*0.35));
  svg+='<text x="'+tx+'" y="'+yy+'" text-anchor="'+(dx<0&&!dy?'end':(dx>0&&!dy?'start':'middle'))+'" font-size="'+sz+'" font-weight="800" fill="'+(L[4]||'#0f172a')+'" stroke="#fff" stroke-width="'+(sz/4)+'" paint-order="stroke" pointer-events="none">'+L[1]+'</text>';});
 svg+='</svg>';
 var el=$(id),h=svg;
 if(o.legend)h+='<div class="map-key">'+o.legend.map(function(l){return '<span><i style="background:'+l[0]+'"></i>'+l[1]+'</span>';}).join('')+'</div>';
 h+='<div class="obs" aria-live="polite" style="line-height:1.7">'+(o.hint||'Tap a place on the map.')+'</div>';
 if(o.note)h+='<p class="map-note">'+o.note+'</p>';
 el.innerHTML=h;var ob=el.querySelector('.obs'),last=null;
 el.querySelectorAll('path').forEach(function(p){if(p.dataset.g&&!info[p.dataset.n])return;p.style.cursor='pointer';
  p.addEventListener('click',function(){if(last)last.style.filter='';p.style.filter='brightness(0.82)';last=p;var n=p.dataset.n;ob.innerHTML='<b>'+n+'</b>'+(info[n]?'<br>'+info[n]:'');});});
}
