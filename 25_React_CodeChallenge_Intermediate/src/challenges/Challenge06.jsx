import { useState } from 'react';

const faq = [
  { id: 1, q: 'What is React?', a: 'A library for building UI.' },
  { id: 2, q: 'What is a component?', a: 'A reusable piece of UI.' },
  { id: 3, q: 'What is state?', a: 'Data that can change over time.' }
];

export default function Challenge06() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="solution-box">
      {faq.map((item) => (
        <div key={item.id} className="card-item">
          <button onClick={() => setOpenId((id) => (id === item.id ? null : item.id))}>{item.q}</button>
          {openId === item.id ? <p>{item.a}</p> : null}
        </div>
      ))}
    </div>
  );
}
