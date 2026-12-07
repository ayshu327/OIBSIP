
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const operationDisplay = document.getElementById("operation");

let currentInput = "";
let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value >= "0" && value <= "9") {
            enterNumber(value);
        }
        else if (value === ".") {
            enterDecimal();
        }
        else if (value === "C") {
            clearCalculator();
        }
        else if (value === "⌫") {
            deleteNumber();
        }
        else if (value === "=") {
            calculate();
        }
        else {
            chooseOperator(value);
        }
    });
});

function enterNumber(number) {
    if (shouldResetDisplay || display.value === "Error") {
        currentInput = "";
        shouldResetDisplay = false;
    }

    if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    display.value = currentInput;
}

function enterDecimal() {
    if (shouldResetDisplay || display.value === "Error") {
        currentInput = "";
        shouldResetDisplay = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
        display.value = currentInput;
    }
}

function clearCalculator() {
    currentInput = "";
    firstNumber = null;
    operator = null;
    shouldResetDisplay = false;
    display.value = "0";
    operationDisplay.textContent = "";
}

function deleteNumber() {
    if (display.value === "Error") {
        clearCalculator();
        return;
    }

    if (shouldResetDisplay) {
        currentInput = "";
        shouldResetDisplay = false;
    } else {
        currentInput = currentInput.slice(0, -1);
    }

    display.value = currentInput || "0";
}

function chooseOperator(selectedOperator) {
    if (display.value === "Error") return;

    if (currentInput === "") {
        if (firstNumber !== null) {
            operator = selectedOperator;
            currentInput = "";
            shouldResetDisplay = false;
            operationDisplay.textContent =
        `${formatResult(firstNumber)} ${selectedOperator}`;
        }
        return;
    }

    const inputNumber = Number(currentInput);

    if (firstNumber !== null && operator && !shouldResetDisplay) {
        const result = performCalculation(firstNumber, inputNumber, operator);

        if (result === null) {
            return;
        }

        firstNumber = result;
        display.value = formatResult(result);
    } else {
        firstNumber = inputNumber;
    }

    operator = selectedOperator;
    currentInput = "";
    shouldResetDisplay = false;
}

function calculate() {
    if (firstNumber === null || !operator || currentInput === "") {
        return;
    }

    const secondNumber = Number(currentInput);
    const result = performCalculation(firstNumber, secondNumber, operator);

    if (result === null) return;

    display.value = formatResult(result);
    currentInput = String(result);
    firstNumber = null;
    operator = null;
    shouldResetDisplay = true;
    operationDisplay.textContent = "";
}

function performCalculation(a, b, selectedOperator) {
    let result;

    switch (selectedOperator) {
        case "+":
            result = a + b;
            break;
        case "−":
            result = a - b;
            break;
        case "×":
            result = a * b;
            break;
        case "÷":
            if (b === 0) {
                display.value = "Error";
                currentInput = "";
                firstNumber = null;
                operator = null;
                shouldResetDisplay = true;
                return null;
            }
            result = a / b;
            break;
        default:
            return null;
    }

    return Number.isFinite(result) ? result : null;
}

function formatResult(number) {
    return String(Number(number.toPrecision(10)));
}
