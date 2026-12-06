(function(){
function draw(){
  var x=+$('ph-x').value,L=2*x+1,A=L*x;$('ph-xl').textContent=x;
  var sc=Math.min(300/41,150/20),w=L*sc,h=x*sc,W=340,H=190,ok=A===300;
  $('ph-svg').innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:'+W+'px;font-family:Nunito,sans-serif" role="img" aria-label="Hall of breadth '+x+' m and length '+L+' m">'+
    '<rect x="20" y="10" width="'+w+'" height="'+h+'" fill="'+(ok?'#e3f4e6':'#e8f0fb')+'" stroke="'+(ok?'#2e7d32':'#1d6fd6')+'" stroke-width="2"/>'+
    '<text x="'+(20+w/2)+'" y="'+(10+h+16)+'" text-anchor="middle" font-size="12" font-weight="800">length 2x + 1 = '+L+' m</text>'+
    '<text x="'+(16)+'" y="'+(10+h/2)+'" text-anchor="end" font-size="12" font-weight="800" transform="rotate(-90 14 '+(10+h/2)+')">'+x+' m</text></svg>';
  var msg=ok?'<span class="ok"><b>Exactly 300 m². Found it!</b></span> Breadth 12 m, length 25 m. Check: 2(12)² + 12 − 300 = 288 + 12 − 300 = 0 ✓':
    A<300?'<span class="bad">Too small</span>, '+(300-A)+' m² short. Try a bigger breadth.':'<span class="bad">Too big</span>, '+(A-300)+' m² extra. Try a smaller breadth.';
  $('ph-o').innerHTML='Length = 2('+x+') + 1 = <b>'+L+' m</b><br>Area = '+L+' × '+x+' = <b>'+A+' m²</b> (we need 300)<br>2x² + x − 300 = 2('+x*x+') + '+x+' − 300 = <b>'+(2*x*x+x-300).toString().replace('-','−')+'</b><br>'+msg;
}
$('ph-x').addEventListener('input',draw);draw();
})();
