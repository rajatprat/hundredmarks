(function(){
$('t-arch').innerHTML=plotSVG(function(x){return -x*x+6*x-5;},{xmin:-1,xmax:7,ymin:-2,ymax:5,ticks:true,id:'a',label:'Arch y = −x² + 6x − 5'});
})();
