(function(){
sortGame('pm-g',[['p','Prudential (better outcomes)','#e08a00'],['m','Moral (right in itself)','#1d6fd6']],[
 ['It reduces the possibility of conflict between social groups','p','Less conflict is an outcome, so it is prudential.','this is about what the result will be: less conflict.'],
 ['It ensures the stability of political order','p','Stability is a gain; prudential reasons count gains and losses.','stability is an outcome, not a value in itself.'],
 ['Majority domination looks attractive now but undermines unity in the long run','p','This weighs short-run gain against long-run loss: prudence.','this compares gains and losses over time.'],
 ['It is the very spirit of democracy','m','This values power-sharing because of what democracy means.','this says power-sharing is right in itself, not because of its results.'],
 ['People have a right to be consulted on how they are governed','m','A right is a moral claim.','a right is about what is fair, not about outcomes.'],
 ['A legitimate government is one where citizens acquire a stake through participation','m','Legitimacy and participation are democratic values.','this is about what makes government rightful.'],
 ['Giving power to panchayats reduces corruption and increases efficiency','p','Less corruption, more efficiency: outcomes (this is from NCERT Exercise Q5).','corruption and efficiency are results.'],
 ['Power belongs in the hands of the people','m','A statement of principle about democracy.','this is a principle, not a calculation of results.']]);
var K={
 reg:['Adopt the "regular" rules (Khalil\'s view)','<b>For:</b> every citizen, whatever their community, could reach any post. Khalil, who follows neither religion, would not be shut out. This treats people as individuals and gives equal opportunity.<br><b>Against:</b> Muslims are now a clear majority. With plain majority voting, Christians might fear permanent exclusion from the top posts, the trust built after the civil war could break, and the old fears (seeking outside protection or unification with Syria) could return. This is exactly the Sri Lanka risk.'],
 old:['Keep the old rules (the elders\' view)','<b>For:</b> the pact ended a bloody civil war and has kept peace; every major community is guaranteed a share of power, so none feels shut out. This is a strong prudential reason.<br><b>Against:</b> posts are reserved by religion, not by merit or votes; people like Khalil who do not identify with one community can never reach them; and the pact was based on population figures that have since changed.'],
 mid:['Something else: change slowly, by agreement','<b>Example ideas:</b> keep guaranteed shares for now but let all communities, together, review the pact; or rotate the top posts among communities; or reserve a share of posts while opening others to everyone.<br><b>Why this can work:</b> it respects the main lesson of the chapter: changes to power-sharing should come from <b>mutual agreement</b>, as in Belgium, not be imposed by the group that is now larger.']};
var Pk=$('kd-q');Object.keys(K).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=K[k][0];b.onclick=function(){$('kd-o').innerHTML='<b>'+K[k][0]+'</b><br>'+K[k][1];};Pk.appendChild(b);});
$('kd-o').innerHTML='Tap an option to see the arguments for and against it.';
})();
