(function(){
var K=[['Working hours','<b>Kanta:</b> 9.30 a.m. to 5.30 p.m., fixed.<br><b>Kamal:</b> 7.30 a.m. to 8 p.m., over 12 hours.'],
 ['Pay','<b>Kanta:</b> a regular salary at the end of every month.<br><b>Kamal:</b> daily wages only, and not paid for days he does not work.'],
 ['Benefits','<b>Kanta:</b> provident fund (as per government rules), medical and other allowances.<br><b>Kamal:</b> no allowances apart from wages.'],
 ['Holidays','<b>Kanta:</b> Sunday is a <b>paid</b> holiday.<br><b>Kamal:</b> no leave or paid holidays.'],
 ['Job letter','<b>Kanta:</b> an appointment letter stating all terms and conditions.<br><b>Kamal:</b> no formal letter saying he is employed.'],
 ['Security','<b>Kanta:</b> secure job, protected by rules.<br><b>Kamal:</b> can be asked to leave any time by his employer.']];
var P=$('kk-q');K.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k[0];b.onclick=function(){$('kk-o').innerHTML=k[1];};P.appendChild(b);});
$('kk-o').innerHTML='Kanta works in an office; Kamal is a daily-wage labourer in a nearby grocery shop. Tap each condition.';
sortGame('ou-g',[['o','Organised','#1d6fd6'],['u','Unorganised','#e08a00']],[
 ['A teacher taking classes in a school','o','Regular, registered employment with benefits (assuming a recognised school).','does the teacher have a regular appointment?'],
 ['A head-load worker carrying cement in a market','u','Casual work, no security or benefits.','does this worker have a job letter or benefits?'],
 ['A farmer irrigating her field','u','Farmers work on their own outside formal rules; almost all agricultural work is unorganised.','is farming registered and regulated like a factory?'],
 ['A doctor in a hospital treating a patient','o','A regular job in a registered institution.','does the hospital follow government rules?'],
 ['A daily-wage labourer working under a contractor','u','No regular terms; paid by the day.','is the work regular and secure?'],
 ['A factory worker going to work in a big factory','o','Big factories are registered and follow laws like the Factories Act.','is a big factory registered with the government?'],
 ['A handloom weaver working in her house','u','Small, scattered, home-based work outside government control.','is a home workshop registered?']]);
var T=[['Primary',1,null,232],['Secondary',41,74,115],['Tertiary',40,88,128]];
function tbl(k){var u=T.map(function(r){return r[2]===null?r[3]-r[1]:r[2];}),tot=[82,u.reduce(function(a,b){return a+b;},0),475];
 var cell=function(v,show){return '<td'+(show?' style="background:#fef3c7;font-weight:700"':'')+'>'+(v===null?'?':v)+'</td>';};
 var h='<table style="font-size:14px"><thead><tr><th>Sector</th><th>Org.</th><th>Unorg.</th><th>Total</th></tr></thead><tbody>';
 T.forEach(function(r,i){h+='<tr><td>'+r[0]+'</td><td>'+r[1]+'</td>'+cell(r[2]===null?(k>=1?u[i]:null):r[2],r[2]===null&&k>=1)+'<td>'+r[3]+'</td></tr>';});
 h+='<tr><td><b>Total</b></td><td>82</td>'+cell(k>=2?tot[1]:null,k>=2)+cell(k>=2?tot[2]:null,k>=2)+'</tr>';
 h+='<tr><td><b>%</b></td>'+cell(k>=3?'17%':null,k>=3)+cell(k>=3?'83%':null,k>=3)+'<td>100%</td></tr></tbody></table>';return h;}
var S=[['Show table',function(){$('t23-g').innerHTML=tbl(0);$('t23-o').innerHTML='Some cells are missing. Try to fill them: Unorganised = Total − Organised.';}],
 ['Step 1: primary',function(){$('t23-g').innerHTML=tbl(1);$('t23-o').innerHTML='Unorganised primary = 232 − 1 = <b>231</b> million.';}],
 ['Step 2: totals',function(){$('t23-g').innerHTML=tbl(2);$('t23-o').innerHTML='Unorganised total = 231 + 74 + 88 = <b>393</b>. Grand total = 232 + 115 + 128 = <b>475</b> (check: 82 + 393 = 475 ✓).';}],
 ['Step 3: percentages',function(){$('t23-g').innerHTML=tbl(3);$('t23-o').innerHTML='Organised: 82 ÷ 475 × 100 ≈ <b>17%</b>. Unorganised: 393 ÷ 475 × 100 ≈ <b>83%</b>.';}],
 ['The answers',function(){$('t23-g').innerHTML=tbl(3);$('t23-o').innerHTML='<b>Unorganised in agriculture:</b> 231 ÷ 232 × 100 ≈ <b>99.6%</b>, so yes, agriculture is almost entirely an unorganised activity (farmers work on their own; labourers are hired casually, with no regular terms).<br><b>Country as a whole:</b> about <b>83%</b> of workers are in the unorganised sector; organised employment is available to only about <b>17%</b>.';}]];
var Q=$('t23-q');S.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=s[1];Q.appendChild(b);});S[0][1]();
})();
