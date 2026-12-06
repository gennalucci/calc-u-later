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
let numTwo = "";
let operator = "";
let result = 0;

const calculator = document.getElementById("main-container");
const display = document.getElementById("display-container");
const numpad = document.getElementById("numpad-container");
const operatorDivs = document.querySelectorAll('.operator-buttons');
const clearEntryButton = document.getElementById("clear-entry-button");
const clearAllButtn = document.getElementById("clear-all-button");

function clearEntry() {
	let currentEntry = display.textContent;
	currentEntry = display.textContent.trim().slice(0, -1); // Removes the last character in the display content
	display.textContent = currentEntry; // Updates the display 
	const lastChar = currentEntry.trim().slice(-1);
	if (lastChar === "+" || lastChar === "-" || lastChar === "X" || lastChar === "/") { // Updates global variables for calculations once an entry is erased
		numTwo = "";
	} else {
		numOne = currentEntry; // Updates the first number of the current operation to what is on the display
	}
	console.log(numOne);
}

clearEntryButton.addEventListener("click", () => {
	clearEntry();
});

function clearAll() {
	numOne = "";
	numTwo = "";
	operator = "";
	display.textContent = "";
}

clearAllButtn.addEventListener("click", () => {
	clearAll();
});

function storeNumber(num) {
  if (operator === "") {
  	numOne += num; //numOne and numTwo are strings to allow for additional digits to be concatendated until an operator is chosen
		display.textContent = numOne;          
  } else {
    numTwo += num;
		display.textContent += " " + numTwo;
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
  operator = op; // Saves "+", "-", "X", or "/" into the shared variable
}

function operate() {
	const first = Number(numOne); // Converts both variables from strings to numbers
  const second = Number(numTwo);

	if (operator === "+") {
    result = add(first, second);
  } else if (operator === "-") {
    result = subtract(first, second);
  } else if (operator === "X") {
    result = multiply(first, second);
  } else if (operator === "/") {
    result = divide(first, second);
  }
	display.textContent = result;
	numOne = String(result);
	numTwo = "";
	operator = "";
}

operatorDivs.forEach((div) => {
  div.addEventListener('click', (event) => {
    // Read the text inside the clicked div ("+", "-", "X", "/", or "=") and store to clickedOperator
    const clickedOperator = event.target.textContent;
    // Pass value of the clicked operator to the store operator function
		if (clickedOperator === "=") {
			operate();
		} else {
			storeOperator(clickedOperator);
			display.textContent += " " + `${clickedOperator}`;
		}
  });
});


