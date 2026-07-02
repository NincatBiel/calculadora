//using array.join('') in a number-only array, makes the array turn into a string like "123" and if you use Number() on this, "123" turns into 123
let total = document.getElementById("total");

let pvarray = [];
let svarray = [];

let numadd = 0;

let pvtime = true;

let pvarraytransform = undefined;
let svarraytransform = undefined;

let pv = undefined;
let sv = undefined;
let result = 0;
total.innerHTML = result;

let additioncalc = undefined;
let subcalc = undefined;
let multcalc = undefined;
let divcalc = undefined;

function num1(){
    numadd = 1;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}

function num2(){
    numadd = 2;
    
    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}

function num3(){
    numadd = 3;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num4(){
    numadd = 4;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num5(){
    numadd = 5;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num6(){
    numadd = 6;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num7(){
    numadd = 7;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num8(){
    numadd = 8;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num9(){
    numadd = 9;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}
function num0(){
    numadd = 0;

    if (pvtime === true){
        pvarray.push(numadd)
    }

    else{
        svarray.push(numadd)
    }
}

function adicao(){
    additioncalc = true;
    pvtime = false;
}
function subtracao(){
    subcalc = true;
    pvtime = false;
}
function multiplicacao(){
    multcalc = true;
    pvtime = false;
}
function divisao(){
    divcalc = true;
    pvtime = false;
}

function arraytransform(){
    pvarraytransform = pvarray.join('');
    svarraytransform = svarray.join('');
}

function reset(){
    pvarray = [];
    svarray = [];
    pvtime = true;
    result = 0;
    total.innerHTML = result;
}

function calc(){
    arraytransform();

    if (pvarray.length === 0 && result !== 0){
        pv = result;
    }
    else {
        pv = Number(pvarraytransform);
    }

    sv = Number(svarraytransform);
    
    if (additioncalc === true){ 
        result = pv + sv;
        total.innerHTML = result;
        additioncalc = false;
    }
    else if (subcalc === true){ 
        result = pv - sv;
        total.innerHTML = result;
        subcalc = false;
    }
    else if (multcalc === true){ 
        result = pv * sv;
        total.innerHTML = result;
        multcalc = false;
    }
    else if (divcalc === true){ 
        result = pv / sv;
        total.innerHTML = result;
        divcalc = false;
    }

    pvarray = [];
    svarray = [];
    pvtime = true;
}

