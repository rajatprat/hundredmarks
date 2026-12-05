(function(){
var L=Lab('lab-fire','<b>Your turn:</b> the small tube of dilute sulphuric acid is hanging inside the bottle of sodium hydrogencarbonate. Tilt the bottle towards the candle.');
L.btn('tilt').addEventListener('click',async function(){var my=L.tok;this.disabled=true;
  var bt=L.$('fe-bottle'),jet=L.$('fe-jet'),fl=L.$('fe-flame'),sm=L.$('fe-smoke'),last=0;
  bt.style.transform='rotate(20deg)';
  if(!await L.wait(900,my))return;
  L.$('fe-acid').setAttribute('opacity',0);L.$('fe-liq').setAttribute('fill','#eef3f7');
  L.sign('gas');L.say('The acid mixed with the sodium hydrogencarbonate. <b>Whoosh!</b> Carbon dioxide and froth rush out of the nozzle…');
  jet.setAttribute('opacity',1);
  var ok=await L.tw(3000,function(t){
    if(t-last>.015){last=t;var c=L.dot(jet,{cx:361,cy:106,r:rand(3,6).toFixed(1)}),dy=rand(-10,10);L.tw(700,function(u){c.setAttribute('cx',(361+125*u).toFixed(1));c.setAttribute('cy',(106+55*u+dy*u).toFixed(1));c.setAttribute('r',(4+8*u).toFixed(1));c.setAttribute('opacity',(1-u*.6).toFixed(2));},my).then(function(){c.remove();});}
    if(t>.35){var f=Math.max(0,1-(t-.35)/.25);fl.setAttribute('opacity',f.toFixed(2));sm.setAttribute('opacity',(1-f).toFixed(2));}},my);
  if(!ok)return;
  jet.setAttribute('opacity',0);bt.style.transform='';L.$('fe-cl').textContent='Candle put out!';
  L.say('<b>The candle went out!</b> 2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub>. Carbon dioxide does not support burning and cuts off oxygen from the flame.');});
})();
