import React, { useState } from 'react';

function GraduateComponent() {
  const [degree, setDegree] = useState('');
  const [year, setYear] = useState('');
  const [score, setScore] = useState('');
  const [univ, setUniv] = useState('');

  return (
    <div>
      <h3>Graduate Details</h3>
      <label>Degree: <input value={degree} onChange={(e) => setDegree(e.target.value)} /></label><br />
      <label>Year: <input value={year} onChange={(e) => setYear(e.target.value)} /></label><br />
      <label>Final Year Score: <input value={score} onChange={(e) => setScore(e.target.value)} /></label><br />
      <label>University: <input value={univ} onChange={(e) => setUniv(e.target.value)} /></label>
    </div>
  );
}

export default GraduateComponent;
