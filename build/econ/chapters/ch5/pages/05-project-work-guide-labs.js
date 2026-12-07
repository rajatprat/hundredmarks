(function(){
// [question, points for Always, Sometimes, Never]
var Q=[['Do you ask for a bill (cash memo) when you buy something costly?',2,1,0],
 ['Do you check the MRP before paying?',2,1,0],
 ['When you find you have been cheated, do you complain to the seller?',2,1,0],
 ['Have you been able to convince the seller that you were cheated?',2,1,0],
 ['Do you just grumble and accept it as your fate when cheated?',0,1,2],
 ['Do you look for the ISI mark, expiry date etc.?',2,1,0],
 ['If the expiry date is only a month away, do you insist on a fresh packet?',2,1,0],
 ['Do you weigh a new gas cylinder or old newspapers yourself?',2,1,0],
 ['Do you object if a vegetable seller uses stones instead of proper weights?',2,1,0],
 ['Do very brightly coloured vegetables make you suspect artificial colour?',2,1,0]];
var A=[],saved=[];
function draw(){var h='';Q.forEach(function(q,i){h+='<div style="margin:8px 0;font-size:14px"><div>'+(i+1)+'. '+q[0]+'</div><div class="pick" style="margin-top:4px">';['Always','Sometimes','Never'].forEach(function(l,k){h+='<button type="button" data-q="'+i+'" data-k="'+k+'"'+(A[i]===k?' style="background:#dbeafe;font-weight:700"':'')+'>'+l+'</button>';});h+='</div></div>';});
 $('sv-g').innerHTML=h;$('sv-g').querySelectorAll('button').forEach(function(b){b.onclick=function(){A[+b.dataset.q]=+b.dataset.k;draw();};});score();}
function score(){var n=0,s=0;Q.forEach(function(q,i){if(A[i]!==undefined){n++;s+=q[1+A[i]];}});
 if(!n){$('sv-o').innerHTML='Tap one answer for each question.';return;}
 var lvl=s>=15?'<b class="ok">Alert consumer</b>':(s>=9?'<b>Partly alert</b>':'<b class="bad">Easily exploited</b>');
 $('sv-o').innerHTML='Answered '+n+'/10 · score <b>'+s+'</b>/20 · '+lvl+(n<10?' (finish all 10)':'')+'<br><small>Question 5 is scored in reverse: "Never" grumbling silently is the alert answer.</small>';}
$('sv-s').onclick=function(){var n=Object.keys(A).length;if(n<10){$('sv-o').innerHTML='Answer all 10 questions first.';return;}var s=0;Q.forEach(function(q,i){s+=q[1+A[i]];});saved.push(s);A=[];draw();
 var avg=saved.reduce(function(a,b){return a+b;},0)/saved.length,al=saved.filter(function(x){return x>=15;}).length;
 $('sv-t').innerHTML='<b>Respondents so far: '+saved.length+'</b> · scores: '+saved.join(', ')+' · average <b>'+(Math.round(avg*10)/10)+'</b>/20 · alert consumers: <b>'+al+' of '+saved.length+'</b>. Copy these into your report.';};
$('sv-c').onclick=function(){A=[];draw();};draw();
})();
