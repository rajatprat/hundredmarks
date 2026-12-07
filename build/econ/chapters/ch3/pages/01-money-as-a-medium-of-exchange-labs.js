(function(){
var P=[['Wheat farmer','wheat','clothes'],['Weaver','clothes','shoes'],['Potter','pots','wheat']],have,tries,log;
function reset(){have='shoes';tries=0;log=[];draw();$('bt-o').innerHTML='You hold: <b>shoes</b>. Goal: <b>wheat</b>. Each person has something and wants something. Tap someone.';}
function draw(){var q=$('bt-q');q.innerHTML='';P.forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[0]+' (has '+p[1]+')';b.onclick=function(){offer(p);};q.appendChild(b);});}
function offer(p){if(have==='wheat'){$('bt-o').innerHTML+='<br>You already have wheat. Tap <b>Start again</b> or try with money.';return;}tries++;
 if(p[2]===have){log.push(have+' → '+p[1]);have=p[1];
  $('bt-o').innerHTML='<span class="ok">Trade!</span> The '+p[0].toLowerCase()+' wanted '+p[2]+'. You now hold <b>'+have+'</b>.'+(have==='wheat'?'<br><b>Done in '+tries+' attempts and '+log.length+' trades ('+log.join(', ')+').</b> You needed an extra trade only because the farmer did not want shoes. In a real village with hundreds of goods, finding such a chain could take days.':'');}
 else $('bt-o').innerHTML='<span class="bad">No trade.</span> The '+p[0].toLowerCase()+' says: "I don\'t want '+have+'. I want '+p[2]+'." There is no double coincidence of wants. You still hold <b>'+have+'</b>.';}
$('bt-m').onclick=function(){$('bt-o').innerHTML='<b>With money:</b><br>Step 1: sell shoes to <i>anyone</i> who needs shoes (here, the weaver) → you get ₹ money.<br>Step 2: pay the wheat farmer in ₹ → you get <b>wheat</b>.<br>The farmer accepts money even though he wants clothes, because he can buy clothes with it. <b>No double coincidence needed.</b>';};
$('bt-r').onclick=reset;reset();
timeline('hm-t',[
 ['Early ages','Grain and cattle','Since very early ages, Indians used <b>grains and cattle</b> as money. They were useful in themselves (you could eat grain, use cattle), so people accepted them.',''],
 ['~2,500 years ago','Punch-marked coins','Some of the earliest Indian coins: pieces of silver stamped with symbols (punch marks). Metallic coins of <b>gold, silver and copper</b> began a phase that lasted well into the 20th century.',''],
 ['Gupta age','Gold coins','The Gupta rulers issued fine gold coins. The coin was valuable because of the metal it contained.',''],
 ['Tughlaq & Mughal','Tughlaq coin, Akbar\'s gold mohur','Medieval rulers issued their own coins. NCERT shows a Tughlaq coin and a gold <b>mohur</b> from Akbar\'s reign.',''],
 ['Modern','Paper notes and coins','Today\'s <b>currency</b>: paper notes and coins with <b>no use of their own</b>, not made of precious metal. Accepted because the government authorises them.','good'],
 ['Modern','Bank deposits and digital money','Money kept in bank accounts (<b>demand deposits</b>) moves by cheque, card or UPI. This too is money in the modern economy.','good']]);
})();
