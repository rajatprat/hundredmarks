(function(){
sortGame('cm-g',[['ok','Acceptable','#16a34a'],['cm','Communal','#dc2626']],[
 ['Politics should be guided by moral values shared by all religions (Gandhiji\'s view).','ok','Gandhiji meant ethics common to all religions, not one religion.','this is about moral values, not one religion over others.'],
 ['Human rights groups ask the government to protect religious minorities and prevent riots.','ok','Protecting minorities treats all religions equally.','this protects people; it does not pit one religion against another.'],
 ['Women\'s groups ask that family laws of all religions be made fair to women.','ok','Reform for equality within communities is acceptable.','this seeks equality, applied to all religions alike.'],
 ['A belief that one\'s own religion is superior to all others.','cm','Everyday communal belief (form 1).','presenting one religion as superior is a mark of communalism.'],
 ['Using sacred symbols and fear to unite voters of one religion against others.','cm','Political mobilisation on religious lines (form 3).','this pits one religion\'s followers against others in elections.'],
 ['Using state power so that one religious group dominates the rest.','cm','Quest for majoritarian dominance (form 2).','NCERT says using state power to dominate is communal politics.'],
 ['Claiming people of different religions can never live as equal citizens in one nation.','cm','The extreme form of communal thinking.','this is the extreme communal belief NCERT describes.'],
 ['The government bans untouchability, overriding a religious practice.','ok','Intervening to ensure equality within a community is a secular provision.','the Constitution allows this to ensure equality.']]);
var D=[['Hindu',79.8,'#e08a00'],['Muslim',14.2,'#16a34a'],['Christian',2.3,'#1d6fd6'],['Sikh',1.7,'#7c3aed'],['Others',2.0,'#94a3b8']];
var info={'Others':'Buddhist 0.7%, Jain 0.4%, other religions and persuasions 0.7%, religion not stated 0.2%.'};
var cx=110,cy=110,r=100,a=-Math.PI/2,s='<svg viewBox="0 0 220 220" style="width:220px;max-width:100%" role="img" aria-label="Pie chart of India\'s population by religion, 2011">';
D.forEach(function(d){var b=a+d[1]/100*2*Math.PI,l=(b-a)>Math.PI?1:0;
 s+='<path d="M'+cx+','+cy+'L'+(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)+'A'+r+','+r+' 0 '+l+' 1 '+(cx+r*Math.cos(b)).toFixed(1)+','+(cy+r*Math.sin(b)).toFixed(1)+'Z" fill="'+d[2]+'" stroke="#fff" stroke-width="2" data-n="'+d[0]+'" style="cursor:pointer"/>';a=b;});
s+='</svg>';
var k='<div>'+D.map(function(d){return '<div style="margin:3px 0;font-size:14px"><i style="display:inline-block;width:14px;height:14px;background:'+d[2]+';border-radius:3px;margin-right:6px;vertical-align:-2px"></i>'+d[0]+': <b>'+d[1].toFixed(1)+'%</b></div>';}).join('')+'<div style="font-size:12px;color:#64748b">Source: Census of India, 2011</div></div>';
$('rl-g').innerHTML=s+k;
$('rl-g').querySelectorAll('path').forEach(function(p){p.onclick=function(){var d=D.filter(function(x){return x[0]===p.dataset.n;})[0];$('rl-o').innerHTML='<b>'+d[0]+': '+d[1].toFixed(1)+'%</b>'+(info[d[0]]?'<br>'+info[d[0]]:'');};});
$('rl-o').innerHTML='Tap a slice. Every community has grown in number since Independence, but the shares have changed only a little.';
})();
