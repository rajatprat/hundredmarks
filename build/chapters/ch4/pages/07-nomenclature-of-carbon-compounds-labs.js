(function(){
var STEM=['','meth','eth','prop','but','pent','hex'];
var G=[{k:'ane',l:'Alkane',min:1},{k:'ene',l:'-ene (double bond)',min:2},{k:'yne',l:'-yne (triple bond)',min:2},{k:'Cl',l:'chloro-',min:1},{k:'Br',l:'bromo-',min:1},{k:'OH',l:'-ol',min:1},{k:'CHO',l:'-al',min:1},{k:'CO',l:'-one',min:3},{k:'COOH',l:'-oic acid',min:1}];
function spec(n,k){var b=[];for(var i=0;i<n-1;i++)b.push(1);if(k==='ene'&&n>1)b[n-2]=2;if(k==='yne'&&n>1)b[n-2]=3;
  return {n:n,bonds:b,fg:['Cl','Br','OH','CHO','CO','COOH'].indexOf(k)>=0?k:null};}
function nameParts(n,k){var s=STEM[n];
  if(k==='ane')return [s+'ane','',s,'ane'];if(k==='ene')return [s+'ene','',s,'ene'];if(k==='yne')return [s+'yne','',s,'yne'];
  if(k==='Cl')return ['chloro'+s+'ane','chloro',s,'ane'];if(k==='Br')return ['bromo'+s+'ane','bromo',s,'ane'];
  if(k==='OH')return [s+'anol','',s,'an(e) + ol'];if(k==='CHO')return [s+'anal','',s,'an(e) + al'];if(k==='CO')return [s+'anone','',s,'an(e) + one'];return [s+'anoic acid','',s,'an(e) + oic acid'];}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1);}
var cur=5,nr=document.getElementById('nm-n'),pk=document.getElementById('nm-g');
function draw(){var g=G[cur],n=+nr.value,note='';if(n<g.min){n=g.min;nr.value=n;note=g.k==='CO'?' A ketone needs at least 3 carbons.':' A double or triple bond needs at least 2 carbons.';}
  document.getElementById('nm-nl').textContent=n;var r=chainSVG(spec(n,g.k));
  fitChain(document.getElementById('nm-svg'),document.getElementById('nm-gr'),r);
  pk.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i===cur);});
  var p=nameParts(n,g.k);
  document.getElementById('nm-out').innerHTML='<b style="font-size:1.15em">'+cap(p[0])+'</b> ('+fmt(r.formula)+')<br><span style="color:#5b6272">'+(p[1]?'prefix <b>'+p[1]+'</b> + ':'')+n+' carbon'+(n>1?'s':'')+' → stem <b>'+p[2]+'</b> + <b>'+p[3]+'</b></span>'+(note?'<br>'+note:'');}
G.forEach(function(g,i){var b=document.createElement('button');b.textContent=g.l;b.onclick=function(){cur=i;draw();};pk.appendChild(b);});
nr.addEventListener('input',draw);draw();
/* quiz */
var last=-1;
function q(){var n,k,i;do{k=Math.floor(Math.random()*G.length);n=G[k].min+Math.floor(Math.random()*(6-G[k].min+1));i=k*10+n;}while(i===last);last=i;
  var r=chainSVG(spec(n,G[k].k));fitChain(document.getElementById('qz-svg'),document.getElementById('qz-g'),r);
  var right=nameParts(n,G[k].k)[0],opts=[right],tries=0;
  while(opts.length<4&&tries<50){tries++;var k2=Math.random()<.5?k:Math.floor(Math.random()*G.length),n2=Math.max(G[k2].min,Math.min(6,n+[-1,0,1][Math.floor(Math.random()*3)]));var w=nameParts(n2,G[k2].k)[0];if(opts.indexOf(w)<0)opts.push(w);}
  opts.sort(function(){return Math.random()-.5;});var box=document.getElementById('qz-opts');box.innerHTML='';document.getElementById('qz-msg').innerHTML='Count the carbons, find the group, then pick the name.';
  opts.forEach(function(o){var b=document.createElement('button');b.textContent=cap(o);b.onclick=function(){if(o===right){b.classList.add('on');document.getElementById('qz-msg').innerHTML='<b>Correct!</b> '+cap(right)+', '+fmt(r.formula)+'.';}else{b.style.textDecoration='line-through';document.getElementById('qz-msg').innerHTML='Not quite. Count the carbons again, including the carbon in –CHO, –COOH or C=O.';}};box.appendChild(b);});}
document.getElementById('qz-next').onclick=q;q();
})();
