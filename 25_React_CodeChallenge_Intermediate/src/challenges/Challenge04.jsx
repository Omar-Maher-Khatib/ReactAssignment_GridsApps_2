import { useState } from 'react';

export default function Challenge04() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const onStepChange = (value) => {
    const next = Number(value);
    if (Number.isInteger(next) && next > 0) {
      setStep(next);
    }
  };

  return (
    <div className="solution-box">
      <div className="row">
        <button onClick={() => setCount((c) => c - step)}>- {step}</button>
        <strong>{count}</strong>
        <button onClick={() => setCount((c) => c + step)}>+ {step}</button>
      </div>
      <label>
        Step (positive integer)
        <input defaultValue={step} onChange={(e) => onStepChange(e.target.value)} />
      </label>
    </div>
  );
}
