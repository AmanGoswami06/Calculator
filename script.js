// --- Basic Math Functions ---
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Error: Can't divide by 0 😤";
  return a / b;
}

// --- Operate Function ---
function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);

  switch (operator) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    default:
      return null;
  }
}

// --- DOM Elements ---
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.btn');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const decimalButton = document.getElementById('decimal');
const backspaceButton = document.getElementById('backspace');

let firstNum = '';
let secondNum = '';
let currentOperator = null;
let shouldResetScreen = false;

// --- Functions ---
function appendNumber(number) {
  if (display.textContent === '0' || shouldResetScreen) resetScreen();
  display.textContent += number;
}

function resetScreen() {
  display.textContent = '';
  shouldResetScreen = false;
}

function setOperator(op) {
  if (currentOperator !== null) evaluate();
  firstNum = display.textContent;
  currentOperator = op;
  shouldResetScreen = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetScreen) return;
  if (currentOperator === '/' && display.textContent === '0') {
    display.textContent = "Can't divide by 0 😤";
    currentOperator = null;
    return;
  }
  secondNum = display.textContent;
  display.textContent = round(operate(currentOperator, firstNum, secondNum));
  currentOperator = null;
}

function round(num) {
  if (typeof num !== 'number') return num;
  return Math.round(num * 1000) / 1000;
}

function clearAll() {
  display.textContent = '0';
  firstNum = '';
  secondNum = '';
  currentOperator = null;
}

function appendDecimal() {
  if (shouldResetScreen) resetScreen();
  if (!display.textContent.includes('.')) display.textContent += '.';
}

function deleteLast() {
  if (display.textContent.length === 1) display.textContent = '0';
  else display.textContent = display.textContent.slice(0, -1);
}

// --- Event Listeners ---
numberButtons.forEach(button =>
  button.addEventListener('click', () => appendNumber(button.textContent))
);

operatorButtons.forEach(button =>
  button.addEventListener('click', () => setOperator(button.textContent))
);

equalsButton.addEventListener('click', evaluate);
clearButton.addEventListener('click', clearAll);
decimalButton.addEventListener('click', appendDecimal);
backspaceButton.addEventListener('click', deleteLast);

// --- Keyboard Support ---
window.addEventListener('keydown', handleKeyboardInput);

function handleKeyboardInput(e) {
  if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
  if (e.key === '.') appendDecimal();
  if (e.key === '=' || e.key === 'Enter') evaluate();
  if (e.key === 'Backspace') deleteLast();
  if (e.key === 'Escape') clearAll();
  if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
}
