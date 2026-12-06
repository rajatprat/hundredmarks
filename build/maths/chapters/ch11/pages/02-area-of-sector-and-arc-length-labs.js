(function(){
$('g-q8').innerHTML=geoSVG({pts:{A:[0,0],B:[15,0],C:[15,15],D:[0,15],E:[5,0],F:[0,5]},wedge:[['A',5,0,90,{fill:'rgba(46,125,50,.35)'}],['A',10,0,90,{fill:'rgba(46,125,50,.12)'}]],segs:[['A','B'],['B','C'],['C','D'],['D','A'],['A','E',{color:'#c62828',w:3}]],lens:[['A','E','5 m rope',-1],['B','C','15 m',-1]],hide:['E','F'],off:{A:[-1,-1]},W:270,label:'Ex 11.1 Q8: dark 5 m, light 10 m'});
function nm(x){return String(Math.round(x*100)/100);}
var Pk=$('sc-q');[['Ex 11.1 Q1',['6','60','227']],['Q3 (clock, 30°)',['14','30','227']],['Q5 (21 cm, 60°)',['21','60','227']],['Example 1',['4','30','314']],['Q12 lighthouse (km)',['16.5','80','314','km']],['Q11 one wiper',['25','115','227']]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('sc-r').value=t[1][0];$('sc-t').value=t[1][1];$('sc-p').value=t[1][2];$('sc-u').value=t[1][3]||'cm';run();};Pk.appendChild(b);});
function run(){var r=Qp($('sc-r').value||''),t=Qp($('sc-t').value||''),E=$('sc-e'),O=$('sc-o');E.textContent='';
  if(!r||r.n<=0||!t||t.n<=0||t.n/t.d>360){E.textContent='Enter a positive radius and an angle from 0° to 360°.';O.innerHTML='';$('sc-g').innerHTML='';return;}
  var pi=$('sc-p').value==='227'?Q(22,7):Q(157,50),ps=$('sc-p').value==='227'?'22/7':'3.14',rs=$('sc-r').value.trim(),ts=$('sc-t').value.trim();
  var fr=Qdiv(t,Q(360)),area=Qmul(fr,Qmul(pi,Qmul(r,r))),arc=Qmul(fr,Qmul(Q(2),Qmul(pi,r))),per=Qadd(arc,Qmul(Q(2),r));
  function show(q){var v=q.n/q.d;return q.d===1?String(q.n):(Qs(q)+' ≈ '+nm(v));}
  var u=$('sc-u').value,full=t.n===360*t.d,L=[];
  L.push('Fraction of the circle = '+ts+'/360 = <b>'+Qs(fr)+'</b>');
  L.push('Area = '+Qs(fr)+' × '+ps+' × '+rs+'² = <b>'+show(area)+' '+u+'²</b>');
  L.push('Arc = '+Qs(fr)+' × 2 × '+ps+' × '+rs+' = <b>'+show(arc)+' '+u+'</b>');
  if(full)L.push('θ = 360°: this is the whole circle, so its perimeter is just the circumference, '+show(arc)+' '+u+'.');
  else{L.push('Perimeter = 2 × '+rs+' + arc = <b>'+show(per)+' '+u+'</b>');
    L.push('Major sector (angle '+nm(360-t.n/t.d)+'°): area = '+show(Qsub(Qmul(pi,Qmul(r,r)),area))+' '+u+'²');}
  O.innerHTML=L.join('<br>');
  var T=t.n/t.d;$('sc-g').innerHTML=geoSVG({pts:{O:[0,0],A:[3,0],B:[3*Math.cos(T*Math.PI/180),3*Math.sin(T*Math.PI/180)]},circ:[['O',3,{color:'#c4b5fd',w:1.5}]],wedge:[['O',3,0,T,{fill:'rgba(109,40,217,.30)',color:'#6d28d9',w:2.4}]],ang:T<=180?[['A','O','B',ts+'°',1]]:[],hide:['A','B'],off:{O:[-1,-1]},W:280,label:'Your sector'});}
$('sc-go').onclick=run;['sc-r','sc-t'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();
})();
