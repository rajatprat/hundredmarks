(function(){
sortGame('ac-g',[['yes','Accommodative','#16a34a'],['no','Not accommodative','#dc2626']],[
 ['The majority party consults minority groups before passing a language law.','yes','The majority works with the minority (condition 1).','is the majority working with the minority here?'],
 ['A group that lost this election forms an alliance and wins the next one.','yes','Majorities are not permanent; different groups can form a majority.','can this group become the majority later?'],
 ['Only people of one religion are allowed to become Prime Minister.','no','People are barred from power by birth (breaks condition 2).','can everyone have a chance to be in the majority?'],
 ['The majority language group passes a law making only its language official, ignoring others.','no','Majority opinion imposed without the minority, as in Sri Lanka in 1956.','remember what happened in Sri Lanka.'],
 ['Belgium gives Dutch and French speakers equal ministers at the centre.','yes','Accommodation of both communities (Chapter 1).','this is the Belgian model.'],
 ['Elections are held, but one ethnic group can never win, whatever it does.','no','A group permanently barred from the majority: democracy is not accommodative for it.','is this group\'s minority status permanent?']]);
var V=[['South Asia',65],['Bangladesh',66],['India',67],['Nepal',75],['Pakistan',50],['Sri Lanka',65]];
var h='';V.forEach(function(v){h+='<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:13px"><span style="width:82px;text-align:right;'+(v[0]==='South Asia'?'font-weight:800':'')+'">'+v[0]+'</span><div style="flex:1;background:#f1f5f9;border-radius:4px;height:18px"><div style="width:'+v[1]+'%;background:#1d6fd6;height:18px;border-radius:4px"></div></div><span style="width:34px">'+v[1]+'%</span></div>';});
$('vt-g').innerHTML=h+'<div style="font-size:12px;color:#64748b">Source: SDSA Team, State of Democracy in South Asia, 2007.</div>';
})();
