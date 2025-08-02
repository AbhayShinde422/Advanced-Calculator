const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');
let currentInput = '';

buttons.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const buttonValue = e.target.innerText;

        if (buttonValue === 'AC') {
            // Clear the entire display
            currentInput = '';
        } else if (buttonValue === 'DE') {
            // Delete the last character
            currentInput = currentInput.slice(0, -1);
        } else if (buttonValue === '=') {
            // Evaluate the expression
            try {
                // Use eval() to calculate the result
                currentInput = eval(currentInput).toString();
            } catch {
                currentInput = 'Error';
            }
        } else {
            // Append the clicked button value to the input string
            currentInput += buttonValue;
        }

        // Update the display
        display.value = currentInput || '0';
    }
});