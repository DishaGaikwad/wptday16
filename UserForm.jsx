import React, { useState } from 'react';
import GraduateComponent from './GraduateComponent';
import PGComponent from './PGComponent';
import UnderGradComponent from './UnderGradComponent';

function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [education, setEducation] = useState('');

  return (
    <div>
      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginLeft: '1rem' }}
        />
      </label>
      <br /><br />

      <label>
        Email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginLeft: '1rem' }}
        />
      </label>
      <br /><br />

      <label>
        Education Level:
        <select
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          style={{ marginLeft: '1rem' }}
        >
          <option value="">Select</option>
          <option value="Graduate">Graduate</option>
          <option value="PG">PG</option>
          <option value="UnderGrad">UnderGrad</option>
        </select>
      </label>

      <br /><br />
      {education === 'Graduate' && <GraduateComponent />}
      {education === 'PG' && <PGComponent />}
      {education === 'UnderGrad' && <UnderGradComponent />}
    </div>
  );
}

export default UserForm;
