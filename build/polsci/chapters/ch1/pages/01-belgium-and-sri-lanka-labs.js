(function(){
var D='#e08a00',F='#1d6fd6',G='#6b7280',S='#7c3aed',T='#16a34a',I='#86efac';
$('g-bel').innerHTML='<b>Belgium (whole country)</b>'+bar100([['Dutch',59,D],['French',40,F],['German',1,G]],'Belgium: Dutch 59%, French 40%, German 1%');
$('g-bru').innerHTML='<b>Brussels (the capital)</b>'+bar100([['French',80,F],['Dutch',20,D]],'Brussels: French 80%, Dutch 20%');
$('g-sl').innerHTML='<b>Sri Lanka</b>'+bar100([['Sinhala',74,S],['Sri Lankan Tamil',13,T],['Indian Tamil',5,I],['Others',8,'#cbd5e1']],'Sri Lanka: Sinhala 74%, Sri Lankan Tamil 13%, Indian Tamil 5%, others')+'<small>NCERT gives Sinhala 74%, Tamil 18% and Sri Lankan Tamil 13%, so Indian Tamils are the remaining 5%. "Others" fills the bar to 100%.</small>';
var V={
 bel:['Belgium as a whole',[['Dutch',59,D],['French',40,F],['German',1,G]],'Dutch-speakers are the <b>majority</b> (59%). If decisions were made only by majority vote across the country, the Dutch-speakers could outvote everyone else.'],
 bru:['Brussels only',[['French',80,F],['Dutch',20,D]],'Here the French-speakers are the <b>majority</b> (80%) and the Dutch-speakers are a small <b>minority</b> (20%). The same Dutch-speakers who are strong in the country are weak in the capital.'],
 sl:['Sri Lanka as a whole',[['Sinhala',74,S],['Tamil',18,T],['Others',8,'#cbd5e1']],'Sinhala-speakers are a very large <b>majority</b> (74%), about four times the Tamil-speakers (18%). Majority rule alone would give Tamils almost no chance of winning any vote.']};
var Pk=$('mm-q');[['bel','Belgium'],['bru','Brussels'],['sl','Sri Lanka']].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[1];b.onclick=function(){show(t[0]);};Pk.appendChild(b);});
function show(k){var v=V[k];$('mm-g').innerHTML='<b>'+v[0]+'</b>'+bar100(v[1],v[0]);$('mm-o').innerHTML=v[2]+(k==='bru'?'<br><b>This is why Belgium could not simply follow "majority rules": the answer changes depending on whether you look at the country or the capital.</b>':'');}
show('bel');
})();
