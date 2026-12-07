(function(){
function men(n,c){var h='';for(var i=0;i<20;i++)h+='<span style="display:inline-block;width:12px;height:12px;margin:1px;border-radius:50%;background:'+(i<n?c:'#e2e8f0')+'"></span>';return '<div style="font-size:13px">Workers: <b>'+n+'</b></div><div>'+h+'</div>';}
function prod(p){return '<div style="font-size:13px;margin-top:6px">Capacitors produced (2000 = 100%)</div><div style="background:#f1f5f9;border-radius:4px;height:20px"><div style="width:'+p+'%;height:20px;border-radius:4px;background:#1d6fd6"></div></div>';}
var Y=[['1992',function(){$('rv-g').innerHTML=men(0,'#16a34a');$('rv-o').innerHTML='Ravi takes a <b>bank loan</b> and starts a company making <b>capacitors</b> (used in tube lights, TVs and other appliances) in <b>Hosur</b>, an industrial town in Tamil Nadu.';}],
 ['By 1995',function(){$('rv-g').innerHTML=men(20,'#16a34a');$('rv-o').innerHTML='Within three years he <b>expands production</b> and has <b>20 workers</b>. His main buyers are Indian TV companies, who buy capacitors in bulk.';}],
 ['2000',function(){$('rv-g').innerHTML=men(20,'#16a34a')+prod(100);$('rv-o').innerHTML='Production in 2000: we take this as our 100% mark, because NCERT compares today\'s output with 2000.';}],
 ['2001',function(){$('rv-g').innerHTML=men(20,'#e08a00')+prod(100);$('rv-o').innerHTML='As per its <b>agreement at the WTO</b>, the government <b>removes restrictions on imports of capacitors</b>. Competition from <b>MNC brands</b> pushes Indian TV companies into simply <b>assembling</b> for MNCs. Those still buying capacitors prefer <b>imports at half Ravi\'s price</b>.';}],
 ['Now',function(){$('rv-g').innerHTML=men(7,'#dc2626')+prod(45);$('rv-o').innerHTML='Ravi produces <b>less than half</b> of what he made in 2000 and has only <b>7 workers</b> (13 jobs lost). Many of his friends in the same business in <b>Hyderabad and Chennai</b> have <b>closed their units</b>.<br><b>Should Ravi just stop?</b> Not necessarily: with better infrastructure, modern technology, cheaper credit and some temporary protection, small units can become competitive, and they employ many workers.';}]];
var q=$('rv-q');Y.forEach(function(y){var b=document.createElement('button');b.type='button';b.textContent=y[0];b.onclick=y[1];q.appendChild(b);});Y[0][1]();
var S=[['Job status','<b>Then:</b> a <b>permanent worker</b> in a Delhi garment export factory.<br><b>Now:</b> a <b>temporary worker</b>, even after several years at the new factory.'],
 ['Benefits','<b>Then:</b> health insurance, provident fund, overtime at double rate.<br><b>Now:</b> <b>none</b> of these benefits.'],
 ['Pay','<b>Then:</b> a regular wage.<br><b>Now:</b> <b>less than half</b> of what she earned earlier. A day off means no wage.'],
 ['Hours','<b>Then:</b> regular hours.<br><b>Now:</b> leaves home at <b>7.30 a.m.</b> and returns at <b>10 p.m.</b>, <b>seven days a week</b>, in a factory 30 km away.'],
 ['What happened?','Her factory <b>closed in the late 1990s</b>. After six months of searching she found this job. Factories closer to her home have widely fluctuating orders and pay even less.']];
var p=$('su-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=function(){$('su-o').innerHTML=s[1];};p.appendChild(b);});
$('su-o').innerHTML='Sushila, 35, has worked many years in Delhi\'s garment export industry. Tap each point to compare then and now.';
sortGame('gl-g',[['g','Gained','#16a34a'],['l','Lost / hardship','#dc2626']],[
 ['Well-off urban consumers','g','More choice, better quality and lower prices.','what happened to choice and prices for them?'],
 ['MNCs investing in phones, cars and fast food in India','g','Investing in India has been beneficial for them.','why have MNCs increased investment?'],
 ['Local companies supplying raw materials to MNCs','g','They prospered with MNC demand.','who buys from these suppliers now?'],
 ['Infosys and other IT service exporters','g','IT services done in India are exported to developed countries.','what new opportunities did IT companies get?'],
 ['Small capacitor makers like Ravi','l','Cheaper imports at half the price cut his sales.','what did imports cost compared to his price?'],
 ['Temporary garment workers like Sushila','l','Lower pay, no benefits, long hours.','compare her job before and after.'],
 ['Small toy and battery makers','l','NCERT lists toys and batteries among industries hit hard by competition.','which industries does NCERT say were hit hard?']]);
})();
