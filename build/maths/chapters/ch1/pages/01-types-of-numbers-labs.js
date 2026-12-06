(function(){
var Y='<span class="yes">✓</span>',X='<span class="no">✗</span>';
/* [label, N, W, Z, Q, reason] ; Q false means irrational */
var L=[
 ['7',1,1,1,1,'7 is a counting number. As a fraction it is 7/1.'],
 ['0',0,1,1,1,'0 is not used for counting, so it is not natural. It is whole, an integer, and 0 = 0/1 is rational.'],
 ['−3',0,0,1,1,'A negative whole number is an integer. −3 = −3/1, so it is rational.'],
 ['2/5',0,0,0,1,'It is already in the form p/q (p = 2, q = 5). It is not a whole number.'],
 ['0.75',0,0,0,1,'The decimal stops: 0.75 = 75/100 = 3/4.'],
 ['0.333…',0,0,0,1,'The digit 3 repeats forever: 0.333… = 1/3.'],
 ['√9',1,1,1,1,'√9 = 3 exactly, so it is just the natural number 3.'],
 ['√2',0,0,0,0,'2 is not a perfect square, so √2 cannot be written as p/q. Its decimal 1.41421356… never ends or repeats.'],
 ['−√5',0,0,0,0,'5 is not a perfect square, so √5 is irrational, and so is its negative.'],
 ['π',0,0,0,0,'π = 3.14159265… never ends or repeats. It is irrational.'],
 ['22/7',0,0,0,1,'It is a fraction of two integers, so it is rational. It is only an approximate value of π.'],
 ['1.0100100010…',0,0,0,0,'The number of 0s between the 1s keeps growing, so no block repeats. Irrational.'],
 ['−8/2',0,0,1,1,'Simplify first: −8/2 = −4, which is an integer (and rational).']
];
var P=$('ns-p'),O=$('ns-o');
function show(i){[].forEach.call(P.children,function(b,j){b.classList.toggle('on',i===j);});var r=L[i];
  O.innerHTML='<b style="font-size:20px">'+r[0]+'</b><br>Natural '+(r[1]?Y:X)+' &nbsp; Whole '+(r[2]?Y:X)+' &nbsp; Integer '+(r[3]?Y:X)+' &nbsp; Rational '+(r[4]?Y:X)+' &nbsp; Irrational '+(r[4]?X:Y)+' &nbsp; Real '+Y+'<br>'+r[5];}
L.forEach(function(r,i){var b=document.createElement('button');b.type='button';b.textContent=r[0];b.onclick=function(){show(i);};P.appendChild(b);});
show(0);
})();
