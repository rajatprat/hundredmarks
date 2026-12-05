(function(){
var S=[['Sodium chloride','NaCl','golden yellow','#f2b705'],['Potassium iodide','KI','lilac (light violet)','#b28ee0'],['Barium chloride','BaCl2','pale apple green','#8cc63f']];
var T=['Physical state','Heat on spatula','Flame colour','In water','In kerosene / petrol','Solution conducts?'];
function res(i,t){var s=S[i];return [ 'White crystalline solid','Does not melt easily (high melting point)','<span class="sw" style="background:'+s[3]+'"></span>'+s[2],'Dissolves','Does not dissolve','Yes, bulb glows'][t];}
var tb=document.getElementById('ic-table'),out=document.getElementById('ic-out');
function draw(){var h='<thead><tr><th>Salt</th>'+T.map(function(t){return '<th>'+t+'</th>';}).join('')+'</tr></thead><tbody>';
  S.forEach(function(s,r){h+='<tr><td><b>'+s[0]+'</b><br><small>'+fmt(s[1])+'</small></td>';T.forEach(function(_,c){h+='<td data-r="'+r+'" data-c="'+c+'"><button class="tbtn">Test</button></td>';});h+='</tr>';});tb.innerHTML=h+'</tbody>';}
function fill(td){var x=res(+td.dataset.r,+td.dataset.c);td.innerHTML=x;td.classList.add('done');return x;}
draw();
tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var td=b.parentNode,x=fill(td);out.innerHTML='<b>'+S[+td.dataset.r][0]+', '+T[+td.dataset.c].toLowerCase()+':</b> '+x;});
document.getElementById('ic-all').onclick=function(){tb.querySelectorAll('td[data-r]').forEach(fill);out.innerHTML='All three behave alike: solids, hard to melt, dissolve in water but not in kerosene, and their solutions conduct electricity. Only the flame colour differs (it depends on the metal).';};
document.getElementById('ic-clr').onclick=function(){draw();out.textContent='Click any "Test" button.';};

var g=document.getElementById('ions-g'),ions=[],state='solid',raf=0;
for(var r=0;r<5;r++)for(var c=0;c<10;c++){var pos=(r+c)%2===0,x=175+c*32,y=64+r*30;var gg=document.createElementNS(NS,'g');
  var ci=document.createElementNS(NS,'circle');ci.setAttribute('r',pos?8:11);ci.setAttribute('fill',pos?'#8e6ad8':'#4f9e3a');gg.appendChild(ci);
  var t=document.createElementNS(NS,'text');t.setAttribute('y',4);t.setAttribute('fill','#fff');t.textContent=pos?'+':'−';gg.appendChild(t);g.appendChild(gg);
  ions.push({el:gg,x0:x,y0:y,x:x,y:y,vx:rand(-1,1),vy:rand(-1,1),pos:pos});}
var M={solid:['Solid: ions are locked in place. They can only vibrate. <b>No current</b>: the bulb stays off.','#f7f8fb','Does not conduct'],
  sol:['In water: the ions are free and move to the oppositely charged electrodes (+ ions to the − electrode). <b>Current flows</b>: the bulb glows.','#e8f1fc','Conducts'],
  molten:['Molten: heat has overcome the attraction, so the ions move freely. <b>Current flows</b>: the bulb glows.','#fdf0e6','Conducts']};
function set(s){state=s;document.querySelectorAll('#ions-pick button').forEach(function(b){b.classList.toggle('on',b.dataset.s===s);});
  document.getElementById('ions-msg').innerHTML=M[s][0];document.getElementById('ions-bg').setAttribute('fill',M[s][1]);
  document.getElementById('ions-bulb').setAttribute('fill',s==='solid'?'#f4f3ef':'#ffe98a');var r=document.getElementById('ions-res');r.textContent=M[s][2];r.setAttribute('fill',s==='solid'?'#5b6272':'#2f7d32');
  ions.forEach(function(o){if(s==='solid'){o.x=o.x0;o.y=o.y0;}});}
function tick(){ions.forEach(function(o){
  if(state==='solid'){o.el.setAttribute('transform','translate('+(o.x0+rand(-1.2,1.2)).toFixed(1)+' '+(o.y0+rand(-1.2,1.2)).toFixed(1)+')');return;}
  var drift=o.pos?0.35:-0.35;o.vx+=rand(-.2,.2)+drift*.15;o.vy+=rand(-.2,.2);o.vx*=.95;o.vy*=.95;o.x+=o.vx;o.y+=o.vy;
  if(o.x<155)o.x=480;if(o.x>485)o.x=158;if(o.y<56)o.y=56;if(o.y>186)o.y=186;
  o.el.setAttribute('transform','translate('+o.x.toFixed(1)+' '+o.y.toFixed(1)+')');});raf=requestAnimationFrame(tick);}
document.querySelectorAll('#ions-pick button').forEach(function(b){b.onclick=function(){set(b.dataset.s);};});
set('solid');tick();
})();
