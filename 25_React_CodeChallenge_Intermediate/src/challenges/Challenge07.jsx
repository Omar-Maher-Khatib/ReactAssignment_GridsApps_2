import { useState } from 'react';

export default function Challenge07() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', city: '', street: '' });

  const next = () => {
    if (step === 1 && (!form.name || !form.email)) return;
    if (step === 2 && (!form.city || !form.street)) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="solution-box">
      <strong>Step {step} / 3</strong>
      {step === 1 ? (
        <>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </>
      ) : null}
      {step === 2 ? (
        <>
          <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <input placeholder="Street" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
        </>
      ) : null}
      {step === 3 ? <pre>{JSON.stringify(form, null, 2)}</pre> : null}
      <div className="row">
        <button onClick={back} disabled={step === 1}>Back</button>
        <button onClick={next} disabled={step === 3}>Next</button>
      </div>
    </div>
  );
}
