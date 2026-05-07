import { useState } from 'react';

export default function Challenge11() {
  const [copied, setCopied] = useState(false);
  const text = 'React Intermediate Challenge';

  const copyText = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <div className="solution-box">
      <div>{text}</div>
      <button onClick={copyText}>Copy</button>
      {copied ? <span>Copied!</span> : null}
    </div>
  );
}
