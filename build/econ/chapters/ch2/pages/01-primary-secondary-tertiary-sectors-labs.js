(function(){
sortGame('oc-g',[['p','Primary','#16a34a'],['s','Secondary','#1d6fd6'],['t','Tertiary','#e08a00']],[
 ['Worker in a match factory','s','Matches are manufactured in a factory.','is something being made from raw material?'],
 ['Tailor','s','Stitching turns cloth into garments: manufacturing.','does the tailor make a new product?'],
 ['Moneylender','t','Lending money is a financial service.','does a moneylender produce any good?'],
 ['Basket weaver','s','Weaving cane or bamboo into baskets is manufacturing (even at home).','is a natural material changed into a new form?'],
 ['Gardener','p','Usually treated as primary: work with plants and soil. (A gardener hired to look after a garden can also be seen as giving a service.)','what does a gardener work with?'],
 ['Flower cultivator','p','Growing flowers uses natural resources.','does nature do the growing?'],
 ['Potter','s','Turning clay into pots is manufacturing.','is clay changed into a new product?'],
 ['Milk vendor','t','Selling milk is trade, a service.','does the vendor produce the milk, or sell it?'],
 ['Bee-keeper','p','Honey comes from a natural, biological process.','who makes the honey?'],
 ['Fishermen','p','Catching fish directly uses natural resources.','is this taken directly from nature?'],
 ['Astronaut','t','A highly skilled service.','does an astronaut make a good?'],
 ['Priest','t','A personal or religious service.','is any good produced?'],
 ['Call centre employee','t','An IT-based service.','is this a good or a service?'],
 ['Courier','t','Delivering parcels is transport and communication.','does a courier make anything?']]);
var D=[['Farmers refuse to sell sugarcane to a sugar mill','The mill will have to <b>shut down</b>.<br><b>Shows:</b> the secondary (industrial) sector depends on the primary sector for raw materials. (NCERT gives this answer.)'],
 ['Companies import all their cotton','Indian cotton cultivation becomes less profitable; cotton prices fall; farmers may go bankrupt if they cannot switch crops quickly.<br><b>Shows:</b> the primary sector depends on the secondary sector as a <b>buyer</b> of its produce.'],
 ['Price of fertilisers or pumpsets goes up','Farmers\' cost of cultivation rises and their profits fall.<br><b>Shows:</b> the primary sector depends on the secondary sector for <b>inputs</b> (tractors, pumpsets, fertilisers, pesticides, electricity).'],
 ['Transporters go on strike','Lorries refuse to carry vegetables and milk; food becomes scarce in towns while farmers cannot sell their products.<br><b>Shows:</b> the primary sector depends on the tertiary sector (transport); and people in industry and services depend on the primary sector for <b>food</b>.']];
var P=$('dp-q');D.forEach(function(d){var b=document.createElement('button');b.type='button';b.textContent=d[0];b.onclick=function(){$('dp-o').innerHTML='<b>'+d[0]+'.</b> '+d[1];};P.appendChild(b);});
$('dp-o').innerHTML='Tap a situation, predict what happens, then read the answer.';
})();
