(function(){
function comboTool(id,mode){
 var C={
  toy:{name:'cone on a hemisphere (toy, top)',in:[['r','radius',1.75],['H','total height',5]],
    f:function(v,P){var r=v.r,h=v.H-r;if(h<=0)return 'Total height must be more than the radius.';var l=Math.sqrt(r*r+h*h);
      return {draw:[{t:'bowl',r:r},{t:'cone',r:r,h:h}],
       sa:[['Cone height h = H − r = '+n(h)+'; slant l = √(r² + h²) ≈ '+n(l)],['CSA of hemisphere = 2πr²',2*P*r*r],['CSA of cone = πrl',P*r*l],['<b>Total surface area</b> (the joined circle is hidden)',2*P*r*r+P*r*l]],
       v:[['Cone height h = H − r = '+n(h)],['Volume of hemisphere = ⅔πr³',2*P*r*r*r/3],['Volume of cone = ⅓πr²h',P*r*r*h/3],['<b>Total volume</b>',2*P*r*r*r/3+P*r*r*h/3]]};}},
  cap:{name:'cylinder with two hemispherical ends (capsule, tank)',in:[['r','radius',2.5],['L','total length',14]],
    f:function(v,P){var r=v.r,h=v.L-2*r;if(h<0)return 'Total length must be at least the diameter.';
      return {draw:[{t:'bowl',r:r},{t:'cyl',r:r,h:h},{t:'dome',r:r}],
       sa:[['Cylinder length h = L − 2r = '+n(h)],['CSA of cylinder = 2πrh',2*P*r*h],['2 hemispheres = 2 × 2πr² = 4πr²',4*P*r*r],['<b>Total surface area</b>',2*P*r*h+4*P*r*r]],
       v:[['Cylinder length h = L − 2r = '+n(h)],['Volume of cylinder = πr²h',P*r*r*h],['2 hemispheres = one sphere = ⁴⁄₃πr³',4*P*r*r*r/3],['<b>Total volume</b>',P*r*r*h+4*P*r*r*r/3]]};}},
  tent:{name:'cone on a cylinder of the same radius (tent)',in:[['r','radius',2],['h','cylinder height',2.1],['l','slant height of cone',2.8],['base','bottom covered? (1 = yes, 0 = no)',0]],
    f:function(v,P){var r=v.r,h=v.h,l=v.l,b=v.base?P*r*r:0;if(l<=r)return 'The slant height must be more than the radius.';var k=Math.sqrt(l*l-r*r);
      return {draw:[{t:'cyl',r:r,h:h},{t:'cone',r:r,h:k}],
       sa:[['CSA of cylinder = 2πrh',2*P*r*h],['CSA of cone = πrl',P*r*l]].concat(v.base?[['Bottom circle = πr²',b]]:[['(Bottom not covered, so no base.)']]).concat([['<b>Total surface area</b>',2*P*r*h+P*r*l+b]]),
       v:[['Cone height k = √(l² − r²) ≈ '+n(k)],['Volume of cylinder = πr²h',P*r*r*h],['Volume of cone = ⅓πr²k',P*r*r*k/3],['<b>Total volume</b>',P*r*r*h+P*r*r*k/3]]};}},
  cubehemi:{name:'hemisphere on top of a cube',in:[['a','edge of cube',5],['r','radius of hemisphere',2.1]],
    f:function(v,P){var a=v.a,r=v.r;if(2*r>a)return 'The hemisphere cannot be wider than the cube: diameter ≤ edge.';
      return {draw:[{t:'box',w:a,h:a,d:a},{t:'dome',r:r}],
       sa:[['TSA of cube = 6a²',6*a*a],['minus the circle covered by the hemisphere, πr²',-P*r*r],['plus CSA of hemisphere, 2πr²',2*P*r*r],['<b>Total surface area</b> = 6a² + πr²',6*a*a+P*r*r]],
       v:[['Volume of cube = a³',a*a*a],['Volume of hemisphere = ⅔πr³',2*P*r*r*r/3],['<b>Total volume</b>',a*a*a+2*P*r*r*r/3]]};}},
  cubecut:{name:'hemisphere scooped out of a cube',in:[['a','edge of cube',7],['r','radius of hemisphere',3.5]],
    f:function(v,P){var a=v.a,r=v.r;if(2*r>a)return 'The hollow cannot be wider than the cube: diameter ≤ edge.';
      return {draw:[{t:'box',w:a,h:a,d:a},{t:'bowl',r:r,y:a-r,cav:true}],
       sa:[['TSA of cube = 6a²',6*a*a],['minus the circular opening, πr²',-P*r*r],['plus the inside of the hollow, 2πr²',2*P*r*r],['<b>Total surface area</b> = 6a² + πr²',6*a*a+P*r*r]],
       v:[['Volume of cube = a³',a*a*a],['minus hemisphere removed, ⅔πr³',-2*P*r*r*r/3],['<b>Remaining volume</b>',a*a*a-2*P*r*r*r/3]]};}},
  cylcone:{name:'cone hollowed out of a cylinder (same r and h)',in:[['r','radius',0.7],['h','height',2.4]],
    f:function(v,P){var r=v.r,h=v.h,l=Math.sqrt(r*r+h*h);
      return {draw:[{t:'cyl',r:r,h:h},{t:'cone',r:r,h:h,y:0,cav:true}],
       sa:[['Slant height l = √(r² + h²) ≈ '+n(l)],['CSA of cylinder = 2πrh',2*P*r*h],['Top circle = πr² (the bottom circle is gone: the cone opens there)',P*r*r],['Inside of the cone = πrl',P*r*l],['<b>Total surface area</b>',2*P*r*h+P*r*r+P*r*l]],
       v:[['Volume of cylinder = πr²h',P*r*r*h],['minus cone, ⅓πr²h',-P*r*r*h/3],['<b>Remaining volume</b> = ⅔πr²h',2*P*r*r*h/3]]};}},
  cylends:{name:'hemispheres scooped from both ends of a cylinder',in:[['r','radius',3.5],['h','height',10]],
    f:function(v,P){var r=v.r,h=v.h;if(2*r>h)return 'The two hollows would meet: need h ≥ 2r.';
      return {draw:[{t:'cyl',r:r,h:h},{t:'bowl',r:r,y:h-r,cav:true},{t:'dome',r:r,y:0,cav:true}],
       sa:[['CSA of cylinder = 2πrh',2*P*r*h],['Insides of the two hollows = 2 × 2πr²',4*P*r*r],['(Both flat circles are gone.)'],['<b>Total surface area</b> = 2πr(h + 2r)',2*P*r*h+4*P*r*r]],
       v:[['Volume of cylinder = πr²h',P*r*r*h],['minus two hemispheres = ⁴⁄₃πr³',-4*P*r*r*r/3],['<b>Remaining volume</b>',P*r*r*h-4*P*r*r*r/3]]};}},
  vessel:{name:'hemispherical bowl with a cylinder on top (open vessel)',in:[['r','radius',7],['H','total height',13]],
    f:function(v,P){var r=v.r,h=v.H-r;if(h<0)return 'Total height must be at least the radius.';
      return {draw:[{t:'bowl',r:r},{t:'cyl',r:r,h:h}],
       sa:[['Cylinder height h = H − r = '+n(h)],['Inner CSA of hemisphere = 2πr²',2*P*r*r],['Inner CSA of cylinder = 2πrh',2*P*r*h],['<b>Inner surface area</b> (top is open)',2*P*r*r+2*P*r*h]],
       v:[['Cylinder height h = H − r = '+n(h)],['Volume of hemisphere = ⅔πr³',2*P*r*r*r/3],['Volume of cylinder = πr²h',P*r*r*h],['<b>Capacity</b>',2*P*r*r*r/3+P*r*r*h]]};}},
  pole:{name:'cylinder on a wider cylinder (pole)',in:[['R','lower radius',12],['h1','lower height',220],['r','upper radius',8],['h2','upper height',60]],
    f:function(v,P){var R=v.R,r=v.r,a=v.h1,b=v.h2;if(r>R)return 'Keep the upper cylinder narrower than the lower one.';
      return {draw:[{t:'cyl',r:R,h:a},{t:'cyl',r:r,h:b}],
       sa:[['Lower CSA 2πRh₁ + bottom πR²',2*P*R*a+P*R*R],['Ring on top of lower part πR² − πr²',P*(R*R-r*r)],['Upper CSA 2πrh₂ + top πr²',2*P*r*b+P*r*r],['<b>Total surface area</b>',2*P*R*a+2*P*R*R+2*P*r*b]],
       v:[['Lower cylinder πR²h₁',P*R*R*a],['Upper cylinder πr²h₂',P*r*r*b],['<b>Total volume</b>',P*R*R*a+P*r*r*b]]};}}
 };
 function n(x){return String(Math.round(x*1000)/1000);}
 var S=$(id+'-s'),I=$(id+'-in');
 Object.keys(C).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=C[k].name;S.appendChild(o);});
 function build(){var c=C[S.value];I.innerHTML=c.in.map(function(x){return '<label style="margin-right:8px">'+x[1]+' <input id="'+id+'-v-'+x[0]+'" value="'+x[2]+'" style="width:64px"></label>';}).join('');}
 function run(){var c=C[S.value],v={},bad=false,E=$(id+'-e');E.textContent='';
  c.in.forEach(function(x){var t=parseFloat($(id+'-v-'+x[0]).value);if(isNaN(t)||t<0||(t===0&&x[0]!=='base'))bad=true;v[x[0]]=t;});
  if(bad){E.textContent='Enter positive numbers.';$(id+'-o').innerHTML='';$(id+'-g').innerHTML='';return;}
  var P=$(id+'-p').value==='227'?22/7:3.14,R=c.f(v,P);
  if(typeof R==='string'){E.textContent=R;$(id+'-o').innerHTML='';$(id+'-g').innerHTML='';return;}
  var rows=R[mode];$(id+'-o').innerHTML=rows.map(function(x){return x.length>1?x[0]+' = '+(x[1]<0?'−'+n(-x[1]):n(x[1])):x[0];}).join('<br>')+'<br><small>(π = '+($(id+'-p').value==='227'?'22/7':'3.14')+'; units: '+(mode==='sa'?'square':'cubic')+' units of what you entered.)</small>';
  $(id+'-g').innerHTML=solidSVG(R.draw,{W:240,pad:20});}
 S.onchange=function(){build();run();};$(id+'-go').onclick=run;build();
 return {set:function(k,vals,p){S.value=k;build();Object.keys(vals).forEach(function(q){$(id+'-v-'+q).value=vals[q];});if(p)$(id+'-p').value=p;run();}};
}
$('g-ex5').innerHTML=geoSVG({pts:{A:[0,0],B:[7,0],C:[7,8],D:[0,8],M:[3.5,8],T:[3.5,11.5]},wedge:[['M',3.5,0,180,{fill:'rgba(224,138,0,.25)',color:'#374151',w:1.6}]],fill:[['A','B','C','D','rgba(109,40,217,.15)']],segs:[['A','B'],['B','C'],['C','D'],['D','A']],lens:[['A','B','7 m',-1],['B','C','8 m',-1]],hide:['A','B','C','D','M','T'],W:220,label:'Front view of the shed (15 m long)'});
$('g-ex6').innerHTML=solidSVG([{t:'cyl',r:2.5,h:10},{t:'dome',r:2.5,y:0,cav:true}],{W:160,dims:[[3.3,0,3.3,10,'10 cm']],label:'Fig 12.13'});
$('g-ex7').innerHTML=solidSVG([{t:'bowl',r:2},{t:'cone',r:2,h:2},{t:'cyl',r:2,h:4,y:0,cav:true,fill:'none'}],{W:190,label:'Fig 12.14: toy inside a cylinder'});
$('g-q5').innerHTML=solidSVG([{t:'icone',r:5,h:8}],{W:160,dims:[[6,0,6,8,'8 cm'],[-5,8.9,0,8.9,'5 cm']],label:'Ex 12.2 Q5'});
$('g-q7').innerHTML=solidSVG([{t:'cyl',r:60,h:180,fill:'#bfdbfe'},{t:'bowl',r:60,y:0},{t:'cone',r:60,h:120,y:60}],{W:180,label:'Ex 12.2 Q7'});
var T=comboTool('cv','v'),Pk=$('cv-q');
[['Example 7 toy',['toy',{r:2,H:4}]],['Q1 toy',['toy',{r:1,H:2}]],['Q3 gulab jamun',['cap',{r:1.4,L:5}]],['Q6 pole',['pole',{R:12,h1:220,r:8,h2:60}]],['Q7 solid',['toy',{r:60,H:180}]],['Tent (practice Q3)',['tent',{r:7,h:3,l:String(Math.sqrt(85)),base:1}]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){T.set(t[1][0],t[1][1],t[0].indexOf('Q6')===0||t[0].indexOf('Example 7')===0?'314':'227');};Pk.appendChild(b);});
T.set('toy',{r:2,H:4},'314');
})();
