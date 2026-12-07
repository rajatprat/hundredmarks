(function(){
function picks(id,L,intro){var q=$(id+'-q');L.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=function(){$(id+'-o').innerHTML=x[1];};q.appendChild(b);});$(id+'-o').innerHTML=intro;}
picks('sf',[['LPG cylinder','ISI-certified cylinder and valve, leak test before delivery, correct weight, safety cap and rubber tube instructions.'],
 ['Cinema theatre','Fire extinguishers, clearly marked emergency exits kept unlocked, no overcrowding, proper electrical wiring.'],
 ['Circus','Safety nets and checked equipment, trained handlers for animals, safe distance between audience and animals, fire safety in the tent.'],
 ['Medicines','Approved formula, correct dosage on label, expiry date, side effects listed, stored correctly, sold on prescription where required.'],
 ['Edible oil','No adulteration, sealed packing, Agmark/FSSAI standards, batch number and expiry date.'],
 ['Marriage pandal','Fire-resistant material, firm structure, safe wiring, exits, fire extinguishers.'],
 ['High-rise building','Approved design for earthquakes, fire exits and alarms, lifts with safety certificates, quality construction material.']],'Tap a product or service.');
picks('ad',[['15 g more in 500 g','<b>Real benefit</b> (about 3% extra), if the price and quality are the same. Check the weight.'],
 ['Gift with a year\'s newspaper','Small benefit, but it ties you to one paper for a year; check whether the price was raised.'],
 ['Scratch and win ₹10 lakh','Mostly a <b>lure</b>: very few win anything big; you pay for the product, not a fair chance.'],
 ['Chocolate inside a 500 g glucose box','Small benefit; check that the 500 g of glucose is still full weight and the price is not higher.'],
 ['Gold coin inside a pack','A <b>lure</b>: only a few packs have coins; don\'t buy more than you need for the chance.'],
 ['Shoes ₹2,000 + free ₹500 pair','Benefit only if you need two pairs; the "free" price is set by the seller and the first pair may be overpriced.']],'Tap an offer to see whether it really benefits consumers.');
sortGame('rt-g',[['sa','Safety','#dc2626'],['in','Information','#1d6fd6'],['ch','Choice','#16a34a'],['re','Redressal','#e08a00'],['rp','Representation','#7c3aed']],[
 ['Lata got an electric shock from a new iron and complained to the shopkeeper','sa','The product was hazardous to life.','was the iron dangerous?'],
 ['John files a case in the District Commission about poor phone service','re','He is seeking a remedy through a commission.','is he asking for a remedy or for information?'],
 ['A friend was sold a medicine that had crossed its expiry date and could harm her','sa','Expired medicine endangers health: right to safety.','is expired medicine a danger?'],
 ['You advise that friend to lodge a complaint and ask for compensation','re','Seeking compensation is redressal.','what is she asking for now?'],
 ['Iqbal reads all particulars on every pack he buys','in','He uses his right to be informed.','what is he reading?'],
 ['You cannot switch from your only local cable operator','ch','There is no alternative to choose.','do you have another operator to choose?'],
 ['You keep complaining to the head office about a defective camera','re','Seeking replacement or compensation is redressal.','what does he want from the head office?'],
 ['A residents\' welfare association takes up a case for its members in the commission','rp','Organisations representing consumers use the right to representation.','who is speaking for the consumers?']]);
})();
