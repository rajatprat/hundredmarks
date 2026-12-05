(function(){
var d=78,cy=130;
function chain(n,x0){var a=[],b=[];for(var i=0;i<n;i++){a.push(['C',x0+i*d,cy]);if(i)b.push([i-1,i,1]);}return {atoms:a,bonds:b};}
function ringS(n,r,dbl){var a=[],b=[];for(var i=0;i<n;i++){var t=i*2*Math.PI/n-Math.PI/2;a.push(['C',320+r*Math.cos(t),cy+r*Math.sin(t)]);b.push([i,(i+1)%n,dbl&&i%2===0?2:1]);}return {atoms:a,bonds:b};}
var M={
 'Butane (straight)':[function(){return chain(4,203);},'C₄H₁₀','A straight chain of 4 carbons.'],
 'Butane (branched)':[function(){return {atoms:[['C',242,cy],['C',320,cy],['C',398,cy],['C',320,cy-d+20]],bonds:[[0,1,1],[1,2,1],[1,3,1]]};},'C₄H₁₀','3 carbons in a row with 1 carbon branching from the middle. Same formula C₄H₁₀ as straight butane: they are <b>structural isomers</b>.'],
 'Pentane: straight':[function(){return chain(5,164);},'C₅H₁₂','Isomer 1 of pentane: straight chain of 5 carbons (n-pentane).'],
 'Pentane: one branch':[function(){var s=chain(4,203);s.atoms.push(['C',281,cy-d+20]);s.bonds.push([1,4,1]);return s;},'C₅H₁₂','Isomer 2: a 4-carbon chain with a branch on the 2nd carbon (2-methylbutane).'],
 'Pentane: two branches':[function(){var s=chain(3,242);s.atoms.push(['C',320,cy-d+20]);s.atoms.push(['C',320,cy+d-20]);s.bonds.push([1,3,1]);s.bonds.push([1,4,1]);return s;},'C₅H₁₂','Isomer 3: a 3-carbon chain with 2 branches on the middle carbon (2,2-dimethylpropane). Pentane has exactly 3 isomers.'],
 'Cyclopentane':[function(){return ringS(5,62);},'C₅H₁₀','5 carbons in a ring, single bonds only, each carbon with 2 H: C₅H₁₀.'],
 'Cyclohexane':[function(){return ringS(6,66);},'C₆H₁₂','6 carbons in a ring, single bonds only: saturated, C₆H₁₂.'],
 'Benzene':[function(){return ringS(6,66,true);},'C₆H₆','6 carbons in a ring with alternating single and double bonds, 1 H on each carbon: C₆H₆ (unsaturated).']};
var cur='Butane (straight)',mode='full',g=document.getElementById('iso-g'),pk=document.getElementById('iso-pick');
function show(){var m=M[cur],s=m[0](),k=mode==='dot'?1.3:1;s.atoms=s.atoms.map(function(a){return [a[0],320+(a[1]-320)*k,cy+(a[2]-cy)*k];});var hs=autoH(s,mode==='dot'?54:44);
  g.innerHTML=mode==='skel'?lineSVG(s,{fs:20}):mode==='full'?lineSVG(hs,{fs:18}):dotSVG({atoms:hs.atoms,bonds:hs.bonds,lone:[]}).replace(/font-size="24"/g,'font-size="18"');
  document.getElementById('iso-msg').innerHTML='<b>'+cur+'</b>, '+m[1]+'. '+m[2];
  pk.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.k===cur);});document.querySelectorAll('#iso-mode button').forEach(function(b){b.classList.toggle('on',b.dataset.m===mode);});}
Object.keys(M).forEach(function(k){var b=document.createElement('button');b.dataset.k=k;b.textContent=k;b.onclick=function(){cur=k;show();};pk.appendChild(b);});
document.querySelectorAll('#iso-mode button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;show();};});
show();
})();
