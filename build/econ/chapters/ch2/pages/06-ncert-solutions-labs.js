(function(){
var C=['#16a34a','#1d6fd6','#e08a00'],R=[['2001–02',[30.8,24.2,45.0]],['2021–22',[17.9,29.3,52.8]]];
var h='<div style="display:flex;flex-wrap:wrap;gap:12px;font-size:13px;margin:6px 0">'+['Primary','Secondary','Tertiary'].map(function(n,i){return '<span><i style="display:inline-block;width:12px;height:12px;background:'+C[i]+';border-radius:2px;margin-right:4px;vertical-align:-1px"></i>'+n+'</span>';}).join('')+'</div>';
R.forEach(function(r){h+='<div style="display:flex;align-items:center;gap:8px;margin:8px 0;font-size:13px"><span style="width:58px;font-weight:700">'+r[0]+'</span><div style="flex:1;display:flex;height:26px;border-radius:4px;overflow:hidden">';r[1].forEach(function(v,i){h+='<div style="width:'+v+'%;background:'+C[i]+';color:#fff;font-size:11px;text-align:center;line-height:26px">'+v+'%</div>';});h+='</div></div>';});
$('q24-g').innerHTML=h;
})();
