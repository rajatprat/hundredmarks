(function(){
var A=[0,0],B=[4,0],C=[4,3];
drawFigs({'g-a':{pts:{A:A,B:B,C:C},segs:[['A','B',{color:'#2e7d32',w:3}],['B','C',{color:'#c62828',w:3}],['C','A',{color:'#1d6fd6',w:3}]],right:[['A','B','C']],ang:[['B','A','C','',1]],lens:[['A','B','adjacent'],['B','C','opposite'],['C','A','hypotenuse']],W:320,pad:60,label:'Sides named for angle A'},
 'g-c':{pts:{A:A,B:B,C:C},segs:[['A','B',{color:'#c62828',w:3}],['B','C',{color:'#2e7d32',w:3}],['C','A',{color:'#1d6fd6',w:3}]],right:[['A','B','C']],ang:[['A','C','B','',1]],lens:[['A','B','opposite'],['B','C','adjacent'],['C','A','hypotenuse']],W:320,pad:60,label:'Sides named for angle C'}});
function r(x){return (Math.round(x*1000)/1000).toFixed(3);}
function draw(){var a=+$('tr-a').value,h=+$('tr-h').value;$('tr-al').textContent=a;$('tr-hl').textContent=h;
  var t=a*Math.PI/180,adj=h*Math.cos(t),opp=h*Math.sin(t);
  /* fixed drawing scale so size really changes */
  var pts={A:[0,0],B:[adj,0],C:[adj,opp]},W=Math.round(60+adj*34);
  $('tr-g').innerHTML=geoSVG({pts:pts,segs:[['A','B',{color:'#2e7d32',w:3}],['B','C',{color:'#c62828',w:3}],['C','A',{color:'#1d6fd6',w:3}]],right:[['A','B','C']],ang:[['B','A','C',a+'°',1]],W:W,label:'Right triangle with angle '+a+' degrees'});
  $('tr-o').innerHTML='opposite = '+r(opp)+', adjacent = '+r(adj)+', hypotenuse = '+h+
   '<br><b>sin A</b> = '+r(opp)+'/'+h+' = <b>'+r(Math.sin(t))+'</b> &nbsp; <b>cos A</b> = '+r(adj)+'/'+h+' = <b>'+r(Math.cos(t))+'</b> &nbsp; <b>tan A</b> = '+r(opp)+'/'+r(adj)+' = <b>'+r(Math.tan(t))+'</b>'+
   '<br>Move the <b>size</b> slider: the sides change but the three ratios do not. Move the <b>angle</b> slider: the ratios change.';}
['tr-a','tr-h'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
