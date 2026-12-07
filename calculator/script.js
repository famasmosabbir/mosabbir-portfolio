
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let waitingForSecond = false;

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let value = button.dataset.value;
        let action = button.dataset.action;

        if (action === "clear") {
            display.textContent = "0";
            firstNumber = "";
            operator = "";
            waitingForSecond = false;
            return;
        }

        
        if (action === "delete") {
            if (display.textContent.length > 1) {
                display.textContent =
                    display.textContent.slice(0, -1);
            } else {
                display.textContent = "0";
            }
            return;
        }

        
        if (value === "+" || value === "-" ||
            value === "*" || value === "/") {

            firstNumber = display.textContent;
            operator = value;
            waitingForSecond = true;
            return;
        }

       
        if (action === "equal") {
            if (operator === "") {
                return;
            }

            let secondNumber = Number(display.textContent);
            let result;

            if (operator === "+") {
                result = Number(firstNumber) + secondNumber;
            } else if (operator === "-") {
                result = Number(firstNumber) - secondNumber;
            } else if (operator === "*") {
                result = Number(firstNumber) * secondNumber;
            } else if (operator === "/") {
                if (secondNumber === 0) {
                    display.textContent = "Cannot divide by 0";
                    operator = "";
                    return;
                }

                result = Number(firstNumber) / secondNumber;
            }

            display.textContent = result;
            operator = "";
            waitingForSecond = true;
            return;
        }

        if (value !== undefined) {
            if (waitingForSecond) {
                display.textContent = value === "." ? "0." : value;
                waitingForSecond = false;
            } else if (value === "." &&
                       display.textContent.includes(".")) {
                return;
            } else if (display.textContent === "0" && value !== ".") {
                display.textContent = value;
            } else {
                display.textContent += value;
            }
        }
    });
});
