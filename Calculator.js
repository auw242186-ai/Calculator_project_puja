function add() {
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);

    let answer = number1 + number2;

    document.getElementById("result").innerHTML =
        "Result = " + answer;
}


function subtract() {
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);

    let answer = number1 - number2;

    document.getElementById("result").innerHTML =
        "Result = " + answer;
}


function multiply() {
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);
    let answer = number1 * number2;

    document.getElementById("result").innerHTML =
        "Result = " + answer;
}
function divide() {
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);

    if (number2 == 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero";
    } else {
        let answer = number1 / number2;

        document.getElementById("result").innerHTML =
            "Result = " + answer;
    }
}


function resetCalculator() {
    document.getElementById("number1").value = "";
    document.getElementById("number2").value = "";
    document.getElementById("result").innerHTML = "";
}