import { useState } from 'react';

function AppButton({ variant = 'primary', disabled, children, ...props }) {
  const className = `btn-${variant}`;
  return (
    <button className={className} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export default function Challenge05() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="solution-box">
      <div className="row">
        <AppButton variant="primary" disabled={disabled}>Primary</AppButton>
        <AppButton variant="outline" disabled={disabled}>Outline</AppButton>
      </div>
      <button onClick={() => setDisabled((d) => !d)}>{disabled ? 'Enable' : 'Disable'} buttons</button>
      <style>{`.btn-primary{background:#2e6a55;color:#fff}.btn-outline{background:transparent;border:1px solid #2e6a55;color:#2e6a55}`}</style>
    </div>
  );
}
