const num1 = document.getElementById("number1");
const num2 = document.getElementById("number2");
const finalResult = document.getElementById("result");

// Addition
function addition(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const additionResult = number1 + number2;
    finalResult.innerText = `Addition of ${number1} and ${number2} is ${additionResult}`;
}


// subtraction
function subtraction(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const subtractionResult = number1 - number2;
    finalResult.innerText = `Subtraction of ${number1} and ${number2} is ${subtractionResult}`;
}


// multiplication
function multiplication(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const multiplicationResult = number1 * number2;
    finalResult.innerText = `Multiplication of ${number1} and ${number2} is ${multiplicationResult}`;
}


// division
function division(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const divisionResult = number1 / number2;
    finalResult.innerText = `Division of ${number1} and ${number2} is ${divisionResult}`;
}


// modulus
function modulus(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const modulusResult = number1 % number2;
    finalResult.innerText = `Modulus of ${number1} and ${number2} is ${modulusResult}`;
}


// exponent
function exponent(){
    const number1 = Number(num1.value);
    const number2 = Number(num2.value);
    const exponentResult = number1 ** number2;
    finalResult.innerText = `Exponent of ${number1} and ${number2} is ${exponentResult}`;
}