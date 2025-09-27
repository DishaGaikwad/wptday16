import React from 'react';

function Calculator({ num1, num2, operation }) {
  const operations = {
    add: num1 + num2,
    sub: num1 - num2,
    mul: num1 * num2,
    div: num2 !== 0 ? num1 / num2 : 'Cannot divide by zero',
  };

  return (
    <div>
      {operation ? (
        <p>
          {operation.toUpperCase()} Result: {operations[operation]}
        </p>
      ) : (
        <ul>
          <li>Addition: {operations.add}</li>
          <li>Subtraction: {operations.sub}</li>
          <li>Multiplication: {operations.mul}</li>
          <li>Division: {operations.div}</li>
        </ul>
      )}
    </div>
  );
}
export default Calculator;
