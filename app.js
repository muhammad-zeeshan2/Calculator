

function Add(){
    let a = Number(document.getElementById("first number").value);
    let b = Number(document.getElementById("second number").value);

    document.getElementById("result").innerHTML = "" + (a + b);
}


function subtraction(){
    let a = Number(document.getElementById("first number").value);
    let b = Number(document.getElementById("second number").value);

    document.getElementById("result").innerHTML = "" + (a - b);
}



function multiplication(){
    let a = Number(document.getElementById("first number").value);
    let b = Number(document.getElementById("second number").value);

    document.getElementById("result").innerHTML = "" + (a * b);
}



function division() {
    let a = Number(document.getElementById("first number").value);
    let b = Number(document.getElementById("second number").value);

    if (b === 0) {
        document.getElementById("result").innerHTML = "Cannot divide by zero!";
    } else {
        document.getElementById("result").innerHTML = "" + (a / b);
    }
}
