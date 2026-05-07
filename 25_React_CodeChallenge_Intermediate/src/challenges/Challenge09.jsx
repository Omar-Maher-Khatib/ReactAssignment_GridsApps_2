import { useMemo, useState } from 'react';

function getStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (score <= 1) return 'Weak';
  if (score === 2) return 'Medium';
  return 'Strong';
}

export default function Challenge09() {
  const [password, setPassword] = useState('');
  const strength = useMemo(() => getStrength(password), [password]);

  return (
    <div className="solution-box">
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
      <strong>Strength: {strength}</strong>
    </div>
  );
}
