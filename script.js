let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let input = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent.trim();

        if (value === "AC") {
            input = "";
            display.textContent = "0";
        } 
        else if (value === "C") {
            input = input.slice(0, -1);
            display.textContent = input || "0";
        } 
        else if (value === "=") {
            try {
                input = eval(input.replace(/×/g, "*").replace(/÷/g, "/")).toString();
                display.textContent = input;
            } catch {
                display.textContent = "Error";
                input = "";
            }
        } 
        else if (value === "+/-") {
            if (input) {
                input = input.startsWith("-") ? input.slice(1) : "-" + input;
                display.textContent = input;
            }
        } 
        else if (["+", "-", "×", "÷"].includes(value)) {
            if (!input && value === "-") {
                input = value;
            } else if (input) {
                let lastChar = input.slice(-1);
                input = ["+", "-", "×", "÷"].includes(lastChar) 
                    ? input.slice(0, -1) + value 
                    : input + value;
            }
            display.textContent = input;
        } 
        else {
            if (value === "." && input.split(/[\+\-\×\÷]/).pop().includes(".")) return;
            input += value;
            display.textContent = input;
        }
    });
});