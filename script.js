function calculate(){

let input = document.getElementById("inputData").value.trim();

let rows = input.split("\n");

let table = document.getElementById("result");

while(table.rows.length > 1){
    table.deleteRow(1);
}


rows.forEach(row=>{

let c = row.trim().split(/\s+/);

if(c.length < 5) return;


let point = c[0];

let E = Number(c[1]);

let N = Number(c[2]);

let H = Number(c[3]);

let h = Number(c[4]);


// Height difference / Geoid separation

let geoid = h - H;


// ================================
// DRUKREF03 / Bhutan National Grid
// Inverse Transverse Mercator
// ================================

// Ellipsoid GRS80

const a = 6378137.0;

const f = 1 / 298.257222101;

const e2 = 2*f - f*f;

const ep2 = e2/(1-e2);


// Projection parameters

const k0 = 1.0;

const FE = 250000;

const FN = 0;

const CM = 90*Math.PI/180;


// Remove false coordinates

let x = E - FE;

let y = N - FN;


// Meridian arc

let M = y/k0;


let mu = M /
(a*(1-e2/4-
3*e2*e2/64-
5*e2*e2*e2/256));



let e1 =
(1-Math.sqrt(1-e2))/
(1+Math.sqrt(1-e2));



let J1 = 3*e1/2 -
27*Math.pow(e1,3)/32;


let J2 = 21*Math.pow(e1,2)/16 -
55*Math.pow(e1,4)/32;


let J3 = 151*Math.pow(e1,3)/96;


let J4 = 1097*Math.pow(e1,4)/512;



let fp =
mu+
J1*Math.sin(2*mu)+
J2*Math.sin(4*mu)+
J3*Math.sin(6*mu)+
J4*Math.sin(8*mu);



let C1 = ep2*Math.pow(Math.cos(fp),2);

let T1 = Math.pow(Math.tan(fp),2);



let N1 = a /
Math.sqrt(1-e2*Math.pow(Math.sin(fp),2));


let R1 = a*(1-e2) /
Math.pow(
1-e2*Math.pow(Math.sin(fp),2),
1.5
);


let D = x/N1;



let lat =
fp -
(N1*Math.tan(fp)/R1)*
(
D*D/2 -
(5+3*T1+10*C1-4*C1*C1-9*ep2)
*Math.pow(D,4)/24
);



let lon =
CM+
(
D-
(1+2*T1+C1)
*Math.pow(D,3)/6
)
/Math.cos(fp);



lat = lat*180/Math.PI;

lon = lon*180/Math.PI;



// Add result row

let tr = table.insertRow();


tr.insertCell(0).innerHTML = point;

tr.insertCell(1).innerHTML = E.toFixed(3);

tr.insertCell(2).innerHTML = N.toFixed(3);

tr.insertCell(3).innerHTML = H.toFixed(3);

tr.insertCell(4).innerHTML = h.toFixed(3);

tr.insertCell(5).innerHTML = geoid.toFixed(3);


tr.insertCell(6).innerHTML = DMS(lat);

tr.insertCell(7).innerHTML = DMS(lon);

tr.insertCell(8).innerHTML = lat.toFixed(8);

tr.insertCell(9).innerHTML = lon.toFixed(8);


});

}



// Decimal Degree to DMS

function DMS(value){

let deg = Math.floor(Math.abs(value));

let minFloat = (Math.abs(value)-deg)*60;

let min = Math.floor(minFloat);

let sec = ((minFloat-min)*60).toFixed(3);


return deg+"° "+min+"' "+sec+'"';

}