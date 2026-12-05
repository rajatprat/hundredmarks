(function(){
var B=['Iron','Copper','Lead','Gold','Silver'],A=['Carbon','Nickel + chromium','Zinc','Tin','Copper','Mercury'];
var R={'Iron|Carbon':['Steel','Hard and strong (pure iron is soft and stretches when hot). Used in buildings, bridges and machines.'],
 'Iron|Nickel + chromium':['Stainless steel','Hard and does not rust. Used for utensils and surgical tools.'],
 'Copper|Zinc':['Brass','Used for taps, decorative items and vessels. Conducts electricity less well than pure copper.'],
 'Copper|Tin':['Bronze','Used for statues, medals and bells.'],
 'Lead|Tin':['Solder','Low melting point, used for welding electrical wires.'],
 'Gold|Copper':['22 carat gold (with silver or copper)','Harder than pure gold, so good for jewellery.'],
 'Silver|Copper':['Sterling-type silver alloy','Harder than pure silver, used for jewellery and coins.']};
var b=null,a=null,bb=document.getElementById('ab-base'),aa=document.getElementById('ab-add'),out=document.getElementById('ab-out');
function upd(){bb.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x.textContent===b);});aa.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x.textContent===a);});
  if(!b||!a){out.textContent=b?'Now choose what to add.':'Choose a base metal and what to add.';return;}
  if(a==='Mercury'){out.innerHTML='<b>'+b+' + mercury = an amalgam.</b> Any alloy containing mercury is called an amalgam.';return;}
  var k=R[b+'|'+a];out.innerHTML=k?'<b>'+b+' + '+a.toLowerCase()+' = '+k[0]+'.</b> '+k[1]:'This combination is not one of the common alloys in your NCERT book. Try another.';}
B.forEach(function(x){var e=document.createElement('button');e.textContent=x;e.onclick=function(){b=x;upd();};bb.appendChild(e);});
A.forEach(function(x){var e=document.createElement('button');e.textContent=x;e.onclick=function(){a=x;upd();};aa.appendChild(e);});

var r=document.getElementById('ct-r');
function ct(){var c=+r.value,p=(c/24*100);document.getElementById('ct-l').textContent=c+' carat';
  var h='';for(var i=0;i<24;i++){h+='<rect x="'+(20+i*25)+'" y="10" width="23" height="40" rx="3" fill="'+(i<c?'#e2b33c':'#c8723a')+'"/>';}document.getElementById('ct-bar').innerHTML=h;
  document.getElementById('ct-out').innerHTML='<b>'+c+' carat</b> = '+c+' parts gold + '+(24-c)+' parts copper/silver. Purity = '+c+' ÷ 24 × 100 = <b>'+p.toFixed(2).replace(/\.00$/,'')+'%</b> gold.'+(c===24?' This is pure gold: too soft for jewellery.':c===22?' This is what is generally used for ornaments in India.':'');}
r.addEventListener('input',ct);ct();
})();
