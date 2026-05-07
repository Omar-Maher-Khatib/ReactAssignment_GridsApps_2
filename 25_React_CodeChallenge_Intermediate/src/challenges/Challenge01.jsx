import { useMemo, useState } from 'react';

export default function Challenge01() {
  const [items, setItems] = useState([
    { id: 1, name: 'Notebook', price: 20, qty: 1 },
    { id: 2, name: 'Pen', price: 5, qty: 2 }
  ]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const updateQty = (id, qty) => {
    const parsed = Number(qty);
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Number.isNaN(parsed) ? 0 : parsed } : item))
    );
  };

  return (
    <div className="solution-box">
      {items.map((item) => (
        <div key={item.id} className="row">
          <strong>{item.name}</strong>
          <span>${item.price}</span>
          <input type="number" min="0" value={item.qty} onChange={(e) => updateQty(item.id, e.target.value)} />
        </div>
      ))}
      <strong>Total: ${total}</strong>
    </div>
  );
}
