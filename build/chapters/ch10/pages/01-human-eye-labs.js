(function(){
/* accommodation */
var r=document.getElementById('ac-d'),S=document.getElementById('ac-s'),O=document.getElementById('ac-o');
function draw(){var t=+r.value,dcm,src,lens,fx;
  if(t>=98){dcm=Infinity;}else{dcm=10*Math.pow(1000/10,t/98);} /* 10 cm .. 10 m */
  if(dcm===Infinity){lens=0;src='far';fx=542;}
  else{var x=Math.max(25,dcm);lens=Math.min(1,(1/x-0)/(1/25));src=dcm>200?'far':'near';fx=dcm<25?542+Math.min(60,(25-dcm)*5):542;if(dcm<25)lens=1;}
  var sx=src==='far'?20:Math.max(30,300-Math.min(270,dcm*2.2));
  S.innerHTML=eyeSVG({lens:lens,src:src,srcX:sx,focusX:fx,labels:true});
  document.getElementById('ac-l').textContent=dcm===Infinity?'very far (infinity)':dcm>=100?(dcm/100).toFixed(1)+' m':Math.round(dcm)+' cm';
  O.innerHTML=dcm===Infinity?'<b>Distant object:</b> ciliary muscles <b>relaxed</b>, lens <b>thin</b>, focal length <b>longest</b>. Parallel rays meet exactly on the retina (green dot): a sharp image.':
    dcm>=25?'<b>Object at '+document.getElementById('ac-l').textContent+':</b> ciliary muscles '+(lens>0.6?'<b>contracting hard</b>':'<b>contracting</b>')+', lens '+(lens>0.6?'<b>thick</b>':'<b>thicker</b>')+', focal length shorter. The image still lands on the retina: sharp.'+(dcm<30?' You are near the <b>near point (25 cm)</b>: the lens is almost at its thickest.':''):
    '<b>Closer than 25 cm:</b> the lens is already as thick as it can get. Rays now meet <b>behind</b> the retina (orange dot), so the image on the retina is <b>blurred</b>, and your eyes strain.';}
r.addEventListener('input',draw);draw();
})();
