(function(){
function term(k,p){return (k===1?'':k===-1?'−':String(k).replace('-','−'))+'√'+p;}
function draw(){
  var r=+$('ir-r').value,k=+$('ir-k').value,p=$('ir-p').value;
  $('ir-rl').textContent=String(r).replace('-','−');$('ir-kl').textContent=String(k).replace('-','−');
  var O=$('ir-o');
  if(k===0){O.innerHTML='With k = 0 the number is just '+String(r).replace('-','−')+', which is <b>rational</b>. This is why the rule needs a <b>non-zero</b> multiplier of √'+p+'.';return;}
  if(k===1&&r===0){O.innerHTML='This is just √'+p+' itself. Its irrationality needs the full proof from the previous page (assume √'+p+' = a/b, square, …). Change r or k.';return;}
  var num=(r===0?'':String(r).replace('-','−')+(k>0?' + ':' − '))+(r===0?term(k,p):term(Math.abs(k),p));
  var L=[];
  L.push('Number: <b>'+num+'</b>');
  L.push('Assume '+num+' = a/b (a, b coprime integers, b ≠ 0).');
  var rhs=r===0?'a/b':(r>0?'a/b − '+r+' = (a − '+r+'b)/b':'a/b + '+(-r)+' = (a + '+(-r)+'b)/b');
  if(r!==0)L.push((r>0?'Subtract ':'Add ')+Math.abs(r)+': '+term(k,p)+' = '+rhs);
  var top=r===0?'a':(r>0?'a − '+r+'b':'a + '+(-r)+'b');
  var bot=k===1?'b':(k===-1?'(−b)':(k<0?'('+String(k).replace('-','−')+'b)':k+'b'));
  if(k!==1)L.push('Divide by '+String(k).replace('-','−')+': √'+p+' = '+(top.indexOf(' ')>0?'('+top+')':top)+' / '+(bot.charAt(0)==='('?bot:'('+bot+')'));
  else if(r===0)L.push('√'+p+' = a/b');
  L.push('Top and bottom are integers and the bottom is not 0, so the right side is <b>rational</b>. That would make √'+p+' rational: a <b>contradiction</b>. So '+num+' is <span class="ok">irrational</span>.');
  O.innerHTML=L.join('<br>');
}
['ir-r','ir-k','ir-p'].forEach(function(id){$(id).addEventListener('input',draw);});draw();
})();
