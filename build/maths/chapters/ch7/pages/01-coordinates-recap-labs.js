(function(){
'use strict';
var byId=function(id){return document.getElementById(id);};
var fmt=function(n){return String(n).replace('-','−');};
function position(x,y){if(x===0&&y===0)return 'the origin';if(x===0)return 'the y-axis';if(y===0)return 'the x-axis';return 'Quadrant '+(x>0?(y>0?'I':'IV'):(y>0?'II':'III'));}
function graph(o){
 var N=o.range||5,W=680,pad=56,size=W-2*pad,unit=size/(2*N),mid=W/2,step=o.step||1;
 var X=function(x){return mid+x*unit;},Y=function(y){return mid-y*unit;};
 var quadrants=[['I',1,1,'#edf7ff','#2159a6','(+,+)'],['II',-1,1,'#f1f9ed','#387128','(−,+)'],['III',-1,-1,'#fff5e9','#925100','(−,−)'],['IV',1,-1,'#f7f0ff','#7045a6','(+,−)']];
 var s='<rect width="680" height="680" fill="white"/>';
 quadrants.forEach(function(q){s+='<rect x="'+(q[1]>0?mid:pad)+'" y="'+(q[2]>0?pad:mid)+'" width="'+(size/2)+'" height="'+(size/2)+'" fill="'+q[3]+'"/>';});
 for(var a=-N;a<=N;a+=step){s+='<path d="M'+X(a)+' '+pad+'V'+(W-pad)+' M'+pad+' '+Y(a)+'H'+(W-pad)+'" fill="none" stroke="#cdd8e5" stroke-width="1"/>';}
 quadrants.forEach(function(q){var yy=q[2]>0?N*.84:-N*.84;s+='<text x="'+X(q[1]*N*.53)+'" y="'+Y(yy)+'" text-anchor="middle" fill="'+q[4]+'" font-size="18" font-weight="800">Quadrant '+q[0]+' '+q[5]+'</text>';});
 s+='<path d="M'+(pad-10)+' '+mid+'H'+(W-pad+10)+' M'+mid+' '+(W-pad+10)+'V'+(pad-10)+'" stroke="#24344e" stroke-width="2.4"/>';
 s+='<path d="M'+(W-pad+2)+' '+(mid-5)+'l9 5-9 5 M'+(pad-2)+' '+(mid-5)+'l-9 5 9 5 M'+(mid-5)+' '+(pad-2)+'l5-9 5 9 M'+(mid-5)+' '+(W-pad+2)+'l5 9 5-9" fill="none" stroke="#24344e" stroke-width="2.4"/>';
 s+='<text x="'+(W-pad+15)+'" y="'+(mid-13)+'" font-size="18" font-weight="800">+x</text><text x="'+(pad-32)+'" y="'+(mid-13)+'" font-size="18" font-weight="800">−x</text><text x="'+(mid+12)+'" y="'+(pad-20)+'" font-size="18" font-weight="800">+y</text><text x="'+(mid+12)+'" y="'+(W-pad+28)+'" font-size="18" font-weight="800">−y</text>';
 for(a=-N;a<=N;a+=step){if(a===0)continue;s+='<text x="'+X(a)+'" y="'+(mid+19)+'" text-anchor="middle" font-size="13" fill="#34445c">'+fmt(a)+'</text><text x="'+(mid-11)+'" y="'+(Y(a)+4)+'" text-anchor="end" font-size="13" fill="#34445c">'+fmt(a)+'</text>';}
 (o.segments||[]).forEach(function(g){s+='<line x1="'+X(g[0])+'" y1="'+Y(g[1])+'" x2="'+X(g[2])+'" y2="'+Y(g[3])+'" stroke="'+(g[4]||'#586fa4')+'" stroke-width="'+(g[5]?2:4)+'"'+(g[5]?' stroke-dasharray="7 5"':'')+' stroke-linecap="round"/>';});
 if(o.horizontal){s+='<circle cx="'+X(o.horizontal[0])+'" cy="'+Y(0)+'" r="5" fill="#ad5f00" stroke="white" stroke-width="2"/>';}
 s+='<circle cx="'+mid+'" cy="'+mid+'" r="4.5" fill="#24344e"/><text x="'+(mid-12)+'" y="'+(mid+37)+'" text-anchor="end" font-size="15" font-weight="800" fill="#24344e">O (0, 0)</text>';
 (o.points||[]).forEach(function(p){var right=p[0]>N*.5,dx=right?-12:12,dy=p[1]<0?23:-13;var name=p[2]||'';s+='<g class="plotted-point" data-point="'+name+'"><circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="6" fill="#b52365" stroke="white" stroke-width="2"/><text x="'+(X(p[0])+dx)+'" y="'+(Y(p[1])+dy)+'" text-anchor="'+(right?'end':'start')+'" font-size="17" font-weight="800" fill="#8b174c" stroke="white" stroke-width="4" paint-order="stroke" stroke-linejoin="round">'+name+(o.coordinates?' ('+fmt(p[0])+', '+fmt(p[1])+')':'')+'</text></g>';});
 return '<svg viewBox="0 0 680 680" role="img" aria-label="'+o.label+'" style="display:block;width:100%;max-width:680px;margin:auto;font-family:system-ui,sans-serif"><title>'+o.label+'</title><desc>Quadrant I is top right, positive x and positive y. Quadrant II is top left, negative x and positive y. Quadrant III is bottom left, negative x and negative y. Quadrant IV is bottom right, positive x and negative y. Origin O is at zero, zero.</desc>'+s+'</svg>';
}
byId('g-quad').innerHTML=graph({range:5,points:[[3,2,'A'],[-3,2,'B'],[-3,-2,'C'],[3,-2,'D']],coordinates:true,label:'Four labelled quadrants and points A (3, 2), B (minus 3, 2), C (minus 3, minus 2), D (3, minus 2)'});
var point=[3,2],stage=0;
function guide(){
 var x=point[0],y=point[1],segs=[],points=[];
 if(stage>=1)segs.push([0,0,x,0,'#ad5f00']);
 if(stage>=2){segs.push([x,0,x,y,'#00776e']);if(x!==0&&y!==0)segs.push([0,y,x,y,'#63718a',true]);points.push([x,y,'P']);}
 byId('plot-guide-graph').innerHTML=graph({range:7,segments:segs,points:points,horizontal:stage>=1?point:null,coordinates:true,label:'Step '+(stage+1)+' of plotting P ('+fmt(x)+', '+fmt(y)+')'});
 var horizontal=x===0?'The first number is 0. Stay at the origin on the x-axis.':'The first number is '+fmt(x)+'. Move '+Math.abs(x)+' unit'+(Math.abs(x)===1?'':'s')+' '+(x>0?'right':'left')+' along the x-axis, to ('+fmt(x)+', 0).';
 var vertical=y===0?'The second number is 0. Do not move up or down.': 'The second number is '+fmt(y)+'. From ('+fmt(x)+', 0), move '+Math.abs(y)+' unit'+(Math.abs(y)===1?'':'s')+' '+(y>0?'up':'down')+'.';
 var texts=['Start at O (0, 0). We will plot P ('+fmt(x)+', '+fmt(y)+'). Read the first number before the second.',horizontal,vertical+' Mark the point P ('+fmt(x)+', '+fmt(y)+').','P ('+fmt(x)+', '+fmt(y)+') is '+(x===0&&y===0?'at ':x===0||y===0?'on ':'in ')+position(x,y)+'. '+(x===0||y===0?'A point on an axis or at the origin is not in any quadrant.':'x is '+(x>0?'positive':'negative')+' and y is '+(y>0?'positive':'negative')+'.')];
 if(stage===3&&x!==0&&y!==0)texts[3]=texts[3].replace('is on Quadrant','lies in Quadrant');
 byId('plot-guide-status').textContent='Step '+(stage+1)+' of 4: '+texts[stage];
 byId('plot-next').disabled=stage===3;byId('plot-back').disabled=stage===0;
 byId('plot-next').textContent=stage===0?'1. Move along x':stage===1?'2. Move along y':stage===2?'3. Find the quadrant':'All steps shown';
 byId('plot-target').textContent='P ('+fmt(x)+', '+fmt(y)+')';
}
byId('plot-guide-form').addEventListener('submit',function(e){e.preventDefault();var x=Number(byId('plot-x').value),y=Number(byId('plot-y').value);if(byId('plot-x').value.trim()===''||byId('plot-y').value.trim()===''||!Number.isInteger(x)||!Number.isInteger(y)||Math.abs(x)>6||Math.abs(y)>6){byId('plot-guide-error').textContent='Use whole numbers from −6 to 6 for this step-by-step guide.';return;}byId('plot-guide-error').textContent='';point=[x,y];stage=0;guide();});
byId('plot-next').onclick=function(){stage=Math.min(3,stage+1);guide();};byId('plot-back').onclick=function(){stage=Math.max(0,stage-1);guide();};byId('plot-reset').onclick=function(){stage=0;guide();};byId('plot-all').onclick=function(){stage=3;guide();};
Array.from(document.querySelectorAll('[data-plot-example]')).forEach(function(button){button.onclick=function(){point=button.dataset.plotExample.split(',').map(Number);byId('plot-x').value=point[0];byId('plot-y').value=point[1];byId('plot-guide-error').textContent='';stage=0;guide();};});guide();
var CAT='A(4,8) B(3,9) C(3,8) D(1,6) E(1,5) F(3,3) G(6,3) H(8,5) I(8,6) J(6,8) K(6,9) L(5,8) A(4,8)\nP(3.5,7) Q(3,6) R(4,6) P(3.5,7)\nX(5.5,7) Y(5,6) Z(6,6) X(5.5,7)\nS(4,5) T(4.5,4) U(5,5) S(4,5)\n(0,5) S(4,5) (0,6)\n(9,5) U(5,5) (9,6)';
[['NCERT picture puzzle',CAT],['A triangle','A(2,3) B(-3,1) C(-1,-4) A(2,3)'],['A square','A(1,7) B(4,2) C(-1,-1) D(-4,4) A(1,7)'],['All four quadrants','A(3,2) B(-3,2) C(-3,-2) D(3,-2)'],['Points on the axes','E(4,0) F(0,4) G(-4,0) H(0,-4) O(0,0)']].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){byId('pp-in').value=t[1];byId('pp-join').checked=t[0]==='NCERT picture puzzle'||t[0]==='A triangle'||t[0]==='A square';run();};byId('pp-q').appendChild(b);});
function run(){
 var lines=byId('pp-in').value.split(/\n|;/),paths=[],all=[],invalid=false;
 lines.forEach(function(line){var re=/([A-Z][A-Z0-9]{0,5})?\s*\(\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*\)/g,m,path=[],end=0;while((m=re.exec(line))){if(line.slice(end,m.index).replace(/[\s,]/g,''))invalid=true;path.push([Number(m[2]),Number(m[3]),m[1]||'']);end=re.lastIndex;}if(line.slice(end).trim())invalid=true;if(path.length){paths.push(path);all=all.concat(path);}});
 if(invalid||!all.length||all.some(function(p){return !Number.isFinite(p[0])||!Number.isFinite(p[1])||Math.abs(p[0])>20||Math.abs(p[1])>20;})){byId('pp-e').textContent='Enter points such as A(2, 3) B(-3, 1), with each coordinate between −20 and 20. Use a new line for a separate path.';return;}
 byId('pp-e').textContent='';var unique=[],map={},used=new Set(all.map(function(p){return p[2];}).filter(Boolean)),counter=0;
 all.forEach(function(p){var key=p[0]+','+p[1];if(map[key]){p[2]=map[key][2];return;}if(!p[2]){var label;do{label=counter<26?String.fromCharCode(65+counter):'P'+(counter+1);counter++;}while(used.has(label));p[2]=label;used.add(label);}map[key]=p;unique.push(p);});
 var N=Math.max(5,Math.ceil(Math.max.apply(null,all.map(function(p){return Math.max(Math.abs(p[0]),Math.abs(p[1]));})))+1),segs=[];
 if(byId('pp-join').checked)paths.forEach(function(path){for(var i=1;i<path.length;i++)segs.push([path[i-1][0],path[i-1][1],path[i][0],path[i][1],'#6075a6',true]);});
 byId('pp-g').innerHTML=graph({range:N,step:N>12?2:1,points:unique,segments:segs,coordinates:false,label:unique.length+' labelled points on the coordinate plane'});
 byId('pp-o').textContent='Plotted '+unique.length+' different points. '+(N>12?'Each grid gap is 2 units.':'Each grid gap is 1 unit.')+' Read each letter on the graph with its coordinates below. Repeated points, such as the last point of a closed triangle, are shown once.';
 var body=byId('pp-points');body.replaceChildren();unique.forEach(function(p){var tr=document.createElement('tr');[p[2],'('+fmt(p[0])+', '+fmt(p[1])+')',position(p[0],p[1])].forEach(function(value){var td=document.createElement('td');td.textContent=value;tr.appendChild(td);});body.appendChild(tr);});
}
byId('pp-go').onclick=run;byId('pp-join').onchange=run;run();
})();
