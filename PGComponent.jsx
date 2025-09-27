import React, { useState } from 'react';

function PGComponent() {
  const [year, setYear] = useState('');
  const [thesis, setThesis] = useState('');

  return (
    <div>
      <h3>Postgraduate Details</h3>
      <label>Year: <input value={year} onChange={(e) => setYear(e.target.value)} /></label><br />
      <label>Thesis Subject: <input value={thesis} onChange={(e) => setThesis(e.target.value)} /></label>
    </div>
  );
}

export default PGComponent;
