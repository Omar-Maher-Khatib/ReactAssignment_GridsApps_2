import { useEffect, useState } from 'react';

export default function Challenge25() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div className="solution-box">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
      {preview ? <img src={preview} alt="Preview" style={{ maxWidth: '240px', borderRadius: '8px' }} /> : null}
    </div>
  );
}
