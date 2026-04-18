function handleclick(event) {
    var num1 = +prompt("Enter the first number");
    var num2 = +prompt("Enter the second number");
    var result;

    if (event.target.value === "addition") {
        result = num1 + num2;
    }
    else if (event.target.value === "subtraction") {
        result = num1 - num2;
    }
    else if (event.target.value === "Multiplication") {
        result = num1 * num2;
    }
    else if (event.target.value === "Division") {
        result = num1 / num2;
    }

    alert("Result: " + result);
}
