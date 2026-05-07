import { useCallback, useState } from 'react';

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  const setOn = useCallback(() => setValue(true), []);
  const setOff = useCallback(() => setValue(false), []);
  return [value, toggle, setOn, setOff];
}

function DemoA() {
  const [on, toggle] = useToggle(false);
  return <button onClick={toggle}>Demo A: {on ? 'ON' : 'OFF'}</button>;
}

function DemoB() {
  const [on, , setOn, setOff] = useToggle(true);
  return (
    <div className="row">
      <span>Demo B: {on ? 'ON' : 'OFF'}</span>
      <button onClick={setOn}>Set On</button>
      <button onClick={setOff}>Set Off</button>
    </div>
  );
}

export default function Challenge20() {
  return (
    <div className="solution-box">
      <DemoA />
      <DemoB />
    </div>
  );
}
