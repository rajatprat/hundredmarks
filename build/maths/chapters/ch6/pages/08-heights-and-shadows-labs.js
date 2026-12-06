(function(){
drawFigs({'g-sun':{pts:{P:[0,1.5],Q:[0,0],R:[1,0],T:[3,4.5],U:[3,0],V:[6,0]},segs:[['P','Q'],['Q','R'],['P','R',{color:'#e08a00',dash:true}],['T','U'],['U','V'],['T','V',{color:'#e08a00',dash:true}]],right:[['P','Q','R'],['T','U','V']],ang:[['P','R','Q','',1],['T','V','U','',1]],par:[['P','R',1],['T','V',1]],hide:[],W:400,label:'Pole PQ with shadow QR and tower TU with shadow UV; sun rays PR and TV are parallel'},
 'g-lamp':{pts:{A:[0,3.6],B:[0,0],C:[4.8,0.9],D:[4.8,0],E:[6.4,0]},segs:[['A','B',{w:3}],['C','D',{w:3,color:'#2e7d32'}],['B','E'],['A','E',{color:'#e08a00',dash:true}]],right:[['A','B','E'],['C','D','E']],lens:[['B','D','4.8 m',-1],['D','E','x',-1],['A','B','3.6 m',-1]],W:400,label:'Lamp-post AB, girl CD, shadow DE'}});
var M=$('hs-m'),IN=$('hs-in');
var F={sun:'<div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">Object 1 height <input id="h1" value="6" style="width:62px"> m, shadow <input id="s1" value="4" style="width:62px"> m</div><div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">Object 2 shadow <input id="s2" value="28" style="width:62px"> m (find its height)</div>',
 lamp:'<div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">Lamp height <input id="h1" value="3.6" style="width:62px"> m, person height <input id="s1" value="0.9" style="width:62px"> m</div><div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">Distance from post <input id="s2" value="4.8" style="width:62px"> m (find the shadow)</div>'};
function build(){IN.innerHTML=F[M.value];['h1','s1','s2'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();}
function n(id){var v=parseFloat($(id).value);return isFinite(v)&&v>0?v:null;}
function r(x){return Math.round(x*1000)/1000;}
function run(){var a=n('h1'),b=n('s1'),c=n('s2'),O=$('hs-o'),G=$('hs-g');$('hs-e').textContent='';
  if(a===null||b===null||c===null){$('hs-e').textContent='Enter positive numbers (in the same units).';O.innerHTML='';G.innerHTML='';return;}
  if(M.value==='sun'){var h=a*c/b;
    G.innerHTML=geoSVG({pts:{A:[0,a],B:[0,0],C:[b,0],P:[b+1+0,h],Q:[b+1,0],R:[b+1+c,0]},segs:[['A','B',{w:3}],['B','C'],['A','C',{color:'#e08a00',dash:true}],['P','Q',{w:3}],['Q','R'],['P','R',{color:'#e08a00',dash:true}]],right:[['A','B','C'],['P','Q','R']],hide:['A','B','C','P','Q','R'],W:420,label:'Two objects and their shadows'});
    O.innerHTML='Similar triangles (AA): height ÷ shadow is the same.<br>h/'+c+' = '+a+'/'+b+', so h = '+c+' × '+a+' ÷ '+b+' = <b>'+r(h)+' m</b>.';}
  else{if(b>=a){$('hs-e').textContent='The person must be shorter than the lamp.';O.innerHTML='';G.innerHTML='';return;}
    var x=b*c/(a-b);
    G.innerHTML=geoSVG({pts:{A:[0,a],B:[0,0],C:[c,b],D:[c,0],E:[c+x,0]},segs:[['A','B',{w:3}],['C','D',{w:3,color:'#2e7d32'}],['B','E'],['A','E',{color:'#e08a00',dash:true}]],right:[['A','B','E'],['C','D','E']],W:420,label:'Lamp-post and person with shadow'});
    O.innerHTML='ΔABE ~ ΔCDE (AA): (distance + x)/x = lamp/person.<br>('+c+' + x)/x = '+a+'/'+b+' = '+r(a/b)+'<br>'+c+' + x = '+r(a/b)+'x, so x = '+c+' ÷ ('+r(a/b)+' − 1) = <b>'+r(x)+' m</b>.';}}
M.addEventListener('change',build);$('hs-go').onclick=run;build();
})();
