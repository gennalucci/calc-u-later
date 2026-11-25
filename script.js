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

const calculator = document.getElementById("main-container");
const display = document.getElementById("display-container");
const numpad = document.getElementById("numpad-container");

function createNumPad(size) {
	for (let i = 0; i < size + 1; i++) {
		const numberBtn = document.createElement("div");
		numberBtn.classList.add("number-btn");
		numberBtn.id = `btn-${i}`;
		numberBtn.textContent = `${i}`;
		numpad.appendChild(numberBtn);
	}
}

createNumPad(9);


//Tests (working 11/25)
// console.log("Add: " + add(8, 4)); // Should give 12
// console.log("Subtract: " + subtract(7, 2)); // Should give 5
// console.log("Multiply: " + multiply(7, 2)); // Should give 14
// console.log("Divide: " + divide(50, 10)); // Should give 5

