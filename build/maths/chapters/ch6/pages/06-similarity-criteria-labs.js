(function(){
function L(a,b,t){return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
var D=[0,0],E=[6,0],F=[2.2,4.2],P=L(D,E,0.55),Qp=L(D,F,0.55);
drawFigs({'g-aa':{pts:{D:D,E:E,F:F,P:P,Q:Qp},segs:[['D','E'],['E','F'],['F','D'],['P','Q',{color:'#c62828'}]],ang:[['E','D','F','',1],['D','P','Q','',2],['D','E','F','',2]],par:[['P','Q',1],['E','F',1]],off:{P:[0,-1],Q:[-1,0.2]},W:380,label:'Smaller triangle DPQ placed in the corner of DEF; PQ is parallel to EF'}});
var M=$('sm-m'),IN=$('sm-in');
var F_={sss:'<div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔABC: AB <input id="s1" style="width:58px"> BC <input id="s2" style="width:58px"> CA <input id="s3" style="width:58px"></div><div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔPQR: PQ <input id="t1" style="width:58px"> QR <input id="t2" style="width:58px"> RP <input id="t3" style="width:58px"></div>',
 aa:'<div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔABC: ∠A <input id="s1" style="width:58px">° ∠B <input id="s2" style="width:58px">°</div><div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔPQR: ∠P <input id="t1" style="width:58px">° ∠Q <input id="t2" style="width:58px">°</div>',
 sas:'<div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔABC: AB <input id="s1" style="width:58px"> AC <input id="s2" style="width:58px"> ∠A <input id="s3" style="width:58px">°</div><div class="inrow" style="gap:6px;align-items:center;flex-wrap:wrap">ΔPQR: PQ <input id="t1" style="width:58px"> PR <input id="t2" style="width:58px"> ∠P <input id="t3" style="width:58px">°</div>'};
var PRE={sss:[['Fig 6.34 (ii)',['2','2.5','3','6','4','5']],['Fig 6.34 (iii)',['2.7','2','3','4','5','6']],['Example 5',['3.8','6','5.196','12','7.6','10.392']],['Activity 5',['3','6','8','4.5','9','12']]],
 aa:[['Fig 6.34 (i)',['60','80','60','80']],['Fig 6.34 (vi)',['70','80','70','80']],['Swapped order',['50','60','70','50']],['Not similar',['50','60','50','80']]],
 sas:[['Fig 6.34 (iv)',['2.5','5','70','5','10','70']],['Activity 6',['2','4','50','3','6','50']],['Swapped sides',['4','6','40','9','6','40']],['Angle differs',['2','4','50','3','6','60']]]};
function build(){var m=M.value;IN.innerHTML=F_[m];var pk=$('sm-q');pk.innerHTML='';PRE[m].forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=function(){var ids=m==='aa'?['s1','s2','t1','t2']:['s1','s2','s3','t1','t2','t3'];ids.forEach(function(id,i){$(id).value=t[1][i];});run();};pk.appendChild(b);});
  var ids=m==='aa'?['s1','s2','t1','t2']:['s1','s2','s3','t1','t2','t3'];ids.forEach(function(id,i){$(id).value=PRE[m][0][1][i];$(id).addEventListener('keydown',function(e){if(e.key==='Enter')run();});});run();}
function num(id){var v=parseFloat(($(id).value||'').replace('−','-'));return isFinite(v)&&v>0?v:null;}
function r3(x){return Math.round(x*1000)/1000;}
function close(a,b){return Math.abs(a-b)<1e-3*Math.max(1,Math.abs(a));}
function run(){var m=M.value,O=$('sm-o');$('sm-e').textContent='';var L=[];
  if(m==='sss'){var a=[num('s1'),num('s2'),num('s3')],b=[num('t1'),num('t2'),num('t3')];
    if(a.concat(b).some(function(x){return x===null;})){$('sm-e').textContent='Enter six positive numbers.';O.innerHTML='';return;}
    function bad(s){var t=s.slice().sort(function(x,y){return x-y;});return t[0]+t[1]<=t[2];}
    if(bad(a)||bad(b)){$('sm-e').textContent='These lengths cannot form a triangle (the two smaller sides must add up to more than the largest).';O.innerHTML='';return;}
    /* side i opposite vertex: AB opp C, BC opp A, CA opp B */
    var sa=[['AB','C',a[0]],['BC','A',a[1]],['CA','B',a[2]]],sb=[['PQ','R',b[0]],['QR','P',b[1]],['RP','Q',b[2]]];
    sa.sort(function(x,y){return x[2]-y[2];});sb.sort(function(x,y){return x[2]-y[2];});
    L.push('Sort each triangle\'s sides: ΔABC: '+sa.map(function(s){return s[0]+' = '+s[2];}).join(' &lt; ')+'; ΔPQR: '+sb.map(function(s){return s[0]+' = '+s[2];}).join(' &lt; '));
    var r=sa.map(function(s,i){return s[2]/sb[i][2];});
    L.push('Ratios: '+sa.map(function(s,i){return s[0]+'/'+sb[i][0]+' = '+r3(r[i]);}).join(', '));
    if(close(r[0],r[1])&&close(r[1],r[2])){var map={};sa.forEach(function(s,i){map[s[1]]=sb[i][1];});
      L.push('<span class="ok"><b>All ratios are equal: similar by SSS.</b></span> Matching vertices (each opposite the matching side): A ↔ '+map.A+', B ↔ '+map.B+', C ↔ '+map.C+'.');
      L.push('Statement: <b>ΔABC ~ Δ'+map.A+map.B+map.C+'</b>. Each side of ΔPQR is '+r3(1/r[0])+' times the matching side of ΔABC.');}
    else L.push('<span class="bad"><b>The ratios are not all equal: not similar.</b></span>');}
  else if(m==='aa'){var A=num('s1'),B=num('s2'),P=num('t1'),Q=num('t2');
    if([A,B,P,Q].some(function(x){return x===null;})||A+B>=180||P+Q>=180){$('sm-e').textContent='Enter two angles per triangle that add up to less than 180°.';O.innerHTML='';return;}
    var C=180-A-B,R=180-P-Q,ta={A:A,B:B,C:C},tb={P:P,Q:Q,R:R};
    L.push('Third angles: ∠C = 180 − '+A+' − '+B+' = '+r3(C)+'°, ∠R = 180 − '+P+' − '+Q+' = '+r3(R)+'°.');
    L.push('ΔABC: '+['A','B','C'].map(function(k){return '∠'+k+' = '+r3(ta[k])+'°';}).join(', ')+'; ΔPQR: '+['P','Q','R'].map(function(k){return '∠'+k+' = '+r3(tb[k])+'°';}).join(', '));
    var perms=[['P','Q','R'],['P','R','Q'],['Q','P','R'],['Q','R','P'],['R','P','Q'],['R','Q','P']],hit=null;
    perms.forEach(function(p){if(!hit&&close(ta.A,tb[p[0]])&&close(ta.B,tb[p[1]])&&close(ta.C,tb[p[2]]))hit=p;});
    if(hit)L.push('<span class="ok"><b>The angles match: similar by AA.</b></span> A ↔ '+hit[0]+', B ↔ '+hit[1]+', C ↔ '+hit[2]+'. Statement: <b>ΔABC ~ Δ'+hit.join('')+'</b>.');
    else L.push('<span class="bad"><b>The three angles do not match: not similar.</b></span>');}
  else{var ab=num('s1'),ac=num('s2'),A2=num('s3'),pq=num('t1'),pr=num('t2'),P2=num('t3');
    if([ab,ac,A2,pq,pr,P2].some(function(x){return x===null;})||A2>=180||P2>=180){$('sm-e').textContent='Enter positive sides and angles below 180°.';O.innerHTML='';return;}
    if(!close(A2,P2)){L.push('∠A = '+A2+'° but ∠P = '+P2+'°. The included angles are not equal, so <b>SAS cannot be used</b> with these parts.');}
    else{L.push('Included angles: ∠A = ∠P = '+A2+'° ✓');
      if(close(ab/pq,ac/pr))L.push('AB/PQ = '+r3(ab/pq)+' and AC/PR = '+r3(ac/pr)+': equal. <span class="ok"><b>Similar by SAS: ΔABC ~ ΔPQR.</b></span>');
      else if(close(ab/pr,ac/pq))L.push('AB/PQ ≠ AC/PR, but AB/PR = '+r3(ab/pr)+' and AC/PQ = '+r3(ac/pq)+' are equal. So B matches R and C matches Q. <span class="ok"><b>Similar by SAS: ΔABC ~ ΔPRQ.</b></span>');
      else L.push('AB/PQ = '+r3(ab/pq)+', AC/PR = '+r3(ac/pr)+' (and the swapped ratios differ too). <span class="bad"><b>Not similar.</b></span>');}}
  O.innerHTML=L.join('<br>');}
M.addEventListener('change',build);$('sm-go').onclick=run;build();
})();
