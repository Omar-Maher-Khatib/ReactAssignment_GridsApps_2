import { useEffect, useState } from 'react';

const allItems = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'];

export default function Challenge14() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (controller.signal.aborted) return;
        const filtered = allItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
        setResult(filtered);
      } catch {
        setResult([]);
      }
    };

    run();
    return () => controller.abort();
  }, [query]);

  return (
    <div className="solution-box">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type quickly..." />
      <div>{result.join(', ') || 'No results'}</div>
    </div>
  );
}
