//function to add two numbers
function add(a, b){
	 const addResult=a+b;
	return `The addition of ${a} + ${b} is ${addResult}`;
}

//function to subtract two numbers
function subtract(a, b){
	const subtractResult=a-b;
	return `The subtraction of ${a} - ${b} is ${subtractResult}`;
}

//function to multiply two numbers
function multiply(a, b){
	const multiplyResult=a*b;
	return `The multiply of ${a} * ${b} is ${multiplyResult}`;
}

module.exports = {
	add,
	subtract,
	multiply
}