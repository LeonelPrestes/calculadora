let display = document.getElementById("display")
let currentInput = "0"

function updateDisplay() {
    display.textContent = currentInput
}
console.log(display)

function appendNumber(num) {
    if (currentInput === "0") {
        currentInput = num.toString()
    } else {
        currentInput = currentInput + num.toString()
    }
    updateDisplay()
}

function appendOperator(op) {
    currentInput = currentInput + " " + op + " "
    updateDisplay()
}

function appendDot() {
    if (!currentInput.includes(".")) {
        currentInput = currentInput + "."
        updateDisplay()
    }
}

function clearDisplay() {
    currentInput = "0"
    updateDisplay()
}

function percent() {
    try { // Tenta executar esse código, se não conseguir, entra no catch
        currentInput = (parseFloat(currentInput) / 100).toString()
        updateDisplay()
    } catch {

    }
}

function calculate() {
    try {
        currentInput = eval(currentInput).toString()
        updateDisplay()
    } catch {
        currentInput = "Erro"
        updateDisplay()
    }
}