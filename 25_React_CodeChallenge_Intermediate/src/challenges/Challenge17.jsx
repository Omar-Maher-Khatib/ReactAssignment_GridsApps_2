import { useEffect, useRef, useState } from 'react';

export default function Challenge17() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <div className="solution-box">
      <div>Press Ctrl + K</div>
      {open ? <input ref={inputRef} placeholder="Quick search" /> : null}
    </div>
  );
}
