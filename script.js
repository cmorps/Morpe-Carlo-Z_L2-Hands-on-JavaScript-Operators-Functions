
function calculateAndDisplaySum() {

    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    if (isNaN(num1) || isNaN(num2)) {

        displayResult('Please enter valid numbers.');
        return; 
    }
    const sum = addNumbers(num1, num2);
    displayResult(`The sum is: ${sum}`);
}
function addNumbers(a, b) {
    return a + b;
}
function displayResult(message) {
    const resultBox = document.getElementById('resultBox');
    resultBox.textContent = message;
}