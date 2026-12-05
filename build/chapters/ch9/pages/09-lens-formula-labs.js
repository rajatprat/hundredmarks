(function(){
var k=1;
document.querySelectorAll('#lc-k button').forEach(function(b){b.onclick=function(){k=+b.dataset.k;document.querySelectorAll('#lc-k button').forEach(function(x){x.classList.toggle('on',x===b);});};});
function r(x){return Math.round(x*100)/100;}
function sg(x){return (x>0?'+':'−')+r(Math.abs(x));}
function d4(x){return (x>=0?'+':'−')+(Math.abs(x)).toFixed(4);}
document.getElementById('lc-go').onclick=function(){var U=parseFloat(document.getElementById('lc-u').value),F=parseFloat(document.getElementById('lc-f').value),H=parseFloat(document.getElementById('lc-h').value),e=document.getElementById('lc-e'),o=document.getElementById('lc-o');
  if(!(U>0)||!(F>0)){e.textContent='Enter positive numbers for both distances. The calculator adds the signs for you.';o.innerHTML='';return;}e.textContent='';
  var u=-U,f=k*F,h=isNaN(H)?null:H,s='';
  s+='<b>Step 1: signs.</b> u = '+sg(u)+' cm, f = '+sg(f)+' cm ('+(k>0?'convex lens':'concave lens')+')'+(h!==null?', h = +'+r(h)+' cm':'')+'.<br>';
  var inv=1/f+1/u;
  if(Math.abs(inv)<1e-12){o.innerHTML=s+'<b>Step 2:</b> 1/v = 1/f + 1/u = 0, so v is <b>infinity</b>: the object is at F₁ and the refracted rays come out parallel.';return;}
  var v=1/inv,m=v/u;
  s+='<b>Step 2: lens formula.</b> 1/v = 1/f + 1/u = '+d4(1/f)+' '+(1/u<0?'− ':'+ ')+Math.abs(1/u).toFixed(4)+' = '+d4(inv)+'<br>';
  s+='<b>Step 3:</b> v = <b>'+sg(v)+' cm</b>: the image is '+r(Math.abs(v))+' cm '+(v>0?'on the other side of the lens (real)':'on the same side as the object (virtual)')+'.<br>';
  s+='<b>Step 4: magnification.</b> m = v/u = ('+sg(v)+')/('+sg(u)+') = <b>'+sg(m)+'</b>'+(h!==null?'; h′ = m × h = <b>'+sg(m*h)+' cm</b>':'')+'.<br>';
  s+='<b>Answer:</b> '+(m<0?'real and inverted':'virtual and erect')+', '+(Math.abs(m)>1.005?'enlarged':Math.abs(m)<0.995?'diminished':'same size')+'.';
  o.innerHTML=s;};
document.getElementById('lc-go').click();
})();
