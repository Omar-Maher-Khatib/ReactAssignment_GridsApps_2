import { useEffect, useState } from 'react';

export default function Challenge15() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(['Card 1', 'Card 2', 'Card 3']);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="solution-box">
      {loading ? (
        <div className="solution-box">
          <div className="skeleton" />
          <div className="skeleton" />
          <div className="skeleton" />
        </div>
      ) : (
        <div className="card-list">
          {data.map((item) => (
            <div className="card-item" key={item}>{item}</div>
          ))}
        </div>
      )}
    </div>
  );
}
