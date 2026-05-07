import { useEffect, useState } from 'react';

export default function Challenge19() {
  const readPage = () => Number(new URLSearchParams(window.location.search).get('page') || 1);
  const [page, setPage] = useState(readPage);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', String(page));
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  }, [page]);

  return (
    <div className="solution-box">
      <div>Current page: {page}</div>
      <div className="row">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
