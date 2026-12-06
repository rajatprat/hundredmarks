(function(){
function r(x){return (Math.round(x*10000)/10000).toFixed(4);}
function draw(){var a=+$('id-a').value,t=a*Math.PI/180,s=Math.sin(t),c=Math.cos(t),tn=s/c,ct=c/s,se=1/c,cs=1/s;$('id-al').textContent=a;
  $('id-o').innerHTML='sin A = '+r(s)+', cos A = '+r(c)+', tan A = '+r(tn)+', sec A = '+r(se)+', cosec A = '+r(cs)+', cot A = '+r(ct)+
  '<br>sin²A + cos²A = '+r(s*s)+' + '+r(c*c)+' = <b>'+r(s*s+c*c)+'</b>'+
  '<br>sec²A − tan²A = '+r(se*se)+' − '+r(tn*tn)+' = <b>'+r(se*se-tn*tn)+'</b>'+
  '<br>cosec²A − cot²A = '+r(cs*cs)+' − '+r(ct*ct)+' = <b>'+r(cs*cs-ct*ct)+'</b>'+
  '<br>Every angle gives 1: that is what "identity" means.';}
$('id-a').addEventListener('input',draw);draw();
})();
