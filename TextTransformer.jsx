import React, { useState } from 'react';

function TextTransformer() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('');

  const transformText = () => {
    switch (mode) {
      case 'uppercase':
        return text.toUpperCase();
      case 'lowercase':
        return text.toLowerCase();
      case 'titlecase':
        return text
          .toLowerCase()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
      default:
        return '';
    }
  };

  return (
    <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
      <h2>Text Transformer</h2>

      <input
        type="text"
        placeholder="Enter your text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '300px', padding: '0.5rem', marginBottom: '1rem' }}
      />

      <div>
        <label>
          <input
            type="radio"
            value="uppercase"
            checked={mode === 'uppercase'}
            onChange={(e) => setMode(e.target.value)}
          />
          Uppercase
        </label>

        <label style={{ marginLeft: '1rem' }}>
          <input
            type="radio"
            value="lowercase"
            checked={mode === 'lowercase'}
            onChange={(e) => setMode(e.target.value)}
          />
          Lowercase
        </label>

        <label style={{ marginLeft: '1rem' }}>
          <input
            type="radio"
            value="titlecase"
            checked={mode === 'titlecase'}
            onChange={(e) => setMode(e.target.value)}
          />
          Title Case
        </label>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <strong>Transformed Output:</strong>
        <p>{transformText()}</p>
      </div>
    </div>
  );
}
export default TextTransformer;
