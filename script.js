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
	return a / b;
}

let numOne = "";
let operator = "";
let numTwo = "";
let result = 0;

const calculator = document.getElementById("main-container");
const display = document.getElementById("display-container");
const numpad = document.getElementById("numpad-container");
const operatorDivs = document.querySelectorAll('.operator-buttons');

function storeNumber(num) {
  if (operator === "") {
  	numOne += num;           
    console.log('Saved firstNumber:', numOne);
  } else {
    numTwo += num;
    console.log('Saved secondNumber:', numTwo);
  }
}

function createNumPad(size) {
	for (let i = 0; i < size + 1; i++) {
		const numberBtn = document.createElement("div");
		numberBtn.classList.add("number-btn");
		numberBtn.id = `btn-${i}`;
		numberBtn.textContent = `${i}`;
		numberBtn.addEventListener("click", () => {
			storeNumber(i);
		});
		numpad.appendChild(numberBtn);
	}
}

createNumPad(9);

function storeOperator(op) {
  operator = op; // Saves "+", "-", "*", or "/" into the shared variable
}

function operate() {
	const first = Number(numOne);
  const second = Number(numTwo);

	if (operator === "+") {
    result = add(first, second);
  } else if (operator === "-") {
    result = subtract(first, second);
  } else if (operator === "x") {
    result = multiply(first, second);
  } else if (operator === "/") {
    result = divide(first, second);
  }
	console.log('Result:', result);
}

operatorDivs.forEach((div) => {
  div.addEventListener('click', (event) => {
    // Read the text inside the clicked div ("+", "-", "*", "/", or "=") and store to clickedOperator
    const clickedOperator = event.target.textContent;
    // Pass value of the clicked operator to the store operator function
		if (clickedOperator === "=") {
			operate();
		} else {
			storeOperator(clickedOperator);
		}
  });
});


