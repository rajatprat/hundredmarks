(function(){
$('g-lin').innerHTML=plotSVG(function(x){return 2*x+3;},{xmin:-4,xmax:4,ymin:-3,ymax:9,ticks:true,id:'l',marks:[[-1.5,0,'(−3/2, 0)',-10,-8],[-2,-1],[2,7]],label:'Graph of y = 2x + 3'});
$('g-par').innerHTML=plotSVG(function(x){return x*x-3*x-4;},{xmin:-3,xmax:6,ymin:-8,ymax:8,ticks:true,id:'p',marks:[[-1,0,'−1',-10,-8],[4,0,'4',-10,8]],label:'Parabola y = x² − 3x − 4 cutting the x-axis at −1 and 4'});
var cs=[[function(x){return x*x-4;},'(i) two zeroes',[[-2,0],[2,0]]],[function(x){return (x-1)*(x-1);},'(ii) two equal zeroes',[[1,0]]],[function(x){return x*x+2;},'(iii) no zero',[]]];
$('g-cases').innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px">'+cs.map(function(c,i){return '<div>'+plotSVG(c[0],{xmin:-4,xmax:4,ymin:-5,ymax:7,W:220,H:170,id:'c'+i,marks:c[2],label:c[1]})+'<div style="text-align:center;font-weight:800;font-size:14px">'+c[1]+'</div></div>';}).join('')+'</div>';
$('g-c1').innerHTML=plotSVG(function(x){return x*x*x-4*x;},{xmin:-3,xmax:3,ymin:-5,ymax:5,W:220,H:170,id:'k1',marks:[[-2,0],[0,0],[2,0]],label:'y = x³ − 4x'});
$('g-c2').innerHTML=plotSVG(function(x){return x*x*x;},{xmin:-3,xmax:3,ymin:-5,ymax:5,W:220,H:170,id:'k2',marks:[[0,0]],label:'y = x³'});
$('g-c3').innerHTML=plotSVG(function(x){return x*x*x-x*x;},{xmin:-2,xmax:2.5,ymin:-3,ymax:3,W:220,H:170,id:'k3',marks:[[0,0],[1,0]],label:'y = x³ − x²'});
/* Example 1 redrawn: counts 1,2,3,1,1,4 */
var ex=[function(x){return 0.15*(x+0.5)*((x-1.5)*(x-1.5)+2)+0.3;},function(x){return -0.6*(x+1.5)*(x-2)+0.2;},function(x){return 0.3*(x+2.5)*(x)*(x-2.5)/1.2;},function(x){return 1.2*x-0.5;},function(x){return 0.5*(x-0.5)*(x-0.5);},function(x){return 0.12*(x+3)*(x+1)*(x-1)*(x-3);}];
$('g-ex').innerHTML=ex.map(function(f,i){return '<div>'+plotSVG(f,{xmin:-4,xmax:4,ymin:-4,ymax:4,W:200,H:160,id:'e'+i,label:'Graph '+(i+1)})+'<div style="text-align:center;font-weight:800">('+['i','ii','iii','iv','v','vi'][i]+')</div></div>';}).join('');
function draw(){
  var a=+$('px-a').value,b=+$('px-b').value,c=+$('px-c').value;['a','b','c'].forEach(function(k){$('px-'+k+'l').textContent=String(+$('px-'+k).value).replace('-','−');});
  var O=$('px-o');
  if(a===0){$('px-g').innerHTML=plotSVG(function(x){return b*x+c;},{xmin:-6,xmax:6,ymin:-10,ymax:10,ticks:true,id:'x',marks:b?[[-c/b,0]]:[]});O.innerHTML='With a = 0 there is no x² term: y = '+polyStr([b,c])+' is <b>linear</b> (a straight line), not quadratic.'+(b?' One zero: '+nf(-c/b)+'.':' (A horizontal line: no zero unless c = 0.)');return;}
  var r=quadRoots(a,b,c);
  $('px-g').innerHTML=plotSVG(function(x){return a*x*x+b*x+c;},{xmin:-6,xmax:6,ymin:-10,ymax:10,ticks:true,id:'x',marks:r.map(function(z){return[z,0,nf(z)];}),label:'Parabola'});
  var eq='y = '+polyStr([a,b,c]);
  O.innerHTML=eq+'. The parabola opens <b>'+(a>0?'upward (a &gt; 0)':'downward (a &lt; 0)')+'</b>. '+
    (r.length===2?'It <b>cuts</b> the x-axis twice: <b>two zeroes</b>, '+nf(r[0])+' and '+nf(r[1])+'.':r.length===1?'It just <b>touches</b> the x-axis: <b>two equal zeroes</b>, both '+nf(r[0])+'.':'It does <b>not meet</b> the x-axis: <b>no real zeroes</b>.');
}
['px-a','px-b','px-c'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
