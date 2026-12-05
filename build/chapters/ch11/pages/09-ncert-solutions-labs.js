(function(){
var b=document.getElementById('sol-all'),open=false;
b.onclick=function(){open=!open;document.querySelectorAll('article details').forEach(function(d){if(!d.closest('.faq'))d.open=open;});b.textContent=open?'Hide all answers':'Show all answers';};
})();
