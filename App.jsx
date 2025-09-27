import React, { useState } from 'react';
import LifecycleDemo from './LifecycleDemo'; // Make sure this file exists

function App() {
  // Factorial
  const [factorialNum, setFactorialNum] = useState(5);
  const calculateFactorial = (n) => {
    if (n < 0) return 'Invalid input';
    return n === 0 ? 1 : n * calculateFactorial(n - 1);
  };

  // Calculator
  const [num1, setNum1] = useState(10);
  const [num2, setNum2] = useState(5);
  const [operation, setOperation] = useState('');
  const operations = {
    add: num1 + num2,
    sub: num1 - num2,
    mul: num1 * num2,
    div: num2 !== 0 ? num1 / num2 : 'Cannot divide by zero',
  };

  // Text Transformer
  const [text, setText] = useState('');
  const [textMode, setTextMode] = useState('');
  const transformText = () => {
    switch (textMode) {
      case 'uppercase': return text.toUpperCase();
      case 'lowercase': return text.toLowerCase();
      case 'titlecase':
        return text
          .toLowerCase()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
      default: return '';
    }
  };

  // User Education Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [education, setEducation] = useState('');

  // Lifecycle toggle
  const [showLifecycle, setShowLifecycle] = useState(true);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>All-in-One React App</h1>

      {/* Factorial */}
      <section>
        <h2>Factorial</h2>
        <input
          type="number"
          value={factorialNum}
          onChange={(e) => setFactorialNum(Number(e.target.value))}
        />
        <p>Factorial of {factorialNum} is: {calculateFactorial(factorialNum)}</p>
      </section>

      <hr />

      {/* Calculator */}
      <section>
        <h2>Calculator</h2>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(Number(e.target.value))}
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(Number(e.target.value))}
        />
        <select onChange={(e) => setOperation(e.target.value)}>
          <option value="">All Operations</option>
          <option value="add">Addition</option>
          <option value="sub">Subtraction</option>
          <option value="mul">Multiplication</option>
          <option value="div">Division</option>
        </select>
        <div>
          {operation ? (
            <p>{operation.toUpperCase()} Result: {operations[operation]}</p>
          ) : (
            <ul>
              <li>Addition: {operations.add}</li>
              <li>Subtraction: {operations.sub}</li>
              <li>Multiplication: {operations.mul}</li>
              <li>Division: {operations.div}</li>
            </ul>
          )}
        </div>
      </section>

      <hr />

      {/* Text Transformer */}
      <section>
        <h2>Text Transformer</h2>
        <input
          type="text"
          placeholder="Enter text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div>
          <label>
            <input
              type="radio"
              value="uppercase"
              checked={textMode === 'uppercase'}
              onChange={(e) => setTextMode(e.target.value)}
            />
            Uppercase
          </label>
          <label style={{ marginLeft: '1rem' }}>
            <input
              type="radio"
              value="lowercase"
              checked={textMode === 'lowercase'}
              onChange={(e) => setTextMode(e.target.value)}
            />
            Lowercase
          </label>
          <label style={{ marginLeft: '1rem' }}>
            <input
              type="radio"
              value="titlecase"
              checked={textMode === 'titlecase'}
              onChange={(e) => setTextMode(e.target.value)}
            />
            Title Case
          </label>
        </div>
        <p><strong>Transformed Text:</strong> {transformText()}</p>
      </section>

      <hr />

      {/* User Education Form */}
      <section>
        <h2>User Education Form</h2>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Education Level:
          <select
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          >
            <option value="">Select</option>
            <option value="Graduate">Graduate</option>
            <option value="PG">PG</option>
            <option value="UnderGrad">UnderGrad</option>
          </select>
        </label>

        {education === 'Graduate' && (
          <div>
            <h3>Graduate Details</h3>
            <input placeholder="Degree" /><br />
            <input placeholder="Year" /><br />
            <input placeholder="Final Year Score" /><br />
            <input placeholder="University" />
          </div>
        )}
        {education === 'PG' && (
          <div>
            <h3>Postgraduate Details</h3>
            <input placeholder="Year" /><br />
            <input placeholder="Thesis Subject" />
          </div>
        )}
        {education === 'UnderGrad' && (
          <div>
            <h3>Undergraduate Details</h3>
            <input placeholder="SSC Score" /><br />
            <input placeholder="HSC Score" />
          </div>
        )}
      </section>

      <hr />

      {/* Lifecycle Demo */}
      <section>
        <h2>Lifecycle Component</h2>
        <button onClick={() => setShowLifecycle(!showLifecycle)}>
          {showLifecycle ? 'Unmount Component' : 'Mount Component'}
        </button>
        {showLifecycle && <LifecycleDemo />}
      </section>
    </div>
  );
}

export default App;
