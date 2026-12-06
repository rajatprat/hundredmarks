(function(){
function L(a,b,t){return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
function X(p1,p2,p3,p4){var d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]),t=((p1[0]-p3[0])*(p3[1]-p4[1])-(p1[1]-p3[1])*(p3[0]-p4[0]))/d;return L(p1,p2,t);}
var A=[0,0],B=[6,0],C=[4.5,3.4],D=[1.5,3.4],E=L(A,D,0.4),F=L(B,C,0.4),G=L(A,C,0.4);
var q3={A:[0,2],B:[4,4],C:[6.5,2],D:[5,0]};q3.L=L(q3.A,q3.C,0.6);q3.M=L(q3.A,q3.B,0.6);q3.N=L(q3.A,q3.D,0.6);
var q4={B:[0,0],C:[6,0],A:[2.5,4],E:[4,0]};q4.D=L(q4.B,q4.A,4/6);q4.F=L(q4.B,q4.E,4/6);
var q5={P:[3,5],Q:[0,0],R:[6,0],O:[3.3,1.5]};q5.D=L(q5.P,q5.O,0.5);q5.E=L(q5.P,q5.Q,0.5);q5.F=L(q5.P,q5.R,0.5);
var q6={P:[3,5],Q:[0,0],R:[6.4,0.3],O:[3.2,1.8]};q6.A=L(q6.O,q6.P,0.5);q6.B=L(q6.O,q6.Q,0.5);q6.C=L(q6.O,q6.R,0.5);
var q9={A:[0,0],B:[6,0],C:[4.2,3],D:[1.2,3]};q9.O=X(q9.A,q9.C,q9.B,q9.D);q9.E=L(q9.A,q9.D,q9.O[1]/3);
drawFigs({
 'g-e2':{pts:{A:A,B:B,C:C,D:D,E:E,F:F,G:G},segs:[['A','B'],['B','C'],['C','D'],['D','A'],['E','F',{color:'#c62828'}],['A','C',{dash:true,color:'#6b7280'}]],par:[['A','B',1],['D','C',1],['E','F',1]],off:{G:[0.3,1]},W:360,label:'Trapezium ABCD with EF parallel to AB, diagonal AC'},
 'g-q3':{pts:q3,segs:[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['L','M',{color:'#c62828'}],['L','N',{color:'#2e7d32'}]],par:[['L','M',1],['C','B',1],['L','N',2],['C','D',2]],off:{L:[0.3,1]},W:360,label:'NCERT Fig 6.18'},
 'g-q4':{pts:q4,segs:[['A','B'],['B','C'],['C','A'],['A','E'],['D','E',{color:'#c62828'}],['D','F',{color:'#2e7d32'}]],par:[['D','E',1],['A','C',1],['D','F',2],['A','E',2]],W:360,label:'NCERT Fig 6.19'},
 'g-q5':{pts:q5,segs:[['P','Q'],['Q','R'],['R','P'],['P','O'],['O','Q'],['O','R'],['D','E',{color:'#c62828'}],['D','F',{color:'#2e7d32'}],['E','F',{dash:true,color:'#6b7280'}]],par:[['D','E',1],['O','Q',1],['D','F',2],['O','R',2]],off:{D:[0.2,1],O:[0.3,-1]},W:340,label:'NCERT Fig 6.20'},
 'g-q6':{pts:q6,segs:[['P','Q'],['Q','R'],['R','P'],['O','P'],['O','Q'],['O','R'],['A','B',{color:'#c62828'}],['A','C',{color:'#2e7d32'}],['B','C',{dash:true,color:'#6b7280'}]],par:[['A','B',1],['P','Q',1],['A','C',2],['P','R',2]],off:{O:[0.3,1],A:[0.6,0.6]},W:340,label:'NCERT Fig 6.21'},
 'g-q9':{pts:q9,segs:[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D'],['E','O',{color:'#c62828',dash:true}]],par:[['A','B',1],['D','C',1]],off:{O:[0,-1.2]},W:360,label:'Trapezium with diagonals meeting at O'}});
})();
