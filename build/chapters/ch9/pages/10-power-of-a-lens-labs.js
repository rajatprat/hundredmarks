(function(){
var F=document.getElementById('pw-f'),P=document.getElementById('pw-p'),O=document.getElementById('pw-o');
function r(x){return Math.round(x*1000)/1000;}
function show(f,p){O.innerHTML=(f===0||!isFinite(p))?'Focal length cannot be zero.':
  'f = '+r(f)+' cm = '+r(f/100)+' m → P = 1/f = 1/('+r(f/100)+') = <b>'+(p>0?'+':'')+r(p)+' D</b>. It is a <b>'+(p>0?'convex (converging)':'concave (diverging)')+'</b> lens.';}
F.addEventListener('input',function(){var f=parseFloat(F.value);if(isNaN(f)){O.textContent='Enter a focal length in cm, with a minus sign for a concave lens.';return;}var p=100/f;P.value=isFinite(p)?r(p):'';show(f,p);});
P.addEventListener('input',function(){var p=parseFloat(P.value);if(isNaN(p)||p===0){O.textContent='Enter a non-zero power in dioptres.';return;}var f=100/p;F.value=r(f);show(f,p);});
F.dispatchEvent(new Event('input'));
})();
