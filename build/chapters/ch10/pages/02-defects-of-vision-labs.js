(function(){
var e='m',ob='far',corr=false,S=document.getElementById('dv-s'),M=document.getElementById('dv-m'),cb=document.getElementById('dv-c');
function draw(){var fx=542,lens=ob==='far'?0.1:0.85,c=null,msg='';
  if(e==='m'&&ob==='far'){if(corr){c='concave';msg='<b>Fixed!</b> The <b>concave lens</b> spreads the parallel rays slightly before they reach the eye. The over-strong eye lens now brings them together exactly on the retina.';}else{fx=490;msg='<b>Myopia:</b> rays from a distant object meet <b>in front of the retina</b> (orange dot) and spread out again, so the image on the retina is blurred. The eye lens is too curved or the eyeball too long. Put on spectacles.';}}
  else if(e==='h'&&ob==='near'){if(corr){c='convex';msg='<b>Fixed!</b> The <b>convex lens</b> gives the rays extra bending before they enter the eye, so they now meet on the retina.';}else{fx=600;msg='<b>Hypermetropia:</b> rays from a nearby book meet <b>behind the retina</b> (dashed lines) even with the lens at its thickest, so the page looks blurred. Put on spectacles.';}}
  else{msg=(e==='n'?'A <b>normal eye</b> focuses ':'This eye focuses ')+(ob==='far'?'distant':'nearby')+' objects sharply on the retina (green dot).'+(e==='m'?' Myopic people see <b>near</b> objects clearly.':e==='h'?' Hypermetropic people see <b>distant</b> objects clearly.':'')+(corr&&e!=='n'?' No spectacles needed for this.':'');}
  if(e==='m'&&ob==='far')lens=0.45;
  S.innerHTML=eyeSVG({lens:lens,src:ob,srcX:120,focusX:fx,corr:c,labels:true});M.innerHTML=msg;
  document.querySelectorAll('#dv-e button').forEach(function(b){b.classList.toggle('on',b.dataset.e===e);});document.querySelectorAll('#dv-o button').forEach(function(b){b.classList.toggle('on',b.dataset.o===ob);});
  cb.textContent=corr?'Take off spectacles':'Put on spectacles';cb.style.display=e==='n'?'none':'';}
document.querySelectorAll('#dv-e button').forEach(function(b){b.onclick=function(){e=b.dataset.e;corr=false;draw();};});
document.querySelectorAll('#dv-o button').forEach(function(b){b.onclick=function(){ob=b.dataset.o;draw();};});
cb.onclick=function(){corr=!corr;draw();};draw();
})();
