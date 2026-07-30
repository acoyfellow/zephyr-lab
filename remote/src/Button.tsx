import { useState } from 'react';
import './Button.css';

const signals = ['quiet', 'rising', 'electric', 'luminous'];

const Pulse = () => {
  const [signalIndex, setSignalIndex] = useState(0);
  const signal = signals[signalIndex];

  return (
    <div className="pulse-remote">
      <div className="pulse-orbit" data-state={signal}>
        <span className="pulse-core" />
        <span className="pulse-ring pulse-ring-one" />
        <span className="pulse-ring pulse-ring-two" />
      </div>
      <div className="pulse-meta"><span>Signal strength</span><strong>{signal}</strong></div>
      <button onClick={() => setSignalIndex((signalIndex + 1) % signals.length)}>Send a pulse <span>↗</span></button>
    </div>
  );
};

export default Pulse;
