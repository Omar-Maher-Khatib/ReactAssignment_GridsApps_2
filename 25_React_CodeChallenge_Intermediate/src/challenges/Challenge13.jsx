import { useEffect, useState } from 'react';

function fakeFetch(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ userId, name: `User ${userId}` }), 400);
  });
}

export default function Challenge13() {
  const [userId, setUserId] = useState(1);
  const [data, setData] = useState(null);

  useEffect(() => {
    let mounted = true;
    fakeFetch(userId).then((result) => {
      if (mounted) setData(result);
    });
    return () => {
      mounted = false;
    };
  }, [userId]);

  return (
    <div className="solution-box">
      <div className="row">
        <button onClick={() => setUserId((id) => id + 1)}>Next user</button>
        <span>User Id: {userId}</span>
      </div>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
