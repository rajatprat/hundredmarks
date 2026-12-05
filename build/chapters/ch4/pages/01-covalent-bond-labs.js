(function(){
var y=115;
function ring(){var a=[],b=[],l=[];for(var k=0;k<8;k++){var t=k*Math.PI/4-Math.PI/2;a.push(['S',320+85*Math.cos(t),y+85*Math.sin(t)]);b.push([k,(k+1)%8,1]);var deg=k*45-90;l.push([k,deg-28]);l.push([k,deg+28]);}return {atoms:a,bonds:b,lone:l};}
var D={
 'H₂':{atoms:[['H',280,y],['H',360,y]],bonds:[[0,1,1]],lone:[],txt:'Each H shares its 1 electron. The shared pair = a <b>single bond</b>. Line form: H–H.'},
 'Cl₂':{atoms:[['Cl',270,y],['Cl',370,y]],bonds:[[0,1,1]],lone:[[0,180],[0,90],[0,270],[1,0],[1,90],[1,270]],txt:'Chlorine (2,8,7) needs one more electron. Each Cl shares one: a <b>single bond</b>, Cl–Cl. Each keeps 3 lone pairs.'},
 'O₂':{atoms:[['O',280,y],['O',360,y]],bonds:[[0,1,2]],lone:[[0,150],[0,210],[1,30],[1,330]],txt:'Each oxygen shares 2 electrons: two shared pairs = a <b>double bond</b>, O=O.'},
 'N₂':{atoms:[['N',280,y],['N',360,y]],bonds:[[0,1,3]],lone:[[0,180],[1,0]],txt:'Each nitrogen shares 3 electrons: three shared pairs = a <b>triple bond</b>, N≡N.'},
 'H₂O':{atoms:[['O',320,90],['H',245,150],['H',395,150]],bonds:[[0,1,1],[0,2,1]],lone:[[0,235],[0,305]],txt:'Oxygen shares one electron with each hydrogen: two <b>single bonds</b>. Oxygen keeps 2 lone pairs.'},
 'NH₃':{atoms:[['N',320,95],['H',235,135],['H',405,135],['H',320,190]],bonds:[[0,1,1],[0,2,1],[0,3,1]],lone:[[0,270]],txt:'Nitrogen shares one electron with each of three hydrogens: three <b>single bonds</b>, and one lone pair.'},
 'CH₄':{atoms:[['C',320,y],['H',320,40],['H',405,y],['H',320,190],['H',235,y]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],lone:[],txt:'Carbon shares its 4 electrons with 4 hydrogens: four <b>single bonds</b>. Methane is in biogas and CNG.'},
 'CO₂':{atoms:[['O',220,y],['C',320,y],['O',420,y]],bonds:[[0,1,2],[1,2,2]],lone:[[0,150],[0,210],[2,30],[2,330]],txt:'Carbon forms a <b>double bond</b> with each oxygen: O=C=O.'},
 'C₂H₆':{atoms:[['C',275,y],['C',365,y],['H',195,y],['H',275,40],['H',275,190],['H',445,y],['H',365,40],['H',365,190]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]],lone:[],txt:'Ethane: one C–C single bond and six C–H bonds = <b>7 covalent bonds</b>.'},
 'C₂H₄':{atoms:[['C',280,y],['C',360,y],['H',215,60],['H',215,170],['H',425,60],['H',425,170]],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],lone:[],txt:'Ethene: a C=C <b>double bond</b>, and each carbon has 2 hydrogens.'},
 'C₂H₂':{atoms:[['H',180,y],['C',265,y],['C',375,y],['H',460,y]],bonds:[[1,2,3],[0,1,1],[2,3,1]],lone:[],txt:'Ethyne: a C≡C <b>triple bond</b>, and each carbon has 1 hydrogen.'},
 'CH₃Cl':{atoms:[['C',290,y],['H',290,40],['H',290,190],['H',210,y],['Cl',390,y]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],lone:[[4,0],[4,90],[4,270]],txt:'Chloromethane: carbon forms 3 C–H bonds and 1 C–Cl bond, all single covalent bonds.'},
 'H₂S':{atoms:[['S',320,90],['H',245,150],['H',395,150]],bonds:[[0,1,1],[0,2,1]],lone:[[0,235],[0,305]],txt:'Like water: sulphur forms two S–H single bonds and keeps two lone pairs.'},
 'F₂':{atoms:[['F',280,y],['F',360,y]],bonds:[[0,1,1]],lone:[[0,180],[0,90],[0,270],[1,0],[1,90],[1,270]],txt:'Fluorine (2,7) needs one electron: a single bond F–F, each F with three lone pairs.'},
 'CH₃COOH':{atoms:[['C',240,y],['C',330,y],['O',330,35],['O',420,y],['H',490,y],['H',165,y],['H',240,40],['H',240,190]],bonds:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[0,5,1],[0,6,1],[0,7,1]],lone:[[2,215],[2,325],[3,90],[3,270]],txt:'Ethanoic acid: CH<sub>3</sub>–C(=O)–O–H. A C=O double bond and an O–H bond.'},
 'CH₃COCH₃':{atoms:[['C',210,y],['C',320,y],['C',430,y],['O',320,35],['H',135,y],['H',210,40],['H',210,190],['H',505,y],['H',430,40],['H',430,190]],bonds:[[0,1,1],[1,2,1],[1,3,2],[0,4,1],[0,5,1],[0,6,1],[2,7,1],[2,8,1],[2,9,1]],lone:[[3,215],[3,325]],txt:'Propanone: the middle carbon has a C=O double bond.'},
 'S₈':Object.assign(ring(),{txt:'Eight sulphur atoms in a ring. Each S shares one electron with each neighbour and keeps two lone pairs.'})};
var g=document.getElementById('dots-g'),pk=document.getElementById('dots-pick'),msg=document.getElementById('dots-msg'),cur='CH₄',lineMode=false;
function lineSVG(s){var o=[];s.bonds.forEach(function(b){var A=s.atoms[b[0]],B=s.atoms[b[1]],dx=B[1]-A[1],dy=B[2]-A[2],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,px=-uy*5,py=ux*5;
  for(var k=0;k<b[2];k++){var off=k-(b[2]-1)/2;o.push('<line x1="'+(A[1]+ux*16+px*off*2).toFixed(1)+'" y1="'+(A[2]+uy*16+py*off*2).toFixed(1)+'" x2="'+(B[1]-ux*16+px*off*2).toFixed(1)+'" y2="'+(B[2]-uy*16+py*off*2).toFixed(1)+'" stroke="#5b6272" stroke-width="2.5"/>');}});
  s.atoms.forEach(function(a){o.push('<text x="'+a[1]+'" y="'+(a[2]+8)+'" text-anchor="middle" font-family="Nunito, sans-serif" font-size="24" font-weight="800" fill="#1f2430">'+a[0]+'</text>');});return o.join('');}
function show(){var s=D[cur];g.innerHTML=lineMode?lineSVG(s):dotSVG(s);msg.innerHTML='<b>'+cur+':</b> '+s.txt;
  pk.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.k===cur);});document.getElementById('dots-line').textContent=lineMode?'Show as electron dots':'Show as lines';}
Object.keys(D).forEach(function(k){var b=document.createElement('button');b.dataset.k=k;b.textContent=k;b.onclick=function(){cur=k;show();};pk.appendChild(b);});
document.getElementById('dots-line').onclick=function(){lineMode=!lineMode;show();};
show();
})();
