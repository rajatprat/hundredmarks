(function(){
var STEM=['','meth','eth','prop','but','pent'];
var G=[{k:null,l:'None (alkane)',min:1},{k:'Cl',l:'–Cl (chloro)',min:1},{k:'Br',l:'–Br (bromo)',min:1},{k:'OH',l:'–OH (alcohol)',min:1},{k:'CHO',l:'–CHO (aldehyde)',min:1},{k:'CO',l:'C=O (ketone)',min:3},{k:'COOH',l:'–COOH (acid)',min:1}];
function name(n,k){var s=STEM[n];if(!k)return s+'ane';if(k==='Cl')return 'chloro'+s+'ane';if(k==='Br')return 'bromo'+s+'ane';if(k==='OH')return s+'anol';if(k==='CHO')return s+'anal';if(k==='CO')return s+'anone';return s+'anoic acid';}
var CLS={null:'Alkane (no functional group)',Cl:'Haloalkane',Br:'Haloalkane',OH:'Alcohol',CHO:'Aldehyde',CO:'Ketone',COOH:'Carboxylic acid'};
var cur=3,nr=document.getElementById('fg-n'),pk=document.getElementById('fg-pick');
function mass(f){var p=parseFormula(f),W={C:12,H:1,O:16,Cl:35.5,Br:80},m=0;for(var k in p)m+=W[k]*p[k];return m;}
function draw(){var g=G[cur],n=+nr.value,note='';if(n<g.min){n=g.min;nr.value=n;note=' (A ketone needs at least 3 carbons, so the slider moved to 3.)';}
  document.getElementById('fg-nl').textContent=n;
  var r=chainSVG({n:n,fg:g.k});fitChain(document.getElementById('fg-svg'),document.getElementById('fg-g'),r);
  pk.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i===cur);});
  var nm=name(n,g.k);document.getElementById('fg-out').innerHTML='<b>'+nm.charAt(0).toUpperCase()+nm.slice(1)+'</b>, '+fmt(r.formula)+' · '+CLS[g.k]+' · mass = '+mass(r.formula)+' u'+note+
   '<br><span style="color:#5b6272">Move the slider: each extra carbon adds CH<sub>2</sub> (14 u). The group, and so the chemistry, stays the same.</span>';}
G.forEach(function(g,i){var b=document.createElement('button');b.textContent=g.l;b.onclick=function(){cur=i;draw();};pk.appendChild(b);});
nr.addEventListener('input',draw);draw();
var tb=document.querySelector('#hs tbody'),h='',prev=null;
[['Methanol','CH3OH'],['Ethanol','C2H5OH'],['Propanol','C3H7OH'],['Butanol','C4H9OH']].forEach(function(a){var m=mass(a[1]);h+='<tr><td>'+a[0]+'</td><td>'+fmt(a[1])+'</td><td>'+m+' u</td><td>'+(prev===null?'–':'+CH<sub>2</sub>, +'+(m-prev)+' u')+'</td></tr>';prev=m;});
tb.innerHTML=h;
})();
