(function(){
/* Exercise 2.1 redrawn: zero counts 0,1,3,2,4,3 */
var ex=[function(){return 2.5;},function(x){return 0.18*(x-2)*((x+0.5)*(x+0.5)+1.2)-0.2;},function(x){return -0.35*(x+2.5)*(x+0.3)*(x-2.5);},function(x){return 0.25*(x+3)*(x-3)*((x+0.5)*(x+0.5)+1)*0.5;},function(x){return -0.12*(x+3.2)*(x+1)*(x-1.2)*(x-3);},function(x){return -0.25*(x+3)*(x+0.8)*(x-2.2)*((x-1)*(x-1)+1)*0.35;}];
$('ex21').innerHTML=ex.map(function(f,i){return '<div>'+plotSVG(f,{xmin:-4,xmax:4,ymin:-4,ymax:4,W:200,H:160,id:'s'+i,label:'Exercise 2.1 graph '+(i+1)})+'<div style="text-align:center;font-weight:800">('+['i','ii','iii','iv','v','vi'][i]+')</div></div>';}).join('');
})();
