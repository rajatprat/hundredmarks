export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function forces(left,right,mass){return{net:right-left,acceleration:(right-left)/mass};}
export function pressure(force,areaCm2){return force/(areaCm2/10000);}
export function motion(u,a,t){return{velocity:u+a*t,displacement:u*t+0.5*a*t*t};}
export function energy(mass,totalHeight,height,g=9.8){const total=mass*g*totalHeight,potential=mass*g*height;return{total,potential,kinetic:total-potential,speed:Math.sqrt(2*g*(totalHeight-height))};}
export function solution(solute,water,solubility){const capacity=water*solubility/100,dissolved=Math.min(solute,capacity);return{capacity,dissolved,undissolved:Math.max(0,solute-capacity),concentration:dissolved/(water+dissolved)*100,saturated:solute>=capacity};}
export function optics(u,f){if(Math.abs(u-f)<0.001)return{infinity:true};const v=f*u/(u-f);return{v,magnification:-v/u,real:v>0};}
export function market(demand,supply,price){const equilibriumPrice=(demand-supply)/4,equilibriumQuantity=(demand+supply)/2,qd=Math.max(0,demand-2*price),qs=Math.max(0,supply+2*price);return{equilibriumPrice,equilibriumQuantity,qd,qs,gap:qd-qs};}
export function budget(income,needs,wants,saving){return{balance:income-needs-wants-saving,spending:needs+wants,savingRate:income?saving/income*100:0};}
export function startup(price,cost,fixed,units){const contribution=price-cost;return{revenue:price*units,totalCost:fixed+cost*units,profit:contribution*units-fixed,breakEven:contribution>0?Math.ceil(fixed/contribution):null};}
export function annualClimate(temperatures,rainfall){return{range:Math.max(...temperatures)-Math.min(...temperatures),rain:rainfall.reduce((a,b)=>a+b,0)};}
export function shellCounts(electrons){const result=[];for(const cap of[2,8,8]){const n=Math.min(cap,electrons);result.push(n);electrons-=n;}return result;}
export const formulae={H2O:{name:'Water',atoms:[['H',2,1],['O',1,16]]},CO2:{name:'Carbon dioxide',atoms:[['C',1,12],['O',2,16]]},O2:{name:'Oxygen',atoms:[['O',2,16]]},CH4:{name:'Methane',atoms:[['C',1,12],['H',4,1]]},NaCl:{name:'Sodium chloride (formula unit)',atoms:[['Na',1,23],['Cl',1,35.5]]},CaCO3:{name:'Calcium carbonate (formula unit)',atoms:[['Ca',1,40],['C',1,12],['O',3,16]]}};
export function formulaMass(key){return formulae[key].atoms.reduce((sum,[,count,mass])=>sum+count*mass,0);}
