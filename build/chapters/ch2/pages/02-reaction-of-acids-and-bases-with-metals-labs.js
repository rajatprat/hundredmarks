(function(){
var S=[{n:'Zinc + dil. H₂SO₄',rate:1,h2:true,col:'#dceaf7',msg:'Bubbles on the zinc! The gas is filling soap bubbles that float up. Zn + H<sub>2</sub>SO<sub>4</sub> → ZnSO<sub>4</sub> + H<sub>2</sub>.'},
 {n:'Zinc + dil. HCl',rate:1,h2:true,col:'#dceaf7',msg:'Bubbles on the zinc, just like with sulphuric acid. Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>.'},
 {n:'Zinc + acetic acid',rate:.3,h2:true,col:'#e6eef6',msg:'Bubbles come, but <b>slowly</b>. Acetic acid is a <b>weak acid</b>, so it reacts more gently.'},
 {n:'Zinc + dil. HNO₃',rate:.8,h2:false,col:'#dceaf7',msg:'Gas is coming out… but is it hydrogen? Test it with the candle.'},
 {n:'Zinc + NaOH (warm)',rate:.6,h2:true,col:'#e3ecf4',msg:'Even with a <b>base</b>, bubbles form on the zinc. 2NaOH + Zn → Na<sub>2</sub>ZnO<sub>2</sub> (sodium zincate) + H<sub>2</sub>.'}];
var cur=0,running=false,soapCount=0;
var L=Lab('lab-zn2','');
function intro(){L.$('z2-lbl').textContent=S[cur].n;[0,1,2,3,4].forEach(function(i){L.btn('s'+i).classList.toggle('on',i===cur);});
  L.btn('candle').disabled=true;running=false;soapCount=0;
  L.say('<b>Your turn:</b> the test tube has zinc granules. Choose what to add (now: '+S[cur].n.split('+ ')[1]+') and click <b>Add to zinc</b>.');}
L.onReset=intro;intro();
[0,1,2,3,4].forEach(function(i){L.btn('s'+i).addEventListener('click',function(){cur=i;L.reset();});});
L.btn('go').addEventListener('click',async function(){
  var my=L.tok,s=S[cur];this.disabled=true;running=true;L.$('z2-liq').setAttribute('fill',s.col);
  var bub=L.$('z2-bub'),soap=L.$('z2-soap'),last=0,lastS=0;
  L.sign('gas');L.say(s.msg);
  var t0=performance.now();
  (function loop(n){if(my!==L.tok)return;var el=n-t0;
    if(n-last>110/s.rate){last=n;var x=rand(126,154),y0=rand(258,272),b=L.dot(bub,{cx:x.toFixed(1),cy:y0.toFixed(1),r:rand(1.5,3).toFixed(1)});
      L.tw(900,function(u){b.setAttribute('cy',(y0-(y0-152)*u).toFixed(1));},my).then(function(){b.remove();});}
    if(el>1200&&n-lastS>1500/s.rate){lastS=n;soapCount++;
      var sx=rand(370,420),sb=L.dot(soap,{cx:sx.toFixed(1),cy:262,r:2,fill:'#ffffff','fill-opacity':.35,stroke:'#9fb7d8','stroke-width':1.2});
      L.tw(3200,function(u){sb.setAttribute('r',(2+12*Math.min(1,u*3)).toFixed(1));sb.setAttribute('cy',(262-(s.h2?200:120)*Math.max(0,u-.25)).toFixed(1));sb.setAttribute('cx',(sx+30*Math.max(0,u-.25)).toFixed(1));if(!s.h2&&u>.6)sb.setAttribute('opacity',(1-(u-.6)/.4).toFixed(2));},my).then(function(){sb.remove();});
      if(soapCount===2)L.btn('candle').disabled=false;}
    requestAnimationFrame(loop);})(t0);
});
L.btn('candle').addEventListener('click',async function(){
  var my=L.tok,s=S[cur],c=L.$('z2-candle'),pop=L.$('z2-pop');c.setAttribute('opacity',1);
  if(!await L.wait(500,my))return;
  if(s.h2){await L.tw(700,function(t){pop.setAttribute('opacity',(t<.2?t*5:1-(t-.2)/.8).toFixed(2));},my);
    L.say('<b>POP!</b> The gas-filled bubble burns with a pop sound. The gas is <b>hydrogen</b>. '+(cur===4?'So a metal can give hydrogen with a base too (but only some metals, like zinc).':'Acid + Metal → Salt + Hydrogen gas.'));}
  else L.say('<b>No pop.</b> The gas is <b>not hydrogen</b>. Nitric acid is a strong oxidising agent: it turns the hydrogen into water and gives off oxides of nitrogen instead. Nitric acid is the exception.');
});
})();
