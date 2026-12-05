(function(){
var STEM=['','meth','eth','prop','but','pent','hex'];
var e=chainSVG({n:2});document.getElementById('eth').innerHTML='<g transform="translate('+((640-e.w)/2).toFixed(0)+' 0)">'+e.svg+'</g>';
var type='ane',tb=document.querySelectorAll('#hb-type button'),nr=document.getElementById('hb-n');
function draw(){var n=+nr.value;if(type!=='ane'&&n<2){n=2;nr.value=2;}document.getElementById('hb-nl').textContent=n;
  var bonds=[];for(var i=0;i<n-1;i++)bonds.push(i===0&&type==='ene'?2:i===0&&type==='yne'?3:1);
  var r=chainSVG({n:n,bonds:bonds}),svg=document.getElementById('hb-svg');fitChain(svg,document.getElementById('hb-g'),r);
  tb.forEach(function(b){b.classList.toggle('on',b.dataset.t===type);});
  var name=STEM[n]+type,gen=type==='ane'?'2n + 2':type==='ene'?'2n':'2n − 2',hcalc=type==='ane'?2*n+2:type==='ene'?2*n:2*n-2,mass=12*n+r.H;
  document.getElementById('hb-out').innerHTML='<b>'+name.charAt(0).toUpperCase()+name.slice(1)+'</b>, '+fmt(r.formula)+'. '+(type==='ane'?'Saturated (only single bonds).':'Unsaturated ('+(type==='ene'?'one C=C double bond':'one C≡C triple bond')+').')+
    '<br>General formula check: H = '+gen+' = '+hcalc+' ✓ &nbsp;·&nbsp; Molecular mass = 12×'+n+' + 1×'+r.H+' = <b>'+mass+' u</b>';}
tb.forEach(function(b){b.onclick=function(){type=b.dataset.t;draw();};});nr.addEventListener('input',draw);draw();
var NAMES=['Methane','Ethane','Propane','Butane','Pentane','Hexane'],tbody=document.querySelector('#t42 tbody'),h='';
for(var n=1;n<=6;n++){var r=chainSVG({n:n});h+='<tr><td>'+n+'</td><td><b>'+NAMES[n-1]+'</b></td><td>'+fmt(r.formula)+'</td><td><svg width="'+(r.w*0.6).toFixed(0)+'" height="108" viewBox="0 0 '+r.w+' 180">'+r.svg+'</svg></td></tr>';}
tbody.innerHTML=h;
})();
