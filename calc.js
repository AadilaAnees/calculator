const display = document.getElementById("display");

function appendToDisplay(input) {
    const current = display.value;
    const lastChar = current.slice(-1);

    const operators = ["+", "-", "*", "/"];

    if (current === "" && operators.includes(input) && input !== "-") {
        return;
    }

    if (operators.includes(lastChar) && operators.includes(input)) {
        display.value = current.slice(0, -1) + input;
        return;
    }

    if (input === ".") {
        const parts = current.split(/[+\-*/]/);
        const lastNumber = parts[parts.length - 1];

        if (lastNumber.includes(".")) {
            return;
        }
    }

    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    const current = display.value;
    const operators = ["+", "-", "*", "/"];

    try {
        if (current === "" || operators.includes(current.slice(-1))) {
            return;
        }

        if (/\/0(?!\d)/.test(current)) {
            display.value = "error";
            return;
        }

        display.value = eval(current);
    } 
    catch (error) {
        display.value = "Error";
    }
}