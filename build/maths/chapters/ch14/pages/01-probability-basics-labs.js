(function(){
var CFG={coin:{p:1/2,ps:'1/2',lab:'heads',roll:function(){return Math.random()<0.5;}},six:{p:1/6,ps:'1/6',lab:'sixes',roll:function(){return Math.floor(Math.random()*6)+1===6;}},
 even:{p:1/2,ps:'3/6 = 1/2',lab:'even numbers',roll:function(){return (Math.floor(Math.random()*6)+1)%2===0;}},gt4:{p:1/3,ps:'2/6 = 1/3',lab:'numbers > 4',roll:function(){return Math.floor(Math.random()*6)+1>4;}}};
var n=0,k=0,hist=[];
function draw(){var c=CFG[$('sim-t').value],W=520,H=170,pl=36,pr=10,pt=10,pb=24;
  var s='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;border:1px solid var(--line);border-radius:10px;background:#fff" role="img" aria-label="running experimental probability">';
  function Y(v){return pt+(1-v)*(H-pt-pb);}
  [0,0.25,0.5,0.75,1].forEach(function(v){s+='<line x1="'+pl+'" y1="'+Y(v)+'" x2="'+(W-pr)+'" y2="'+Y(v)+'" stroke="#eee"/><text x="'+(pl-4)+'" y="'+(Y(v)+4)+'" font-size="10" text-anchor="end">'+v+'</text>';});
  s+='<line x1="'+pl+'" y1="'+Y(c.p)+'" x2="'+(W-pr)+'" y2="'+Y(c.p)+'" stroke="#c62828" stroke-width="2" stroke-dasharray="6 4"/><text x="'+(W-pr)+'" y="'+(Y(c.p)-4)+'" font-size="11" text-anchor="end" fill="#c62828" font-weight="800">theoretical '+c.ps+'</text>';
  if(hist.length>1){var m=hist.length,pts=hist.map(function(v,i){return (pl+i/(m-1)*(W-pl-pr))+','+Y(v);}).join(' ');s+='<polyline points="'+pts+'" fill="none" stroke="#1d6fd6" stroke-width="2"/>';}
  s+='<text x="'+pl+'" y="'+(H-6)+'" font-size="10">trial 1</text><text x="'+(W-pr)+'" y="'+(H-6)+'" font-size="10" text-anchor="end">trial '+n+'</text>';
  $('sim-g').innerHTML=s+'</svg>';
  $('sim-o').innerHTML=n?('Trials: <b>'+n+'</b>, '+c.lab+': <b>'+k+'</b>. Experimental probability = '+k+'/'+n+' = <b>'+(k/n).toFixed(3)+'</b>. Theoretical probability = '+c.ps+' ≈ '+c.p.toFixed(3)+'.<br>'+(n<50?'With few trials the experimental value jumps around.':'With many trials it settles close to the theoretical value (but rarely exactly equal).')):'Press a button to start. The blue line will show k/n after each trial.';}
function go(m){var c=CFG[$('sim-t').value];for(var i=0;i<m;i++){n++;if(c.roll())k++;if(hist.length<4000)hist.push(k/n);else if(n%Math.ceil(n/4000)===0)hist.push(k/n);}draw();}
[1,10,100,1000].forEach(function(m){$('sim-'+m).onclick=function(){go(m);};});
function reset(){n=0;k=0;hist=[];draw();}$('sim-r').onclick=reset;$('sim-t').onchange=reset;reset();
})();
