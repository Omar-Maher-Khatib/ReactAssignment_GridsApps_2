import { useEffect, useState } from 'react';

export default function Challenge12() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="solution-box">
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Current: {theme}</button>
      <style>{`body.dark{filter:brightness(.8) contrast(1.1)}body.light{filter:none}`}</style>
    </div>
  );
}
