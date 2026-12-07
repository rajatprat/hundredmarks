(function(){
sortGame('pp-g',[['pu','Public sector','#1d6fd6'],['pr','Private sector','#e08a00']],[
 ['Indian Railways','pu','Owned and run by the government (NCERT\'s example).','who owns the trains and stations?'],
 ['A post office','pu','A government service (NCERT\'s example).','who runs the post office?'],
 ['Tata Steel (earlier TISCO)','pr','Owned by a private company (NCERT\'s example).','is this a government or private company?'],
 ['Reliance Industries','pr','A privately owned company (NCERT\'s example).','who owns this company?'],
 ['A government hospital','pu','Run by the government, funded by taxes.','who pays the doctors\' salaries?'],
 ['A private school charging high fees','pr','Run by private owners; fees cover costs and profit.','who owns the school?'],
 ['A ration shop under the PDS','pu','Part of the government\'s Public Distribution System.','whose grain is sold here at low prices?'],
 ['A neighbourhood mobile repair shop','pr','Owned by an individual for profit.','who owns the shop?']]);
var W=[['1. Too big for private firms','Some things needed by society as a whole the private sector will not provide at a reasonable cost: they need very large sums of money; collecting money from thousands of users is hard; and private firms would charge a high rate. Examples: <b>roads, bridges, railways, harbours, electricity generation, irrigation through dams</b>. So the government undertakes this heavy spending and makes them available to everyone.'],
 ['2. Support for production','Some activities need government support or private production may not continue. Selling electricity at the full cost of generation could push up costs so much that many small units shut down; so the government supplies <b>electricity at affordable rates</b> and bears part of the cost. Similarly, it <b>buys wheat and rice from farmers at a "fair price"</b>, stores them in godowns and sells them cheaper through <b>ration shops</b>, supporting both farmers and consumers.'],
 ['3. Primary responsibilities','Some activities are the government\'s <b>primary responsibility</b>: health and education for all (especially quality elementary education), safe drinking water, housing for the poor, food and nutrition, and taking care of the poorest and most ignored regions through increased spending.']];
var P=$('ws-q');W.forEach(function(w){var b=document.createElement('button');b.type='button';b.textContent=w[0];b.onclick=function(){$('ws-o').innerHTML=w[1];};P.appendChild(b);});
$('ws-o').innerHTML='Tap each reason.';
})();
