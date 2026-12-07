(function(){
var F=['Contest elections','Policies and programmes','Make laws','Form government','Opposition','Shape public opinion','Access to government'];
var N=[['Party leaders announce their candidates for 20 Assembly seats.',0,'Choosing and putting up candidates is the first function: contesting elections.'],
 ['A party releases its manifesto promising free buses for students.',1,'Offering policies and programmes for voters to choose from.'],
 ['MPs vote on a bill exactly as their party leadership directed.',2,'Parties play a decisive role in law-making: members follow the party line.'],
 ['The winning party\'s leaders are sworn in as ministers.',3,'Parties recruit and train leaders and make them ministers: forming and running governments.'],
 ['The party that lost walks out of the Assembly to protest a fuel price hike.',4,'Losing parties criticise the government and mobilise opposition.'],
 ['Women activists of a party hold a demonstration against rising onion and gas prices.',5,'Raising issues and launching agitations shapes public opinion (NCERT uses a photo of exactly this).'],
 ['A villager asks the local party worker to help get her pension started.',6,'Parties give people access to government machinery and welfare schemes; it is easier to approach a local leader than an officer.']];
var cur=null,P=$('fn-q');
N.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent='News '+(i+1);b.onclick=function(){cur=i;show();};P.appendChild(b);});
function show(){var n=N[cur],h='<b>'+n[0]+'</b><br>Which function is this?<div class="pick" style="margin-top:6px">';
 F.forEach(function(f,k){h+='<button type="button" data-k="'+k+'">'+f+'</button>';});h+='</div><div class="fnfb"></div>';$('fn-o').innerHTML=h;
 $('fn-o').querySelectorAll('button').forEach(function(b){b.onclick=function(){var k=+b.dataset.k,ok=k===n[1];$('fn-o').querySelector('.fnfb').innerHTML=ok?'<b style="color:#15803d">Correct.</b> '+n[2]:'<b style="color:#b91c1c">Not quite.</b> Think again: who is doing what, and for what purpose?';};});}
$('fn-o').innerHTML='Tap a news item, then choose the function it shows.';
var T=[['Trust is low','In South Asia, more people say they have "not much" or "no" trust in political parties than those who have "some" or "great" trust.'],
 ['Same everywhere','The same is true in most other democracies: parties are among the <b>least trusted</b> institutions all over the world.'],
 ['But participation is high','The proportion of Indians who said they were <b>members</b> of a party was higher than in many advanced countries like Canada, Japan, Spain and South Korea.'],
 ['Membership rising','Over the last three decades, the share of Indians reporting party membership has <b>gone up steadily</b>.'],
 ['Closeness rising','The share who feel <b>"close to a political party"</b> has also gone up in India.'],
 ['So?','People don\'t fully trust parties, yet they join them and feel close to them, partly because parties give access to government (function 7). The "crisis" is only partly true for India.']];
var Q=$('tr-q');T.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){$('tr-o').innerHTML=t[1];};Q.appendChild(b);});
$('tr-o').innerHTML='Tap each finding in order. Source: SDSA Team, State of Democracy in South Asia, 2007 (as in NCERT).';
})();
