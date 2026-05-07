import { useState } from 'react';

function fakeSave(nextProfile) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.4) resolve(nextProfile);
      else reject(new Error('Save failed'));
    }, 700);
  });
}

export default function Challenge18() {
  const [profile, setProfile] = useState({ name: 'Omar', role: 'Developer' });
  const [status, setStatus] = useState('');

  const save = async () => {
    const prev = profile;
    const optimistic = { ...profile, role: profile.role + ' (updated)' };
    setProfile(optimistic);
    setStatus('Saving...');
    try {
      await fakeSave(optimistic);
      setStatus('Saved');
    } catch {
      setProfile(prev);
      setStatus('Failed, rolled back');
    }
  };

  return (
    <div className="solution-box">
      <div>{profile.name}</div>
      <div>{profile.role}</div>
      <button onClick={save}>Save Edit</button>
      <div className="small">{status}</div>
    </div>
  );
}
