(function(){
function run(){var I=parseFloat(document.getElementById('jh-i').value),R=parseFloat(document.getElementById('jh-r').value),t=parseFloat(document.getElementById('jh-t').value),o=document.getElementById('jh-o');
  if(!(I>=0)||!(R>0)||!(t>=0)){o.textContent='Enter non-negative numbers (resistance must be more than 0).';return;}
  var H=I*I*R*t;o.innerHTML='H = I²Rt = '+I+'² × '+R+' × '+t+' = <b>'+(H>=1e5?H.toExponential(2).replace('e+',' × 10^'):Math.round(H*100)/100)+' J</b>. Power P = I²R = <b>'+Math.round(I*I*R*100)/100+' W</b>.<br>Try doubling the current: the heat becomes <b>4 times</b>.';}
['jh-i','jh-r','jh-t'].forEach(function(id){document.getElementById(id).addEventListener('input',run);});run();
})();
