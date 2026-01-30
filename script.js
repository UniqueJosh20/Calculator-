
// Get the display (calculator screen)
const display = document.getElementById("display");

// Get all normal buttons (numbers, operators, equals, clear)
const buttons = document.querySelectorAll(".btn");

// Get backspace button
const backspaceBtn = document.getElementById("backspace");



// Handle clicks for number, operator, equals, clear, %, ^
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    // CLEAR ALL
    if (value === "C") {
      display.value = "";
    }

    // BACKSPACE is handled separately (icon button)

    // PERCENTAGE (%)
    else if (value === "%") {
      if (display.value !== "") {
        display.value = display.value / 100;
      }
    }

    // EQUALS (=)
    else if (value === "=") {
      try {
        let expression = display.value;

        // Convert UI symbols to JavaScript operators
        expression = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/\^/g, "**");

        display.value = eval(expression);
      } catch (error) {
        display.value = "Error";
      }
    }

    // ALL OTHER BUTTONS (numbers + operators)
    else {
      display.value += value;
    }
  });
});

// BACKSPACE (delete last character)
backspaceBtn.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
});