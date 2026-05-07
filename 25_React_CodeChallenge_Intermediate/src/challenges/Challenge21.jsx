import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

function Modal({ onClose, children }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const root = document.getElementById('modal-root');
  if (!root) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    root
  );
}

export default function Challenge21() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!document.getElementById('modal-root')) {
      const node = document.createElement('div');
      node.id = 'modal-root';
      document.body.appendChild(node);
    }
  }, []);

  return (
    <div className="solution-box">
      <button onClick={() => setOpen(true)}>Open Modal</button>
      {open ? (
        <Modal onClose={() => setOpen(false)}>
          <h3>Portal Modal</h3>
          <p>Press ESC or click outside to close.</p>
          <button onClick={() => setOpen(false)}>Close</button>
        </Modal>
      ) : null}
    </div>
  );
}
