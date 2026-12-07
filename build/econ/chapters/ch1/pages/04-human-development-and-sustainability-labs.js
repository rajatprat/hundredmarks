(function(){
var D=[['Sri Lanka',12616,77.5,10.8,89],['India',9047,72,6.9,130],['Myanmar',4919,66.9,6.4,150],['Pakistan',5501,67.6,4.3,168],['Nepal',4726,70.4,4.5,145],['Bangladesh',8498,74.7,6.8,130]];
var K=[['GNI per capita (2021 PPP $)',1,14000,function(v){return '$'+v.toLocaleString('en-US');},'Higher is better. Sri Lanka ($12,616) leads; India ($9,047) is second; Nepal ($4,726) is last.'],
 ['Life expectancy (years)',2,80,function(v){return v+' yrs';},'Higher is better. Sri Lanka 77.5 and Bangladesh 74.7 are ahead of India (72), even though Bangladesh has lower income. Nepal (70.4) is behind India.'],
 ['Mean years of schooling (25+)',3,12,function(v){return v+' yrs';},'Higher is better. Sri Lanka 10.8 years; India 6.9; Pakistan only 4.3.'],
 ['HDI rank (of 193)',4,193,function(v){return '#'+v;},'<b>Lower rank number is better.</b> Sri Lanka 89; India and Bangladesh tied at 130; Nepal 145; Myanmar 150; Pakistan 168.']];
function draw(k){var rows=D.slice().sort(function(a,b){return k[1]===4?a[4]-b[4]:b[k[1]]-a[k[1]];}),h='';
 rows.forEach(function(r){var v=r[k[1]],w=k[1]===4?((193-v)/193*100):(v/k[2]*100);h+='<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:13px"><span style="width:80px;text-align:right;'+(r[0]==='India'?'font-weight:800':'')+'">'+r[0]+'</span><div style="flex:1;background:#f1f5f9;border-radius:4px;height:18px"><div style="width:'+w+'%;background:'+(r[0]==='India'?'#e08a00':'#1d6fd6')+';height:18px;border-radius:4px"></div></div><span style="width:76px">'+k[3](v)+'</span></div>';});
 $('hd-g').innerHTML=h+(k[1]===4?'<div style="font-size:12px;color:#64748b">Longer bar = better rank.</div>':'');$('hd-o').innerHTML=k[4];}
var Q=$('hd-q');K.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k[0];b.onclick=function(){draw(k);};Q.appendChild(b);});draw(K[3]);
var O=[['Middle East',836,70],['USA',69,10.5],['World',1732,47]],h='<div style="font-size:13px;font-weight:700;margin:4px 0">Years reserves will last</div>';
O.forEach(function(o){h+='<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:13px"><span style="width:80px;text-align:right">'+o[0]+'</span><div style="flex:1;background:#f1f5f9;border-radius:4px;height:18px"><div style="width:'+(o[2]/80*100)+'%;background:#0f172a;height:18px;border-radius:4px"></div></div><span style="width:150px">'+o[2]+' yrs ('+o[1].toLocaleString('en-US')+' thousand million barrels)</span></div>';});
$('oil-g').innerHTML=h;
sortGame('rn-g',[['r','Renewable','#16a34a'],['n','Non-renewable','#dc2626']],[
 ['Groundwater','r','Replenished by rain, but can be overused (NCERT).','does rain put it back?'],
 ['Crude oil','n','A fixed stock that will run out (NCERT).','can nature make more within our lifetimes?'],
 ['Forests and plants','r','Nature regrows them, if not cut faster than they grow.','do they grow back?'],
 ['Coal','n','Formed over millions of years; a fixed stock.','how long does coal take to form?'],
 ['Crops','r','NCERT\'s own example of a renewable resource.','are crops grown again each season?'],
 ['Natural gas','n','Like oil, a fixed stock in the earth.','is it a fossil fuel?']]);
})();
