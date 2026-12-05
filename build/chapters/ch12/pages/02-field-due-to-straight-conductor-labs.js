(function(){
var d=1,S=document.getElementById('sw-s'),O=document.getElementById('sw-o'),ir=document.getElementById('sw-i'),cx=320,cy=170;
function draw(){var I=+ir.value,s='<rect x="20" y="10" width="600" height="320" rx="10" fill="#f7f1e3" stroke="#c9b48a"/>';
  document.getElementById('sw-il').textContent=I+' A';
  if(I>0)[40,75,115,160].forEach(function(r){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#5f5e5a" stroke-width="'+(1+I/5)+'" stroke-dasharray="3 4" opacity="'+(0.35+I/8)+'"/>';
    [[0,-r],[r,0],[0,r],[-r,0]].forEach(function(p,j){var tx=d>0?[ [ -1,0],[0,-1],[1,0],[0,1]][j]:[[1,0],[0,1],[-1,0],[0,-1]][j];var a=Math.atan2(tx[1],tx[0])*180/Math.PI;
      s+='<path d="M-6 -5 L4 0 L-6 5" fill="none" stroke="#d7261e" stroke-width="2" transform="translate('+(cx+p[0])+' '+(cy+p[1])+') rotate('+a+')"/>';});});
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="14" fill="#c26a2b" stroke="#7a3d14" stroke-width="2"/>'+(d>0?'<circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#fff"/>':'<path d="M'+(cx-7)+' '+(cy-7)+' L'+(cx+7)+' '+(cy+7)+' M'+(cx+7)+' '+(cy-7)+' L'+(cx-7)+' '+(cy+7)+'" stroke="#fff" stroke-width="3"/>');
  /* compass deflection: earth field points up (north) on screen; wire field tangent */
  var Be=1;[[cx+75,cy,'P',75],[cx+160,cy,'Q',160]].forEach(function(p){var bw=I*30/p[3];/* tangent at (r,0): out of page (d>0) => CCW => up (-y) */var tx=0,ty=d>0?-bw:bw;
    var ang=Math.atan2(-Be+ty*0+ty, 0+ (d>0?0:0));/* combine */var Bx=0+(0),By=-Be;Bx+=0;By+=ty;var a=Math.atan2(By,Bx+(d>0?0:0))*180/Math.PI;
    /* field at P is purely vertical: make it visible by placing earth field east-west instead */var bx=Be,by=ty;a=Math.atan2(by,bx)*180/Math.PI;
    s+=compass(p[0],p[1]-0,a,18)+'<text x="'+p[0]+'" y="'+(p[1]+36)+'" text-anchor="middle" font-weight="800">'+p[2]+'</text>';});
  s+='<text x="40" y="352" font-size="13" fill="#5b6272">Compasses at P (near) and Q (far). With no current they point →.</text>';
  S.innerHTML=s;document.querySelectorAll('#sw-d button').forEach(function(b){b.classList.toggle('on',+b.dataset.d===d);});
  O.innerHTML=I===0?'No current, no field from the wire: both compasses point the same way (along the earth\'s field).':'Current '+(d>0?'<b>upward</b> (out of the card): field lines go <b>anticlockwise</b>':'<b>downward</b> (into the card): field lines go <b>clockwise</b>')+' seen from above. The compass at <b>P</b> (near) turns more than the one at <b>Q</b> (far). Raise the current: both turn more.';}
ir.addEventListener('input',draw);document.querySelectorAll('#sw-d button').forEach(function(b){b.onclick=function(){d=+b.dataset.d;draw();};});draw();
})();
