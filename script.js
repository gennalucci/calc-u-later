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

function numPadClick(num) {
	if (num === 0) {
		return 0;
	} else if (num === 1) {
		return 1;
	} else if (num === 2) {
		return 2;
	} else if (num === 3) {
		return 3;
	} else if (num === 4) {
		return 4;
	} else if (num === 5) {
		return 5;
	} else if (num === 6) {
		return 6;
	} else if (num === 7) {
		return 7;
	} else if (num === 8) {
		return 8;
	} else if (num === 9) {
		return 9;
	}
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
		numberBtn.addEventListener("click", () => {
			numPadClick(i);
		});
		numpad.appendChild(numberBtn);
	}
}

createNumPad(9);

//Tests (working 11/25)
// console.log("Add: " + add(8, 4)); // Should give 12
// console.log("Subtract: " + subtract(7, 2)); // Should give 5
// console.log("Multiply: " + multiply(7, 2)); // Should give 14
// console.log("Divide: " + divide(50, 10)); // Should give 5

