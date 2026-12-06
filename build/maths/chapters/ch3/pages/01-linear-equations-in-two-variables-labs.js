(function(){
$('g-one').innerHTML=plotSVG(function(x){return 10-x;},{xmin:-2,xmax:12,ymin:-2,ymax:12,ticks:true,id:'o',marks:[[0,10],[2,8],[5,5],[7,3],[10,0]],label:'Line x + y = 10 through its solutions'});
function draw(){
  var x=+$('ak-x').value,y=+$('ak-y').value;$('ak-xl').textContent=x;$('ak-yl').textContent=y;
  var c1=(y===x/2),spent=3*x+4*y,c2=spent===20;
  $('ak-o').innerHTML='Fact 1, y = x/2: '+y+' = '+x+'/2 = '+nf(x/2)+' → '+(c1?'<span class="ok">true</span>':'<span class="bad">false</span>')+
   '<br>Fact 2, 3x + 4y = 20: 3('+x+') + 4('+y+') = '+spent+' → '+(c2?'<span class="ok">true</span>':'<span class="bad">false</span>')+
   '<br>'+(c1&&c2?'<b>Both are true!</b> This pair (x, y) = ('+x+', '+y+') is the solution.':c1||c2?'Only one fact is true. A solution of the <b>pair</b> must make both true.':'Neither fact is true. Keep trying.');
}
['ak-x','ak-y'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
