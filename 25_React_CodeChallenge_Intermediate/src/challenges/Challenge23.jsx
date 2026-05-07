import { memo, useCallback, useState } from 'react';

const Item = memo(function Item({ label, onClick }) {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  );
});

export default function Challenge23() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(null);

  const handleSelect = useCallback((id) => setActive(id), []);

  const items = ['A', 'B', 'C'];

  return (
    <div className="solution-box">
      <button onClick={() => setCount((c) => c + 1)}>Parent count: {count}</button>
      <div className="row">
        {items.map((item) => (
          <Item key={item} label={`Item ${item}`} onClick={() => handleSelect(item)} />
        ))}
      </div>
      <div>Selected: {active || '-'}</div>
    </div>
  );
}
