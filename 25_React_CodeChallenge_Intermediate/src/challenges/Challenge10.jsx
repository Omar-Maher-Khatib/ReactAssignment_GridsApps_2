import { useState } from 'react';

export default function Challenge10() {
  const [toasts, setToasts] = useState([]);

  const showToast = () => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, text: 'Saved successfully!' }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  return (
    <div className="solution-box">
      <button onClick={showToast}>Show Toast</button>
      <div className="toast-stack">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast">
            {toast.text}
          </div>
        ))}
      </div>
    </div>
  );
}
