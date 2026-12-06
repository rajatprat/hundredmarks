(function(){
function L(a,b,c){return function(x){return (c-a*x)/b;};}
var C=['#1d6fd6','#c77700'];
$('s-q1a').innerHTML=plotSVG([L(1,1,10),L(1,-1,4)],{xmin:-1,xmax:11,ymin:-2,ymax:11,ticks:true,id:'a',colors:C,marks:[[7,3,'(7, 3)']],label:'x + y = 10 and x − y = 4 meet at (7, 3)'});
$('s-q1b').innerHTML=plotSVG([L(5,7,50),L(7,5,46)],{xmin:-2,xmax:11,ymin:-3,ymax:12,ticks:true,id:'b',colors:C,marks:[[3,5,'(3, 5)']],label:'5x + 7y = 50 and 7x + 5y = 46 meet at (3, 5)'});
$('s-q4').innerHTML=plotSVG([L(2,1,6),L(4,-2,4)],{xmin:-2,xmax:5,ymin:-3,ymax:7,ticks:true,id:'c',colors:C,marks:[[2,2,'(2, 2)']],label:'Q4 (iii): lines meet at (2, 2)'});
$('s-q7').innerHTML=plotSVG([L(1,-1,-1),L(3,2,12)],{xmin:-3,xmax:7,ymin:-2,ymax:7,ticks:true,id:'d',colors:C,polys:[[[[-1,0],[4,0],[2,3]]]],marks:[[-1,0,'(−1, 0)',-10,-8],[4,0,'(4, 0)',-10,8],[2,3,'(2, 3)']],label:'Q7 triangle'});
})();
