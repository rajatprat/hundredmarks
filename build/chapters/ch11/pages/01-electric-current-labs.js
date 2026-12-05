(function(){
var c=cCell(160,40,1,'cell'),k=cKey(480,40,true),b=cBulb(480,190,0.6),a=cMeter(160,190,'A','ammeter');
var s=cWire([[c.r,40],[k.l,40]])+cWire([[k.r,40],[580,40],[580,190],[b.r,190]])+cWire([[b.l,190],[a.r,190]])+cWire([[a.l,190],[60,190],[60,40],[c.l,40]]);
s+=c.svg+k.svg+b.svg+a.svg+'<text x="480" y="18" text-anchor="middle" font-size="13" fill="#5b6272">plug key (closed)</text><text x="480" y="225" text-anchor="middle" font-size="13" fill="#5b6272">bulb</text>';
s+='<path d="M350 30 L330 40 L350 50" fill="none" stroke="#d7261e" stroke-width="2.5"/><text x="340" y="22" text-anchor="middle" font-size="12" fill="#d7261e" font-weight="800">current</text>';
s+='<path d="M330 180 L350 190 L330 200" fill="none" stroke="#1d6fd6" stroke-width="2.5"/><text x="340" y="220" text-anchor="middle" font-size="12" fill="#1d6fd6" font-weight="800">current (+ → −)</text>';
document.getElementById('c1').innerHTML=s;
})();
