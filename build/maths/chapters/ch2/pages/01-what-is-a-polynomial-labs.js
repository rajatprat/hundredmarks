(function(){
var L=[
 ['4x + 2',1,'Linear (degree 1). Powers of x: 1 and 0.'],
 ['2y² − 3y + 4',2,'Quadratic in y (degree 2).'],
 ['5x³ − 4x² + x − √2',3,'Cubic (degree 3). √2 is only a constant term, which is allowed.'],
 ['x³',3,'Cubic: a single term is still a polynomial.'],
 ['−7',0,'Constant polynomial, degree 0.'],
 ['1/(x + 1)',-1,'x is in the denominator.'],
 ['√x + 2',-1,'√x = x^(1/2), which is not a whole-number power.'],
 ['x + 1/x',-1,'1/x = x^(−1), a negative power.'],
 ['√3 x² + 5',2,'Quadratic: √3 is a coefficient, x has power 2.'],
 ['(x + 1)(x − 2)',2,'Quadratic: multiply out to get x² − x − 2.'],
 ['x⁴ − 1',4,'A polynomial of degree 4 (called biquadratic). Not linear, quadratic or cubic.']
];
var P=$('ip-p'),O=$('ip-o'),N={0:'constant',1:'linear',2:'quadratic',3:'cubic',4:'degree-4'};
L.forEach(function(r,i){var b=document.createElement('button');b.type='button';b.textContent=r[0];b.onclick=function(){
  [].forEach.call(P.children,function(x,j){x.classList.toggle('on',i===j);});
  O.innerHTML='<b style="font-size:19px">'+r[0]+'</b><br>'+(r[1]<0?'<span class="bad">Not a polynomial.</span> ':'<span class="ok">Polynomial</span>, degree <b>'+r[1]+'</b> ('+N[r[1]]+'). ')+r[2];};P.appendChild(b);});
P.children[0].click();
})();
