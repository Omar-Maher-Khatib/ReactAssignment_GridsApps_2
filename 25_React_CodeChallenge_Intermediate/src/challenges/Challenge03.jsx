import { useEffect, useState } from 'react';

const source = ['React', 'Redux', 'Router', 'Recoil', 'Ramda', 'RxJS'];

export default function Challenge03() {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 400);
    return () => clearTimeout(timer);
  }, [query]);

  const results = source.filter((item) => item.toLowerCase().includes(debounced.toLowerCase()));

  return (
    <div className="solution-box">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type to search..." />
      <div className="small">Debounced value: {debounced || '(empty)'}</div>
      <div className="row">{results.map((r) => <span key={r}>{r}</span>)}</div>
    </div>
  );
}
