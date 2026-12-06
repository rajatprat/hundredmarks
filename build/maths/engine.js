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
