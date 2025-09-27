import React from 'react';

function Factorial({ number }) {
  const calculateFactorial = (n) => {
    if (n < 0) return 'Invalid input';
    return n === 0 ? 1 : n * calculateFactorial(n - 1);
  };

  return (
    <div>
      <p>Factorial of {number} is: {calculateFactorial(number)}</p>
    </div>
  );
}

export default Factorial;
