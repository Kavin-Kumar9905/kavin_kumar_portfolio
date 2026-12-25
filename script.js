// STATE
const state = {
  current: "0",          // the string being typed / shown
  previous: null,        // the previous number (string)
  operator: null,        // "+", "-", "*", "/"
  overwrite: true        // should the next digit replace the display?
};

const display = document.getElementById("display");
const keypad = document.getElementById("keypad");

// DISPLAY
function updateDisplay() {
  display.textContent = state.current;
  display.classList.remove("is-error");
}

function showError(message) {
  display.textContent = message;
  display.classList.add("is-error");
}

// OPERATORS — the four functions
function operate(a, b, operator) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);

  switch (operator) {
    case "+": return numA + numB;
    case "-": return numA - numB;
    case "*": return numA * numB;
    case "/":
      if (numB === 0) return null;   
      return numA / numB;
    default: return numB;
  }
}

// NUMBER INPUT
function handleNumber(digit) {
  if (state.overwrite) {
    state.current = digit;
    state.overwrite = false;
  } else {
    // Limit the length so the display doesn't overflow endlessly
    if (state.current.length >= 15) return;
    state.current = state.current === "0" ? digit : state.current + digit;
  }
  updateDisplay();
}

// DECIMAL POINT
function handleDecimal() {
  if (state.overwrite) {
    state.current = "0.";
    state.overwrite = false;
  } else if (!state.current.includes(".")) {
    state.current += ".";
  }
  updateDisplay();
}

// OPERATOR
function handleOperator(operator) {
  // If an operator was already pressed and the user hasn't typed a new number,
  // just replace the operator.
  if (state.operator !== null && state.overwrite) {
    state.operator = operator;
    highlightOperator(operator);
    return;
  }

  // If there's a previous value and an operator, calculate first
  if (state.previous !== null && state.operator !== null) {
    const result = operate(state.previous, state.current, state.operator);

    if (result === null) {
      showError("Cannot divide by zero");
      state.current = "0";
      state.previous = null;
      state.operator = null;
      state.overwrite = true;
      clearOperatorHighlight();
      return;
    }

    state.previous = String(result);
    state.current = String(result);
  } else {
    state.previous = state.current;
  }

  state.operator = operator;
  state.overwrite = true;
  highlightOperator(operator);
  updateDisplay();
}

// EQUALS
function handleEquals() {
  if (state.previous === null || state.operator === null) return;

  const result = operate(state.previous, state.current, state.operator);

  if (result === null) {
    showError("Cannot divide by zero");
    state.current = "0";
    state.previous = null;
    state.operator = null;
    state.overwrite = true;
    clearOperatorHighlight();
    return;
  }

  // Round to avoid floating-point noise (0.1 + 0.2 = 0.30000000000000004)
  state.current = String(parseFloat(result.toFixed(10)));
  state.previous = null;
  state.operator = null;
  state.overwrite = true;
  clearOperatorHighlight();
  updateDisplay();
}

// CLEAR / BACKSPACE / PERCENT
function handleClear() {
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.overwrite = true;
  clearOperatorHighlight();
  updateDisplay();
}

function handleBackspace() {
  if (state.overwrite) return;     
  if (state.current.length === 1) {
    state.current = "0";
  } else {
    state.current = state.current.slice(0, -1);
  }
  updateDisplay();
}

function handlePercent() {
  const value = parseFloat(state.current);
  state.current = String(parseFloat((value / 100).toFixed(10)));
  state.overwrite = true;
  updateDisplay();
}

// OPERATOR HIGHLIGHT
function clearOperatorHighlight() {
  keypad.querySelectorAll(".key--operator").forEach(btn =>
    btn.classList.remove("is-active")
  );
}

function highlightOperator(operator) {
  clearOperatorHighlight();
  const btn = keypad.querySelector(`[data-operator="${operator}"]`);
  if (btn) btn.classList.add("is-active");
}

// EVENT DELEGATION — one listener on the keypad
keypad.addEventListener("click", (event) => {
  const key = event.target.closest(".key");
  if (!key) return;

  if (key.dataset.number !== undefined) {
    handleNumber(key.dataset.number);
  } else if (key.dataset.operator !== undefined) {
    handleOperator(key.dataset.operator);
  } else if (key.dataset.action !== undefined) {
    switch (key.dataset.action) {
      case "clear":     handleClear();     break;
      case "backspace": handleBackspace(); break;
      case "decimal":   handleDecimal();   break;
      case "percent":   handlePercent();   break;
      case "equals":    handleEquals();    break;
    }
  }
});

// KEYBOARD SUPPORT
document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (key >= "0" && key <= "9") {
    handleNumber(key);
  } else if (key === ".") {
    handleDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape") {
    handleClear();
  } else if (key === "%") {
    handlePercent();
  }
});

// INITIAL STATE
updateDisplay();