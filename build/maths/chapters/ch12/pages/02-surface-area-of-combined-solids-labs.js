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
function card(svg,lab){return '<div style="flex:1;min-width:110px;max-width:170px;text-align:center">'+svg+'<div style="font-weight:800;font-size:14px">'+lab+'</div></div>';}
$('g-join').innerHTML='<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;justify-content:center">'+card(solidSVG([{t:'cone',r:1.5,h:3}],{W:140,pad:14}),'cone')+'<b style="font-size:24px;align-self:center">+</b>'+card(solidSVG([{t:'bowl',r:1.5}],{W:140,pad:14}),'hemisphere')+'<b style="font-size:24px;align-self:center">→</b>'+card(solidSVG([{t:'bowl',r:1.5},{t:'cone',r:1.5,h:3}],{W:140,pad:14}),'toy (flat faces hidden)')+'</div>';
$('g-ex1').innerHTML=solidSVG([{t:'bowl',r:1.75},{t:'cone',r:1.75,h:3.25}],{W:210,dims:[[2.3,0,2.3,5,'5 cm'],[-1.75,1.75,1.75,1.75,'3.5 cm']],label:'Fig 12.6'});
$('g-ex2').innerHTML=solidSVG([{t:'box',w:5,h:5,d:5},{t:'dome',r:2.1}],{W:210,dims:[[-2.5,-0.6,2.5,-0.6,'5 cm']],label:'Fig 12.7'});
$('g-ex3').innerHTML=solidSVG([{t:'cyl',r:1.5,h:20,fill:'#fde68a'},{t:'cone',r:2.5,h:6,fill:'#fdba74'}],{W:170,dims:[[3.2,0,3.2,26,'26 cm'],[-3.2,20,-3.2,26,'6 cm','l']],label:'Fig 12.8'});
$('g-ex4').innerHTML=solidSVG([{t:'cyl',r:30,h:145},{t:'bowl',r:30,y:115,cav:true}],{W:170,dims:[[40,0,40,145,'1.45 m']],label:'Fig 12.9'});
var T=comboTool('cs','sa'),Pk=$('cs-q');
[['Example 1',['toy',{r:1.75,H:5}]],['Q2 vessel',['vessel',{r:7,H:13}]],['Q3 toy',['toy',{r:3.5,H:15.5}]],['Q4 cube + hemisphere',['cubehemi',{a:7,r:3.5}]],['Q6 capsule',['cap',{r:2.5,L:14}]],['Q7 tent',['tent',{r:2,h:2.1,l:2.8,base:0}]],['Q8 cone hollow',['cylcone',{r:0.7,h:2.4}]],['Q9 both ends',['cylends',{r:3.5,h:10}]]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){T.set(t[1][0],t[1][1],'227');};Pk.appendChild(b);});
T.set('toy',{r:1.75,H:5},'227');
})();
