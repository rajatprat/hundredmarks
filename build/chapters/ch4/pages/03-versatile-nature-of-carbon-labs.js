(function(){
var g=document.getElementById('skel'),h='';
var s1={atoms:[],bonds:[]};for(var i=0;i<5;i++){s1.atoms.push(['C',30+i*38,100]);if(i)s1.bonds.push([i-1,i,1]);}
var s2={atoms:[['C',250,100],['C',290,100],['C',330,100],['C',370,100],['C',290,60],['C',330,140]],bonds:[[0,1,1],[1,2,1],[2,3,1],[1,4,1],[2,5,1]]};
var s3={atoms:[],bonds:[]};for(i=0;i<6;i++){var t=i*Math.PI/3-Math.PI/2;s3.atoms.push(['C',530+48*Math.cos(t),100+48*Math.sin(t)]);s3.bonds.push([i,(i+1)%6,1]);}
h=lineSVG(s1,{fs:16})+lineSVG(s2,{fs:16})+lineSVG(s3,{fs:16})+
 '<g font-family="Nunito, sans-serif" font-size="14" font-weight="800" text-anchor="middle" fill="#5b6272"><text x="106" y="185">Straight chain</text><text x="310" y="185">Branched chain</text><text x="530" y="185">Ring</text></g>';
g.innerHTML=h;
})();
