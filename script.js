// Addition
const sum = () => {
    const convertedfirstNumber = Number(firstNumber.value);
    console.log(convertedfirstNumber);
    const convertedsecondNumber = Number(secondNumber.value);
    console.log(convertedsecondNumber);
    const result = Number(firstNumber.value) + Number(secondNumber.value);
    console.log(result);
    showAnswer.innerHTML = result
}
// Subtraction
const subtract = () => {
    const result = (firstNumber.value - secondNumber.value)
    showAnswer.innerHTML = result
}
// Division
const divide = () => {
    const result = (firstNumber.value / secondNumber.value)
    showAnswer.innerHTML = result
}
// Multiplication
const multiply = () => {
    const result = (firstNumber.value * secondNumber.value)
    showAnswer.innerHTML = result
}