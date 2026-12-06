(function(){
var Pk=$('dx-q');
[['Two roots',[1,-4,3]],['Equal (touch)',[1,-4,4]],['No real roots',[1,-4,6]],['Example 7',[2,-4,3]],['Upside down',[-1,2,3]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('dx-a').value=t[1][0];$('dx-b').value=t[1][1];$('dx-c').value=t[1][2];draw();};Pk.appendChild(b);});
function draw(){
  var a=+$('dx-a').value,b=+$('dx-b').value,c=+$('dx-c').value;
  if(a===0){a=0.5;$('dx-a').value=0.5;}
  $('dx-al').textContent=mn(a);$('dx-bl').textContent=mn(b);$('dx-cl').textContent=mn(c);
  var D=b*b-4*a*c,r=quadRoots(a,b,c),vx=-b/(2*a),f=function(x){return a*x*x+b*x+c;};
  var xmin=Math.floor(Math.min(vx-4,(r[0]!=null?r[0]:vx)-1)),xmax=Math.ceil(Math.max(vx+4,(r.length?r[r.length-1]:vx)+1));
  var mk=r.map(function(t){return[t,0,frac(t),f(vx)<0&&a>0||a<0?-10:18];});
  $('dx-g').innerHTML=plotSVG(f,{xmin:xmin,xmax:xmax,ymin:-10,ymax:10,ticks:xmax-xmin<=20,id:'dx',marks:mk,colors:[D>0?'#1d6fd6':D===0?'#2e7d32':'#c62828'],label:'Parabola y = '+polyStr([a,b,c])});
  var eq=polyStr([a,b,c])+' = 0';
  var s='Equation: <b>'+eq+'</b><br>D = b² − 4ac = ('+mn(b)+')² − 4('+mn(a)+')('+mn(c)+') = '+nf(b*b)+' '+(4*a*c<0?'+ '+nf(-4*a*c):'− '+nf(4*a*c))+' = <b>'+nf(D)+'</b><br>';
  if(D>0)s+='<span class="ok"><b>D &gt; 0: two distinct real roots.</b></span> The graph crosses the x-axis twice, at x = '+r.map(function(t){return frac(t);}).join(' and ')+'.';
  else if(D===0)s+='<b>D = 0: two equal real roots.</b> The graph just touches the x-axis at x = −b/2a = '+frac(vx)+'.';
  else s+='<span class="bad"><b>D &lt; 0: no real roots.</b></span> The graph never meets the x-axis.';
  $('dx-o').innerHTML=s;
}
['dx-a','dx-b','dx-c'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
