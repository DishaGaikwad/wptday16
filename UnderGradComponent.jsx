import React, { useState } from 'react';

function UnderGradComponent() {
  const [ssc, setSSC] = useState('');
  const [hsc, setHSC] = useState('');

  return (
    <div>
      <h3>Undergraduate Details</h3>
      <label>SSC Score: <input value={ssc} onChange={(e) => setSSC(e.target.value)} /></label><br />
      <label>HSC Score: <input value={hsc} onChange={(e) => setHSC(e.target.value)} /></label>
    </div>
  );
}

export default UnderGradComponent;
