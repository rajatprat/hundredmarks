(function(){
var D=[['Scheduled Tribes',45.8,35.6],['Scheduled Castes',35.9,38.3],['Other Backward Classes',27.0,29.5],['Muslim Upper Castes',26.8,34.2],['Hindu Upper Castes',11.7,9.9],['Christian Upper Castes',9.6,5.4],['Sikh Upper Castes',0.0,4.9],['Other Upper Castes',16.0,2.7],['All Groups',27.0,23.4]];
function draw(k){var h='';D.forEach(function(d){var v=d[k],all=d[0]==='All Groups';
 h+='<div style="display:flex;align-items:center;gap:8px;margin:4px 0;font-size:13px"><span style="width:150px;text-align:right'+(all?';font-weight:800':'')+'">'+d[0]+'</span><div style="flex:1;background:#f1f5f9;border-radius:4px;height:16px"><div style="width:'+(v/50*100)+'%;background:'+(all?'#0f172a':(k===1?'#16a34a':'#1d6fd6'))+';height:16px;border-radius:4px"></div></div><span style="width:40px">'+v.toFixed(1)+'</span></div>';});
 $('pv-g').innerHTML=h+'<div style="font-size:12px;color:#64748b">"Upper caste" here means not SC, ST or OBC. Poverty line: ₹327 per person per month (rural), ₹454 (urban). Source: NSSO 55th Round, 1999–2000.</div>';
 $('pv-o').innerHTML=k===1?'<b>Rural:</b> 45.8% of Scheduled Tribes and 35.9% of Scheduled Castes were poor, against 11.7% of Hindu upper castes. The old hierarchy shows in the numbers.':'<b>Urban:</b> Scheduled Castes (38.3%) and Scheduled Tribes (35.6%) are again far poorer than Hindu (9.9%) or Christian (5.4%) upper castes. Muslim upper castes (34.2%) also have a high poverty rate in cities.';}
var P=$('pv-q');[['Rural',1],['Urban',2]].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){draw(t[1]);};P.appendChild(b);});draw(1);
var F=[['One-caste seats?','<b>No parliamentary constituency</b> in India has a clear majority of one single caste. So every candidate and party must win the confidence of <b>more than one caste and community</b>.'],
 ['"Vote banks"','<b>No party wins all the votes</b> of a caste or community. Calling a caste a party\'s "vote bank" only means that a <b>large proportion</b> of that caste votes for it.'],
 ['Same-caste candidates','Many parties may put up candidates from the <b>same caste</b> where that caste is believed to dominate. Then some voters have several candidates from their caste, and many have <b>none</b>.'],
 ['Sitting MPs lose','The ruling party and sitting MPs or MLAs <b>frequently lose</b> elections in India. That could not happen if castes and communities were frozen in their political preferences.']];
var Q=$('el-q');F.forEach(function(f){var b=document.createElement('button');b.type='button';b.textContent=f[0];b.onclick=function(){$('el-o').innerHTML=f[1];};Q.appendChild(b);});
$('el-o').innerHTML='Myth: "Elections in India are all about caste and nothing else." Tap each of NCERT\'s four facts that prove this false.';
sortGame('cp-g',[['cip','Caste in politics','#1d6fd6'],['pic','Politics in caste','#e08a00']],[
 ['A party picks a candidate after studying the caste make-up of a constituency.','cip','Caste shapes how parties choose candidates.','here caste is shaping a political decision.'],
 ['A government makes sure ministers come from different castes and tribes.','cip','Caste shapes the formation of government.','caste is influencing who gets political posts.'],
 ['A candidate appeals to the caste sentiment of voters.','cip','Caste appeals in elections: caste acting on politics.','caste feeling is being used to win political support.'],
 ['A caste group absorbs neighbouring sub-castes to become bigger.','pic','Politics changes caste: groups expand.','politics is changing the caste group itself.'],
 ['Two caste groups negotiate and form a coalition for elections.','pic','Politics forces castes into dialogue and coalitions.','political needs are changing relations between castes.'],
 ['New groupings called "backward" and "forward" castes appear in politics.','pic','New kinds of caste groups created by politics.','these groups are a product of political competition.']]);
})();
