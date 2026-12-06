(function(){
function L(a,b,t){return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
function X(p1,p2,p3,p4){var d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]),t=((p1[0]-p3[0])*(p3[1]-p4[1])-(p1[1]-p3[1])*(p3[0]-p4[0]))/d;return L(p1,p2,t);}
function foot(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return[a[0]+t*dx,a[1]+t*dy];}
/* Ex4: PQ ∥ RS, PS and QR cross at O */
var e4={P:[0,4],Q:[3,4],R:[1,0],S:[5.5,0]};e4.O=X(e4.P,e4.S,e4.Q,e4.R);
/* Ex6 */
var e6={A:[0,3.5],C:[5,0],B:[4.5,3.2],D:[0.6,0.4]};e6.O=X(e6.A,e6.C,e6.B,e6.D);
/* Q2: D,O,B line; C,O,A line, DC ∥ AB */
var q2={D:[1.2,4],C:[2.6,4],O:[1.9,2.6],A:[0.3,-0.6],B:[3.5,-0.6]};
/* Q4 */
var q4={Q:[0,0],R:[6,0],P:[3,2.6],S:[4.6,0],T:[3.6,3.12]};
/* Q7 altitudes */
var q7={A:[0,0],B:[6,0],C:[1.6,4.2]};q7.D=foot(q7.A,q7.B,q7.C);q7.E=foot(q7.C,q7.A,q7.B);q7.P=X(q7.A,q7.D,q7.C,q7.E);
/* Q8 parallelogram ABCD, E on AD produced */
var q8={A:[0,0],B:[4,0],C:[5.2,2.6],D:[1.2,2.6]};q8.E=L(q8.A,q8.D,1.7);q8.F=X(q8.B,q8.E,q8.C,q8.D);
/* Q11 */
var q11={B:[0,0],C:[4,0],A:[2,4.4],E:[-2.2,0]};q11.D=[2,0];q11.F=foot(q11.E,q11.A,q11.C);
/* Q13 */
var q13={B:[0,0],C:[6,0],A:[1.8,3.6]};var ca2=Math.pow(q13.C[0]-q13.A[0],2)+Math.pow(q13.A[1],2);q13.D=[6-ca2/6,0];
drawFigs({
 'g-e4':{pts:e4,segs:[['P','Q'],['R','S'],['P','S'],['Q','R']],par:[['P','Q',1],['R','S',1]],off:{O:[1,0]},W:330,label:'NCERT Fig 6.29'},
 'g-e6':{pts:e6,segs:[['A','C'],['B','D'],['A','D'],['B','C']],off:{O:[0,1.2]},W:320,label:'NCERT Fig 6.31'},
 'g-q2':{pts:q2,segs:[['D','C'],['A','B'],['D','B'],['C','A']],par:[['D','C',1],['A','B',1]],ang:[['C','D','O','70°',1],['B','O','C','125°',1]],off:{O:[-1.2,0]},W:300,label:'NCERT Fig 6.35'},
 'g-q4':{pts:q4,segs:[['Q','R'],['R','P'],['P','S'],['Q','T'],['T','R']],ang:[['R','Q','P','1',1],['Q','R','P','2',1]],off:{P:[-1,0.4],T:[0.3,1]},W:340,label:'NCERT Fig 6.36'},
 'g-q7':{pts:q7,segs:[['A','B'],['B','C'],['C','A'],['A','D'],['C','E']],right:[['B','E','C'],['A','D','B']],off:{P:[1,0.3]},W:330,label:'NCERT Fig 6.38'},
 'g-q8':{pts:q8,segs:[['A','B'],['B','C'],['C','D'],['A','E'],['B','E']],W:330,label:'Parallelogram ABCD with E on AD produced'},
 'g-q11':{pts:q11,segs:[['E','C'],['A','B'],['A','C'],['A','D'],['E','F']],right:[['A','D','C'],['E','F','C']],W:340,label:'NCERT Fig 6.40'},
 'g-q13':{pts:q13,segs:[['A','B'],['B','C'],['C','A'],['A','D']],ang:[['A','D','C','',1],['B','A','C','',1]],W:330,label:'D on BC with angle ADC equal to angle BAC'}});
})();
