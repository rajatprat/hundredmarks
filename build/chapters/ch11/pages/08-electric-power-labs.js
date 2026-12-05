(function(){
function run(){var P=parseFloat(document.getElementById('b-p').value),h=parseFloat(document.getElementById('b-h').value),d=parseFloat(document.getElementById('b-d').value),r=parseFloat(document.getElementById('b-r').value),o=document.getElementById('b-o');
  if([P,h,d,r].some(function(x){return !(x>=0);})){o.textContent='Enter non-negative numbers in every box.';return;}
  var Wh=P*h*d,kWh=Wh/1000;o.innerHTML='Energy = '+P+' W × '+h+' h/day × '+d+' days = '+Math.round(Wh)+' Wh = <b>'+Math.round(kWh*100)/100+' kWh (units)</b> = '+(kWh*3.6).toFixed(2)+' × 10<sup>6</sup> J<br>Cost = '+Math.round(kWh*100)/100+' × ₹'+r+' = <b>₹'+(kWh*r).toFixed(2)+'</b>';}
['b-p','b-h','b-d','b-r'].forEach(function(id){document.getElementById(id).addEventListener('input',run);});run();
})();
