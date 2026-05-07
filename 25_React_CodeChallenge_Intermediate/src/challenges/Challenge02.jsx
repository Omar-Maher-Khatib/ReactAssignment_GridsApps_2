import { useRef, useState } from 'react';

export default function Challenge02() {
  const [controlled, setControlled] = useState('');
  const uncontrolledRef = useRef(null);
  const [submitted, setSubmitted] = useState('');

  return (
    <div className="solution-box">
      <label>
        Controlled Input
        <input value={controlled} onChange={(e) => setControlled(e.target.value)} />
      </label>
      <label>
        Uncontrolled Input
        <input ref={uncontrolledRef} defaultValue="" />
      </label>
      <button onClick={() => setSubmitted(uncontrolledRef.current?.value ?? '')}>Read Uncontrolled Value</button>
      <div className="small">Controlled: {controlled || '-'}</div>
      <div className="small">Uncontrolled: {submitted || '-'}</div>
    </div>
  );
}
