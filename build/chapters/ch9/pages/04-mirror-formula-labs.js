(function(){
var k=-1;
document.querySelectorAll('#mc-k button').forEach(function(b){b.onclick=function(){k=+b.dataset.k;document.querySelectorAll('#mc-k button').forEach(function(x){x.classList.toggle('on',x===b);});};});
function r(x){return Math.round(x*100)/100;}
function d4(x){return (x>=0?'+':'−')+(Math.round(Math.abs(x)*10000)/10000).toFixed(4);}
function sg(x){return (x>0?'+':'−')+r(Math.abs(x));}
document.getElementById('mc-go').onclick=function(){var U=parseFloat(document.getElementById('mc-u').value),F=parseFloat(document.getElementById('mc-f').value),Hh=parseFloat(document.getElementById('mc-h').value),e=document.getElementById('mc-e'),o=document.getElementById('mc-o');
  if(!(U>0)||!(F>0)){e.textContent='Enter positive numbers for both distances. The calculator adds the signs for you.';o.innerHTML='';return;}e.textContent='';
  var u=-U,f=k*F,h=isNaN(Hh)?null:Hh,s='';
  s+='<b>Step 1: signs.</b> u = '+sg(u)+' cm (object in front), f = '+sg(f)+' cm ('+(k<0?'concave: focus in front':'convex: focus behind')+')'+(h!==null?', h = +'+r(h)+' cm':'')+'.<br>';
  if(Math.abs(1/f-1/u)<1e-12){s+='<b>Step 2:</b> 1/v = 1/f − 1/u = 0, so v is <b>infinity</b>. The object is at F: the reflected rays come out parallel and the image is formed at infinity.';o.innerHTML=s;return;}
  var v=1/(1/f-1/u),m=-v/u;
  s+='<b>Step 2: mirror formula.</b> 1/v = 1/f − 1/u = 1/('+sg(f)+') − 1/('+sg(u)+') = '+d4(1/f)+' '+(1/u<0?'+ ':'− ')+d4(Math.abs(1/u)).replace('+','')+' = '+d4(1/v)+'<br>';
  s+='<b>Step 3:</b> v = <b>'+sg(v)+' cm</b>: the image is '+r(Math.abs(v))+' cm '+(v<0?'in front of the mirror (real)':'behind the mirror (virtual)')+'.<br>';
  s+='<b>Step 4: magnification.</b> m = −v/u = −('+sg(v)+')/('+sg(u)+') = <b>'+sg(m)+'</b>'+(h!==null?'; h′ = m × h = '+sg(m)+' × '+r(h)+' = <b>'+sg(m*h)+' cm</b>':'')+'.<br>';
  s+='<b>Answer:</b> '+(m<0?'real and inverted':'virtual and erect')+', '+(Math.abs(m)>1.005?'enlarged':Math.abs(m)<0.995?'diminished':'same size')+'.';
  o.innerHTML=s;};
document.getElementById('mc-go').click();
})();
