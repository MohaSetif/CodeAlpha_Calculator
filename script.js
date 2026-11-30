
function clearDisplay() {
    document.getElementById("display").value = "";
}

function appendToDisplay(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    const display = document.getElementById("display");
    const expression = display.value;

    if (!expression.trim()) return;

    try {
        const result = eval(expression);

        if (!Number.isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard accessibility
document.addEventListener("keydown", function (event) {
    const display = document.getElementById("display");
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        appendToDisplay(key);
    }

    else if (["+", "-", "*", "/", "."].includes(key)) {
        appendToDisplay(key);
    }

    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        event.preventDefault();
        display.value = display.value.slice(0, -1);
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});
