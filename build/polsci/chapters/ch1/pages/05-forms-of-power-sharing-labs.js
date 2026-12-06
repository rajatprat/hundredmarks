(function(){
function box(c,t,s,ex){return '<div style="border:2px solid '+c+';border-radius:12px;overflow:hidden;background:#fff"><div style="background:'+c+';color:#fff;font-weight:800;padding:6px 10px">'+t+'</div><div style="padding:8px 10px;font-size:14px;line-height:1.5">'+s+'<br><i>e.g. '+ex+'</i></div></div>';}
$('g-four').innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">'+
 box('#1d6fd6','1. Organs of government','Legislature ⇄ Executive ⇄ Judiciary<br><b>Horizontal</b>: same level; checks and balances','courts checking the government')+
 box('#e08a00','2. Levels of government','Union → State → Panchayat / Municipality<br><b>Vertical</b>: federal division','India\'s Union and State governments')+
 box('#16a34a','3. Social groups','Religious, linguistic groups; weaker sections; women','community government (Belgium); reserved constituencies (India)')+
 box('#7c3aed','4. Parties, pressure groups, movements','Competition, alliances, influence','coalition government; farmers\' groups on committees')+'</div>';
sortGame('fs-g',[['h','1. Organs (horizontal)','#1d6fd6'],['v','2. Levels (vertical)','#e08a00'],['g','3. Social groups','#16a34a'],['p','4. Parties / pressure groups','#7c3aed']],[
 ['The Bombay High Court orders the Maharashtra government to improve conditions in children\'s homes','h','The judiciary checks the executive: horizontal sharing (NCERT exercise).','a court acting on a government is two organs at the same level.'],
 ['Ministers are answerable to Parliament','h','The executive is responsible to the legislature: checks and balances.','this is about organs of government checking each other.'],
 ['Finance ministers of Nigerian states demand that the federal government reveal its sources of income','v','States versus the federal government: different levels (NCERT exercise).','states and the federal government are different levels.'],
 ['Panchayats get funds and powers to run village schemes','v','Power shared with a lower level of government.','panchayats are a lower level of government.'],
 ['The Ontario government agrees a land claim settlement with the aboriginal community','g','A government sharing power with a social group, the aboriginal people (NCERT exercise).','the other party here is a community, not a level or organ of government.'],
 ['Seats reserved for Scheduled Castes in the Lok Sabha','g','Reserved constituencies give weaker social groups a share of power.','reservation is for social groups.'],
 ['Two Russian parties unite into a coalition with a common list of candidates','p','Parties sharing power directly through an alliance (NCERT exercise).','this is about political parties.'],
 ['Farmers\' organisations sit on a government committee on crop prices','p','Interest groups share power by taking part in committees.','interest or pressure groups belong to this form.']]);
})();
