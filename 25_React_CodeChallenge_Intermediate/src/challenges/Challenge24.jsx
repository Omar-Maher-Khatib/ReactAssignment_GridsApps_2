import { useState } from 'react';

export default function Challenge24() {
  const [items, setItems] = useState(['Alpha', 'Beta', 'Gamma', 'Delta']);
  const [dragIndex, setDragIndex] = useState(null);

  const moveItem = (from, to) => {
    if (from === to || from == null || to == null) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  return (
    <div className="solution-box">
      {items.map((item, index) => (
        <div
          key={item}
          className="drag-item"
          draggable
          onDragStart={() => setDragIndex(index)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => moveItem(dragIndex, index)}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
