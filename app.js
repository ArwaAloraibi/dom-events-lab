/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*-------------------------------- Variables --------------------------------*/
let op1 = '';
let result;
let number1 = null;
let number2 = null;
let currentValue = ''; 

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', (event) => {

//    to take the value of each pressed button
  const value = event.target.innerText;

  if (event.target.classList.contains('number')) {
    currentValue += value;
    display.textContent = currentValue;
    
    // if op1 is empty that means we are in the first number
    if (op1 === '') {
      number1 = parseInt(currentValue);
    } else {
      number2 = parseInt(currentValue);
    }
  }

  if (event.target.classList.contains('operator')) {
    // save the value of the operator
    op1 = value;
    // reset input for next number
    currentValue = ''; 
    // display zero after entering an operator
    display.textContent = 0;
  }

  if (value === 'C') {
    op1 = '';
    result = null;
    number1 = null;
    number2 = null;
    currentValue = '';
    display.textContent = '';
  }

  if (event.target.classList.contains('equals')) {
    
        if(op1==='+'){
          result = number1 + number2;
          }
        if(op1==='-'){
          result = number1 - number2;
          }
        if(op1==='*'){
          result = number1 * number2;
          }
        if(op1==='/'){
          result = number1 / number2;
          }
      
      display.textContent = result;
      // Prepare for new input
      number1 = null;
      number2 = null;
      currentValue = '';
      op1 = '';
  }
});
