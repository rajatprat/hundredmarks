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
