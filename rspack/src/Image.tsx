import React, { useState } from 'react';
import './index.css';

const temperatures = [18, 22, 26, 14];

const Atmosphere = () => {
  const [temperatureIndex, setTemperatureIndex] = useState(0);
  const temperature = temperatures[temperatureIndex];

  return (
    <div className="atmosphere-remote">
      <div className="atmosphere-sun"><span /></div>
      <div className="atmosphere-reading"><strong>{temperature}°</strong><span>ambient energy</span></div>
      <button onClick={() => setTemperatureIndex((temperatureIndex + 1) % temperatures.length)} aria-label="Change atmosphere">↻</button>
    </div>
  );
};

export default Atmosphere;
