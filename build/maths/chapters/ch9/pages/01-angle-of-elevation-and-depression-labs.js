(function(){
drawFigs({'g-elev':{pts:{E:[0,0],H:[6,0],T:[6,3.5]},segs:[['E','H',{dash:true,color:'#6b7280'}],['E','T',{color:'#e08a00'}],['H','T',{w:3}]],ang:[['H','E','T','elevation',1]],right:[['E','H','T']],lens:[['E','H','horizontal'],['E','T','line of sight']],hide:['H'],off:{E:[-1,0],T:[0.3,1]},W:360,label:'Angle of elevation: line of sight above the horizontal'},
 'g-dep':{pts:{E:[0,3.5],H:[6,3.5],G:[0,0],P:[6,0]},segs:[['E','H',{dash:true,color:'#6b7280'}],['E','P',{color:'#e08a00'}],['E','G',{w:3}],['G','P']],ang:[['H','E','P','depression',1],['G','P','E','',1]],lens:[['E','H','horizontal'],['E','P','line of sight']],hide:['H','G'],off:{E:[-1,0.3],P:[0.3,-1]},W:360,label:'Angle of depression: line of sight below the horizontal'}});
function draw(){var a=+$('ed-a').value,b=+$('ed-b').value,d=+$('ed-d').value;$('ed-al').textContent=a;$('ed-bl').textContent=b;$('ed-dl').textContent=d;
  var diff=b-a,ang=Math.atan2(Math.abs(diff),d)*180/Math.PI,W=420,H=230,pad=24,maxH=10.5,sx=(W-2*pad)/(d+1.5),sy=(H-2*pad)/maxH,X=function(x){return pad+x*sx;},Y=function(y){return H-pad-y*sy;};
  var s='<line x1="'+X(-0.5)+'" y1="'+Y(0)+'" x2="'+X(d+1.2)+'" y2="'+Y(0)+'" stroke="#8a6d3b" stroke-width="2"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(a)+'" stroke="#2e7d32" stroke-width="4"/>'+
   '<line x1="'+X(d)+'" y1="'+Y(0)+'" x2="'+X(d)+'" y2="'+Y(b)+'" stroke="#1d6fd6" stroke-width="6"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(a)+'" x2="'+X(d)+'" y2="'+Y(a)+'" stroke="#6b7280" stroke-dasharray="5 4"/>'+
   '<line x1="'+X(0)+'" y1="'+Y(a)+'" x2="'+X(d)+'" y2="'+Y(b)+'" stroke="#e08a00" stroke-width="2.4"/>'+
   '<circle cx="'+X(0)+'" cy="'+Y(a)+'" r="5" fill="#2e7d32"/><text x="'+X(0)+'" y="'+(Y(a)-9)+'" text-anchor="middle" font-size="12" font-weight="800">eye</text>'+
   '<circle cx="'+X(d)+'" cy="'+Y(b)+'" r="5" fill="#c62828"/><text x="'+(X(d)+8)+'" y="'+(Y(b)+4)+'" font-size="12" font-weight="800">object</text>';
  $('ed-g').innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif;background:#fff;border:1px solid var(--line);border-radius:10px" role="img" aria-label="Observer and object">'+s+'</svg>';
  var r=Math.round(ang*10)/10,msg;
  if(Math.abs(diff)<1e-9)msg='The object is level with the eye: the line of sight is horizontal, so the angle is <b>0°</b> (neither elevation nor depression).';
  else if(diff>0)msg='The object is <b>above</b> the eye: <span class="ok"><b>angle of elevation ≈ '+r+'°</b></span>. tan(angle) = height above eye ÷ distance = '+diff+' ÷ '+d+'.';
  else msg='The object is <b>below</b> the eye: <span class="ok"><b>angle of depression ≈ '+r+'°</b></span>, measured down from the dashed horizontal. From the object, the angle of elevation of the eye is also ≈ '+r+'°.';
  $('ed-o').innerHTML=msg;}
['ed-a','ed-b','ed-d'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
