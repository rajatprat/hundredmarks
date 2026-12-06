(function(){
drawFigs({'g-45':{pts:{A:[0,0],B:[3,0],C:[3,3]},segs:[['A','B'],['B','C'],['C','A']],right:[['A','B','C']],ang:[['B','A','C','45°',1],['A','C','B','45°',1]],lens:[['A','B','a'],['B','C','a'],['C','A','a√2']],W:280,label:'Isosceles right triangle'},
 'g-3060':{pts:{A:[1.73,3],B:[0,0],D:[1.73,0],C:[3.46,0]},segs:[['A','B'],['B','C'],['C','A'],['A','D',{dash:true,color:'#c62828'}]],right:[['A','D','B']],ang:[['D','B','A','60°',1],['B','A','D','30°',1]],lens:[['A','B','2a'],['B','D','a'],['D','C','a'],['A','D','a√3']],W:290,label:'Equilateral triangle with altitude'},
 'g-e6':{pts:{A:[0,2.9],B:[0,0],C:[5,0]},segs:[['A','B'],['B','C'],['C','A']],right:[['A','B','C']],ang:[['A','C','B','30°',1]],lens:[['A','B','5 cm'],['B','C','BC = ?'],['C','A','AC = ?']],W:320,label:'NCERT Fig 8.19'}});
var EX={0:['0','1','0'],30:['1/2','√3/2','1/√3'],45:['1/√2','1/√2','1'],60:['√3/2','1/2','√3'],90:['1','0','not defined']};
var Pk=$('ae-q');[0,30,45,60,90].forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a+'°';b.onclick=function(){$('ae-a').value=a;draw();};Pk.appendChild(b);});
function r(x){return (Math.round(x*1000)/1000).toFixed(3);}
function draw(){var a=+$('ae-a').value,t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t);$('ae-al').textContent=a;
  var W=340,pad=24,R=W-2*pad-40,H=R+2*pad,X=function(x){return pad+x*R;},Y=function(y){return H-pad-y*R;};
  var g='<path d="M'+X(1)+','+Y(0)+' A'+R+','+R+' 0 0,0 '+X(0)+','+Y(1)+'" fill="none" stroke="#e1e6ee" stroke-width="1.5"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(1.05)+'" y2="'+Y(0)+'" stroke="#1f2430"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(c)+'" y2="'+Y(s)+'" stroke="#1d6fd6" stroke-width="3"/>'+
   '<line x1="'+X(c)+'" y1="'+Y(0)+'" x2="'+X(c)+'" y2="'+Y(s)+'" stroke="#c62828" stroke-width="3"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(c)+'" y2="'+Y(0)+'" stroke="#2e7d32" stroke-width="3"/>'+
   '<text x="'+(X(c/2))+'" y="'+(Y(0)+16)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#2e7d32">cos A = '+r(c)+'</text>'+
   '<text x="'+(X(c)+6)+'" y="'+(Y(s/2))+'" font-size="12" font-weight="800" fill="#c62828">sin A = '+r(s)+'</text>'+
   '<text x="'+(X(c/2)-8)+'" y="'+(Y(s/2)-6)+'" text-anchor="end" font-size="12" font-weight="800" fill="#1d6fd6">1</text>';
  $('ae-g').innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;background:#fff;border:1px solid var(--line);border-radius:10px" role="img" aria-label="Right triangle with hypotenuse 1 and angle '+a+' degrees">'+g+'</svg>';
  var e=EX[a],tn=a===90?'not defined':r(Math.tan(t));
  $('ae-o').innerHTML='sin '+a+'° = <b>'+(e?e[0]+(e[0].length>1&&a!==90?' ≈ '+r(s):''):r(s))+'</b> &nbsp; cos '+a+'° = <b>'+(e?e[1]+(e[1].length>1?' ≈ '+r(c):''):r(c))+'</b> &nbsp; tan '+a+'° = <b>'+(e?e[2]+(e[2]!=='not defined'&&e[2].length>1?' ≈ '+tn:''):tn)+'</b>'+
   '<br>sin² A + cos² A = '+r(s*s)+' + '+r(c*c)+' = <b>'+r(s*s+c*c)+'</b> (always 1: see the identities page)';}
$('ae-a').addEventListener('input',draw);draw();
})();
