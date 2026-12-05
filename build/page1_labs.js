(function(){
const NS='http://www.w3.org/2000/svg';
const rand=(a,b)=>a+Math.random()*(b-a);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

function Lab(id,intro){
  const L={root:document.getElementById(id),tok:0};
  L.svg=L.root.querySelector('svg'); L.tpl=L.svg.innerHTML;
  L.$=s=>L.svg.querySelector('#'+s);
  L.obs=L.root.querySelector('.obs');
  L.say=h=>{L.obs.innerHTML=h;};
  L.sign=s=>{const c=L.root.querySelector('.chips [data-s="'+s+'"]'); if(c) c.classList.add('on');};
  L.btn=a=>L.root.querySelector('[data-a="'+a+'"]');
  L.tw=(ms,fn,my)=>new Promise(res=>{
    const t0=performance.now();
    const f=n=>{ if(my!==L.tok) return res(false);
      const t=Math.min(1,Math.max(0,(n-t0)/ms)); fn(t);
      if(t<1) requestAnimationFrame(f); else res(true); };
    requestAnimationFrame(f);
  });
  L.wait=(ms,my)=>new Promise(r=>setTimeout(()=>r(my===L.tok),ms));
  L.dot=(parent,attrs)=>{const c=document.createElementNS(NS,'circle');for(const k in attrs)c.setAttribute(k,attrs[k]);parent.appendChild(c);return c;};
  L.reset=()=>{L.tok++; L.svg.innerHTML=L.tpl;
    L.root.querySelectorAll('.chips span').forEach(c=>c.classList.remove('on'));
    L.root.querySelectorAll('.ctrl button').forEach(b=>b.disabled=false);
    L.say(intro); if(L.onReset) L.onReset(); };
  L.btn('reset').addEventListener('click',L.reset);
  L.say(intro);
  return L;
}

/* ---------- Lab 1: burning magnesium ---------- */
(function(){
  const L=Lab('lab-mg','<b>Your turn:</b> first rub the ribbon with sandpaper. Or try holding it in the flame straight away and see what happens!');
  let cleaned=false;
  L.onReset=()=>{cleaned=false;};
  L.btn('sand').addEventListener('click',async()=>{
    const my=L.tok; L.btn('sand').disabled=L.btn('burn').disabled=true;
    const sp=L.$('mg-sand'), ox=L.$('mg-oxide');
    sp.setAttribute('opacity',1);
    L.say('Rubbing off the dull layer…');
    if(!await L.tw(1400,t=>{sp.setAttribute('transform','translate('+(Math.sin(t*Math.PI*8)*14)+',0)');ox.setAttribute('opacity',1-t);},my)) return;
    sp.setAttribute('opacity',0); L.$('mg-rib').setAttribute('stroke','#c3c8d2');
    cleaned=true; L.btn('burn').disabled=false;
    L.say('The ribbon is clean and shiny now. The dull magnesium oxide layer is gone. Now hold it in the flame.');
  });
  L.btn('burn').addEventListener('click',async()=>{
    const my=L.tok; L.btn('sand').disabled=L.btn('burn').disabled=true;
    const hold=L.$('mg-hold');
    L.$('mg-riblabel').setAttribute('opacity',0);
    L.say('Bringing the ribbon to the flame…');
    hold.style.transform='translate(-161px,12px)';
    if(!await L.wait(1400,my)) return;
    if(!cleaned){
      const sm=L.$('mg-smoulder');
      if(!await L.tw(2200,t=>sm.setAttribute('opacity',(0.35+0.3*Math.sin(t*Math.PI*6)).toFixed(2)),my)) return;
      sm.setAttribute('opacity',0);
      L.say('Hmm. It only glows a little and <b>does not catch fire easily</b>. The dull layer of magnesium oxide on the ribbon is in the way. Rub it with sandpaper first!');
      hold.style.transform='translate(120px,0px)';
      if(!await L.wait(1300,my)) return;
      L.$('mg-riblabel').setAttribute('opacity',1);
      L.btn('sand').disabled=false; L.btn('burn').disabled=false;
      return;
    }
    const fire=L.$('mg-fire');
    fire.setAttribute('opacity',1); L.sign('temp');
    L.say('It caught fire! Now hold it over the watch-glass…');
    hold.style.transform='translate(0px,0px)';
    if(!await L.wait(1300,my)) return;
    L.say('<b>Dazzling white light!</b> Heat and light are given out. Look at the white powder falling into the watch-glass. <i>(Never look straight at real burning magnesium for long!)</i>');
    const rib=L.$('mg-rib'), heap=L.$('mg-heap'), ash=L.$('mg-ash'), flash=L.$('mg-flash');
    let lastAsh=0;
    const ok=await L.tw(6500,t=>{
      const s=0.9*t, x=256+42*s, y=198-7*s;
      rib.setAttribute('x2',x.toFixed(1)); rib.setAttribute('y2',y.toFixed(1));
      fire.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');
      flash.setAttribute('opacity',(0.3+0.12*Math.sin(t*60)).toFixed(2));
      heap.setAttribute('transform','translate(270 318) scale('+ease(t).toFixed(3)+') translate(-270 -318)');
      if(t>0.3) L.sign('colour');
      if(t>0.6) L.sign('state');
      if(t-lastAsh>0.03){ lastAsh=t;
        const c=L.dot(ash,{cx:(x+rand(-4,4)).toFixed(1),cy:y+8,r:rand(1.5,2.8).toFixed(1)});
        const y0=y+8, x0=parseFloat(c.getAttribute('cx')), drift=rand(-14,14);
        L.tw(rand(700,1000),u=>{c.setAttribute('cy',(y0+(310-y0)*u*u).toFixed(1));c.setAttribute('cx',(x0+drift*u).toFixed(1));},my).then(()=>c.remove());
      }
    },my);
    if(!ok) return;
    fire.setAttribute('opacity',0); flash.setAttribute('opacity',0);
    L.$('mg-heaplbl').setAttribute('opacity',1);
    L.say('<b>Finished.</b> The grey metal ribbon has turned into a <b>white powder: magnesium oxide</b>. A new substance has formed, so this is a chemical reaction. Three signs lit up below!');
  });
})();

/* ---------- Lab 2: lead nitrate + potassium iodide ---------- */
(function(){
  const L=Lab('lab-pb','<b>Your turn:</b> both liquids look like plain water. Squeeze the dropper to add potassium iodide to the lead nitrate.');
  L.btn('drop').addEventListener('click',async()=>{
    const my=L.tok; L.btn('drop').disabled=true;
    const bulb=L.$('pb-bulb'), ball=L.$('pb-ball'), tint=L.$('pb-tint'), parts=L.$('pb-parts');
    const all=[];
    for(let i=0;i<5;i++){
      if(!await L.tw(180,t=>bulb.setAttribute('ry',(15-5*Math.sin(t*Math.PI)).toFixed(1)),my)) return;
      ball.setAttribute('opacity',1);
      if(!await L.tw(320,t=>ball.setAttribute('cy',(132+50*t*t).toFixed(1)),my)) return;
      ball.setAttribute('opacity',0); ball.setAttribute('cy',132);
      tint.setAttribute('opacity',Math.min(.85,.25+i*.15).toFixed(2));
      for(let k=0;k<9;k++) all.push(L.dot(parts,{cx:rand(286,314).toFixed(1),cy:rand(182,200).toFixed(1),r:rand(1.4,2.6).toFixed(1)}));
      if(i===0){ L.sign('colour'); L.say('Look! A <b>yellow colour</b> appears the moment the drops touch the liquid.'); }
      if(!await L.wait(150,my)) return;
    }
    L.say('Now wait and watch what happens to the yellow stuff…');
    const start=all.map(c=>({c,y0:+c.getAttribute('cy'),y1:rand(238,262)}));
    const ppt=L.$('pb-ppt');
    const ok=await L.tw(3800,t=>{
      const e=ease(t);
      start.forEach(o=>o.c.setAttribute('cy',(o.y0+(o.y1-o.y0)*e).toFixed(1)));
      ppt.setAttribute('y',(270-32*e).toFixed(1));
      tint.setAttribute('opacity',(.85-.5*e).toFixed(2));
      if(t>.5) L.sign('state');
    },my);
    if(!ok) return;
    L.$('pb-l1b').textContent='(now mixed, pale yellow)';
    L.$('pb-l2').setAttribute('opacity',1);
    L.say('The yellow <b>solid</b> has settled at the bottom. It is <b>lead iodide</b>, a new substance that does not dissolve in water. A solid that forms inside a liquid like this is called a <b>precipitate</b>.');
  });
})();

/* ---------- Lab 3: zinc + dilute acid ---------- */
(function(){
  const L=Lab('lab-zn','<b>Your turn:</b> there are zinc granules in the flask. Pour in some dilute sulphuric acid.');
  let poured=false, warmth=0;
  const touch=L.btn('touch');
  L.onReset=()=>{poured=false;warmth=0;touch.disabled=true;};
  touch.disabled=true;
  L.btn('pour').addEventListener('click',async()=>{
    const my=L.tok; L.btn('pour').disabled=true;
    const acid=L.$('zn-acid'), st=L.$('zn-stream');
    st.setAttribute('opacity',1);
    L.say('Pouring the acid…');
    if(!await L.tw(1800,t=>{const lv=313-93*t; acid.setAttribute('y',lv.toFixed(1)); acid.setAttribute('height',(313-lv).toFixed(1)); st.setAttribute('y2',lv.toFixed(1));},my)) return;
    st.setAttribute('opacity',0); poured=true; touch.disabled=false;
    L.$('zn-l-acid').setAttribute('opacity',1);
    L.$('zn-l-gas').setAttribute('opacity',1);
    L.sign('gas');
    L.say('<b>Bubbles!</b> A gas is coming out from around the zinc. This gas is <b>hydrogen</b>. Keep an eye on the thermometer.');
    const bub=L.$('zn-bub'), puff=L.$('zn-puff'), merc=L.$('zn-merc'), zinc=L.$('zn-zinc');
    const xs=[246,274,320,346,370];
    const t0=performance.now(); let last=0;
    const loop=n=>{
      if(my!==L.tok) return;
      const el=(n-t0)/1000;
      if(n-last>75){ last=n;
        const x0=xs[Math.floor(Math.random()*xs.length)]+rand(-5,5);
        const b=L.dot(bub,{cx:x0.toFixed(1),cy:300,r:rand(1.8,3.8).toFixed(1)});
        const w=rand(2,5), ph=rand(0,6);
        L.tw(rand(900,1500),u=>{b.setAttribute('cy',(300-78*u).toFixed(1));b.setAttribute('cx',(x0+w*Math.sin(ph+u*9)).toFixed(1));},my).then(()=>{
          b.remove();
          if(my===L.tok && Math.random()<.35){
            const px=rand(280,320), p=L.dot(puff,{cx:px.toFixed(1),cy:52,r:rand(2,4).toFixed(1)});
            L.tw(1400,u=>{p.setAttribute('cy',(52-46*u).toFixed(1));p.setAttribute('opacity',(1-u).toFixed(2));},my).then(()=>p.remove());
          }
        });
      }
      warmth=Math.min(1,el/7);
      const top=236-64*ease(warmth);
      merc.setAttribute('y',top.toFixed(1)); merc.setAttribute('height',(288-top).toFixed(1));
      const sc=1-0.15*Math.min(1,el/25);
      zinc.setAttribute('transform','translate(305 306) scale('+sc.toFixed(3)+') translate(-305 -306)');
      if(warmth>.45 && !L._told){ L._told=true; L.sign('temp');
        L.say('The thermometer is <b>rising</b>, so the flask is getting <b>warmer</b>. Heat is being given out. Click <b>Touch the flask</b> to feel it.'); }
      requestAnimationFrame(loop);
    };
    L._told=false;
    requestAnimationFrame(loop);
  });
  touch.addEventListener('click',()=>{
    if(!poured) return;
    L.$('zn-heat').setAttribute('opacity',1);
    L.sign('temp');
    L.say(warmth>.45
      ? '<b>It feels warm!</b> This reaction gives out heat. Two signs: <b>gas given out</b> and <b>change in temperature</b>. Zinc reacted with the acid to make hydrogen gas and zinc sulphate (which stays dissolved, so we cannot see it).'
      : 'It is starting to feel a little warm… wait a few seconds and the thermometer will rise more.');
  });
})();
})();
